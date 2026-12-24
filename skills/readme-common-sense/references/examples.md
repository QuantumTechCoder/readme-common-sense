# Before & After Examples

## 1. Public Hosted Web App (Cloudflare Pages)

### Before (Bad)
```markdown
# 🚀 HabitPulse — Supercharge Your Daily Habits!

Welcome to HabitPulse, a cutting-edge, seamlessly crafted habit tracker!

## Table of Contents
- [Getting Started](#getting-started)
- [Deploying to Cloudflare Pages](#deploying-to-cloudflare-pages)
- [Project Structure](#project-structure)

## Getting Started
1. Clone this repository:
   `git clone https://github.com/user/habitpulse.git`
2. Run `npm install`
3. Copy `.env.example` to `.env`
4. Run `npm run dev`

## Deploying to Cloudflare Pages
1. Log in to the Cloudflare Dashboard.
2. Connect your GitHub repo.
3. Set build command to `npm run build` and output directory to `dist`.
4. Add your `API_KEY` environment variable.
```

**Problems:** Treats visitors like the site owner, hides/omits the live URL, adds AI-slop hype and a useless Table of Contents, and dumps Cloudflare Pages dashboard steps into a public README.

### After (Good)
```markdown
# HabitPulse

Minimal daily habit tracker with streak history and local-first storage.

**[Use HabitPulse →](https://habitpulse.pages.dev)**

## Features
- Track daily habits with one click
- View weekly and monthly streak history
- Works offline with browser storage — no account required

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md) for local development notes.

## License
[GPL-3.0](LICENSE)
```

---

## 2. Open-Source CLI Tool

### Before (Bad)
```markdown
# LogTrim

An awesome, blazing-fast, comprehensive CLI tool built with Node.js to help
developers unlock the power of clean log files!

## Project Structure
├── src/
│   ├── index.js      # Entry point
│   └── parser.js     # Parses logs
├── package.json
└── README.md
```

**Problems:** Pure hype, zero install command, zero usage examples, useless file tree.

### After (Good)
```markdown
# logtrim

Filter and truncate large `.log` files by time range or severity from the terminal.

## Install
npm install -g logtrim

## Usage
logtrim app.log --level error --since 2h
logtrim app.log --max-lines 500 -o recent.log

## License
[GPL-3.0](LICENSE)
```

---

## 3. Private Internal Utility Repo

### Before (Bad)
```markdown
# InvoiceSync

✨ Welcome! Contributions are welcome — fork this repo and open a PR! ✨
![Build](https://img.shields.io/badge/build-passing-brightgreen)
```

**Problems:** Fake badge and generic open-source boilerplate on a private internal repo.

### After (Good)
```markdown
# InvoiceSync

Internal script that exports nightly Stripe invoices to the finance sheet.

## Status
Maintained by the ops team. Runs daily via the scheduled worker.

## Configuration
Requires `STRIPE_KEY` and `SHEET_ID` in the runtime environment (stored in the team vault — never commit them).
```
