#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const skillSrc = path.join(repoRoot, "skills", "readme-common-sense");
const home = os.homedir();
const cwd = process.cwd();

const GLOBAL_TARGETS = {
  agents: path.join(home, ".agents", "skills", "readme-common-sense"),
  claude: path.join(home, ".claude", "skills", "readme-common-sense"),
  antigravity: path.join(home, ".gemini", "antigravity", "skills", "readme-common-sense"),
  codex: path.join(home, ".codex", "skills", "readme-common-sense"),
  opencode: path.join(home, ".config", "opencode", "skills", "readme-common-sense"),
  jcode: path.join(home, ".jcode", "skills", "readme-common-sense"),
  cursor: path.join(home, ".cursor", "skills", "readme-common-sense"),
};

const LOCAL_TARGETS = {
  agents: path.join(cwd, ".agents", "skills", "readme-common-sense"),
  claude: path.join(cwd, ".claude", "skills", "readme-common-sense"),
  antigravity: path.join(cwd, ".gemini", "antigravity", "skills", "readme-common-sense"),
  codex: path.join(cwd, ".codex", "skills", "readme-common-sense"),
  opencode: path.join(cwd, ".opencode", "skills", "readme-common-sense"),
  jcode: path.join(cwd, ".jcode", "skills", "readme-common-sense"),
  cursor: path.join(cwd, ".cursor", "skills", "readme-common-sense"),
};

function printHelp() {
  console.log(`Install the readme-common-sense skill into agent skill directories.

Usage:
  node scripts/install.mjs [options]

Options:
  --target <name>   Install to one target: ${Object.keys(GLOBAL_TARGETS).join(", ")}, or all (default: all)
  --local           Install into the current project directory instead of global home directories
  --dir <path>      Install directly into a custom skills parent directory
  --dry-run         Show what would be copied without writing files
  -h, --help        Show this help message

Tip:
  --target agents installs into ~/.agents/skills/ (or ./.agents/skills/), the shared universal
  compatibility path read by OpenCode, jcode, Codex, Antigravity, and other Agent Skills tools.
`);
}

function parseArgs(argv) {
  let target = "all";
  let customDir = null;
  let dryRun = false;
  let local = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      printHelp();
      process.exit(0);
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--local") {
      local = true;
    } else if (arg === "--target") {
      target = argv[++i];
      if (!target) {
        console.error("Error: --target requires a value.");
        process.exit(1);
      }
    } else if (arg === "--dir") {
      customDir = argv[++i];
      if (!customDir) {
        console.error("Error: --dir requires a path.");
        process.exit(1);
      }
    } else {
      console.error(`Error: Unknown option "${arg}". Use --help for usage.`);
      process.exit(1);
    }
  }

  return { target, customDir, dryRun, local };
}

function copyDir(src, dest, dryRun) {
  if (dryRun) {
    console.log(`[dry-run] Would copy ${src} -> ${dest}`);
    return;
  }
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
  console.log(`Installed: ${dest}`);
}

const { target, customDir, dryRun, local } = parseArgs(process.argv.slice(2));
const TARGETS = local ? LOCAL_TARGETS : GLOBAL_TARGETS;

if (!fs.existsSync(skillSrc)) {
  console.error(`Error: Skill source not found at ${skillSrc}`);
  process.exit(1);
}

if (customDir) {
  copyDir(skillSrc, path.join(path.resolve(customDir), "readme-common-sense"), dryRun);
  process.exit(0);
}

if (target === "all") {
  for (const dest of Object.values(TARGETS)) {
    copyDir(skillSrc, dest, dryRun);
  }
  process.exit(0);
}

if (!(target in TARGETS)) {
  console.error(`Error: Unknown target "${target}". Valid targets: ${Object.keys(TARGETS).join(", ")}, all`);
  process.exit(1);
}

copyDir(skillSrc, TARGETS[target], dryRun);
