window.SBTI = window.SBTI || {};
SBTI.ModeSelectScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function ModeSelectScene() {
        Phaser.Scene.call(this, { key: 'ModeSelectScene' });
    },
    create() {
        const S = SBTI.SCALE;
        this.cameras.main.setBackgroundColor('#1a1c2c');
        this.selected = 0;
        this.add.text(120 * S, 20 * S, '选择模式', {
            fontSize: (14 * S) + 'px', fontFamily: 'monospace', color: '#ffcd75'
        }).setOrigin(0.5);

        const opts = [
            { label: '单人冒险', desc: '一个人探索小镇，发现你的SBTI' },
            { label: '双人同屏', desc: '和朋友一起，同一键盘两个角色' }
        ];
        this.boxes = [];
        opts.forEach((opt, i) => {
            const y = (55 + i * 50) * S;
            const box = this.add.rectangle(120 * S, y, 200 * S, 40 * S)
                .setStrokeStyle(Math.max(1, Math.floor(S / 2)), 0x566c86)
                .setFillStyle(0x1a1c2c, 0.8);
            this.add.image(40 * S, y, `player_${i}_0_down_0`);
            const label = this.add.text(60 * S, y - 8 * S, opt.label, {
                fontSize: (10 * S) + 'px', fontFamily: 'monospace', color: '#f4f4f4'
            });
            this.add.text(60 * S, y + 6 * S, opt.desc, {
                fontSize: (7 * S) + 'px', fontFamily: 'monospace', color: '#94b0c2'
            });
            this.boxes.push({ box, label });
        });
        this._updateSel();
        this.input.keyboard.on('keydown', (e) => {
            if (e.keyCode === Phaser.Input.Keyboard.KeyCodes.UP || e.keyCode === Phaser.Input.Keyboard.KeyCodes.W) {
                this.selected = (this.selected + 1) % 2; SBTI.audio.playSFX('select'); this._updateSel();
            } else if (e.keyCode === Phaser.Input.Keyboard.KeyCodes.DOWN || e.keyCode === Phaser.Input.Keyboard.KeyCodes.S) {
                this.selected = (this.selected + 1) % 2; SBTI.audio.playSFX('select'); this._updateSel();
            } else if (e.keyCode === Phaser.Input.Keyboard.KeyCodes.ENTER || e.keyCode === Phaser.Input.Keyboard.KeyCodes.SPACE) {
                SBTI.gameState.mode = this.selected === 0 ? 'single' : 'dual';
                SBTI.gameState.players = [];
                SBTI.gameState.completedEncounters = [];
                SBTI.gameState.drunkTriggered = false;
                SBTI.gameState.currentEngine = null;
                SBTI.gameState.playerEngines = [];
                SBTI.gameState.currentPlayer = 0;
                SBTI.audio.playSFX('confirm');
                this.scene.start('CharSelectScene');
            } else if (e.keyCode === Phaser.Input.Keyboard.KeyCodes.ESC) {
                this.scene.start('TitleScene');
            }
        });
    },
    _updateSel() {
        const S = SBTI.SCALE;
        this.boxes.forEach((b, i) => {
            const s = i === this.selected;
            b.box.setStrokeStyle(Math.max(1, Math.floor(S / 2)), s ? 0xffcd75 : 0x566c86);
            b.label.setColor(s ? '#ffcd75' : '#f4f4f4');
        });
    }
});
