---
name: thorn
description: "Project context for THORN (þorn), a Rust/macroquad WebAssembly study-platformer where you climb a seeded tower and answer flashcards to refill Energy, set on the Singing Berg, an iceberg that is a drowned þurs (giant) where Yeti, a cliff-dwelling þurs, is stranded. Covers what is built today (modes, physics, Energy, quiz/decks, saves, hub stations, bells, spires, hum, the Dive, its descent and the Weave, tutorial, expedition roster, Yeti), the hub's pixel-art code contract (hub_art.rs ↔ screens.rs), and the Berg lore canon. Use whenever the user mentions THORN, þorn, the Singing Berg, Yeti, the singer, the hub, bells, spires, the waterline, the Dive, the Tapestry, or asks for Rust code, pixel art, lore, dialogue, UI, audio, or AI art prompts for the game. Do not use for other games, general Rust questions, or Norse mythology unrelated to THORN."
license: MIT
---

# THORN (þorn)

THORN is a free single-player **study climber**. You climb a randomly generated
(seeded) tower; running and rising cost **Energy**; you refill Energy by
answering questions from **your own flashcard deck**. It is written in Rust with
macroquad 0.4.16, compiled to `thorn.wasm`, and played in the browser (plus a
NixOS desktop build). Source: `~/thorn`. The author's notes live in the
Obsidian vault, not the repo: `~/obsidian/me/Thorn/` (on the Android phone
also `$OB/me/Thorn/`). `Lore.md` is the canon, `plan.md` the live plan. Look
there first for any `*.md` note; only `CHANGELOG.md`, `README.md` and
`assets/README.md` belong in the repo. This skill's source is
`~/ironskills/skills/thorn/`; the vault's `Skills/thorn/` is a copy.

**Three states. Always say which one you mean:** released (v0.7.0), on
`main` but unreleased (the polish pass in `references/status.md`), or planned.

**Planned, not built:** tuning the spire milestones and the hum level, the
waterline past 3 px, and whether the ten roster climbers get names.

## Reference files (read only what the task needs)

| File | Read it when |
|---|---|
| `references/status.md` | Checking what is released or on `main`, version by version, or needing the Berg story in one paragraph. |
| `references/lore.md` | Writing story, dialogue, item/place names, art direction, audio direction, or AI image prompts. A copy of `~/obsidian/me/Thorn/Lore.md`, the canon. |
| `references/gameplay.md` | Anything about rules, numbers, modes, decks, saves, controls, the descent, tutorial, roster, Yeti. |
| `references/codebase.md` | Writing or reviewing Rust: the module map, the hub drawing contract, coordinates, sound, tests, build commands. |
| `references/img2rs.md` | Turning an image, sprite sheet, GIF or video into Rust pixel art or an animation: palette quantizing, frame arrays, `anim_t` timing, tests. |
| `references/prompts.md` | Writing prompts for coding or art agents. |
| `references/berg-redesign.md` | What is done, slice by slice, and what is open. |

## Snapshot (v0.7.0, 2026-12-27)

- **Core loop:** pick deck → pick mode in the hub → step into the Rift (on `main`:
  jump under it) →
  climb → press Q for the quiz (it pauses the game) → refill → Results.
  After a Summit top, Results offers **Dive**: a 28 s cutscene, the playable
  descent to the keel, the Weave, where Yeti picks an ending
  with her bow, then the hub.
- **Modes:** Summit (reach 300 m, score = time), Time Attack 5/10/15 min
  (score = height), Endless (best height). Bests are per deck and per mode.
- **Hub (the Singing Berg):** a walkable 480×270 pixel scene. Left altar =
  Decks & Current (seed), center Rift = start the run, right shelf =
  achievement wall (E: Records) and, right of hub x 330, the CRT (E: Log).
  **7 bells** hang from a crimson rope between two ice towers: ids 0 Summit,
  1 5 MIN, 2 10 MIN, 3 15 MIN, 4 Endless, 5 Decks, 6 Roster (Team in
  v0.6.11). On screen: Decks, Summit, 5, 10, 15, Endless, Roster.
- **Art:** procedural pixel art in Rust, except the title scene (SVGs in
  `assets/title/`) and the logo. Locked 6-colour glacial palette (`ICE_*`);
  gold and crimson are the only warm accents above the waterline. The
  Tapestry below it has 7 colours of its own. Yeti's purple robe and red
  boots are the foreign colours. Nearest-neighbour, 1 tile = 1 m = 16 px.
- **No skill tree, no XP, no stat upgrades.** Progress comes only from study
  (Leitner boxes) and records (bests). Spires and achievements are derived
  from those, never stored. Stored story progress is the logbook pages and,
  on `main`, the Weave's `mark`.
- **Hosting:** GitHub Pages at `luckytoshine.github.io/thorn-play` (public,
  built files only). The source repo `LuckyToShine/thorn` is private.

## Workflow

1. Classify the request: code, art, lore, audio, design, or an AI prompt. Open
   the matching reference file.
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
   then `./publish.sh`. Never skip the release.
7. **Important: keep this skill current.** After any change to features,
   numbers, coordinates, saves, controls, tests or lore, update the matching
   files in `~/ironskills/skills/thorn/`, then run
   `node scripts/doctor.mjs` in `~/ironskills`. Do not commit or push there
   unless asked: the repo is public. End your summary with a `Skill update:`
   line that names the files you changed, or says why none were needed.

## Gotchas

- **Never explain the mystery in UI text.** Spires, water, hum and the singer
  are shown, never captioned. Story text in game is only the intro's lines
  (`intro_line`), the Dive's captions (`dive_line`), the ending lines
  (`ending_line`) and the logbook pages (`src/logbook.rs`).
- **The 10 MIN bell exists** (7 bells, not 6).
- **Primary bells stay at least 30 px apart in x.** The slash is gone since
  0.6.6, but a test still checks this.
- **Hub bell keys:** J and L move the focus in screen order (wrapping; never
  strikes), K strikes. Arrows and A/D walk.
- **The roster is cosmetic.** Nothing in the climb uses it. Its climbers have
  numbers, no names (`plan.md` §8.8).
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
