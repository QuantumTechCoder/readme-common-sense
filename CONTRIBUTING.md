# Contributing

Contributions are welcome — especially real-world README failure modes, before/after examples, and adapters for additional AI coding agents.

## What to Keep in Mind

- **Keep rules crisp and concrete.** Prefer direct `ALWAYS` / `NEVER` rules with observable checks over vague advice.
- **Keep `SKILL.md` lean.** Put detailed outlines, examples, and edge cases in `skills/readme-common-sense/references/`.
- **Follow the skill in this repo.** Any change to `README.md` must follow every rule in `skills/readme-common-sense/SKILL.md`.
- **No fabricated claims or leaked paths.** Never add fake badges, unverified commands, or machine-specific paths.

## Local Checks

1. Verify `skills/readme-common-sense/SKILL.md` has valid YAML frontmatter (`name` and `description`).
2. Confirm all relative Markdown links resolve to existing files.
3. If editing `scripts/install.mjs`, check syntax and behavior:
   ```sh
   node --check scripts/install.mjs
   node scripts/install.mjs --dry-run
   ```

## Submitting Changes

Open a pull request describing the README failure mode you encountered and how your change prevents it.
