# Deployment

## Flow

1. Merge PR into `main` after CI and owner approval.
2. Ensure version alignment (`package.json`, `index.md`, `docs/design/DESIGN.md`, `CHANGELOG.md`).
3. Build candidate `.tgz`; run `node scripts/dsh-plugin-check.mjs --root .` and `npm run pack:check`.
4. MiniPC candidate install/health/cleanup.
5. Explicit public release gate, then npm publish, sanitized GitHub mirror, Gitea release/tag.
6. Production: `dsh plugin --profile web add @goodandready/dsh-smart-restart@<version>`, restart service, verify health/logs.
7. Close issues with final report and cleanup branches/worktrees.
