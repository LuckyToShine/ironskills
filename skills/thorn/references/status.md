# THORN status and Berg summary

Checked against `main` on 2026-12-27. The last release is v0.7.1
(2026-12-27).

## Released in v0.7.1

- Web: the deck loader and the typed-answer field use the terminal look; a
  deck file can be dropped on the dialog. The Android keyboard no longer
  covers the field: `bridge.js` lifts the canvas (`placeText`).
- Touch pads: zones fill the band and reach the screen's edges; tall phones
  get guessed safe margins (`controls::margins`).
- Roster: ten cards, each with a field record that thaws with its portrait.
- Tutorial: drawn with the climb's cliffs, ledges, boot shadow and HUD.
- Hub: no bottom button bar. A jump under the Rift starts the run with a
  visible leap; each station shows a tappable prompt chip when Yeti is near;
  the Current is charted at the altar; Back is a top-left arrow chip.
- Mastery bars on Decks and Loaded; box, answer and explanation for each
  missed card on Results; explanations in the quiz are no longer cut at 3
  lines.
- The cdu patch (15 channels): progress Export/Import, `seen_spires` in the
  save, locked unreadable saves, more deck formats and math, forgiving typed
  answers, six example decks, a loading and failure screen, offline play
  (`web/sw.js`, https only), the run music outside the wasm, sideways camera
  on narrow screens, and the real safe area for touch pads.

## Released in v0.7.0

- The descent: after the Dive's cutscene, `App::start_descent` runs
  `Game::descent`, 60 rows down from row 0 to the keel. Yeti starts with 25
  Energy. No thorns, no checkpoints. A right answer thaws a found logbook
  page and stores no boxes, so no spire grows. The keel leads to the Weave.
- The Tapestry rebuilt: seven thread colours of its own (`TAPESTRY`), three
  depth bands, 3 shimmer frames, and a drifting weft behind with woven faces.
  Everything above the waterline keeps the ice palette.
- The Weave: her name as five frost glyphs beside the braid (`NAME_GLYPHS`),
  and art for both endings (the Tapestry lighting up; the Berg breaking, then
  open water).
- The Berg remembers: one save field, `mark` (bit 1 stayed, bit 2 pulled
  free). Staying turns her hair brown. Pulling free gives the rime faces
  slate horns. Bits are added, never cleared.
- The Dive also opens from the Log once all 8 pages are found and thawed: the
  sunken bell tolls and the CRT prints `CURRENT -60`. The Summit offer on
  Results stays.
- Roster (`Screen::Roster`) replaces the Team Setup screen: ten portraits
  labelled `No. 1` to `No. 10` that clear of frost with study points.
  Cosmetic only. The old lineup data still loads and saves (`thorn_lineup`).
- New hub art: the ice arch is gone. The mode bells hang from a crimson rope
  between two ice towers (`BELL_LINE`), and the header sits in open sky right
  of the peak (`HEADER_SKY`). A drowned bell lies beside the hull
  (`DROWNED_BELL_AT`). It is not the bell at the keel (`SUNKEN_BELL`).
- New climb art in `src/tower_art.rs`: ice cliffs on both sides with cracks
  and rope rings, a height mark every 10 m, five ledge shapes, and three
  parallax crevasse layers.
- New climb HUD: one top bar with height, best, Current and clock, and the
  Energy gauge under its left end.
- Settings is an expedition terminal (`src/settings_art.rs`): one column, or
  two when the screen is wide but short.
- Every menu but the hub shares that terminal look, and so do Pause and the
  quiz. The Log scrolls.
- The title scene and the introduction are repainted in flat facets, and the crop on tall screens keeps the Berg in
  view.
- CI (`.github/workflows/`) runs the tests, clippy and the wasm build on every
  push and pull request.

## Released (v0.6.11 and earlier)

- The Singing Berg hub (`src/hub_art.rs`): glacial massif, 7 mode bells
  (on an ice arch in v0.6.11, on a rope since 0.7.0), rigging with 11 decorative
  bells, the carved **þ** rune whose bowl is the Rift, dark water with the
  submerged hull, ruin shelf with lantern, achievement wall and CRT.
- 0.6.11 (2026-12-06): title screen on one safe frame with a wordmark twice
  as large on desktop, the menu in the bottom left and the active deck as a
  clickable subtitle; Settings in Falling, General and Effects sections.
- Spires (up to 6) that freeze on with study milestones and the first Summit;
  the water creeps up (max 3 px) and the synthesized hub hum drops a semitone
  per spire. No UI text explains them.
