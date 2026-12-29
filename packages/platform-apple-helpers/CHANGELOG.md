# @rnef/platform-apple-helpers

## 0.16.0

### Minor Changes

- 01a3823: Support React Native 0.89. `rock start` now uses Metro 0.88 and runs `react-native/setup-env` before the app. `rock bundle` uses the default transform profile of the project's React Native (`hermes-stable` on 0.89). Rock now uses `@react-native-community/cli-*` 21 internally, and `create-rock` removes only the Community CLI packages a project has.

### Patch Changes

- Updated dependencies [0efd71c]
  - @rock-js/tools@0.16.0

## 0.15.5

### Patch Changes

- f74284c: Add `--sourcemap-output` to `sign:ios` and `sign:android` to write the source map of the JS bundle built with `--build-jsbundle`.
- Updated dependencies [cb08140]
  - @rock-js/tools@0.15.5

## 0.15.4

### Patch Changes

- @rock-js/tools@0.15.4

## 0.15.3

### Patch Changes

- @rock-js/tools@0.15.3

## 0.15.2

### Patch Changes

- 8689e90: Support launching Apple simulators through Device Hub in Xcode 27.
  - @rock-js/tools@0.15.2

## 0.15.1

### Patch Changes

- @rock-js/tools@0.15.1

## 0.15.0

### Patch Changes

- @rock-js/tools@0.15.0

## 0.14.1

### Patch Changes

- @rock-js/tools@0.14.1

## 0.14.0

### Minor Changes

- 364fdbc: support static library to xcframework

### Patch Changes

- @rock-js/tools@0.14.0

## 0.13.5

### Patch Changes

- c4d1b74: feat: added docstring descriptions to option typings
  - @rock-js/tools@0.13.5

## 0.13.4

### Patch Changes

- @rock-js/tools@0.13.4

## 0.13.3

### Patch Changes

- @rock-js/tools@0.13.3

## 0.13.2

### Patch Changes

- 0286470: fix: add and normalize package metadata to fix OIDC publishing
- Updated dependencies [0286470]
  - @rock-js/tools@0.13.2

## 0.13.1

### Patch Changes

- @rock-js/tools@0.13.1

## 0.13.0

### Patch Changes

- Updated dependencies [b99059b]
  - @rock-js/tools@0.13.0

## 0.12.12

### Patch Changes

- @rock-js/tools@0.12.12

## 0.12.11

### Patch Changes

- Updated dependencies [ddf9194]
  - @rock-js/tools@0.12.11

## 0.12.10

### Patch Changes

- @rock-js/tools@0.12.10

## 0.12.9

### Patch Changes

- 562051e: add host cli flag to run:android & run:ios
  - @rock-js/tools@0.12.9

## 0.12.8

### Patch Changes

- @rock-js/tools@0.12.8

## 0.12.7

### Patch Changes

- e4349d2: feat: filter xcodebuild errors for readability
- Updated dependencies [795ff4b]
  - @rock-js/tools@0.12.7

## 0.12.6

### Patch Changes

- 12fc050: fix: set usePrebuiltRNCore as boolean
  - @rock-js/tools@0.12.6

## 0.12.5

### Patch Changes

- 3547ac0: fix: make iOS brownfield action run without cache, as on Android
- d6d6db9: fix: debug logs in mergeFrameworks not showing path to removed framework before writing merge output
  - @rock-js/tools@0.12.5

## 0.12.4

### Patch Changes

- 8ec7496: feat(iOS): --use-app-entitlements for merging app entitlements & provisioning profiles entitlements
  - @rock-js/tools@0.12.4

## 0.12.3

### Patch Changes

- @rock-js/tools@0.12.3

## 0.12.2

### Patch Changes

- Updated dependencies [483f8c6]
  - @rock-js/tools@0.12.2

## 0.12.1

### Patch Changes

- a09a4e8: chore: move & export mergeFrameworks from plugin-brownfield-ios to platform-apple-helpers, export buildApp
  - @rock-js/tools@0.12.1

## 0.12.0

### Minor Changes

- 45666ed: feat: upgrade templates to RN 0.83

### Patch Changes

- Updated dependencies [45666ed]
  - @rock-js/tools@0.12.0

## 0.11.14

### Patch Changes

- @rock-js/tools@0.11.14

## 0.11.13

