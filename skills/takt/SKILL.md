---
name: takt
description: "Runs and maintains takt, a CLI that finds the beat grid and strongest hits of a song, cuts a folder of clips to it, and writes a 60 fps HyperFrames project with a script that bakes black-and-white impact frames. Use when the user mentions takt, wants clips cut to the beat of a song in HyperFrames, needs BPM, beats or hits as JSON, wants impact frames on musical hits, needs a HyperFrames project checked or bundled for an exFAT USB drive, or is changing the takt repo. Do not use for final full-quality renders, audio work that has no video, beat edits in Premiere, Resolve or CapCut, or general HyperFrames questions."
license: MIT
---

# takt

takt turns a folder of clips and a music track into a beat-synced HyperFrames project. This skill holds instructions only; the CLI is in [LuckyToShine/takt](https://github.com/LuckyToShine/takt).

Run every `node bin/takt.mjs` command from the root of that repo. If you cannot find a checkout, ask the user where it is. Give media and project paths as absolute paths, or relative to that root.

## Requirements

- Node 22 or newer. Run `npm install` once in the takt repository.
- Python 3.11 or newer with `numpy`. Set `TAKT_PYTHON` to use a Python other than `python3`.
- FFmpeg with libx264, and FFprobe.

Run `node bin/takt.mjs doctor` first. If it prints `MISSING`, fix that before going on.

## Workflow

### 1. Check the tools

```bash
node bin/takt.mjs doctor
```

### 2. Analyze, scaffold and preflight in one step

```bash
node bin/takt.mjs all --clips <dir> --music <audio> --out <dir>
```

`all` accepts every cut option below, plus `--min-bpm`, `--max-bpm`, `--beats-per-bar` and `--max-impacts`. Warnings about unbaked shots are expected at this point.

To review the beat grid before cutting, run the steps separately:

```bash
node bin/takt.mjs analyze <audio> -o beatgrid.json
node bin/takt.mjs scaffold --beatgrid beatgrid.json --clips <dir> --music <audio> --out <dir>
node bin/takt.mjs preflight <project>
```

### 3. Bake the shots

```bash
bash <out>/bake-impacts.sh
```

**The project renders black until this script runs.** `scaffold` and `all` write the script but never run it. If the clips have moved, run `CLIPS_DIR=<absolute path> bash <out>/bake-impacts.sh`.

### 4. Check the composition in a browser

Run this inside the generated project, and always before any final render:

```bash
npx hyperframes check --json
```

Fix every error it reports. If the `hyperframes` skill is installed, use the launcher it describes instead of `npx`.

### 5. Preflight and bundle for USB

```bash
node bin/takt.mjs preflight <out> --bundle <usb_path>
```

`<usb_path>` must be new or empty, and outside the project. The copy replaces symlinks with their contents, verifies SHA-256 for every file, and includes `PREFLIGHT_REPORT.json`.

## Flags

`analyze <audio>`

| Flag | Meaning | Default |
| --- | --- | --- |
| `--out <file>`, `-o <file>` | Output file | `beatgrid.json` |
| `--min-bpm <n>`, `--max-bpm <n>` | Tempo search range | 70, 190 |
| `--beats-per-bar <n>` | Time signature; it is not detected | 4 |
| `--max-impacts <n>` | Impact candidates to keep | 32 |
| `--fps <n>` | Frame rate of the grid and of the project built from it | 60 |

`scaffold` and `all` (cut options)

| Flag | Meaning | Default |
| --- | --- | --- |
| `--beatgrid <json>` | Beat grid to use; `scaffold` only, required | |
| `--clips <dir>`, `--music <audio>`, `--out <dir>` | Inputs and project folder; required | |
| `--every <1\|2\|4\|8\|16>` | Beats per shot; halved in loud passages, doubled in quiet ones | 4 |
| `--impacts <n>` | Impact frames to bake | one per 8 s |
| `--direction <left\|right\|up\|down>` | Direction of ordinary cuts | left |
| `--size <WxH>` | Output size, even numbers | 1920x1080 |
| `--seconds <n>` | Stop the edit early | full track |
| `--seed <text>` | Same inputs and seed give the same edit | 1 |
| `--force` | Overwrite the generated files of an existing project | off |

`--force` discards hand edits to those files. Ask the user before using it on a project they have changed.

`preflight <project>`

| Flag | Meaning | Default |
| --- | --- | --- |
| `--bundle <dir>` | Write a verified portable copy | none |
| `--fps <n>` | Frame rate the media must have | 60 |
| `--json` | Print the report as JSON | off |

Exit codes: 0 done, 1 failed or preflight found errors, 2 wrong usage.

## Known problems

- A fast track reads at half speed (174 BPM as 87): pass `--min-bpm 100` to `analyze` or `all`.
- Tempo drift beyond about 7% can add or drop beats. The tests use synthetic music only, so on a real song have the user check the first cuts by ear.
- Shots are missing or black, or preflight reports `media_not_baked`: run `bake-impacts.sh`.
- `scaffold` says the music is not the analyzed track: run `analyze` again on the file you pass to `--music`.
- Each generated project contains a copy of GSAP, which stays under GSAP's standard no-charge license.
- `scaffold` writes `ledger.json` automatically for the official HyperFrames Seam Gate. Do not write it by hand. Pass `--fps 60` to `seam-gate.mjs`, because its default is 30.
- Clip sound is dropped, and HDR clips are not tone-mapped.

## When to stop

The project is finished when both of these hold:

1. `node bin/takt.mjs preflight <out>` exits 0.
2. `npx hyperframes check --json` reports 0 errors.

Tell the user the project path, BPM, number of shots and impacts, and any warnings. Do not start a full-quality render unless the user approves it.

## Changing takt itself

`npm test` builds synthetic audio and small clips, then runs the CLI end to end. It needs numpy and FFmpeg. A run over 10 seconds prints a warning, which is not a failure.

`beatgrid.json` and `impact-plan.json` are versioned, and their validators in `src/shared/schema.mjs` reject unknown or missing keys. A format change has to update the validator and the README section on JSON formats. The takt repo also ships its own `skills/takt/SKILL.md`, so carry flag changes into both copies.
