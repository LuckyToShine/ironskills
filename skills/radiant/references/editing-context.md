# ULTRAKILL and HyperFrames editing context

Use these defaults whenever they fit the request. Override them when the user asks for something else.

The domain is ULTRAKILL gameplay and 3D meme edits: Radiant bosses, parries, hitstops, coin ricochets, K.O.s, and beat-synced short-form and TikTok edits.

## Target aliases

- `ccn`: Claude Code on the NixOS desktop (Intel i3-4130, 4 threads, no GPU).
- `cct`: Claude Code in Termux on the Android phone (about 2 GB free RAM). Tell it to run `export S=/storage/emulated/0` first and use `$S` for shared storage. Run one heavy command at a time. The NixOS Chromium settings do not apply.
- `agyn`: Antigravity CLI (`agy`) on the NixOS desktop.
- `cdu`: Claude Duet. It runs on its own online computer. It cannot see local paths, `$S`, or local skills. Use GitHub links or attached files, and write the rules it needs into the prompt.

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
4. A new worktree has only tracked files. Copy the ignored clips, audio, fonts, and models each agent needs into its `./assets/`, because HyperFrames projects must not use symlinks. Render from one worktree at a time.
5. One lead agent merges the branches one at a time, fixes conflicts, and then runs the checks. Remove a worktree with `git worktree remove` only after its branch is merged. Never use `--force`.
6. If the project is not a git repo, do not create one. Give agents separate files, or run agents that need the same file one at a time.

## Local assets

These are read-only unless the user asks to export or push.

- ULTRAKILL font: `~/Downloads/vcr_osd_mono.zip` (`VCR OSD Mono`, copied into `./assets/fonts/` and loaded with `@font-face`).
- Custom transition pack: `~/hyperbloom` (rainbow-edged liquid ink blooms, corner swirls, and curved brush slashes).

## Watermark

Place `@bravo.skill` in `VCR OSD Mono` with a 45-degree halftone dot-matrix mask at bottom center (`bottom: 36px; left: 50%; transform: translateX(-50%)`), `opacity: 0.25`, `pointer-events: none`, no dark backing box, and no muddy drop-shadow. Keep it static above the video or WebGL canvas on every cut.

## Media preprocessing

Source gameplay clips may be AV1. Pre-slice them to frame-accurate H.264 CFR 60 fps (`yuv420p`, `-crf 16`) in `./assets/clips/` so HyperFrames never stalls while seeking. Keep gameplay audio balanced under the music so parry SFX and boss voice lines stay audible.

## Anime B&W impact frames

Bake 2 to 3 frames (33ms to 50ms at 60 fps) of stark monochrome threshold (`hue=s=0,curves=all='0/0 0.42/0 0.58/1 1/1'`) plus 1 inverted (`negate`) frame on peak hits straight into sliced 60 fps clips with FFmpeg. Baking keeps capture deterministic without CSS filter errors or dropped 1-frame DOM tweens.

## Halftone dot-matrix and block-flash text

Render `VCR OSD Mono` with a deterministic 45-degree halftone dot-matrix mask and color-matched phosphor glow (no dark boxes, no muddy drop-shadows, no slow fades). Reveal it with a 2 to 3 frame solid halftone rectangle flash slightly thicker than the text. Keep dot pitch tight enough that small credit lines stay readable.

## Hyperbloom seams

Keep transitions snappy (0.25s to 0.35s, 15 to 21 frames at 60 fps). Cycle styles and directions deterministically (`mulberry32`) so two adjacent seams never repeat. Add a subtle rainbow edge outline on Radiant edits. Never cover baked B&W impact frames.

## 3D, Three.js and `.glb` rules

- Export models as uncompressed binary `.glb` with embedded PNG textures (no Draco, Meshopt, or KTX2 compression).
- Preload every `.glb` inside `window.__hf.buildReady` so no frame draws half-loaded.
- For multi-room compilations, put each cut in its own `THREE.Group` and switch visibility with `.visible` inside `renderAt(t)` so seeking stays instant and deterministic.
- Drive shaking, blood arcs, and particles with closed-form `Math.sin` / `Math.cos` math and `mulberry32` seeds. Never use `Math.random()`.

## Deterministic HyperFrames contract

- Use relative paths (`./assets/...`), zero symlinks, and zero external CDN URLs at render time.
- Do not use `Math.random()`, `Date.now()`, `requestAnimationFrame`, `setTimeout`, `repeat: -1`, or `.play()`, `.pause()`, `.currentTime` calls on media elements.
- Never tween `display`, `visibility`, or `autoAlpha` on `.clip` elements.
- Give every `<audio>` element an explicit `id`.
