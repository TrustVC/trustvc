/**
 * Acceptance check for endorsement-chain log scanning against real networks.
 * Not a unit test. No keys are read from the repo: pass RPC URLs via env vars.
 *
 *   STABILITY_RPC_URL=https://rpc.stabilityprotocol.com \
 *   SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/<key> \
 *   npx ts-node --transpile-only scripts/endorsement-chain-acceptance.ts
 *
 * Each case logs every JSON-RPC call (method, duration) and the resulting chain.
 * Set STATIC=1 to use StaticJsonRpcProvider instead of JsonRpcProvider.
 */
import { ethers } from 'ethers';
import { fetchEndorsementChain } from '../src/core/endorsement-chain/useEndorsementChain';

interface Case {
  name: string;
  envVar: string;
  chainId: number;
  registry: string;
  tokenId: string;
  expect?: { events: number; type: string; blockNumber: number };
}

const CASES: Case[] = [
  {
    name: 'Stability mainnet',
    envVar: 'STABILITY_RPC_URL',
    chainId: 101010,
    registry: '0x7202363bBDb126036F7C3243Ebac310d9d145040',
    tokenId: '0xde41dcfc12adfc113e11cef2b9a8e7bb016d0d6843a4d05d9e11e13374d43ad2',
    expect: { events: 1, type: 'INITIAL', blockNumber: 23_947_084 },
  },
  // Same documents as src/__tests__/fixtures/endorsement-chain.ts. The task brief's Sepolia
  // pair (0x7202…5040) has no contract on Sepolia, so it cannot be fetched there.
  {
    name: 'Sepolia, Token Registry V4',
    envVar: 'SEPOLIA_RPC_URL',
    chainId: 11155111,
    registry: '0x689a6a40647a383274f947e14f210ae64eb2b9c2',
    tokenId: '0x69e10a3bfb000b3a84bddd7a6865df0195c4cde17454ddd824640cebcd0b71bb',
  },
  {
    name: 'Sepolia, Token Registry V5',
    envVar: 'SEPOLIA_RPC_URL',
    chainId: 11155111,
    registry: '0x3A5f212f1D1bf90a8a0B7530698e25620DEb166B',
    tokenId: '0x951b39bcaddc0e8882883db48ca258ca35ccb01fee328355f0dfda1ff9be9990',
  },
];

function loggingProvider(url: string, chainId: number, counts: Map<string, number>) {
  const Base = process.env.STATIC
    ? ethers.providers.StaticJsonRpcProvider
    : ethers.providers.JsonRpcProvider;
  const provider = new Base(url, chainId);
  const send = provider.send.bind(provider);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  provider.send = async (method: string, params: any[]) => {
    counts.set(method, (counts.get(method) ?? 0) + 1);
    const started = Date.now();
    const range = method === 'eth_getLogs' ? ` ${params[0]?.fromBlock}→${params[0]?.toBlock}` : '';
    try {
      const result = await send(method, params);
      console.log(`  ${method}${range} ok ${Date.now() - started}ms`);
      return result;
    } catch (err) {
      console.log(
        `  ${method}${range} ERR ${Date.now() - started}ms ${(err as Error).message.slice(0, 80)}`,
      );
      throw err;
    }
  };
  return provider;
}

async function run(c: Case): Promise<boolean> {
  const url = process.env[c.envVar];
  if (!url) {
    console.log(`\n# ${c.name}: skipped (${c.envVar} not set)`);
    return true;
  }
  console.log(`\n# ${c.name}`);
  const counts = new Map<string, number>();
  const provider = loggingProvider(url, c.chainId, counts);
  const started = Date.now();
  try {
    const chain = await fetchEndorsementChain(c.registry, c.tokenId, provider);
    const seconds = (Date.now() - started) / 1000;
    console.log(
      `  → ${chain.length} event(s) in ${seconds.toFixed(1)}s`,
      Object.fromEntries(counts),
    );
    for (const event of chain) console.log(`    ${event.type} @ ${event.blockNumber}`);
    if (!c.expect) return true;
    const ok =
      chain.length === c.expect.events &&
      chain[0]?.type === c.expect.type &&
      chain[0]?.blockNumber === c.expect.blockNumber &&
      seconds < 15;
    console.log(ok ? '  PASS' : `  FAIL (expected ${JSON.stringify(c.expect)} in < 15s)`);
    return ok;
  } catch (err) {
    console.log(`  FAIL after ${((Date.now() - started) / 1000).toFixed(1)}s:`, err);
    return false;
  }
}

(async () => {
  let ok = true;
  for (const c of CASES) ok = (await run(c)) && ok;
  process.exit(ok ? 0 : 1);
})();
