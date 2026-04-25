window.SBTI = window.SBTI || {};

// Global scale factor: base game designed at 240x160, rendered at 3x for crisp text.
SBTI.SCALE = 3;

SBTI.gameState = {
    mode: null,          // 'single' | 'dual'
    players: [],         // [{color, hair, x, y}]
    completedEncounters: [],
    scores: {},          // { dimensionId: score }
    drunkTriggered: false,
    currentEngine: null, // SBTIEngine instance
    playerEngines: []    // One SBTIEngine per player
};

const BASE_W = 240;
const BASE_H = 160;

const config = {
    type: Phaser.CANVAS,
    width: BASE_W * SBTI.SCALE,
    height: BASE_H * SBTI.SCALE,
    parent: 'game',
    pixelArt: true,
    roundPixels: true,
    backgroundColor: '#1a1c2c',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    render: {
        pixelArt: true,
        antialias: false,
        roundPixels: true
    },
    physics: {
        default: 'arcade',
        arcade: { gravity: { y: 0 } }
    },
    scene: [
        SBTI.TitleScene,
        SBTI.ModeSelectScene,
        SBTI.CharSelectScene,
        SBTI.TownScene,
        SBTI.DialogueScene,
        SBTI.ResultScene
    ]
};

const game = new Phaser.Game(config);
