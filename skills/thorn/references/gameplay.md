# Gameplay: what is built

Released: v0.7.1.

All numbers are from the source. Units: 1 tile = 1 m = 16 px. The world is
y-up (row 0 is the floor).

## Screen flow

`Title` → (PLAY) → `Intro` → `Tutorial`, if the intro is set to play, else
`Modes` (the hub) → `Climb` → `Results` → (after a Summit top, the **Dive**
button) `Dive` → the descent, a `Climb` on `Game::descent` (0.7.0) →
`Weave` (walk to her braid; hold down to draw at the bell and stay, hold up
to draw along the braid and pull free; an ending plays) → hub. From the hub's
CRT: `Log`; from the wall: `Records`. The Log also opens `Dive` once all 8
pages are thawed (0.7.0).
`Intro` is 7 dialogue lines over 37 s with pixel art (`src/intro_art.rs`) and, on web, the singer's song; skippable after 1 s.
Also reachable: `Decks` → `Loaded`, `Settings`, `Roster` (0.7.0; it was
`Lineup`, Team Setup, in v0.6.11).

**Title screen:** starts in a "PRESS ANY BUTTON" state, then shows a menu
(PLAY, DECKS, ROSTER, SETTINGS; the third was TEAM SETUP in v0.6.11) in the
bottom left, under the wordmark, with a sound toggle (♪, key M) and a
FULLSCREEN button (key F) in the top right. The active deck is a subtitle
under the wordmark; clicking it opens Decks. Its backdrop is a distant view of the Singing Berg (the
author's SVGs in `assets/title/`, drawn by `src/title_art.rs`): night sky with
twinkling stars, the Berg, and two fog banks drifting at different speeds. It
fades in on entry. No character stands on the title screen.

## Movement (`src/physics.rs`)

The physics runs at a fixed 60 Hz. The hitbox is 0.75 × 1.375 tiles.

| Setting | Value |
|---|---|
| Jump height | 3.5 tiles, reached in 0.38 s (gravity = 2h/t²) |
| Double jump | +2.5 tiles, always available, refreshes on landing |
| Gravity while falling | ×1.6 |
| Terminal fall speed | 22 tiles/s |
| Releasing jump early | upward speed ×0.5 (once per jump) |
| Run speed | 7 tiles/s |
| Acceleration | 120 on the ground; 70% of that in the air |
| Coyote time / jump buffer | 0.1 s / 0.1 s |
| Corner correction | ≤ 0.25 tile (4 px) on ceiling corners |
| At 0 Energy ("slow") | run speed and acceleration ×0.35; jump speeds ×0.75 (about 2.0 + 1.4 tiles), so rises of 4 are impossible |

## Energy (`src/energy.rs`)

- Max 100; you start full.
- Cost: 1 per meter of horizontal movement or upward movement. Falling,
  respawns, and knockback are free.
- Correct answer: +25, plus a streak bonus of +5 per extra correct answer in
  a row (bonus capped at +25). Wrong answer: +0, and the streak resets.
- **Bell ledges (0.6.5):** `game::bell_band(seed, k)` hangs a bell on about
  1 in 3 checkpoint ledges (right end, bands 0 to 7, up to 320 m). Passing
  in front of the bell strikes it once per run and opens the quiz as an offer
  (`QuizPanel::open_offer`): only Box 1 cards (normal picks if none), and
  each right answer pays its gain twice.
- HUD (0.7.0 layout): one bar along the top with the height, the best and
  the Current on the left and the clock on the right. It ends before the quiz
  button. Narrow screens drop the Current. The Energy gauge sits under the
  bar's left end. It blinks under 20% and shows "OUT OF ENERGY!" at 0.

## Falls (`src/falling.rs`, set in Settings)

- **Checkpoint** (default): a checkpoint ledge every 40 m (thorn-free, at
  least 4 wide; a rope-anchor piton whose crimson pennant unfurls when touched; a brief
  frost flash plays on respawn). Thorns, or dropping more than
  6 m below the active checkpoint, respawn you on it.
- **No Mercy:** no respawns and no pitons. Thorns knock you back (14 up, 7
  sideways), with a 0.6 s grace period so you can't get stuck in a hit loop.

## Tower (`src/tower.rs`)

- 24 tiles wide, including the walls. Generated in 32-row chunks on demand,
  endless, and the same for the same seed. Seeds are labelled **Currents**
  in the UI (hub, climb HUD, results).
- Each rise is 2 to 4 rows. The widest safe gap is 5, 4, or 3 columns for a rise
  of 2, 3, or 4. Platforms are 4 to 7 wide at the bottom and 2 to 4 wide from 300 m.
  Thorns appear from 20 m and get more frequent with height.
- `tests/reachability.rs`: a bot using the real physics climbs every platform
  pair up to 300 m on 1000 seeds. Any change to physics or the tower must keep
  this passing.

## The descent (0.7.0, `Tower::descent`, `Game::descent`)

- Starts after the Dive's cutscene on the current deck (`App::start_descent`),
  or skips straight to the Weave if no deck is loaded.
- 60 rows (`DESCENT_ROWS`) from a ledge at row 0 to the keel floor. Ledges
  hang from alternate walls, 4 to 6 rows apart (`DESCENT_DROP`) and 12 to 15
  tiles wide (`DESCENT_LEDGE_W`), so walking off an open end always lands on
  the next one, even at 0 Energy.
- No thorns, checkpoints or respawns (`FallMode::NoMercy`). Yeti starts with
  25 Energy (`DESCENT_ENERGY`).
- Every right answer thaws 6 letters of the first found page that still has
  frost, hers or the surveyor's, not only Box 1 answers. If no page has frost
  left, it only gives Energy. Box changes are not stored, so study points and
  spires do not move.
- The HUD shows `Depth: N m`. Nothing is logged and no best is kept. Standing
  on the keel opens the Weave; "Quit run" returns to the hub.
- No music. The jump and quiz effects still play.

## Modes (`src/modes.rs`)

| Mode | Goal | Score |
|---|---|---|
| Summit | reach 300 m (`SUMMIT_HEIGHT_M`) | time (lower is better) |
| Time Attack | 5, 10, or 15 min (`TIME_ATTACK_MINUTES`) | height (clock blinks under 30 s) |
| Endless | none; ends when you quit from pause | best height |

The clock pauses while the quiz is open. Bests are saved per deck, per mode.

## Quiz and decks (`src/quiz/`, `src/quiz_ui.rs`)

- Open the quiz with the top-right button or `Q`; close it with X, Esc, or `Q`.
  The game pauses while it is open.
- Multiple-choice questions have up to 4 options (click, or keys 1 to 4). Typed
  questions use an HTML text field on the web. Answers are checked
  case-insensitively, with spaces trimmed and collapsed.
- After each answer, feedback shows for 2 s (skip it with click, Space, or
  Enter).
- Question order uses Leitner boxes 1 to 5 (weights 16/8/4/2/1) and never repeats
  the same question twice in a row. A missed question goes back to box 1.
- Wrong options come from the deck's own wrong answers first, then from other
  questions' answers.
- Formats: `.txt` (`Q:` with `*` for correct, `-` for wrong, `=` for typed
  answers separated by `|`, plus `q :: a` and tab shortcuts), `.xml`
  (`<deck><q type="choice|typed">`), `.csv`/`.tsv` (term, definition, and an
  optional "typed" column; Quizlet exports work). Since 0.7.1: `.csv` may use `;`
  between columns, `.txt` also takes `1. question` / `a) option` / `Answer: b`
  (or `Respuesta: b`) and Anki's "Notes in Plain Text" export, and exact
  repeats are skipped. Math markup is supported, plus plain notation:
  `(a)/(b)`, `x^(n+1)`, `F_(net)`, `raiz(x)`, `raiz n de (x)`, `lim (x->a)`, `->`.
- **Explanations (0.6.1):** `E:` lines in `.txt` (`<explanation>` in `.xml`, an
  optional column in `.csv`/`.tsv`). On a wrong answer, the Explanation
  button or `E` shows it (pausing the feedback timer), or "No Explanation."
  for 2 s. Since 0.7.1: the panel picks the largest font that shows the whole
  explanation, and it scrolls if even the smallest does not. The feedback then
  waits for a tap. Answers and "next" wait 0.3 s. After an answer the title
  row shows `BOX n/5`.
- **Typed answers (0.7.1):** `quiz::check_typed_in` ignores case, accents
  (`ñ` stays its own letter), one final punctuation mark and quote style;
  numbers match by value (`3,14` = `3.14`). A missing accent is refused when
  the typed text answers another card.
- **Mastery (0.7.1):** `quiz::mastery(&boxes)` = Σ(box − 1) / (4 × cards)
  in whole percent, plus the share in Box 5. Ten segments beside each deck on
  Decks and Loaded: gold for Box 5, frost for the rest. Derived, never saved.
- A missed card shows "Slipped under"; a right answer to a Box 1 card shows
  "Recalled! +energy" (others "Correct! +energy"). Results is a green CRT
  printout (CURRENT, MODE, HEIGHT, TIME, BEST, CARDS, then "NEW BEST.
  RECORDED." or "LOGGED.") and lists missed cards under "SLIPPED UNDER:"
  (0.7.1: `> prompt`, `= answer` with `BOX n/5`, then `E:` where it fits).
- Built-in examples: *Biology Basics* (txt), *World Capitals* (xml),
  *spanish.tsv*. Since 0.7.1: also `algebra.txt`, `sistema_solar.txt` (Spanish)
  and `elements.txt`.

## Saves (`src/save.rs`)

- Stored in the browser's localStorage under the key `thorn_save` (desktop:
  `~/.local/share/thorn/thorn_save.json`). JSON, version 1.
- Each deck is saved separately: hash, title, file name, text, Leitner boxes,
  and bests (`summit_secs`, `time_attack_m[3]`, `endless_m`). One corrupt
  deck is dropped without losing the others.
- Settings: `fall`, `volume`, `character`, `intro_replay`
  (Never / Once / Always), `motion_blur`, the Effects toggles
  (`quiz_frost`, `rift_wipe`, `water_sway`, `boot_puffs`, `rune_breath`, all on)
  and `shaders` (off by default, 0.6.10).
- The old Team lineup is a separate key, `thorn_lineup`. `main` no longer
  shows it, but still loads it, raises its levels and slots with study
  points, and writes it back.
- **The Weave's mark (0.7.0):** save key `mark`, one byte. Bit 1
  (`MARK_STAYED`): she stayed at least once, so her hair is brown. Bit 2
  (`MARK_PULLED`): she pulled free at least once, so the rime faces have
  slate horns. `Save::remember_weave` adds bits and never clears one. A
  missing or malformed value loads as 0 and the rest of the save survives.
- **Derived progress (no stored fields):** `study_points()` = Σ(box − 1);
  `spires()` = study milestones passed (`SPIRE_STUDY_POINTS` 10, 25, 50, 100,
  200) + 1 once any deck has a Summit time, max 6; `achievements()` = 9
  medallions (3 Memory from Leitner boxes, so they can fade; 3 Summit times;
  3 Endurance bests). The wall lights the earned ones (0.6.3).
- **Logbook pages (0.6.3):** save key `pages`, 8 bytes (0 = not
  found, else 1 + thaw steps). Page k sits on the left end of the checkpoint
  ledge of band k (40 to 320 m); standing there files it. A Recalled card
  (Box 1 answered right) thaws 6 letters of the first page with frost. Read
  them in the Log (E at the CRT). `Save::all_pages_thawed` (0.7.0) opens the
  Dive from the Log: `CURRENT -60` prints under the pages, and following it
  dives.
- **Run log (0.6.5):** save key `runs`, the last 12 preformatted lines
  (`C 081234  SUMMIT  300 M  05:12`), newest first, shown above the pages
  in the Log. Filed by `Save::log_run` in `finish_run`.
- A save the game can't read is copied to `thorn_save_unreadable` (lineup:
  `thorn_lineup_unreadable`) before anything is written.
  Since 0.7.1: if that copy fails, the key is locked for the session
  (`Store` in `src/main.rs`) and nothing overwrites it.
