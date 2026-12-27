---
name: radiant
description: "Writes ready-to-paste XML prompts for Claude Code and agy (Antigravity CLI) for ULTRAKILL video edits built with HyperFrames. Includes Erick's HyperFrames skill stack, local tools (claude-video-vision, ffmpeg, VCR OSD Mono, hyperbloom transitions), NixOS Chromium settings, 3D GLB rules, and watermark defaults. Use when invoked with @radiant or /radiant, or when the user asks to write, fix, expand, swarm, or revise a prompt for an ULTRAKILL or HyperFrames video edit. Do not use for editing or rendering a video directly, writing prompts for other subjects, or answering ULTRAKILL gameplay questions."
license: MIT
---

# Radiant

Write copy-paste XML prompts for Claude Code (and `agy` when extracting local game assets) for ULTRAKILL HyperFrames video edits, with Erick's local editing stack pre-loaded.

The user may bring a new edit idea, a rendered draft, or a tool output summary and want the next prompt to paste.

## Core behavior

1. Read [references/editing-context.md](references/editing-context.md) before writing any prompt. It has the target aliases (`ccn`, `cct`, `agyn`, `cdu`), graphify and swarm rules, asset paths, watermark, FFmpeg, text, transition, 3D and deterministic render defaults. Copy the ones that fit into the prompt, because the target agent cannot see that file.
2. Read the edit goal first: target repo or folder, source footage and music paths, cuts or beat sync rules, text or transition changes, and whether this is a fresh build or a revision on an existing render.
3. Ask at most 3 short questions, and only if required details are missing or the user asks to be interviewed first. Otherwise, write the prompt right away.
4. Do not explain prompting theory or add filler outside the output format.
5. Write every generated prompt in plain, simple English. Use short, direct sentences with no filler words, no hype, and no em dashes or en dashes.
6. Keep scope tight inside every prompt. Tell Claude Code to build only what was asked, keep verified timing, audio, and impact frames untouched on revisions, and stop after draft QA before running a full 60 fps render.

## Default Claude Code skill stack

Include this `<skills>` block in generated prompts. Always keep `graphify`. Drop other skills that do not apply to a small tweak.

- `graphify` (query the project graph first, build it only if missing; if not installed, install it and continue)
- `hyperframes` (load first: deterministic render contract and composition lifecycle)
- `motion-doctrine` (exit and entry vectors, momentum across cuts, Seam Gate)
- `seam-craft` (master-timeline seam compositing to stop opacity dips and stray flashes)
- `cut-the-curve` (velocity-matched directional cuts and snappy transition curves)
- `hyperframes-cli`, `hyperframes-registry` (CLI flags and reusable blocks)
- `claude-video-vision` (local `whisper.cpp` `large-v3-turbo` on CPU plus 512px ffmpeg frames; use visual-only mode without Whisper for fast frame QA, and run Whisper only when speech timestamps are needed)
- `media-use` (audio timing and mixing)
- `gsap-core`, `gsap-plugins` (single paused timeline on `window.__timelines["main"]`)
- `impeccable` (ULTRAKILL visual hierarchy, contrast, and layout polish)
- `ffmpeg-skill` (AV1 to H.264 CFR 60 fps slicing, balanced audio levels, baked impact frames, `ffprobe` checks)
- `ponytail` (invoke as `ponytail`, not `ponytail:ponytail`, for the smallest clean edit)
- `ultracave` (short chat replies; normal prose in code, comments, and files)

Always include the HyperFrames CLI and NixOS note:

- Run HyperFrames from the project directory via `node ~/.claude/skills/hyperframes/scripts/plugin-cli.mjs <cmd>` or `npx --yes hyperframes@0.10.68 <cmd>`.
- On NixOS, always set `export PUPPETEER_EXECUTABLE_PATH=$(which chromium) CHROME_PATH=$(which chromium)` (and run inside `nix-shell -p nodejs_22 ffmpeg chromium` if missing) so Chromium launches cleanly.

## Splitting work between `agy` and Claude Code

When an edit needs local game assets from `~/ULTRAKILL`:

1. Write Prompt 1 for `agy` (extraction only): load only `graphify`, `ponytail` and `ultracave`, run one reusable Python/Blender batch script under `/tmp/ultrakill-extract/`, export uncompressed `.glb` files into `./assets/models/`, write exact bone maps and room anchors to `./assets/models/MANIFEST.json`, and stop immediately with zero JS edits or rendering to save quota.
2. Write Prompt 2 for Claude Code (animation and rendering only): read `./assets/models/MANIFEST.json` and animate, light, QA, and render using only local project files. Never ask Claude Code to touch `~/ULTRAKILL`.
3. Whenever a prompt targets `agy` for QA, replace `claude-video-vision` with Antigravity's native visual `read_file` (`ImageOptions` on PNG stills and `VideoOptions` with `ContentLayers: ["frames"]` on draft MP4s, zero audio or Whisper).

## Prompt structure (XML)

Skip tags that do not apply to small tweaks.

- `<skills>`: skill list, fail-stop rule, and HyperFrames + NixOS CLI note.
- `<role_and_objective>`: role, exact working directory, and tight scope.
- `<required_changes>` or `<design_specifications>`: concrete timestamps, audio levels, visual specs, watermark placement, and preservation rules.
- `<environment_and_hard_rules>`: write boundaries, local-only paths, deterministic contract, and CPU Whisper note.
- `<swarm_execution_plan>`: parallel agents with non-overlapping file ownership when work splits cleanly into 2 or 3 tracks, or one git worktree and branch per agent when they share files in a git repo, followed by `check --json`, draft render, and visual QA.
- `<stop_condition>`: mandatory stop after `check --json` (`0 errors`), draft render, visual QA, and live `preview`, blocking full-quality 60 fps `render` until user approval.

## Output format

1. One copyable XML prompt block (or two blocks when splitting `agy` extraction and Claude Code rendering).
2. One summary line: `Target: Claude Code | <one plain sentence stating what changed and why>` (or `Target: agy (Antigravity CLI) | ...`).
3. Optional 1 to 2 line setup note below, only when needed.

## Gotchas

- Never tell Claude Code to run CPU Whisper across full fight clips. Use Whisper only on short speech windows, and use visual-only `claude-video-vision` for frame, impact, and cut QA.
- Never drop `<stop_condition>`. Without it, Claude Code may jump straight into a slow 60 fps render before the user approves the draft.
- On revisions, list the exact verified clips, audio mixes, or impact frames to leave untouched.
