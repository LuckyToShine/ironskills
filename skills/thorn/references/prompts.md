# Writing prompts for THORN

Use this guide when writing copy-paste XML prompts for coding or art agents working on `~/thorn`.

## Target aliases

- `ccn`: Claude Code on the NixOS desktop (Intel i3-4130, 4 threads, no GPU). Run `cargo` inside `nix-shell`, or let `./build.sh` enter it.
- `cct`: Claude Code in F-Droid Termux on Samsung SM-A556E (8-core Exynos 1480 ARM64, about 2 GB free RAM). Tell it to run `export S=/storage/emulated/0` first and use `$S` for shared storage. Run one heavy build or test command at a time.
- `agyn`: Antigravity CLI (`agy`) on the NixOS desktop. Use it for visual inspection or batch prep outside Claude Code.
- `cdu`: Claude Duet. It runs on its own online computer. It cannot see local paths, `$S`, or local skills. Use GitHub links or attached files, and write the rules it needs into the prompt.

## Default skill stack

Always include `graphify`. Include the others only when the task needs them:

- `graphify`: query the code graph before reading many files.
- `thorn`: load first for repo layout, `hub_art.rs` and `screens.rs` coordinates, lore rules, and tests.
- `pixl`: load for `480x270` pixel art, value separation, cool-shifted shadows, warm accents, and cluster cleanup.
- `ponytail`: smallest clean edit.
- `ultracave`: short chat replies, normal prose in code, comments, and files.

Skip video or HyperFrames skills (`hyperframes`, `media-use`, `claude-video-vision`, `ffmpeg-skill`, `gsap-core`) unless the task is a separate video edit.

## Graphify in every prompt

Every prompt loads `graphify` and tells the agent to:

1. Query the existing graph in `graphify-out/` before reading many files. Build one with `/graphify .` only if there is none.
2. If `graphify` is missing, install it and continue. In Claude Code, run `uv tool install graphifyy && graphify install`. In `agy`, run `uv tool install graphifyy && graphify antigravity install`. The stop rule for missing skills does not apply to `graphify`. On `cct`, `uv tool install graphifyy` fails to build, so use the copy already installed at `~/.local/bin/graphify`.
3. Keep `graphify-out/` out of commits unless the repo already tracks it.

## Swarms and git worktrees

When a prompt splits work between agents:

1. Give each agent its own files if you can.
2. If the project is a git repo and agents share files, give each agent its own worktree and branch, for example `git worktree add ../<repo>-<track> -b <track>`. Never let two agents edit the same checkout.
3. Do not commit or stash the user's changes before the split. If the task needs uncommitted changes, stop and ask, because a new worktree will not have them.
4. A new worktree has only tracked files and its own `target/`. On `cct` and `ccn`, let only one agent run `cargo` at a time.
5. One lead agent merges the branches one at a time, fixes conflicts, and then runs the checks. Remove a worktree with `git worktree remove` only after its branch is merged. Never use `--force`.
6. If the project is not a git repo, do not create one. Give agents separate files, or run agents that need the same file one at a time.

## Rules for every THORN prompt

1. Write in plain, simple English. Use short, direct sentences. Avoid em dashes, en dashes, filler, and "not X, but Y" contrasts.
2. State exact file paths. For Android handoffs, check paths under `/storage/emulated/0/` (for example `$S/thorn-hub.html`).
3. Keep scope tight. Name the exact files to edit and the files to leave alone (`web/thorn.wasm`, `web/gl.js`, `web/audio.js`, `assets/title/*.svg`).
4. Separate static art from runtime layers. Keep Yeti out of `bg_ruins` and `berg_and_shelf` so the runtime player sprite draws cleanly on top.
5. Enforce the locked palette constants (`ICE_VOID`, `ICE_SHADOW`, `ICE_MID`, `ICE_BRIGHT`, `ICE_HI`, `ICE_SPARK`, `OUTLINE`, `SKY_VOID`, `RUIN_1`, `RUIN_2`, `STONE_DARK/MID/HI/RIM`, `GOLD_*`, `CRIMSON_*`, `ROBE_*`, `CRT_GLOW`). Use `TAPESTRY_*` below the waterline only. Do not introduce stray hex colors or smooth gradients.
6. Check bell rigging rules whenever editing the hub. Every bell cord must start on a crimson pixel of its rope, never directly on ice. Primary bells use `BELL_LINE` and decorative bells use `ROPES`. Every rope end has a gold knot on ice.
7. Keep hard lore bans inside the prompt: no plants, vines, leaves, sap, spores, or fire motifs (existing distant snow pines stay); no ScourgeBringer names, characters, beats, or look; no UI text explaining spires, water rise, hum, or the singer.
8. Include a `<stop_condition>` so the agent runs checks, reports changed files and constants, and waits before bumping versions, tagging, or running `publish.sh`.