- **Backup (0.7.1):** Settings has Export and Import. `Save::import`
  merges: the higher box and better record win, nothing is lowered or removed,
  settings stay the device's own.
- `seen_spires` (0.7.1) is saved, so a new spire tolls in any session.
- A deck too big to store is refused (`Save::add_deck`), and the save is kept.

## Tutorial (`src/tutorial.rs`)

One fixed room. The steps are Move → DoubleJump → EnergyDrain → StudyRefill →
Checkpoint → Complete. It uses the real physics, Energy, and quiz panel, with
its own small deck ("THORN Introduction"), and never touches the player's
saves. You can replay it from Settings. Since 0.7.1: it is drawn with the
climb's own functions in `game.rs`, and Skip sits right of the Energy gauge. The room
keeps one size and place in every step. On screens too low for it, it stands
between the touch pads with the hint above. The platform's far end has one
safe thorn: it sends her back to the start for free.

## Character

**Yeti** is the only character (`src/yeti.rs`): purple robe, red boots, frost
hair (brown after the first stay, 0.7.0), slate-stone horns and bow. 12-frame run with flowing hair, tucked jump
and fall poses; she walks when out of Energy. The Character screen, the `C` key and the
drone were removed in 0.6.0; saves that picked another character load as
Yeti. Her lore is in `lore.md` §2 and §2A.

