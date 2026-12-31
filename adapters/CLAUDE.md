# README Common Sense

When creating, rewriting, or updating any `README.md`:

- Inspect repo signals first — including polyglot monorepos (`workspaces`, `pnpm-workspace.yaml`, `turbo.json`, `nx.json`, `*.sln`, `[tool.uv.workspace]`, `settings.gradle*`, `Cargo.toml` `[workspace]`, `go.work`, `action.yml`, `wrangler.toml`, `vercel.json`, `netlify.toml`, `CNAME`, `LICENSE`, `git remote -v`). If no workspace marker matches, count project manifests under root (skipping `node_modules`/`bin`/`obj`/`target`/`dist`/`.venv`); 2+ means multi-project repo.
- Compose archetypes when a repo combines roles (e.g., `Library + CLI`, `CLI + GitHub Action + Reusable Workflow`), and ask 2–3 short clarifying questions only when genuinely ambiguous.
- Write for the reader with context-aware rules: keep owner-only deploy/hosting/DNS/CI steps out of hosted site READMEs (and don't spawn an unrequested `DEPLOY.md`), while keeping user-facing permissions, inputs, and secrets for GitHub Actions, reusable workflows, and self-hostable apps.
- Distinguish locally verified claims from external/CI-verified claims. On incremental edits, verify every relative Markdown link resolves on disk, resolve workspace-scoped scripts against the target package's `package.json` (not root), and verify CLI flags against parser definitions (including shared options modules) or `--help` output. Never invent badges or leave `TODO` placeholders.
- Never leak local paths, secrets, real `.env` values, or internal prompts. Never use relative/local asset paths (`./img.png`) on external platforms (dev.to, npm, PyPI, release notes) or link to git-ignored files from `README.md`.
- Prioritize preservation before brevity (keep useful technical caveats and compatibility notes) and readability/project identity over forced aesthetics. For new READMEs, keep them sleek, modern, and scannable with verified badges, real visuals where applicable, minimal tasteful emoji, and zero AI slop.
