#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const distDir = path.join(repoRoot, "dist");
const stagingRoot = path.join(distDir, ".staging");

function zipDir(srcDir, outFile) {
  fs.rmSync(outFile, { force: true });
  if (process.platform === "win32") {
    const tempZip = outFile.endsWith(".zip") ? outFile : `${outFile}.zip`;
    fs.rmSync(tempZip, { force: true });
    execFileSync(
      "powershell.exe",
      [
        "-NoProfile",
        "-Command",
        `Compress-Archive -Path '${srcDir.replace(/'/g, "''")}\\*' -DestinationPath '${tempZip.replace(/'/g, "''")}' -Force`,
      ],
      { stdio: "inherit" },
    );
    if (tempZip !== outFile) {
      fs.renameSync(tempZip, outFile);
    }
  } else {
    execFileSync("zip", ["-r", "-q", outFile, "."], {
      cwd: srcDir,
      stdio: "inherit",
    });
  }
}

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(stagingRoot, { recursive: true });

// 1. Plugin archive (.claude-plugin/plugin.json + skills/readme-common-sense/ + LICENSE)
const pluginStage = path.join(stagingRoot, "plugin");
fs.mkdirSync(path.join(pluginStage, ".claude-plugin"), { recursive: true });
fs.mkdirSync(path.join(pluginStage, "skills", "readme-common-sense"), { recursive: true });
fs.copyFileSync(
  path.join(repoRoot, ".claude-plugin", "plugin.json"),
  path.join(pluginStage, ".claude-plugin", "plugin.json"),
);
fs.cpSync(
  path.join(repoRoot, "skills", "readme-common-sense"),
  path.join(pluginStage, "skills", "readme-common-sense"),
  { recursive: true },
);
fs.copyFileSync(path.join(repoRoot, "LICENSE"), path.join(pluginStage, "LICENSE"));

const pluginZip = path.join(distDir, "readme-common-sense.zip");
const pluginArchive = path.join(distDir, "readme-common-sense.plugin");
zipDir(pluginStage, pluginZip);
fs.copyFileSync(pluginZip, pluginArchive);

// 2. Skill archive (top-level SKILL.md + references/)
const skillStage = path.join(stagingRoot, "skill");
fs.cpSync(path.join(repoRoot, "skills", "readme-common-sense"), skillStage, {
  recursive: true,
});
const skillArchive = path.join(distDir, "readme-common-sense.skill");
zipDir(skillStage, skillArchive);

fs.rmSync(stagingRoot, { recursive: true, force: true });

console.log("Built:");
for (const file of [pluginArchive, pluginZip, skillArchive]) {
  const bytes = fs.statSync(file).size;
  console.log(`  - ${path.relative(repoRoot, file)} (${bytes} bytes)`);
}