## Roster (0.7.0, `Screen::Roster`)

Ten portraits (24×32, `tower_art::build_roster_portrait_pixels`) of the
climbers frozen in the tower, labelled `No. 1` to `No. 10`. Each has 5 frost
stages, 0 frozen over to 4 clear. `lineup::portrait_stage(points, k)` gives
climber `k` one stage per `5 × (k + 1)` study points, so the first is clear at
20 points and the last at 200. Points can fall when cards are missed, so a
portrait can frost over again. Cosmetic only. Opened from the title menu,
bell 6 (v0.7.0 also: the hub bar, gone since 0.7.1). Since 0.7.1: each climber is a card with one line of
`lineup::FIELD_RECORDS` beside the portrait; `field_record(points, k)` thaws
its letters by the same stage. One column on phones, two from 640 px.

## Team Setup (`src/lineup.rs`, in v0.6.11; the screen is gone since 0.7.0)

The data model and its tests are still in `src/lineup.rs`. Modelled on *The Battle Cats*' team setup: 10 roster units, each with 3 forms
(Base / Evolved / Alt); a 2×5 formation grid; 19 preset slots (3 unlocked at
the start); copy, paste, clear, auto-fill, and rename; plus a cannon, style,
and foundation loadout. Unit levels and unlocked slots come from **study
points** = Σ(Leitner box − 1) over all decks (level bonus = points/3, slot
bonus = points/10). **No game mode uses the team yet.**

