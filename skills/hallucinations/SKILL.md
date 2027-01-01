---
name: hallucinations
description: "Uses and maintains Hallucinations, a set of Three.js r128 effects for HyperFrames videos: Swiss poster plates, HUD cut-ins, nova panic, album cover stage, blueprint echoes, pixel stretch, silhouette rays, halftone and inverted words, watermark and flame dissolve. Use when a HyperFrames film needs one of these effects on a 3D subject, when writing a score of shots and words for them, when a Hallucinations render is blank, differs between frames or ignores a shot field, or when changing the hallucinations repo. Do not use for AI models that hallucinate or make up facts, transitions between flat scenes (that is Hyperbloom), cutting clips to music, other Three.js or game work, still images, or final renders the user has not approved."
license: MIT
---

# Hallucinations

Ten Three.js effects as plain scripts, no build step. Each draws a finished square picture from the time alone, so a frame looks the same in any render order.

## Find the repo

You need a checkout of [LuckyToShine/hallucinations](https://github.com/LuckyToShine/hallucinations), called `$REPO` below: the folder with `src/effects/` and `demo/demo.js`. Look in the project and its parents, then ask the user for the path or for permission to clone it. It needs Node 22.19 or newer. `npm install` copies Three.js and GSAP into `$REPO/demo/vendor/`.

## Pick an effect

| Effect | Factory | Shot field | Picture |
| --- | --- | --- | --- |
| Swiss vector | `createSwissVector` | `plate` | Flat ink cutout on posters, torn into the next outfit |
| HUD cut-in | `createHudCutin` | `hud` | Crimson targeting display, outfit sweep, two giant letters |
| Nova panic | `createNovaPanic` | `nova` | Red and blue system crash in four scenes |
| Cover stage | `createCoverStage` | `cover` | Music player whose cover is a 3D stage |
| Blueprint stage | `createBlueprintStage` | `ground` | Echoes of past poses that snap to a blueprint |
| Silhouette rays | `createSilhouetteRays` | `rays` | Black figure before burning letters, or a chalk close-up |
| Halftone type | `createHalftoneType` | `words` | Dotted pixel lettering |
| Inverted words | `createInvertedWords` | `giant` on a word | Giant letters that turn the picture over |
| Pixel stretch | `createPixelStretch` | `bridge` | Bars over the last two frames before a cut |
| Flame dissolve | `createFlameDissolve` | `burn` | Fire that eats the picture down to black |

`createWatermark` adds a faint line of text. Before you set any field, read the effect in [references/effects.md](references/effects.md) or the comment on top of its file.

## Set up a project

HyperFrames serves only files inside the project folder. Check for files with the same names if it already has a `lib/` or `vendor/`, as Hyperbloom projects do.

```bash
mkdir -p lib vendor
cp -r "$REPO"/src/. lib/
cp "$REPO"/demo/vendor/*.js vendor/
```

Load in this order: `three.min.js` (r128), `gsap.min.js`, `core/clock.js`, `core/pixel-type.js`, `core/camera-fx.js`, `core/line-art.js`, then the effects. Use no other Three.js release. Everything is on the global `Hallucinations`.

The README has a complete page with one effect. [references/two-effects.md](references/two-effects.md) has one that switches effects by shot. Each frame runs:

1. `ctx = score.at(time)`, then `state = subject.pose(ctx.t)`.
2. `rig.apply(ctx, camera, state, ctx.shot.move)`, then `fx.applyCamera(ctx, state, camera)` if the effect has it.
3. `lights.update(camera, state, fx.look ? fx.look(ctx) : undefined)`.
4. `fx.render(ctx, state, camera, post.main)`, then stretch, flame and watermark in that order.
5. `post.finish({ f: ctx.f })`.

Create one `passes` and share it with everything. Wait for `cover.ready` and `nova.ready` before the first frame, and register an async build as `window.__hf.buildReady.<name> = promise`.

## The subject

`{ object, pose(t), setVariant(name)? }`. The object is in the scene on layer 0, faces +z, stands on y = 0 and is about 5.6 units tall. Scale other models inside a group.

- `pose(t)` returns `{ t, pos, heading, anchors }` with world positions for `crown`, `head`, `heart`, `handL`, `handR`, `wristL`, `wristR`, `footL` and `footR`. Knees and elbows are optional.
- It must give the same result for the same `t` in any order, because echoes call it several times per frame.
- Line drawings include only Standard, Lambert and Phong materials. Set `userData.lineArt = true` to add another material, `false` to leave out a glow (on a mesh without children), and `userData.blank = true` on a visor.
- Without `setVariant("base" | "alt")`, sweeps and tears show the same outfit twice.

`$REPO/demo/mannequin.js` is a full example.

## Scores

`H.createScore({ duration, bpm, shots })`. A shot lasts until the next one starts. Places are `[left, right, top, bottom]` in a 1080 x 1080 frame, y down, at any render size.

| Unit | Fields |
| --- | --- |
| Film seconds | shot `start`; word `in`, `out`; `snapAt`, `sparkAt`, `flareAt`, `shatterAt`; `from`, `to` in `fan`; `at` in `rings` |
| Frames (60 per second) after the cut | `hits`, `sweep`, `lettersAt`, `ignite`, `turn`, `flat`, `burn.from`; `at` in nova `targets` |

Swiss, HUD, cover and blueprint print words only if you pass them `type`. Rays and nova build words into the scene.

## Repeatable renders

- Compute everything from `ctx`. Keep nothing between frames.
- No `Math.random`, clocks, timers, `requestAnimationFrame` or GSAP animation of the scene. Seed with `H.mulberry32(seed)` while building.
- Load models and fonts before the first frame.

`npm run audit` reads only `$REPO`, so search the user's own scripts for these yourself.

## Flashes

Several effects flash: nova panic, HUD cut-ins, `cut: "flash"`, `flareAt`, tears, inverted words and the blinking box that opens each halftone word. `H.planFlashes` spaces only the `cut: "flash"` ones (0.34 s). Spread out the rest, and tell the user the video needs a photosensitivity warning.

## Check

```bash
npx hyperframes@0.10.68 check --json
```

Fix every error, then look at frames on both sides of each cut. Stop there. Do not run `hyperframes render` or `npm run render:demo` until the user approves it. "Finish the video" is not approval.

## Limits

- Output is square. For 16:9 or 9:16, place the canvas as a square inside the layout.
- Pixel lettering covers printable ASCII. `Ñ`, accents and `¿` print as `?` until you add them with `H.Type.setGlyphs`, before creating any effect.
- The cover stage's queue and counter include every shot of the score. Give it its own score if other effects share the film.

## Change the repo

Edit `src/`, never `demo/lib/`, which setup overwrites. Keep the option comment on top of the file, the README table and `demo/demo.js` in step. Run `npm run audit`, then `npm run check`, which downloads HyperFrames and checks the demo. Keep models, fonts, images and sound out of the repo.