- Icy tower art in Rust (`src/tower_art.rs`), changing with height.
- Yeti, the only character (`src/yeti.rs`).
- The Dive (`Screen::Dive`): a Summit top offers it on Results. The 28 s
  cutscene ends in the playable Weave (`Screen::Weave`): walk to her braid,
  hold S/Down to draw the bow down at the sunken bell at the keel and stay
  (good ending), hold W/Up to draw up her braid and pull free (bad ending);
  K/Space/Enter hold the draw; release looses (after 0.25 s). No prompt.
  The Dive has 3 captions, staying none, pulling free 3; then the hub;
  repeatable. In v0.6.11 the choice changes nothing in the save.
- 0.6.10 (2026-12-06): Settings > Effects > **Shaders** (off by default,
  save key `shaders`, `src/shaders.rs`): optional GLSL ES 1.00 pixel-art
  shaders for the hub and the climb, ramp-stepped and Bayer-dithered (see
  `codebase.md`). Also the surveyor's logbook pages (even
  pages; Yeti's are the odd ones), a barefoot intro and her song cracking the
  shelf, the surveyor frozen barefoot above the 320 m ledge, and the sunken
  bell moved from the hub water to the keel of the deep art (`SUNKEN_BELL`),
  where every Tapestry thread ends and her braid begins.
- 0.6.9: intro art (`src/intro_art.rs`: cliffs, shelf crossing, the crack,
  song rings, Yeti's hair frosting over); the CRT ticker prints each page
  thawed last run; the sunken bell tolls when the Dive is offered; the
  new-best phrase rings the rigging bells' own pitches.
- 0.6.7 and 0.6.8: the singer's song streams from `web/bridge.js` during the
  intro (web only; desktop stays silent); each of the 11 rigging bells has
  its own pitch; a sunken bell sprite beside the hull (moved to the keel in 0.6.10); tapping a Log line
  shows the full Current; the hub hum fades in and out; debug-only
  `THORN_SPIRES=0..6`; Settings > Effects (Quiz Frost, Rift Wipe, Water
  Sway, Boot Puffs, Rune Breath) and an optional motion blur trail.
- 0.6.6: the ice þorn logo; standard hub touch controls (left, right, jump);
  the hub pennant, slash and bolt are gone.
- 0.6.10: the hub header stays clear of the arch (`HEADER_SKY` marks its
  place on `main`), and the hub buttons are one slim bottom row,
  between the touch pads when they show.
- 0.6.5: a dialogue-only introduction (`Screen::Intro`) before the
  tutorial; "Recalled!" for a right Box 1 answer; frozen bells on some
  checkpoint ledges (Box 1 quiz, double Energy); recording bells
  (`Sfx::Record`) after a new best and a sunken toll (`Sfx::Toll`) with a
  spire glint when a spire freezes on; `Screen::Records` at the wall;
  the run log (save key `runs`, last 12) in the Log; tally marks on the
  ruin shelf (capped at 50, digits stay); Results as a green CRT printout.
- Card explanations (`E:`), plain math notation, "Currents" for seeds,
  "Slipped under" for missed cards.
- 0.6.3: honest achievement wall (medallions
  from `Save::achievements()`), 8 frozen logbook pages on the checkpoint
  ledges (`src/logbook.rs`, save key `pages`, thawed by Recalled cards, read
  in `Screen::Log` at the CRT), the CRT's one-line voice, rime faces at
  100/200/300 m, frozen climbers every 60 to 100 m.

## The Berg in one paragraph

**Yeti** is a *þurs*, a giant and "dweller in the cliffs" from the Old
Icelandic rune poem's þ stanza. Stone, not rime: her horns are slate. She
heard the Berg's hum from the cliffs as one of her kind singing, crossed the
frozen shelf to find the singer, and was stranded on the tip of **the Singing
Berg**. The cold *preserves but never heals*: falls are undone, but she never
ages, dies, or leaves. The Berg trades Energy for her knowledge; each study
milestone freezes a spire on, sinking the Berg so the hum drops and the water
creeps up. Earlier expeditions hung the bells and charted the Currents. The
tower pretends to judge; it only records and repeats. The **singer** is the
Berg itself: a *þurs* who once pulled her thread out of the Tapestry, drowned,
and froze into this Berg. Refusing the Summit's verdict, Yeti **dives** and
finds the Tapestry woven from every climber's moments and the player's real
study. Staying in the weave is the good ending; leaving it makes her the next
singer. Full canon: `lore.md`.