## Hub controls (Modes screen; the bottom button bar is gone since 0.7.1)

| Input | Effect |
|---|---|
| A/D or ←/→ (hold) | Walk along the base (player x is clamped to 0.28 to 0.74 of the hub width) |
| Touch pads | Left, right, jump (the same pads as the climb) |
| J / L | Move the focus to the previous / next bell in screen order (wraps; never strikes) |
| K | Strike the focused bell |
| Space / W / ↑ / jump pad | Jump; under the Rift she leaps into it and that **starts the run** |
| E / Enter | Use the nearby station: altar → Decks; portal → start; achievement wall → Records; CRT (right of hub x 330) → Log; elsewhere → strike the selected bell |
| C at the altar | Chart a Current (seed): a panel at the top with the field, OK and Random tower; Esc or Back closes it |
| Tap a prompt chip | Same as E at that station (DECKS, JUMP IN, RECORDS, LOG); the altar's second chip charts a Current and shows the charted one |
| Click a mode bell | Strike it; clicking the Decks (5) or Roster (6) bell opens that screen right away |
| Click a rigging bell | Ring its own pitch |
| Click the portal, altar, wall or CRT | Same as interacting with them, from anywhere (no leap at the portal) |
| Esc or the top-left arrow chip | Back to Title |

Striking a mode bell sets the mode. The top banner shows "Mode · Best ·
Deck" and a one-line rule. Each bell plays one of 5 pentatonic chimes
(`bell_chime(i)` = `Chime(i % 5 + 1)`).

## Climb controls

A/D or ←/→ to move. Space/W/↑ to jump (press again in the air to double jump;
release early for a short hop). `Q` opens the quiz; Esc pauses (with Quit run).
On phones: ice touch pads along the bottom of the screen.
