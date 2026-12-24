# README Common Sense Rules

When creating, rewriting, or updating any `README.md`:

1. **Inspect repo signals first** (`package.json`, `wrangler.toml`, `vercel.json`, `netlify.toml`, `CNAME`, `LICENSE`, `git remote -v`) before drafting.
2. **Confirm ambiguities briefly** (at most 2–3 short questions) — e.g. live hosted URL, self-hosting intent, public vs. private audience. Skip questions already answered by the repo.
3. **Write for the reader, never the owner.** For hosted websites/web apps (Cloudflare Pages, Vercel, Netlify, GitHub Pages), lead with the live URL and what it does. NEVER put owner-facing deploy/hosting/DNS/CI steps in `README.md`.
4. **Do not create an unrequested `DEPLOY.md`.** Only create deployment docs if the user explicitly asks; put local contributor setup in `CONTRIBUTING.md`.
5. **Verify everything.** Never invent features, stats, badges, flags, env vars, commands, or URLs. Never leave `TODO` or placeholder links.
6. **Protect privacy and asset reachability.** Never leak local machine paths, secrets, real `.env` values, or internal notes. Never use relative/local paths (`./img.png`) on external platforms (dev.to, npm, PyPI, release notes) or link to git-ignored files from `README.md` — use verified public HTTPS URLs or tell the user to upload the file directly.
7. **Make it sleek, modern, and slop-free.** Use strong visual hierarchy, real verified badges (license/CI/release) and real screenshots/GIFs/videos when applicable, tasteful minimal emoji — zero emoji walls, no hype buzzwords ("seamlessly", "supercharge", "cutting-edge", "comprehensive"), no useless folder-tree tours, and no Table of Contents on short READMEs.
8. **Preserve good existing content** when making targeted updates.
