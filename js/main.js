window.SBTI = window.SBTI || {};
SBTI.gameState = {
    mode: null,          // 'single' | 'dual'
    players: [],         // [{color, hair, x, y}]
    completedEncounters: [],
    scores: {},          // { dimensionId: score }
    drunkTriggered: false,
    currentEngine: null  // SBTIEngine instance
};

const config = {
    type: Phaser.CANVAS,
    width: 240,
    height: 160,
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
