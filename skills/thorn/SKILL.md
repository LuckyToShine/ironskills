---
name: thorn
description: Project context for THORN (þorn), a Rust/macroquad WebAssembly study-platformer where you climb a seeded tower and answer flashcards to refill Energy, set on the Singing Berg, an iceberg that is a drowned þurs (giant) where Yeti, a cliff-dwelling þurs, is stranded. Covers what is built today (modes, physics, Energy, quiz/decks, saves, hub stations, bells, spires, hum, the Dive cutscene, tutorial, team lineup, Yeti), the hub's pixel-art code contract (hub_art.rs ↔ screens.rs), and the Berg lore canon. Use whenever the user mentions THORN, þorn, the Singing Berg, Yeti, the singer, the hub, bells, spires, the waterline, the Dive, the Tapestry, or asks for Rust code, pixel art, lore, dialogue, UI, audio, or AI art prompts for the game.
---

# THORN (þorn)

THORN is a free single-player **study climber**. You climb a randomly generated
(seeded) tower; running and rising cost **Energy**; you refill Energy by
answering questions from **your own flashcard deck**. It is written in Rust with
macroquad 0.4.16, compiled to `thorn.wasm`, and played in the browser (plus a
NixOS desktop build). Source: `~/thorn`. The author's Markdown notes live in
Obsidian, not the repo: `~/obsidian/me/Thorn/` on the PC, and
`/storage/emulated/0/Documents/obsidian/me/Thorn/` (also `$OB/me/Thorn/`) on
the author's Android phone. `Lore.md` is the canon, `plan.md` the live plan,
plus `instructions.md`, `mmsb.md`, `TD.md` and the art guides. Use whichever
path exists on the current machine.
This skill's source is `~/obsidian/me/Skills/thorn/thorn.md`; keep it and
`~/.claude/skills/thorn/SKILL.md` identical. Look in the vault first for any
`*.md` note; only `CHANGELOG.md`, `README.md` and `assets/README.md` belong in
the repo.

**In the code now (v0.6.9, plus `main` after the tag):**
- The Singing Berg hub (`src/hub_art.rs`): glacial massif, ice arch with the 7
  mode bells, rigging with 11 decorative bells, the carved **þ** rune whose
  bowl is the Rift, dark water with the submerged hull, ruin shelf with
  lantern, achievement wall and CRT.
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
  repeatable, no save change.
- On `main` after 0.6.9 (2026-12-05): the surveyor's logbook pages (even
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
  its own pitch; a sunken bell sprite beside the hull (moved to the keel after 0.6.9); tapping a Log line
  shows the full Current; the hub hum fades in and out; debug-only
  `THORN_SPIRES=0..6`; Settings > Effects (Quiz Frost, Rift Wipe, Water
  Sway, Boot Puffs, Rune Breath) and an optional motion blur trail.
- 0.6.6: the ice þorn logo; standard hub touch controls (left, right, jump);
  the hub pennant, slash and bolt are gone.
- On `main` after 0.6.9: the hub header stays above the arch's snow
  (`hub_art::ARCH_TOP`), and the hub buttons are one slim bottom row,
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

**Planned, not built:** a playable descent level and ending art, the Dive
trigger option C (all pages thawed), tuning the spire milestones and the
hum level, and the Team lineup's fiction (`~/obsidian/me/Thorn/plan.md`).
**Always say which state you mean:** "in the code now" or "planned".

## Reference files (read only what the task needs)

| File | Read it when |
|---|---|
| `references/lore.md` | Writing story, dialogue, item/place names, art direction, audio direction, or AI image prompts. A copy of `~/obsidian/me/Thorn/Lore.md`, the canon. |
| `references/gameplay.md` | Anything about rules, numbers, modes, decks, saves, controls, tutorial, team lineup, Yeti. |
| `references/codebase.md` | Writing or reviewing Rust: the module map, the hub drawing contract, coordinates, sound, tests, build commands. |
| `references/img2rs.md` | Turning an image, sprite sheet, GIF or video into Rust pixel art or an animation: palette quantizing, frame arrays, `anim_t` timing, tests. |
| `references/berg-redesign.md` | What is done, what is partly done (the Dive), and what is open. |

## Snapshot (v0.6.9)

- **Core loop:** pick deck → pick mode in the hub → walk into the Rift →
  climb → press Q to open the quiz (it pauses the game) → refill → Results.
  After a Summit top, Results offers **Dive**: a 28 s cutscene into the hull
  and the Tapestry, then the Weave, where Yeti walks to her braid and picks
  an ending, then the hub.
- **Modes:** Summit (reach 300 m, score = time), Time Attack 5/10/15 min
  (score = height), Endless (best height, ends when you quit). Bests are saved
  per deck and per mode.
- **Hub (the Singing Berg):** a walkable 480×270 pixel scene. Left altar =
  Decks & Current (seed), center Rift = start the run, right shelf =
  achievement wall (E: Records; Team Setup is bell 6 and the title menu) and, right of hub x 330, the CRT (E: Log). **7 bells** on the ice arch,
  ids 0 Summit, 1 5 MIN, 2 10 MIN, 3 15 MIN, 4 Endless, 5 Decks, 6 Team;
  on screen, left to right: Decks, Summit, 5, 10, 15, Endless, Team.
