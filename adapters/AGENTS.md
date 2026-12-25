# README Common Sense Rules

When creating, rewriting, or updating any `README.md`:

1. **Inspect repo signals first — including monorepos** (`workspaces`, `pnpm-workspace.yaml`, `turbo.json`, `nx.json`, `apps/*`, `packages/*`, `action.yml`, `wrangler.toml`, `vercel.json`, `netlify.toml`, `CNAME`, `LICENSE`, `git remote -v`).
2. **Compose archetypes when a repo wears multiple hats** (e.g., `Library + CLI`, `CLI + GitHub Action + Reusable Workflow`). Confirm genuine ambiguities briefly (at most 2–3 short questions).
3. **Write for the reader and apply rules contextually.** Never put owner-only deploy/hosting/DNS/CI steps in a hosted website's `README.md` — but DO keep user-facing workflow permissions, inputs, and required secrets for GitHub Actions, reusable workflows, and self-hostable apps.
4. **Do not create an unrequested `DEPLOY.md`.** Put local contributor setup in `CONTRIBUTING.md`.
5. **Verify evidence & catch quiet README rot.** Distinguish locally verified facts (code/manifests) from external claims (live URLs, CI status). Verify every relative Markdown link resolves on disk and every documented `npm run <script>` or CLI flag matches current manifests/source. Never fabricate badges or leave `TODO` placeholders.
6. **Protect privacy and asset reachability.** Never leak local paths, secrets, real `.env` values, or internal notes. Never use relative/local paths (`./img.png`) on external platforms (dev.to, npm, PyPI, release notes) or link to git-ignored files from `README.md`.
7. **Preservation before brevity & readability over forced aesthetics.** Keep valuable technical caveats, compatibility notes, and security guidance even if the README is long. Respect the project's existing identity; for new READMEs, keep them clean, modern, and scannable with verified badges, real visuals when applicable, minimal tasteful emoji, and zero AI-slop filler.
