window.SBTI = window.SBTI || {};

SBTI.Player = class {
    constructor(scene, x, y, config) {
        const S = SBTI.SCALE;
        this.scene = scene;
        this.config = config;
        this.speed = 50 * S;
        this.colorIdx = config.colorIdx;
        this.hairIdx = config.hairIdx;

        const key = `player_${this.colorIdx}_${this.hairIdx}_down_0`;
        this.sprite = scene.physics.add.sprite(x, y, key);
        this.sprite.setCollideWorldBounds(true);
        this.sprite.setDepth(1);
        this.sprite.body.setSize(10 * S, 8 * S);
        this.sprite.body.setOffset(3 * S, 16 * S);

        this.facing = 'down';
        this.isMoving = false;
        this.interactKey = scene.input.keyboard.addKey(config.controls.interact);
        this.lastStepTime = 0;

        this.cursors = {};
        const keys = scene.input.keyboard.addKeys(config.controls);
        this.cursors = keys;
    }

    update(time, delta) {
        if (!this.sprite || !this.sprite.active) return;
        let vx = 0, vy = 0;
        const c = this.cursors;
        if (c.left.isDown) { vx = -this.speed; this.facing = 'left'; }
        else if (c.right.isDown) { vx = this.speed; this.facing = 'right'; }
        if (c.up.isDown) { vy = -this.speed; this.facing = 'up'; }
        else if (c.down.isDown) { vy = this.speed; this.facing = 'down'; }

        if (vx !== 0 && vy !== 0) { vx *= 0.707; vy *= 0.707; }
        this.sprite.body.setVelocity(vx, vy);
        this.isMoving = vx !== 0 || vy !== 0;

        const dir = this.facing;
        if (this.isMoving) {
            this._walkFrame = (this._walkFrame || 0);
            this._walkTimer = (this._walkTimer || 0) + delta;
            if (this._walkTimer > 150) {
                this._walkTimer = 0;
                this._walkFrame = (this._walkFrame + 1) % 4;
            }
            this.sprite.setTexture(`player_${this.colorIdx}_${this.hairIdx}_${dir}_${this._walkFrame}`);
            if (time - this.lastStepTime > 250) {
                if (SBTI.audio) SBTI.audio.playSFX('step');
                this.lastStepTime = time;
            }
        } else {
            this.sprite.setTexture(`player_${this.colorIdx}_${this.hairIdx}_${dir}_0`);
            this._walkFrame = 0;
        }
    }

    isInteractPressed() {
        return Phaser.Input.Keyboard.JustDown(this.interactKey);
    }

    getPosition() { return { x: this.sprite.x, y: this.sprite.y }; }

    destroy() { if (this.sprite) this.sprite.destroy(); }
};
