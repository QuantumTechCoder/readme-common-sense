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

/**
 * Mask fenced code blocks respecting CommonMark fence character (` or ~)
 * and minimum closing fence length (>= opening fence length), while
 * preserving line count so reported line numbers stay accurate.
 */
function maskFencedBlocks(raw) {
  const srcLines = raw.split(/\r?\n/);
  const outLines = [];
  let fenceChar = null;
  let fenceLen = 0;

  for (const line of srcLines) {
    if (fenceChar === null) {
      const openMatch = line.match(/^\s{0,3}(`{3,}|~{3,})/);
      if (openMatch) {
        fenceChar = openMatch[1][0];
        fenceLen = openMatch[1].length;
        outLines.push("");
      } else {
        outLines.push(line);
      }
    } else {
      const closeRe = new RegExp(`^\\s{0,3}${fenceChar}{${fenceLen},}\\s*$`);
      if (closeRe.test(line)) {
        fenceChar = null;
        fenceLen = 0;
      }
      outLines.push("");
    }
  }

  return outLines;
}

/**
 * Extract the path target from an inline Markdown link destination or
 * reference definition (supports spaces, <angle brackets>, and optional titles).
 */
function cleanDestination(rawDest) {
  let dest = rawDest.trim();
  if (!dest) return "";

  if (dest.startsWith("<")) {
    const closeIdx = dest.indexOf(">");
    if (closeIdx !== -1) {
      dest = dest.slice(1, closeIdx);
    }
  } else {
    // Strip optional trailing title like: ./path with spaces.md "Title"
    dest = dest.replace(/\s+(?:"[^"]*"|'[^']*'|\([^)]*\))\s*$/, "");
  }

  // Strip fragment (#section) and query (?foo=bar)
  dest = dest.split("#")[0].split("?")[0].trim();
  return dest;
}

function validateTarget(target, lineNo, baseDir, issues, label = "Broken relative link") {
  if (!target) return;
  if (/^(https?:|mailto:|tel:|data:)/i.test(target)) return;
  if (/^([a-zA-Z]:\\|\/Users\/|\/home\/)/.test(target)) {
    issues.push(`Line ${lineNo}: Unreachable local machine path "${target}"`);
    return;
  }

  const decoded = (() => {
    try {
      return decodeURIComponent(target);
    } catch {
      return target;
    }
  })();

  const targetPath = path.resolve(baseDir, decoded);
  if (!fs.existsSync(targetPath)) {
    issues.push(`Line ${lineNo}: ${label} "${target}"`);
  }
}

const opts = parseArgs(process.argv.slice(2));
const resolvedFile = path.resolve(opts.file);

if (!fs.existsSync(resolvedFile)) {
  console.error(`Error: File not found: ${resolvedFile}`);
  process.exit(1);
}

const raw = fs.readFileSync(resolvedFile, "utf8");
const bytes = Buffer.byteLength(raw, "utf8");
const baseDir = path.dirname(resolvedFile);
const issues = [];

const lines = maskFencedBlocks(raw);

// Inline links [text](dest) — allows spaces, angle brackets, and optional titles
const mdLinkRe = /\[[^\]]*\]\(([^)]+)\)/g;
// HTML src/href attributes
const htmlAttrRe = /\b(?:src|href)=["']([^"']+)["']/g;
// Reference link definitions: [ref]: ./path with spaces.md "Optional title"
const refDefRe = /^\s{0,3}\[([^\]]+)\]:\s*(.+)$/;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const lineNo = i + 1;

  // 1. Check reference link definitions [ref]: path
  const refMatch = line.match(refDefRe);
  if (refMatch) {
    const dest = cleanDestination(refMatch[2]);
    validateTarget(dest, lineNo, baseDir, issues, `Broken reference link [${refMatch[1]}]`);
    continue;
  }

  // Strip inline backtick code spans before scanning inline links/paths/TODOs
  const noInlineCode = line.replace(/`[^`]*`/g, "");

  // 2. Check inline Markdown links and HTML src/href
  mdLinkRe.lastIndex = 0;
  let m;
  while ((m = mdLinkRe.exec(noInlineCode)) !== null) {
    const dest = cleanDestination(m[1]);
    validateTarget(dest, lineNo, baseDir, issues);
  }

  htmlAttrRe.lastIndex = 0;
  while ((m = htmlAttrRe.exec(noInlineCode)) !== null) {
    const dest = cleanDestination(m[1]);
    validateTarget(dest, lineNo, baseDir, issues);
  }

  // 3. Check leaked local paths in prose
  if (/(?:[a-zA-Z]:\\Users\\|\/Users\/[A-Za-z0-9._-]+\/|\/home\/[A-Za-z0-9._-]+\/)/.test(noInlineCode)) {
    issues.push(`Line ${lineNo}: Possible leaked local machine path`);
  }

  // 4. Check leftover TODO/FIXME/TBD markers
  if (!opts.allowTodo && /\b(?:TODO|FIXME|TBD)\b/.test(noInlineCode)) {
    issues.push(`Line ${lineNo}: Leftover TODO/FIXME/TBD marker`);
  }
}

// 5. Max byte cap
if (opts.maxBytes !== null && bytes > opts.maxBytes) {
  issues.push(`File size (${bytes} bytes) exceeds --max-bytes (${opts.maxBytes} bytes)`);
}

// 6. Rewrite shrink guard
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
