window.SBTI = window.SBTI || {};
SBTI.TitleScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function TitleScene() {
        Phaser.Scene.call(this, { key: 'TitleScene' });
    },
    create() {
        const S = SBTI.SCALE;
        SBTI.SpriteGenerator.registerAll(this);
        SBTI.audio.init();

        this.cameras.main.setBackgroundColor('#1a1c2c');

        // 星星背景
        for (let i = 0; i < 40; i++) {
            const t = this.add.text(
                Phaser.Math.Between(5 * S, 235 * S),
                Phaser.Math.Between(5 * S, 155 * S),
                '·',
                { fontSize: ((1 + Math.random() * 2) * S) + 'px', color: SBTI.PALETTE[11] }
            );
            this.tweens.add({
                targets: t, alpha: 0.2, duration: 500 + Math.random() * 1000,
                yoyo: true, repeat: -1
            });
        }

        // SBTI 标题
        const title = this.add.text(120 * S, 35 * S, 'SBTI', {
            fontSize: (28 * S) + 'px', fontFamily: 'monospace',
            color: '#ffcd75', stroke: '#1a1c2c', strokeThickness: 2 * S
        }).setOrigin(0.5);

        // 副标题
        this.add.text(120 * S, 62 * S, '像素冒险', {
            fontSize: (10 * S) + 'px', fontFamily: 'monospace', color: '#73eff7'
        }).setOrigin(0.5);

        // 像素小人装饰（贴图已经包含SCALE，因此不需再额外放大）
        this.add.image(50 * S, 100 * S, 'player_0_0_down_0');
        this.add.image(190 * S, 100 * S, 'player_1_1_down_0');

        // 版本信息
        this.add.text(120 * S, 148 * S, 'v1.0 · 傻大个性格测试', {
            fontSize: (6 * S) + 'px', fontFamily: 'monospace', color: '#566c86'
        }).setOrigin(0.5);

        // 闪烁提示
        this.startText = this.add.text(120 * S, 125 * S, '按任意键开始', {
            fontSize: (9 * S) + 'px', fontFamily: 'monospace', color: '#f4f4f4'
        }).setOrigin(0.5);
        this.tweens.add({
            targets: this.startText, alpha: 0.2,
            duration: 500, yoyo: true, repeat: -1
        });

        // 标题弹跳
        this.tweens.add({
            targets: title, y: 30 * S, duration: 1500,
            yoyo: true, repeat: -1, ease: 'Sine.easeInOut'
        });

        // 按键开始
        this.input.keyboard.once('keydown', () => {
            SBTI.audio.playSFX('confirm');
            this.scene.start('ModeSelectScene');
        });
    }
});
