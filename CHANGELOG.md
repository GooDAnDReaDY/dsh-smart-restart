## 0.1.25 (2026-12-27)

### Compatibility
- DSH `0.4.0-rc.1`: `engines.dsh` and DSH `@deepseek-ai/dsh-*` peer ranges extended with `>=0.4.0-rc.1 <0.5.0-0` while preserving 0.2/0.3 support (#70).
- Verified DSH 0.4 runtime/UI contracts and added semver regression coverage.

## 0.1.24 (2026-12-24)

### Added
- Vendored internal `dsh-plugin-kit` 0.2.0 into `lib/kit/` (no runtime package dependency).
- Standard product/internal files (`SECURITY.md`, `.editorconfig`, docs baseline/testing/deployment/threat model, CI workflow, PR template).
- `scripts/dsh-plugin-check.mjs` standards/pack checker and `npm run check:self`.

## 0.1.23 (2026-12-24)

### Fixed
- No suppressed debug error when probing optional `middleware` on strict Cordis 0.3 contexts.

## 0.1.22 (2026-12-22)

### Fixed
- `GET /dsh-smart-restart/status` now requires authorization (#64).

## 0.1.21 (2026-12-14)

- Fix: ???? `dsh-tools`, `dsh-llm`, `dsh-session`, `dsh-home-paths` ???????? ????? 0.3-arm; `engines.dsh` ??? ???????? 0.3.
- Fix: ??? `void err` ? bare `catch {}` ? `lib` ???????? ?? `noteSuppressed` (debug-???); ???????? `lib/best-effort.js`.
- Test: `test/compat-0-3.test.mjs` ????????? 0.3-arm ?? ???? ?????/engine ? ????????? ?????????? ??????????.

# Changelog
## 0.1.20 (2026-12-12)

- Fix:  теперь покрывает предрелизы 0.3 явно (`>=0.2.1-rc.2 <0.4.0-0 || >=0.3.0-alpha.1 <0.4.0-0`). Прежний диапазон не включал `0.3.0-rc.1` по правилам semver для prerelease, из-за чего загрузчик dsh 0.3.0-rc.1 отсекал бандл.

## 0.1.19

### Security
- `/dsh-smart-restart/restart` and `/cancel` no longer rely on the same-origin fence alone: `authorizeRequest()` defers to `connection.requestRejection` when the host exposes it, and falls back to loopback-only when it does not (#59). A LAN browser without DSH session rights can no longer restart the process.

### Tests
- Added `test/authorize-59.test.mjs`: core rejection blocks, core approval passes, a throwing check fails closed, missing service allows loopback only, cross-site/origin mismatches rejected.

## 0.1.18

### Refactoring & Hygiene
- **Sanitized public mirror tree and test segregation** (#55): Configured `.gitattributes` `export-ignore` rules for `docs/**`, `test/**`, and `scripts/**`. Added canonical mirror publication script `scripts/publish-github.sh` (`--check`, `--push`) publishing only product contents declared in `files` + README/LICENSE/CHANGELOG/manifests to GitHub mirror. Documented deliberate retention of `test/` suites and mocks in primary Gitea repository for CI/CD while excluding them from public distribution.
- **Dead-export elimination and modular decomposition of lib/index.js** (#56): Integrated `parsePortOwner` into production port preflight health verification (`checkPort()`) in `lib/health.js`. Activated `RETIRED_PLUGIN_KIND` as defensive check in message delivery (`deliverTo()`). Decomposed monolithic `lib/index.js` (1245 lines) into dedicated modules: `lib/routes.js` (Web server HTTP routes), `lib/tools.js` (agent tools registration), `lib/pipeline.js` (chat restart command execution), and `lib/health.js` (health probes, preflight checks, system diagnostics), reducing `lib/index.js` to 598 lines and keeping all `lib/*.js` files below the 600-line threshold.

## 0.1.17

### Features & Hygiene
- **Project documentation and deployment standards** (#53): Added canonical `index.md` (project architecture, module map, testing matrix), `AGENTS.md` (operational and architectural constraints), `deploy.sh` (deployment pre-flight and profile installation runner), and `.gitattributes` with `export-ignore` rules.
- **Packaging hygiene and artifact prevention** (#54): Removed stray `.tgz` archives from checkout root. Added `scripts/pack-check.mjs` and integrated it into `npm run pretest` to strictly prevent stray archives in repository root and enforce package size limit (256 KiB). Added regression test suite in `test/pack-check.test.mjs`.

## 0.1.16

### Bug Fixes
- **Producer-owned message source for DSH session format v4** (#51): Replaced legacy catch-all source `{ kind: 'plugin', plugin: name, ... }` in `deliverTo()` with canonical producer-owned source `{ kind: 'plugin:dsh-smart-restart', form: 'notice', summary: ... }`. DSH session format v4 (`dsh >= 0.1.7-alpha.1`) retired the catch-all `kind: 'plugin'` and rejects it across durable message slots (`format v4 message requires a producer-owned source kind`). Added module exports `PRODUCER_SOURCE_KIND` and `RETIRED_PLUGIN_KIND`, plus comprehensive v4 source schema validation tests.

## 0.1.15

### Bug Fixes
- **Cordis Context proxy safe resolution & clean activation** (#49): Fixed `cannot get property "middleware" without inject` activation failure on DSH 0.2.1-rc.4 strict Cordis Context proxies. Added `safeGet(ctx, prop)` helper in `lib/chat-command.js` and safe logger resolution in `lib/index.js` to protect against missing-inject proxy traps for optional runtime services (`middleware`, `approval`, `logger`, `commands`). Added regression test suite verifying clean plugin activation and degradation under strict Cordis v4 proxy environments.

## 0.1.14

### Features
- **Direct chat command for safe DSH restart without SSH** (#44): Added slash command `/restart` (and aliases `!restart`, `/dsh-restart`) for instant restart directly from conversation without opening terminal or SSH. Dual-path architecture: registered via `@deepseek-ai/dsh-commands` and backed by a resilient fallback chat middleware. Supports interactive confirmation prompts (`/restart --confirm`, `-y`), simulation mode (`/restart --dry-run`), custom delay (`/restart --delay=10s`), reason tags (`/restart --reason="..."`), cancellation (`/restart cancel`, `/cancel-restart`), and instant health inspection (`/restart status`). The calling chat session is automatically captured as the post-boot delivery target, and the post-restart health verdict and package diff report are delivered right back into the same conversation.

## 0.1.12

### Features
- **Interactive reliability dashboard & safe restart in WebUI** (#42): `RestartGuardCard` now embeds an interactive health dashboard. Displays live verdict status badges (`Healthy`, `Degraded`, `Loop guard active`), breakdown pills for individual checks (core services, systemd unit, port, version), and a collapsible recent restarts history table with timestamps, downtime durations, and reasons. Includes an interactive "Safe Restart" action with preflight validation, customizable delay, and confirmation dialog.
- **Grace period countdown banner & restart cancellation** (#43): When a restart is scheduled with a delay, WebUI displays a live countdown banner showing remaining seconds, reason, and an emergency "Cancel Restart" button. Adds HTTP endpoint `POST /dsh-smart-restart/cancel` and agent tool `dsh_restart_cancel` to immediately clear pending restart timers, delete `intent.json`, notify calling sessions, and prevent unexpected harness termination.

## 0.1.11

### Features
- **Rich situational snapshot on restart** (#40): `dsh_restart` now accepts an optional structured `context` object capturing active working state (`cwd`, `branch`, `worktree`, `files`, `tasks`, `memoryTag`, plus arbitrary extra keys). Defaults `cwd` to `process.cwd()` when omitted. Context is persisted into `intent.json` across restarts, reported in post-boot agent notifications under `- context: ...`, and exposed through `dsh_restart_status` tool for immediate resumption of work without manual reorientation.
- **Diff attribution between boots** (#41): `marker.json` now records an inventory snapshot of installed packages (`dependencies` and `devDependencies` from `package.json` / profile configs). On boot, `diffPackages()` calculates packages added, removed, or upgraded since the previous marker. Package changes are attributed in `last-report.json`, exposed via `dsh_restart_status.lastDiff`, and formatted into the post-boot report under `- changes: ...`.

## 0.1.10

### Features
- **Pre-flight configuration and environment validation before restart** (#38): `dsh_restart` now validates `package.json` (JSON syntax) and `cordis.patch.yml` / `cordis.yml` (YAML tab indentation & delimiter balance via `validateYamlSyntax`), systemd unit syntax, and network port conflicts before initiating restart. If any check fails, the restart is aborted, and an actionable diagnostic alert is delivered directly to the chat session via `deliverTo(sessionId, failureMessage)`. Added `dryRun: true` parameter to simulate preflight checks without restarting.
- **Graceful drain guard for active agent tasks** (#39): `dsh_restart` now inspects running agent turns in `ctx.agents` via `countActiveAgents(agents, callerSessionId)` and waits for in-flight tasks to finish before terminating the harness (`drainActiveAgents`). Configurable via `drainTimeoutMs` (default `15000` ms) in plugin config and the WebUI settings card. Drain metrics (`drained`, `waitedMs`, `activeCount`) are recorded into `intent.json` and reported in the tool response.

## 0.1.9

### Security
- **Host approval primitive for harness restart** (#36): `dsh_restart` tool no longer treats `{ confirm: true }` from the calling LLM agent as final authorization to restart the harness. Added `requireApproval: Schema.boolean().default(true).volatile()` to config and registered a `tools/pre-execute` waterfall hook returning `{ kind: 'ask', reason: ... }`. Host approval is requested via `ctx.approval.request()` before triggering `systemctl` or process signals.
- **Systemd unit name validation & detection check** (#36): `systemctlRestartArgs` now enforces strict unit name syntax matching `/^[A-Za-z0-9@_.-]+\.service$/` and validates configured units against the running unit detected from `/proc/self/cgroup` (`allowedUnit`). Invalid or unauthorized unit specifications fail closed.