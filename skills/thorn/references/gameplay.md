# Gameplay — what is built (v0.6.5)

All numbers are from the source. Units: 1 tile = 1 m = 16 px. The world is
y-up (row 0 is the floor).

## Screen flow

`Title` → (PLAY) → `Intro` → `Tutorial`, if the intro is set to play, else
`Modes` (the hub) → `Climb` → `Results` → (after a Summit top, the **Dive**
button) `Dive` → `Weave` (walk to her braid; S stays, W pulls free; an
ending plays) → hub. From the hub's CRT: `Log`; from the wall: `Records`.
`Intro` is 8 dialogue lines over 37 s with pixel art (`src/intro_art.rs`) and, on web, the singer's song; skippable after 1 s.
Also reachable: `Decks` → `Loaded`, `Settings`, `Lineup` (Team
Setup).

**Title screen:** starts in a "PRESS ANY BUTTON" state, then shows a menu
(PLAY, DECKS, TEAM SETUP, SETTINGS) with a sound toggle (♪) and a
FULLSCREEN button. Its backdrop is a distant view of the Singing Berg (the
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
  1 in 3 checkpoint ledges (right end, bands 0 to 7, up to 320 m). Standing
  there strikes it once per run and opens the quiz as an offer
  (`QuizPanel::open_offer`): only Box 1 cards (normal picks if none), and
  each right answer pays its gain twice.
- HUD: a lightning bar in the top left. It blinks under 20%, and shows
  "OUT OF ENERGY!" at 0.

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
- Each rise is 2–4 rows. The widest safe gap is 5, 4, or 3 columns for a rise
  of 2, 3, or 4. Platforms are 4–7 wide at the bottom and 2–4 wide from 300 m.
  Thorns appear from 20 m and get more frequent with height.
- `tests/reachability.rs`: a bot using the real physics climbs every platform
  pair up to 300 m on 1000 seeds. Any change to physics or the tower must keep
  this passing.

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
- Multiple-choice questions have up to 4 options (click, or keys 1–4). Typed
  questions use an HTML text field on the web. Answers are checked
  case-insensitively, with spaces trimmed and collapsed.
- After each answer, feedback shows for 2 s (skip it with click, Space, or
  Enter).
- Question order uses Leitner boxes 1–5 (weights 16/8/4/2/1) and never repeats
  the same question twice in a row. A missed question goes back to box 1.
- Wrong options come from the deck's own wrong answers first, then from other
  questions' answers.
- Formats: `.txt` (`Q:` with `*` for correct, `-` for wrong, `=` for typed
  answers separated by `|`, plus `q :: a` and tab shortcuts), `.xml`
  (`<deck><q type="choice|typed">`), `.csv`/`.tsv` (term, definition, and an
  optional "typed" column; Quizlet exports work). Math markup is supported, plus plain notation:
  `(a)/(b)`, `x^(n+1)`, `F_(net)`, `raiz(x)`, `raiz n de (x)`, `lim (x->a)`, `->`.
- **Explanations (0.6.1):** `E:` lines in `.txt` (`<explanation>` in `.xml`, an
  optional column in `.csv`/`.tsv`). On a wrong answer, the Explanation
  button or `E` shows it (pausing the feedback timer), or "No Explanation."
  for 2 s.
- A missed card shows "Slipped under"; a right answer to a Box 1 card shows
  "Recalled! +energy" (others "Correct! +energy"). Results is a green CRT
  printout (CURRENT, MODE, HEIGHT, TIME, BEST, CARDS, then "NEW BEST.
  RECORDED." or "LOGGED.") and lists missed cards under "SLIPPED UNDER:".
- Built-in examples: *Biology Basics* (txt), *World Capitals* (xml),
  *spanish.tsv*.

## Saves (`src/save.rs`)

- Stored in the browser's localStorage under the key `thorn_save` (desktop:
  `~/.local/share/thorn/thorn_save.json`). JSON, version 1.
- Each deck is saved separately: hash, title, file name, text, Leitner boxes,
  and bests (`summit_secs`, `time_attack_m[3]`, `endless_m`). One corrupt
  deck is dropped without losing the others.
- Settings: `fall`, `volume`, `character`, `intro_replay`
  (Never / Once / Always).
- The Team lineup is a separate key, `thorn_lineup`.
- **Derived progress (no stored fields):** `study_points()` = Σ(box − 1);
  `spires()` = study milestones passed (`SPIRE_STUDY_POINTS` 10, 25, 50, 100,
  200) + 1 once any deck has a Summit time, max 6; `achievements()` = 9
  medallions (3 Memory from Leitner boxes, so they can fade; 3 Summit times;
  3 Endurance bests). The wall lights the earned ones (0.6.3).
- **Logbook pages (0.6.3):** save key `pages`, 8 bytes (0 = not
  found, else 1 + thaw steps). Page k sits on the left end of the checkpoint
  ledge of band k (40 to 320 m); standing there files it. A Recalled card
  (Box 1 answered right) thaws 6 letters of the first page with frost. Read
  them in the Log (E at the CRT).
- **Run log (0.6.5):** save key `runs`, the last 12 preformatted lines
  (`C 081234  SUMMIT  300 M  05:12`), newest first, shown above the pages
  in the Log. Filed by `Save::log_run` in `finish_run`.
- A save the game can't read is copied to `thorn_save_unreadable` (lineup:
  `thorn_lineup_unreadable`) before anything is written.