### Patch Changes

- 2396563: feat: add usePrebuiltRNCore to rock.config.mjs
- b036ba4: chore: rename typo in destination.ts in platform-apple-helpers
- 6b020d5: fix: ios fingerprint update after pod install only for local builds
  - @rock-js/tools@0.11.13

## 0.11.12

### Patch Changes

- e9b9ea6: chore: use compileSdk 36 for brownfield; update prompt instruction
- Updated dependencies [e9b9ea6]
  - @rock-js/tools@0.11.12

## 0.11.11

### Patch Changes

- 447683c: fix: use npm run instead of pnpm in package:aar command
- Updated dependencies [447683c]
  - @rock-js/tools@0.11.11

## 0.11.10

### Patch Changes

- @rock-js/tools@0.11.10

## 0.11.9

### Patch Changes

- c819d6c: bump packages
- Updated dependencies [c819d6c]
  - @rock-js/tools@0.11.9

## 0.11.8

### Patch Changes

- c61b273: fix: always use `RCT_USE_RN_DEP` and `RCT_USE_PREBUILT_RNCORE` values when passed
  - @rock-js/tools@0.11.8

## 0.11.7

### Patch Changes

- 644f897: feat: allow running dev server from run commands with `--dev-server` flag
  - @rock-js/tools@0.11.7

## 0.11.6

### Patch Changes

- Updated dependencies [b47210e]
  - @rock-js/tools@0.11.6

## 0.11.5

### Patch Changes

- 3be5269: chore: remove unused deps
- 2dbae42: fix: run:ios with non-app targets ordered first
- 94e2fba: chore: add missing description fields to package.jsons
- Updated dependencies [3be5269]
- Updated dependencies [94e2fba]
  - @rock-js/tools@0.11.5

## 0.11.4

### Patch Changes

- Updated dependencies [c904ec9]
  - @rock-js/tools@0.11.4

## 0.11.3

### Patch Changes

- a865a55: fix: ensure RCT_USE_RN_DEP and RCT_USE_PREBUILT_RNCORE are only set for RN 0.81"
- 1a92e61: fix: turn off prebuilds for brownfield builds
  - @rock-js/tools@0.11.3

## 0.11.2

### Patch Changes

- b2b156a: fix: use v3 actions in docs and simplify instructions
- Updated dependencies [b2b156a]
  - @rock-js/tools@0.11.2

## 0.11.1

### Patch Changes

- 4f8c7dc: refactor: move saving cache to buildApp; show that fingerprint was updated
- Updated dependencies [4f8c7dc]
  - @rock-js/tools@0.11.1

## 0.11.0

### Minor Changes

- 88f18d4: feat: use fs-fingerprint

### Patch Changes

- Updated dependencies [88f18d4]
  - @rock-js/tools@0.11.0

## 0.10.2

### Patch Changes

- ee95903: chore: add repository informatino for npm
- Updated dependencies [ee95903]
  - @rock-js/tools@0.10.2

## 0.10.1

### Patch Changes

- b10225e: fix: run only on connected Android devices
- Updated dependencies [b10225e]
  - @rock-js/tools@0.10.1

## 0.10.0

### Minor Changes

- 03dc80e: feat: upgrade templates to 0.81

### Patch Changes

- fbbc26b: fix: make sure new ios project has properly configured iOS options
- Updated dependencies [03dc80e]
- Updated dependencies [fbbc26b]
  - @rock-js/tools@0.10.0

## 0.9.2

### Patch Changes

- 8180d73: fix: launch iOS app on device
- Updated dependencies [b80451d]
- Updated dependencies [1f0999d]
- Updated dependencies [8180d73]
  - @rock-js/tools@0.9.2

## 0.9.1

### Patch Changes

- @rock-js/tools@0.9.1

## 0.9.0

### Minor Changes

- 47ec267: Let there be Rock

### Patch Changes

- Updated dependencies [47ec267]
  - @rock-js/tools@0.9.0

## 0.8.13

### Patch Changes

- @rnef/tools@0.8.13

## 0.8.12

### Patch Changes

- a1995b6: fix: stdout buffer overflow and excessive logs accumulation when building ios
  - @rnef/tools@0.8.12

## 0.8.11

### Patch Changes

- b1f8d85: fix: build settings when React / React-Core is in targets
- Updated dependencies [cb43201]
  - @rnef/tools@0.8.11