## Hub contract checklist (when porting hub art)

Remind the agent to inspect and sync both `src/hub_art.rs` and `src/screens.rs`:

- Grid size: `W = 480`, `H = 270`, nearest-neighbor scaling.
- `PRIMARY_BELLS` screen order left to right: `5` (Decks), `0` (Summit), `1` (5 min), `2` (10 min), `3` (15 min), `4` (Endless), `6` (Roster), at least `30 px` apart in `x`.
- Floor heights (`hub_player_feet`): `y = 212` for `x <= 236`, `y = 228` for `236 < x < 256`, `y = 208` for `x >= 256`.
- Waterline: `WATERLINE = 229`, rising `ceil(spires / 2)` px (max `3 px`).
- Rift portal: `(240, 122)`, click rect `(210, 92, 60, 60)`.
- Carved thorn rune (`in_rune`): stem `x 184..=193`, `y 64..=204`, with slanted ends; bars `y 94..=101` and `y 144..=151` at the stem, then bending in to the Rift's frame.
- Stations: altar `(138, 184, 40, 32)`, lantern `(280, 184)`, wall `(298, 178)` click `(296, 172, 34, 40)`, CRT `(336, 186)` click `(330, 172, 38, 40)` ticker `(349, 182)`, meltwater drips `(163, 217)` and `(261, 213)`.
- Tallies (`draw_tallies`): left ruin block, capped at `50`.
- Rewrite affected tests when art changes on purpose. Never delete them.

## Verification commands

On `ccn` (NixOS):

```sh
nix-shell --run 'cargo fmt && cargo clippy && cargo nextest run'
```

On `cct` (Termux):

```sh
cargo fmt
cargo clippy
cargo test --no-fail-fast
```

Use `cargo nextest run` on `cct` only if it is installed.

## XML template

```xml
<skills>
Load these skills first and stop if any required skill fails to load. If `graphify` is missing, install it with `uv tool install graphifyy && graphify install` and continue:
- `graphify` (query the graph first; run `/graphify .` only if there is no graph)
- `thorn`
- `pixl` (keep only for art or layout tasks)
- `ponytail`
- `ultracave`
</skills>

<role_and_objective>
You are working in `~/thorn` on `<ccn | cct | agyn | cdu>`.
<State the exact goal and any source file or reference path.>
Keep scope tight. Do not touch unrelated systems or built web files.
</role_and_objective>

<required_changes>
1. Read these files first:
   - <exact paths>
2. <Concrete code, art, or coordinate changes.>
3. Update any affected tests. Never delete them.
</required_changes>

<swarm_execution_plan>
<Only when splitting work: one track per agent with its files. If agents share files, one git worktree and branch per agent, then one lead agent merges and runs checks.>
</swarm_execution_plan>

<environment_and_hard_rules>
- Target machine: <ccn (NixOS, i3-4130, 4 threads) | cct (Termux, SM-A556E, ~2 GB free RAM)>.
- <cct only: run `export S=/storage/emulated/0` first.>
- Do not edit `web/thorn.wasm`, `web/gl.js`, `web/audio.js`, or `assets/title/*.svg`.
- Keep THORN's locked palette constants, `480x270` pixel grid, and lore bans.
</environment_and_hard_rules>

<stop_condition>
Run fmt, clippy, and tests.
Report modified files, changed constants or coordinates, and test results.
Stop before running `publish.sh`, bumping versions, or creating git tags.
</stop_condition>
```

## Output format

1. One copyable XML prompt block.
2. One summary line: `Target: ccn (NixOS) | <one plain sentence>`, `Target: cct (Termux) | <one plain sentence>`, `Target: agyn (NixOS) | <one plain sentence>`, or `Target: cdu (Claude Duet) | <one plain sentence>`.
3. Add a short setup note below only when a reference image or path needs to be attached.
