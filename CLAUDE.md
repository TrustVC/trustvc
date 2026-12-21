# CLAUDE.md

Guidance for working in this repo — for human developers and for Claude Code.

> **Keep this file alive.** It's only useful if it stays true. Treat it as part of the
> code: when a change makes something here wrong or incomplete, update it *in the same
> commit/PR*. See [Maintaining this file](#maintaining-this-file).

## What this repo is

`@trustvc/trustvc` is the **umbrella SDK** that ties together document issuance,
signing and verification across **two worlds**:

- **OpenAttestation / OpenCert** — hash-based documents, token registry / document
  store, on-chain transferable records (ethers + hardhat).
- **W3C Verifiable Credentials / Presentations** — Data Integrity proofs, selective
  disclosure, DID-based issuers/holders.

It depends on the **published** `@trustvc/w3c*` packages (the crypto core lives in the
separate `w3c` monorepo — see [w3c section](#relationship-to-the-w3c-monorepo)):

```
@trustvc/w3c  @trustvc/w3c-vc  @trustvc/w3c-context
@trustvc/w3c-credential-status                        → pinned ^2.6.0
@trustvc/w3c-issuer                                   → pinned ^2.3.0
```

Source map (`src/`):

| Path | What |
| --- | --- |
| `src/core/verify.ts` | **`verifyDocument()`** — the unified verify entry point (OA + W3C). |
| `src/core/endorsement-chain/useEndorsementChain.ts` | **`fetchEndorsementChain()`** — unified V4/V5/Obligation escrow path (auto-detects contract type). |
| `src/verify/verify.ts` | `verificationBuilder`, `openAttestationVerifiers`, `w3cVerifiers`. |
| `src/verify/fragments/` | Verifier fragments by dimension: `document-integrity`, `document-status`, `issuer-identity`, `presentation`. |
| `src/w3c/` | The W3C surface: `sign`, `derive`, `verify`, **`presentation`** (VP wrappers), `types`. |
| `src/inline-html-template/` | `INLINE_HTML_TEMPLATE` renderMethod: compression (`compressTemplate` → string for `DocumentBuilder.inlineHtmlTemplate()`, `decompressInlineHtmlTemplate` after verify) selection (`getRenderMethods` → `{ inlineHtmlTemplate, renderer }`: try inline first, fall back to the renderer URL) and rendering (`findInlineHtmlTemplateRenderMethod`, `fillInlineHtmlTemplate`, `buildInlineHtmlTemplateSrcdoc`, `renderInlineHtmlTemplate` → sandboxed `srcdoc` iframe, `printInlineHtmlTemplate` → prints only that iframe). Rendering is **browser-only at call time** (DOMParser); safe to import in Node. Also exported as `@trustvc/trustvc/inline-html-template`. Signed `template` is always the compressed string — the render-method-context-v2 term is a plain string. |

## Commands

Node **≥ 20** — `engines` is enforced. Use `nvm use 20`; on Node 18 the install/tests fail.

```bash
npm test                 # vitest --run --test-timeout=15000
npm run type-check       # tsc --noEmit
npm run lint             # eslint, --max-warnings=0 (CI fails on ANY warning)
npm run build            # clean + tsup
npm run test:e2e         # hardhat node + on-chain tests (token registry / document store)

# One file / one test:
npx vitest --run src/__tests__/w3c/presentation.test.ts
npx vitest --run <file> -t "does not match the holder"
```

**Before "done": run `npm run type-check` AND `npm run lint`.** `lint` is
`--max-warnings=0`; a single warning is a red build.

**Tests hit the network.** did:web resolution and StatusList fetches go to
`trustvc.github.io` (e.g. `.../did/1`, `.../credentials/statuslist/1`). These are real
integration checks — don't mock them away. On-chain tests need the hardhat node
(`test:e2e`).

## Verifiable Presentations (`src/w3c/presentation.ts`)

The trustvc layer is **opinionated**: it wraps the raw `@trustvc/w3c-vc` primitives and
**enforces policies so callers can't disable them.**

**`signW3CPresentation(credentials, keyPair, options)`** — create **and** sign in one
call. Enforced:
- **`fullDisclosure`** — a base (non-derived) SD credential is **auto-full-disclosed**;
  callers may pass underived credentials.
- **`checkHolderBinding`** — signing-key DID **==** holder **==** every
  `credentialSubject.id`. The **issuer is deliberately NOT part of this** — a credential
  issued by a different party (e.g. a did:web issuer) is fine.
- **Mandatory lifetime** — the caller MUST pass `expiresInSeconds` or `validUntil`.
- **`version: 'v2'`** — the presentation **envelope is always VC Data Model v2.0**
  (`validFrom`/`validUntil`); `version` is dropped from the caller options. Embedded
  credentials keep their own version (a v1.1 VC can sit inside a v2 envelope).
- Suite is `ecdsa-rdfc-2019` (a non-ECDSA key → error). `challenge` → `authentication`
  proof; no challenge → `assertionMethod`.

**`verifyW3CPresentation(presentation, options)`** — enforces **`checkHolderBinding`**;
verifies each embedded credential (signature **+ expiry + revocation**) and the holder
proof. An unsigned VP **fails** here.

**When you add or change a policy, change it in the wrapper — not by trusting callers —
and keep create/verify symmetric** (if create rejects something, verify must too).

## VP verification fragments (`src/verify/fragments/presentation/`)

Three aggregate verifiers plug into `verifyDocument()`'s pipeline via `w3cVerifiers`:

- `w3cVpSignatureIntegrity` (DOCUMENT_INTEGRITY) — **requires a holder proof** (unsigned
  → INVALID), verifies the proof crypto + **each embedded credential's signature**, and
  enforces **holder binding** in-fragment. This fragment is **strictly cryptographic**:
  embedded credentials are checked with `verifyCredential` (signature only), **not**
  `verifyPresentation`'s `credentialResults` — the latter folds expiry/revocation into
  `verified`, and those are DOCUMENT_STATUS concerns, not integrity. Freshness
  (challenge/domain) is also out of scope — a stateless pipeline can't check it.
- `w3cVpCredentialStatus` (DOCUMENT_STATUS) — VP expiry + each embedded credential's
  **temporal validity** (expiry / not-yet-valid, honouring v2 `validFrom`/`validUntil`
  and v1.1 `issuanceDate`/`expirationDate`) + StatusList revocation.
- `w3cVpIssuerIdentity` (ISSUER_IDENTITY) — each embedded issuer resolves.

**Layer split (why an expired embedded VC lands in STATUS, not INTEGRITY):** temporal
validity is a *status* property, so it's judged by `w3cVpCredentialStatus`. INTEGRITY
answers only "is every signature authentic + is the holder bound". If you move a check
between these two fragments, move its test with it — an expired embedded VC must stay
caught *somewhere*.

### Failure codes and user-facing copy

Every INVALID/ERROR fragment these verifiers emit carries a **`reason.code` from `W3CVpCode`**
(`w3cVpVerifier.ts`) plus **`data.credentialIndices`** naming the embedded credential(s) at
fault. `reason.message` is *developer-facing prose* — free to be reworded in any release. **The
code is the contract.** A consumer that regexes the message will break quietly.

`getVerificationError(fragments, document?)` (`src/utils/fragment/`) is the supported way to
render a failure: it returns `{ type, title, message, code, codeString, credentialIndices }`
with **both strings already resolved** from `errorMessages.MESSAGES` — a UI renders them and
writes no copy of its own. It falls back to `errorMessageHandling` for OA documents.

Two things make this more than a lookup table:

- **`errorMessageHandling` could not express a presentation.** It is OA-shaped (one issuer, one
  status), so its W3C branch could only answer HASH/IDENTITY/INVALID — every VP failure came out
  as *"Document has been tampered with"*. The `PRESENTATION_*` / `CREDENTIAL_*` types exist
  because **envelope and embedded credential have opposite remedies**: an expired presentation
  is the holder's to fix (present again), an expired credential is the issuer's (reissue —
  presenting again *can never work*). Same word "expired", different party. Never merge them.
- **`CODE_PRIORITY` (`presentationError.ts`) is behaviour, not style.** Issuer resolution and
  revocation are ranked ahead of signature failures because they are **root causes**: verifying
  an embedded credential's signature needs its issuer's key, so an unpublished did:web *also*
  fails integrity with a raw TypeError. Ranked the other way, an intact document is reported to
  its holder as tampered with.

Copy naming a credential uses `{credentials}` + `failureMessagePlural`, filled by
`nameCredentials()` (`src/w3c/credentialLabel.ts`) as `Credential 2 ("BILL OF LADING")` —
**position and label together**. Position alone names nothing on screen (renderers label tabs by
template or type); label alone is ambiguous (two bills of lading give two identical tabs).

Adding a code means: the enum, `CODE_TO_TYPE`, `CODE_PRIORITY`, a TYPE + MESSAGES entry, and a
case in `verificationError.test.ts` — the "every code resolves" test fails otherwise.

**Known gap, accepted deliberately:** `CREDENTIAL_STATUS_UNSUPPORTED` outranks
`CREDENTIAL_SIGNATURE_INVALID`, so swapping a credential's status method for an unevaluable one
— evading a revocation check — is reported as *"we cannot check the status"* rather than as an
altered document, even though the signature provably fails. It is ranked this way so a
presentation from another implementation, using a status method we do not implement but
otherwise intact, is told what is wrong instead of being accused of forgery; that case is the
common one. `reportsStatusRatherThanTampering` pins the choice and fails if the order changes.

## Endorsement chain (`src/core/endorsement-chain/useEndorsementChain.ts`)

**`fetchEndorsementChain()`** is the single public path for Token Registry V4/V5 and
Obligation/BoE titles. It auto-detects the escrow contract via `supportsInterface`
(including `v5SupportInterfaceIds.ObligationEscrow` around the obligation check).

These public aliases were removed:

| Removed | Use instead |
| --- | --- |
| `fetchObligationEndorsementChain` | `fetchEndorsementChain` |
| `fetchEscrowTransfersObligation` | `fetchEscrowTransfersV5` (auto-detects obligation status events) |
| `ObligationEscrowInterface` | `v5SupportInterfaceIds.ObligationEscrow` |

Do **not** re-add the removed aliases. User-facing docs also live in `README.md`
(Obligation Registry section).

## Gotchas (hard-won — add to this list)

- **Endorsement chain has one public path.** See
  [Endorsement chain](#endorsement-chain-srccoreendorsement-chainuseendorsementchaints)
  — do not re-add `fetchObligationEndorsementChain`, `fetchEscrowTransfersObligation`,
  or `ObligationEscrowInterface`.
- **`eth_getLogs` is one full-span call, then capped chunks.** `getLogsAdaptive`
  requests `fromBlock`→`toBlock` once (mint/shred bounds, or the creation-block
  floor through latest). Unlimited plans finish there. A range, timeout, or
  too-many-logs error walks forward one window at a time. 10,000 blocks is the
  default window and 10 blocks is the free-tier cap, not fixed start or shrink
  sizes. Exact window selection and retries, including provider-suggested spans
  and repeated free-tier errors, are in `startingChunk` and `shrinkChunk`. Rate
  limits retry 3 times, then throw. Any other error throws. Never return a
  partial chain, and do not scan chunks in parallel.
- **Stability caps `eth_getLogs` at 30,000 blocks, except from block 0.** Over the cap it
  returns `-32012` with `data.details.maxAllowedRange`. A query with `fromBlock: 0x0` is
  exempt for any `toBlock`, including numeric. `<creation>`→`latest` and `0x1`→`latest`
  are capped, so the tag form alone does not help. Only that structured cap
  (`advertisedRangeCap`) routes into `scanAdvertisedCap`, which first retries from block 0 and
  filters client-side, then falls back to cap-sized windows run in parallel under a time and
  request budget (`EndorsementChainScanBudgetError`, never partial logs). Stability limits per
  *minute* (60 free key / 200 zgt / 1,500 GTN), so those windows are paced
  (`ADVERTISED_CAP_SCAN_REQUESTS_PER_MINUTE`, halved on a lasting 429), and a span that cannot
  fit the budget at that pace throws before the first window call. Other providers never
  reach that path, so keep it gated on the structured cap, not on message text.
- **Obligation scan bounds come from the contract.** Use `mintBlock()` as `fromBlock`
  and `shredBlock()` as `toBlock` when shredded (`shredBlock > 0`); active docs still
  scan through `latest`. Do not scan past shred into empty tip history.
- **Obligation mint merges to INITIAL.** ObligationEscrow emits `StatusInitialized`
  in the same tx as `TokenReceived(isMinting)` (often *before* it in log order).
  `mergeTransfersV5` must prefer `INITIAL` so owner/holder/remarks match classic ETR
  mint rows. Do not let `STATUS_INITIALIZED` win that merge.
- **eBoE shred last parties + reason come from the contract.** ObligationEscrow
  persists `lastBeneficiary` / `lastHolder` in `_deactivate` and emits them on
  `Shred` with `TerminationReason`. Reject/discharge auto-shred in the same tx —
  `mergeTransfersV5` must keep `STATUS_REJECTED` / `STATUS_DISCHARGED` (not
  `RETURN_TO_ISSUER_ACCEPTED`, which is classic ETR shred only). Still copy
  `owner`/`holder`/`terminationReason` from `Shred`. Do not reconstruct parties
  from transfer history as the primary source of truth. Classic ETR shred UI still
  blanks parties (no reason field). **ABI break:** redeploy or upgrade obligation
  registries / escrow impl before validating against live docs.
- **Selective disclosure keeps the subject `id`.** If a credential was issued *with* a
  `credentialSubject.id`, deriving it (even revealing only other fields) **retains that
  id**. To test/produce a credential with *no* subject id, it must be issued without one.
- **Holder binding is string-equality of DIDs and is method-agnostic** (did:key and
  did:web both work). It's independent of the issuer.
- **StatusList test indices** on `.../statuslist/1` (a **StatusList2021Credential**): index
  **5 → revoked**, index **10 → not revoked**. `.../statuslist/2` is the **BitstringStatusList**
  equivalent — indices **5–9 → revoked**, others not (so 5 → revoked, 10 → not revoked, same
  mnemonic). Reuse these instead of inventing new ones.
- **Test fixtures share key material** across did:key and did:web (the same ECDSA key is
  published under `did:key:zDnae…` and `did:web:trustvc.github.io:did:1#multikey-1`). Handy
  for tests, but it means "different DID" ≠ "different key" in fixtures.
- **`VerificationFragment` is a union** — `reason`/`data` aren't on every member; narrow or
  cast when asserting on them in tests.
- **AWS KMS `GetPublicKey` responses can't be parsed by scanning for a `0x04` marker
  byte.** The DER `SubjectPublicKeyInfo` wraps the raw uncompressed secp256k1 point
  (`0x04 || X || Y`) as the trailing bytes of the structure, but the 64-byte `X || Y`
  coordinates can themselves contain the byte value `0x04` — a `lastIndexOf(0x04)` scan
  can find a false marker inside the coordinates instead of the real prefix. The point is
  reliably the **last 65 bytes** of the DER blob; slice from the end, not by searching for
  a marker byte. See `src/utils/aws-kms-signer/viem-kms-account.ts`.

- **DOM code needs jsdom in tests and `/* global X */` for jsdoc.** Vitest runs in Node by
  default — DOM-touching test files start with `// @vitest-environment jsdom`. ESLint has no
  browser globals configured, so `jsdoc/no-undefined-types` rejects `{HTMLElement}` etc.
  unless the file declares them (`/* global HTMLElement */`).
- **Inline HTML template bindings never use `innerHTML` for data.** `data-field` → `textContent`,
  `data-field-src` → `src` only. Don't add a generic attribute binder (e.g. `href` would
  reopen script injection from credential values).
- **Inline HTML templates render only in a sandboxed iframe, never in the host page.** Template
  HTML is issuer-controlled; DOMParser stops `<script>` but not `onerror=` / `onload=` /
  `javascript:` (verified in Chrome and Edge), and Shadow DOM is not a security boundary.
  `renderInlineHtmlTemplate` uses `sandbox="allow-same-origin allow-modals"` with **no
  `allow-scripts`** (with same-origin it would let the frame remove its own sandbox) plus a
  CSP `<meta>` (`INLINE_HTML_TEMPLATE_CSP`, `default-src 'none'`). Same-origin is only there so
  the host can size the frame, cancel link clicks (a plain `<a href>` would otherwise load an
  unsigned page inside the frame) and print it; `allow-modals` only because browsers ignore
  `print()` on a sandboxed frame without it. `printInlineHtmlTemplate(host)` prints just the
  frame and must be called from a user gesture. Template `<meta>` / `<base>` / `<link>` are
  stripped from the body after filling — a meta refresh would otherwise navigate the frame to
  an unsigned page, which neither the sandbox nor the CSP stops.
- **`createPresentation` validates embedded credentials against its `now`.** Building a VP with
  a `now` earlier than a credential's `validFrom` throws *"credential at index 0 is not yet
  valid"* at creation, before any verification runs. To fixture an expired VP, set `now` after
  the credential's `validFrom` and use a short `expiresInSeconds`.
- **`src/__tests__/core/endorsement-chain.test.ts` needs live RPC** for ~10 chains; it fails
  offline (24 tests) regardless of your change. Check against a clean tree before blaming it.

## Relationship to the w3c monorepo

The VP/VC crypto logic lives in `@trustvc/w3c-vc` (separate repo, `../w3c-10`). To test an
**unpublished** w3c-vc change here, `npm pack` it there and install the tarball; once
published, repoint the dep to the version (e.g. `^2.6.0`). Real changes should be validated
here because this repo resolves the packages' full dep tree (and stricter jsonld) — a
green w3c-vc build alone doesn't prove integration.

## Conventions

- **No `!` non-null assertions** in tests — use the `assertDefined` helper.
- Prefer `as never` at test boundaries for intentionally loose fixture typing; avoid `any`.
- Conventional commits (commitlint + semantic-release drive versioning/CHANGELOG).
- Match the surrounding file's style; keep comments explaining *why* for the subtle rules
  above.

## Maintaining this file

**Documentation-as-code. Keep it in sync in the same change that makes it stale — not
"later".** Update this file when your change touches:

- **A public export or its behavior** (a new/renamed function, changed signature).
- **A VP policy or invariant** — the enforced flags, holder binding, v2 lock, create/verify
  symmetry, the fragment pipeline's proof-presence check.
- **A failure code, its copy, or its priority** — `W3CVpCode`, `CODE_TO_TYPE`, `CODE_PRIORITY`,
  or the presentation entries in the `errorMessages` catalogue. These are a published contract
  that UIs render verbatim.
- **Commands, tooling, or Node/engine requirements** — keep the Commands section runnable.
- **A gotcha you just spent time on** — new gotchas are the highest-value additions.

Guidelines: small-and-true beats big-and-stale (delete guidance that no longer holds);
keep it repo-specific and actionable; link to source-of-truth over duplicating detail;
preserve the *why* on load-bearing rules.

**For Claude Code specifically:** at the end of a task that changed any of the above,
check whether this file is now inaccurate and propose the edit as part of the same
work — don't wait to be asked.
