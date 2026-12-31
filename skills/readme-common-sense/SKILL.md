---
name: readme-common-sense
description: Common-sense rules for writing and updating repository README files for the right audience. Use whenever creating, rewriting, reviewing, or updating a README.md (or any project overview doc), especially for hosted websites/web apps (Cloudflare Pages, Vercel, Netlify, GitHub Pages), open-source tools, libraries, CLIs, GitHub Actions/reusable workflows, monorepos, hardware projects, and private repos. Prevents owner-facing deployment instructions, stale links/scripts, fabricated claims, unreachable local paths, and AI-slop filler.
---

# README Common Sense

Write every README for the **person who lands on the repository** — never for the owner who built or deployed it.

Before drafting or rewriting a README, follow these steps in order.

## 1. Inspect Repo Signals First (Including Monorepos)

Read only what you need to identify the repo type, audience, and real facts:

- **Workspace / monorepo checks first:** Check root `package.json` (`"workspaces"`, `"private": true`), `pnpm-workspace.yaml`, `turbo.json`, `nx.json`, `lerna.json`, `*.sln` / `*.slnx`, `[tool.uv.workspace]` (in `pyproject.toml`), `settings.gradle` / `settings.gradle.kts`, `Cargo.toml` (`[workspace]`), `go.work`, and `WORKSPACE` / `MODULE.bazel`.
- **Universal monorepo fallback:** If no workspace marker matches at the root, count project manifests beneath the root (`package.json`, `pyproject.toml`, `*.csproj`, `go.mod`, `Cargo.toml`, `pom.xml`, `build.gradle*`, skipping `node_modules`, `bin`, `obj`, `target`, `dist`, `.venv`). Treat **2+ manifests** as a multi-project / monorepo candidate before picking an archetype. Never misclassify a container/workspace root as a single app/library or document internal root scripts as user-facing installs.
- **Manifests & configs:** `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `action.yml` / `action.yaml`, `.github/workflows/*.yml`, `wrangler.toml`, `vercel.json`, `netlify.toml`, `CNAME`, `Dockerfile`, `docker-compose.yml`
- **Existing docs & metadata:** `README.md`, `CONTRIBUTING.md`, `LICENSE`, `git remote -v`
- **Source clues:** entry points, actual CLI flags, real exports, existing screenshots/assets

Never guess what a project does or how it is hosted when you can check in 5 seconds.

## 2. Confirm Before Writing (2–3 Short Questions)

Before creating or substantially rewriting a README, briefly state what you inferred (composable repo type + target audience), then ask **at most 2–3 short questions** about anything that is genuinely ambiguous — for example:

1. **Audience & hosting:** Is this meant to be used at a live URL, self-hosted by others, or installed as a package/CLI/Action?
2. **Live link:** What is the canonical public URL (if it's a hosted site/app and not found in the repo)?
3. **Scope:** Should contributor/local setup stay out of the README (default for hosted sites), or go in `CONTRIBUTING.md`?

Skip any question the repo or the user's prompt already definitively answers. If the user already gave explicit instructions for a tiny edit, apply the edit directly without interrupting.

## 3. Non-Negotiable Rules

### Audience & Context-Aware Rules
- **ALWAYS** write for the reader discovering the repository, matching their actual goal (use the live app, install the package, run the CLI, wire up the GitHub Action, flash the board, or understand an internal tool).
- **ALWAYS compose archetypes when a repo wears multiple hats** — e.g., `Library + CLI`, `CLI + GitHub Action + Reusable Workflow`. Apply every relevant archetype's rules instead of forcing the repo into one box.
- **NEVER** put owner-facing deployment or hosting instructions (Cloudflare Pages dashboard steps, Vercel/Netlify connect steps, DNS records, owner CI secrets, GitHub repo creation, `gh release`) in the public README of a live website or web app.
- **DO apply rules contextually:** While owner-only CI/deploy secrets stay out of a hosted website's README, **user-facing** workflow permissions, inputs, outputs, and required secrets are *essential* for GitHub Actions, reusable workflows, and self-hostable apps.
- **NEVER** spontaneously create a `DEPLOY.md` unless the user explicitly asks for deployment documentation. If they do ask, put owner deployment steps in `DEPLOY.md` (or `docs/deployment.md`) and keep them out of `README.md`.
- **ALWAYS** put local contributor setup in `CONTRIBUTING.md` when the repo accepts contributions — not dumped at the top of a consumer-facing site's README.
- **ONLY** include a self-hosting section (or a 1-line link to it) when the repository is genuinely intended to be forked or self-hosted by its users.

### Evidence-Based Verification, Privacy & Reachable Assets
- **Distinguish verification levels:**
  - *Locally verified:* claims backed by source code, manifests, exports, scripts, and files on disk.
  - *Needs external/CI verification:* live URLs, published registry versions, CI pass status, runtime benchmarks, or third-party behavior. Never state an external claim as verified unless you checked it or the user confirmed it.
- **NEVER** fabricate features, benchmarks, stats, star counts, screenshots, URLs, badges, CLI flags, env vars, or commands.
- **NEVER** leave `TODO`, `TBD`, `your-domain.com`, `username/repo`, or broken placeholder links in a finished README.
- **NEVER** reference relative or local file paths (`./cover.png`, `assets/demo.gif`) in markdown rendered **outside** the repository (dev.to, Hashnode, npm/PyPI package pages, GitHub Release notes, external posts) — external platforms cannot read your PC. Always use a verified public HTTPS URL, or omit the field and tell the user to upload the file in that platform's UI.
- **NEVER** link to git-ignored or untracked files inside a committed `README.md`.
- **NEVER** leak local machine paths (`C:\Users\...`, `/Users/...`, `d:\...`), internal hostnames, private emails, API keys, tokens, real `.env` values, or agent/system prompts.

### Preservation, Readability & Modern Polish
- **Preservation before brevity:** A long README is **not** a bad README when technical examples, type-safety caveats, compatibility notes, security guidance, or permissions are genuinely useful to users. Keep valuable verified content instead of cutting it to hit an arbitrary line count.
- **Readability and project identity over forced aesthetics:** When creating a new README, aim for a sleek, modern, visually inviting layout — strong heading hierarchy, generous whitespace, crisp tables/bullets, a tight row of **real, verified badges**, and real screenshots/GIFs/videos when applicable. When editing an existing README, respect the project's established identity and tone rather than imposing a rigid visual template or emoji quota.
- **ALWAYS** open with the project name, a single plain sentence saying what it does and who it's for, and put the primary action (live link, install command, or minimal usage example) near the top.
- **ALWAYS** use emoji sparingly and purposefully — zero emoji walls or emojis jammed onto every heading.
- **NEVER** bloat a README with AI-slop filler ("seamlessly", "supercharge", "cutting-edge", "comprehensive", "leverage", "unlock the power of", "game-changing"), decorative ASCII art, or a Table of Contents on a short README.
- **NEVER** dump a line-by-line folder tree tour unless the repository is specifically a template, boilerplate, or complex monorepo where structure *is* the product.

## 4. Reference Guides (Load Only When Needed)

- For composable repo-type outlines (including GitHub Actions/reusable workflows & monorepos): read [references/archetypes.md](references/archetypes.md)
- For specific mistakes to avoid and how to fix them: read [references/anti-patterns.md](references/anti-patterns.md)
- For side-by-side bad vs. good rewrites: read [references/examples.md](references/examples.md)

## 5. Final Self-Audit (Before Responding)

Verify every item before finalizing a README:

1. **Audience & composition check:** Did you classify the repo accurately (including monorepo workspaces and combined archetypes like `Library + CLI`), and would a real visitor care about every section?
2. **Context-aware hosting check:** Are owner-only deploy/hosting/DNS steps excluded from hosted site READMEs, while user-facing permissions/secrets/inputs are kept for Actions/workflows/self-hosted apps?
3. **Unrequested-file check:** Did you avoid creating an unrequested `DEPLOY.md`?
4. **Action check:** Is the main action (live URL, install, or usage) immediately visible near the top?
5. **Links, scripts, flags & accuracy check:**
   - Does every relative Markdown link resolve to a real committed file on disk?
   - **Workspace-scoped scripts:** Resolve root `npm run <script>` against the root `package.json`; resolve `pnpm --filter <pkg>`, `yarn workspace <pkg>`, `npm -w <pkg>`, or a command inside `packages/<pkg>/README.md` against **that package's** `package.json` (not the root one). Resolve `make <target>` against the nearest `Makefile`.
   - **CLI flags (source of truth):** Verify documented flags against actual **argument parser definitions** (including shared options modules imported by subcommands, e.g. `commander`, `yargs`, `parseArgs`, `argparse`, `click`, `clap`, `cobra`) or `--help` output from the local binary when safe — never trust another doc/example file alone, since renamed flags rot in both places.
   - Are unverified external claims clearly avoided or flagged?
6. **Privacy & reachability check:** Are there zero local paths, secrets, real `.env` values, git-ignored links, or relative paths intended for external platforms?
7. **Preservation & identity check:** Did you preserve useful technical caveats, compatibility notes, and the project's existing voice rather than chopping blindly for brevity?
8. **Readability & slop check:** Is it clean, modern, and scannable with only verified badges, minimal tasteful emoji, and zero hype filler?
