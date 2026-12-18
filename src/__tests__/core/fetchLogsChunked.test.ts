import { describe, expect, it, vi } from 'vitest';
import { FREE_TIER_MAX_CHUNK_SIZE, INITIAL_CHUNK_SIZE } from '../../constants';
import {
  advertisedRangeCap,
  EndorsementChainScanBudgetError,
  getLogsAdaptive,
  isLogsRetryableError,
  isRateLimit,
  rangeFailure,
  withRateLimitRetry,
} from '../../core/endorsement-chain/fetchLogsChunked';

const ADDRESS = '0xabc';

const rangeError = () => new Error('eth_getLogs block range is limited to 10000 blocks');
const freeTierError = () =>
  new Error('Under the free tier plan, eth_getLogs is limited to a 10 block range');
const timeoutError = () => new Error('query timeout exceeded');

function providerReturning(handler: (from: number, to: number) => unknown) {
  const calls: Array<[number, number]> = [];
  const provider = {
    getLogs: vi.fn(async (filter: { fromBlock: number; toBlock: number }) => {
      calls.push([filter.fromBlock, filter.toBlock]);
      const result = handler(filter.fromBlock, filter.toBlock);
      if (result instanceof Error) throw result;
      return result;
    }),
  };
  return { provider, calls };
}

describe('getLogsAdaptive', () => {
  it('returns the full span from a single call when the provider accepts it', async () => {
    const logs = [{ blockNumber: 5 }];
    const { provider, calls } = providerReturning(() => logs);

    await expect(getLogsAdaptive(provider as never, ADDRESS, 0, 50_000)).resolves.toEqual(logs);
    expect(calls).toEqual([[0, 50_000]]);
  });

  it('walks forward in 10,000-block windows after a range error', async () => {
    const { provider, calls } = providerReturning((from, to) => {
      if (to - from + 1 > INITIAL_CHUNK_SIZE) throw rangeError();
      return [{ blockNumber: from }];
    });

    const logs = await getLogsAdaptive(provider as never, ADDRESS, 0, 25_000);
    expect(logs.map((log) => log.blockNumber)).toEqual([0, 10_000, 20_000]);
    expect(calls).toEqual([
      [0, 25_000],
      [0, 9_999],
      [10_000, 19_999],
      [20_000, 25_000],
    ]);
  });

  it('shrinks a short span before walking when the default chunk would repeat it', async () => {
    const { provider, calls } = providerReturning((from, to) => {
      if (to - from + 1 > 500) throw timeoutError();
      return [{ blockNumber: from }];
    });

    const logs = await getLogsAdaptive(provider as never, ADDRESS, 0, 999);
    expect(logs.map((log) => log.blockNumber)).toEqual([0, 500]);
    expect(calls).toEqual([
      [0, 999],
      [0, 499],
      [500, 999],
    ]);
  });

  it('starts chunked scans at the fallback block after the full span is rejected', async () => {
    const { provider, calls } = providerReturning((from, to) => {
      if (to - from + 1 > INITIAL_CHUNK_SIZE) throw rangeError();
      return [{ blockNumber: from }];
    });
    const fallbackFromBlock = vi.fn(async () => 15_000);

    const logs = await getLogsAdaptive(
      provider as never,
      ADDRESS,
      0,
      40_000,
      undefined,
      fallbackFromBlock,
    );

    expect(fallbackFromBlock).toHaveBeenCalledOnce();
    expect(logs.map((log) => log.blockNumber)).toEqual([15_000, 25_000, 35_000]);
    expect(calls).toEqual([
      [0, 40_000],
      [15_000, 24_999],
      [25_000, 34_999],
      [35_000, 40_000],
    ]);
  });

  it('does not resolve a fallback when the full span succeeds', async () => {
    const { provider } = providerReturning(() => [{ blockNumber: 1 }]);
    const fallbackFromBlock = vi.fn(async () => 5_000);

    await getLogsAdaptive(provider as never, ADDRESS, 0, 50_000, undefined, fallbackFromBlock);

    expect(fallbackFromBlock).not.toHaveBeenCalled();
  });

  it('starts at 10-block windows when the full span hits a free-tier limit', async () => {
    const { provider, calls } = providerReturning((from, to) => {
      if (to - from + 1 > FREE_TIER_MAX_CHUNK_SIZE) throw freeTierError();
      return [{ blockNumber: from }];
    });

    const logs = await getLogsAdaptive(provider as never, ADDRESS, 100, 119);
    expect(logs).toHaveLength(2);
    expect(calls).toEqual([
      [100, 119],
      [100, 109],
      [110, 119],
    ]);
  });

  it('shrinks a failed 10,000-block window and continues from the same cursor', async () => {
    const { provider, calls } = providerReturning((from, to) => {
      const size = to - from + 1;
      if (from === 0 && to === 20_000) throw rangeError();
      if (size === INITIAL_CHUNK_SIZE) throw timeoutError();
      return [{ blockNumber: from }];
    });

    const logs = await getLogsAdaptive(provider as never, ADDRESS, 0, 20_000);
    expect(logs.map((log) => log.blockNumber)).toEqual([0, 5_000, 10_000, 15_000, 20_000]);
    expect(calls).toEqual([
      [0, 20_000],
      [0, 9_999],
      [0, 4_999],
      [5_000, 9_999],
      [10_000, 14_999],
      [15_000, 19_999],
      [20_000, 20_000],
    ]);
  });

  it('throws a non-range error and does not return a partial chain', async () => {
    const { provider, calls } = providerReturning((from) => {
      if (from === 0) throw new Error('execution reverted');
      return [{ blockNumber: from }];
    });

    await expect(getLogsAdaptive(provider as never, ADDRESS, 0, 30_000)).rejects.toThrow(
      'execution reverted',
    );
    expect(calls).toEqual([[0, 30_000]]);
  });

  it('retries a rate limit on the full span, then throws', async () => {
    vi.useFakeTimers();
    const { provider, calls } = providerReturning(() => new Error('429 too many requests'));

    const pending = getLogsAdaptive(provider as never, ADDRESS, 0, 100);
    const assertion = expect(pending).rejects.toThrow('429 too many requests');
    await vi.runAllTimersAsync();
    await assertion;
    expect(calls).toHaveLength(4);
    vi.useRealTimers();
  });
});

