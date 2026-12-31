<p align="center">
  <img src="assets/banner.svg" alt="readme-common-sense — READMEs written for the reader, not the owner." width="100%" />
</p>

<p align="center">
  <a href="https://github.com/QuantumTechCoder/readme-common-sense/actions/workflows/validate.yml"><img src="https://github.com/QuantumTechCoder/readme-common-sense/actions/workflows/validate.yml/badge.svg" alt="Validate" /></a>
  <a href="https://github.com/QuantumTechCoder/readme-common-sense/releases/latest"><img src="https://img.shields.io/github/v/release/QuantumTechCoder/readme-common-sense?style=flat&color=22d3ee" alt="Latest Release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License: MIT" /></a>
</p>

<p align="center">
  An Agent Skill that stops AI coding agents from writing clueless, owner-facing, or slop-filled READMEs.
</p>

---

AI agents routinely dump Cloudflare Pages/Vercel deploy steps into public website READMEs, invent badges and flags, leak local paths, and pad simple repos with filler. **`readme-common-sense`** gives Claude Code, Claude.ai, Antigravity, Codex, OpenCode, jcode, and Cursor the judgment to write sleek, modern, audience-first READMEs instead.

## ⚡ Install

Using `npx skills`:

```sh
npx skills add QuantumTechCoder/readme-common-sense
```

### Universal Installer (Recommended for OpenCode, jcode & All Agents)

If `npx skills` doesn't support your CLI version (for example `opencode/cli@2.4.5` or `jcode`), use the zero-dependency Node.js installer directly:

```sh
git clone https://github.com/QuantumTechCoder/readme-common-sense.git
cd readme-common-sense
node scripts/install.mjs
```

Supported `--target` values:

| Target | Global Path | Project Path (`--local`) |
| :--- | :--- | :--- |
| `agents` *(universal)* | `~/.agents/skills/readme-common-sense` | `./.agents/skills/readme-common-sense` |
| `opencode` | `~/.config/opencode/skills/readme-common-sense` | `./.opencode/skills/readme-common-sense` |
| `jcode` | `~/.jcode/skills/readme-common-sense` | `./.jcode/skills/readme-common-sense` |
| `claude` | `~/.claude/skills/readme-common-sense` | `./.claude/skills/readme-common-sense` |
| `antigravity` | `~/.gemini/antigravity/skills/readme-common-sense` | `./.gemini/antigravity/skills/readme-common-sense` |
| `codex` | `~/.codex/skills/readme-common-sense` | `./.codex/skills/readme-common-sense` |
| `cursor` | `~/.cursor/skills/readme-common-sense` | `./.cursor/skills/readme-common-sense` |

Use `--dir <path>` for any other custom agent skills directory, or `--dry-run` to preview first.

> **Tip:** OpenCode and jcode both discover skills from the universal `~/.agents/skills/` path too (`node scripts/install.mjs --target agents`), and let you invoke the skill with `/readme-common-sense`.

### Claude.ai (Web)

Upload directly at [claude.ai/plugins/new/upload](https://claude.ai/plugins/new/upload):

- Download **`readme-common-sense.plugin`**, **`readme-common-sense.zip`**, or **`readme-common-sense.skill`** from the [latest release](https://github.com/QuantumTechCoder/readme-common-sense/releases/latest) and drag it in.
- Or build all three locally with `node scripts/package.mjs`.

<details>
<summary><strong>Preview in Claude.ai Web</strong></summary>

<p align="center">
  <img src="assets/claude-plugin-added.png" alt="readme-common-sense installed as a plugin in Claude.ai web" width="100%" />
</p>
<p align="center">
  <img src="assets/claude-slash-command.png" alt="Invoking /readme-common-sense in Claude.ai web chat" width="49%" />
  <img src="assets/claude-verified.png" alt="Claude.ai confirming SKILL.md and all three reference files loaded cleanly" width="49%" />
</p>

</details>

### Rule File Adapters

For tools that read instruction files instead of Agent Skills, copy the matching snippet from [`adapters/`](adapters/):

| Agent / Tool | Adapter File |
| :--- | :--- |
| Codex, OpenCode, etc. | [`adapters/AGENTS.md`](adapters/AGENTS.md) |
| Claude Code | [`adapters/CLAUDE.md`](adapters/CLAUDE.md) |
| Cursor | [`adapters/cursor-readme-common-sense.mdc`](adapters/cursor-readme-common-sense.mdc) |

## What It Enforces

- **Inspects repo signals first** before drafting or rewriting anything.
- **Confirms genuine ambiguities** with 2–3 short questions (missing live URL, self-hosting intent, public vs. private) instead of guessing.
- **Keeps owner-facing deploy steps out of public READMEs** — and avoids spawning unrequested `DEPLOY.md` files.
- **Matches layout to repo type** (hosted websites, self-hostable apps, libraries, CLIs, extensions, templates, hardware, private repos, agent skills).
- **Keeps READMEs sleek and modern** — verified badges only, real screenshots/GIFs/videos when applicable, crisp hierarchy, and minimal tasteful emoji.
- **Verifies facts and protects privacy** — zero fabricated flags, fake badges, leaked local paths, or secrets.
- **Cuts AI slop** and preserves accurate human-written sections on edits.

## Optional Preflight Check

Run the zero-dependency mechanical checker on any `README.md` to catch broken relative links, leaked local paths, leftover `TODO`/`FIXME`/`TBD` markers, or accidental massive rewrites:

```sh
node scripts/check-readme.mjs README.md
node scripts/check-readme.mjs README.md --compare old-README.md --max-shrink-pct 40
```

## Contributing & License

Contributions (especially real-world AI README fails) are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

Licensed under the [MIT License](LICENSE).
