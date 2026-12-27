# Codebase

There is one Cargo crate, `thorn`: version 0.6.5, Rust 2021, macroquad
=0.4.16, quick-xml =0.42.0, nanoserde =0.2.1. Release builds use
`opt-level = "s"` with LTO; the wasm is shrunk with `wasm-opt -Oz`.

## Two halves

**Pure logic (`src/lib.rs`):** no macroquad, so it is tested natively.
`physics`, `energy`, `falling`, `tower`, `modes`, `rng` (splitmix64), `save`,
`lineup`, `logbook` (page texts, frost, thaw steps), `math`, `web` (browser bridge calls), `quiz/` (`mod.rs` scheduler,
`parse_txt.rs`, `parse_xml.rs`, `parse_csv.rs`), and `desktop` (native only).

**Frontend (`src/main.rs` and its modules):** `art` (embedded PNGs, with
`hub_art`, `tower_art` (all tower art in Rust: blocks, crevasse backgrounds, piton,
Energy gauge, icons, thorn tile, GUI;
switching by height), `title_art` (the title scene from SVGs) and
`yeti` (the player sprite sheets) nested
inside it), `controls`, `game` (the climb, `draw_character`,
`Pose`), `quiz_ui`, `screens` (every menu plus the hub), `ui` (buttons,
frames, text sizes), `sound`, `text` (BigBlue font with an Iosevka fallback
for missing characters), `tutorial`.

