window.SBTI = window.SBTI || {};
SBTI.TitleScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function TitleScene() {
        Phaser.Scene.call(this, { key: 'TitleScene' });
    },
    create() {
        SBTI.SpriteGenerator.registerAll(this);
        SBTI.audio.init();

        this.cameras.main.setBackgroundColor('#1a1c2c');

        // 星星背景
        for (let i = 0; i < 40; i++) {
            const t = this.add.text(
                Phaser.Math.Between(5, 235),
                Phaser.Math.Between(5, 155),
                '·',
                { fontSize: (1 + Math.random() * 2) + 'px', color: SBTI.PALETTE[11] }
            );
            this.tweens.add({
                targets: t, alpha: 0.2, duration: 500 + Math.random() * 1000,
                yoyo: true, repeat: -1
            });
        }

        // SBTI 标题
        const title = this.add.text(120, 35, 'SBTI', {
            fontSize: '28px', fontFamily: 'monospace',
            color: '#ffcd75', stroke: '#1a1c2c', strokeThickness: 2
        }).setOrigin(0.5);

        // 副标题
        this.add.text(120, 58, '像素冒险', {
            fontSize: '10px', fontFamily: 'monospace', color: '#73eff7'
        }).setOrigin(0.5);

        // 像素小人装饰
        const dec = this.add.image(50, 100, 'player_0_0_down_0');
        dec.setScale(2);
        const dec2 = this.add.image(190, 100, 'player_1_1_down_0');
        dec2.setScale(2);

        // 版本信息
        this.add.text(120, 145, 'v1.0 · 傻大个性格测试', {
            fontSize: '5px', fontFamily: 'monospace', color: '#566c86'
        }).setOrigin(0.5);

        // 闪烁提示
        this.startText = this.add.text(120, 120, '按任意键开始', {
            fontSize: '7px', fontFamily: 'monospace', color: '#f4f4f4'
        }).setOrigin(0.5);
        this.tweens.add({
            targets: this.startText, alpha: 0.2,
            duration: 500, yoyo: true, repeat: -1
        });

        // 标题弹跳
        this.tweens.add({
            targets: title, y: 30, duration: 1500,
            yoyo: true, repeat: -1, ease: 'Sine.easeInOut'
        });

        // 按键开始
        this.input.keyboard.once('keydown', () => {
            SBTI.audio.playSFX('confirm');
            this.scene.start('ModeSelectScene');
        });
    }
});
