# README Anti-Patterns

Every item below is a common failure mode when AI agents generate READMEs. Check your draft against this list.

## 1. Hosting / Deploy Leak on a Live Website
- **Symptom:** The README of a deployed Cloudflare Pages, Vercel, or Netlify site has "How to Deploy", "Connect your GitHub repo to Cloudflare Pages", "Set build command to `npm run build`", or "Configure DNS".
- **Why it's wrong:** Public visitors are not trying to re-host your website — they want to know what it is and open it.
- **Fix:** Lead with the live URL and what the app does. Keep owner deployment steps completely out of `README.md`.

## 2. Unrequested `DEPLOY.md` Sprawl
- **Symptom:** After removing deploy steps from `README.md`, the agent automatically creates a brand-new `DEPLOY.md` nobody asked for.
- **Why it's wrong:** Extra unrequested documentation becomes stale noise in the repo.
- **Fix:** Simply omit deployment docs unless the user explicitly asks for `DEPLOY.md` (or `docs/deployment.md`).

## 3. "Clone and Run `npm run dev`" as the Primary CTA for a Consumer Site
- **Symptom:** A portfolio, landing page, or web tool tells regular visitors to clone the repo and start a dev server just to use it.
- **Why it's wrong:** Treats end-users like contributors.
- **Fix:** Put the live link first. If contributors are welcome, add a single line linking to `CONTRIBUTING.md`.

## 4. Hallucinated Commands, Flags, URLs, or Badges
- **Symptom:** Invented shields.io badges, made-up CLI flags, nonexistent `npm run` scripts, or fake benchmark numbers.
- **Why it's wrong:** Breaks immediately and erodes trust.
- **Fix:** Verify every script, flag, file path, and URL directly from the repository before writing it.

## 5. Placeholder Text & Dead Links
- **Symptom:** `https://your-site.pages.dev`, `yourusername/your-repo`, `TODO: add screenshot`, or links to missing docs.
- **Why it's wrong:** Looks unfinished and careless.
- **Fix:** Ask the user for the real URL if missing, or omit the section until it exists.

## 6. Leaked Local Paths, Secrets, or Internal Notes
- **Symptom:** Absolute paths (`C:\Users\name\...`, `/Users/name/...`), internal IPs, real API tokens, `.env` values, or leftover agent instructions.
- **Why it's wrong:** Security/privacy leak and useless to anyone else.
- **Fix:** Strip all machine-specific paths and secrets. Use clearly fake placeholders only when documenting a genuinely required config key.

## 7. File-by-File Repo Tour Bloat
- **Symptom:** A 50-line ASCII directory tree explaining that `index.html` is the HTML file and `package.json` contains dependencies.
- **Why it's wrong:** Zero signal; adds clutter that rots on the next commit.
- **Fix:** Omit the directory tree unless the project is a starter/template or complex monorepo where layout matters.

## 8. AI-Slop Tone, Emoji Spam & Flat Text Walls
- **Symptom:** Phrases like *"Seamlessly supercharge your workflow with our cutting-edge, comprehensive, blazingly fast solution"*, emoji jammed onto every heading, fake vanity badges, a Table of Contents on a 60-line README, OR a dry wall of plain text with zero visual hierarchy or screenshots when a real preview belongs.
- **Why it's wrong:** Both extremes (chaotic emoji spam and lifeless walls of text) make readers bounce.
- **Fix:** Aim for sleek, modern polish: crisp heading hierarchy, real verified badges only, real screenshots/GIFs/videos when applicable, tasteful minimal emoji, and plain concrete prose.

## 9. Bulldozing a Good Existing README
- **Symptom:** User asks to add one section or fix a typo, and the agent rewrites the whole README in generic AI prose, deleting custom screenshots or voice.
- **Why it's wrong:** Destroys intentional human curation.
- **Fix:** Make minimal, targeted edits when the existing README is already solid.

## 10. Dogfood Failure (Meta Repos)
- **Symptom:** A repository for a tool/skill/linter breaks its own rules in its own `README.md`.
- **Why it's wrong:** Instantly undermines credibility.
- **Fix:** Always audit the repo's own `README.md` against the rules it ships.

## 11. Unreachable Local / Relative Asset Paths (External Platforms & Git-Ignored Files)
- **Symptom:** Putting `cover_image: ./cover.png` or `![demo](./demo.gif)` into content rendered outside the repo (dev.to, Hashnode, npm/PyPI descriptions, release notes), or referencing a git-ignored/untracked file from `README.md`.
- **Why it's wrong:** External platforms cannot access files on your local PC, and git-ignored files won't exist on GitHub — the image or link breaks immediately.
- **Fix:** Only use relative paths for **committed files inside the same repo** rendered on that repo host. Everywhere else, use a verified public HTTPS URL (e.g. a real hosted asset) or omit the path and tell the user to upload the image directly.

## 12. Misclassifying a Monorepo / Polyglot Container Root
- **Symptom:** Reading only the root `package.json` (`"private": true`, no exports), or missing a polyglot container repo (e.g. a .NET backend with several `*.csproj` files plus a Next.js frontend and no JS workspace marker) and documenting it as a single project.
- **Why it's wrong:** Users end up seeing internal orchestration commands or missing the real architecture of the sub-projects.
- **Fix:** Check ecosystem workspace markers (`workspaces`, `pnpm-workspace.yaml`, `turbo.json`, `nx.json`, `lerna.json`, `*.sln` / `*.slnx`, `[tool.uv.workspace]`, `settings.gradle*`, `Cargo.toml` `[workspace]`, `go.work`, `WORKSPACE` / `MODULE.bazel`), **and fall back to counting project manifests** under the root (skipping build/vendor dirs). Treat 2+ manifests as a multi-project candidate.

## 13. Quiet README Rot on Incremental Edits (Stale Links, Scripts & Flags)
- **Symptom:** Updating an existing README while leaving behind renamed `npm run <script>` commands, workspace scripts checked against the wrong `package.json`, stale CLI flags copied from another doc/example, or relative links like `[CONTRIBUTING.md](CONTRIBUTING.md)` that don't exist on disk.
- **Why it's wrong:** Looks accurate at a glance, breaks the first time a reader clicks or copies it.
- **Fix:**
  - Verify every relative Markdown link resolves to a real committed file.
  - Resolve `pnpm --filter <pkg>` / `yarn workspace <pkg>` / `npm -w <pkg>` scripts against **that package's** `package.json`, not the root manifest.
  - Verify CLI flags against the actual **argument parser definitions** (including shared options modules) or `--help` output — never just another doc/example file.
