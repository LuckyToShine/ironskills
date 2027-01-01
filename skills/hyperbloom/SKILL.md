---
name: hyperbloom
description: "Uses and maintains Hyperbloom, a pack of seven seeded scene transitions (ink bloom, swirl wipe, brush slash, CRT glitch, chromatic split, strobe shutter, whip slash) and one halftone text reveal. Use when a HyperFrames film needs a Hyperbloom, ink, glitch, strobe or whip transition between two scenes, when seams need repeatable presets and seeds, when installing or exporting the pack for DaVinci Resolve, After Effects, Premiere Pro or CapCut, or when changing the hyperbloom repo. Do not use for full-quality renders or exports the user has not approved, ordinary video editing, transitions from other packs, or non-video design such as websites, logos and slides."
license: MIT
---

# Hyperbloom

Eight presets, defined once in `manifest.json` and built for several video tools. The same seed and progress always give the same HyperFrames frame.

## Find the pack

The skill needs a checkout of [LuckyToShine/hyperbloom](https://github.com/LuckyToShine/hyperbloom), called `$PACK` below. It is the folder with `manifest.json` (its `name` is `Hyperbloom`) and `hyperframes/lib/core.js`. Look in the current project and its parents, then ask the user for the path or for permission to clone it.

Run every `node scripts/...` command from `$PACK`. Read a preset's entry in `$PACK/manifest.json` before you set any of its parameters.

## Presets

Lengths are the defaults, in frames at 60 fps.

| id | Kind | Frames |
| --- | --- | --- |
| `radial-ink-bloom` | transition | 18 |
| `corner-swirl-wipe` | transition | 21 |
| `curved-brush-slash` | transition | 15 |
| `halftone-block-reveal` | text effect | 30 |
| `crt-scanline-glitch` | transition | 16 |
| `chromatic-edge-split` | transition | 12 |
| `strobe-shutter-cut` | transition | 10 |
| `whip-ink-slash` | transition | 16 |

`strobe-shutter-cut` flashes twice by default (`flashCount`, limit 3) and `halftone-block-reveal` flashes once. Never raise the limit or place strobes close together, and tell the user the video needs a photosensitivity warning.

## Add a seam in HyperFrames

`hyperframes add` cannot install these blocks yet. Copy the folders into the project root and keep them side by side, because the blocks load `../lib/` and `../vendor/`. If the project already has a `lib/` or `vendor/`, check for files with the same names first.

```bash
mkdir -p compositions
cp -r "$PACK"/hyperframes/compositions/. compositions/
cp -r "$PACK"/hyperframes/lib "$PACK"/hyperframes/vendor .
```

Then mount the block. A complete page is in [references/two-scenes.md](references/two-scenes.md).

```html
<div id="fx-1" data-composition-id="fx-1" data-composition-src="compositions/radial-ink-bloom.html"
     data-start="2" data-duration="0.3" data-track-index="3" data-width="1920" data-height="1080"
     data-from="#scene-a" data-to="#scene-b" data-seed="7" style="z-index: 10"></div>
```

- The seam lasts `frames / 60` seconds. If it starts at `T` and lasts `D`, scene A ends at `T + D` and scene B starts at `T`.
- Both scenes stay mounted for the whole seam, with B above A and the block above both.
- `data-from` and `data-to` point to full-frame elements. The block drives their `clip-path`, `filter` and `transform`, so animate their children and leave the scenes alone.
- `#root` needs an opaque background, or a gap during the seam shows white.
- Every mount needs its own `id`, repeated in `data-composition-id`.
- Parameters become kebab-case attributes: `edgeThickness` is `data-edge-thickness`.
- `crt-scanline-glitch`, `chromatic-edge-split`, `strobe-shutter-cut` and `whip-ink-slash` hide a hard cut at `T + D / 2`.
- `data-layout-allow-occlusion` on both scenes tells the checker that B is meant to cover A.
- `halftone-block-reveal` takes no scenes. Mount it over the picture with `data-text`. It holds the text until its slot ends.

Never use `Math.random()` or the clock. For several seams, use the script in [references/pick-seeds.md](references/pick-seeds.md).

## Check the seams

```bash
npx hyperframes check --json --snapshots --at 2.1,2.15,2.2   # times inside the seam
```

Fix every error. Then open a mid-seam image in `.hyperframes/artifacts/snapshots/` and confirm that both scenes and the edge show. For the four presets that hide a cut, look at both sides of the middle. A contrast or canvas-edge warning at a mid-seam time comes from the transition.

If the film uses the `motion-doctrine` Seam Gate, leave Hyperbloom seams out of `ledger.json`. The gate judges visibility by opacity, and these presets hide scenes with `clip-path`, so `zero-overlap` fails. `whip-ink-slash` moves the scenes, so its `data-direction` (default 180, leftward) must follow the film's main direction.

Stop when the check reports 0 errors. Do not run `hyperframes render`, or `scripts/export-mattes.mjs` without `--dry-run`, until the user approves it. A request to "finish" the video is not approval.

## Other editors

Nobody has opened these files in Resolve, After Effects, Premiere or CapCut yet. Say so, and suggest a scratch project first.

| Editor | How to use it | Guide in `$PACK` |
| --- | --- | --- |
| DaVinci Resolve | Double-click `dist/Hyperbloom.drfx` and confirm | `resolve/INSTALL.md` |
| After Effects 16.0+ | Run `after-effects/Hyperbloom_Builder.jsx` from File > Scripts | `after-effects/INSTALL.md` |
| Premiere Pro | Export `.mogrt` files with `Hyperbloom_MOGRT_Exporter.jsx` in After Effects 16.1+, then install them | `premiere/INSTALL.md` |
| CapCut | Import `luts/*.cube` and the overlays from `export-mattes.mjs` | `capcut/INSTALL.md` |

Premiere templates and CapCut overlays hold only what a preset draws. They cannot tear, split or move the footage under them. LUTs change colour only.

## Change the pack

Edit presets and defaults in `manifest.json`, then run `node scripts/sync-manifest.mjs`. Rebuild with `build-drfx.mjs` or `build-luts.mjs` if Resolve or the LUTs are affected. Finish with `node scripts/verify-pack.mjs`, which must exit 0. The steps for a new preset are in the README under "Working on the pack". The repo also ships `skills/hyperbloom/SKILL.md`, so update both copies when an instruction changes.
