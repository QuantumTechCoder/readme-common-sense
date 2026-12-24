# readme-common-sense

An Agent Skill that teaches AI coding agents to write READMEs for the right audience — not the person who deployed the repo.

AI agents routinely dump owner-facing hosting steps (Cloudflare Pages, Vercel, DNS, `.env` secrets) into public website READMEs, invent badges, leak local paths, and pad simple repos with filler. This skill stops that across Claude Code, Antigravity, Codex, OpenCode, and Cursor.

## Install

Using `npx skills`:

```sh
npx skills add QuantumTechCoder/readme-common-sense
```

Or clone and install locally with the included helper (zero dependencies, requires Node.js):

```sh
git clone https://github.com/QuantumTechCoder/readme-common-sense.git
cd readme-common-sense
node scripts/install.mjs
```

Pass `--target claude`, `--target antigravity`, `--target codex`, `--target opencode`, or `--dir <path>` to install to a single location.

### Rule File Adapters

If your agent uses instruction files instead of Agent Skills, copy the matching snippet from [`adapters/`](adapters/):

- [`adapters/AGENTS.md`](adapters/AGENTS.md) — Codex, OpenCode, and `AGENTS.md`-compatible tools
- [`adapters/CLAUDE.md`](adapters/CLAUDE.md) — Claude Code
- [`adapters/cursor-readme-common-sense.mdc`](adapters/cursor-readme-common-sense.mdc) — Cursor

## What It Enforces

- **Inspects repo signals first** before drafting or rewriting anything.
- **Confirms genuine ambiguities** with 2–3 short questions (missing live URL, self-hosting intent, public vs. private) instead of guessing.
- **Keeps owner-facing deploy steps out of public READMEs** — and avoids spawning unrequested `DEPLOY.md` files.
- **Matches structure to repo type** (hosted sites, self-hostable apps, libraries, CLIs, extensions, templates, hardware, private repos, agent skills).
- **Verifies facts and protects privacy** — no fabricated flags, fake badges, `TODO` placeholders, local paths, or leaked secrets.
- **Cuts AI slop** — plain language, proportional length, primary action near the top, and minimal edits to good existing READMEs.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Licensed under the [GNU General Public License v3.0](LICENSE).
