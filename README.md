# OPEN 3 FRAMES — Orchard Apiary Tactics

[![make.fun competition](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/c/best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/fouroneadoa/open-three-frames-orchard-apiary/rank.svg)](https://make.fun/c/best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/fouroneadoa/open-three-frames-orchard-apiary/reward.svg)](https://make.fun/c/best-turn-based-tactics-game-20261213-1600)

A turn-based tactics game in a golden-afternoon orchard apiary. Six named
keepers hold five hives against Bruno Bear, Wasp Queen Vex and their raiders
for 14 turns.

**One rule, priced on every frame:** each opened hive frame gives **+12 honey**
and **+13% queen risk**. Open 3 frames: **72 + 36 = 108 honey, 39% the queen
leaves**. Smoke and close instead: **72 + 18 = 90 secured**, queen safe.
Bruno Bear reaches Hive-3 Thyme on a visible turn clock — smoke it first or
lose the 42 honey inside.

Score is always `banked honey × 20 + foes routed × 120 + hives held × 300`,
audited on screen from 3,120 to the 7,200 final ledger.

## Play

Open `game/index.html` in a desktop browser (static files, no network).
Click a keeper, then a tile to move or a foe to strike. Keys **1/2/3** choose
the price (smoke / open 1 / open 3), **B** smokes and banks, **Space** ends
the turn, **R** restarts, **Tab** cycles the four story frames
(`?shot=0..3` opens one directly).

## Layout

- `game/` — the static Canvas game (`index.html`, `src/art.js`,
  `src/scenes.js`, `src/main.js`)
- `screenshots/` — four 1280×800 frames of the game itself
- `main.ts` — Node 22 entry: copies `game/` + `screenshots/` to
  `MAKEFUN_OUTPUT_DIR` (else `OUT_DIR`) and writes `dossier.json`
- `vendor/makefun-game.ts` — the kit's dossier builder, unchanged

MIT licensed.
