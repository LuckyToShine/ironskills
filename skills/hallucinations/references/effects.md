# Effects, options and shot fields

Every factory takes one object. All need `THREE`, `renderer` and `size` (canvas side in pixels), and accept a shared `passes`. Effects with a subject also need `scene` and `subject`. Every shot field is optional. "Film seconds" count from the start of the video, "frames" from the cut at 60 per second.

- [Swiss vector](#swiss-vector)
- [HUD cut-in](#hud-cut-in)
- [Nova panic](#nova-panic)
- [Cover stage](#cover-stage)
- [Blueprint stage](#blueprint-stage)
- [Pixel stretch](#pixel-stretch)
- [Silhouette rays](#silhouette-rays)
- [Halftone type](#halftone-type)
- [Inverted words](#inverted-words)
- [Watermark](#watermark)
- [Flame dissolve](#flame-dissolve)
- [Camera, lights and final pass](#camera-lights-and-final-pass)

## Swiss vector

Options: `type`, `inks` (`grey`, `black`, `white`, `hot`, `cyan`, `hole`), `light`, `steps`, `plates` (your own).

| Field | Values |
| --- | --- |
| `plate` | `plot` (default), `copies`, `room`, `disc`, `tree`, `burst`, `tear`, your own name or a function |
| `hits` | Frames. Default: four, evenly spread. On a plate the cut is always hit 0 |
| `cuts` | One lens per hit: `[{ z, x, y, r, dx }]` |
| `view` | `{ anchor, az, el, d, s, x, y }`, the lens on the subject |
| `variant` | `base` or `alt` (default). `tear` goes from `base` to `alt` |
| `under` | `true` puts the words behind the subject |
| `slab` | `false` drops the sheet under the words on `plot` and `copies` |

Only `tear` looks through the scene camera. The other plates ignore `move`, so use `view`. `swiss.tear(a, b, target, { f, hits })` tears between any two finished textures.

## HUD cut-in

Options: `type`, `colors` (`field`, `hot`, `line`, `front`, `deep`, `star`), `copy` (`title`, `state`, `unit`, `item`, `badge`), `log`, `letters` (`"GO"`). Has `applyCamera`.

| Field | Values |
| --- | --- |
| `hud` | `targets` (default), `sweep`, `letters` |
| `targets` | `[{ anchor, label, sub, hits, view, box }]`. `hits`: frame it cuts in, then frames it locks on again. Default: an even share each |
| `sweep` | `[first, last]` frame. Default: 0.17 and 0.58 of the shot |
| `letters` | Two characters. On a `sweep` shot they follow the sweep |
| `lettersAt` | Frame they slam in |
| `variant` | Outfit in `targets` and `letters`, `alt` by default |
| `view`, `under` | Lens of `sweep` and `letters`; words behind the subject |

A target opens with three starry frames and two white-hot ones. It is lit normally only from the sixth frame on.

## Nova panic

Options: `colors` (`field`, `ink`, `dark`, `deep`, `light`, `glow`), `copy` (`badge`, `rings`), `log`, `font`. Takes no `type`. Has `applyCamera`, `look` and `ready`. Name Inter in the page's CSS.

| Field | Values |
| --- | --- |
| `nova` | `corridor`, `fault`, `limbs` (default), `breach`. They follow each other well in that order |
| `words` | Part of the scene: `"LEFT\|RIGHT"` walls of the corridor, tile of the fault, title of the limbs, rows of the breach |
| `ignite` | `corridor`: frame the lights go out. Default: 15 before the cut. The last frames are black |
| `targets` | `limbs`: `[{ anchor, at, change, label, sub, note, rings, view }]`. `at` is the frame it cuts in, `change` the frames until the white one |
| `from` | `breach`: anchor the squares pour from, `handL` |
| `turn` | `breach`: frame the hexagons and cracks start. Default: the end of the word, or 0.35 of the shot |
| `melt` | `false` drops the pixels between `limbs` and `breach` |
| `view`, `variant` | Lens; outfit, `base` in `corridor` and `fault`, `alt` in `breach` |

Anchors `kneeL`, `kneeR`, `elbowL` and `elbowR` line the text rings up with a limb.

## Cover stage

Options: `type`, `track` (`title`, `artist`, `album`, `length`, `start`), `accent`, `header`, `font`, `covers` (your own). Has `applyCamera`, `look` and `ready`. Name Inter in the page's CSS.

| Field | Values |
| --- | --- |
| `cover` | `sunburst`, `contour`, `blocks`, `moon`, `tunnel` or your own name. Default: the next one on every cut |
| `track`, `accent` | Override the options. A `start` given here counts from the cut |
| `hits` | Frames that kick the cover. Default: words that come in after the cut |
| `breakout` | `true` (default) lets the subject out at the top and sides, `"all"` at the bottom too, `false` keeps it in |
| `view` | `{ anchor, az, el, fov, tall, x, y, roll }` |

Your own cover is `{ sky, back, figure }` with GLSL strings, or `{ sky, draw(g, ctx) }` for a 2D canvas of 1000 x 1000 units.

## Blueprint stage

Options: `type`, `lines` (a shared `createLineArt()`). Uses the scene camera, so set `move`.

| Field | Values |
| --- | --- |
| `ground` | `paper` (default), `cobalt`, `blueprint` |
| `snapAt` | Film second it turns into a blueprint |
| `flat` | `[from, to]` frames drawn in flat blue, best right before `snapAt` |
| `backdrop` | `grid` (default), `vitruvian`, `polyhedron`, `ledges`, `hands`, `none` or `(pen, info) => {}` |
| `place` | `[x, y, scale]` of the polyhedron or the hands |
| `sparkAt` | Film second the spark between the hands opens |
| `echo` | `{ count, step, gap, way, solid }` or `false` |
| `fan` | `{ from, to, count }` in film seconds: poses that stay standing, in place of the echoes |
| `plot` | Anchors whose way is drawn, `["handR", "crown"]` by default, or `false` |
| `rings` | `{ at, anchor, upright, size, life, bold }` or a list. `at` in film seconds. They show only on the blueprint |
| `crosses` | `false` leaves the joints unmarked |

Echoes need a subject that moves. At rest they lean to one side at a fixed gap.

## Pixel stretch

Call `stretch.bridge(ctx, target, { state, camera })` every frame after the effect. It acts on the last two frames of a shot with `bridge: true` or `bridge: { col, band, pull, dir, seed }`. `dir` is -1 (left, default) or 1.

## Silhouette rays

Options: `score` (bakes the words while building), `shots` (ids to bake, default all), `lines`. Takes no `type`. Its `applyCamera` acts only on chalk shots; the others use `move`.

| Field | Values |
| --- | --- |
| `rays` | `noir` (default), `white`, `climax` or `{ set: "noir", power, bend, tilt, rot, hot, ground, accent, sun, lamp, rim, lines, burn, heart }` |
| `flareAt` | Film second, or a list, at which the shafts flash |
| `look` | `"chalk"` for the close-up |
| `focus` | Anchor of the close-up, `footR` |
| `shatterAt` | Film second it bursts into dust |
| `chalk` | `{ az, el, distance, y, x, roll, depth, radius, blow, letters }` |

A word takes `rows: [{ text, x0, x1, y0, y1, gap }]` in frame units, -1 to 1 with y up, or `lines: "TWO|LINES"`. The last active word that is not `giant` goes on the wall. To print a halftone word in the same shot, pass rays a copy of `ctx` without that word and print it with `type.draw(ctx, target, { only })`, as `demo.js` does.

## Halftone type

`type.draw(ctx, target, { ground, only })`. `ground` is `dark` (default), `light` or a look. Word fields:

| Field | Meaning |
| --- | --- |
| `look` | `white`, `black`, `press`, `crimson`, `hot`, `ice`, `topline`, `card` or `{ ink, gap, open, halo, cell, dot }` |
| `fit` | Rectangle for a level word, `[60, 1020, 760, 980]` |
| `zone`, `yaw`, `pitch`, `roll`, `persp` | Rectangle and degrees for a tilted word |
| `at` | Place in the space left over, `[0.5, 0.5]` is the middle |
| `lines`, `align` | `"TWO\|LINES"`, and 0 to 1 from left to right |
| `stretch`, `size`, `tall`, `within` | Fill the rectangle, fix the size, stretch upwards, size as part of a longer line |
| `cell`, `dot` | Pitch and radius of the dots, 16 and 5 |
| `optical`, `gaps`, `bold` | Spacing and weight in font pixels |
| `box` | Frames of the blinking box that opens the word, 1 to 3 by default. `0` removes it |
| `rundown` | Frames of the exit that shuts the word off like an old tube |

## Inverted words

Options: `dim` (0.58), `box` (3), `colors`. Give a word `giant: [left, right, top, bottom]`, then call `giant.draw(ctx, target, { lines, heart })` after the effect. `lines` must be a `createLineArt()` drawn for this frame, which rays and blueprint do. For the heart pass `rays.heartAt(ctx, state, camera)`. The other word printers skip `giant` words.

## Watermark

Options: `text`, `position` (`[540, 1044]`), `px` (3), `opacity` (0.25). Call `mark.draw(target)` last, just before `post.finish()`.

## Flame dissolve

Options: `colors` (`blue` or `ember`, or four RGB colours), `seed`. Call `fire.render(ctx, target)` every frame after the effect. It does nothing outside the burn.

`burn: { from, frames, dir, colors, word, rect, mask, seed }`. `from` is a frame, 0 by default. Without `frames` it lasts to the end of the shot. Its last frame and all after it are black. `dir` is `up` (default), `down`, `left`, `right` or `out`. With `word` and `rect` the fire catches in those letters first.

## Camera, lights and final pass

`move` on a shot, read by `createCameraRig`. Each value is a number or `[start, end]`, except the last three:

`az`, `el`, `roll` (degrees), `fov`, `h` (half the frame's height in metres at the subject), `y` (height it looks at), `x` (-1 to 1), then `follow` (0 to 1), `run` (0 settles early, 1 is even speed), `shake` (0 is none). `kicks: [seconds]` adds kicks.

`post.finish` takes `f`, `crisp` (`true` for pictures made of dots or hard pixels), `scan`, `hit`, `flash`, `invert` and `cut`. For your own linear HDR scene pass `finished: false`, plus `exposure` and `bloom`. Shots with `cut: "flash"` do nothing until you pass `flash: flashes[ctx.f] || 0`, with `flashes = H.planFlashes(score)`.
