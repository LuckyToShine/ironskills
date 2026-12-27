# The Singing Berg: lore canon

Status labels:

- Canon: decided by the author.
- Proposed: suggested to fill a gap. Treat as options until confirmed.
- Open: undecided. Ask, or offer two or three options.

## 1. Premise (Canon)

Yeti is stranded on the tip of an iceberg called the Singing Berg. Real icebergs hum when wind and water move through their fractures. This one gives off a quiet, steady tone across the frozen shelf. It sounds peaceful to a newcomer, but it is the sound of stasis.

### The four truths

1. The Tip (the Sanctuary). The hub is the calm peak above the waterline, under stars or a low sun. It holds the Rift, the expedition terminal, and the bells that choose the mode.
2. Preservation without healing. Ice keeps things but never mends them. The cold holds Yeti at the exact moment she arrived, so damage from a run is undone after every fall, but she can never die, age, or move on. This is the in-world reason for respawns and checkpoints.
3. The 90% below (the Submerged Engine). Almost all of the Berg's mass is hidden under the dark water. The "safe island" is only the tip of the mechanism that drives the tower's loop.
4. The lie of judgment. Early climbers treat the tower's rules and timers as a fair test. Late lore reveals that the Berg passes no moral judgment and gives no moral reward. It trades, records, grows, and repeats.

## 2. Yeti, the outsider (Canon)

Yeti does not belong on the Berg. Her purple robe and red boots break the Berg's six-tone glacial palette and mark her at once as someone from the outside world. Her ice-cold hair and slate-stone horns tie her silhouette to the frost without making her native to the Berg.

She carries a curved bow on her back (labelled "staff" in older versions of `src/yeti.rs`, drawn in the same `STONE_HI`/`STONE_MID`/`STONE_DARK` ramp as her horns). From the ruin shelf she looses frost arrows to strike distant bells on the arch. In the lore, the bow stands for Angelo Somers's line from *Effectivism 101* (`https://youtu.be/q-bQysV5J0s`): "You are the arrow, the bow, and the archer." Yeti is at once the tension gathered from study (the bow), the directed act of attention loosed upward into the currents (the arrow), and the agent choosing her aim (the archer).

In the code, Yeti is the default playable character (`src/yeti.rs`). Her horns and bow are slate stone in `src/yeti.rs` (decided in `plan.md`), and the lore now matches: a cliff-dweller's horns are rock (§2A). Her origin is Canon at its core (§2A: she is a *þurs*, a cliff-dweller), and so is the singer (§2A). The other details in §2A, including why she is called Yeti, are Proposed.

## 2A. Yeti's origin: the cliff-dweller

### The stanza (Canon)

The Old Icelandic rune poem gives the letter þ this verse:

> *Þurs er kvenna kvöl / ok kletta íbúi / ok varðrúnar verr.*
> "Thurs is the torment of women, and dweller in the cliffs, and husband of Varðrún."

Yeti is a *þurs*: one of the giants, a dweller in the cliffs. The game's title letter is her kind's name. She is not a visitor who happens to share the rune; the rune is about her.

### Stone, not rime (Proposed)

Norse myth splits the giants into the *bergrisar* (mountain or cliff giants) and the *hrímþursar* (rime giants). Yeti is of the cliffs, not the frost.

- This is why she is an outsider on the Berg even though she is a giant. She is kin to whatever lies under the water, but not the same kind. Stone among ice.
- Her horns are slate stone (Canon): a cliff-dweller's horns are rock. This matches `src/yeti.rs` and replaces the old "dark-brown" in §2, §8 and §10.
- Her hair was dark once. The frost took it on the long crossing of the shelf, before she reached the Berg. The Berg then kept her exactly as she arrived, so the ice-cold hair is the last change that will ever happen to her, unless she stays in the weave (§7A.6, Canon: her hair turns back to brown). This answers the hair half of §9 without breaking "preservation without healing".
- Word play to keep in mind, never to explain: Old Norse *berg* means rock or cliff. To a cliff-dweller, an ice-berg is a cliff made of the wrong thing.

### Why she came: the hum (Proposed)

To a newcomer the Berg's hum is peaceful (§1). To a *þurs* it is not a sound at all. It is a voice: one of her own kind, singing.

Yeti did not wash up on the Berg by accident. She left the cliffs and crossed the frozen shelf to find the singer. (Structural echo of a heroine who enters the structure "in search of the origin", reframed: Yeti is searching for a who, not a what. Nothing else from that game carries over.)

She reached the tip and, for the first time in her life, sang back. Her answering voice found the shelf's fractures and cracked it behind her. Nothing pushed her off the shelf; her own longing cut her off. The Berg held her. She has been looking for the singer ever since, climbing up because up is the only way the Berg lets her go. The singer was below the whole time (§7A).

