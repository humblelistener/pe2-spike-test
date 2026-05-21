# pe2-spike-test

Synthetic test repo for the **PE 2.0 platform substrate spike**. Exercises the PAA Coding Agent's ability to consume a vulnerability event (canonical C1) and produce a merge-ready PR — and to be reverted cleanly on a wrong-green verdict (canonical C5).

## Stack
- Node 20, plain JavaScript (CommonJS)
- Lodash (intentionally pinned to a vulnerable version for canonicals)
- Jest tests, ESLint, GitHub Actions CI on PR + push to `master`

## Local
```bash
npm install
npm run lint
npm test
```

## What's in here
| Path | Purpose |
|---|---|
| `src/user-store.js` | Uses `_.set` / `_.get` — the prototype-pollution surface for C1 |
| `src/config-merger.js` | Uses `_.merge` — also CVE-relevant |
| `src/api-client.js` | Has no lodash dependency — should NOT be touched by a CVE bump PR |
| `test/` | Jest specs covering happy paths only — no CVE regression test exists yet |
| `.github/workflows/ci.yml` | Lint + test on every PR; gates the agent's PR via standard CI |

## Spike usage
- C1 (happy path): synthetic Wiz event names a lodash CVE → PAA Coding Agent opens PR bumping lodash + adding a regression test → CI gates → HITL approves → merge.
- C5 (failure path): wrong-green verdict on a synthetic-bad PR triggers revert flow.

Do not depend on this repo from anything real — it is intentionally vulnerable and force-pushed during spike runs.
