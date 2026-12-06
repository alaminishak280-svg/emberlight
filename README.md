# EMBERLIGHT — light the last lamp, save 1 ship, outwit 1 ghost: 3 hotspots, 2 relics, 1 night to dawn

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/alaminishak280-svg/emberlight/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/alaminishak280-svg/emberlight/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete original point-and-click adventure for the [make.fun bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000): **Make the best point and click game**.

Mira, the lighthouse keeper, has one night to light the great lamp before a ship runs onto the rocks. The ghost of Old Tomas, the former keeper, drifts by the cottage door — and he remembers everything you do: his lines change as the night goes on.

## The puzzle — solved from the story, not by combining everything

1. **The brass telescope** — its drawer hides the Brass Key Tomas stashed in '98.
2. **The locked sea-chest** — the key opens it. Inside: the last wick and Tomas's note.
3. **The great lamp** — the Oil Can fills it, the wick is set, one spark lights it.

Light the lamp and the beam sweeps the sea, the ship turns away from the rocks, and dawn breaks over Emberlight.

## How it plays

- **Click anywhere and Mira walks there** — click a hotspot and she walks to it first, then the action fires. Walking and using answer at once.
- **The cursor says what answers back** — Look, Open, Unlock, Fill, Light, Talk, Walk.
- **Tomas talks back** — click the ghost, or trigger a story beat, and he speaks. His lines remember what you have already done.
- **Inventory strip with 2 objects** — Brass Key and Oil Can. Click one to pick it up, then click where to use it.
- **Keyboard** — mouse first; Esc pauses; Space or click advances a line; Enter restarts after the win.
- **Win screen with stats** — time, clicks, items used.

## The scene

A painted lighthouse-keeper's cottage and cliff at dusk, drawn entirely in code: the sky, the sea, the cliff, the cottage with lit windows, the tower, and the great lamp as the focal point. Mira reads by silhouette — dark cloak, mustard scarf, a swinging lantern.

## Play it

No build step, no network, runs offline in desktop Chrome:

```
node serve.ts
```

Then open http://localhost:8080 — or open `game/index.html` from any static server.

## Files

| File | Job |
|---|---|
| `game/index.html` | Canvas shell, status line |
| `game/src/config.js` | Every tuning number: hotspots, items, Tomas's lines, palette |
| `game/src/scene.js` | The painted background: sky, sea, cliff, cottage, tower, lamp |
| `game/src/character.js` | Mira: walking, silhouette, lantern |
| `game/src/hotspots.js` | The 3 hotspots, their glow, their cursor words |
| `game/src/dialogue.js` | The dialogue box and its queue |
| `game/src/inventory.js` | The inventory strip and its two objects |
| `game/src/render.js` | The full frame: scene, HUD, title, pause, win, cursor |
| `game/src/input.js` | Mouse + keyboard routing |
| `game/src/shots.js` | The staged scenes for screenshots |
| `game/src/main.js` | The state, the puzzle chain, the loop |
| `main.ts` | Entrypoint: copies game/ + screenshots/, writes dossier.json |
| `serve.ts` | Tiny static server for local play |

## License

MIT — see `LICENSE`.
