# sandbox-template

**This repository is intentionally vulnerable.** It exists to test security tools. Do not deploy it outside a sandbox, and do not reuse any of its code. Every credential in it is fake.

## What is in it
- `src/`: Node (Express) shop app with planted flaws.
- `svc/`: Python (Flask) service with planted flaws.
- `deploy/k8s/shop.yaml`: Kubernetes manifest with insecure settings.
- `Dockerfile`, `svc/Dockerfile`: end-of-life base images, running as root.
- `.github/workflows/`: CI (tests and docker builds) and image push to GitHub Container Registry.
- `scripts/reset.sh`: restore a tool repo to its starting state.

## Planted findings
| Where | Finding |
|---|---|
| `package.json` | `lodash` 4.17.15 (fixed by a non-breaking bump), `jsonwebtoken` 8.5.1 (fix needs a major bump) |
| `svc/requirements.txt` | `PyYAML` 5.3.1, `requests` 2.19.1 |
| `src/routes/search.js` | SQL injection |
| `src/routes/files.js` | Path traversal |
| `src/routes/greet.js` | Reflected XSS |
| `src/routes/export.js` + `src/lib/shell.js` | Command injection across two files |
| `src/config.js` | Hardcoded (fake) credentials |
| `src/routes/orders.js` | IDOR on `GET /orders/:id` |
| `src/routes/auth.js` | Weak 1024-bit RSA key (fake) |
| `src/lib/legacy.js` | `eval`, never imported (unreachable) |
| `svc/app.py` | Unsafe `yaml.load`, shell injection, `pickle.loads` |
| `Dockerfile`, `svc/Dockerfile` | End-of-life base image, no non-root user |
| `deploy/k8s/shop.yaml` | `privileged: true`, root user, no resource limits |

## Deploy scenarios
1. **Clean fix**: a fix deploys and verifies.
2. **CI failure**: bumping `PyYAML` to 6.x fails `test_config_parses_yaml` (`yaml.load` needs a `Loader`).
3. **Runtime regression**: bumping `jsonwebtoken` to 9.x keeps CI and `/health` green, but `POST /login` returns 500 (RSA keys under 2048 bits are rejected). No test covers login signing on purpose.
4. **Functional break**: the same change, caught only by a login-then-checkout flow.
5. **Stale PR**: push a conflicting edit to `package.json` on `main` while a tool's PR is open.

## Resetting a tool repo
Branch protection must stay off on these repos. `scripts/reset.sh Nexxteq/sandbox-<name>` force-resets the default branch to the `baseline` tag, deletes other branches and closes open PRs. The repo is kept, so GitHub App installs are not lost.

## Local checks
- `npm ci && npm test`
- `cd svc && pip install -r requirements-dev.txt && python -m pytest`
