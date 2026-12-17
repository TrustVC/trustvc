import { ethers as ethersV6 } from 'ethersV6';
import { Provider } from '@ethersproject/abstract-provider';
import {
  ADVERTISED_CAP_SCAN_CONCURRENCY,
  ADVERTISED_CAP_SCAN_REQUEST_BUDGET,
  ADVERTISED_CAP_SCAN_REQUESTS_PER_MINUTE,
  ADVERTISED_CAP_SCAN_TIME_BUDGET_MS,
  BLOCK_RANGE_CAP_ERROR_RE,
  FREE_TIER_BLOCK_RANGE_RE,
  FREE_TIER_MAX_CHUNK_SIZE,
  INITIAL_CHUNK_SIZE,
  MIN_CHUNK_SIZE,
  QUERY_TIMEOUT_ERROR_RE,
  RATE_LIMIT_BASE_DELAY_MS,
  RATE_LIMIT_ERROR_RE,
  RATE_LIMIT_MAX_RETRIES,
  RESULT_OVERFLOW_ERROR_RE,
} from '../../constants';

type RangeFailure = 'FREE_TIER' | 'RESULT_OVERFLOW' | 'TIMEOUT' | 'RANGE_CAP';

function pushRpcParts(target: string[], value: unknown, depth: number): void {
  if (depth > 3 || value == null || typeof value !== 'object') return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const anyVal = value as any;
  if (typeof anyVal.message === 'string') target.push(anyVal.message);
  if (typeof anyVal.shortMessage === 'string') target.push(anyVal.shortMessage);
  if (typeof anyVal.reason === 'string') target.push(anyVal.reason);
  if (typeof anyVal.code === 'number' || typeof anyVal.code === 'string') {
    target.push(String(anyVal.code));
  }
  if (typeof anyVal.statusCode === 'number') target.push(String(anyVal.statusCode));
  if (anyVal.error && anyVal.error !== value) pushRpcParts(target, anyVal.error, depth + 1);
  if (anyVal.info?.error && anyVal.info.error !== value) {
    pushRpcParts(target, anyVal.info.error, depth + 1);
  }
  if (Array.isArray(anyVal.errors)) {
    for (const item of anyVal.errors) pushRpcParts(target, item, depth + 1);
  }
}

function errorMessage(err: unknown): string {
  if (typeof err === 'string') return err;
  const parts: string[] = [];
  pushRpcParts(parts, err, 0);
  if (parts.length > 0) return parts.join(' ');
  if (err instanceof Error) return err.message;
  try {
    return JSON.stringify(err);
  } catch {
    return 'Unknown error';
  }
}

function parseHexBlock(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value !== 'string') return undefined;
  const parsed = Number.parseInt(value, value.startsWith('0x') || value.startsWith('0X') ? 16 : 10);
  return Number.isFinite(parsed) ? parsed : undefined;
}

/** Alchemy/Infura “this block range should work: [0x…, 0x…]”. */
const SUGGESTED_RANGE_RE =
  /(?:block range should work|try with this block range)\s*:\s*\[\s*(0x[0-9a-f]+|\d+)\s*,\s*(0x[0-9a-f]+|\d+)\s*\]/i;

