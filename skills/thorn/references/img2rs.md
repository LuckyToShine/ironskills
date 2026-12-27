# img2rs: images and video into Rust pixel art

How to turn a reference image, sprite sheet, GIF or video clip into THORN art
written in Rust. THORN draws its art in code (`hub_art`, `tower_art`, `yeti`,
`title_art`), not from loose PNGs. Read `codebase.md` first for the module map
and the hub drawing contract.

## Rule zero: pick the target before converting

| Source | Target | Form |
|---|---|---|
| Static prop, background layer | `hub_art.rs` or `tower_art.rs` | `build_*_pixels() -> PixelCanvas` |
| Looping prop animation (lantern, drip, CRT) | `hub_art.rs` | `[Texture2D; N]` field, frames from `build_*_frames()` |
| Character pose or cycle | `yeti.rs` | sheet of equal cells, one row per pose |
| Large painted scene (title-style) | `assets/<scene>/*.svg` + loader | pixel SVG, one `<path>` per colour (see "Title scene" in `codebase.md`) |
| Cutscene (Dive-style) | `screens.rs` state + `hub_art` layers | layers + timeline, not video frames |

Never embed a video or a GIF. A cutscene is layers moved by code over time.
Convert a clip into a few key layers or a short frame loop.

## 1. Prepare the source (outside the repo)

Work in a scratch folder. Commit only the generated Rust or SVG.

```sh
# Video or GIF to frames at the target rate (8–12 fps reads as pixel art).
ffmpeg -i clip.mp4 -vf "fps=10" frames/f_%03d.png

# Downscale to the real grid size with nearest neighbour. Never bilinear.
magick frames/f_001.png -filter point -resize 48x48 small/f_001.png
```

Sizes on the grid:
- Hub layers: 480×270. Title layers: 384×216.
- Bell sprite: 16×24. Pick a size that matches nearby props.
- Keep the frame count small: 2–6 for props, 12 for the Yeti run cycle.
- Drop duplicate frames. `animated_props_have_distinct_frames` fails on them.

## 2. Quantize to the locked palette

Every pixel must map to a named constant. No new hex values.

- Ice and sky: `ICE_VOID`, `ICE_SHADOW`, `ICE_MID`, `ICE_BRIGHT`, `ICE_HI`,
  `ICE_SPARK`, `OUTLINE`, `RUIN_1`, `RUIN_2`, `SKY_VOID`.
- Stone: `STONE_DARK/MID/HI/RIM`.
- Below the waterline only: `TAPESTRY_*`.
- Warm accents only: `GOLD_*`, `CRIMSON_*`, `ROBE_*`, `CRT_GLOW`, private
  `WOOD_*`, `SKIN`.
- Transparent: `[0, 0, 0, 0]`.

Map each source colour to the nearest palette colour in a perceptual space
(Oklab or CIELAB), not raw RGB. Alpha below 128 becomes transparent. No
dithering unless the author asks for it. Hand-fix any stray pixels after.

Contrast rules from the tests:
- Ice and sky tones have more blue than red.
- Gold and crimson have red more than 60 above blue.
- Berg layer pixels are ice or `OUTLINE` only.

## 3. Emit Rust

Use a small script (Python with Pillow is fine) that reads the quantized PNG
and prints Rust. Use one of two encodings.

**Small sprites (up to about 32×32): character map.** Readable and easy to
hand-edit.

```rust
/// Lantern flame, frame 0 of 6. Rows top to bottom.
const LANTERN_0: [&str; 8] = [
    "..oo..",
    ".oGGo.",
    "oGgYGo",
    "oGYYGo",
    "oGgYGo",
    ".oGGo.",
    "..oo..",
    "......",
];

fn sprite_from_rows(rows: &[&str], key: &[(char, Rgba)]) -> PixelCanvas {
    let h = rows.len();
    let w = rows[0].len();
    let mut c = PixelCanvas::new(w, h);
    for (y, row) in rows.iter().enumerate() {
        for (x, ch) in row.chars().enumerate() {
            if let Some(&(_, col)) = key.iter().find(|(k, _)| *k == ch) {
                set(&mut c, x as i32, y as i32, col);
            }
        }
    }
    c
}
```

`.` is always transparent. Put the key next to the data:
`&[('o', OUTLINE), ('G', GOLD_MID), ('g', GOLD_DARK), ('Y', GOLD_HI)]`.
Assert in a test that every row has the same width.

**Large layers: geometry first, runs second.** Prefer the existing helpers
(`rect`, `line`, `diamond`, `outline`, `over`) to describe shapes. Fall back
to horizontal runs only for organic detail:

```rust
/// (y, x, len, colour) runs, generated from ref/ice_shelf.png.
const SHELF_RUNS: &[(u16, u16, u16, Rgba)] = &[
    (180, 40, 12, ICE_MID),
    (180, 52, 3, ICE_HI),
    // ...
];
```

Always run `outline()` last on a sprite so edges match the house style.
Keep the generator script out of `src/`. Note the source file in a comment.

## 4. Wire the animation

- CPU side: `build_<prop>_frames() -> [PixelCanvas; N]` in pure code, so tests
  run without GL.
- GPU side: `HubArt::generate()` uploads with `to_texture` (nearest
  filtering) into a `<prop>_frames: [Texture2D; N]` field.
- Frame choice uses time, not frame count:
  `let i = ((state.anim_t * FPS) as usize) % N;`
  Name the rate: `const LANTERN_FPS: f32 = 8.0;`.
- Draw at whole grid pixels. Scale by the hub's integer factor only.
- Moving a prop means updating `screens.rs` too: blit positions, click rects,
  prompt anchors, floor surfaces.

Character sheets (`yeti.rs`): equal cells, one row per `Pose`, frame index
from the pose timer. Keep the pivot (feet centre) at the same cell offset in
every frame, or the sprite jitters.

## 5. Video and cutscenes

1. Split the clip into depth layers (sky, far, mid, near, fog). Each is one
   still converted with steps 1–3.
2. Motion becomes code: parallax offsets, sinking, fades, whole-pixel drift.
   Look at `draw_title_backdrop` (fog drift, star blink, fade-in) and the Dive.
3. Only small looping details (water shimmer, flame) become frame arrays.
4. Timings go in named constants. Captions are ordered and tested
   (`dive_sinks_once_and_captions_in_order` is the pattern).

## 6. Tests to add with new art

- Size: the canvas has the expected `w × h`.
- Palette: every pixel is transparent or in the allowed set for that prop.
- Frames differ: no two frames of a loop are identical.
- Placement: anchors touch ice or rigging, as the bell test does.
- For pixel SVGs: the parser accepts the file and the colours stay in the ramp.

Then run:

```sh
nix-shell --run 'cargo fmt && cargo clippy && cargo nextest run'
./build.sh serve   # look at it in the browser; hard-refresh
```

## Checklist for an agent

1. Target module and size chosen.
2. Frames downscaled with nearest neighbour, duplicates removed.
3. Every colour is a named palette constant.
4. Rust data emitted; generator kept outside `src/`.
5. `outline()` applied; pivot stable across frames.
6. Animation driven by `anim_t` and a named FPS constant.
7. `screens.rs` numbers updated if anything moved.
8. Tests added; fmt, clippy and nextest pass.
