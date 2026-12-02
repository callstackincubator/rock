# @rnef/tools

## 0.15.6

### Patch Changes

- 0efd71c: Upgrade `tar` to v8. tar 8 requires Node.js 22 or newer, so Rock now requires Node.js 22+ (the default template's `engines.node` is bumped to `>=22`).

## 0.15.5

### Patch Changes

- cb08140: Strip trailing dots from spinner messages without a regular expression, fixing a CodeQL polynomial ReDoS alert.

## 0.15.4

## 0.15.3

## 0.15.2

## 0.15.1

## 0.15.0

## 0.14.1

## 0.14.0

## 0.13.5

## 0.13.4

## 0.13.3

## 0.13.2

### Patch Changes

- 0286470: fix: add and normalize package metadata to fix OIDC publishing

## 0.13.1

## 0.13.0

### Patch Changes

- b99059b: Support icon customization on Rock CNG

## 0.12.12

## 0.12.11

### Patch Changes

- ddf9194: feat: add Expo Config Plugins support

## 0.12.10

## 0.12.9

## 0.12.8

## 0.12.7

### Patch Changes

- 795ff4b: feat: add a hint to skip cache with "--local" flag

## 0.12.6

## 0.12.5

## 0.12.4

## 0.12.3

## 0.12.2

### Patch Changes

- 483f8c6: fix(tools): support hermes-compiler package for RN 0.83+

## 0.12.1

## 0.12.0

### Minor Changes

- 45666ed: feat: upgrade templates to RN 0.83

## 0.11.14

## 0.11.13

## 0.11.12

### Patch Changes

- e9b9ea6: chore: use compileSdk 36 for brownfield; update prompt instruction

## 0.11.11

### Patch Changes

- 447683c: fix: use npm run instead of pnpm in package:aar command

## 0.11.10

## 0.11.9

### Patch Changes

- c819d6c: bump packages

## 0.11.8

## 0.11.7

## 0.11.6

### Patch Changes

- b47210e: feat: add experimental support for HarmonyOS platform

## 0.11.5

### Patch Changes

- 3be5269: chore: remove unused deps
- 94e2fba: chore: add missing description fields to package.jsons

## 0.11.4

### Patch Changes

- c904ec9: fix: properly take env value into account; hash sensitive data

## 0.11.3

## 0.11.2

### Patch Changes

- b2b156a: fix: use v3 actions in docs and simplify instructions

## 0.11.1

### Patch Changes

- 4f8c7dc: refactor: move saving cache to buildApp; show that fingerprint was updated

## 0.11.0

### Minor Changes

- 88f18d4: feat: use fs-fingerprint

## 0.10.2

### Patch Changes

- ee95903: chore: add repository informatino for npm

## 0.10.1

### Patch Changes

- b10225e: fix: run only on connected Android devices

## 0.10.0

### Minor Changes

- 03dc80e: feat: upgrade templates to 0.81

### Patch Changes

- fbbc26b: fix: make sure new ios project has properly configured iOS options

## 0.9.2

### Patch Changes

- b80451d: chore: update no git remote warning
- 1f0999d: fix: skip git clean -xdf --dry-run check if not git repo
- 8180d73: fix: launch iOS app on device

## 0.9.1

## 0.9.0

### Minor Changes

- 47ec267: Let there be Rock

## 0.8.13

## 0.8.12

## 0.8.11

### Patch Changes

- cb43201: chore: bump clack prompts to 0.11

## 0.8.10

## 0.8.9

## 0.8.8

### Patch Changes

- 6800150: chore: bump and cleanup deps in root project
- 07e3239: feat: uploadAdhocFolder for providers; support S3"

## 0.8.7

## 0.8.6

## 0.8.5

### Patch Changes

- 0183d14: fix: remote-cache in json mode

## 0.8.4

### Patch Changes

- 7aeb527: Add types field to package.json files

## 0.8.3

## 0.8.2

### Patch Changes

- 3b3e374: feat: support local cache for build:\* commands
- c3c3dec: feat: support local cache for build:\* commands

## 0.8.1

### Patch Changes

- 771403d: fix(fingerprint): pass relative path to processedSources
- 3e45983: fix: add ios/tmp.xcconfig from react-native-config to fingerprint ignores

## 0.8.0

### Patch Changes

- d2948de: feat: new looks that makes important information easier to parse

## 0.7.28

## 0.7.27

## 0.7.26

## 0.7.25

### Patch Changes

- 02d0a0b: Collect stderr stream for verbose mode in order to catch and report correct errors in the CLI.
- e5e6a31: feat: extract and inject debugId in hermes sourcemaps
- e45fc32: feat: support hermes sourcemap compose

## 0.7.24

## 0.7.23

## 0.7.22

## 0.7.21

### Patch Changes

- ac68104: fix: save IPA archive to cache/remote-build

## 0.7.20

## 0.7.19

## 0.7.18

## 0.7.17

## 0.7.16

### Patch Changes

- c765b64: chore: use "default" condition instead of "import" in package exports across packages
- 040e772: fix: deprecation warning when calling 'rnef config' internally

## 0.7.15

### Patch Changes

- 795aeb5: fix: fingerprint missing autolinking data
- 6d057cc: feat: s3 remote cache provider
- f2b4435: feat: local build cache

## 0.7.14

## 0.7.13

## 0.7.12

## 0.7.11

### Patch Changes

- dc7ba26: feat: extract @rnef/provider-github package

## 0.7.10

### Patch Changes

- 3a88d7b: feat: add --all flag to list and delete, --all-but-latest to delete

## 0.7.9

### Patch Changes

- fc771e7: fix: download message in remote-cache --json

## 0.7.8

### Patch Changes

- 184cc74: feat: official support for custom remote cache providers
- af32d6f: feat: add remote-cache command

## 0.7.7

## 0.7.6

## 0.7.5

## 0.7.4

## 0.7.3

### Patch Changes

- 0be7484: feat: refactor and expose remote cache provider

## 0.7.2

## 0.7.1

## 0.7.0

## 0.6.2

### Patch Changes

- 3ec7e00: refactor: unify spawn verbose output

## 0.6.1

## 0.6.0

### Patch Changes

- cd34f4f: chore: add more error messages to pod install

## 0.5.3

## 0.5.2

## 0.5.1

## 0.5.0

## 0.4.1

### Patch Changes

- b3cbcab: chore: public release setup

## 0.4.0

### Patch Changes

- 51a7c7f: Add support for customizing `extraSources` & `ignorePaths`
