# THORN status and Berg summary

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
