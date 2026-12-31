# README Archetypes (Composable)

Real-world repositories often combine multiple archetypes. **Compose** the rows that apply instead of forcing a repo into a single box:
- `Library + CLI` → include install, minimal code API example, **and** CLI usage/flags.
- `CLI + GitHub Action + Reusable Workflow` → include CLI install/usage, Action inputs/outputs/permissions/secrets, **and** a caller workflow snippet.
- **Monorepos & polyglot multi-project repos:** Check `workspaces`, `pnpm-workspace.yaml`, `turbo.json`, `nx.json`, `lerna.json`, `*.sln` / `*.slnx`, `[tool.uv.workspace]`, `settings.gradle*`, `Cargo.toml` `[workspace]`, `go.work`, or `WORKSPACE` / `MODULE.bazel` first. If none match, count project manifests underneath the root (`package.json`, `pyproject.toml`, `*.csproj`, `go.mod`, `Cargo.toml`, `pom.xml`, `build.gradle*`, skipping `node_modules`, `bin`, `obj`, `target`, `dist`, `.venv`) — **2+ manifests** means treat it as a multi-project container. Document the user-facing apps/packages, not the root's internal orchestration scripts.

| Repo Type | Primary Reader | Belongs in README | Keep OUT of README |
| :--- | :--- | :--- | :--- |
| **Hosted Website / Web App** (Cloudflare Pages, Vercel, Netlify, GH Pages) | End-user visiting or discovering the site | Hero banner/screenshot (if real), name, 1-line pitch, live URL, real badges (license/release), key features, brief link to `CONTRIBUTING.md` / `LICENSE` | Deploy steps, DNS/dashboard guides, `.env` setup, `npm run build`, CI secrets, `git clone` as the primary call to action |
| **Open-Source Self-Hostable App** | User who wants to run their own instance | Name, pitch, real screenshot/GIF, live demo (if any), real badges (license/CI/release), features, minimal self-host command or link to self-host docs, config variables that *users* actually set, `LICENSE` | Owner's personal domain/account steps, internal hosting migration notes, unverified cloud buttons |
| **Library / Package / SDK** | Developer importing it into code | Name, pitch, real badges (version/CI/license), install command, smallest working code example, key API summary/type caveats or docs link, compatibility/runtime reqs, `LICENSE` | Tutorial essays, contributor release process, internal CI scripts |
| **CLI Tool** | Developer/user running it in a terminal | Name, pitch, real demo GIF/screenshot (if applicable), real badges (version/CI/license), install command, 2–4 real usage examples with verified flags, brief link to full `--help`/docs, `LICENSE` | Source file tours, build pipeline minutiae |
| **GitHub Action / Reusable Workflow** | Developer calling the action/workflow in CI | Name, pitch, minimal caller workflow YAML snippet, inputs/outputs table, **required permissions & secrets** (essential user-facing info!), version pinning note, `LICENSE` | Maintainer's internal release/marketplace publishing checklists |
| **Browser Extension / Desktop / Mobile App** | End-user installing the app | Name, pitch, store/release download link, real screenshots/demo video, real badges, what permissions it needs (if relevant), brief FAQ if needed, `LICENSE` | Developer signing certs, store submission guides, local toolchain setup |
| **Template / Starter / Boilerplate** | Developer starting a new project from it | Name, pitch, what's included, quick-start command to scaffold/clone, brief directory map (since structure *is* the product), `LICENSE` | Long essays explaining basic framework concepts |
| **Hardware / Embedded / Robotics** | Maker/engineer building or flashing it | Name, pitch, real photo/diagram, bill of materials (if applicable), wiring/pinout summary, flash/upload steps, safety note if high voltage/mechanical, `LICENSE` | Generic IDE installation tutorials |
| **Private / Internal / Personal Repo** | Collaborator or future-you | Purpose, status/owner, how to run/access it, key operational gotchas, where credentials/runbooks live (without secrets!) | Marketing hype, fake public badges, "Contributions welcome!" boilerplate |
| **AI Agent Skill / Rule / Prompt Repo** | User installing the skill into an agent | Name, 1-line pitch, install command(s), what it does/enforces in concise bullets, supported agents, `CONTRIBUTING.md` / `LICENSE` | Author's internal drafting notes, publishing instructions, giant folder-tree dumps, dogfood violations |

## Default Minimal Outlines

### Hosted Website / Web App
```markdown
# Project Name

One plain sentence describing what it does and who it's for.

**[Open live site →](https://example.com)**

## Features
- Concrete feature A
- Concrete feature B
- Concrete feature C

## License
Licensed under [LICENSE](LICENSE).
```

### Library / CLI Tool
```markdown
# package-name

One plain sentence describing what it does.

## Install
<verified install command>

## Usage
<minimal verified example>

## License
Licensed under [LICENSE](LICENSE).
```

### Self-Hostable Open-Source App
```markdown
# App Name

One plain sentence describing what it does.

## Quick Start
<minimal real command, e.g. Docker or verified setup>

## Configuration
| Variable | Purpose | Required |
| :--- | :--- | :--- |

## License
Licensed under [LICENSE](LICENSE).
```
