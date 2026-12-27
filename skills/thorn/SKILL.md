---
name: thorn
description: "Project context for THORN (þorn), a Rust/macroquad WebAssembly study-platformer where you climb a seeded tower and answer flashcards to refill Energy, set on the Singing Berg, an iceberg that is a drowned þurs (giant) where Yeti, a cliff-dwelling þurs, is stranded. Covers what is built today (modes, physics, Energy, quiz/decks, saves, hub stations, bells, spires, hum, the Dive cutscene, tutorial, team lineup, Yeti), the hub's pixel-art code contract (hub_art.rs ↔ screens.rs), and the Berg lore canon. Use whenever the user mentions THORN, þorn, the Singing Berg, Yeti, the singer, the hub, bells, spires, the waterline, the Dive, the Tapestry, or asks for Rust code, pixel art, lore, dialogue, UI, audio, or AI art prompts for the game. Do not use for other games, general Rust questions, or Norse mythology unrelated to THORN."
license: MIT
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

**Planned, not built:** a playable descent level and ending art, the Dive
trigger option C (all pages thawed), tuning the spire milestones and the
hum level, and the Team lineup's fiction (`~/obsidian/me/Thorn/plan.md`).
**Always say which state you mean:** "in the code now" or "planned".

## Reference files (read only what the task needs)

| File | Read it when |
|---|---|
| `references/status.md` | Checking what is in the code now, version by version, or needing the Berg story in one paragraph. |
| `references/lore.md` | Writing story, dialogue, item/place names, art direction, audio direction, or AI image prompts. A copy of `~/obsidian/me/Thorn/Lore.md`, the canon. |
| `references/gameplay.md` | Anything about rules, numbers, modes, decks, saves, controls, tutorial, team lineup, Yeti. |
| `references/codebase.md` | Writing or reviewing Rust: the module map, the hub drawing contract, coordinates, sound, tests, build commands. |
| `references/img2rs.md` | Turning an image, sprite sheet, GIF or video into Rust pixel art or an animation: palette quantizing, frame arrays, `anim_t` timing, tests. |
| `references/prompts.md` | Writing prompts for coding or art agents. |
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
- **The 10 MIN bell exists** (7 bells, not 6).
- **Slashing hits the bell nearest by x only.** Primary bells stay at least
  30 px apart, each reachable from the walkable range (player x 0.28 to 0.74).
- **Hub bell keys:** J and L move the focus in screen order (wrapping; never
  strikes), K strikes. Arrows and A/D walk.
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