describe('rate-limit classification', () => {
  it('does not retry a coalesced permanent RPC error', async () => {
    const err = Object.assign(new Error('could not coalesce error'), {
      error: { code: -32000, message: 'execution reverted' },
    });

    expect(isRateLimit(err)).toBe(false);
    expect(isLogsRetryableError(err)).toBe(false);
    const fn = vi.fn(async () => {
      throw err;
    });
    await expect(withRateLimitRetry(fn)).rejects.toBe(err);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('retries a coalesced error when the underlying code is a rate limit', async () => {
    vi.useFakeTimers();
    const err = Object.assign(new Error('could not coalesce error'), {
      errors: [{ code: 429, message: 'Too Many Requests' }],
    });

    expect(isRateLimit(err)).toBe(true);
    expect(isLogsRetryableError(err)).toBe(true);
    const fn = vi.fn(async () => {
      throw err;
    });
    const pending = withRateLimitRetry(fn);
    const assertion = expect(pending).rejects.toBe(err);
    await vi.runAllTimersAsync();
    await assertion;
    expect(fn).toHaveBeenCalledTimes(4);
    vi.useRealTimers();
  });

  it('keeps range errors ahead of a shared -32005 code', async () => {
    const err = Object.assign(new Error('query returned more than 10000 results'), {
      code: -32005,
    });

    expect(isRateLimit(err)).toBe(false);
    expect(isLogsRetryableError(err)).toBe(true);
    const fn = vi.fn(async () => {
      throw err;
    });
    await expect(withRateLimitRetry(fn)).rejects.toBe(err);
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

// --- Stability (chainId 101010): advertised-cap path -------------------------

/** Window tests that are not about pacing run unpaced, so they stay fast. */
const UNPACED = { requestsPerMinute: Infinity };

const STABILITY_CAP = 30_000;
const ESCROW_CREATED = 23_947_084;
const STABILITY_HEAD = 43_881_000;

// Exact `-32012` payload from rpc.stabilityprotocol.com, wrapped as ethers v5 does.
function stabilityRangeError(requestRange: number): Error {
  const rpcError = {
    code: -32012,
    message: 'getLogs request exceeded max allowed range',
    data: {
      code: 'ErrGetLogsExceededMaxAllowedRange',
      message: 'getLogs request exceeded max allowed range',
      details: { requestRange, maxAllowedRange: STABILITY_CAP },
    },
  };
  return Object.assign(new Error('processing response error'), {
    code: 'SERVER_ERROR',
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, error: rpcError }),
    error: Object.assign(new Error(rpcError.message), rpcError),
  });
}

const stabilityTimeoutError = () =>
  Object.assign(new Error('processing response error'), {
    error: {
      code: -32603,
      message:
        'failsafe timeout policy exceeded on network-level after 15s: dynamic timeout exceeded',
    },
  });

type Log = { blockNumber: number; logIndex: number };

// Logs every 1M blocks from the escrow's creation, two per block.
function chainLogs(from: number, to: number): Log[] {
  const logs: Log[] = [];
  for (let block = ESCROW_CREATED; block <= STABILITY_HEAD; block += 1_000_000) {
    if (block >= from && block <= to) {
      logs.push({ blockNumber: block, logIndex: 0 }, { blockNumber: block, logIndex: 1 });
    }
  }
  return logs;
}

// Mimics Stability: numeric spans over 30,000 blocks fail with `-32012`, except
// spans starting at block 0, which the real RPC exempts from its cap.
function stabilityProvider(opts: { genesisExempt?: boolean; latencyMs?: () => number } = {}) {
  const calls: Array<[number, number]> = [];
  let inFlight = 0;
  let maxInFlight = 0;
  const provider = {
    getLogs: vi.fn(async (filter: { fromBlock: number; toBlock: number }) => {
      const { fromBlock: from, toBlock: to } = filter;
      calls.push([from, to]);
      inFlight++;
      maxInFlight = Math.max(maxInFlight, inFlight);
      try {
        await new Promise((resolve) => setTimeout(resolve, opts.latencyMs?.() ?? 0));
        const exempt = (opts.genesisExempt ?? true) && from === 0;
        if (!exempt && to - from + 1 > STABILITY_CAP) throw stabilityRangeError(to - from + 1);
        return chainLogs(from, to);
      } finally {
        inFlight--;
      }
    }),
  };
  return { provider, calls, maxInFlight: () => maxInFlight };
}

describe('Stability error classification', () => {
  it('classifies -32012 ErrGetLogsExceededMaxAllowedRange as RANGE_CAP and reads the cap', () => {
    const err = stabilityRangeError(200_001);
    expect(rangeFailure(err)).toBe('RANGE_CAP');
    expect(advertisedRangeCap(err)).toBe(STABILITY_CAP);
    expect(isRateLimit(err)).toBe(false);
  });

  it('reads the cap from every place ethers puts the RPC error data', () => {
    const data = { details: { maxAllowedRange: 30_000 } };
    expect(advertisedRangeCap({ data })).toBe(30_000);
    expect(advertisedRangeCap({ error: { data } })).toBe(30_000);
    // ethers v6
    expect(advertisedRangeCap({ info: { error: { data } } })).toBe(30_000);
    // ethers v5 raw body only
    expect(advertisedRangeCap({ body: JSON.stringify({ error: { data } }) })).toBe(30_000);
  });

  it('classifies the failsafe -32603 dynamic timeout as TIMEOUT', () => {
    expect(rangeFailure(stabilityTimeoutError())).toBe('TIMEOUT');
  });

  it('does not treat reverts or network errors as range errors', () => {
    expect(rangeFailure(new Error('execution reverted'))).toBeUndefined();
    expect(
      rangeFailure(Object.assign(new Error('missing response'), { code: 'SERVER_ERROR' })),
    ).toBeUndefined();
    expect(
      rangeFailure(Object.assign(new Error('could not detect network'), { code: 'NETWORK_ERROR' })),
    ).toBeUndefined();
    expect(advertisedRangeCap(new Error('execution reverted'))).toBeUndefined();
  });

  it('finds no advertised cap in Infura, Alchemy or free-tier errors', () => {
    expect(advertisedRangeCap(rangeError())).toBeUndefined();
    expect(advertisedRangeCap(freeTierError())).toBeUndefined();
    expect(advertisedRangeCap(timeoutError())).toBeUndefined();
    expect(advertisedRangeCap({ error: { data: { from: '0x0', to: '0x1387' } } })).toBeUndefined();
  });
});

describe('getLogsAdaptive on Stability', () => {
  it('retries once from block 0 and filters logs below the scan floor', async () => {
    const { provider, calls } = stabilityProvider();

    const logs = await getLogsAdaptive(
      provider as never,
      ADDRESS,
      ESCROW_CREATED + 1,
      STABILITY_HEAD,
    );

    expect(calls).toEqual([
      [ESCROW_CREATED + 1, STABILITY_HEAD],
      [0, STABILITY_HEAD],
    ]);
    expect(calls.length).toBeLessThanOrEqual(3);
    // The creation block's logs are below the floor and dropped client-side.
    expect(logs).toEqual(chainLogs(ESCROW_CREATED + 1, STABILITY_HEAD));
    expect(logs.every((log) => log.blockNumber > ESCROW_CREATED)).toBe(true);
  });

  it('walks 30,000-block windows concurrently when the block-0 query is also capped', async () => {
    const { provider, calls, maxInFlight } = stabilityProvider({ genesisExempt: false });

    const logs = await getLogsAdaptive(
      provider as never,
      ADDRESS,
      ESCROW_CREATED,
      STABILITY_HEAD,
      undefined,
      undefined,
      UNPACED,
    );

    const windows = calls.slice(2);
    expect(calls[1]).toEqual([0, STABILITY_HEAD]);
    expect(windows).toHaveLength(Math.ceil((STABILITY_HEAD - ESCROW_CREATED + 1) / STABILITY_CAP));
    expect(windows.length).toBeGreaterThan(660);
    expect(windows.length).toBeLessThan(670);
    expect(windows.every(([from, to]) => to - from + 1 <= STABILITY_CAP)).toBe(true);
    expect(maxInFlight()).toBeGreaterThan(1);
    expect(logs).toEqual(chainLogs(ESCROW_CREATED, STABILITY_HEAD));
  });

  it('returns logs oldest first when parallel windows finish out of order', async () => {
    const { provider } = stabilityProvider({
      genesisExempt: false,
      latencyMs: () => Math.floor(Math.random() * 3),
    });

    const logs = await getLogsAdaptive(
      provider as never,
      ADDRESS,
      ESCROW_CREATED,
      ESCROW_CREATED + 5_000_000,
      undefined,
      undefined,
      UNPACED,
    );

    const keys = logs.map((log) => [log.blockNumber, log.logIndex]);
    const sorted = [...keys].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    expect(keys).toEqual(sorted);
    expect(logs).toEqual(chainLogs(ESCROW_CREATED, ESCROW_CREATED + 5_000_000));
  });

  it('fails fast, before any window call, when the windows cannot fit the budget at the pace', async () => {
    const { provider, calls } = stabilityProvider({ genesisExempt: false });

    // Defaults: 200 requests/min over 45 s affords ~151 windows; this span needs ~665.
    const err = await getLogsAdaptive(
      provider as never,
      ADDRESS,
      ESCROW_CREATED,
      STABILITY_HEAD,
    ).catch((e) => e);

    expect(err).toBeInstanceOf(EndorsementChainScanBudgetError);
    expect(err).toMatchObject({
      reason: 'TIME',
      scannedFrom: ESCROW_CREATED,
      scannedTo: ESCROW_CREATED - 1,
      targetTo: STABILITY_HEAD,
      requests: 0,
    });
    // Only the full-span call and the block-0 retry: no quota spent on windows.
    expect(calls).toHaveLength(2);
  });

  it('fails fast on the request budget too', async () => {
    const { provider, calls } = stabilityProvider({ genesisExempt: false });

    await expect(
      getLogsAdaptive(
        provider as never,
        ADDRESS,
        ESCROW_CREATED,
        STABILITY_HEAD,
        undefined,
        undefined,
        {
          requestBudget: 50,
          requestsPerMinute: Infinity,
        },
      ),
    ).rejects.toMatchObject({
      name: 'EndorsementChainScanBudgetError',
      reason: 'REQUESTS',
      requests: 0,
    });
    expect(calls).toHaveLength(2);
  });

  it('throws the request budget error mid-scan and returns no partial logs', async () => {
    // 4 windows fit a budget of 5, but every window times out and splits.
    const { provider } = providerReturning((from, to) => {
      if (from === 0 || to - from + 1 > STABILITY_CAP) return stabilityRangeError(to - from + 1);
      if (to - from + 1 > 1_000) return stabilityTimeoutError();
      return chainLogs(from, to);
    });

    const err = await getLogsAdaptive(
      provider as never,
      ADDRESS,
      ESCROW_CREATED,
      ESCROW_CREATED + 100_000,
      undefined,
      undefined,
      { requestBudget: 5, requestsPerMinute: Infinity, concurrency: 1 },
    ).catch((e) => e);

    expect(err).toBeInstanceOf(EndorsementChainScanBudgetError);
    expect(err).toMatchObject({ reason: 'REQUESTS', requests: 5, scannedTo: ESCROW_CREATED - 1 });
  });

  it('spaces call starts by the pace across all concurrent windows', async () => {
    vi.useFakeTimers();
    const starts: number[] = [];
    const { provider } = providerReturning((from, to) => {
      if (from === 0 || to - from + 1 > STABILITY_CAP) return stabilityRangeError(to - from + 1);
      starts.push(Date.now());
      return chainLogs(from, to);
    });

    const pending = getLogsAdaptive(
      provider as never,
      ADDRESS,
      ESCROW_CREATED,
      ESCROW_CREATED + 20 * STABILITY_CAP - 1,
      undefined,
      undefined,
      { requestsPerMinute: 120, concurrency: 5 },
    );
    await vi.runAllTimersAsync();
    await pending;
    vi.useRealTimers();

    expect(starts).toHaveLength(20);
    const gaps = starts.slice(1).map((t, i) => t - starts[i]);
    // 120/min → one call every 500 ms, even with 5 windows in flight.
    expect(Math.min(...gaps)).toBeGreaterThanOrEqual(500);
  });

  it('throws a typed budget error when the time budget runs out', async () => {
    const { provider } = stabilityProvider({ genesisExempt: false, latencyMs: () => 5 });

    await expect(
      getLogsAdaptive(
        provider as never,
        ADDRESS,
        ESCROW_CREATED,
        STABILITY_HEAD,
        undefined,
        undefined,
        { timeBudgetMs: 50, requestsPerMinute: Infinity },
      ),
    ).rejects.toMatchObject({ name: 'EndorsementChainScanBudgetError', reason: 'TIME' });
  });

  it('splits a window that times out and still returns every log', async () => {
    const { provider, calls } = providerReturning((from, to) => {
      if (from === 0) return stabilityRangeError(to + 1);
      if (to - from + 1 > STABILITY_CAP) return stabilityRangeError(to - from + 1);
      if (from === ESCROW_CREATED && to - from + 1 === STABILITY_CAP)
        return stabilityTimeoutError();
      return chainLogs(from, to);
    });

    const logs = await getLogsAdaptive(
      provider as never,
      ADDRESS,
      ESCROW_CREATED,
      ESCROW_CREATED + 100_000,
      undefined,
      undefined,
      UNPACED,
    );

    expect(calls).toContainEqual([ESCROW_CREATED, ESCROW_CREATED + 14_999]);
    expect(logs).toEqual(chainLogs(ESCROW_CREATED, ESCROW_CREATED + 100_000));
  });

  it('lowers concurrency on a persistent rate limit instead of failing the scan', async () => {
    vi.useFakeTimers();
    let throttled = 6;
    const { provider } = providerReturning((from, to) => {
      if (from === 0 || to - from + 1 > STABILITY_CAP) return stabilityRangeError(to - from + 1);
      if (throttled > 0) {
        throttled--;
        return new Error('429 too many requests');
      }
      return chainLogs(from, to);
    });

    const pending = getLogsAdaptive(
      provider as never,
      ADDRESS,
      ESCROW_CREATED,
      ESCROW_CREATED + 3_000_000,
    );
    await vi.runAllTimersAsync();
    await expect(pending).resolves.toEqual(chainLogs(ESCROW_CREATED, ESCROW_CREATED + 3_000_000));
    vi.useRealTimers();
  });

  it('keeps going, slower, when one window at a time is still rate limited', async () => {
    vi.useFakeTimers();
    // 12 throttled answers: three full withRateLimitRetry rounds on a single worker.
    let throttled = 12;
    const starts: number[] = [];
    const { provider } = providerReturning((from, to) => {
      if (from === 0 || to - from + 1 > STABILITY_CAP) return stabilityRangeError(to - from + 1);
      if (throttled > 0) {
        throttled--;
        return new Error('429 too many requests');
      }
      starts.push(Date.now());
      return chainLogs(from, to);
    });

    const pending = getLogsAdaptive(
      provider as never,
      ADDRESS,
      ESCROW_CREATED,
      ESCROW_CREATED + 4 * STABILITY_CAP - 1,
      undefined,
      undefined,
      { concurrency: 1, requestsPerMinute: 120, timeBudgetMs: 120_000 },
    );
    await vi.runAllTimersAsync();
    await expect(pending).resolves.toEqual(
      chainLogs(ESCROW_CREATED, ESCROW_CREATED + 4 * STABILITY_CAP - 1),
    );
    vi.useRealTimers();

    // Pace halved three times: 120 → 60 → 30 → 15/min, i.e. 4 s between calls.
    const gaps = starts.slice(1).map((t, i) => t - starts[i]);
    expect(Math.min(...gaps)).toBeGreaterThanOrEqual(4_000);
  });

  it('rethrows a non-range error from the block-0 retry', async () => {
    const { provider } = providerReturning((from, to) => {
      if (from === 0) return new Error('execution reverted');
      return stabilityRangeError(to - from + 1);
    });

    await expect(
      getLogsAdaptive(provider as never, ADDRESS, ESCROW_CREATED, STABILITY_HEAD),
    ).rejects.toThrow('execution reverted');
  });
});

// --- Other providers: unchanged, never reach the advertised-cap path ---------

describe('getLogsAdaptive on other providers converges to the uncapped result', () => {
  const FROM = 1_000;
  const TO = 61_000;
  const logsBetween = (from: number, to: number) => {
    const logs: Log[] = [];
    for (let block = FROM; block <= TO; block += 997) {
      if (block >= from && block <= to) logs.push({ blockNumber: block, logIndex: 0 });
    }
    return logs;
  };
  const uncapped = logsBetween(FROM, TO);

  it.each([
    [
      'Infura free tier (10 blocks)',
      (from: number, to: number) =>
        to - from + 1 > FREE_TIER_MAX_CHUNK_SIZE ? freeTierError() : logsBetween(from, to),
      FROM,
      FROM + 99,
    ],
    [
      'Alchemy (suggested range)',
      (from: number, to: number) =>
        to - from + 1 > 2_000
          ? new Error(
              `Log response size exceeded. this block range should work: [0x${from.toString(16)}, 0x${(from + 1_999).toString(16)}]`,
            )
          : logsBetween(from, to),
      FROM,
      TO,
    ],
    [
      'no cap, timeouts on large ranges',
      (from: number, to: number) =>
        to - from + 1 > 3_000 ? timeoutError() : logsBetween(from, to),
      FROM,
      TO,
    ],
  ])('%s', async (_name, handler, from, to) => {
    const { provider, calls } = providerReturning(handler);

    const logs = await getLogsAdaptive(provider as never, ADDRESS, from, to);

    expect(logs).toEqual(
      uncapped.filter((log) => log.blockNumber >= from && log.blockNumber <= to),
    );
    // The block-0 retry is Stability-only.
    expect(calls.some(([start]) => start === 0)).toBe(false);
    // The existing sequential walk: window starts never go backwards, and it ends at `to`.
    const starts = calls.slice(1).map(([start]) => start);
    expect(starts).toEqual([...starts].sort((a, b) => a - b));
    expect(calls[calls.length - 1][1]).toBe(to);
  });
});
