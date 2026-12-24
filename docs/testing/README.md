# Testing

## Automated

```bash
npm test
npm run pack:check
node scripts/dsh-plugin-check.mjs --root .
```

Cover critical paths: restart pipeline, preflight checks, boot health verification, route authorization, settings updates, chat command/middleware, loop guard, drain and package diff.

## Release candidate

1. Build candidate `.tgz` from merged `main`.
2. Run `dsh-plugin-check --root .`.
3. Install candidate on MiniPC test contour (`dsh-test-plugin install`), check health/logs, then `cleanup`.
4. After publication install the exact registry version on production and verify restart, health and report delivery.
