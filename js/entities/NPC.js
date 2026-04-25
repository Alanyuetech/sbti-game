window.SBTI = window.SBTI || {};

SBTI.NPC = class {
    constructor(scene, x, y, config) {
        const S = SBTI.SCALE;
        this.scene = scene;
        this.config = config;
        this.encounterCompleted = false;
        this.remainingEncounters = (config.encounterIds && config.encounterIds.length) || (config.encounterId ? 1 : 0);
        this.originX = x;
        this.originY = y;

        const spriteKey = `npc_${config.area}_${config.index}_0`;
        this.sprite = scene.physics.add.sprite(x, y, spriteKey);
        this.sprite.setImmovable(true);
        this.sprite.setDepth(1);

        this.nameTag = scene.add.text(x, y - 14 * S, config.name, {
            fontSize: (6 * S) + 'px', fontFamily: 'monospace', color: '#ffcd75',
            backgroundColor: '#000000cc', padding: { x: S, y: 0 }
        }).setOrigin(0.5).setDepth(3);

        this.indicator = scene.add.text(x, y - 22 * S, '!', {
            fontSize: (8 * S) + 'px', fontFamily: 'monospace', color: '#ef7d57',
            stroke: '#000000', strokeThickness: Math.max(1, S)
        }).setOrigin(0.5).setDepth(3);

        this._bobTimer = 0;
        this._idleFrame = 0;
    }

    update(time, delta) {
        if (!this.sprite || !this.sprite.active) return;
        const S = SBTI.SCALE;
        this.nameTag.setPosition(this.sprite.x, this.sprite.y - 14 * S);
        this.indicator.setPosition(this.sprite.x, this.sprite.y - 22 * S);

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
        range = range || 22 * SBTI.SCALE;
        return Phaser.Math.Distance.Between(
            this.sprite.x, this.sprite.y, playerSprite.x, playerSprite.y
        ) <= range;
    }

    complete() {
        this.encounterCompleted = true;
        this.indicator.setVisible(false);
        this.nameTag.setColor('#566c86');
    }

    setRemainingEncounters(count) {
        this.remainingEncounters = count;
        this.encounterCompleted = count <= 0;
        if (this.encounterCompleted) {
            this.complete();
            return;
        }
        this.indicator.setVisible(true);
        this.indicator.setText(count > 1 ? String(count) : '!');
        this.nameTag.setColor('#ffcd75');
    }

    destroy() {
        if (this.sprite) this.sprite.destroy();
        if (this.nameTag) this.nameTag.destroy();
        if (this.indicator) this.indicator.destroy();
    }
};
