## [2.17.0-beta.3](https://github.com/TrustVC/trustvc/compare/v2.17.0-beta.2...v2.17.0-beta.3) (2026-12-21)


### Bug Fixes

* scan endorsement chains fast on Stability's 30k-block getLogs cap ([#188](https://github.com/TrustVC/trustvc/issues/188)) ([2c400e0](https://github.com/TrustVC/trustvc/commit/2c400e033d07e7f3edeee3c8dead3d6db473c31c))

## [2.17.0-beta.2](https://github.com/TrustVC/trustvc/compare/v2.17.0-beta.1...v2.17.0-beta.2) (2026-12-11)


### Bug Fixes

* bump @trustvc/w3c and @trustvc/w3c-vc to ^2.6.3 ([#187](https://github.com/TrustVC/trustvc/issues/187)) ([3347b80](https://github.com/TrustVC/trustvc/commit/3347b801e504782c7c283cbb69649bcd80ddc9c1))


### Miscellaneous Chores

* **release:** 2.16.1 [skip ci] ([a3f946c](https://github.com/TrustVC/trustvc/commit/a3f946ca42509d88d345ec6393f554b074a0490d)), closes [#187](https://github.com/TrustVC/trustvc/issues/187)

## [2.17.0-beta.1](https://github.com/TrustVC/trustvc/compare/v2.16.0...v2.17.0-beta.1) (2026-12-09)


### Features

* add EIP-7702 gasless functions with full test coverage ([e8d8b21](https://github.com/TrustVC/trustvc/commit/e8d8b214b96107dce44a0e1499cb8d05f0365c3b))
* **eip7702:** export contract ABIs via eip7702Abis from @trustvc/trustvc ([59531e8](https://github.com/TrustVC/trustvc/commit/59531e883d18f9973498957a7c3a2112a05803ee))
* Endorsement Chain ([#165](https://github.com/TrustVC/trustvc/issues/165)) ([cb4d1c3](https://github.com/TrustVC/trustvc/commit/cb4d1c3784a8909e828671377411fab206aa245e))
* enhance log fetching and error handling in endorsement chain ([#168](https://github.com/TrustVC/trustvc/issues/168)) ([accf85f](https://github.com/TrustVC/trustvc/commit/accf85f94177d7148e4e18ffddca55bf5bef7907))
* implement obligation registry functions and enhance document bu… ([#155](https://github.com/TrustVC/trustvc/issues/155)) ([2a3cf11](https://github.com/TrustVC/trustvc/commit/2a3cf11da14f5767f837c8489174fb565ee4a588))
* update package ([#175](https://github.com/TrustVC/trustvc/issues/175)) ([2e73248](https://github.com/TrustVC/trustvc/commit/2e73248ccf87af36a913b6924f406d082388dd79))


### Bug Fixes

* add --legacy-peer-deps to npm ci in all workflows ([44fa8ef](https://github.com/TrustVC/trustvc/commit/44fa8ef5be219d7f1522f3eaa9f259b7352e4022))
* boe fix on shred ([#157](https://github.com/TrustVC/trustvc/issues/157)) ([a635cfc](https://github.com/TrustVC/trustvc/commit/a635cfc980d6346f44c55e908ec3fdaaae866d4d))
* boe heap issue ([#156](https://github.com/TrustVC/trustvc/issues/156)) ([b997db7](https://github.com/TrustVC/trustvc/commit/b997db778d14de061f6e773ef31988a52ccebda0))
* eip imports for new beta version ([#167](https://github.com/TrustVC/trustvc/issues/167)) ([2eb6883](https://github.com/TrustVC/trustvc/commit/2eb688368eb94d8b172f7c7ba0077d75768e40a9))
* export gaslessConstants object from eip7702-functions ([#158](https://github.com/TrustVC/trustvc/issues/158)) ([eef14bf](https://github.com/TrustVC/trustvc/commit/eef14bf7f6cdbb77c872f2796ea33ef56abde35a))
* increase Node heap to 4GB for tsup build to prevent OOM in DTS worker ([c9152db](https://github.com/TrustVC/trustvc/commit/c9152dbfe411b32c6f96422ab8cd80828c6dc825))
* inline template ([#177](https://github.com/TrustVC/trustvc/issues/177)) ([8a7a69c](https://github.com/TrustVC/trustvc/commit/8a7a69c793db08c0af64ba96d6e5c0ae6b858525))
* merge conflict ([#172](https://github.com/TrustVC/trustvc/issues/172)) ([7ceaa82](https://github.com/TrustVC/trustvc/commit/7ceaa824d658fb77cfe6e607b2ab7b6c66116f88)), closes [#170](https://github.com/TrustVC/trustvc/issues/170) [#170](https://github.com/TrustVC/trustvc/issues/170)
* snyk errors ([#169](https://github.com/TrustVC/trustvc/issues/169)) ([daa240f](https://github.com/TrustVC/trustvc/commit/daa240f2bb84ee3fde17a45567fbfdfc1561bc78))


### Miscellaneous Chores

* **release:** 2.15.0-beta.1 [skip ci] ([726e6a0](https://github.com/TrustVC/trustvc/commit/726e6a0da28fe80a1fe1077d31588e0b8e4060a3))
* **release:** 2.15.0-beta.2 [skip ci] ([bc3eba0](https://github.com/TrustVC/trustvc/commit/bc3eba05e4373d9d61bac5c5c598c4f362ab0e94))
* **release:** 2.15.0-beta.3 [skip ci] ([0f56031](https://github.com/TrustVC/trustvc/commit/0f56031de0cf2923c881eff86351dd5d543869b5)), closes [#155](https://github.com/TrustVC/trustvc/issues/155) [#156](https://github.com/TrustVC/trustvc/issues/156)
* **release:** 2.15.0-beta.4 [skip ci] ([6c3668f](https://github.com/TrustVC/trustvc/commit/6c3668f230a247bc05786c3b89d90b5aa6776e83)), closes [#157](https://github.com/TrustVC/trustvc/issues/157)
* **release:** 2.16.0-beta.1 [skip ci] ([c031e6a](https://github.com/TrustVC/trustvc/commit/c031e6a47f83446b2235bd7e733c446d7d616ccd)), closes [#155](https://github.com/TrustVC/trustvc/issues/155) [#157](https://github.com/TrustVC/trustvc/issues/157) [#156](https://github.com/TrustVC/trustvc/issues/156) [#155](https://github.com/TrustVC/trustvc/issues/155) [#156](https://github.com/TrustVC/trustvc/issues/156) [#157](https://github.com/TrustVC/trustvc/issues/157)
* **release:** 2.16.0-beta.10 [skip ci] ([08412be](https://github.com/TrustVC/trustvc/commit/08412bef658d3b11f3a09002b8e0579678832e04)), closes [#175](https://github.com/TrustVC/trustvc/issues/175)
* **release:** 2.16.0-beta.11 [skip ci] ([bcfffde](https://github.com/TrustVC/trustvc/commit/bcfffdeb1a897cceb2ddc352b921812ceea44f29)), closes [#177](https://github.com/TrustVC/trustvc/issues/177)
* **release:** 2.16.0-beta.12 [skip ci] ([c9881bf](https://github.com/TrustVC/trustvc/commit/c9881bf7e82f5fcad3bf17b0bf22fd3e51d78d1a)), closes [#182](https://github.com/TrustVC/trustvc/issues/182) [#182](https://github.com/TrustVC/trustvc/issues/182)
* **release:** 2.16.0-beta.13 [skip ci] ([aac790c](https://github.com/TrustVC/trustvc/commit/aac790c2b8be9cb86c09869c7fdbdb06ef2109bf)), closes [TrustVC/w3c#118](https://github.com/TrustVC/w3c/issues/118) [TrustVC/w3c#118](https://github.com/TrustVC/w3c/issues/118) [TrustVC/w3c#118](https://github.com/TrustVC/w3c/issues/118) [TrustVC/w3c#118](https://github.com/TrustVC/w3c/issues/118)
* **release:** 2.16.0-beta.2 [skip ci] ([fad0788](https://github.com/TrustVC/trustvc/commit/fad07888a8ae162a985ea80ffb25295899540592)), closes [#158](https://github.com/TrustVC/trustvc/issues/158)
* **release:** 2.16.0-beta.3 [skip ci] ([09f333e](https://github.com/TrustVC/trustvc/commit/09f333ef1edffdd1a65e7a0a7537517a2f187677)), closes [#159](https://github.com/TrustVC/trustvc/issues/159) [#159](https://github.com/TrustVC/trustvc/issues/159)
* **release:** 2.16.0-beta.4 [skip ci] ([e9f0212](https://github.com/TrustVC/trustvc/commit/e9f02124d5cac8630ed82be7f185f213a92f497e)), closes [#167](https://github.com/TrustVC/trustvc/issues/167) [#160](https://github.com/TrustVC/trustvc/issues/160)
* **release:** 2.16.0-beta.5 [skip ci] ([a4a9832](https://github.com/TrustVC/trustvc/commit/a4a98327e937b277bcc8a5fe1ae96dc56e9cbf12)), closes [#165](https://github.com/TrustVC/trustvc/issues/165)
* **release:** 2.16.0-beta.6 [skip ci] ([d8125e1](https://github.com/TrustVC/trustvc/commit/d8125e13f731941f0796ebc6a942a91f7375e1c6)), closes [#166](https://github.com/TrustVC/trustvc/issues/166) [#166](https://github.com/TrustVC/trustvc/issues/166)
* **release:** 2.16.0-beta.7 [skip ci] ([3ee0d9e](https://github.com/TrustVC/trustvc/commit/3ee0d9e4a80e03e1f391cfb1478f43c49773e459)), closes [#168](https://github.com/TrustVC/trustvc/issues/168)
* **release:** 2.16.0-beta.8 [skip ci] ([833d663](https://github.com/TrustVC/trustvc/commit/833d66338a5dfe399e74d3facdba33f7259b3621)), closes [#169](https://github.com/TrustVC/trustvc/issues/169)
* **release:** 2.16.0-beta.9 [skip ci] ([3b4216d](https://github.com/TrustVC/trustvc/commit/3b4216d09a87f73d88f4fd561eb9b108d490679c)), closes [#170](https://github.com/TrustVC/trustvc/issues/170) [#170](https://github.com/TrustVC/trustvc/issues/170) [#174](https://github.com/TrustVC/trustvc/issues/174) [#170](https://github.com/TrustVC/trustvc/issues/170) [#170](https://github.com/TrustVC/trustvc/issues/170) [#174](https://github.com/TrustVC/trustvc/issues/174)
* replace local eip7702 file ref with npm package @trustvc/eip7702@^1.0.0-beta.1 ([bc81fb5](https://github.com/TrustVC/trustvc/commit/bc81fb5fae6c52b3e0fe16ca5e7e7d6f1023c857))
* update @tradetrust-tt/token-registry-v5 to version 5.6.0-beta.2 ([#160](https://github.com/TrustVC/trustvc/issues/160)) ([a9f85c4](https://github.com/TrustVC/trustvc/commit/a9f85c4d895b91a1b01645c42a7e6764dcb1d8e2))

## [2.16.0](https://github.com/TrustVC/trustvc/compare/v2.15.6...v2.16.0) (2026-12-09)


### Features

* **verify:** machine-readable VP failure codes and resolved user copy ([#186](https://github.com/TrustVC/trustvc/issues/186)) ([ab007aa](https://github.com/TrustVC/trustvc/commit/ab007aa24eb751a78361eabe54ec8fb1949f4551))

## [2.16.0-beta.13](https://github.com/TrustVC/trustvc/compare/v2.16.0-beta.12...v2.16.0-beta.13) (2026-12-07)


### Bug Fixes

* update @trustvc/w3c-context to 2.6.1 ([#184](https://github.com/TrustVC/trustvc/issues/184)) ([ea23a1f](https://github.com/TrustVC/trustvc/commit/ea23a1fed01b21e89874aa09a45a6f3d6587d9bc)), closes [TrustVC/w3c#118](https://github.com/TrustVC/w3c/issues/118) [TrustVC/w3c#118](https://github.com/TrustVC/w3c/issues/118)


### Miscellaneous Chores

* **release:** 2.15.6 [skip ci] ([54d1c9f](https://github.com/TrustVC/trustvc/commit/54d1c9f4fe3a94c16c84e86f6152ef6f83433d82)), closes [TrustVC/w3c#118](https://github.com/TrustVC/w3c/issues/118) [TrustVC/w3c#118](https://github.com/TrustVC/w3c/issues/118)

## [2.15.6](https://github.com/TrustVC/trustvc/compare/v2.15.5...v2.15.6) (2026-12-07)


### Bug Fixes

* update @trustvc/w3c-context to 2.6.1 ([#184](https://github.com/TrustVC/trustvc/issues/184)) ([ea23a1f](https://github.com/TrustVC/trustvc/commit/ea23a1fed01b21e89874aa09a45a6f3d6587d9bc)), closes [TrustVC/w3c#118](https://github.com/TrustVC/w3c/issues/118) [TrustVC/w3c#118](https://github.com/TrustVC/w3c/issues/118)

## [2.16.0-beta.12](https://github.com/TrustVC/trustvc/compare/v2.16.0-beta.11...v2.16.0-beta.12) (2026-12-02)


### Bug Fixes

* update trustvc/w3c package ([#182](https://github.com/TrustVC/trustvc/issues/182)) ([d17f0ce](https://github.com/TrustVC/trustvc/commit/d17f0ce26e5bf92d8fd62f91befc9d1aa45f4c33))


### Miscellaneous Chores

* **release:** 2.15.5 [skip ci] ([ce3918c](https://github.com/TrustVC/trustvc/commit/ce3918c3706974da3b5173a331c64dd22c3a71bf)), closes [#182](https://github.com/TrustVC/trustvc/issues/182)

## [2.15.5](https://github.com/TrustVC/trustvc/compare/v2.15.4...v2.15.5) (2026-12-02)


### Bug Fixes

* update trustvc/w3c package ([#182](https://github.com/TrustVC/trustvc/issues/182)) ([d17f0ce](https://github.com/TrustVC/trustvc/commit/d17f0ce26e5bf92d8fd62f91befc9d1aa45f4c33))

## [2.16.0-beta.11](https://github.com/TrustVC/trustvc/compare/v2.16.0-beta.10...v2.16.0-beta.11) (2026-10-23)


### Bug Fixes

* inline template ([#177](https://github.com/TrustVC/trustvc/issues/177)) ([8a7a69c](https://github.com/TrustVC/trustvc/commit/8a7a69c793db08c0af64ba96d6e5c0ae6b858525))

## [2.16.0-beta.10](https://github.com/TrustVC/trustvc/compare/v2.16.0-beta.9...v2.16.0-beta.10) (2026-09-17)


### Features

* update package ([#175](https://github.com/TrustVC/trustvc/issues/175)) ([2e73248](https://github.com/TrustVC/trustvc/commit/2e73248ccf87af36a913b6924f406d082388dd79))

## [2.16.0-beta.9](https://github.com/TrustVC/trustvc/compare/v2.16.0-beta.8...v2.16.0-beta.9) (2026-09-16)


### Bug Fixes

* merge conflict ([#172](https://github.com/TrustVC/trustvc/issues/172)) ([7ceaa82](https://github.com/TrustVC/trustvc/commit/7ceaa824d658fb77cfe6e607b2ab7b6c66116f88)), closes [#170](https://github.com/TrustVC/trustvc/issues/170) [#170](https://github.com/TrustVC/trustvc/issues/170)
* update [@tradetrust-tt](https://github.com/tradetrust-tt) packages to latest ([#174](https://github.com/TrustVC/trustvc/issues/174)) ([a5167f9](https://github.com/TrustVC/trustvc/commit/a5167f9fa21c22794f53e957a52f4d47776b564c))
* update document store revoke handling to support ABI overloads ([#170](https://github.com/TrustVC/trustvc/issues/170)) ([7b531e4](https://github.com/TrustVC/trustvc/commit/7b531e417f3f62de5cd4da63578d1bac82cba7b4))


### Miscellaneous Chores

* **release:** 2.15.3 [skip ci] ([6399389](https://github.com/TrustVC/trustvc/commit/63993892822850434954ddac295d819f4ea1fcc1)), closes [#170](https://github.com/TrustVC/trustvc/issues/170)
* **release:** 2.15.4 [skip ci] ([2500796](https://github.com/TrustVC/trustvc/commit/25007968939db4c40231fcfea8b426e33892e6d9)), closes [#174](https://github.com/TrustVC/trustvc/issues/174)

## [2.15.4](https://github.com/TrustVC/trustvc/compare/v2.15.3...v2.15.4) (2026-09-16)


### Bug Fixes

* update [@tradetrust-tt](https://github.com/tradetrust-tt) packages to latest ([#174](https://github.com/TrustVC/trustvc/issues/174)) ([a5167f9](https://github.com/TrustVC/trustvc/commit/a5167f9fa21c22794f53e957a52f4d47776b564c))

## [2.16.0-beta.8](https://github.com/TrustVC/trustvc/compare/v2.16.0-beta.7...v2.16.0-beta.8) (2026-08-28)


### Bug Fixes

* snyk errors ([#169](https://github.com/TrustVC/trustvc/issues/169)) ([daa240f](https://github.com/TrustVC/trustvc/commit/daa240f2bb84ee3fde17a45567fbfdfc1561bc78))

## [2.16.0-beta.7](https://github.com/TrustVC/trustvc/compare/v2.16.0-beta.6...v2.16.0-beta.7) (2026-08-26)


### Features

* enhance log fetching and error handling in endorsement chain ([#168](https://github.com/TrustVC/trustvc/issues/168)) ([accf85f](https://github.com/TrustVC/trustvc/commit/accf85f94177d7148e4e18ffddca55bf5bef7907))

## [2.16.0-beta.6](https://github.com/TrustVC/trustvc/compare/v2.16.0-beta.5...v2.16.0-beta.6) (2026-08-17)


### Bug Fixes

* move embedded-VC temporal checks out of VP integrity into status ([#166](https://github.com/TrustVC/trustvc/issues/166)) ([66da040](https://github.com/TrustVC/trustvc/commit/66da040c7a7ef0da107cb29b54cd085b365428d9))


### Miscellaneous Chores

* **release:** 2.15.2 [skip ci] ([015eef3](https://github.com/TrustVC/trustvc/commit/015eef3584fca7151daa5997b81fdbe72a5d8590)), closes [#166](https://github.com/TrustVC/trustvc/issues/166)

## [2.16.0-beta.5](https://github.com/TrustVC/trustvc/compare/v2.16.0-beta.4...v2.16.0-beta.5) (2026-08-14)


### Features

* Endorsement Chain ([#165](https://github.com/TrustVC/trustvc/issues/165)) ([cb4d1c3](https://github.com/TrustVC/trustvc/commit/cb4d1c3784a8909e828671377411fab206aa245e))

## [2.16.0-beta.4](https://github.com/TrustVC/trustvc/compare/v2.16.0-beta.3...v2.16.0-beta.4) (2026-08-13)


### Bug Fixes

* eip imports for new beta version ([#167](https://github.com/TrustVC/trustvc/issues/167)) ([2eb6883](https://github.com/TrustVC/trustvc/commit/2eb688368eb94d8b172f7c7ba0077d75768e40a9))


### Miscellaneous Chores

* update @tradetrust-tt/token-registry-v5 to version 5.6.0-beta.2 ([#160](https://github.com/TrustVC/trustvc/issues/160)) ([a9f85c4](https://github.com/TrustVC/trustvc/commit/a9f85c4d895b91a1b01645c42a7e6764dcb1d8e2))

## [2.16.0-beta.3](https://github.com/TrustVC/trustvc/compare/v2.16.0-beta.2...v2.16.0-beta.3) (2026-08-07)


### Bug Fixes

* bump w3c-vc to 2.4.2 so revoked and expired credentials cannot be presented ([#159](https://github.com/TrustVC/trustvc/issues/159)) ([b9646bc](https://github.com/TrustVC/trustvc/commit/b9646bc361896151cadb7f07652673fa6f14ab0e))


### Miscellaneous Chores

* **release:** 2.15.1 [skip ci] ([c03628d](https://github.com/TrustVC/trustvc/commit/c03628d8330a810192668d1b652b3d659421c892)), closes [#159](https://github.com/TrustVC/trustvc/issues/159)

## [2.16.0-beta.2](https://github.com/TrustVC/trustvc/compare/v2.16.0-beta.1...v2.16.0-beta.2) (2026-08-05)


### Bug Fixes

* export gaslessConstants object from eip7702-functions ([#158](https://github.com/TrustVC/trustvc/issues/158)) ([eef14bf](https://github.com/TrustVC/trustvc/commit/eef14bf7f6cdbb77c872f2796ea33ef56abde35a))
* increase Node heap to 4GB for tsup build to prevent OOM in DTS worker ([c9152db](https://github.com/TrustVC/trustvc/commit/c9152dbfe411b32c6f96422ab8cd80828c6dc825))

## [2.16.0-beta.1](https://github.com/TrustVC/trustvc/compare/v2.15.0...v2.16.0-beta.1) (2026-08-03)


### Features

* add EIP-7702 gasless functions with full test coverage ([e8d8b21](https://github.com/TrustVC/trustvc/commit/e8d8b214b96107dce44a0e1499cb8d05f0365c3b))
* **eip7702:** export contract ABIs via eip7702Abis from @trustvc/trustvc ([59531e8](https://github.com/TrustVC/trustvc/commit/59531e883d18f9973498957a7c3a2112a05803ee))
* implement obligation registry functions and enhance document bu… ([#155](https://github.com/TrustVC/trustvc/issues/155)) ([2a3cf11](https://github.com/TrustVC/trustvc/commit/2a3cf11da14f5767f837c8489174fb565ee4a588))


### Bug Fixes

* add --legacy-peer-deps to npm ci in all workflows ([44fa8ef](https://github.com/TrustVC/trustvc/commit/44fa8ef5be219d7f1522f3eaa9f259b7352e4022))
* boe fix on shred ([#157](https://github.com/TrustVC/trustvc/issues/157)) ([a635cfc](https://github.com/TrustVC/trustvc/commit/a635cfc980d6346f44c55e908ec3fdaaae866d4d))
* boe heap issue ([#156](https://github.com/TrustVC/trustvc/issues/156)) ([b997db7](https://github.com/TrustVC/trustvc/commit/b997db778d14de061f6e773ef31988a52ccebda0))


### Miscellaneous Chores

* **release:** 2.15.0-beta.1 [skip ci] ([726e6a0](https://github.com/TrustVC/trustvc/commit/726e6a0da28fe80a1fe1077d31588e0b8e4060a3))
* **release:** 2.15.0-beta.2 [skip ci] ([bc3eba0](https://github.com/TrustVC/trustvc/commit/bc3eba05e4373d9d61bac5c5c598c4f362ab0e94))
* **release:** 2.15.0-beta.3 [skip ci] ([0f56031](https://github.com/TrustVC/trustvc/commit/0f56031de0cf2923c881eff86351dd5d543869b5)), closes [#155](https://github.com/TrustVC/trustvc/issues/155) [#156](https://github.com/TrustVC/trustvc/issues/156)
* **release:** 2.15.0-beta.4 [skip ci] ([6c3668f](https://github.com/TrustVC/trustvc/commit/6c3668f230a247bc05786c3b89d90b5aa6776e83)), closes [#157](https://github.com/TrustVC/trustvc/issues/157)
* replace local eip7702 file ref with npm package @trustvc/eip7702@^1.0.0-beta.1 ([bc81fb5](https://github.com/TrustVC/trustvc/commit/bc81fb5fae6c52b3e0fe16ca5e7e7d6f1023c857))

## [2.15.0-beta.4](https://github.com/TrustVC/trustvc/compare/v2.15.0-beta.3...v2.15.0-beta.4) (2026-08-03)


### Bug Fixes

* boe fix on shred ([#157](https://github.com/TrustVC/trustvc/issues/157)) ([a635cfc](https://github.com/TrustVC/trustvc/commit/a635cfc980d6346f44c55e908ec3fdaaae866d4d))

## [2.15.0-beta.3](https://github.com/TrustVC/trustvc/compare/v2.15.0-beta.2...v2.15.0-beta.3) (2026-07-31)


### Features

* implement obligation registry functions and enhance document bu… ([#155](https://github.com/TrustVC/trustvc/issues/155)) ([2a3cf11](https://github.com/TrustVC/trustvc/commit/2a3cf11da14f5767f837c8489174fb565ee4a588))


### Bug Fixes

* boe heap issue ([#156](https://github.com/TrustVC/trustvc/issues/156)) ([b997db7](https://github.com/TrustVC/trustvc/commit/b997db778d14de061f6e773ef31988a52ccebda0))

## [2.15.0-beta.2](https://github.com/TrustVC/trustvc/compare/v2.15.0-beta.1...v2.15.0-beta.2) (2026-07-16)


### Features

* **eip7702:** export contract ABIs via eip7702Abis from @trustvc/trustvc ([59531e8](https://github.com/TrustVC/trustvc/commit/59531e883d18f9973498957a7c3a2112a05803ee))

## [2.15.0-beta.1](https://github.com/TrustVC/trustvc/compare/v2.14.1...v2.15.0-beta.1) (2026-07-01)


### Features

* add EIP-7702 gasless functions with full test coverage ([e8d8b21](https://github.com/TrustVC/trustvc/commit/e8d8b214b96107dce44a0e1499cb8d05f0365c3b))


### Bug Fixes

* add --legacy-peer-deps to npm ci in all workflows ([44fa8ef](https://github.com/TrustVC/trustvc/commit/44fa8ef5be219d7f1522f3eaa9f259b7352e4022))


### Miscellaneous Chores

* replace local eip7702 file ref with npm package @trustvc/eip7702@^1.0.0-beta.1 ([bc81fb5](https://github.com/TrustVC/trustvc/commit/bc81fb5fae6c52b3e0fe16ca5e7e7d6f1023c857))

## [2.15.3](https://github.com/TrustVC/trustvc/compare/v2.15.2...v2.15.3) (2026-08-31)


### Bug Fixes

* update document store revoke handling to support ABI overloads ([#170](https://github.com/TrustVC/trustvc/issues/170)) ([7b531e4](https://github.com/TrustVC/trustvc/commit/7b531e417f3f62de5cd4da63578d1bac82cba7b4))

## [2.15.2](https://github.com/TrustVC/trustvc/compare/v2.15.1...v2.15.2) (2026-08-13)


### Bug Fixes

* move embedded-VC temporal checks out of VP integrity into status ([#166](https://github.com/TrustVC/trustvc/issues/166)) ([66da040](https://github.com/TrustVC/trustvc/commit/66da040c7a7ef0da107cb29b54cd085b365428d9))

## [2.15.1](https://github.com/TrustVC/trustvc/compare/v2.15.0...v2.15.1) (2026-08-07)


### Bug Fixes

* bump w3c-vc to 2.4.2 so revoked and expired credentials cannot be presented ([#159](https://github.com/TrustVC/trustvc/issues/159)) ([b9646bc](https://github.com/TrustVC/trustvc/commit/b9646bc361896151cadb7f07652673fa6f14ab0e))

## [2.15.0](https://github.com/TrustVC/trustvc/compare/v2.14.1...v2.15.0) (2026-07-31)


### Features

* add Verifiable Presentation sign/verify + fragments ([#154](https://github.com/TrustVC/trustvc/issues/154)) ([d8d51f1](https://github.com/TrustVC/trustvc/commit/d8d51f19c671c5fa4233c0c05923361674f2cd55))

## [2.14.1](https://github.com/TrustVC/trustvc/compare/v2.14.0...v2.14.1) (2026-06-10)


### Bug Fixes

* replace deprecated Polygon explorer API with Etherscan v2 ([#150](https://github.com/TrustVC/trustvc/issues/150)) ([69d37a9](https://github.com/TrustVC/trustvc/commit/69d37a9eb22820783c133caaf068336982404f21))

## [2.14.0](https://github.com/TrustVC/trustvc/compare/v2.13.0...v2.14.0) (2026-06-10)


### Features

* add support for Polygon (POL) network ([#147](https://github.com/TrustVC/trustvc/issues/147)) ([4d07053](https://github.com/TrustVC/trustvc/commit/4d070531ccae4104c6881806d0b324d171b8bf9a))


### Miscellaneous Chores

* document did:key issuer support in README ([#146](https://github.com/TrustVC/trustvc/issues/146)) ([e25106e](https://github.com/TrustVC/trustvc/commit/e25106e7cc472cd86a47b1258c2b44c6d04c67c0)), closes [#145](https://github.com/TrustVC/trustvc/issues/145)

## [2.13.0](https://github.com/TrustVC/trustvc/compare/v2.12.5...v2.13.0) (2026-06-02)


### Features

* add did:key issuer support ([#145](https://github.com/TrustVC/trustvc/issues/145)) ([934cacb](https://github.com/TrustVC/trustvc/commit/934cacbbd860eac4d7cea440f3b0b82a107f4cc0))

## [2.12.5](https://github.com/TrustVC/trustvc/compare/v2.12.4...v2.12.5) (2026-05-21)


### Bug Fixes

* update oa v3 function ([#144](https://github.com/TrustVC/trustvc/issues/144)) ([aebca9f](https://github.com/TrustVC/trustvc/commit/aebca9fefd3e04f4bc6f14a079a02fb5ccda276a))

## [2.12.4](https://github.com/TrustVC/trustvc/compare/v2.12.3...v2.12.4) (2026-05-12)


### Bug Fixes

* handle object form of W3C VC issuer in identity check ([#142](https://github.com/TrustVC/trustvc/issues/142)) ([2e5cd6e](https://github.com/TrustVC/trustvc/commit/2e5cd6ee96f80d96b8b14a7f200df98a6194ac39))

## [2.12.3](https://github.com/TrustVC/trustvc/compare/v2.12.2...v2.12.3) (2026-05-11)


### Bug Fixes

* update document builder sign ([#141](https://github.com/TrustVC/trustvc/issues/141)) ([ea5f858](https://github.com/TrustVC/trustvc/commit/ea5f8585d9c1bee4b193b67a601f1b9e8c5ef187))

## [2.12.2](https://github.com/TrustVC/trustvc/compare/v2.12.1...v2.12.2) (2026-05-05)


### Bug Fixes

* update tt-verify package ([#139](https://github.com/TrustVC/trustvc/issues/139)) ([635c30e](https://github.com/TrustVC/trustvc/commit/635c30e1ab898225a752895d45db562bcb704c62))

## [2.12.1](https://github.com/TrustVC/trustvc/compare/v2.12.0...v2.12.1) (2026-04-24)


### Bug Fixes

* oav3 - deps issue ([#138](https://github.com/TrustVC/trustvc/issues/138)) ([7a36aee](https://github.com/TrustVC/trustvc/commit/7a36aee699da9e1cd8e26e79d1f51d7cba43ffa5))

## [2.12.0](https://github.com/TrustVC/trustvc/compare/v2.11.1...v2.12.0) (2026-04-15)


### Features

* update @tradetrust-tt/tt-verify to version 9.7.0 and remove deprecated document-store ([#137](https://github.com/TrustVC/trustvc/issues/137)) ([4498837](https://github.com/TrustVC/trustvc/commit/44988378f79cd1c42798440a6b6c2a607c1d4c00))

## [2.11.1](https://github.com/TrustVC/trustvc/compare/v2.11.0...v2.11.1) (2026-03-06)


### Bug Fixes

*  convert base64 encoding/decoding to utf8 ([#135](https://github.com/TrustVC/trustvc/issues/135)) ([f8b9cec](https://github.com/TrustVC/trustvc/commit/f8b9cec8ed525fa068db3d7a833f99fe6051ad22))

## [2.11.0](https://github.com/TrustVC/trustvc/compare/v2.10.0...v2.11.0) (2026-03-03)


### Features

* added functionality for transaction cancel ([#134](https://github.com/TrustVC/trustvc/issues/134)) ([a6e973e](https://github.com/TrustVC/trustvc/commit/a6e973ef1e97fc97be1cb52f4a525fbbd6867f88))

## [2.10.0](https://github.com/TrustVC/trustvc/compare/v2.9.1...v2.10.0) (2026-02-26)


### Features

* added encrypt and decrypt oa functionlities ([#131](https://github.com/TrustVC/trustvc/issues/131)) ([5949581](https://github.com/TrustVC/trustvc/commit/59495818e328491cfe9bcf1411fee8ec988835b9))

## [2.9.1](https://github.com/TrustVC/trustvc/compare/v2.9.0...v2.9.1) (2026-02-25)


### Bug Fixes

* update document store functions ([#132](https://github.com/TrustVC/trustvc/issues/132)) ([b87af71](https://github.com/TrustVC/trustvc/commit/b87af71e137dea8f1312df9cf898a67f13eab1d6))

## [2.9.0](https://github.com/TrustVC/trustvc/compare/v2.8.0...v2.9.0) (2026-02-25)


### Features

* token registry deploy ([#130](https://github.com/TrustVC/trustvc/issues/130)) ([9faf75f](https://github.com/TrustVC/trustvc/commit/9faf75f577f07eedcc8a09883d106596a48bdad4))

## [2.8.0](https://github.com/TrustVC/trustvc/compare/v2.7.0...v2.8.0) (2026-02-13)


### Features

* role transfer function ([#129](https://github.com/TrustVC/trustvc/issues/129)) ([c600562](https://github.com/TrustVC/trustvc/commit/c600562dcabca7275e6cfea18e579a94cef77c1a))

## [2.7.0](https://github.com/TrustVC/trustvc/compare/v2.6.1...v2.7.0) (2026-02-12)


### Features

* deploy issue revoke functions ([#128](https://github.com/TrustVC/trustvc/issues/128)) ([ba89e9c](https://github.com/TrustVC/trustvc/commit/ba89e9ca095dfb2386a47f48c685ba9b6734192a))

## [2.6.1](https://github.com/TrustVC/trustvc/compare/v2.6.0...v2.6.1) (2026-02-10)


### Bug Fixes

* change OpencertsRegistryVerifier status from INVALID to SKIPPED ([#127](https://github.com/TrustVC/trustvc/issues/127)) ([c1f49e1](https://github.com/TrustVC/trustvc/commit/c1f49e19f762aa42ddb355da55a6cebb52ddb9fc))

## [2.6.0](https://github.com/TrustVC/trustvc/compare/v2.5.2...v2.6.0) (2026-02-06)


### Features

* implement opencert verify ([#125](https://github.com/TrustVC/trustvc/issues/125)) ([6885892](https://github.com/TrustVC/trustvc/commit/6885892619ab2a1551ebfea14854b9425f6c0abd))

## [2.5.2](https://github.com/TrustVC/trustvc/compare/v2.5.1...v2.5.2) (2026-02-03)


### Bug Fixes

* remove did verification for issuer identity ([#126](https://github.com/TrustVC/trustvc/issues/126)) ([3ea270c](https://github.com/TrustVC/trustvc/commit/3ea270c21fef16478106a44c689d85f71e16b560))

## [2.5.1](https://github.com/TrustVC/trustvc/compare/v2.5.0...v2.5.1) (2026-01-21)


### Bug Fixes

* gas station amoy ([#124](https://github.com/TrustVC/trustvc/issues/124)) ([8c51025](https://github.com/TrustVC/trustvc/commit/8c51025be87e6df80b7d4c6027387f2130100952))

## [2.5.0](https://github.com/TrustVC/trustvc/compare/v2.4.2...v2.5.0) (2025-11-27)


### Features

* merge tt utils ([#123](https://github.com/TrustVC/trustvc/issues/123)) ([5b997fc](https://github.com/TrustVC/trustvc/commit/5b997fc161c33412ead965c3104bb587bd439cd1))

## [2.4.2](https://github.com/TrustVC/trustvc/compare/v2.4.1...v2.4.2) (2025-11-14)


### Bug Fixes

* add security notes for test cryptographic keys and wallets ([#122](https://github.com/TrustVC/trustvc/issues/122)) ([20700c4](https://github.com/TrustVC/trustvc/commit/20700c498df4bc8d06ff59cfeafece798bb448af))

## [2.4.1](https://github.com/TrustVC/trustvc/compare/v2.4.0...v2.4.1) (2025-11-13)


### Bug Fixes

* node version update to 20 ([#121](https://github.com/TrustVC/trustvc/issues/121)) ([5bc33d1](https://github.com/TrustVC/trustvc/commit/5bc33d141d4160c58a43a0712836806ff3aef2c8))

## [2.4.0](https://github.com/TrustVC/trustvc/compare/v2.3.2...v2.4.0) (2025-11-11)


### Features

* package version update w3c ([#120](https://github.com/TrustVC/trustvc/issues/120)) ([a6317fa](https://github.com/TrustVC/trustvc/commit/a6317fad854509b1d83088b968b39e009905cc4c))

## [2.3.2](https://github.com/TrustVC/trustvc/compare/v2.3.1...v2.3.2) (2025-10-28)


### Bug Fixes

* apothem rpc url ([#119](https://github.com/TrustVC/trustvc/issues/119)) ([72dc96d](https://github.com/TrustVC/trustvc/commit/72dc96d36418de2f256c3cb09e4a9debc0cddc21))


### Miscellaneous Chores

* update readme to include bbs2023 ([#117](https://github.com/TrustVC/trustvc/issues/117)) ([9da03c9](https://github.com/TrustVC/trustvc/commit/9da03c9cbd40703d1e2cf3da857b69a93034120c))

## [2.3.1](https://github.com/TrustVC/trustvc/compare/v2.3.0...v2.3.1) (2025-10-21)


### Bug Fixes

* amoy gas station url ([#118](https://github.com/TrustVC/trustvc/issues/118)) ([57a93a7](https://github.com/TrustVC/trustvc/commit/57a93a7576ddfe51734a2ffb90a63cf29a9ce205))

## [2.3.0](https://github.com/TrustVC/trustvc/compare/v2.2.0...v2.3.0) (2025-10-21)


### Features

* document builder bbs2023 support ([#116](https://github.com/TrustVC/trustvc/issues/116)) ([ce6e285](https://github.com/TrustVC/trustvc/commit/ce6e2856dcc633cf7e5b29eb3e51979beb92ef6e))

## [2.2.0](https://github.com/TrustVC/trustvc/compare/v2.1.0...v2.2.0) (2025-10-09)


### Features

* bbs2023 verification fragment ([#115](https://github.com/TrustVC/trustvc/issues/115)) ([9bf7c7f](https://github.com/TrustVC/trustvc/commit/9bf7c7f825c8dd5cf924aec0c11dbd88009b5891))

## [2.1.0](https://github.com/TrustVC/trustvc/compare/v2.0.7...v2.1.0) (2025-10-09)


### Features

* update sign and derive ([#114](https://github.com/TrustVC/trustvc/issues/114)) ([e4419a5](https://github.com/TrustVC/trustvc/commit/e4419a58a49d3b4e8aaeb6b265338c2f1746a357))

## [2.0.7](https://github.com/TrustVC/trustvc/compare/v2.0.6...v2.0.7) (2025-09-10)


### Bug Fixes

* update packages ([#113](https://github.com/TrustVC/trustvc/issues/113)) ([bb6a705](https://github.com/TrustVC/trustvc/commit/bb6a7057d5cb0c08568cb35bd1f51364e9796d7f))

## [2.0.6](https://github.com/TrustVC/trustvc/compare/v2.0.5...v2.0.6) (2025-09-02)


### Bug Fixes

* update w3c function ([#112](https://github.com/TrustVC/trustvc/issues/112)) ([cc5d8fb](https://github.com/TrustVC/trustvc/commit/cc5d8fbbb22de41a304905559e51f17524893e7c))

## [2.0.5](https://github.com/TrustVC/trustvc/compare/v2.0.4...v2.0.5) (2025-09-01)


### Bug Fixes

* error message handling for W3C documents ([#111](https://github.com/TrustVC/trustvc/issues/111)) ([4e1d6d1](https://github.com/TrustVC/trustvc/commit/4e1d6d1e7d4218d88ecf6d23361ff1a3e4e962c6))

## [2.0.4](https://github.com/TrustVC/trustvc/compare/v2.0.3...v2.0.4) (2025-08-28)


### Bug Fixes

* updated empty credential verifier check ([#110](https://github.com/TrustVC/trustvc/issues/110)) ([b7f99c4](https://github.com/TrustVC/trustvc/commit/b7f99c4ec1fac558fd0b4a70e9035c0de72b04d9))

## [2.0.3](https://github.com/TrustVC/trustvc/compare/v2.0.2...v2.0.3) (2025-08-27)


### Bug Fixes

* upgrade package ([#108](https://github.com/TrustVC/trustvc/issues/108)) ([68f5831](https://github.com/TrustVC/trustvc/commit/68f58316062f7e622065162f29a2fb72d4a92bad))

## [2.0.2](https://github.com/TrustVC/trustvc/compare/v2.0.1...v2.0.2) (2025-08-27)


### Bug Fixes

* w3c version upgrade ([#107](https://github.com/TrustVC/trustvc/issues/107)) ([2ae4c53](https://github.com/TrustVC/trustvc/commit/2ae4c536f4c82869c348f96f826fb299320725e9))

## [2.0.1](https://github.com/TrustVC/trustvc/compare/v2.0.0...v2.0.1) (2025-08-26)


### Bug Fixes

* readme update ([#106](https://github.com/TrustVC/trustvc/issues/106)) ([f165b12](https://github.com/TrustVC/trustvc/commit/f165b12631246622d94f128f853f9dcc3baf5118))

## [2.0.0](https://github.com/TrustVC/trustvc/compare/v1.8.1...v2.0.0) (2025-08-25)


### ⚠ BREAKING CHANGES

* ecdsa and w3c data model 2.0

### Features

* ecdsa and w3c data model 2.0 ([#105](https://github.com/TrustVC/trustvc/issues/105)) ([a106501](https://github.com/TrustVC/trustvc/commit/a106501601954e8227496b64a55b0e2493016ac6))

## [1.8.1](https://github.com/TrustVC/trustvc/compare/v1.8.0...v1.8.1) (2025-08-07)


### Bug Fixes

* accept return function ([#97](https://github.com/TrustVC/trustvc/issues/97)) ([6398017](https://github.com/TrustVC/trustvc/commit/6398017211f0951b01a9eac3e0a0869da7f62a8d))

## [1.8.0](https://github.com/TrustVC/trustvc/compare/v1.7.4...v1.8.0) (2025-07-30)


### Features

* token registry functions ([#96](https://github.com/TrustVC/trustvc/issues/96)) ([6c379e9](https://github.com/TrustVC/trustvc/commit/6c379e9f6f0417c1d55e4fadbb675d7cc07b7bdf))

## [1.7.4](https://github.com/TrustVC/trustvc/compare/v1.7.3...v1.7.4) (2025-07-29)


### Bug Fixes

* upgrade packages ([#90](https://github.com/TrustVC/trustvc/issues/90)) ([758651d](https://github.com/TrustVC/trustvc/commit/758651d30a358a614192bcd26ce7df33bd5874b0))

## [1.7.3](https://github.com/TrustVC/trustvc/compare/v1.7.2...v1.7.3) (2025-07-28)


### Bug Fixes

* error message types ([#89](https://github.com/TrustVC/trustvc/issues/89)) ([d83bada](https://github.com/TrustVC/trustvc/commit/d83bada0a7b73c86370b7fef8e5d0bdb025449ff))

## [1.7.2](https://github.com/TrustVC/trustvc/compare/v1.7.1...v1.7.2) (2025-07-28)


### Bug Fixes

* upgrade packages ([#88](https://github.com/TrustVC/trustvc/issues/88)) ([0cc314e](https://github.com/TrustVC/trustvc/commit/0cc314e3043525e5fcd7edaed029d9ba22d6d66b))

## [1.7.1](https://github.com/TrustVC/trustvc/compare/v1.7.0...v1.7.1) (2025-07-25)


### Bug Fixes

* update tradetrust-tt/tradetrust package ([#87](https://github.com/TrustVC/trustvc/issues/87)) ([e4f75a4](https://github.com/TrustVC/trustvc/commit/e4f75a472cc046c68203241c977262572c50be13))

## [1.7.0](https://github.com/TrustVC/trustvc/compare/v1.6.0...v1.7.0) (2025-07-15)


### Features

* add astron v5 ([#81](https://github.com/TrustVC/trustvc/issues/81)) ([0bebeae](https://github.com/TrustVC/trustvc/commit/0bebeae60b0b8bc17f892254639465e4f86319b0))

## [1.6.0](https://github.com/TrustVC/trustvc/compare/v1.5.5...v1.6.0) (2025-07-14)


### Features

* support passing titleEscrowAddress to fetchEndorsementChain ([#80](https://github.com/TrustVC/trustvc/issues/80)) ([aa7b4f0](https://github.com/TrustVC/trustvc/commit/aa7b4f0e355b1ec97c0dca8c5740a479d59aaeb2))

## [1.5.5](https://github.com/TrustVC/trustvc/compare/v1.5.4...v1.5.5) (2025-06-18)


### Bug Fixes

* upgrade package ([#73](https://github.com/TrustVC/trustvc/issues/73)) ([3c6c9c7](https://github.com/TrustVC/trustvc/commit/3c6c9c73675ec43e0514d9afe5df4444f6e4400b))

## [1.5.4](https://github.com/TrustVC/trustvc/compare/v1.5.3...v1.5.4) (2025-06-17)


### Bug Fixes

* add w3c credential status check ([#72](https://github.com/TrustVC/trustvc/issues/72)) ([0111cb3](https://github.com/TrustVC/trustvc/commit/0111cb3e48ac86f0cea715ceb5277d199f139763))

## [1.5.3](https://github.com/TrustVC/trustvc/compare/v1.5.2...v1.5.3) (2025-06-13)


### Bug Fixes

* redacted document check ([#71](https://github.com/TrustVC/trustvc/issues/71)) ([413e295](https://github.com/TrustVC/trustvc/commit/413e295e5b53cace1bd86f8ec88ece0df265fce6))

## [1.5.2](https://github.com/TrustVC/trustvc/compare/v1.5.1...v1.5.2) (2025-06-10)


### Bug Fixes

* useEndorsementChain fetch log error ([#70](https://github.com/TrustVC/trustvc/issues/70)) ([3d9871a](https://github.com/TrustVC/trustvc/commit/3d9871a601b05beab88f79814c9b1b4fca4b4145))

## [1.5.1](https://github.com/TrustVC/trustvc/compare/v1.5.0...v1.5.1) (2025-06-09)


### Bug Fixes

* expose contracts ([#69](https://github.com/TrustVC/trustvc/issues/69)) ([c4e191d](https://github.com/TrustVC/trustvc/commit/c4e191de42d2a53430cd8d44896b3b6ad7a8a0c5))

## [1.5.0](https://github.com/TrustVC/trustvc/compare/v1.4.12...v1.5.0) (2025-06-09)


### Features

* add aws kms signer ([#68](https://github.com/TrustVC/trustvc/issues/68)) ([975f82e](https://github.com/TrustVC/trustvc/commit/975f82e19ea1376f9a3b1bd77ca44cf843adbecd))

## [1.4.12](https://github.com/TrustVC/trustvc/compare/v1.4.11...v1.4.12) (2025-05-30)


### Bug Fixes

* resolve import and add provider ([#65](https://github.com/TrustVC/trustvc/issues/65)) ([6b3dae3](https://github.com/TrustVC/trustvc/commit/6b3dae3a630edb5a259b04a3bc5f39ac3a9a4fa4))

## [1.4.11](https://github.com/TrustVC/trustvc/compare/v1.4.10...v1.4.11) (2025-05-29)


### Bug Fixes

* update tt utils version ([#64](https://github.com/TrustVC/trustvc/issues/64)) ([86ff7fc](https://github.com/TrustVC/trustvc/commit/86ff7fc9ac7b7d43e3e5851a0eecd94e1a5e4e15))

## [1.4.10](https://github.com/TrustVC/trustvc/compare/v1.4.9...v1.4.10) (2025-05-21)


### Bug Fixes

* update amoy rpc for test case ([#63](https://github.com/TrustVC/trustvc/issues/63)) ([9ddba30](https://github.com/TrustVC/trustvc/commit/9ddba300f4f240d9ec2508528bee791e481d8c04))
* update package ([#62](https://github.com/TrustVC/trustvc/issues/62)) ([f4f3942](https://github.com/TrustVC/trustvc/commit/f4f3942e84325e69c37e652002fa41e970a09ad0))

## [1.4.9](https://github.com/TrustVC/trustvc/compare/v1.4.8...v1.4.9) (2025-05-15)


### Bug Fixes

* version bump ([#61](https://github.com/TrustVC/trustvc/issues/61)) ([92c7b0b](https://github.com/TrustVC/trustvc/commit/92c7b0ba2d72fc11e16cd6c2f8d7883e83f73d9e))


### Miscellaneous Chores

* export gas station function from tt-utils ([#60](https://github.com/TrustVC/trustvc/issues/60)) ([5e88b9c](https://github.com/TrustVC/trustvc/commit/5e88b9cde81068a7ca183a1498bd284f928a092a))

## [1.4.8](https://github.com/TrustVC/trustvc/compare/v1.4.7...v1.4.8) (2025-05-14)


### Bug Fixes

* add qrcode functionality to document builder ([#59](https://github.com/TrustVC/trustvc/issues/59)) ([b217e85](https://github.com/TrustVC/trustvc/commit/b217e85e45a2879800cbf44b1de01d9f5f20ebce))


### Miscellaneous Chores

* add astrontestnet testcase ([#58](https://github.com/TrustVC/trustvc/issues/58)) ([48e82cb](https://github.com/TrustVC/trustvc/commit/48e82cbb62c6188e8dda86e35d431b308647a03c))

## [1.4.7](https://github.com/TrustVC/trustvc/compare/v1.4.6...v1.4.7) (2025-04-22)


### Bug Fixes

* update checkDidWebResolve function to use queryDidDocument ([#57](https://github.com/TrustVC/trustvc/issues/57)) ([da975ed](https://github.com/TrustVC/trustvc/commit/da975eda1475390ed41a72926b24308c1fb59c6c))

## [1.4.6](https://github.com/TrustVC/trustvc/compare/v1.4.5...v1.4.6) (2025-04-22)


### Bug Fixes

* endorsement chain initial event remarks error ([#56](https://github.com/TrustVC/trustvc/issues/56)) ([1fd5b4c](https://github.com/TrustVC/trustvc/commit/1fd5b4c1e2794e5cd6748c26ab73f4099b110ffd))

## [1.4.5](https://github.com/TrustVC/trustvc/compare/v1.4.4...v1.4.5) (2025-04-10)


### Bug Fixes

* prevent comments from being removed, for jsdocs ([#55](https://github.com/TrustVC/trustvc/issues/55)) ([82a4208](https://github.com/TrustVC/trustvc/commit/82a4208b38487c5c54093e65f0726cc14efcd308))

## [1.4.4](https://github.com/TrustVC/trustvc/compare/v1.4.3...v1.4.4) (2025-04-10)


### Bug Fixes

* update w3cIssuerIdentity to use documentLoader ([#54](https://github.com/TrustVC/trustvc/issues/54)) ([8477bfc](https://github.com/TrustVC/trustvc/commit/8477bfc48214523de057cc9d047abe15886e1321))

## [1.4.3](https://github.com/TrustVC/trustvc/compare/v1.4.2...v1.4.3) (2025-04-09)


### Bug Fixes

* allow getDocumentLoader for verifyDocument ([#53](https://github.com/TrustVC/trustvc/issues/53)) ([8a4afc4](https://github.com/TrustVC/trustvc/commit/8a4afc44bcf3ca45a9bc82d7a6838e7df432200c))

## [1.4.2](https://github.com/TrustVC/trustvc/compare/v1.4.1...v1.4.2) (2025-04-08)


### Bug Fixes

* add getDocumentOwner ([#52](https://github.com/TrustVC/trustvc/issues/52)) ([ac37a05](https://github.com/TrustVC/trustvc/commit/ac37a053f381128cd180b2d11adfd38c3f24014c))

## [1.4.1](https://github.com/TrustVC/trustvc/compare/v1.4.0...v1.4.1) (2025-04-08)


### Bug Fixes

* upgrade package and update getTitleEscrowAddress ([#51](https://github.com/TrustVC/trustvc/issues/51)) ([f0693a1](https://github.com/TrustVC/trustvc/commit/f0693a14d1bcea22d50ab904d45bbf1151c1ceb8))

## [1.4.0](https://github.com/TrustVC/trustvc/compare/v1.3.0...v1.4.0) (2025-04-04)


### Features

* document builder update ([#50](https://github.com/TrustVC/trustvc/issues/50)) ([a6e2e46](https://github.com/TrustVC/trustvc/commit/a6e2e4617773e3d426d5429f48f1dce8938b2270))

## [1.3.0](https://github.com/TrustVC/trustvc/compare/v1.2.11...v1.3.0) (2025-03-27)


### Features

* document builder for w3c vc ([#47](https://github.com/TrustVC/trustvc/issues/47)) ([fab9c82](https://github.com/TrustVC/trustvc/commit/fab9c8237a072f541474fa778cf9974de6c0769c))

## [1.2.11](https://github.com/TrustVC/trustvc/compare/v1.2.10...v1.2.11) (2025-03-17)


### Bug Fixes

* update package ([#46](https://github.com/TrustVC/trustvc/issues/46)) ([c0a5d1c](https://github.com/TrustVC/trustvc/commit/c0a5d1cb8d5988fa803814efdab4b8b90e0760b2))

## [1.2.10](https://github.com/TrustVC/trustvc/compare/v1.2.9...v1.2.10) (2025-03-13)


### Bug Fixes

* update exports ([#45](https://github.com/TrustVC/trustvc/issues/45)) ([bf1e165](https://github.com/TrustVC/trustvc/commit/bf1e165e275bb256046e19a5c6796c773856ce37))

## [1.2.9](https://github.com/TrustVC/trustvc/compare/v1.2.8...v1.2.9) (2025-03-13)


### Bug Fixes

* update tradetrust utils ([#44](https://github.com/TrustVC/trustvc/issues/44)) ([3058c16](https://github.com/TrustVC/trustvc/commit/3058c16df61047f6ef721533a237769c588a7557))

## [1.2.8](https://github.com/TrustVC/trustvc/compare/v1.2.7...v1.2.8) (2025-03-05)


### Bug Fixes

* supports web3provider for endorsement chain ([#43](https://github.com/TrustVC/trustvc/issues/43)) ([2559f44](https://github.com/TrustVC/trustvc/commit/2559f44f1e432fd6c1784c87dfae00d5bc18e1e0))

## [1.2.7](https://github.com/TrustVC/trustvc/compare/v1.2.6...v1.2.7) (2025-02-12)


### Bug Fixes

* package ([#42](https://github.com/TrustVC/trustvc/issues/42)) ([7b4d49e](https://github.com/TrustVC/trustvc/commit/7b4d49e71ed5fa8f5733e0d34611cb817ff2c101))

## [1.2.6](https://github.com/TrustVC/trustvc/compare/v1.2.5...v1.2.6) (2025-02-11)


### Bug Fixes

* upgrade pkgs ([#41](https://github.com/TrustVC/trustvc/issues/41)) ([faa0ddc](https://github.com/TrustVC/trustvc/commit/faa0ddccbb6729e6ac43d75826434db597c7e63b))

## [1.2.5](https://github.com/TrustVC/trustvc/compare/v1.2.4...v1.2.5) (2025-02-11)


### Bug Fixes

* ethers error ([#40](https://github.com/TrustVC/trustvc/issues/40)) ([f41bebc](https://github.com/TrustVC/trustvc/commit/f41bebc1604e693ec72a727fa587332ee7c0e522))

## [1.2.4](https://github.com/TrustVC/trustvc/compare/v1.2.3...v1.2.4) (2025-02-05)


### Bug Fixes

* upgrade packages ([#37](https://github.com/TrustVC/trustvc/issues/37)) ([35f26c7](https://github.com/TrustVC/trustvc/commit/35f26c71f029a73cb9498c7fb2201d96c19f432e))

## [1.2.3](https://github.com/TrustVC/trustvc/compare/v1.2.2...v1.2.3) (2025-02-04)


### Bug Fixes

* upgrade pkgs and migration function from website ([#36](https://github.com/TrustVC/trustvc/issues/36)) ([6936e71](https://github.com/TrustVC/trustvc/commit/6936e719d9878957f52764af3e4528273afb7bd3))

## [1.2.2](https://github.com/TrustVC/trustvc/compare/v1.2.1...v1.2.2) (2025-01-28)


### Bug Fixes

* upgrade pkgs ([#35](https://github.com/TrustVC/trustvc/issues/35)) ([bf4d412](https://github.com/TrustVC/trustvc/commit/bf4d4129d756bfd3a406688117fa8a60d3bc7cd4))

## [1.2.1](https://github.com/TrustVC/trustvc/compare/v1.2.0...v1.2.1) (2025-01-09)


### Bug Fixes

* import error ([#34](https://github.com/TrustVC/trustvc/issues/34)) ([1450333](https://github.com/TrustVC/trustvc/commit/145033337e40d1c9fa54933829a095eb83bbe465))

## [1.2.0](https://github.com/TrustVC/trustvc/compare/v1.1.3...v1.2.0) (2025-01-09)


### Features

* add w3cEmptyCredentialStatus fragment ([#33](https://github.com/TrustVC/trustvc/issues/33)) ([76a3098](https://github.com/TrustVC/trustvc/commit/76a3098427cd00dc4102c3850475ce4828adaed2))

## [1.1.3](https://github.com/TrustVC/trustvc/compare/v1.1.2...v1.1.3) (2025-01-07)


### Bug Fixes

* upgrade package ([#32](https://github.com/TrustVC/trustvc/issues/32)) ([4cb0ac0](https://github.com/TrustVC/trustvc/commit/4cb0ac0ac0cd4aaa2d16ba639f56001143ab45e9))

## [1.1.2](https://github.com/TrustVC/trustvc/compare/v1.1.1...v1.1.2) (2025-01-03)


### Bug Fixes

* exports and package upgrade ([#31](https://github.com/TrustVC/trustvc/issues/31)) ([b64b375](https://github.com/TrustVC/trustvc/commit/b64b375a45c662ee841dc9d20ee69d5ebc6cae21))

## [1.1.1](https://github.com/TrustVC/trustvc/compare/v1.1.0...v1.1.1) (2024-12-23)


### Bug Fixes

* imports ([#29](https://github.com/TrustVC/trustvc/issues/29)) ([6cb78d5](https://github.com/TrustVC/trustvc/commit/6cb78d5fbb521ab2b514a0da0ad7ed1efd224d74))

## [1.1.0](https://github.com/TrustVC/trustvc/compare/v1.0.5...v1.1.0) (2024-12-19)


### Features

* endorsement chain ([#27](https://github.com/TrustVC/trustvc/issues/27)) ([58c184a](https://github.com/TrustVC/trustvc/commit/58c184a2d1694978e6dd8a55c85c86aa7a9b1212))

## [1.0.5](https://github.com/TrustVC/trustvc/compare/v1.0.4...v1.0.5) (2024-12-17)


### Bug Fixes

* credential status to verify set ([#26](https://github.com/TrustVC/trustvc/issues/26)) ([b869b9e](https://github.com/TrustVC/trustvc/commit/b869b9ed66e7f41e00c17efabf6990796ee9121f))

## [1.0.4](https://github.com/TrustVC/trustvc/compare/v1.0.3...v1.0.4) (2024-12-13)


### Bug Fixes

* add imports ([#25](https://github.com/TrustVC/trustvc/issues/25)) ([3ea8b9f](https://github.com/TrustVC/trustvc/commit/3ea8b9f610ce93f9d86792a4951c09d3a2269450))

## [1.0.3](https://github.com/TrustVC/trustvc/compare/v1.0.2...v1.0.3) (2024-12-06)


### Bug Fixes

* update w3c package ([#24](https://github.com/TrustVC/trustvc/issues/24)) ([26d4371](https://github.com/TrustVC/trustvc/commit/26d4371fe0dbb477ed112240be2db7fa13c39a95))

## [1.0.2](https://github.com/TrustVC/trustvc/compare/v1.0.1...v1.0.2) (2024-12-06)


### Bug Fixes

* update imports ([#23](https://github.com/TrustVC/trustvc/issues/23)) ([cd5edd1](https://github.com/TrustVC/trustvc/commit/cd5edd1d1718c78273d8c314f542f1ada3e73cd2))

## [1.0.1](https://github.com/TrustVC/trustvc/compare/v1.0.0...v1.0.1) (2024-12-06)


### Bug Fixes

* update package dependencies ([#22](https://github.com/TrustVC/trustvc/issues/22)) ([92a9795](https://github.com/TrustVC/trustvc/commit/92a97958f06ce862f8e74138d22de60b2f85b2f6))


### Miscellaneous Chores

* update readme ([#21](https://github.com/TrustVC/trustvc/issues/21)) ([b6f0eb3](https://github.com/TrustVC/trustvc/commit/b6f0eb305f26843307592d0efa26a22d05091022))

## [1.0.0](https://github.com/TrustVC/trustvc/compare/v0.0.0...v1.0.0) (2024-12-02)


### ⚠ BREAKING CHANGES

* v1 release

### Features

* breaking change: v1 release ([#19](https://github.com/TrustVC/trustvc/issues/19)) ([2b563e9](https://github.com/TrustVC/trustvc/commit/2b563e9766598aec12127b36260e2a8488932c3a))


### Miscellaneous Chores

* update ci ([6bcd602](https://github.com/TrustVC/trustvc/commit/6bcd60227e99ab170eed90ab6b3cccca34ed38aa))
