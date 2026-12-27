# Chiming Tree → Singing Berg: implementation map

Slices 1 to 6 are **done and released** (v0.6.11). The rest of slice 3 (the
descent, ending art, option C and the mark), the roster and a new hub drawing
are **built on `main` but not released**. Work in thin slices: each slice
should build, pass the tests, and look right in the browser before the next
one starts. The author's live plan is `~/obsidian/me/Thorn/plan.md`.

## Slice 1: reskin the hub (DONE, 0.5.0 to 0.6.0)

- The ice palette (`ICE_*` constants), the glacial massif, the 7 primary bells
  (on an ice arch until v0.6.11, on a crimson rope on `main`), 4 rigging ropes with 11 decorative bells, the carved þ
  rune with the portal as its bowl, dark water with the submerged hull and
  the rune's reflection, the frosted ruin shelf, the aurora, ridges, pines and
  snow.
- Props on the ruin shelf: the iron lantern, the achievement wall and the CRT.
- The tower art is icy too (`src/tower_art.rs`), switching by height:
  abyssal ice below 40 m, glacial to 200 m, rime to 300 m, summit above.

## Slice 2: spires, water, hum (DONE, 0.6.0)

- `Save::spires()`: one spire per study milestone (`SPIRE_STUDY_POINTS` =
  10, 25, 50, 100, 200) plus one for the first Summit time, at most 6
  (`MAX_SPIRES`). Derived from existing data: no save migration.
- `HubArt::spires`: one overlay texture per spire.
- The water rises `ceil(spires / 2)` px, at most 3 px.
- `sound::Hum`: a synthesized 8 s loop, one semitone lower per spire, hub only.
- No UI text explains any of it (Lore §3).

## Slice 3: the Dive (CHOICE RELEASED, 0.6.2 to 0.6.10; THE REST BUILT, UNRELEASED)

Built: `Screen::Dive(f32)`, a 28 s cutscene (`DIVE_SECS`), offered as a
**Dive** button on Results after a Summit top. The camera sinks
(`dive_sink`), `deep` and `tapestry` fade in, three captions play
(`dive_line`). 0.6.5: it ends in `Screen::Weave(Box<Weave>)`: Yeti walks
deep row `WEAVE_ROW = 110` (clamped by `hub_art::hull_inner`) to her braid
(`hub_art::braid_x`). 0.6.10: the choice is made with the bow (Lore §7A.5).
Hold S/Down (or the lower half) to draw at the sunken bell and release to
stay: good ending, Lore §7A.3. Hold W/Up (or the upper half) to draw along
the braid and release to pull free: bad ending, §7A.4. `ending_line(good, e)`
(staying has no lines), `ENDING_SECS = 26`, then the hub. Repeatable. Shared
drawing: `draw_deep`, `draw_letterbox_caption`.

On `main`, unreleased (details in `codebase.md`):

- The descent between the cutscene and the Weave (`plan.md` §6, reversed
  descent): `Tower::descent`, `Game::descent`, `App::start_descent`.
- The full-spectrum Tapestry in three depth bands, her name in frost glyphs,
  and art for both endings.
- Trigger option C next to option B: `Save::all_pages_thawed`, `CURRENT -60`
  in the Log and on the CRT ticker.
- The mark (Lore §7A.6): save key `mark`, brown hair, horned rime faces. This
  replaces the earlier "no save field" decision (`plan.md`, Decisions taken).

## Slice 4: lore features (DONE, 0.6.3)

- Honest achievement wall: empty sockets in the sprite; `HubArt::medallion`
  blitted into `hub_art::WALL_SOCKETS` for each `Save::achievements()` flag.
- Logbook pages and Yeti's memories: `src/logbook.rs` (8 texts, frost glyph
  `░`, `THAW_STEP` = 6). Page k on the left end of checkpoint ledge k
  (`Game::touch_page`, `take_pages`). Save key `pages` (`find_page`,
  `thaw_page`, `page_thawed`). A Recalled card (Box 1 answered right, seen
  as box 2 after `sched.record`) thaws the first page with frost.
- `Screen::Log` at the CRT; the right shelf splits at hub x 330.
- CRT voice: `App::crt_line` set in `finish_run`, drawn by `crt_ticker`.
- Rime faces (`FACE_ROWS` 100/200/300) and frozen climbers
  (`frozen_climbers(seed, top)`), drawn behind the tiles in `Game::draw`.

## Slice 5: the introduction (DONE, 0.6.5 to 0.6.9)

`Screen::Intro(f32)`: 7 lines (`intro_line`, Proposed wording from Lore
§2A) over `INTRO_SECS = 37`, skippable after 1 s, played on PLAY when
`intro_replay` says so, then the tutorial. Art in `src/intro_art.rs`
(0.6.9): cliffs, the shelf crossing, the crack, song rings, Yeti's hair
frosting over. The singer's song streams from `web/bridge.js` on web only
(0.6.7), so desktop never decodes it.

## Slice 6: medium and lower plan items (DONE, 0.6.5)

Later (0.6.7 to 0.6.9): per-bell pitches on the 11 rigging bells, the
sunken bell sprite (moved to the keel of the deep art on 2026-12-05) and
its toll when the Dive is offered, the full Current
on tap in the Log, and the CRT ticker printing each thawed page.

- "Recalled!" (§3.1): `Core.recalled` in `src/quiz_ui.rs`.
- Recording bells and the sunken toll (§8.7), the new-spire glint (§4.6).
- Bell ledges (§8.5): `game::bell_band`, `QuizPanel::open_offer`.
- `Screen::Records` at the wall (§1.5); the run log (§3.3, save key `runs`).
- Tally marks (§8.1, capped at 50, digits stay); Results as a CRT printout.

## Other open work (from `plan.md`)

- Tune the spire milestones and the hum level (`plan.md` §4.2, §4.3).
- The roster (§8.8): option (b), the expedition roster, is built on `main` with
  numbers for names. Whether the climbers get names or any text is Open.
- The Dive and the Weave still play the muffled run music, against Lore §8A.

## Out of scope unless asked

- The title screen (author's SVGs in `assets/title/`, last redrawn on
  2026-12-26).
- The quiz rules and deck formats.