- Intro (`Screen::Intro`): show it, never say it. Yeti opens her mouth, the song rings answer hers, and the crack runs out from under her feet. No caption.
- Replaces the earlier "the shelf cracked behind her", which was luck. Every turn in her story should come from something she chose.
- Built (2026-12-05): the caption "The shelf cracked behind her." is gone. From 27.5 s she sings back in silence: purple rings (`ROBE_HI`, her colour, not the Berg's) swell from her, a hairline crack runs from under her feet back to the split (`SING_SECS`, `CRACK_RUN` in `src/intro_art.rs`), then the shelf opens behind her. There is no cut between the crossing and the crack.

### The riddle: what she wants (Proposed)

- What she says she wants: to find the singer, her kin.
- What she wants underneath: a verdict. The cliffs judged her a monster before she had done anything (see "The poem as a verdict" below). Part of her climbs toward the Summit hoping it will finally say she is worth something.
- The trap: every card she trades for Energy grows the Berg and sinks the singer deeper (§3). The harder she searches upward, the further down her kin goes. She feeds the thing that keeps them apart, and she does it because she wants the verdict at the top.
- Her arc: from someone who needs a verdict to someone who can live without one. The Summit's rime face (§5, `plan.md` §8.4) is where she learns it will never come. Turning away from it is her first choice that isn't for a verdict.
- Never stated in game. Her pages can circle it ("They wrote a word for me in their books"); they never name it.

### Why she is called Yeti (Proposed)

"Yeti" is not her name. It is what the earlier expeditions wrote in their logbooks when they glimpsed a horned shape on the cliffs, before any of them came to the Berg: a word for the thing in the mountains that should not be there. When she finds the pages (`plan.md` §8.3), she finds herself in them, under that word.

Her own name is gone. She traded it early, one of the first things the Berg took for Energy, before she understood the bargain. Options:

- (a) Recommended: the name is never recovered. She answers to the outsiders' word because it is the only one left. It never gets explained in UI text.
- (b) The name thaws in the Dive, as the last thread she takes back (§7A, `plan.md` §6, "the payoff must be personal").
- (c) The poem's own giantess name, *Varðrún* ("ward-secret"), is the name she traded. Risk: the stanza makes Varðrún the giant's wife, so it reads as borrowed.
- (d) Chosen (Canon, 2026-12-05, with the singer's motive below): the name is the price of the ending. The singer kept her own name when she left the weave. In the Weave she offers Yeti her own name back: pulling her thread free returns the name (bad ending); staying in the weave means she stays "Yeti" for good, answering to a word strangers wrote about her (good ending). The good ending now costs her something, and the bad ending is the only thing she has ever been offered back. The name itself is never shown or spoken, in either ending. Fits (a) for the good ending and keeps (b)'s "payoff must be personal". In the Weave the offer is shown, not said: her name lies beside her braid as a word of frost glyphs (`░`), never readable. Built in the unreleased work on `main` (`NAME_GLYPHS`, `name_at` in `src/screens.rs`): staying lets the glyphs fade where they lie; pulling free carries them to her.

### The poem as a verdict (Proposed)

"Torment of women" is how the people who wrote the poem saw her kind. It is a verdict passed on the *þursar* from outside, before Yeti did anything at all.

This ties her to the lie of judgment (§1, truth 4). She came from a world that had already judged her, into a tower that pretends to judge. The Berg is the first place that never called her a monster. It also never called her anything else. It just took what she knew.

That is the trap from her side: the Berg's indifference feels like mercy to someone who has only ever been judged. The Dive (§7A) offers the real alternative. Not a better verdict, but no verdict, and a weave where she is a thread like everyone else.

### Her gear (Proposed)

- Red boots: expedition boots, the same crimson as the rigging ropes and bell cords. They belonged to the surveyor (§2B), the man who first wrote "Yeti" in a logbook. When his feet no longer fit in them he left them by the lantern on the ruin shelf and climbed on barefoot; she found them there, frozen to the stone, when she was stranded. The man who named her a monster is the one keeping her feet warm. Never explained; the player can put it together from his pages.
  - Built (2026-12-05): she is barefoot through the whole intro (`intro_art::before_the_berg` paints the boot pixels skin). The red boots appear on the first hub screen, after she has found them.
- Purple robe: from the outside world, not the Berg and not the expeditions. Whether it came from the cliffs or from a human hand is Open.
- The bow: cut on the cliffs, before the crossing. A *þurs* hunting from a ledge, aiming down. On the Berg she has to aim up, at bells. This flips her whole habit of attention, and it is what the archer triad (§2, §7A) works on.
- The bow's payoff: in the Weave she aims down again, for the first time since the cliffs. Where the arrow goes is the ending (§7A.5). Planted by her page "Up here I aim at bells. At home I aimed down."

### The singer: what the Berg is (Canon)

This closes §7's mythic hook and the bad ending (§7A.4) into one loop:

- The Singing Berg was once a *þurs* like Yeti. Long ago, a climber on an older Berg pulled her thread out of the Tapestry, drowned, and froze into this one (the bad ending, already canon).
- So the hum Yeti followed really was kin singing: a giant who chose to exist only for herself, now humming in stasis and waiting for the next climber.
- The rime faces at 100, 200 and 300 m (`plan.md` §8.4) are her face. Never state it in game.
- Her motive (Canon, 2026-12-05): vindication. She left the weave, kept her name, and has been alone in the ice ever since. She needs that choice to have been right. If another *þurs* makes it too, it was. So the song is bait, and the name is the hook: she lays Yeti's name beside the braid in frost glyphs (`░`), the one thing anyone has ever offered to give back, so that Yeti will pull free and prove her right. She would rather the Berg shatter (§7A.4) than be wrong.
- Her self-delusion: "I kept what was mine." Yeti's own rationalization in the bad ending is the same sentence (§7A.4).
- The good ending (§7A.3) releases her and proves her wrong, both at once: Yeti stays in the weave, and the giant under the water finally has someone of her own kind who didn't leave. Staying costs the singer her pride; that is the price on her side.
- The bad ending becomes a true cycle: Yeti becomes the next singer, and the next horned shape on some cliff will hear her.

This answers §9's "machine or sleeping *hrímþurs*": neither. The Berg is a drowned *þurs* who refused the weave. In game this is shown, never stated: no UI text, CRT line or page names the singer.

### Her memories (Canon, built)

Structural reference: hidden messages decoded over time. THORN version: Yeti's own memories are frozen into the tower alongside the expeditions' logbook pages (`plan.md` §8.3) and thaw the same way, through Recalled cards. The expedition pages are in "day N" format; hers are undated, because the cliffs had no days.

In the code (`src/logbook.rs`): 8 pages, one on the left end of each checkpoint ledge from 40 m to 320 m, the same in every Current. Even pages are the expeditions', odd pages are Yeti's. Standing on a page files it to the CRT's Log (E at the CRT, right of the achievement wall). A found page starts frosted (`░`, spaces kept); each Recalled card (a Box 1 card answered right) thaws 6 more letters of the first page that still has frost. The save keeps one byte per page (`pages`).

Tone samples (pages 1, 3, 5 and 7 use four of them; rewrite freely in `src/logbook.rs`):

- "The cliff was warm in the afternoon. Stone keeps the sun. Ice doesn't."
- "They wrote a word for me in their books. I learned to answer to it."
- "Across the shelf, someone was singing. Nobody sings out here."
- "I told it my name for a little Energy. I thought I'd ask for it back."
- "My hair was dark when I left."
- "Up here I aim at bells. At home I aimed down."
- "Stone keeps the sun. Ice doesn't. I keep complaining." (Proposed: a little dry humour. The Berg needs one or two small human moments, or the cold stops registering. It repeats page 1's middle, so if used it replaces page 1: "The cliff was warm in the afternoon. Stone keeps the sun. Ice doesn't. I keep complaining.")
- "I sang back. I'd never done that before." (Proposed: pairs with the intro crack.)

Rules: one or two short lines, first person, never names the Berg or the singer, never explains. Never reuse ScourgeBringer's names, beats or lines (§8).

The even pages are one writer's (Proposed, §2B), so the eight pages read as two halves of one story that never meet: hers undated, his counted in days.

Built (2026-12-05): `src/logbook.rs` now puts her pages first. Pages 1, 3, 5, 7 (40, 120, 200, 280 m) are hers; pages 2, 4, 6, 8 (80, 160, 240, 320 m) are the surveyor's. Before this the code had it backwards (index 0 was an expedition page). Saved thaw progress is per page and counts letters, so old saves keep their progress against the new text.

## 2B. The surveyor: the even pages (Proposed)

The even pages (80, 160, 240 and 320 m) belong to one unnamed man from an earlier expedition. His arc runs the same way as Yeti's: he starts out measuring and ends up trading. He is the one who saw her on the cliffs and wrote the word "Yeti". He came to the Berg later, climbed, traded, and froze. Yeti arrived long after and found his boots by the lantern, where he left them.

He is not a villain. He named her because naming things was his job and because a word made her smaller and safer. His pages should be decent, careful, a little funny, and frightened only at the end.

Rules: "Day N" format, one to three short lines, never names Yeti except through the one word he gave her, never names the Berg or the singer, never explains the water or the hum (§3).

The water (Canon, 2026-12-05): he may record the rising water as a measurement, because measuring is who he is. He never explains its cause, never ties it to the bargain, and never says what it means. Draft: "Day 52. Water at the third step when we came. First step now. Measured twice."

Drafts (rewrite freely in `src/logbook.rs`):

| Page | Ledge | Text | What it does |
| :--- | :--- | :--- | :--- |
| 2 | 80 m | "Day 6. Cliff face, 212 paces. Ledge, 40. Wind from the north. If I write it down, it stays where it is." | Who he is: a man who trusts measurement. The last line is his creed, and the Berg is a place where things stay where they are forever. |
| 4 | 160 m | "Day 11. Something horned on the high ledge, watching us pass. Nobody had a word for it, so I wrote one down. Yeti. It will do." | The naming. Pairs with her page "They wrote a word for me in their books." |
| 6 | 240 m | "Day 40. It asked for my mother's face. I said no for three days. The Energy lasted a week." | His compromise: the thing he swore he wouldn't trade. Shows the bargain without explaining it. |
| 8 | 320 m | "Day 58. My feet won't go back in the boots. Leaving them by the lantern for whoever comes next. They're good boots." | His end, and the boots' origin. The last sentence is the kindest line in the logbook, written to her without his knowing. |

Supporting changes (Proposed):

- A barefoot frozen climber. One fixed climber sits in the ice just above the 320 m ledge in every Current, barefoot, with a piton and a closed logbook: he went on after page 8 and got no further. The other frozen climbers stay seeded (§5). Never labelled.
  - Built (2026-12-05): `SURVEYOR` in `src/game.rs`, column 4, row 330, the same in every Current. His sprite (`build_surveyor_pixels` in `src/tower_art.rs`) has the same outline as the others, with frost-white bare toes and a closed logbook on his knees. The ordinary climbers now wear dark boots, so his bare feet stand out. Seeded climbers keep 20 rows clear of him.
- He never appears in the Weave as a figure. His thread is the one crimson strand in the Tapestry that isn't hers, near her braid: the boots' colour, woven in. Not built: the 0.7.0 Tapestry has many crimson strands, and none is marked as his.
- Old samples from `plan.md` §8.3 ("Day 3. The cut on my palm…", "Day 9. We charted the east current…", "Day 31. I answered everything…", "Day 40. There is no one at the top…"): retired from `src/logbook.rs` (2026-12-05). The CRT's first-visit lines are controls help, so they did not go there.
- Page 8 and the closed logbook: he writes page 8 by the lantern, then climbs barefoot. It is found on the 320 m ledge because he tore it out there, the last thing he left for whoever came next. His logbook in the ice is closed and one page short. Never explained.

## 3. The bargain, and progression on the Berg itself (Canon)

THORN has no skill tree. The study loop and the visual progression are both part of the Berg's trap.

The Berg offers Energy in exchange for knowledge of the outside world. Every flashcard Yeti answers gives the Berg a piece of what she knows, and the Energy lets her keep climbing.

The more Yeti studies, the bigger the Berg grows, freezing new crystalline facets and jagged spires onto the visible peak. Each spire makes the peak look grander and sharper above the surface. It also weighs the Berg down and sinks its hidden mass deeper into the dark water, so her studying is what keeps her a prisoner.

Feedback (built): as spires accumulate, the Berg's hum deepens in pitch and the waterline creeps closer to the ledge. Never explain this cost in UI text; let the water and the hum say it.

## 4. The bells (Canon)

The golden bells keep their sprites, red cords, and highlight circles. In the code, the 7 mode bells hang in a row from a crimson rope between two ice towers, tied once where it crosses the peak. From left to right they are Decks, Summit, 5 MIN, 10 MIN, 15 MIN, Endless, and Team (labelled Roster in the unreleased work on `main`). The 11 decorative bells hang from four sagging red expedition ropes strung between the outer crags, with gold knots where the ropes are tied.

In the lore, earlier expeditions strung the lines and hung the bells to mark the different "currents", the rules for ascending the tower.

## 5. Tree to Berg mapping

The hub art is built in `src/hub_art.rs`. Each row maps an element of the old Chiming Tree hub to its Berg version.

| Old tree element | Singing Berg version | Status in the code |
| :--- | :--- | :--- |
| Green tree trunk and branches | Asymmetric glacial massif: leaning horn-shaped main peak, left shoulder, right calved slab, back terrace, outer sea-stacks, two inner ice towers, and icicles (the ice arch of v0.6.11 is gone on `main`) | Built |
| Spires grow with study / milestones | New frozen spires appear as Yeti studies and hits milestones, growing the Berg and weighing it down | Built (`Save::spires()`, 0 to 6 spires in `src/hub_art.rs`) |
| Golden bells on red cords from branches | 7 mode bells on a rope between two ice towers; 11 decorative bells on 4 sagging red rigging ropes (gold knots) between outer crags | Built |
| Central starry diamond portal | The Rift: frost-crusted diamond portal forming the bowl of a carved, glowing þ rune (stem at `x≈188`) | Built |
| Stone-brick pedestals | Half-frozen ruin shelf: weathered masonry with drifted snow and icicles just above the waterline | Built |
| Crimson ground | Dark abyssal waterline (row 229): snow-and-ice crust, ripples, a faint dithered submerged hull (the 90% below), and a broken reflection of the rune | Built |
| Purple ruins backdrop | Midnight sky, S-curve aurora, two ridges of distant glacial mountains, snow pines, snowfall, and stars | Built |
| Title screen: monolith, laser, rocks, ruins | Distant view of the Berg rising out of rolling fog under the stars | Built (`assets/title/*.svg`) |
| Hidden endgame layer | The Submerged Shelf (the Dive): refusing the tower's final "judgment" lets Yeti dive below into the Submerged Tapestry (§7A) | Cutscene and Weave built (`Screen::Dive`, `Screen::Weave`: walk to her braid, draw the bow down at the bell at the keel to stay or up her braid to pull free; no prompt; Dive 3 captions, stay none, pull-free 3). Descent level, ending art and the all-pages trigger built in the unreleased work on `main` |
| Waterline creeps up and hum deepens | Feedback as spires accumulate (`ceil(spires / 2)` px up to 3 px; `sound::Hum` deepens one semitone per spire) | Built |
| Sleeping Elder (wakes when near) | Removed; replaced by the achievement wall at `(298, 178)` on the right ruin shelf. Its 9 medallions light from `Save::achievements()`; the Memory row fades when cards slip under | Built |
| (new) Frozen logbook pages | 8 pages on the checkpoint ledges, thawed by Recalled cards, read at the CRT's Log | Built |
| (new) Rime faces | The singer's face carved into the shaft at 100, 200 and 300 m; the eyes follow Yeti | Built |
| (new) Frozen climbers | Earlier climbers frozen in the crevasse ice with piton, pennant and dark boots, one every 60 to 100 m, seeded per Current; plus the surveyor, barefoot with his closed logbook, fixed just above the 320 m ledge (§2B) | Built |
| (new) Expedition roster | Ten portraits of the frozen climbers that clear of frost as study points rise (`plan.md` §8.8, option b). Numbered, never named; cosmetic only | Built in the unreleased work on `main` (`Screen::Roster`), replacing Team Setup; its fiction is Open |
| Green-screen CRT terminal | Stays a green-screen terminal: the expedition's log machine | Canon; built |
| Campfire | Expedition lantern at `(280, 184)` | Built |
| Sap drips | Meltwater drips from the stone spouts (`melt_drip`) | Built |
| Green canopy spores | Rime motes drifting upward in the hum (`screens.rs`) | Built |
| Altar motes (left station) | Frost sparks over the Decks altar | Built |
| (new) Introduction | Yeti on the cliffs, the crossing of the frozen shelf barefoot, her song back cracking the shelf (§2A), with the singer's song on web (§8A) | Built (`Screen::Intro`, `src/intro_art.rs`; song streamed by `web/bridge.js`, web only; 7 captions, none on the crack) |
| (new) Achievement wall panel | The wall's 9 medallions, one plain line each | Built (`Screen::Records`) |
| (new) CRT log | Last 12 runs (tap for the full Current) and the logbook pages; the ticker prints the last run and the page it thawed | Built (`Screen::Log`) |
| (new) Tally marks | The study count scratched on the left ruin block, groups of five, capped at 50 | Built (`draw_tallies`) |
| (new) Bell ledges | A frozen bell on about 1 in 3 checkpoint ledges; striking it asks Box 1 cards for double Energy | Built (`game::bell_band`) |
| (new) Bells that record | 11 rigging bells each pitched (pentatonic, two octaves); a new best rings along them; a sunken bell tolls on a new spire and when the Dive is offered; it rests at the keel, seen only in the Dive and the Weave, where every thread ends on it | Built |
| (new) The Berg breathes | The water sways below the ice crust; the carved þ pulses on the hum's 8 s loop (two breaths); the hum fades in and out with the hub | Built (Settings > Effects) |

## 6. Tying the study loop to the lore

- Energy for knowledge (Canon): climbing costs Energy. Answering flashcards trades knowledge of the outside world to the Berg for Energy, and it feeds the Berg's growth.
- Memory vs. stasis (Canon, built): the Berg preserves the body, not the mind. Cards Yeti misses sink back to Box 1 and have "Slipped under" (the quiz and results screen use these words) until she recalls them again, which matches how Leitner boxes work.
- The terminal records runs (built): after each run the CRT prints one green line, `CURRENT 81234. 212 M. LOGGED.` (last 6 digits of the Current), and then the logbook page that thawed. Before any run is logged it prints first-visit help. The Log (`Screen::Log`) keeps the last 12 runs; tapping a line shows its full Current.
- Seeds as currents (Canon, built): seeds are labelled Currents on the hub, the climb HUD and the results screen. A seed always produces the same tower. In the lore, a seed is a current that an earlier expedition charted.

## 7. Name and symbol

The title is THORN, also styled þorn, after the Icelandic letter þ (thorn), which comes from the rune *þurs*. It should read as glacial and Nordic, never botanical.

Mythic hook (Canon): the Old Icelandic rune poem calls *þurs* "dweller in the cliffs," and in Norse myth the *hrímþursar* are the rime-giants. Yeti is a *þurs* of the cliffs, and the Submerged Engine is the singer: a *þurs* who drowned after leaving the weave and froze into the Berg (§2A, §7A.4).

The logo is the glowing ice þorn wordmark: 256×128 in `src/title.rs` (title menu) and the 128×128 þ in `src/logo.rs` (window icon; `assets/logo.png` is its favicon export).

Built: a deeply carved, glowing þ rune is cut into the main peak (the stem is `x` 184 to 193 and `y` 64 to 204, and both bars run into the portal's frame). The Rift forms its bowl, and its reflection shimmers in the dark water below.

## 7A. Endgame revelation: the Submerged Tapestry (Canon)

Philosophical anchors: Angelo Somers's *"Life isn't meaningless, the question is."* (`https://youtu.be/UGwLUcqBzd8`) and *"The philosophy that brought me back to life: effectivism 101"* (`https://youtu.be/q-bQysV5J0s`).

### 1. The wrong question above the waterline

Above the waterline, climbers treat the 300 m Summit and its timers as a tribunal. They climb to earn a verdict that justifies why they are there. Asking *"What is the meaning of the climb?"* keeps them stuck, because it frames existence as a solitary test waiting for an outside judge. The Berg passes no judgment because there is no external verdict to win.

### 2. The perspectival inversion and the archer triad (the Dive)

Refusing the Summit's false judgment and diving below row 0 flips the perspective from inward (*hetelic*: "what does the tower make of me?") to outward (*autotelic / Effectivist*: "what does my action touch, and what fabric am I part of?").

As Somers puts it: "You are the arrow, the bow, and the archer." Her curved bow is the tension held by the structure of reality and memory, her arrow is each act of attention she sends outward, and she is the archer aligning both.

Beneath the dark water, the 90% Submerged Engine that looked like her prison holds a vast, luminous Tapestry in its deep ice, woven from every act of attention that ever passed through the Berg:

- Each thread is one lived moment: a recalled flashcard, a fall survived, a piton driven into a ledge, a bell struck by an arrow in the cold.
- Yeti's string braids her threads together in her outsider colors, foreign purple and crimson running warm through the six glacial blues.
- The previous explorers' strings interweave with hers. Every charted Current (seed), every red rigging rope and golden bell above the peak, every tally mark and frozen logbook page was left by climbers who investigated the Berg before her. Their work holds up the ledges she climbed.
- The world beyond and the player form the widest warp of the weave. The knowledge traded through the decks (languages, science, history, math) comes from millions of human lives outside the Berg, carried in by the player who is studying and remembering on the other side of the screen.

Built in the unreleased work on `main`: the way down is playable. After the cutscene Yeti descends 60 rows of ledges from row 0 to the keel, short of Energy, and each right answer there thaws a logbook page and feeds the Berg nothing (`Game::descent`). The Tapestry deepens with her: a few glacial-blue threads, then gold, crimson and cobalt braids, then seven colours knotted together with faces in the weft. The six-tone palette holds above the waterline only (§8).

### 3. Good ending: Matterness (staying in the weave)

The Berg kept everything Yeti traded and braided it into the whole. When she sees the Tapestry at the bottom of the iceberg (as if looking through everyone else's eyes across time, just not all at once), Yeti understands that she was never climbing alone. Her struggle, the earlier explorers' unfinished charts, and the player's real-world learning all matter because each thread holds tension for the others.

She is the arrow, the bow, and the archer within something larger than herself. Recognizing that breaks the stasis of the singing hum without erasing a single thread.

The cost (Proposed, name option (d) in §2A): staying means she never gets her name back. She stays "Yeti", the surveyor's word (§2B), for good. The good ending is not a reward; it is a choice to live without the verdict and without the name. That cost is what makes it a choice and not a prize.

Ending art, built in the unreleased work on `main`: the Tapestry lights from the bell upward, the view rises to the waterline, and motes leave the threads and turn to ice as they cross it.

### 4. Bad ending: hetelic severance (the unweaving and the new Berg)

If Yeti rejects the Tapestry, demanding to exist purely for herself and pulling her purple-and-crimson string out of the weave so she can leave the iceberg behind, the tension that holds the pattern together snaps.

- The unweaving. As her thread is ripped free, the interwoven strings of the previous explorers and the traded memories unravel. Without the Tapestry's tension, the 90% Submerged Engine fractures and the entire glacial structure of the Singing Berg shatters and collapses into the sea.
- The drowning. Yeti escapes the collapsing ice into the open ocean, untethered from the explorers, the player, and the fabric that gave her direction. Alone in the freezing abyssal water, she drowns.
- The new Berg. In the cold dark, preservation without healing takes hold one last time. Her isolated soul freezes around the hollow void where her severed thread used to be, crystallizing into a new Singing Berg that rises to the surface, humming in stasis and waiting for the next climber.
- The temptation (Canon, 2026-12-05, with the singer's motive in §2A): she does not pull free out of plain selfishness. The singer offers her name back as frost glyphs beside the braid, the only thing anyone has ever offered to return to her (§2A, option (d)), because Yeti pulling free would prove the singer right. Her rationalization is the singer's own: "I kept what was mine." The bad ending should look like the reasonable choice right up until it isn't.

Ending art, built in the unreleased work on `main`: the threads go dark, the Berg cracks, breaks into seven pieces and sinks, and in the open water after it the rime closes round her.

### 5. The aim: how the choice is made

The geometry (Canon, 2026-12-05): the sunken bell has sunk all the way to the keel, below where Yeti stands in the Weave; every spire she earned pushed it deeper (§3). Every thread in the Tapestry hangs down to the bell's crown. Her braid starts at the bell and rises up through the hull toward the tip. So down means the bell, and up means her braid and the climb: up is the habit the Berg taught her (bells, the Summit, the verdict), down is her habit from the cliffs.

The bow (Canon, built 2026-12-05): in the Weave the ending is chosen with the bow, not a menu.

- Stay: for the first time since the cliffs, she aims down (§2A, "Her gear") and looses the arrow at the sunken bell. It tolls once.
- Pull free: she aims up, along her own braid toward the tip, and cuts it.
- The player holds the draw as long as they like. No prompt explains which target means what; the bell has tolled at every spire and every Dive offer, and the braid is hers. Let the silence before the release run long.
- Never stated: no line in either ending says "arrow, bow and archer", "you were never alone", "Matterness", "hetelic" or "autotelic". Those words are for this file only (§8).

Built (2026-12-05): the bell sits at the keel of the deep art (`SUNKEN_BELL` in `src/hub_art.rs`, deep row 228, below the Weave row 110) and the hub no longer shows it; the threads end on its crown and her braid runs from it to the top of the deep. The `[S] STAY [W] PULL FREE` prompt is gone. The bow (`Weave::step` in `src/screens.rs`): at the braid, hold S/Down (or the lower half of the screen) to draw down at the bell, hold W/Up (or the upper half) to draw up her braid; K/Space/Enter hold the draw in the last aim. She cannot walk while drawing. Letting go after 0.25 s (`DRAW_MIN`) looses the arrow; a shorter tap does nothing, and the draw can be held forever. A faint dotted aim line brightens over 0.8 s (`DRAW_FULL`). The arrow flies 0.6 s (`FLIGHT_SECS`); the bell tolls once on a hit, and the ending starts. Pulling free has no toll.

Captions (Canon, built 2026-12-05): the Dive has three ("Most of the Berg was always down here." / "Its ice is full of threads." / "Some of them are hers."). Staying has none. Pulling free has three ("She pulls her thread free." / "She has her name back." / "There is no one left to say it.").

### 6. The Berg remembers (Proposed)

The choice should leave a mark, or it isn't a choice. Study data (boxes, bests, spires) is never touched. One small permanent change in the hub is enough, kept as one byte in the save:

- After the first stay (Canon, 2026-12-05): Yeti's hair turns back to brown. The frost took its colour on the crossing (§2A) and the Berg's stasis kept it ice-cold; staying breaks the stasis, and the first thing that changes is the last thing that did. Built in the unreleased work on `main`: `MARK_STAYED`, `yeti::thawed_hair`, everywhere she appears after the choice. The intro's hair before the frost is now the same brown (`yeti::HAIR_BROWN`).
- After the first pull-free (Proposed, unchanged): the rime faces at 100, 200 and 300 m grow slate horns. The next singer has her face. Built in the unreleased work on `main` (`MARK_PULLED`, `build_horned_rime_face_pixels`); still Proposed until the author confirms it.
- The Dive stays repeatable, but the hub keeps the first choice. A later choice can add the other mark; nothing is ever erased.

The author has reversed the old "no save change" decision (`plan.md`, Decisions taken): the choice leaves a mark. Built in the unreleased work on `main` as one save field, `mark`. The released v0.6.11 still saves nothing.

## 8. Tone and art direction

- Mood: still and cold, beautiful but uneasy. Stark rather than lush. Lonely and patient, with a slow horror that is only implied. In the Dive that gives way either to quiet awe when the shared Tapestry comes into view (good ending) or to the cold dread of total collapse and a reborn cycle (bad ending).
- Berg palette (locked, built): six glacial tones, `#8CFBFF` (frost spark), `#24E1FF`, `#09B0E0`, `#0773B3`, `#0F3A73`, and `#211C2E` (void sky and water). Outline `#161221`, slate-blue stone. Gold (bells, knots) and crimson (ropes, cords) are the Berg's only warm accents, so interactive elements read at a glance. Below the waterline the Tapestry has its own seven thread colours (in the unreleased work on `main`; not yet confirmed as Canon).
- Yeti's outsider palette: purple robe and red boots, deliberately foreign against the Berg's locked glacial tones. Ice-cold hair (taken by frost on the crossing). Horns and bow in slate stone (`STONE_HI`/`STONE_MID`/`STONE_DARK` in `src/yeti.rs`): cliff rock, not ice, so even her neutral tones belong to somewhere else.
- The singer: never drawn as a figure. It shows only as the hum, the submerged hull and the rime faces. Keep the faces stony and patient, not monstrous.
- Pixel rules: crisp 1-px outlines, hard edges, no anti-aliasing, Bayer-dithered shading, nearest-neighbour scaling, 480×270 hub canvas.
- Writing voice: short, plain, and sparse. Avoid epic fantasy bombast, and don't over-explain the mystery.
- Cause, not luck (Proposed): every turn in Yeti's story comes from something she or someone else chose. No crack, storm or accident rescues or strands her by chance.
- Light against the cold (Proposed): one or two small human moments per thread: a dry joke on a page, a tally scratched out and redone, the surveyor's "They're good boots." Darkness reads only next to warmth.
- Essay words stay here (Proposed): §7A's philosophy is design guidance. It never appears on screen; the endings say less than the pages do.
- Don'ts: vines, roses, leaves, sap, spores, fire-and-brimstone. (The background snow pines are part of the shipped art and stay.) Never reuse *ScourgeBringer*'s names, characters, or story beats; its hub was only a structural reference. Banned names include Kyhra, the Scourge, Judges, Guardians, Judge Blood, Blood Favors, the Chiming Tree, GARO, stelae and the Roots of Chaos.

## 8A. The singer's song (Canon)

The Berg's hum is the singer (§2A) singing. On the tip it is a quiet, steady tone (§1, the synthesized `sound::Hum`). Below the waterline it is a song.

- Track: `assets/music/RestYouSingingGiant.mp3` in `~/thorn` (8:45, stereo, 256 kb/s, -12.7 LUFS). Rendered by `~/obsidian/me/Thorn/make_hum.sh` from "The Winter Cold" by Rest You Sleeping Giant.
- In the fiction it is what Yeti heard from the cliffs and followed across the shelf: kin, slowed and drowned. The deep slowed chords are the giant under the water. The faint octave-up layer that drifts in and out is a voice that remembers being a *þurs* on the cliffs. The slow filter sweeps are the dark water opening and closing over it.
- Use (Canon, built on web): it plays in the **introduction cutscene** (`Screen::Intro`), the first thing the player sees: Yeti on the cliffs hears the song, follows it across the frozen shelf, and is stranded on the tip. What the cutscene shows beyond the song is Proposed (it follows §2A "Why she came"). On the tip the song stays the synthesized hum, and the Dive stays silent (not true in the code yet: the Dive and the Weave still play the muffled run music; only the descent is silent). `web/bridge.js` streams it from an `<audio>` element on web only; desktop stays silent so quad-snd never decodes it. Never caption or name it in game.
- Licence: cleared by the author (2026-11-25). The track ships in the repo from 0.6.3.

## 9. Open questions

- Yeti's origin: answered at its core (§2A, Canon: a *þurs*, a cliff-dweller). Slate-stone horns and the singer are Canon. Proposed answers in §2A for her frost-taken hair, the name "Yeti", her lost true name, and her gear. Still Open: where the purple robe came from. The name option is (d), the name as the price of the ending (Canon, 2026-12-05).
- Why the Berg wants knowledge: resolved at the narrative level by §7A (it braids traded memories, charted currents, and the player's real-world study into the Submerged Tapestry), and what the Berg is is answered by the singer (§2A, Canon): a drowned *þurs*, not a machine.
- Right station replacement: answered. The right shelf splits at hub x 330: the achievement wall (E opens Records; Team Setup, the Roster in the unreleased work on `main`, stays on bell 6 and the title menu) and the CRT (E opens the Log).
- The final judgment and the Dive: the revelation is canon (§7A: the Submerged Tapestry of Yeti, the previous explorers, and the player/world). The trigger is built: Summit top, then the Dive button on Results (option B in `plan.md` §6), as a 28 s cutscene. After the cutscene the Weave is playable: Yeti walks to her braid, then stays (good ending, §7A.3) or pulls her thread free (bad ending, §7A.4); in the released v0.6.11 the endings are dialogue only, and the Dive is repeatable after every Summit top with no save change. The bow aim is built (§7A.5). Built in the unreleased work on `main`, none of it confirmed here yet except the stay mark (Canon, §7A.6): a playable descent between the cutscene and the Weave, ending art, the option C trigger (all pages thawed, followed from the Log) next to option B, and the save field for both marks.
- The roster (Open, `plan.md` §8.8): option (b), the expedition roster, is built in the unreleased work on `main` with numbers in place of names. Still Open: whether the frozen climbers are ever named. `plan.md` recommends never, and §2B keeps the surveyor unnamed.
- The surveyor (§2B, Proposed): built on 2026-12-05. The even pages are one writer's, and he sits barefoot just above the 320 m ledge. Still to confirm: whether both become Canon.
- Time of day: does the tip stay starlit under the aurora forever, or does the light shift?

## 10. AI image-prompt template

> 16-bit pixel art, 480×270, side view. An asymmetric glacial iceberg massif with a leaning horn-like peak rising from dark, still abyssal water under a night sky with an S-curve aurora. A crimson rope strung between two ice towers, tied once at the peak, carries golden bells; sagging red expedition ropes between outer crags hold more bells. A glowing carved þ rune is cut into the ice, its bowl a dark diamond-shaped rift with faint stars inside. The faint silhouette of the submerged hull shows beneath the waterline, with the rune reflected in the water. A half-frozen stone ruin shelf just above the waterline holds a small lantern and a green-screen terminal. Standing on the shelf is Yeti, a lone climber in a purple robe and red boots with ice-cold hair, a curved slate-stone bow on her back, and slate-stone horns. Palette for the Berg strictly #8CFBFF #24E1FF #09B0E0 #0773B3 #0F3A73 #211C2E, plus gold and crimson accents; Yeti's purple robe and red boots stand out as foreign colors, and her grey stone horns read as rock against the ice. 1-px dark outlines, hard edges, no anti-aliasing, Bayer-dithered shading. Quiet, still, slightly ominous.

Add `{N} additional crystalline spires` and `waterline {higher / closer to the ledge}` to show later progression states.
