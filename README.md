# ironskills

Fourteen small skills for Claude Code and other agents that read `SKILL.md` files.

| Skill | Use it for |
| --- | --- |
| [termsh-sync](skills/termsh-sync/SKILL.md) | Auditing and syncing agent skills between NixOS and Termux with the [`termsh`](https://github.com/LuckyToShine/termsh) CLI |
| [jj-vault](skills/jj-vault/SKILL.md) | Safe Jujutsu (`jj`) workflows in Obsidian vaults |
| [ffprobe-audit](skills/ffprobe-audit/SKILL.md) | Checking constant frame rate, codecs and audio without re-encoding |
| [gh-repo-hygiene](skills/gh-repo-hygiene/SKILL.md) | Checking licenses, topics, descriptions and workflows on GitHub repos through the API |
| [skill-budget](skills/skill-budget/SKILL.md) | Writing `SKILL.md` files that use few tokens |
| [radiant](skills/radiant/SKILL.md) | Writing XML prompts for Claude Code and `agy` for ULTRAKILL video edits built with HyperFrames |
| [pixl](skills/pixl/SKILL.md) | Designing and reviewing low-resolution pixel art |
| [thorn](skills/thorn/SKILL.md) | Working on THORN, a study platformer written in Rust |
| [takt](skills/takt/SKILL.md) | Cutting clips to the beat of a song for HyperFrames with [`takt`](https://github.com/LuckyToShine/takt) |
| [hyperbloom](skills/hyperbloom/SKILL.md) | Adding seeded ink, glitch and whip transitions from [Hyperbloom](https://github.com/LuckyToShine/hyperbloom) |
| [hallucinations](skills/hallucinations/SKILL.md) | Putting the Three.js effects from [Hallucinations](https://github.com/LuckyToShine/hallucinations) in HyperFrames videos |
| [czyeru](skills/czyeru/SKILL.md) | Writing, building and releasing the [czyeru](https://github.com/LuckyToShine/czyeru) patches for Morphe |
| [yetilinux](skills/yetilinux/SKILL.md) | Editing the [Yeti Linux website](https://github.com/LuckyToShine/yetilinux) |
| [yeti-apps](skills/yeti-apps/SKILL.md) | Building, translating and packaging the five Yeti Linux desktop tools |

## Install

Copy a skill folder into `~/.claude/skills/`. From a checkout of this repo:

```bash
mkdir -p ~/.claude/skills
cp -R skills/ffprobe-audit ~/.claude/skills/
```

The `skills` CLI can install from GitHub:

```bash
npx skills add LuckyToShine/ironskills --skill ffprobe-audit
```

The [latest release](https://github.com/LuckyToShine/ironskills/releases/latest) has a `.skill` file for each skill. A `.skill` file is a zip with the skill folder inside:

```bash
mkdir -p ~/.claude/skills
unzip ffprobe-audit.skill -d ~/.claude/skills/
```

Other agents may read skills from a different folder.

## Lint

The scripts need Node.js 24 or later and have no dependencies.

```bash
node scripts/lint-skills.mjs
node --test scripts/lint-skills.test.mjs
```

The linter checks each skill's frontmatter and size, then its eval file. Files must stay under 140 lines and 2,000 estimated tokens (characters divided by four, rounded up). Problems are printed as `path: message` and the exit code is 1.

## Doctor

```bash
node scripts/doctor.mjs
node --test scripts/doctor.test.mjs
```

The doctor runs the linter's checks, then looks at the files the release workflow would zip. It reports symlinks, leftover files such as `.bak` or `.log`, and relative links that would break inside the zip. It prints one line per skill, plus a line for any problem outside a skill, and exits with 1 if it finds an error.

## Evals

Each skill has a file in `evals/` with at least 20 labelled prompts. At least ten should trigger the skill. At least ten more are near misses that should leave it alone, such as a request to trim a clip for `ffprobe-audit`. Some prompts are in Spanish.

```json
{
  "skill": "ffprobe-audit",
  "cases": [
    {"id": 1, "prompt": "Is this clip constant frame rate? ~/clips/interview.mp4", "should_trigger": true}
  ]
}
```

This repo has no eval runner and publishes no trigger rates. The linter only checks the format of these files. To measure triggering, send the prompts to your own agent and compare what it loads with `should_trigger`.

## Release

Every push to `main` runs the release workflow. It runs the linter and its tests, zips each skill into `<name>.skill` without any `README.md`, and replaces the `latest` release. If linting fails, the previous release stays up.

## License

[MIT](LICENSE)
