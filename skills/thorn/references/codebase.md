# Codebase

There is one Cargo crate, `thorn`. The last release is v0.7.1, which
this file describes. Rust 2021, macroquad
=0.4.16, quick-xml =0.42.0, nanoserde =0.2.1. Release builds use
`opt-level = "s"` with LTO; the wasm is shrunk with `wasm-opt -Oz`.

## Two halves

**Pure logic (`src/lib.rs`):** no macroquad, so it is tested natively.
`physics`, `energy`, `falling`, `tower`, `modes`, `rng` (splitmix64), `save`,
`lineup` (the old formation data plus `portrait_stage` and `field_record` for the roster),
`logbook` (page texts, frost, thaw steps), `math`, `trail` (motion-blur
ghosts), `web` (browser bridge calls), `quiz/` (`mod.rs` scheduler,
`parse_txt.rs`, `parse_xml.rs`, `parse_csv.rs`), and `desktop` (native only).

**Frontend (`src/main.rs` and its modules):** `art` (embedded PNGs, with
`hub_art`, `tower_art` (all tower art in Rust: ledges, cliffs, crevasse layers, piton,
Energy gauge, icons, thorn tile, GUI; `Band` switches the colours by height;
also the rime faces, frozen climbers and roster portraits), `intro_art`, `logo`, `title` (the wordmark), `title_art` (the
title scene from SVGs), `settings_art` (the Settings terminal's sprites) and `yeti` (the player sprite sheets) nested
inside it, `controls`, `game` (the climb, `draw_character`,
`Pose`), `quiz_ui`, `screens` (every menu plus the hub), `ui` (buttons,
frames, text sizes), `sound`, `text` (BigBlue font with an Iosevka fallback
for missing characters), `tutorial`, `shaders` (optional GPU shaders,
see below).

**Web:** `web/index.html` and `web/bridge.js` handle localStorage, the deck
loader overlay, the HTML text field for typed answers, and touch detection.
While the phone keyboard is open the canvas moves up; it is never resized
(`interactive-widget=resizes-visual`).
`thorn.wasm`, `gl.js`, and `audio.js` are build outputs; never edit them.
`tools/check_imports.py` fails the build if the wasm imports a JS function
that no JS file defines.

## Commands

```sh
./build.sh serve                          # build into web/, serve http://localhost:8080 (hard-refresh!)
nix-shell --run 'cargo nextest run'       # tests (or: cargo test --no-fail-fast)
nix-shell --run 'cargo clippy'            # lint; also run cargo fmt after editing
nix run                                   # desktop build (flake)
./publish.sh                              # push built files only to LuckyToShine/thorn-play
```

On NixOS, cargo only works inside `nix-shell`; `build.sh` enters it by itself.

CI (`.github/workflows/`) runs `cargo test`, clippy and the wasm build with
its import check on every push and pull request. It also runs
`cargo fmt --check`, `examples/check_deck.rs` on the example decks and
`node --test web/web.test.mjs`. Any clippy warning fails the run. CI uses
the latest stable Rust, so it can flag lints a local toolchain does not know.

## Hub drawing contract (`src/hub_art.rs` ↔ `src/screens.rs`)

The file is `src/hub_art.rs`, but `art.rs` declares `#[path = "hub_art.rs"] pub mod hub_art;`, and
`Art::load()` calls `hub_art::HubArt::generate()` once at startup.

### hub_art.rs
- The virtual grid is **`W = 480`, `H = 270`**. `PixelCanvas { w, h, px:
  Vec<Rgba> }` with `Rgba = [u8; 4]`. Its helpers are `get`, `set`, `rect`,
  `line`, `diamond`, `outline` (any empty pixel touching a solid one becomes
  `OUTLINE`), `over` (composite), and `to_texture` (nearest filtering).
  `get`, `set`, `rect`, `line`, `outline`, `to_texture`, `SKIN` and `WHITE_PX`
  are `pub(crate)` so the sibling `tower_art` and `yeti` modules can use them.
- The `build_*_pixels()` functions fill CPU buffers, so tests run without a GL
  context. `HubArt::generate()` uploads them.
- **`HubArt` fields:** `bg_ruins`, `berg_and_shelf` (both full 480×270
  layers), `bell_sprites[4]` (16×24, four styles), `lantern_frames[6]`,
  `achievement_wall` (empty sockets), `medallion` (blitted per earned flag
  into `WALL_SOCKETS`), `crt_frames[4]`,
  `melt_drip_frames[4]`, `spires[6]` (one overlay per spire), `rune_glow`,
  and the Dive's layers, one hub height below the hub (see "The Dive, the
  descent and the Weave"): `deep`, `tapestry[3]`, `tapestry_back`,
  `tapestry_lit`, `shards`, `cracks`, `abyss`, `descent_bg[3][3]`.
- **Public palette (Singing Berg, locked 6-tone glacial ramp):**
  - `ICE_VOID #211C2E`, `ICE_SHADOW #0F3A73`, `ICE_MID #0773B3`,
    `ICE_BRIGHT #09B0E0`, `ICE_HI #24E1FF`, `ICE_SPARK #8CFBFF`.
  - `OUTLINE #161221`, `SKY_VOID #211C2E`, `RUIN_1 #19294E`,
    `RUIN_2 #0F3A73`.
  - `STONE_DARK/MID/HI/RIM` are slate blues (`STONE_RIM` is `#8CFBFF`); Yeti's
    horns and bow and grey UI text use them.
  - Warm colours: `GOLD_*`, `CRIMSON_*`, `CRT_GLOW`; `ROBE_*` and
    `HAIR_BROWN` are in `yeti.rs`.
  - `TAPESTRY_*` (crimson, gold, amber, emerald, cobalt, rose, violet, each
    `[lit, shade]`): below the waterline only; a test keeps them off the
    surface layers.
  - Private: `WOOD_*`, `EARTH` (= `ICE_VOID`, the water), `PLAQUE`,
    `SILVER`, `SKIN`.
- **`PRIMARY_BELLS: [(anchor_x, anchor_y, cord, style); 7]`**, where the index
  is the bell id. They hang from `BELL_LINE`, sorted left to right on screen,
  but the screen order is not the id order:

  | id | mode | anchor | cord |
  |---|---|---|---|
  | 0 | Summit | (166,44) | 11 |
  | 1 | 5 min | (200,31) | 10 |
  | 2 | 10 min | (236,37) | 14 |
  | 3 | 15 min | (274,46) | 7 |
  | 4 | Endless | (312,51) | 11 |
  | 5 | Decks | (132,51) | 13 |
  | 6 | Roster | (348,54) | 14 |

  Left to right on screen: 5, 0, 1, 2, 3, 4, 6.
- **`DECOR_BELLS: [(x, y, cord, sway_phase, style); 11]`**: 5 on the left
  ropes and 6 on the right ropes. Every bell anchor, here and above, is a
  crimson pixel of its rope.
- **Private art data:**
  - `ROPES` (4 sagging ropes `(from, to, sag)`; `rope_y(rope, x)` gives the
    row at a column).
  - `BELL_LINE` (the mode bells' rope in two spans, (113,53) to (206,28) to
    (357,54)). Every rope end has a gold knot on ice.
  - `RIFT = (240, 122)` and `RIFT_FRAME = 37`; `DROWNED_BELL_AT = (381, 248)`,
    the lost bell beside the hull.
- **Public layout data:** `WATERLINE = 229`; `HEADER_SKY = (230, 476, 32)`
  (left, right, bottom of the open sky that holds the hub header);
  `SPIRES[6]` (x, base row, height, lean) with `SPIRE_W = 15`; `WALL_SOCKETS`;
  `LANTERN_LIGHT`.
- `BAYER4` / `bayer(x, y)` do the ordered dithering.
- **Layer builders:**
  - `build_berg_pixels()` (private): the crags (`draw_crags`), then the Berg
    (`draw_berg`) with its snow and icicles, then the rune, then `outline()`.
    `tidy` and `clean` merge stray pixels into clusters.
  - The rune (`draw_rune`, `in_rune`, `rune_px`) is a carved groove. The stem
    is x 184 to 193, y 64 to 204, with both ends cut on a slant
    (`stem_rows`). Two bars, 8 px thick, leave the stem at y 94 and y 144
    (`RUNE_BARS`), then bend in to meet the Rift's frame (`bar_row`).
  - `build_berg_and_shelf_pixels()` (public): the Berg, the Rift with its void
    and star (`draw_rift`), ropes, water with the hull and the drowned bell,
    shelf, ice floes, altar, runner, reflections, and the lantern's light.
  - `build_spire_pixels(i)`, `build_rune_glow_pixels(shelf)`, and the Dive's
    builders (below).
  - `build_bg_ruins_pixels()`: sky gradient, two aurora ribbons, stars, two
    mountain ridges, `pine()` silhouettes, snowfall. Fully opaque.
- The drawing code reads pixels back with `PixelCanvas::get` to clip to solid
  ice.

### screens.rs, the hub part
- `HubView::fit()` letterboxes the 480×270 grid onto the screen. Every prop,
  hitbox and the player go through `view.hub_pt / rect / fill / blit`,
  so they stay aligned. **Always use hub-grid coordinates**, never screen
  pixels.
- `draw_berg_backdrop()` draws, in order: the sky fill, `bg_ruins`,
  `berg_and_shelf`, the shader pass or the Water Sway rows, the rune's breath,
  the first `spires()` spires and the new-spire glint, the water and floes
  raised `ceil(spires/2)` px (max 3), twinkling stars and the core's flare over
  the baked Rift at **(240,122)**, meltwater drips at (163,217) and (261,213),
  frost sparks over the altar, the achievement wall at (298,178), the lantern
  at (280,184), the CRT at (336,186), the 11 decorative bells, the 7 primary
  bells, rime motes, the player's motion-blur ghosts, and the player.
- Bell physics: `bell_swing_angle(t) = 0.55·e^(−3.2t)·sin(15t)`, at rest after
  2.2 s, plus a breeze of `sin(1.7t + 0.9i)·0.05`. `bell_point(ax, ay, len,
  angle)`: `len = cord` gives the sprite's pivot; `cord + BELL_MID` (8) gives the
  body centre (the highlight, the strike ring and the rigging bells' hitbox).
- `hub_player_feet()`: the floor surface is y = **212** when x ≤ 236 (left
  pedestal), **228** for 236 < x < 256 (portal dip), and **208** when x ≥ 256
  (right pedestal).
- Station zones (as fractions of the hub width): altar `player_x < 0.40`,
  portal `|player_x − 0.50| ≤ 0.055`, wall (`Screen::Records`) `0.59 < player_x ≤
  330/480`, CRT (`Screen::Log`) beyond. Click rects: portal (210,92,60,60),
  altar (138,184,40,32), wall (296,172,34,40), CRT (330,172,38,40). The CRT
  ticker (`App::crt_ticker`) draws one green line placed by
  `crt_text_at` (left end at hub x 334, baseline 174, above any chip).
  Prompt anchors: (158,184), (240,172), (312,166) wall, (349,166) CRT.
  On `main` all of this lives in `Station::{near, at, anchor, screen}`, and
  `station_chips` lays out the prompt chips (44 px targets with touch, never
  in the pads' band). A press on a chip does not reach the world under it.
- Hub jump (`main`): `ModesState::{jump, leap, fall}`; `jump` returns
  `HubJump::{None, Hop, Rift}`. `RIFT_LEAP = 1.15` (a hop is 0.72). `fall`
  keeps running while `warp` is set, easing her to x 0.50.
- Mapping functions: `bell_mode(i)` (0 to 4 → Mode, 5 and 6 → None),
  `mode_bell_index(mode)`, `bell_label(i)` (short pill text and a full name), `bell_on_screen`
  (J/L focus order),
  `PRIMARY_BELL_COUNT = 7`.
- `ModesState` holds: `mode`, `seed`, `bell_strikes[7]` and
  `decor_strikes[11]` (seconds since each bell was struck), `selected_bell`, `player_x/y/vx/vy`, `facing_right`,
  `anim_t`, `portal_glow`,
  `spire_glint` (1 s frost band up the newest spire), `trail`, and `warp`
  (the Rift's diamond wipe before a run).
- The HUD over the hub has: tally marks on the left ruin block
  (`draw_tallies`, `TALLY_STONE = (173, 215, 61, 13)`, `TALLY_CAP = 50`), touch pads (`controls::Touch::draw`; the climb and tutorial draw the same zones as carved ice with `draw_carved`:
  left, right, jump; shown on touch devices), a banner inside `HEADER_SKY`, the station's
  prompt chips, and the Back chip (`hub_back_rect`). `seed_panel` (field, OK,
  Random tower) hangs from the top only while typing. Nothing else sits over
  the water. Esc/Back returns to the title.

**If you move a prop in `hub_art.rs`, update the matching numbers in
`screens.rs`:** blit positions, click rects, prompt anchors, floor surfaces,
and bell anchors. Mode bells stay at least 30 px apart in x (tested).

## The Dive, the descent and the Weave (0.7.0)

- `Screen::Dive(f32)`: the 28 s cutscene (`DIVE_SECS`, `dive_sink`,
  `dive_line`). It ends in `App::start_descent` (`src/main.rs`), a
  `Screen::Climb` on `Game::descent(seed)`; `ClimbOutcome::End` then goes to
  `Screen::Weave` at the keel, or to the hub on "Quit run".
- `Tower` has a `base` row: 0 for the climb, `-DESCENT_ROWS` (60) for
  `Tower::descent`. Use `floor()`, not 0, for the lowest row.
  `Game::is_descent`, `depth_m` and `at_keel` drive the HUD and the exit.
- `Climb` events: in the descent `climb_frame` skips `store_boxes` and thaws a
  page on every right answer.
- Deep grid: the same 480×270 grid, one hub height below the hub. The hull is
  `hull_span(y)` down to `KEEL_Y = 250`; `hull_inner(y)` is walkable;
  `braid_x(y)` is her braid; `SUNKEN_BELL` is at (236, 228). Yeti stands on
  `WEAVE_ROW = 110`.
- Depth bands (`Depth::Shallow / Mid / Weave`): the Dive's layers change at
  rows `MID_ROW = 90` and `WEAVE_ROW_DEEP = 170`, dithered over 16 rows; the
  descent changes by thirds (`Depth::of_descent`).
- Builders: `build_deep_pixels`, `build_tapestry_frame_pixels(f)` (3 frames,
  12 bundles, `braid_bundle`, `knot`), `build_tapestry_back_pixels` (the weft
  and 4 woven faces, drifting `BACK_DRIFT = 2` px), `build_tapestry_lit_pixels`,
  `build_berg_shards` (7 pieces plus the cracks), `build_abyss_pixels`,
  `build_descent_bg_pixels(depth, f)` (tileable 64×64 panels).
- `Weave::step` is the bow (`DRAW_MIN` 0.25 s, `DRAW_FULL` 0.8 s,
  `FLIGHT_SECS` 0.6 s). `name_at` places `NAME_GLYPHS`. Endings run
  `ENDING_SECS = 26`: `release_at`, `LIGHT_SECS`, `RELEASE_RISE` when staying;
  `SHATTER_SECS`, `shard_drop`, `draw_drowning` when pulling free.
- The mark: `weave_screen` calls `Save::remember_weave` as the arrow strikes,
  then `Art::apply_marks` repaints her sheets (`yeti::thawed_hair`) and the
  rime face (`tower_art::build_horned_rime_face_pixels`). `App::new` applies
  a saved mark at startup.
- Option C: `Save::all_pages_thawed`, `sub_zero_current()` in the Log and the
  CRT ticker, and `Sfx::Toll` when the last frost goes and on opening the Log.

## Shaders (`src/shaders.rs`, Settings > Effects > Shaders)

- Off by default (`Settings.shaders`, save key `shaders`, read alone like the
  other Effects). `main.rs` calls `shaders::set_enabled` every frame, so the
  toggle is live. `shaders::active(art)` returns `None` when off; nothing
  compiles until the first enable. A compile failure logs `Shaders off: …`
  once and the plain renderer carries on. Off = the exact old draw calls.
- Six programs (`PROGRAMS`), one shared `VERTEX` (`uv`, `screen` = vertex
  position in screen px, `color`). All `#version 100` with the
  `GL_FRAGMENT_PRECISION_HIGH` / `precision mediump float;` header; every
  custom uniform is a `vec4` (`UniformType::Float4`).
  - `hub_scene`: overlay pass right after `bg_ruins` + `berg_and_shelf`, before
    rune breath, spires and props. Samples `bg_tex`, `mask_tex`, `rune_tex`.
    Depth grading, rim sheen band, rune halo, aurora shimmer, lantern light
    (`hub_art::LANTERN_LIGHT`), and the water below `WATERLINE + 3`
    (refraction replaces the CPU Water Sway when shaders are on; still only
    if Water Sway is on), rune/bell/lantern reflections, abyssal falloff.
  - `hub_rift`: dark spiral shimmer inside the portal (L1 ≤ 26 from (240,122)).
  - `glow`: disc of hard-edged, stepped-alpha rings on an art grid (`Grid { ox, oy, cell }`): piton and
    frozen-bell glows, dark pools behind thorns and rime faces.
  - `tower_bg`, `tower_ice`: bound while drawing the crevasse panels and the
    ice tiles; altitude grading via `band_weights(m)`, frost glint in world
    pixels. Thorns are drawn with the default material.
  - `frost_vignette`: low-Energy frost (`frost_intensity`, below
    `ENERGY_LOW`), sides only, never inside the shaft walls, fading near the
    top HUD. Drawn before `draw_hud`.
- Rules: colours change only by one step on the ramp `OUTLINE, ICE_VOID,
  RUIN_1, ICE_SHADOW, ICE_MID, ICE_BRIGHT, ICE_HI, ICE_SPARK` (or to `GOLD_*`
  by the lantern); outlines and off-ramp colours pass through; dithering is
  `bayer4`, the same matrix as `hub_art::bayer`. No `_ScreenTexture`.
- `hub_art::build_shader_mask_pixels(bg, shelf)` (CPU, tested): R aurora
  (`aurora_value`), G depth, B rune halo
  (`RUNE_HALO_PX`, never on the rune, an outline or the portal frame).
- Tests: `shaders::tests::*` check GLSL ES 1.00 syntax, varyings, uniforms,
  the palette and hub constants against `hub_art`, and Bayer parity;
  `hub_art::tests::shader_mask_*`, `aurora_value_traces_the_drawn_ribbons`;
  `save::tests::shaders_default_off_and_round_trip`,
  `legacy_or_corrupt_shaders_load_off_and_keep_the_save`.

## Title scene (`src/title_art.rs` ↔ `assets/title/*.svg`)

- Four pixel layers kept as SVGs (repainted for the redesign, lit from the upper right) and embedded with `include_str!`:
  `sky`, `iceberg`, `fog_back`, `fog_front`, **drawn in that order** (the
  "back" fog is in front of the Berg; only `fog_front` is nearer).
- Every layer is **384×216**. `parse_pixel_svg` reads only pixel exports:
  `<svg width height>`, one `<path fill="#RRGGBB" d>` per colour, runs written
  `M{x} {y}h{w}v1h-{w}z`. Anything else (curves, `rgb()`, transforms,
  opacity) fails the tests and panics at startup, so re-export edited SVGs the
  same way. The colours must stay in the 6-tone ice ramp, and `fog_front` uses only
  `ICE_VOID` and `RUIN_1` (both tested). Both fogs wrap without a seam.
- `TitleArt { sky, fog_back, iceberg, fog_front, stars }`: `stars` are the
  bright sky pixels (`ICE_BRIGHT/HI/SPARK`), all above y 120.
- `draw_title_backdrop` (screens.rs) scales the scene to **cover** the screen
  (`max(w/384, h/216)`, `title_view`; on tall screens the crop
  keeps the Berg, `BERG_X = 232`, near the middle), dims each star briefly on its own
  cycle, drifts `fog_back` at 2 and `fog_front` at 5 scene px/s (drawn twice
  to wrap, whole pixels only), and fades in from black over 0.85 s.
- The menu (bottom left), wordmark and deck name (top left) and the sound and
  fullscreen buttons (top right) draw on top, inside `title_margin`.
  `the_scene_behind_the_menu_is_calm_and_dark` keeps the art behind the menu
  readable.

## Settings terminal (`settings_layout` in `src/screens.rs`, `src/settings_art.rs`)

Every non-hub menu shares this look: `ui::frame` draws the riveted slate frame
(`settings_art::FRAME`) over dark glass with scanlines, `ui::plate` /
`Ui::plate_button` are raised slate keys, `ui::cell` a recessed cell, and
chosen or focused means an `ICE_SHADOW` fill with a `GOLD_HI` edge. Decks,
Loaded, Roster, Results, Log and Records sit over the dimmed title scene;
Pause and the quiz sit over the live climb. `Ui::button` is for the hub only.
The Log scrolls (`App::log_scroll`).
Layouts tested without a window are pure functions of the screen size:
`ui::column_in`, `ui::frame_inner_in`, `foot_rect`, `roster_layout`,
`deck_row`, `results_layout`, `controls::Pads::new`.

Settings itself is one framed panel with Falling, General and Effects. It is
one column when that fits or the screen is narrow (then it scrolls), else two.
`settings_controls_stay_inside_the_terminal` checks the layout.

## Sound (`src/sound.rs`)

There are no SFX files: the effects are square-wave blips synthesized at
startup and wrapped as WAV. `Sfx` has Jump, DoubleJump, Land, Hit,
Checkpoint, Correct, Wrong, Click, EnergyEmpty, Hover, Chime1 to 5, Rig(0..11)
(one pitch per rigging bell), PortalWarp, Record (5-chime phrase, rung by `App::go` on the first hub
entry after a new best via `record_pending`) and Toll (low bell when the
spire count rose since the last hub visit, `seen_spires`, in the save;
also on a Summit top, in the Weave when the arrow hits the bell, and when
every page is thawed). Music (`assets/music/rose.*`) plays dry on
the title, the hub and in a run; sub-screens and the pause menu muffle it (web: crossfade to `rose_lowpass.mp3`; desktop: only `rose.ogg`, quieter,
since quad-snd keeps each sound decoded as f32 stereo, 74 MiB per copy).
`Hum` (hub only) is a synthesized 8 s loop with wind in it, one semitone
lower per spire (`hum_root(spires)`). The intro and the descent stop the
music, and so do the Dive and the Weave (`music_muffled` in `src/main.rs`).
On the web the two MP3s are files in `music/` beside the page, downloaded from
the first frame on; without them the game plays silent. `publish.sh`, `sw.js`
and `bridge.js` name them too. Native builds have `rose.ogg` built in.
`assets/music/RestYouSingingGiant.mp3` (the singer's song, Lore §8A) plays
only in the introduction, on web only: `web/bridge.js` streams it from an
`<audio>` element (`thorn_song_play` / `thorn_song_stop`), through a Web
Audio gain once audio unlocks, and fades it out on exit. Desktop skips it:
quad-snd would decode it to about 185 MiB.

## Tests that touch the hub

- `hub_art::tests::layers_fill_the_hub_grid`: both layers are 480×270, and
  the sky layer is fully opaque.
- `hub_art::tests::palette_is_icy_with_warm_accents`:
  - every ice and sky tone has more blue than red;
  - gold and crimson have red more than 60 above blue;
  - the composited layer has enough bright, highlight, and outline pixels;
  - none of the old cyan or Chiming Tree green colours remain.
- `hub_art::tests::berg_layer_is_ice_and_outline_only`: more than 20,000 ice
  pixels, and every pixel is ice or `OUTLINE`.
- `hub_art::tests::thorn_rune_glows_beside_the_portal`: the stem fills x 184 to
  193 with slanted ends, both bars leave it level and run unbroken into the
  Rift's frame, the groove has a dark wall and a lit floor, the cliff beside
  the stem stays calm, and the water breaks the Rift's light into bars.
- `hub_art::tests::every_bell_hangs_from_ice_or_rigging`: every anchor is a
  crimson pixel of the right rope, and every cord is at least 5 px.
- `hub_art::tests::rope_ends_are_knotted_into_ice`: both ends of every rope
  have a gold knot on ice.
- `hub_art::tests::header_sky_is_open`: no ice, rope or spire enters
  `HEADER_SKY`.
- `hub_art::tests::berg_faces_break_into_clean_clusters`: no wide flat spans
  and almost no lone pixels.
- `hub_art::tests::the_hub_shows_one_drowned_bell_beside_the_hull`
- `hub_art::tests::primary_bells_are_sorted_and_each_reachable_by_slash`:
  order 5, 0, 1, 2, 3, 4, 6 with gaps of at least 30 px, and each bell is the
  nearest-by-x somewhere in the walkable range 0.28 to 0.74 (the slash itself
  is gone).
- `hub_art::tests::animated_props_have_distinct_frames`
- `screens::tests::bell_swing_follows_damped_harmonic_motion`
- `hub_art::tests::shelf_props_are_ice_stone_and_warm_accents`
- `hub_art::tests::spires_freeze_onto_the_berg`
- `hub_art::tests::tapestry_braid_runs_inside_the_hull`
- `screens::tests::bells_map_to_modes_and_stations`
- `screens::tests::j_and_l_walk_the_bells_in_screen_order`
- `screens::tests::dive_sinks_once_and_captions_in_order`
- `save::tests::spires_grow_with_study_and_the_first_summit`,
  `achievements_track_memory_fading_and_permanent_bests`
- `sound::tests::hum_deepens_per_spire_and_loops_without_a_seam`
- `save::tests::pages_are_found_thawed_in_order_and_saved`,
  `logbook::tests::frost_hides_letters_but_keeps_spaces_until_thawed`
- `game::tests::standing_on_a_ledge_end_files_its_page_once`,
  `frozen_climbers_are_spaced_and_seeded`
- `tower_art::tests::rime_face_eyes_are_hollow_inside_the_face`
- 0.6.5: `screens::tests::intro_lines_fit_and_end_before_the_tutorial`,
  `weave_walks_to_the_braid_and_chooses`,
  `tallies_group_by_five_cap_and_stay_on_the_block`;
  `game::tests::a_bell_band_ledge_end_strikes_once`;
  `quiz_ui::tests::offer_asks_only_box_1_cards_and_falls_back`,
  `right_answer_above_box_1_is_not_recalled`;
  `save::tests::run_log_keeps_the_newest_twelve_and_survives_old_saves`
- 0.7.0, `hub_art::tests`: `tapestry_palette_is_full_spectrum_and_never_hers`,
  `tapestry_deepens_through_three_bands`,
  `tapestry_frames_shimmer_but_her_braid_holds`,
  `braid_and_bell_are_framed_in_outline`, `woven_faces_emerge_from_the_weft`,
  `descent_backdrop_deepens_by_thirds_and_shimmers`,
  `the_lit_tapestry_stays_in_the_hull_in_thread_colours`,
  `the_berg_breaks_into_pieces_that_cover_it_once`,
  `sunken_bell_rests_at_the_keel_below_her`
- 0.7.0, elsewhere: `screens::tests::her_name_is_frost_and_follows_the_choice`,
  `endings_move_in_order`;
  `game::tests::the_descent_starts_drained_on_row_0_and_ends_at_the_keel`;
  `tower::tests::descent_zigzags_from_row_0_to_the_keel`,
  `descent_walks_down_to_the_keel_with_real_physics`;
  `save::tests::weave_marks_round_trip_add_up_and_never_erase`,
  `old_or_corrupt_mark_loads_unmarked_and_keeps_the_save`,
  `all_pages_thawed_needs_every_page_clear`;
  `yeti::tests::thawed_hair_is_brown_and_touches_nothing_else`;
  `tower_art::tests::horned_rime_face_is_the_same_face_with_slate_horns`,
  `roster_portraits_are_ten_people_sharpening`;
  `lineup::tests::portraits_sharpen_with_study_later_climbers_later`
- 0.7.1, hub: `screens::tests::a_jump_under_the_rift_lifts_her_into_it`,
  `a_jump_elsewhere_only_hops`, `stations_answer_to_reach_and_clicks`,
  `hub_controls_clear_the_header_pads_and_water`.
- 0.7.1, polish: `lineup::tests::field_records_*`,
  `quiz::tests::mastery_is_full_only_when_every_card_is_in_the_top_box`,
  `save::tests::mastery_ignores_cards_no_longer_in_the_deck`,
  `controls::tests::pads_and_zones_stay_on_screen_and_apart`,
  `screens::tests::menu_buttons_stay_on_a_phone_and_a_desktop`,
  `roster_cards_hold_every_record_whole`,
  `mastery_bar_clears_the_deck_text_and_delete_button`,
  `results_show_explanations_where_there_is_room`

When a change is intentional, rewrite these tests to state the new rule.
Don't delete them.

## Conventions

- Comments explain *why*. Doc comments sit on public items.
- Keep pure logic in `lib` modules with tests. Keep drawing in the frontend.
- New persistent data goes into `save.rs`'s versioned JSON, with tolerant
  parsing (one bad field must not wipe the save). Fuzz-style tests exist; keep
  them passing.
- Conventional Commits style (`feat(hub): …`, `fix: …`).
- `instructions.md` in the repo is a beginner's guide for the author. Keep it
  accurate if constants move.

## Audio memory on desktop

quad-snd keeps every sound decoded as f32 stereo (74 MiB for the run track).
The singer's song (8:45) would cost about 185 MiB, so desktop skips it.
