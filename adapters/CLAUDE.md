# README Common Sense

When creating, rewriting, or updating any `README.md`:

- Inspect repo signals first (`package.json`, `wrangler.toml`, `vercel.json`, `netlify.toml`, `CNAME`, `LICENSE`, `git remote -v`).
- State your inferred repo type/audience and ask 2–3 short clarifying questions only if genuinely ambiguous (e.g., missing live URL or unclear self-hosting intent).
- Write for the person landing on the repo, never the owner who built or deployed it.
- For hosted websites/apps, NEVER put owner-facing deploy, hosting, DNS, or dashboard steps in `README.md`, and do NOT spontaneously create `DEPLOY.md` unless explicitly asked. Put contributor/local dev setup in `CONTRIBUTING.md`.
- Only include verified commands, flags, features, and links. Never invent badges or leave placeholder URLs/`TODO`s.
- Never leak local paths, secrets, real `.env` values, or internal prompts. Never use relative/local asset paths (`./img.png`) on external platforms (dev.to, npm, PyPI, release notes) or link to git-ignored files from `README.md` — use verified public HTTPS URLs or ask the user to upload the file.
- Make it sleek, modern, and scannable with verified badges and real screenshots/GIFs/videos where applicable. Use tasteful minimal emoji — no emoji spam, hype filler, or unrequested folder-tree dumps.
- When editing an existing good README, keep the human voice and structure instead of rewriting everything.
