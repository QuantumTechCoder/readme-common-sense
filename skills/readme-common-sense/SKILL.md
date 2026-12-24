---
name: readme-common-sense
description: Common-sense rules for writing and updating repository README files for the right audience. Use whenever creating, rewriting, reviewing, or updating a README.md (or any project overview doc), especially for hosted websites/web apps (Cloudflare Pages, Vercel, Netlify, GitHub Pages), open-source tools, libraries, CLIs, hardware projects, and private repos. Prevents owner-facing deployment instructions, fabricated claims, leaked secrets/paths, and AI-slop filler.
---

# README Common Sense

Write every README for the **person who lands on the repository** — never for the owner who built or deployed it.

Before drafting or rewriting a README, follow these steps in order.

## 1. Inspect Repo Signals First

Read only what you need to identify the repo type, audience, and real facts:

- **Manifests & configs:** `package.json`, `pyproject.toml`, `Cargo.toml`, `go.mod`, `wrangler.toml`, `vercel.json`, `netlify.toml`, `CNAME`, `Dockerfile`, `docker-compose.yml`
- **Existing docs & metadata:** `README.md`, `CONTRIBUTING.md`, `LICENSE`, `git remote -v`
- **Source clues:** entry points, actual CLI flags, real exports, existing screenshots/assets

Never guess what a project does or how it is hosted when you can check in 5 seconds.

## 2. Confirm Before Writing (2–3 Short Questions)

Before creating or substantially rewriting a README, briefly state what you inferred (repo type + target audience), then ask **at most 2–3 short questions** about anything that is genuinely ambiguous — for example:

1. **Audience & hosting:** Is this meant to be used at a live URL, self-hosted by others, or installed as a package/CLI?
2. **Live link:** What is the canonical public URL (if it's a hosted site/app and not found in the repo)?
3. **Scope:** Should contributor/local setup stay out of the README (default for hosted sites), or go in `CONTRIBUTING.md`?

Skip any question the repo or the user's prompt already definitively answers. If the user already gave explicit instructions for a tiny edit, apply the edit directly without interrupting.

## 3. Non-Negotiable Rules

### Audience & Hosting
- **ALWAYS** write for the reader discovering the repository, matching their actual goal (use the live app, install the package, run the CLI, flash the board, or understand an internal tool).
- **NEVER** put owner-facing deployment or hosting instructions (Cloudflare Pages dashboard steps, Vercel/Netlify connect steps, DNS records, CI secrets, GitHub repo creation, `gh release`) in the public README of a live website or web app.
- **NEVER** spontaneously create a `DEPLOY.md` unless the user explicitly asks for deployment documentation. If they do ask, put owner deployment steps in `DEPLOY.md` (or `docs/deployment.md`) and keep them out of `README.md`.
- **ALWAYS** put local contributor setup in `CONTRIBUTING.md` when the repo accepts contributions — not dumped at the top of a consumer-facing site's README.
- **ONLY** include a self-hosting section (or a 1-line link to it) when the repository is genuinely intended to be forked or self-hosted by its users.

### Accuracy, Privacy & Reachable Assets
- **NEVER** fabricate features, benchmarks, stats, star counts, screenshots, URLs, badges, CLI flags, env vars, or commands. Only state what you verified in the repo or the user explicitly provided.
- **NEVER** leave `TODO`, `TBD`, `your-domain.com`, `username/repo`, or broken placeholder links in a finished README.
- **NEVER** reference relative or local file paths (`./cover.png`, `assets/demo.gif`) in markdown rendered **outside** the repository (dev.to, Hashnode, npm/PyPI package pages, GitHub Release notes, external posts) — external platforms cannot read your PC. Always use a verified public HTTPS URL, or omit the field and tell the user to upload the file in that platform's UI.
- **NEVER** link to git-ignored or untracked files inside a committed `README.md`.
- **NEVER** leak local machine paths (`C:\Users\...`, `/Users/...`, `d:\...`), internal hostnames, private emails, API keys, tokens, real `.env` values, or agent/system prompts.

### Clarity, Aesthetics & Anti-Slop
- **ALWAYS** make the README sleek, modern, visually inviting, and scannable — strong heading hierarchy, generous whitespace, crisp tables or short bullet lists, and clear call-to-action buttons/links.
- **ALWAYS** open with the project name, a single plain sentence saying what it does and who it's for, and (when relevant) a tight row of **real, verified badges** (license, real CI status, latest release, package version) — never fake or hardcoded vanity badges.
- **ALWAYS** showcase real visuals when applicable: hero banner, screenshots, demo `.gif`s, or short video embeds (for UIs, web apps, CLIs with visual output, games, hardware, or extensions). If none exist yet, do not invent dead image links — mention to the user that a real screenshot/GIF would elevate it.
- **ALWAYS** put the primary action (live link, install command, or minimal usage example) inside the first screenful.
- **ALWAYS** use emoji sparingly and purposefully (e.g., an occasional anchor icon where it improves scannability) — zero emoji walls or emojis jammed onto every heading.
- **NEVER** bloat a README with AI-slop filler ("seamlessly", "supercharge", "cutting-edge", "comprehensive", "leverage", "unlock the power of", "game-changing"), decorative ASCII art, or a Table of Contents on a short README.
- **NEVER** dump a line-by-line folder tree tour unless the repository is specifically a template, boilerplate, or complex monorepo where structure *is* the product.
- **ALWAYS** match length to project complexity. A simple site needs 25–60 crisp lines, not a 300-line textbook.
- **ALWAYS** preserve accurate human-written sections, screenshots, and voice when updating an existing README instead of rewriting everything from scratch.

## 4. Reference Guides (Load Only When Needed)

- For repo-type outlines (hosted site, self-hostable app, library, CLI, extension, template, hardware, private repo, agent skill): read [references/archetypes.md](references/archetypes.md)
- For specific mistakes to avoid and how to fix them: read [references/anti-patterns.md](references/anti-patterns.md)
- For side-by-side bad vs. good rewrites: read [references/examples.md](references/examples.md)

## 5. Final Self-Audit (Before Responding)

Verify every item before finalizing a README:

1. **Audience check:** Would a real visitor landing on this repo care about every section in this README?
2. **Hosting-leak check:** Are there zero owner-facing deploy/hosting/DNS/dashboard steps?
3. **Unrequested-file check:** Did you avoid creating an unrequested `DEPLOY.md`?
4. **Action check:** Is the main action (live URL, install, or usage) immediately visible near the top?
5. **Accuracy check:** Is every command, flag, link, feature, and file reference verified?
6. **Privacy check:** Are there zero local paths, secrets, real `.env` values, or internal notes?
7. **Aesthetics & slop check:** Is it sleek, modern, and scannable with only verified badges, real visuals where applicable, minimal tasteful emoji, and zero hype/bloat?
8. **Link check:** Do all relative links point to files that actually exist in the repo?