**Web:** `web/index.html` and `web/bridge.js` handle localStorage, the deck
loader overlay, the HTML text field for typed answers, and touch detection.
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
  `melt_drip_frames[4]`, `spires[6]` (one overlay per spire), `deep` and
  `tapestry` (the Dive's layers, one hub height below the hub).
- **Public palette (Singing Berg, locked 6-tone glacial ramp):**
  - `ICE_VOID #211C2E`, `ICE_SHADOW #0F3A73`, `ICE_MID #0773B3`,
    `ICE_BRIGHT #09B0E0`, `ICE_HI #24E1FF`, `ICE_SPARK #8CFBFF`.
  - `OUTLINE #161221`, `SKY_VOID #211C2E`, `RUIN_1 #19294E`,
    `RUIN_2 #0F3A73`, `RUIN_3 #0773B3`.
  - `STONE_DARK/MID/HI/RIM` are slate blues (`STONE_RIM` is `#8CFBFF`); Yeti's
    horns and bow and grey UI text use them.
  - Unchanged warm colours: `GOLD_*`, `CRIMSON_*`, `ROBE_*`, `CRT_GLOW`.
  - Private: `WOOD_*`, `EARTH` (= `ICE_VOID`, the water), `PLAQUE`,
    `SILVER`, `SKIN`.
- **`PRIMARY_BELLS: [(anchor_x, anchor_y, cord, style); 7]`**, where the index
  is the bell id. They hang from the ice arch, sorted left to right on screen,
  but the screen order is not the id order:

  | id | mode | anchor | cord |
  |---|---|---|---|
  | 0 | Summit | (166,38) | 18 |
  | 1 | 5 min | (200,30) | 12 |
  | 2 | 10 min | (236,36) | 16 |
  | 3 | 15 min | (274,43) | 11 |
  | 4 | Endless | (312,46) | 17 |
  | 5 | Decks | (132,51) | 14 |
  | 6 | Team | (348,56) | 13 |

  Left to right on screen: 5, 0, 1, 2, 3, 4, 6.
- **`DECOR_BELLS: [(x, y, cord, sway_phase, style); 11]`**: 5 on the left
  ropes and 6 on the right ropes. Each anchor gets a `GOLD_HI` knot pixel.
- **Private art data:**
  - `ROPES` (4 sagging ropes `(from, to, sag)`; `rope_pt(i, t)` gives a point
    on one).
  - `ARCH_KNOTS` (9 knots `(x, center_y, up, down)`, smoothstep-interpolated
    by `arch_profile(x)` for x 98–372).
  - `WATERLINE = 229`.
  - `BAYER4` / `bayer(x, y)` for ordered dithering.
- **Layer builders:**
  - `build_berg_pixels()` (private): seven `draw_glacier_block(left, right,
    ridge, cap_h, ledge_w, seed)` masses, crevasses (`line_on_solid`), snow
    cornices (`draw_snow_drift`), the ice arch with icicles (none within 5 px
    of a primary bell), and the carved rune (`in_rune(x, y)`: stem x 184–193,
    y 64–204; bars y 94–101 and 144–151 reaching the portal). It ends with
    `outline()`.
  - `build_berg_and_shelf_pixels()` (public): berg + `build_ground` (water, submerged hull, rune reflection,
    ripples, ice crust at y≈226) + ropes + chime post + masonry pedestals and
    altar with snow and icicles + the frosted portal frame.
  - `build_spire_pixels(i)`, `build_deep_pixels()`, `build_tapestry_pixels()`
    (blue threads gathering at the keel, Yeti's purple-and-crimson braid).
  - `build_bg_ruins_pixels()`: sky gradient, two aurora ribbons, stars, two
    mountain ridges, `pine()` silhouettes, snowfall. Fully opaque.
- `PixelCanvas::get` is no longer test-only: the drawing code reads pixels
  back to clip to solid ice.

### screens.rs, the hub part
- `HubView::fit()` letterboxes the 480×270 grid onto the screen. Every prop,
  hitbox, bolt, and the player go through `view.hub_pt / rect / fill / blit`,
  so they stay aligned. **Always use hub-grid coordinates**, never screen
  pixels.
- `draw_berg_backdrop()` draws: the sky fill → `bg_ruins` → `berg_and_shelf`
  → the first `spires()` spire overlays → the water raised `ceil(spires/2)` px
  (max 3) → the live portal (diamond r≈29.5 at **(240,122)**) → meltwater drips at (163,217) and (261,213) → frost sparks over
  the altar → achievement wall at (298,178) → lantern at (280,184) → CRT at
  (336,186) → the 11 decorative bells → the 7 primary bells → rime motes →
  the bolt → the player → the slash arc.
- Bell physics: `bell_swing_angle(t) = 0.55·e^(−3.2t)·sin(15t)`, at rest after
  2.2 s, plus a breeze of `sin(1.7t + 0.9i)·0.05`. `bell_point(ax, ay, len,
  angle)`: `len = cord` gives the sprite's pivot; `cord + 11` gives the body
  centre (used for the hitbox and the bolt target).
- `hub_player_feet()`: the floor surface is y = **212** when x ≤ 236 (left
  pedestal), **228** for 236 < x < 256 (portal dip), and **208** when x ≥ 256
  (right pedestal).
- Station zones (as fractions of the hub width): altar `player_x < 0.40`,
  portal `|player_x − 0.50| ≤ 0.055`, wall (`Screen::Records`) `0.59 < player_x ≤
  330/480`, CRT (`Screen::Log`) beyond. Click rects: portal (210,92,60,60),
  altar (138,184,40,32), wall (296,172,34,40), CRT (330,172,38,40). The CRT
  ticker (`App::crt_ticker`) draws one green line at (349,182).
  Prompt anchors: (158,184), (240,172), (312,166) wall, (349,166) CRT.
- Mapping functions: `bell_mode(i)` (0–4 → Mode, 5 and 6 → None),
  `mode_bell_index(mode)`, `bell_label(i)` (short pill text and a full name), `bell_on_screen`
  (J/L focus order),
  `PRIMARY_BELL_COUNT = 7`.
- `ModesState` holds: `mode`, `seed`, `bell_strikes[7]` (seconds since each
  bell was struck), `selected_bell`, `player_x/y/vx/vy`, `facing_right`,
  `anim_t`, `portal_glow`,
  `spire_glint` (1 s frost band up the newest spire).
- The HUD over the hub has: tally marks on the left ruin block
  (`draw_tallies`, `TALLY_CAP = 50`), the climb's touch pads (`controls::Touch`:
  left, right, jump; shown on touch devices), a top banner, and the bottom seed
  and control bar (lifted above the pads' band when they show). Esc/Back
  returns to the title.

**If you move a prop in `hub_art.rs`, update the matching numbers in
`screens.rs`:** blit positions, click rects, prompt anchors, floor surfaces,
and bell anchors. Bells need distinct x values for slash targeting.

## Title scene (`src/title_art.rs` ↔ `assets/title/*.svg`)

- Four layers drawn by the author as SVGs and embedded with `include_str!`:
  `sky`, `iceberg`, `fog_back`, `fog_front`, **drawn in that order** (the
  "back" fog is in front of the Berg; only `fog_front` is nearer).
- Every layer is **384×216**. `parse_pixel_svg` reads only pixel exports:
  `<svg width height>`, one `<path fill="#RRGGBB" d>` per colour, runs written
  `M{x} {y}h{w}v1h-{w}z`. Anything else (curves, `rgb()`, transforms,
  opacity) fails the tests and panics at startup, so re-export edited SVGs the
  same way. The colours must stay in the 6-tone ice ramp (tested).
- `TitleArt { sky, fog_back, iceberg, fog_front, stars }`: `stars` are the
  bright sky pixels (`ICE_BRIGHT/HI/SPARK`), all above y 120.
- `draw_title_backdrop` (screens.rs) scales the scene to **cover** the screen
  (`max(w/384, h/216)`, crop centred), dims each star briefly on its own
  cycle, drifts `fog_back` at 2 and `fog_front` at 5 scene px/s (drawn twice
  to wrap, whole pixels only), and fades in from black over 0.85 s.
- The menu (bottom right), logo and deck name (top left) draw on top.

## Sound (`src/sound.rs`)

There are no SFX files: the effects are square-wave blips synthesized at
startup and wrapped as WAV. `Sfx` has Jump, DoubleJump, Land, Hit,
Checkpoint, Correct, Wrong, Click, EnergyEmpty, Hover, Chime1–5,
PortalWarp, Record (5-chime phrase, rung by `App::go` on the first hub
entry after a new best via `record_pending`) and Toll (low bell when the
spire count rose since the last hub visit, `seen_spires`, in memory only). Music (`assets/music/rose.*`) loops only during a run; the pause menu muffles
it (web: crossfade to `rose_lowpass.mp3`; desktop: only `rose.ogg`, quieter,
since quad-snd keeps each sound decoded as f32 stereo, 74 MiB per copy).
`Hum` (hub only) is a synthesized 8 s loop with wind in it, one semitone
lower per spire (`hum_root(spires)`). The Dive and the Weave are silent.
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
- `hub_art::tests::thorn_rune_glows_beside_the_portal`: the stem core is
  `ICE_SPARK` at x 188 (y 72, 122, 196), and both bars glow at x 210 and
  meet the portal frame.
- `hub_art::tests::every_bell_hangs_from_ice_or_rigging`: every anchor is
  within 2 px of ice, crimson rope, or a gold knot.
- `hub_art::tests::primary_bells_are_sorted_and_each_reachable_by_slash`:
  order 5, 0, 1, 2, 3, 4, 6 with gaps of at least 30 px, and each bell is the
  nearest-by-x somewhere in the walkable range 0.28–0.74.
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

## Hub test and audio gotchas

- **The hub tests encode the Berg:** `palette_is_icy_with_warm_accents`,
  `berg_layer_is_ice_and_outline_only`, `thorn_rune_glows_beside_the_portal`,
  `every_bell_hangs_from_ice_or_rigging`,
  `primary_bells_are_sorted_and_each_reachable_by_slash`,
  `shelf_props_are_ice_stone_and_warm_accents`, `spires_freeze_onto_the_berg`,
  `tapestry_braid_runs_inside_the_hull`. Rewrite them when the art changes on
  purpose; don't delete them.
- **Audio memory on desktop:** quad-snd keeps every sound decoded as f32
  stereo (74 MiB for the run track). The singer's song (8:45) would cost
  about 185 MiB, so it streams from an `<audio>` element in
  `web/bridge.js` on web only, and desktop skips it.