- **Art:** all procedural pixel art in Rust (`hub_art.rs`, `tower_art.rs`,
  `yeti.rs`), except the title scene (author's SVGs, `assets/title/`) and the
  logo. Locked 6-colour glacial palette (`#8CFBFF #24E1FF #09B0E0 #0773B3
  #0F3A73 #211C2E`, constants `ICE_*`); gold and crimson are the only warm
  accents. Yeti's purple robe and red boots are the foreign colours. Font:
  BigBlue Terminal 437 (CP437 only); every other character, including all
  Greek, comes from the Iosevka fallback (`src/text.rs`). Nearest-neighbour, integer zoom, 1 tile = 1 m = 16 px.
- **No skill tree, no XP, no stat upgrades.** Progress comes only from study
  (Leitner boxes) and records (bests). Spires and achievements are derived
  from those, never stored. Logbook pages are the only stored story progress.
- **Hosting:** GitHub Pages at `luckytoshine.github.io/thorn-play` (public,
  built files only). The source repo `LuckyToShine/thorn` is private.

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
singer. Full canon: `references/lore.md`.

## Workflow

1. Classify the request: **code**, **art** (pixel buffers, palette, layout),
   **lore/writing**, **audio**, **design**, or an **AI prompt**. Open the
   matching reference file.
2. Ground the answer in what is built. When proposing something new, label it
   as a proposal and say which files it touches.
3. For hub code, keep the contract in `references/codebase.md`: hub-grid
   coordinates are shared between `hub_art.rs` and `screens.rs`, so moving a
   prop means updating the hitboxes, prompts, and player surfaces too.
4. For code changes, say how to verify: `nix-shell --run 'cargo nextest run'`,
   `cargo clippy`, `cargo fmt`, then `./build.sh serve` and hard-refresh
   `localhost:8080`.
5. Lore keeps its status labels (Canon / Proposed / Open). Anything not in
   `lore.md` is open: offer options, don't present invented canon as settled.
   Write lore changes into `~/obsidian/me/Thorn/Lore.md`, then re-copy it to
   `references/lore.md`.
6. **Every version bump ships its own CHANGELOG section and GitHub release.**
   Bump `version` and `version_name` in `Cargo.toml`, add a dated
   `## [X.Y.Z] - YYYY-MM-DD` section to `~/thorn/CHANGELOG.md`, commit,
   `git tag -a vX.Y.Z`, push the commit and tag, then
   `gh release create vX.Y.Z -R LuckyToShine/thorn --verify-tag --latest -t "vX.Y.Z: <short summary>" -F <that section>`,
   then `./publish.sh`. Never skip the release: they once stopped at v0.5.1
   while the code reached 0.6.3.

## Gotchas

- **Never explain the mystery in UI text.** Spires, water, hum and the singer
  are shown, never captioned. Story text in game is only the intro's lines
  (`intro_line`), the Dive's captions (`dive_line`), the ending lines
  (`ending_line`) and the logbook pages (`src/logbook.rs`).
- **The hub tests encode the Berg:** `palette_is_icy_with_warm_accents`,
  `berg_layer_is_ice_and_outline_only`, `thorn_rune_glows_beside_the_portal`,
  `every_bell_hangs_from_ice_or_rigging`,
  `primary_bells_are_sorted_and_each_reachable_by_slash`,
  `shelf_props_are_ice_stone_and_warm_accents`, `spires_freeze_onto_the_berg`,
  `tapestry_braid_runs_inside_the_hull`. Rewrite them when the art changes on
  purpose; don't delete them.
- **The 10 MIN bell exists** (7 bells, not 6).
- **Slashing hits the bell nearest by x only.** Primary bells stay at least
  30 px apart, each reachable from the walkable range (player x 0.28–0.74).
- **Hub bell keys:** J and L move the focus in screen order (wrapping; never
  strikes), K strikes. Arrows and A/D walk.
- **Audio memory on desktop:** quad-snd keeps every sound decoded as f32
  stereo (74 MiB for the run track). The singer's song (8:45) would cost
  about 185 MiB, so it streams from an `<audio>` element in
  `web/bridge.js` on web only, and desktop skips it.
- **The Team lineup is UI and data only.** Nothing in the climb uses it, and
  it has no fiction yet (`plan.md` §8.8).
- **Keep the Berg original.** *ScourgeBringer* was a structural reference for
  the hub and for lore structure only. Never reuse its names, characters,
  story beats, lines or look: Kyhra, the Scourge, Judges, Guardians, Judge
  Blood, Blood Favors, the Chiming Tree, GARO, stelae, the Roots of Chaos.
- **No plants or fire motifs:** no vines, roses, leaves, sap, spores, or
  fire-and-brimstone. The snow pines in the hub background stay. "Thorn"
  means the rune **þ** (*þurs*, a giant). Use ice, rime, stone, runes, rope,
  iron, and dark water.
- **Licensed assets stay private:** the itch.io-derived art (`src/yeti.rs`)
  must never reach the public `thorn-play` repo as source.
  `RestYouSingingGiant.mp3` is cleared by the author.
