#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

function printHelp() {
  console.log(`Mechanical preflight checker for README.md files (zero dependencies).

Usage:
  node scripts/check-readme.mjs [file] [options]

Options:
  --max-bytes <n>        Fail if file exceeds <n> bytes
  --compare <old-file>   Fail if file shrank by more than --max-shrink-pct compared to <old-file>
  --max-shrink-pct <n>   Allowed shrink percentage when using --compare (default: 40)
  --allow-todo           Skip TODO/FIXME/TBD placeholder check
  -h, --help             Show this help message
`);
}

function parseArgs(argv) {
  let file = "README.md";
  let maxBytes = null;
  let compareFile = null;
  let maxShrinkPct = 40;
  let allowTodo = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      printHelp();
      process.exit(0);
    } else if (arg === "--max-bytes") {
      maxBytes = Number(argv[++i]);
      if (!Number.isFinite(maxBytes) || maxBytes <= 0) {
        console.error("Error: --max-bytes requires a positive number.");
        process.exit(1);
      }
    } else if (arg === "--compare") {
      compareFile = argv[++i];
      if (!compareFile) {
        console.error("Error: --compare requires a file path.");
        process.exit(1);
      }
    } else if (arg === "--max-shrink-pct") {
      maxShrinkPct = Number(argv[++i]);
      if (!Number.isFinite(maxShrinkPct) || maxShrinkPct < 0 || maxShrinkPct > 100) {
        console.error("Error: --max-shrink-pct must be between 0 and 100.");
        process.exit(1);
      }
    } else if (arg === "--allow-todo") {
      allowTodo = true;
    } else if (!arg.startsWith("-")) {
      file = arg;
    } else {
      console.error(`Error: Unknown option "${arg}". Use --help for usage.`);
      process.exit(1);
    }
  }

  return { file, maxBytes, compareFile, maxShrinkPct, allowTodo };
}

const opts = parseArgs(process.argv.slice(2));
const resolvedFile = path.resolve(opts.file);

if (!fs.existsSync(resolvedFile)) {
  console.error(`Error: File not found: ${resolvedFile}`);
  process.exit(1);
}

const raw = fs.readFileSync(resolvedFile, "utf8");
const bytes = Buffer.byteLength(raw, "utf8");
const issues = [];

// Strip fenced code blocks before link/placeholder checks
const fenceRe = /```[\s\S]*?```/g;
const noFences = raw.replace(fenceRe, (m) => m.replace(/[^\n]/g, ""));
const lines = noFences.split(/\r?\n/);

// 1. Check relative Markdown links [text](target) and HTML src/href
const mdLinkRe = /\[[^\]]*\]\(([^)#\s]+)(?:#[^)]*)?\)/g;
const htmlAttrRe = /\b(?:src|href)=["']([^"'#]+)(?:#[^"']*)?["']/g;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const lineNo = i + 1;

  for (const re of [mdLinkRe, htmlAttrRe]) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(line)) !== null) {
      const target = m[1].trim();
      if (/^(https?:|mailto:|tel:|data:)/i.test(target)) continue;
      if (/^([a-zA-Z]:\\|\/Users\/|\/home\/)/.test(target)) {
        issues.push(`Line ${lineNo}: Unreachable local machine path "${target}"`);
        continue;
      }
      const targetPath = path.resolve(path.dirname(resolvedFile), target);
      if (!fs.existsSync(targetPath)) {
        issues.push(`Line ${lineNo}: Broken relative link "${target}"`);
      }
    }
  }

  // 2. Check leaked local paths in prose
  if (/(?:[a-zA-Z]:\\Users\\|\/Users\/[A-Za-z0-9._-]+\/|\/home\/[A-Za-z0-9._-]+\/)/.test(line)) {
    issues.push(`Line ${lineNo}: Possible leaked local machine path`);
  }

  // 3. Check leftover TODO/FIXME/TBD markers (ignoring inline backtick references)
  if (!opts.allowTodo) {
    const noInlineCode = line.replace(/`[^`]*`/g, "");
    if (/\b(?:TODO|FIXME|TBD)\b/.test(noInlineCode)) {
      issues.push(`Line ${lineNo}: Leftover TODO/FIXME/TBD marker`);
    }
  }
}

// 4. Max byte cap
if (opts.maxBytes !== null && bytes > opts.maxBytes) {
  issues.push(`File size (${bytes} bytes) exceeds --max-bytes (${opts.maxBytes} bytes)`);
}

// 5. Rewrite shrink guard
if (opts.compareFile) {
  const oldPath = path.resolve(opts.compareFile);
  if (!fs.existsSync(oldPath)) {
    console.error(`Error: Compare file not found: ${oldPath}`);
    process.exit(1);
  }
  const oldBytes = Buffer.byteLength(fs.readFileSync(oldPath, "utf8"), "utf8");
  if (oldBytes > 0 && bytes < oldBytes) {
    const shrinkPct = ((oldBytes - bytes) / oldBytes) * 100;
    if (shrinkPct > opts.maxShrinkPct) {
      issues.push(
        `File shrank by ${shrinkPct.toFixed(1)}% (${oldBytes} -> ${bytes} bytes), exceeding --max-shrink-pct (${opts.maxShrinkPct}%)`,
      );
    }
  }
}

if (issues.length > 0) {
  console.error(`FAIL: ${opts.file} (${issues.length} issue${issues.length === 1 ? "" : "s"})`);
  for (const issue of issues) {
    console.error(`  - ${issue}`);
  }
  process.exit(1);
}

console.log(`OK: ${opts.file} passed mechanical checks (${bytes} bytes).`);