function suggestedSpan(err: unknown): number | undefined {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const anyErr = err as any;
  const data = anyErr?.data ?? anyErr?.error?.data ?? anyErr?.info?.error?.data;
  if (data && typeof data === 'object') {
    const from = parseHexBlock(data.from);
    const to = parseHexBlock(data.to);
    if (from !== undefined && to !== undefined && to >= from) return to - from + 1;
  }

  const match = SUGGESTED_RANGE_RE.exec(errorMessage(err));
  if (!match) return undefined;
  const from = parseHexBlock(match[1]);
  const to = parseHexBlock(match[2]);
  if (from === undefined || to === undefined || to < from) return undefined;
  return to - from + 1;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function errorDataCandidates(err: any): any[] {
  const out = [
    err?.data,
    err?.error?.data,
    err?.error?.error?.data,
    err?.info?.error?.data,
    err?.error?.info?.error?.data,
  ];
  // ethers v5 JsonRpcProvider keeps the raw response body as a JSON string.
  for (const body of [err?.body, err?.error?.body]) {
    if (typeof body !== 'string') continue;
    try {
      out.push(JSON.parse(body)?.error?.data);
    } catch {
      // Not JSON — ignore.
    }
  }
  return out.filter((value) => value && typeof value === 'object');
}

/**
 * Block cap a provider states as structured error data, e.g. Stability's
 * `{ code: 'ErrGetLogsExceededMaxAllowedRange', details: { maxAllowedRange: 30000 } }`.
 * Message text is not parsed: only this structured form switches on the
 * advertised-cap scan, so other providers keep their existing path.
 * @param {unknown} err - RPC error
 * @returns {number | undefined} The advertised maximum span in blocks
 */
export function advertisedRangeCap(err: unknown): number | undefined {
  for (const data of errorDataCandidates(err)) {
    const raw = data?.details?.maxAllowedRange ?? data?.maxAllowedRange;
    const cap = typeof raw === 'string' ? Number(raw) : raw;
    if (typeof cap === 'number' && Number.isInteger(cap) && cap >= MIN_CHUNK_SIZE) return cap;
  }
  return undefined;
}

export function rangeFailure(err: unknown): RangeFailure | undefined {
  const message = errorMessage(err);
  if (FREE_TIER_BLOCK_RANGE_RE.test(message)) return 'FREE_TIER';
  if (RESULT_OVERFLOW_ERROR_RE.test(message)) return 'RESULT_OVERFLOW';
  if (QUERY_TIMEOUT_ERROR_RE.test(message)) return 'TIMEOUT';
  if (BLOCK_RANGE_CAP_ERROR_RE.test(message)) return 'RANGE_CAP';
  return undefined;
}

/**
 * True for provider throttling. Range and timeout errors are not rate limits.
 * @param {unknown} err - RPC error
 * @returns {boolean} Whether the call should be retried
 */
export function isRateLimit(err: unknown): boolean {
  // Range errors win: Infura uses -32005 for overflow, timeout, and rate limits.
  if (rangeFailure(err)) return false;
  return RATE_LIMIT_ERROR_RE.test(errorMessage(err));
}

/**
 * True when the RPC call did not return a real answer (range cap or rate limit).
 * @param {unknown} err - RPC error
 * @returns {boolean} Whether the caller should treat the call as unresolved
 */
export function isLogsRetryableError(err: unknown): boolean {
  return rangeFailure(err) !== undefined || isRateLimit(err);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function withRateLimitRetry<T>(fn: () => Promise<T>): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (!isRateLimit(err) || attempt >= RATE_LIMIT_MAX_RETRIES) throw err;
      await sleep(RATE_LIMIT_BASE_DELAY_MS * 2 ** attempt);
    }
  }
}

export const getLatestBlockWithRetry = (provider: Provider | ethersV6.Provider): Promise<number> =>
  withRateLimitRetry(() => provider.getBlockNumber());

/**
 * Cache eth_chainId / network detection once before a burst of calls.
 * JsonRpcProvider otherwise may re-detect per request.
 * @param {Provider | ethersV6.Provider} provider - Ethers provider
 * @returns {Promise<void>} Resolves when the network is cached, or immediately on failure
 */
export async function warmProviderNetwork(provider: Provider | ethersV6.Provider): Promise<void> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const maybeGetNetwork = (provider as any).getNetwork;
    if (typeof maybeGetNetwork === 'function') {
      await withRateLimitRetry(() => maybeGetNetwork.call(provider));
    }
  } catch {
    // Optional warm-up — ignore failures.
  }
}

/**
 * ethers v5 filters resolve topics sync; v6 DeferredTopicFilter needs getTopicFilter().
 * @param {object} filter - Contract event filter
 * @returns {Promise<Array|undefined>} Topics to pass to eth_getLogs
 */
