export const DEFAULT_KEY = '4d5a4e3f2f6d2b0a1f2e9b8f8a3c7a0b8d4f5c2e7b1a1c3f2e7b8c2d5a4f7e3e';

// Match JSON-RPC / HTTP codes as standalone tokens (not inside block numbers, gas, chain IDs).
const rpcCode = (code: string): string => `(?:^|[^0-9A-Za-z+-])${code}(?![0-9A-Za-z])`;

/** Free-tier eth_getLogs block-range fingerprints (Infura + Alchemy). Not bare -32600. */
export const FREE_TIER_BLOCK_RANGE_RE = new RegExp(
  [
    'free tier',
    String.raw`10\s*block`,
    'block difference',
    String.raw`block range should work:\s*\[0x0,\s*0x9\]`,
    'Upgrade to PAYG',
  ].join('|'),
  'i',
);

/** Infura-style query duration exceeded — shrink by bisect, not free-tier jump. */
export const QUERY_TIMEOUT_ERROR_RE = new RegExp(
  ['query timeout', 'timeout exceeded', 'request timed out', 'context deadline'].join('|'),
  'i',
);

/** Result/response count overflow — shrink window; not free-tier. */
export const RESULT_OVERFLOW_ERROR_RE = new RegExp(
  ['query returned more than', '10,?000 results', 'response size', 'exceeds limit'].join('|'),
  'i',
);

/**
 * Explicit block-range caps (Alchemy “other chains” / “10k blocks”).
 * Not free-tier and not log-count overflow.
 */
export const BLOCK_RANGE_CAP_ERROR_RE = new RegExp(
  [
    'block range',
    '10,?000 block',
    String.raw`up to a \d+\s*block`,
    'blocks? (?:limit|range)',
    String.raw`range (?:is|of) (?:at most )?\d+`,
    rpcCode('-32012'),
  ].join('|'),
  'i',
);

/** Throttling only. "could not coalesce" is an ethers wrapper, not a rate limit by itself. */
export const RATE_LIMIT_ERROR_RE = new RegExp(
  [String.raw`rate[\s-]?limit`, 'too many requests', rpcCode('429'), rpcCode('-32005')].join('|'),
  'i',
);

/**
 * Where a chunked eth_getLogs scan begins after the unchunked full-range query fails.
 * Matches Infura's paid-tier block cap. Unlimited plans (Alchemy paid, Infura
 * enterprise) succeed on the full-span call and never reach this.
 */
export const INITIAL_CHUNK_SIZE = 10_000;
/** Free-tier max eth_getLogs block span (Infura / Alchemy free). */
export const FREE_TIER_MAX_CHUNK_SIZE = 10;
export const MIN_CHUNK_SIZE = 1;

/**
 * Advertised-cap scans (Stability's `-32012 ErrGetLogsExceededMaxAllowedRange`,
 * which names its cap in `data.details.maxAllowedRange`). Only that error reaches
 * these. Every other provider keeps the sequential walk above.
 *
 * Concurrent windows. Pacing (below) sets the request rate; concurrency only
 * hides per-call latency (~0.27 s on Stability), so a few in flight are enough
 * to keep up with the pace.
 */
export const ADVERTISED_CAP_SCAN_CONCURRENCY = 5;
/**
 * Pace for an advertised-cap scan, shared by all concurrent windows. Stability
 * documents 200 requests/minute for its mainnet zgt endpoints (60/min on a free
 * API key, 1,500/min on the public GTN endpoint). At 200/min the 45 s budget
 * allows ~150 windows (4.5M blocks at a 30k cap); longer spans fail fast with
 * EndorsementChainScanBudgetError instead of burning the caller's quota. The
 * block-0 query that normally answers on Stability is a single call and is not paced.
 */
export const ADVERTISED_CAP_SCAN_REQUESTS_PER_MINUTE = 200;
/** Wall-clock budget for an advertised-cap scan. Kept under the 60 s website timeout. */
export const ADVERTISED_CAP_SCAN_TIME_BUDGET_MS = 45_000;
/** eth_getLogs budget for an advertised-cap scan (a 20M span at 30k is ~665 windows). */
export const ADVERTISED_CAP_SCAN_REQUEST_BUDGET = 1_000;
export const RATE_LIMIT_MAX_RETRIES = 3;
export const RATE_LIMIT_BASE_DELAY_MS = 500;