## 0.8.10

### Patch Changes

- 42ad8db: fix: get scheme from args if available
  - @rnef/tools@0.8.10

## 0.8.9

### Patch Changes

- @rnef/tools@0.8.9

## 0.8.8

### Patch Changes

- 241659b: chore: support RN prebuilds in 0.80 and 0.81
- 6800150: chore: bump and cleanup deps in root project
- 07e3239: feat: uploadAdhocFolder for providers; support S3"
- Updated dependencies [6800150]
- Updated dependencies [07e3239]
  - @rnef/tools@0.8.8

## 0.8.7

### Patch Changes

- @rnef/tools@0.8.7

## 0.8.6

### Patch Changes

- @rnef/tools@0.8.6

## 0.8.5

### Patch Changes

- Updated dependencies [0183d14]
  - @rnef/tools@0.8.5

## 0.8.4

### Patch Changes

- 7aeb527: Add types field to package.json files
- Updated dependencies [7aeb527]
  - @rnef/tools@0.8.4

## 0.8.3

### Patch Changes

- @rnef/tools@0.8.3

## 0.8.2

### Patch Changes

- 3b3e374: feat: support local cache for build:\* commands
- c3c3dec: feat: support local cache for build:\* commands
- Updated dependencies [3b3e374]
- Updated dependencies [c3c3dec]
  - @rnef/tools@0.8.2

## 0.8.1

### Patch Changes

- Updated dependencies [771403d]
- Updated dependencies [3e45983]
  - @rnef/tools@0.8.1

## 0.8.0

### Patch Changes

- d2948de: feat: new looks that makes important information easier to parse
- 7157d23: chore: update RNC CLI to 19.1 for RN 0.80 compat
- Updated dependencies [d2948de]
  - @rnef/tools@0.8.0

## 0.7.28

### Patch Changes

- @rnef/tools@0.7.28

## 0.7.27

### Patch Changes

- 24d6e3a: fix: better errors when android install fails
- 6f898c3: feat: add '--app' flag to sign:ios to support replacing js bundle in APP files
- dc200cd: feat: continue with local build instead of prompting
  - @rnef/tools@0.7.27

## 0.7.26

### Patch Changes

- @rnef/tools@0.7.26

## 0.7.25

### Patch Changes

- e45fc32: feat: support hermes sourcemap compose
- Updated dependencies [02d0a0b]
- Updated dependencies [e5e6a31]
- Updated dependencies [e45fc32]
  - @rnef/tools@0.7.25

## 0.7.24

### Patch Changes

- 98c44d8: fix: bring back local cache saving in simulator builds
  - @rnef/tools@0.7.24

## 0.7.23

### Patch Changes

- @rnef/tools@0.7.23

## 0.7.22

### Patch Changes

- @rnef/tools@0.7.22

## 0.7.21

### Patch Changes

- ac68104: fix: save IPA archive to cache/remote-build
- Updated dependencies [ac68104]
  - @rnef/tools@0.7.21

## 0.7.20

### Patch Changes

- 7d348ee: fix: set build-folder for build settings as well
  - @rnef/tools@0.7.20

## 0.7.19

### Patch Changes

- bf92778: chore: throw more information when fetch github fails
  - @rnef/tools@0.7.19

## 0.7.18

### Patch Changes

- 997487e: fix: report full xcodebuild output when failing in non-verbose mode
  - @rnef/tools@0.7.18

## 0.7.17

### Patch Changes

- e2ddcde: fix: missing -sdk for getting build settings; running incompatible destinations
  - @rnef/tools@0.7.17

## 0.7.16

### Patch Changes

- c765b64: chore: use "default" condition instead of "import" in package exports across packages
- 46763b6: fix: bring back using id/name before setting generic destination
- Updated dependencies [c765b64]
- Updated dependencies [040e772]
  - @rnef/tools@0.7.16

## 0.7.15

### Patch Changes

- f2b4435: feat: local build cache
- Updated dependencies [795aeb5]
- Updated dependencies [6d057cc]
- Updated dependencies [f2b4435]
  - @rnef/tools@0.7.15

## 0.7.14

### Patch Changes

- @rnef/tools@0.7.14

## 0.7.13

### Patch Changes

