window.SBTI = window.SBTI || {};

SBTI.NPC = class {
    constructor(scene, x, y, config) {
        this.scene = scene;
        this.config = config;
        this.encounterCompleted = false;
        this.originX = x;
        this.originY = y;

        const spriteKey = `npc_${config.area}_${config.index}_0`;
        this.sprite = scene.physics.add.sprite(x, y, spriteKey);
        this.sprite.setImmovable(true);
        this.sprite.setDepth(1);

        this.nameTag = scene.add.text(x, y - 14, config.name, {
            fontSize: '5px', fontFamily: 'monospace', color: '#ffcd75',
            backgroundColor: '#000000aa', padding: { x: 1, y: 0 }
        }).setOrigin(0.5).setDepth(3);

        this.indicator = scene.add.text(x, y - 18, '!', {
            fontSize: '7px', fontFamily: 'monospace', color: '#ef7d57'
        }).setOrigin(0.5).setDepth(3);

        this._bobTimer = 0;
        this._idleFrame = 0;
    }

    update(time, delta) {
        if (!this.sprite || !this.sprite.active) return;
        this.nameTag.setPosition(this.sprite.x, this.sprite.y - 14);
        this.indicator.setPosition(this.sprite.x, this.sprite.y - 18);

        if (this.encounterCompleted) {
            this.indicator.setVisible(false);
            return;
        }

        // Idle bob animation
        this._bobTimer += delta;
        if (this._bobTimer > 800) {
            this._bobTimer = 0;
            this._idleFrame = 1 - this._idleFrame;
            const key = `npc_${this.config.area}_${this.config.index}_${this._idleFrame}`;
            this.sprite.setTexture(key);
        }

        // Indicator pulse
        this.indicator.setAlpha(0.6 + Math.sin(time / 300) * 0.4);
    }

    isPlayerNearby(playerSprite, range) {
        range = range || 22;
        return Phaser.Math.Distance.Between(
            this.sprite.x, this.sprite.y, playerSprite.x, playerSprite.y
        ) <= range;
    }

    complete() {
        this.encounterCompleted = true;
        this.indicator.setVisible(false);
        this.nameTag.setColor('#566c86');
    }

    destroy() {
        if (this.sprite) this.sprite.destroy();
        if (this.nameTag) this.nameTag.destroy();
        if (this.indicator) this.indicator.destroy();
    }
};
