# SBTI Pixel Adventure

A Phaser 3 pixel-art RPG personality test game. Explore a pixel town across six districts, make choices through NPC dialogues, and discover your SBTI personality type.

## How to Play

1. Open `index.html` in a browser (use a local server like `npx serve .`)
2. Press any key to start
3. Choose **Single Player** or **Dual Player** mode
4. Customize your character (arrow keys to cycle, Space/Enter to confirm)
5. Explore the town — WASD to move, **E** (Player 1) / **Enter** (Player 2) to interact with NPCs
6. Complete all dialogues to reveal your SBTI personality

### Dual Player Controls

| | Player 1 | Player 2 |
|---|---|---|
| Move | W A S D | Arrow Keys |
| Interact | E | Enter |

## Six Districts

| District | Dimensions | NPCs |
|---|---|---|
| Mirror House | Self-awareness, Self-esteem, Self-consistency | Mirror Spirit, Echo, Reflection |
| Emotion Park | Emotion expression, Emotion stability, Emotion depth | Warmth, Tears, Laughs |
| Attitude Mall | Openness, Judgment pattern, Values | Picky, Chill, Trendy |
| Action Site | Decisiveness, Execution, Drive | Foreman, Swift, Snail |
| Social Plaza | Social style, Boundaries, Social energy | Social Star, Talker, Shadow |
| Tavern (Hidden) | Special trigger | Bartender |

## 25 Personality Types

Each district tests 3 of 15 total dimensions through scenario-based choices (31 total questions). Your answers are calculated into one of 25 personality types — The Controller, The Giver, The Leader, The Grateful, The Goer, The Charmer, The Thinker, The Joker, and many more.

## Tech Stack

- **Phaser 3.80** — Game engine (Canvas renderer)
- **Vanilla JavaScript** — No build tools, no framework dependencies
- **Procedural pixel art** — All sprites generated at runtime via Canvas API
- **8-bit audio** — Chiptune music synthesized with Web Audio API

## Project Structure

```
├── index.html              # Entry point
├── js/
│   ├── main.js             # Phaser config & game state
│   ├── data/
│   │   ├── sprites.js      # 32-color palette & pixel art generators
│   │   ├── personalities.js # 25 personality definitions
│   │   └── encounters.js   # 31 scenario-based choices
│   ├── entities/
│   │   ├── Player.js       # Player (movement, animation, interaction)
│   │   └── NPC.js          # NPCs (idle animation, proximity detection)
│   ├── scenes/
│   │   ├── TitleScene.js
│   │   ├── ModeSelectScene.js
│   │   ├── CharSelectScene.js
│   │   ├── TownScene.js    # Main town exploration scene
│   │   ├── DialogueScene.js
│   │   └── ResultScene.js  # Personality result reveal
│   └── systems/
│       ├── sprite-generator.js # Texture registration
│       ├── sbti-engine.js      # Personality calculation engine
│       └── audio-manager.js    # Chiptune BGM & SFX
└── docs/
    └── superpowers/         # Design documents
```

## Running

```bash
# Option 1: Python
python -m http.server 8080

# Option 2: Node.js
npx serve .

# Then open http://localhost:8080 in your browser
```

## License

[MIT](LICENSE)