- 9fcbbee: feat: ask whether to continue with local build when remote fails
- 80cc3d1: unify --destination and --destinations flags; fix building universal (device+simu) iOS brownfield framework
  - @rnef/tools@0.7.13

## 0.7.12

### Patch Changes

- @rnef/tools@0.7.12

## 0.7.11

### Patch Changes

- 34f1c59: Interactive Xcode scheme selector for `package:ios` command
- Updated dependencies [dc7ba26]
  - @rnef/tools@0.7.11

## 0.7.10

### Patch Changes

- Updated dependencies [3a88d7b]
  - @rnef/tools@0.7.10

## 0.7.9

### Patch Changes

- Updated dependencies [fc771e7]
  - @rnef/tools@0.7.9

## 0.7.8

### Patch Changes

- Updated dependencies [184cc74]
- Updated dependencies [af32d6f]
  - @rnef/tools@0.7.8

## 0.7.7

### Patch Changes

- @rnef/tools@0.7.7

## 0.7.6

### Patch Changes

- 232e0a6: fix: allow framework as wrapper extension
  - @rnef/tools@0.7.6

## 0.7.5

### Patch Changes

- @rnef/tools@0.7.5

## 0.7.4

### Patch Changes

- 44ebc93: fix: run codegen script in sourceDir
  - @rnef/tools@0.7.4

## 0.7.3

### Patch Changes

- f11fd91: fix: always use udid from matched device
- 0be7484: feat: refactor and expose remote cache provider
- b410121: feat: structured build settings information
- ab730d9: chore: improve error messages around installing pods; run codegen
- Updated dependencies [0be7484]
  - @rnef/tools@0.7.3

## 0.7.2

### Patch Changes

- @rnef/tools@0.7.2

## 0.7.1

### Patch Changes

- @rnef/tools@0.7.1

## 0.7.0

### Minor Changes

- ea7abde: feat: upgrade templates to 0.79

### Patch Changes

- @rnef/tools@0.7.0

## 0.6.2

### Patch Changes

- 3ec7e00: refactor: unify spawn verbose output
- de24926: feat: launch sim and build app in parallel
- Updated dependencies [3ec7e00]
  - @rnef/tools@0.6.2

## 0.6.1

### Patch Changes

- 4a3ca21: fix: pass user config to commands and config from rnccli
  - @rnef/tools@0.6.1

## 0.6.0

### Patch Changes

- cd34f4f: chore: add more error messages to pod install
- 92bb57e: refactor: move project config validation to command registration
- Updated dependencies [cd34f4f]
  - @rnef/tools@0.6.0

## 0.5.3

### Patch Changes

- 22233c5: feat: export config type; support typed config; point to mjs
  - @rnef/tools@0.5.3

## 0.5.2

### Patch Changes

- df957f8: fix: pod install with missing 'm' regex flag
  - @rnef/tools@0.5.2

## 0.5.1

### Patch Changes

- @rnef/tools@0.5.1

## 0.5.0

### Minor Changes

- 49e7bc0: feat(ios): brownfield plugin

### Patch Changes

- b0977c8: fix: wrap booting simulator in try catch and add special case for when it says it's booted already
  - @rnef/tools@0.5.0

## 0.4.1

### Patch Changes

- b3cbcab: chore: public release setup
- Updated dependencies [b3cbcab]
  - @rnef/tools@0.4.1

## 0.4.0

### Minor Changes

- ae36943: feat: pass USE_THIRD_PARTY_JSC env variable to pod install

  This change allows passing the USE_THIRD_PARTY_JSC environment variable to the pod install command, enabling configuration of third-party JSC usage in iOS builds.

### Patch Changes

- 5ddc7a7: Adjust the error message if empty stderr from xcodebuild
- cacd767: feat: ios progress bar
- a141247: chore: don't require full build output
- f11cc97: feat: pick Debug configuration when only Debug and Release are available
- 03512fc: Add reading Gemfile file contents to ensure cocoapods are installed
- 6aa1320: Fallback to `pod install` when installing with `bundle exec pod install` fails
- 51a7c7f: Add support for customizing `extraSources` & `ignorePaths`
- feafc80: Add select prompt for destination in interactive environment
- 8e1e2ef: refactor(ios): building, installing and launching apps
- Updated dependencies [51a7c7f]
  - @rnef/tools@0.4.0
