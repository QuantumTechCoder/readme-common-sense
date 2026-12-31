#!/usr/bin/env node
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const checker = path.join(__dirname, "check-readme.mjs");

function runChecker(args) {
  try {
    const stdout = execFileSync(process.execPath, [checker, ...args], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    return { code: 0, stdout, stderr: "" };
  } catch (err) {
    return {
      code: err.status ?? 1,
      stdout: err.stdout ?? "",
      stderr: err.stderr ?? "",
    };
  }
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "check-readme-test-"));

try {
  // 1. False-negative fix: broken link with spaces in target
  const spaceFile = path.join(tmpDir, "spaces.md");
  fs.writeFileSync(spaceFile, "[notes](./my notes.md)\n");
  const r1 = runChecker([spaceFile]);
  assert.equal(r1.code, 1, "Expected broken link with spaces to fail");
  assert.match(r1.stderr, /my notes\.md/);

  // 2. Valid link with spaces in target + angle brackets + optional title
  const existingSpace = path.join(tmpDir, "real notes.md");
  fs.writeFileSync(existingSpace, "ok\n");
  const validSpaceFile = path.join(tmpDir, "valid-spaces.md");
  fs.writeFileSync(
    validSpaceFile,
    '[a](./real notes.md)\n[b](<./real notes.md>)\n[c](./real%20notes.md "My notes")\n',
  );
  const r2 = runChecker([validSpaceFile]);
  assert.equal(r2.code, 0, `Expected valid space links to pass, got: ${r2.stderr}`);

  // 3. False-negative fix: broken reference link definition
  const refFile = path.join(tmpDir, "refs.md");
  fs.writeFileSync(refFile, "[docs][d]\n\n[d]: ./missing-docs.md\n");
  const r3 = runChecker([refFile]);
  assert.equal(r3.code, 1, "Expected broken reference link definition to fail");
  assert.match(r3.stderr, /missing-docs\.md/);

  // 4. Valid reference link definition with title
  const validRefFile = path.join(tmpDir, "valid-refs.md");
  fs.writeFileSync(validRefFile, '[docs][d]\n\n[d]: ./real notes.md "Notes"\n');
  const r4 = runChecker([validRefFile]);
  assert.equal(r4.code, 0, `Expected valid ref link to pass, got: ${r4.stderr}`);

  // 5. False-positive fix: 4-backtick block containing triple-backtick example
  const nestedFenceFile = path.join(tmpDir, "nested-fence.md");
  fs.writeFileSync(
    nestedFenceFile,
    [
      "````markdown",
      "```markdown",
      "[example](./does-not-exist.md)",
      "```",
      "[still-inside](./also-does-not-exist.md)",
      "````",
      "",
    ].join("\n"),
  );
  const r5 = runChecker([nestedFenceFile]);
  assert.equal(r5.code, 0, `Expected nested fenced block to pass, got: ${r5.stderr}`);

  // 6. Tilde fence masking (~~~~ containing ~~~)
  const tildeFenceFile = path.join(tmpDir, "tilde-fence.md");
  fs.writeFileSync(
    tildeFenceFile,
    [
      "~~~~markdown",
      "~~~",
      "[example](./nope.md)",
      "~~~",
      "~~~~",
      "",
    ].join("\n"),
  );
  const r6 = runChecker([tildeFenceFile]);
  assert.equal(r6.code, 0, `Expected nested tilde fence to pass, got: ${r6.stderr}`);

  // 7. Shrink guard (--compare)
  const oldFile = path.join(tmpDir, "old.md");
  const newFile = path.join(tmpDir, "new.md");
  fs.writeFileSync(oldFile, "a".repeat(1000));
  fs.writeFileSync(newFile, "a".repeat(200));
  const r7 = runChecker([newFile, "--compare", oldFile, "--max-shrink-pct", "40"]);
  assert.equal(r7.code, 1, "Expected 80% shrink to fail --max-shrink-pct 40");
  assert.match(r7.stderr, /shrank by 80\.0%/);

  console.log("OK: All 7 check-readme.mjs regression tests passed.");
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
