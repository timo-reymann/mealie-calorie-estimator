## [1.15.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.14.3...v1.15.0) (2026-12-05)

### Features

* **ui:** Add backfill page with run-once button ([228b729](https://github.com/timo-reymann/mealie-calorie-estimator/commit/228b7299067cebfadffcc97eec817110f2f7d7ce))
* **ui:** Add estimator landing page and backfill flow ([2c1f36d](https://github.com/timo-reymann/mealie-calorie-estimator/commit/2c1f36dfa87af0a3cda48fdd52994b2c28396ac0))

## [1.14.3](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.14.2...v1.14.3) (2026-12-01)

### Bug Fixes

* **estimator:** Fall back to the yield quantity when servings is 0 ([bc29c39](https://github.com/timo-reymann/mealie-calorie-estimator/commit/bc29c396c2396a6ee23361547fe275779a82ee13))

## [1.14.2](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.14.1...v1.14.2) (2026-11-28)

### Bug Fixes

* **deps:** update npm major ([b891a16](https://github.com/timo-reymann/mealie-calorie-estimator/commit/b891a16d18f2c14bd53b943af9ebadd18b944a6c))

## [1.14.1](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.14.0...v1.14.1) (2026-11-23)

### Bug Fixes

* estimate unitless count ingredients like pieces via LLM ([c224554](https://github.com/timo-reymann/mealie-calorie-estimator/commit/c22455454c8fb90970a7f663e837a281716f3805)), closes [#43](https://github.com/timo-reymann/mealie-calorie-estimator/issues/43)

## [1.14.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.13.0...v1.14.0) (2026-11-21)

### Features

* configurable auto-tag locale via TAG_LOCALE ([afd0118](https://github.com/timo-reymann/mealie-calorie-estimator/commit/afd0118e79451e8fb9540d578d52e4bdffb23b72)), closes [#37](https://github.com/timo-reymann/mealie-calorie-estimator/issues/37)

### Bug Fixes

* harden tag locale migration against partial and stale writes ([c100771](https://github.com/timo-reymann/mealie-calorie-estimator/commit/c100771ac846784a9bef343d7521975e7e09a898))

## [1.13.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.12.3...v1.13.0) (2026-11-21)

### Features

* add NUTRIENT_SOURCE to prefer LLM nutrient estimates ([#42](https://github.com/timo-reymann/mealie-calorie-estimator/issues/42)) ([e0f079d](https://github.com/timo-reymann/mealie-calorie-estimator/commit/e0f079db61aeb60a7a2332b136a56b5720c2c0b6)), closes [#39](https://github.com/timo-reymann/mealie-calorie-estimator/issues/39) [#41](https://github.com/timo-reymann/mealie-calorie-estimator/issues/41)

## [1.12.3](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.12.2...v1.12.3) (2026-10-16)

### Bug Fixes

* preserve existing recipe extras when patching estimates ([#33](https://github.com/timo-reymann/mealie-calorie-estimator/issues/33)) ([169769d](https://github.com/timo-reymann/mealie-calorie-estimator/commit/169769ddcf69661d621ff968b1927a6970991cfe)), closes [#32](https://github.com/timo-reymann/mealie-calorie-estimator/issues/32)

## [1.12.2](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.12.1...v1.12.2) (2026-10-03)

### Bug Fixes

* replace history SSE with incremental polling ([#28](https://github.com/timo-reymann/mealie-calorie-estimator/issues/28)) ([7b116cf](https://github.com/timo-reymann/mealie-calorie-estimator/commit/7b116cfe527174e874c50f741f21845b0b12b47a))

## [1.12.1](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.12.0...v1.12.1) (2026-10-03)

### Bug Fixes

* keep SSE connections alive through proxies ([#27](https://github.com/timo-reymann/mealie-calorie-estimator/issues/27)) ([e47c383](https://github.com/timo-reymann/mealie-calorie-estimator/commit/e47c3838c5f065c59907ba6b7eb617ac447edef9))

## [1.12.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.11.2...v1.12.0) (2026-10-03)

### Features

* add in-memory estimator execution history page ([#26](https://github.com/timo-reymann/mealie-calorie-estimator/issues/26)) ([067e588](https://github.com/timo-reymann/mealie-calorie-estimator/commit/067e588cda10d101e33c141b2ab9973d406ae033))

## [1.11.2](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.11.1...v1.11.2) (2026-10-03)

### Bug Fixes

* clear remaining Sonar findings (S8707, S7765, S7785) ([#25](https://github.com/timo-reymann/mealie-calorie-estimator/issues/25)) ([cf54f1c](https://github.com/timo-reymann/mealie-calorie-estimator/commit/cf54f1c07fba81fc94d1a89d3b8b605e6493b3a5)), closes [Array#include](https://github.com/timo-reymann/Array/issues/include)

## [1.11.1](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.11.0...v1.11.1) (2026-10-03)

### Bug Fixes

* preserve manual nutrition and serialize recipe event processing ([#23](https://github.com/timo-reymann/mealie-calorie-estimator/issues/23)) ([9d632ad](https://github.com/timo-reymann/mealie-calorie-estimator/commit/9d632add095cd7a63210e11e666b3a681940f5b2)), closes [#16](https://github.com/timo-reymann/mealie-calorie-estimator/issues/16)

## [1.11.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.10.0...v1.11.0) (2026-10-03)

### Features

* use recipeServings with recipeYieldQuantity fallback for servings ([#22](https://github.com/timo-reymann/mealie-calorie-estimator/issues/22)) ([77e9284](https://github.com/timo-reymann/mealie-calorie-estimator/commit/77e92845f056d2e43dc3c3b90069d7c881816825)), closes [#19](https://github.com/timo-reymann/mealie-calorie-estimator/issues/19)

## [1.10.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.9.0...v1.10.0) (2026-10-03)

### Features

* make LLM temperature and max tokens configurable for GPT-5 support ([#21](https://github.com/timo-reymann/mealie-calorie-estimator/issues/21)) ([98caa32](https://github.com/timo-reymann/mealie-calorie-estimator/commit/98caa32cbab710da49627dac4c9c3dcca1369c48))

## [1.9.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.8.0...v1.9.0) (2026-07-26)

### Features

* add LLM_ENDPOINT_URL for OpenAI-compatible providers ([9c9b200](https://github.com/timo-reymann/mealie-calorie-estimator/commit/9c9b2008f4e2b7fcbdb7d2e8891faad285e0c89f)), closes [#14](https://github.com/timo-reymann/mealie-calorie-estimator/issues/14)

## [1.8.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.7.0...v1.8.0) (2026-07-11)

### Features

* add estimation strategy with opt-in tag-based filtering ([0e29922](https://github.com/timo-reymann/mealie-calorie-estimator/commit/0e2992234d520196be5fc37fd63d559e7f5d1661))

## [1.6.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.5.4...v1.6.0) (2026-06-24)

### Features

* add getMealieToken helper and relax startup guard ([f52d1a4](https://github.com/timo-reymann/mealie-calorie-estimator/commit/f52d1a4bba16510d2b5fa8e5cc4c7e80c35cd268))
* add householdId to MealieRecipe type ([2dae2cd](https://github.com/timo-reymann/mealie-calorie-estimator/commit/2dae2cd53d66430867c4e3bc88f14eb968740807))
* thread per-household token through route handlers ([b8cb1f8](https://github.com/timo-reymann/mealie-calorie-estimator/commit/b8cb1f859975a970a938dfc149cac75aa1997770))
* thread per-household tokens through mealie-client ([9ff5848](https://github.com/timo-reymann/mealie-calorie-estimator/commit/9ff5848bdd67c5b219968f71f78349743f3945cd))
* thread per-household tokens through tagging service ([05b3a63](https://github.com/timo-reymann/mealie-calorie-estimator/commit/05b3a63eb95cdd5c0e58ea1a03ca058a7d720ee2))

### Bug Fixes

* accept null householdId in function params ([ae02406](https://github.com/timo-reymann/mealie-calorie-estimator/commit/ae0240693962de2bc823d8f0c074bcb4ff0a7e39))
* remove uppercase normalization in getMealieToken ([e54ea93](https://github.com/timo-reymann/mealie-calorie-estimator/commit/e54ea93d2e4ea7228db8c632de534e3e3f738faa))
* resolve two per-household token bugs ([327279c](https://github.com/timo-reymann/mealie-calorie-estimator/commit/327279cd7a3ec122eaad354d75b8ec5059ec6e8f))
* trigger release for per-household token fixes ([cb51ad7](https://github.com/timo-reymann/mealie-calorie-estimator/commit/cb51ad7ccca188f8d677e1a68b43e1b20680da19))

## [1.6.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.5.4...v1.6.0) (2026-06-24)

### Features

* add getMealieToken helper and relax startup guard ([f52d1a4](https://github.com/timo-reymann/mealie-calorie-estimator/commit/f52d1a4bba16510d2b5fa8e5cc4c7e80c35cd268))
* add householdId to MealieRecipe type ([2dae2cd](https://github.com/timo-reymann/mealie-calorie-estimator/commit/2dae2cd53d66430867c4e3bc88f14eb968740807))
* thread per-household token through route handlers ([b8cb1f8](https://github.com/timo-reymann/mealie-calorie-estimator/commit/b8cb1f859975a970a938dfc149cac75aa1997770))
* thread per-household tokens through mealie-client ([9ff5848](https://github.com/timo-reymann/mealie-calorie-estimator/commit/9ff5848bdd67c5b219968f71f78349743f3945cd))
* thread per-household tokens through tagging service ([05b3a63](https://github.com/timo-reymann/mealie-calorie-estimator/commit/05b3a63eb95cdd5c0e58ea1a03ca058a7d720ee2))

### Bug Fixes

* accept null householdId in function params ([ae02406](https://github.com/timo-reymann/mealie-calorie-estimator/commit/ae0240693962de2bc823d8f0c074bcb4ff0a7e39))
* remove uppercase normalization in getMealieToken ([e54ea93](https://github.com/timo-reymann/mealie-calorie-estimator/commit/e54ea93d2e4ea7228db8c632de534e3e3f738faa))
* resolve two per-household token bugs ([327279c](https://github.com/timo-reymann/mealie-calorie-estimator/commit/327279cd7a3ec122eaad354d75b8ec5059ec6e8f))

## [1.6.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.5.4...v1.6.0) (2026-06-24)

### Features

* add getMealieToken helper and relax startup guard ([f52d1a4](https://github.com/timo-reymann/mealie-calorie-estimator/commit/f52d1a4bba16510d2b5fa8e5cc4c7e80c35cd268))
* add householdId to MealieRecipe type ([2dae2cd](https://github.com/timo-reymann/mealie-calorie-estimator/commit/2dae2cd53d66430867c4e3bc88f14eb968740807))
* thread per-household token through route handlers ([b8cb1f8](https://github.com/timo-reymann/mealie-calorie-estimator/commit/b8cb1f859975a970a938dfc149cac75aa1997770))
* thread per-household tokens through mealie-client ([9ff5848](https://github.com/timo-reymann/mealie-calorie-estimator/commit/9ff5848bdd67c5b219968f71f78349743f3945cd))
* thread per-household tokens through tagging service ([05b3a63](https://github.com/timo-reymann/mealie-calorie-estimator/commit/05b3a63eb95cdd5c0e58ea1a03ca058a7d720ee2))

### Bug Fixes

* accept null householdId in function params ([ae02406](https://github.com/timo-reymann/mealie-calorie-estimator/commit/ae0240693962de2bc823d8f0c074bcb4ff0a7e39))
* resolve two per-household token bugs ([327279c](https://github.com/timo-reymann/mealie-calorie-estimator/commit/327279cd7a3ec122eaad354d75b8ec5059ec6e8f))

## [1.6.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.5.4...v1.6.0) (2026-06-24)

### Features

* add getMealieToken helper and relax startup guard ([f52d1a4](https://github.com/timo-reymann/mealie-calorie-estimator/commit/f52d1a4bba16510d2b5fa8e5cc4c7e80c35cd268))
* add householdId to MealieRecipe type ([2dae2cd](https://github.com/timo-reymann/mealie-calorie-estimator/commit/2dae2cd53d66430867c4e3bc88f14eb968740807))
* thread per-household token through route handlers ([b8cb1f8](https://github.com/timo-reymann/mealie-calorie-estimator/commit/b8cb1f859975a970a938dfc149cac75aa1997770))
* thread per-household tokens through mealie-client ([9ff5848](https://github.com/timo-reymann/mealie-calorie-estimator/commit/9ff5848bdd67c5b219968f71f78349743f3945cd))
* thread per-household tokens through tagging service ([05b3a63](https://github.com/timo-reymann/mealie-calorie-estimator/commit/05b3a63eb95cdd5c0e58ea1a03ca058a7d720ee2))

### Bug Fixes

* accept null householdId in function params ([ae02406](https://github.com/timo-reymann/mealie-calorie-estimator/commit/ae0240693962de2bc823d8f0c074bcb4ff0a7e39))

## [1.5.4](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.5.3...v1.5.4) (2026-06-21)

### Bug Fixes

* bump package.json version on release for accurate user agent ([#9](https://github.com/timo-reymann/mealie-calorie-estimator/issues/9)) ([7f1def0](https://github.com/timo-reymann/mealie-calorie-estimator/commit/7f1def098c598e05f8fbecd02aa5f6840c6f1dc2)), closes [#7](https://github.com/timo-reymann/mealie-calorie-estimator/issues/7)

## [1.5.3](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.5.2...v1.5.3) (2026-06-21)

### Bug Fixes

* use actual package version in user agent ([d4dfa23](https://github.com/timo-reymann/mealie-calorie-estimator/commit/d4dfa2391332d56afd1d0bda5bcf33e28cad1512))

## [1.5.2](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.5.1...v1.5.2) (2026-06-21)

### Bug Fixes

* use OFF Search-a-licious API with retry and backoff ([#6](https://github.com/timo-reymann/mealie-calorie-estimator/issues/6)) ([#8](https://github.com/timo-reymann/mealie-calorie-estimator/issues/8)) ([722e03b](https://github.com/timo-reymann/mealie-calorie-estimator/commit/722e03b23732ee239a699d0a90a40b5ad433b9ed))

## [1.5.1](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.5.0...v1.5.1) (2026-06-21)

### Bug Fixes

* use actual package version in user agent ([#7](https://github.com/timo-reymann/mealie-calorie-estimator/issues/7)) ([ae9ad44](https://github.com/timo-reymann/mealie-calorie-estimator/commit/ae9ad443483a7cdcdc54fe50370d743f447a319e))

## [1.5.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.4.0...v1.5.0) (2026-06-14)

### Features

* add Digest:Moderate tag for middle-ground recipes ([ad39eee](https://github.com/timo-reymann/mealie-calorie-estimator/commit/ad39eee1ab3a3e956e6b0afc4518b8cff24dff20))

## [1.4.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.3.1...v1.4.0) (2026-06-13)

### Features

* auto-tagging with calorie ranges and digestibility classification ([#5](https://github.com/timo-reymann/mealie-calorie-estimator/issues/5)) ([92adf4b](https://github.com/timo-reymann/mealie-calorie-estimator/commit/92adf4b71c6fcc8ee856ec500bdac9ff48d075b9))

## [1.3.1](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.3.0...v1.3.1) (2026-06-13)

### Bug Fixes

* replace node:22-alpine with wolfi-base + nodejs-22 ([#4](https://github.com/timo-reymann/mealie-calorie-estimator/issues/4)) ([a058322](https://github.com/timo-reymann/mealie-calorie-estimator/commit/a0583222550829d9d43eae42e685197c3b6bb2c6))

## [1.3.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.2.1...v1.3.0) (2026-06-13)

### Features

* replace ORT with license-checker, add NOTICE to container image ([#3](https://github.com/timo-reymann/mealie-calorie-estimator/issues/3)) ([fd62322](https://github.com/timo-reymann/mealie-calorie-estimator/commit/fd623224288bc3bba33ff68bc2ae586ceda853d8))

## [1.2.1](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.2.0...v1.2.1) (2026-06-13)

### Bug Fixes

* add @vitest/coverage-v8 as devDependency ([7199943](https://github.com/timo-reymann/mealie-calorie-estimator/commit/71999436742891c47d5361d3b204546d1dc4f8e0))

## [1.2.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.1.0...v1.2.0) (2026-06-13)

### Features

* use docker orb for readme update, default to mistral ([e69af1d](https://github.com/timo-reymann/mealie-calorie-estimator/commit/e69af1d925b6162d275ea5a349785be7dd1b8343))

## [1.1.0](https://github.com/timo-reymann/mealie-calorie-estimator/compare/v1.0.1...v1.1.0) (2026-06-13)

### Features

* update Docker Hub description on release ([980b86b](https://github.com/timo-reymann/mealie-calorie-estimator/commit/980b86b951b828982e9a039ea0c0c29007f3e023))

## 1.0.0 (2026-06-13)

### Bug Fixes

* add rolldown linux-x64 binding as optional dep for CI ([0db057b](https://github.com/timo-reymann/mealie-calorie-estimator/commit/0db057b22b09241edc4aabf2d5aaf792b124ba89))
* work around npm optional dep bug in CI and Docker ([a086f44](https://github.com/timo-reymann/mealie-calorie-estimator/commit/a086f44a4ddcb6252eb43cc191a6a68acef03c9d))
