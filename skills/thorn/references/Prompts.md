# Writing prompts for THORN

Use this guide when writing copy-paste XML prompts for coding or art agents working on `~/thorn`.

## Target aliases

- `ccn`: Claude Code on the NixOS desktop (Intel i3-4130, 4 threads, no GPU). Run `cargo` inside `nix-shell`, or let `./build.sh` enter it.
- `cct`: Claude Code in F-Droid Termux on Samsung SM-A556E (8-core Exynos 1480 ARM64, about 2 GB free RAM). Run one heavy build or test command at a time.
- `agyn`: Antigravity CLI (`agy`) on the NixOS desktop. Use it for visual inspection or batch prep outside Claude Code.

## Default skill stack

Include only the skills the task actually needs:

- `thorn`: load first for repo layout, `hub_art.rs` and `screens.rs` coordinates, lore rules, and tests.
- `pixl`: load for `480x270` pixel art, value separation, cool-shifted shadows, warm accents, and cluster cleanup.
- `ponytail`: smallest clean edit.
- `ultracave`: short chat replies, normal prose in code, comments, and files.

Skip video or HyperFrames skills (`hyperframes`, `media-use`, `claude-video-vision`, `ffmpeg-skill`, `gsap-core`) unless the task is a separate video edit.

## Rules for every THORN prompt

1. Write in plain, simple English. Use short, direct sentences. Avoid em dashes, en dashes, filler, and "not X, but Y" contrasts.
2. State exact file paths. For Android handoffs, check paths under `/storage/emulated/0/` (for example `/storage/emulated/0/thorn-hub.html`).
3. Keep scope tight. Name the exact files to edit and the files to leave alone (`web/thorn.wasm`, `web/gl.js`, `web/audio.js`, `assets/title/*.svg`).
4. Separate static art from runtime layers. Keep Yeti out of `bg_ruins` and `berg_and_shelf` so the runtime player sprite draws cleanly on top.
5. Enforce the locked palette constants (`ICE_VOID`, `ICE_SHADOW`, `ICE_MID`, `ICE_BRIGHT`, `ICE_HI`, `ICE_SPARK`, `OUTLINE`, `SKY_VOID`, `RUIN_1..3`, `STONE_DARK/MID/HI/RIM`, `GOLD_*`, `CRIMSON_*`, `ROBE_*`, `CRT_GLOW`). Do not introduce stray hex colors or smooth gradients.
6. Check bell rigging rules whenever editing the hub. Every primary and decorative bell cord must start directly on solid ice or a crimson rigging rope anchored with gold knots, with no floating gaps.
7. Keep hard lore bans inside the prompt: no plants, vines, leaves, sap, spores, or fire motifs (existing distant snow pines stay); no ScourgeBringer names, characters, beats, or look; no UI text explaining spires, water rise, hum, or the singer.
8. Include a `<stop_condition>` so the agent runs checks, reports changed files and constants, and waits before bumping versions, tagging, or running `publish.sh`.

## Hub contract checklist (when porting hub art)

Remind the agent to inspect and sync both `src/hub_art.rs` and `src/screens.rs`:

- Grid size: `W = 480`, `H = 270`, nearest-neighbor scaling.
- `PRIMARY_BELLS` screen order left to right: `5` (Decks), `0` (Summit), `1` (5 min), `2` (10 min), `3` (15 min), `4` (Endless), `6` (Team), at least `30 px` apart in `x`.
- Floor heights (`hub_player_feet`): `y = 212` for `x <= 236`, `y = 228` for `236 < x < 256`, `y = 208` for `x >= 256`.
- Waterline: `WATERLINE = 229`, rising `ceil(spires / 2)` px (max `3 px`).
- Rift portal: `(240, 122)`, click rect `(210, 92, 60, 60)`.
- Carved thorn rune (`in_rune`): stem `x 184..=193`, `y 64..=204`; bars `y 94..=101` and `y 144..=151`.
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
Load these skills first and stop if any required skill fails to load:
- `thorn`
- `pixl` (keep only for art or layout tasks)
- `ponytail`
- `ultracave`
</skills>

<role_and_objective>
You are working in `~/thorn` on `<ccn | cct | agyn>`.
<State the exact goal and any source file or reference path.>
Keep scope tight. Do not touch unrelated systems or built web files.
</role_and_objective>

<required_changes>
1. Read these files first:
   - <exact paths>
2. <Concrete code, art, or coordinate changes.>
3. Update any affected tests. Never delete them.
</required_changes>

<environment_and_hard_rules>
- Target machine: <ccn (NixOS, i3-4130, 4 threads) | cct (Termux, SM-A556E, ~2 GB free RAM)>.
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
2. One summary line: `Target: ccn (NixOS) | <one plain sentence>`, `Target: cct (Termux) | <one plain sentence>`, or `Target: agyn (NixOS) | <one plain sentence>`.
3. Add a short setup note below only when a reference image or path needs to be attached.