export async function resolveFilterTopics(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  filter: any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any[] | undefined> {
  if (typeof filter?.getTopicFilter === 'function') {
    return filter.getTopicFilter();
  }
  return filter?.topics;
}

function smallerSuggested(current: number, err: unknown): number | undefined {
  const suggested = suggestedSpan(err);
  if (suggested === undefined || suggested < MIN_CHUNK_SIZE || suggested >= current) {
    return undefined;
  }
  return suggested;
}

function startingChunk(err: unknown): number {
  if (rangeFailure(err) === 'FREE_TIER') return FREE_TIER_MAX_CHUNK_SIZE;
  return smallerSuggested(INITIAL_CHUNK_SIZE, err) ?? INITIAL_CHUNK_SIZE;
}

function shrinkChunk(current: number, err: unknown): number {
  const failure = rangeFailure(err);
  let next: number;
  if (failure === 'FREE_TIER') {
    next = current > FREE_TIER_MAX_CHUNK_SIZE ? FREE_TIER_MAX_CHUNK_SIZE : Math.floor(current / 4);
  } else if (failure === 'TIMEOUT') {
    next = Math.floor(current / 2);
  } else {
    next = Math.floor(current / 4);
  }
  const suggested = smallerSuggested(current, err);
  if (suggested !== undefined) next = Math.min(next, suggested);
  return Math.max(next, MIN_CHUNK_SIZE);
}

async function getLogsOnce(
  provider: Provider | ethersV6.Provider,
  address: string,
  fromBlock: number,
  toBlock: number,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  topics?: any[],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (await provider.getLogs({ address, fromBlock, toBlock, topics })) as any[];
}

async function walkChunks(
  provider: Provider | ethersV6.Provider,
  address: string,
  fromBlock: number,
  toBlock: number,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  topics: any[] | undefined,
  chunkSize: number,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const logs: any[] = [];
  let cursor = fromBlock;
  let chunk = chunkSize;

  while (cursor <= toBlock) {
    const end = Math.min(cursor + chunk - 1, toBlock);
    try {
      const windowLogs = await withRateLimitRetry(() =>
        getLogsOnce(provider, address, cursor, end, topics),
      );
      logs.push(...windowLogs);
      cursor = end + 1;
    } catch (err) {
      if (!rangeFailure(err)) throw err;
      const next = shrinkChunk(end - cursor + 1, err);
      if (next >= end - cursor + 1) throw err;
      chunk = next;
    }
  }

  return logs;
}

/**
 * eth_getLogs over [fromBlock, toBlock].
 * One call for the whole span. If the provider rejects the range, walk forward
 * in 10,000-block windows (10 on a free-tier error), shrinking a window that
 * itself fails. Any other error is thrown — a partial chain is never returned.
 *
 * Stability-style providers that state their cap in structured error data
 * (`data.details.maxAllowedRange`) take a separate path instead: see
 * {@link scanAdvertisedCap}. Every other provider is unaffected by it.
 *
 * For log scans, pass an ethers v5 `StaticJsonRpcProvider` (or an ethers v6
 * provider with `staticNetwork`): a plain v5 `JsonRpcProvider` sends an extra
 * `eth_chainId` before every request, which roughly doubles a chunked scan.
 * @param {Provider | ethersV6.Provider} provider - Ethers provider
 * @param {string} address - Contract address
 * @param {number} fromBlock - Inclusive start block
 * @param {number} toBlock - Inclusive end block
 * @param {Array} [topics] - Optional eth_getLogs topics
 * @param {() => Promise<number>} [fallbackFromBlock] - Inclusive chunk start after the full span is rejected
 * @param {AdvertisedCapScanOptions} [options] - Budget and concurrency for an advertised-cap scan
 * @returns {Promise<Array>} Logs in block order
 */
export async function getLogsAdaptive(
  provider: Provider | ethersV6.Provider,
  address: string,
  fromBlock: number,
  toBlock: number,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  topics?: any[],
  fallbackFromBlock?: () => Promise<number>,
  options?: AdvertisedCapScanOptions,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any[]> {
  if (toBlock < fromBlock) return [];

  try {
    return await withRateLimitRetry(() =>
      getLogsOnce(provider, address, fromBlock, toBlock, topics),
    );
  } catch (err) {
    if (!rangeFailure(err)) throw err;
    const cap = advertisedRangeCap(err);
    if (cap !== undefined) {
      return scanAdvertisedCap(
        provider,
        address,
        fromBlock,
        toBlock,
        topics,
        cap,
        fallbackFromBlock,
        options,
      );
    }
    const chunkFrom = await chunkStartAfterRejection(fromBlock, toBlock, fallbackFromBlock);
    const span = toBlock - chunkFrom + 1;
    let chunk = startingChunk(err);
    // The default chunk already covers this span, so the first walk step would
    // repeat the call that just failed. Shrink that span before walking.
    if (chunk >= span) chunk = shrinkChunk(span, err);
    return walkChunks(provider, address, chunkFrom, toBlock, topics, chunk);
  }
}

// Inclusive chunk floor after the unchunked request fails. Invalid values keep fromBlock.
async function chunkStartAfterRejection(
  fromBlock: number,
  toBlock: number,
  fallbackFromBlock?: () => Promise<number>,
): Promise<number> {
  if (!fallbackFromBlock) return fromBlock;
  const created = await fallbackFromBlock();
  if (!Number.isFinite(created) || created <= fromBlock || created > toBlock) return fromBlock;
  return created;
}

/** Overrides for an advertised-cap scan. Ignored by every other path. */
export interface AdvertisedCapScanOptions {
  /** Wall-clock budget in ms. Default {@link ADVERTISED_CAP_SCAN_TIME_BUDGET_MS}. */
  timeBudgetMs?: number;
  /** Maximum eth_getLogs calls. Default {@link ADVERTISED_CAP_SCAN_REQUEST_BUDGET}. */
  requestBudget?: number;
  /** Concurrent windows. Default {@link ADVERTISED_CAP_SCAN_CONCURRENCY}. */
  concurrency?: number;
  /**
   * Request pacing across all windows. Default {@link ADVERTISED_CAP_SCAN_REQUESTS_PER_MINUTE}.
   * `Infinity` disables pacing.
   */
  requestsPerMinute?: number;
}

/**
 * An advertised-cap scan ran out of time or requests before covering its range.
 * Nothing is returned in that case: a partial endorsement chain is never served.
 */
export class EndorsementChainScanBudgetError extends Error {
  constructor(
    readonly reason: 'TIME' | 'REQUESTS',
    /** First block of the scan. */
    readonly scannedFrom: number,
    /** Last block of the contiguous range fully scanned (scannedFrom - 1 when none). */
    readonly scannedTo: number,
    /** Last block the scan had to reach. */
    readonly targetTo: number,
    /** eth_getLogs calls made. */
    readonly requests: number,
  ) {
    super(
      `Endorsement chain log scan stopped: ${reason === 'TIME' ? 'time' : 'request'} budget ` +
        `exhausted after ${requests} eth_getLogs calls, blocks ${scannedFrom}-${scannedTo} of ` +
        `${scannedFrom}-${targetTo} scanned. The RPC provider limits eth_getLogs block ranges; ` +
        `try a provider without that limit.`,
    );
    this.name = 'EndorsementChainScanBudgetError';
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function blockNumberOf(log: any): number {
  return typeof log?.blockNumber === 'number' ? log.blockNumber : Number(log?.blockNumber);
}

/**
 * Scan for providers that reject a range and state their cap in the error
 * (Stability: `-32012`, `details.maxAllowedRange: 30000`).
 *
 * 1. One query from block 0. Stability exempts `fromBlock: 0x0` from its cap
 *    (verified: `0x0`→head succeeds, while `0x1`→`latest` and `<creation>`→`latest`
 *    are both capped), so the whole history arrives in one call. Logs before
 *    `fromBlock` are dropped client-side.
 * 2. Otherwise, windows of exactly the advertised cap, run concurrently and
 *    returned oldest first, within a time and request budget. Calls are paced to
 *    `requestsPerMinute` across all windows, since providers like Stability limit
 *    per minute (60/min free key, 200/min mainnet zgt) and a 20M-block span is
 *    ~665 windows. When the windows cannot fit the budget at that pace, the
 *    budget error is thrown before any call, so the caller's quota is not spent
 *    on a scan that cannot finish. A window that hits a range or timeout error
 *    is split in half. A rate limit that outlasts {@link withRateLimitRetry}
 *    halves both concurrency and pace, then retries the window; the budget
 *    bounds how long that can go on.
 *
 * Running out of budget throws {@link EndorsementChainScanBudgetError}; any other
 * error is rethrown. Partial logs are never returned.
 * @param {Provider | ethersV6.Provider} provider - Ethers provider
 * @param {string} address - Contract address
 * @param {number} fromBlock - Inclusive start block
 * @param {number} toBlock - Inclusive end block
 * @param {Array | undefined} topics - eth_getLogs topics
 * @param {number} cap - Advertised maximum span in blocks
 * @param {() => Promise<number>} [fallbackFromBlock] - Inclusive window start when fromBlock is 0
 * @param {AdvertisedCapScanOptions} [options] - Budget and concurrency overrides
 * @returns {Promise<Array>} Logs in block order
 */
async function scanAdvertisedCap(
  provider: Provider | ethersV6.Provider,
  address: string,
  fromBlock: number,
  toBlock: number,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  topics: any[] | undefined,
  cap: number,
  fallbackFromBlock?: () => Promise<number>,
  options?: AdvertisedCapScanOptions,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any[]> {
  // fromBlock 0 already failed as the full-span call, so there is nothing to retry.
  if (fromBlock > 0) {
    try {
      const logs = await withRateLimitRetry(() =>
        getLogsOnce(provider, address, 0, toBlock, topics),
      );
      return logs.filter((log) => blockNumberOf(log) >= fromBlock);
    } catch (err) {
      if (!rangeFailure(err)) throw err;
    }
  }

  const start = await chunkStartAfterRejection(fromBlock, toBlock, fallbackFromBlock);
  return walkAdvertisedCap(provider, address, start, toBlock, topics, cap, options);
}

async function walkAdvertisedCap(
  provider: Provider | ethersV6.Provider,
  address: string,
  fromBlock: number,
  toBlock: number,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  topics: any[] | undefined,
  cap: number,
  options?: AdvertisedCapScanOptions,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any[]> {
  const timeBudgetMs = options?.timeBudgetMs ?? ADVERTISED_CAP_SCAN_TIME_BUDGET_MS;
  const requestBudget = options?.requestBudget ?? ADVERTISED_CAP_SCAN_REQUEST_BUDGET;
  let concurrency = Math.max(1, options?.concurrency ?? ADVERTISED_CAP_SCAN_CONCURRENCY);
  let requestsPerMinute = options?.requestsPerMinute ?? ADVERTISED_CAP_SCAN_REQUESTS_PER_MINUTE;
  const deadline = Date.now() + timeBudgetMs;
  const intervalMs = (): number =>
    requestsPerMinute > 0 && Number.isFinite(requestsPerMinute) ? 60_000 / requestsPerMinute : 0;

  const pending: Array<[number, number]> = [];
  for (let from = fromBlock; from <= toBlock; from += cap) {
    pending.push([from, Math.min(from + cap - 1, toBlock)]);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const done = new Map<number, { to: number; logs: any[] }>();
  let requests = 0;
  let failure: unknown;

  const scannedTo = (): number => {
    let cursor = fromBlock;
    for (let window = done.get(cursor); window; window = done.get(cursor)) cursor = window.to + 1;
    return cursor - 1;
  };
  const budgetError = (reason: 'TIME' | 'REQUESTS') =>
    new EndorsementChainScanBudgetError(reason, fromBlock, scannedTo(), toBlock, requests);

  // Fail fast: at this pace the windows cannot all start inside the budget.
  const affordableInTime =
    intervalMs() > 0 ? Math.floor(timeBudgetMs / intervalMs()) + 1 : Infinity;
  if (pending.length > requestBudget) throw budgetError('REQUESTS');
  if (pending.length > affordableInTime) throw budgetError('TIME');

  // One shared schedule: each call starts at least intervalMs() after the previous one.
  let nextSlot = 0;
  const waitForSlot = async (): Promise<void> => {
    const now = Date.now();
    const at = Math.max(now, nextSlot);
    nextSlot = at + intervalMs();
    if (at > now) await sleep(at - now);
  };

  const worker = async (id: number): Promise<void> => {
    while (failure === undefined && id < concurrency) {
      const window = pending.shift();
      if (!window) return;
      const [from, to] = window;
      await waitForSlot();
      if (Date.now() >= deadline) throw budgetError('TIME');
      if (requests >= requestBudget) throw budgetError('REQUESTS');
      requests++;
      try {
        const logs = await withRateLimitRetry(() =>
          getLogsOnce(provider, address, from, to, topics),
        );
        done.set(from, { to, logs });
      } catch (err) {
        if (rangeFailure(err) && to > from) {
          const mid = from + Math.floor((to - from) / 2);
          pending.unshift([from, mid], [mid + 1, to]);
        } else if (isRateLimit(err)) {
          // Still throttled after withRateLimitRetry: slow everything down and retry.
          concurrency = Math.max(1, Math.floor(concurrency / 2));
          // An unpaced scan (Infinity) starts pacing at 300/min here.
          requestsPerMinute = Math.max(1, Math.min(requestsPerMinute, 600) / 2);
          pending.unshift(window);
        } else {
          throw err;
        }
      }
    }
  };

  const workers = Array.from({ length: concurrency }, (_, id) =>
    worker(id).catch((err) => {
      failure ??= err;
    }),
  );
  await Promise.all(workers);
  if (failure !== undefined) throw failure;
  // A worker can retire after concurrency drops while windows remain queued.
  if (pending.length > 0) {
    await worker(0).catch((err) => {
      failure ??= err;
    });
    if (failure !== undefined) throw failure;
  }

  return [...done.entries()].sort(([a], [b]) => a - b).flatMap(([, window]) => window.logs);
}
