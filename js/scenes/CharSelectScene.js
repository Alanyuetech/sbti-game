window.SBTI = window.SBTI || {};
SBTI.CharSelectScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function CharSelectScene() {
        Phaser.Scene.call(this, { key: 'CharSelectScene' });
    },
    create() {
        const S = SBTI.SCALE;
        this.cameras.main.setBackgroundColor('#1a1c2c');
        this.colorIdx = 0; this.hairIdx = 0;
        const isDual = SBTI.gameState.mode === 'dual';
        const pNum = SBTI.gameState.currentPlayer || 0;
        this.add.text(120 * S, 14 * S, isDual ? `玩家${pNum+1} 选择角色` : '选择你的角色', {
            fontSize: (11 * S) + 'px', fontFamily: 'monospace', color: '#ffcd75'
        }).setOrigin(0.5);
        // preview：贴图已经被 registerAll 放大了 SCALE 倍，再额外放大 2 倍即可
        this.preview = this.add.image(120 * S, 60 * S, 'player_0_0_down_0').setScale(2);
        this.colorLabel = this.add.text(120 * S, 110 * S, '红', {
            fontSize: (10 * S) + 'px', fontFamily: 'monospace', color: '#f4f4f4'
        }).setOrigin(0.5);
        this.hairLabel = this.add.text(120 * S, 123 * S, '短发', {
            fontSize: (8 * S) + 'px', fontFamily: 'monospace', color: '#94b0c2'
        }).setOrigin(0.5);
        this.add.text(120 * S, 143 * S, '←→换色  ↑↓换发型  空格确认', {
            fontSize: (7 * S) + 'px', fontFamily: 'monospace', color: '#566c86'
        }).setOrigin(0.5);

        this.takenColors = (SBTI.gameState.players || []).map(p => p.colorIdx);
        if (this.takenColors.includes(0)) this.colorIdx = this._next(0);
        this._update();

        this.input.keyboard.on('keydown', (e) => {
            if (e.keyCode === Phaser.Input.Keyboard.KeyCodes.LEFT) { this.colorIdx = this._prev(this.colorIdx); SBTI.audio.playSFX('select'); this._update(); }
            else if (e.keyCode === Phaser.Input.Keyboard.KeyCodes.RIGHT) { this.colorIdx = this._next(this.colorIdx); SBTI.audio.playSFX('select'); this._update(); }
            else if (e.keyCode === Phaser.Input.Keyboard.KeyCodes.UP) { this.hairIdx = (this.hairIdx+3)%4; SBTI.audio.playSFX('select'); this._update(); }
            else if (e.keyCode === Phaser.Input.Keyboard.KeyCodes.DOWN) { this.hairIdx = (this.hairIdx+1)%4; SBTI.audio.playSFX('select'); this._update(); }
            else if (e.keyCode === Phaser.Input.Keyboard.KeyCodes.SPACE || e.keyCode === Phaser.Input.Keyboard.KeyCodes.ENTER) {
                SBTI.gameState.players.push({ colorIdx: this.colorIdx, hairIdx: this.hairIdx });
                SBTI.audio.playSFX('confirm');
                if (isDual && SBTI.gameState.players.length < 2) {
                    SBTI.gameState.currentPlayer = 1; this.scene.restart();
                } else {
                    this.scene.start('TownScene');
                }
            }
        });
    },
    _next(f) { let n=(f+1)%4,t=0; while(this.takenColors.includes(n)&&t<4){n=(n+1)%4;t++;} return n; },
    _prev(f) { let n=(f+3)%4,t=0; while(this.takenColors.includes(n)&&t<4){n=(n+3)%4;t++;} return n; },
    _update() {
        this.preview.setTexture(`player_${this.colorIdx}_${this.hairIdx}_down_0`);
        this.colorLabel.setText(SBTI.SPRITES.colorNames[this.colorIdx]);
        this.hairLabel.setText(SBTI.SPRITES.hairNames[this.hairIdx]);
    }
});
