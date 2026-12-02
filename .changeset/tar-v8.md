---
'@rock-js/tools': patch
'rock': patch
'create-rock': patch
---

Upgrade `tar` to v8. tar 8 requires Node.js 22 or newer, so Rock now requires Node.js 22+ (the default template's `engines.node` is bumped to `>=22`).