## Tutorial (`src/tutorial.rs`)

One fixed room. The steps are Move → DoubleJump → EnergyDrain → StudyRefill →
Checkpoint → Complete. It uses the real physics, Energy, and quiz panel, with
its own small deck ("THORN Introduction"), and never touches the player's
saves. You can replay it from Settings.

## Character

**Yeti** is the only character (`src/yeti.rs`): purple robe, red boots, frost
hair, slate-stone horns and bow. 12-frame run with flowing hair, tucked jump
and fall poses; she walks when out of Energy. The Character screen, the `C` key and the
drone were removed in 0.6.0; saves that picked another character load as
Yeti. Her lore is in `lore.md` §2 and §2A.

## Team Setup (`src/lineup.rs`)

Modelled on *The Battle Cats*' team setup: 10 roster units, each with 3 forms
(Base / Evolved / Alt); a 2×5 formation grid; 19 preset slots (3 unlocked at
the start); copy, paste, clear, auto-fill, and rename; plus a cannon, style,
and foundation loadout. Unit levels and unlocked slots come from **study
points** = Σ(Leitner box − 1) over all decks (level bonus = points/3, slot
bonus = points/10). **No game mode uses the team yet.**

## Hub controls (Modes screen, today)

| Input | Effect |
|---|---|
| A/D or ←/→ (hold) | Walk along the base (player x is clamped to 0.28–0.74 of the hub width) |
| J / L | Move the focus to the previous / next bell in screen order (wraps; never strikes) |
| K | Strike the focused bell |
| Space / W / ↑ | Jump; W, ↑, or the jump button at the portal **starts the run** |
| E / Enter | Use the nearby station: altar → Decks; portal → start; achievement wall → Records; CRT (right of hub x 330) → Log; elsewhere → strike the selected bell |
| Top action diamond | Slash: strike the bell nearest the player by x |
| Right action diamond | Fire a bolt that homes in on the selected bell |
| Click a bell | Strike it; clicking the Decks (5) or Team (6) bell opens that screen right away |
| Click the portal, altar, wall or CRT | Same as interacting with them |
| Esc or the top-left button | Back to Title |
| Bottom bar | Random Current / enter a Current; Back / Team / Start |

Striking a mode bell sets the mode. The top banner shows "Mode · Best ·
Deck" and a one-line rule. Each bell plays one of 5 pentatonic chimes
(`bell_chime(i)` = `Chime(i % 5 + 1)`).

## Climb controls

A/D or ←/→ to move. Space/W/↑ to jump (press again in the air to double jump;
release early for a short hop). `Q` opens the quiz; Esc pauses (with Quit run).
On phones: 1-bit touch pads along the bottom of the screen.
