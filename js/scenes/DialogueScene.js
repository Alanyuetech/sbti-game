window.SBTI = window.SBTI || {};
SBTI.DialogueScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function DialogueScene() {
        Phaser.Scene.call(this, { key: 'DialogueScene' });
    },
    create(data) {
        this.encounter = data.encounter;
        this.npc = data.npc;
        this.mode = data.mode;
        this.playerIndex = data.playerIndex;

        // 半透明覆盖
        this.add.rectangle(120, 80, 240, 160, 0x000000, 0.6).setScrollFactor(0);

        // 对话框
        this.add.rectangle(120, 130, 230, 55, 0x1a1c2c, 0.95)
            .setStrokeStyle(1, 0x566c86).setScrollFactor(0);

        // NPC名
        this.add.text(10, 104, this.npc.config.name, {
            fontSize: '6px', fontFamily: 'monospace', color: '#73eff7'
        }).setScrollFactor(0);

        // 场景文字
        this.scenarioText = this.add.text(10, 112, '', {
            fontSize: '5px', fontFamily: 'monospace', color: '#f4f4f4',
            wordWrap: { width: 220 }
        }).setScrollFactor(0);

        // 选择项容器
        this.choiceTexts = [];
        this.selectedChoice = 0;

        // 状态: 'typing' -> 'choosing' -> 'done'
        this.state = 'typing';
        this._fullText = this.encounter.scenario;
        this._charIdx = 0;
        this._typeTimer = 0;

        // 跳过/选择控制
        this.anyKey = this.input.keyboard.addKeys('E,ENTER,SPACE');

        SBTI.audio.playBGM('dialogue');
    },

    update(time, delta) {
        if (this.state === 'typing') {
            this._typeTimer += delta;
            if (this._typeTimer > 30) {
                this._typeTimer = 0;
                if (this._charIdx < this._fullText.length) {
                    this._charIdx++;
                    this.scenarioText.setText(this._fullText.substring(0, this._charIdx));
                    if (this._charIdx % 3 === 0) SBTI.audio.playSFX('text');
                } else {
                    this._showChoices();
                }
            }
            // 跳过打字动画
            if (Phaser.Input.Keyboard.JustDown(this.anyKey.E) ||
                Phaser.Input.Keyboard.JustDown(this.anyKey.ENTER) ||
                Phaser.Input.Keyboard.JustDown(this.anyKey.SPACE)) {
                this.scenarioText.setText(this._fullText);
                this._showChoices();
            }
        } else if (this.state === 'choosing') {
            // 上下选择
            const up = this.input.keyboard.addKeys('W,UP');
            const down = this.input.keyboard.addKeys('S,DOWN');
            if (Phaser.Input.Keyboard.JustDown(up.W) || Phaser.Input.Keyboard.JustDown(up.UP)) {
                this.selectedChoice = (this.selectedChoice - 1 + this.encounter.choices.length) % this.encounter.choices.length;
                SBTI.audio.playSFX('select');
                this._updateChoiceHighlight();
            }
            if (Phaser.Input.Keyboard.JustDown(down.S) || Phaser.Input.Keyboard.JustDown(down.DOWN)) {
                this.selectedChoice = (this.selectedChoice + 1) % this.encounter.choices.length;
                SBTI.audio.playSFX('select');
                this._updateChoiceHighlight();
            }
            // 确认选择
            if (Phaser.Input.Keyboard.JustDown(this.anyKey.E) ||
                Phaser.Input.Keyboard.JustDown(this.anyKey.ENTER) ||
                Phaser.Input.Keyboard.JustDown(this.anyKey.SPACE)) {
                this._confirmChoice();
            }
        }
    },

    _showChoices() {
        if (this.state === 'choosing') return;
        this.state = 'choosing';
        this.selectedChoice = 0;

        this.encounter.choices.forEach((ch, i) => {
            const ct = this.add.text(15, 125 + i * 8, `  ${ch.text}`, {
                fontSize: '5px', fontFamily: 'monospace', color: '#94b0c2',
                wordWrap: { width: 210 }
            }).setScrollFactor(0);
            this.choiceTexts.push(ct);
        });
        this._updateChoiceHighlight();
    },

    _updateChoiceHighlight() {
        this.choiceTexts.forEach((ct, i) => {
            if (i === this.selectedChoice) {
                ct.setText(`▶ ${this.encounter.choices[i].text}`);
                ct.setColor('#ffcd75');
            } else {
                ct.setText(`  ${this.encounter.choices[i].text}`);
                ct.setColor('#94b0c2');
            }
        });
    },

    _confirmChoice() {
        const choice = this.encounter.choices[this.selectedChoice];
        const engine = SBTI.gameState.currentEngine;

        // 应用效果
        engine.applyChoice(choice.effects);

        // 记录完成
        SBTI.gameState.completedEncounters.push(this.encounter.id);

        // 酒馆特殊检测
        if (this.encounter.area === 'tavern' && this.selectedChoice === 0) {
            engine.triggerDrunk();
        }

        // 标记NPC完成
        this.npc.complete();

        SBTI.audio.playSFX('confirm');
        SBTI.audio.stopBGM();

        // 关闭场景，回到小镇
        this.scene.stop('DialogueScene');
        const town = this.scene.get('TownScene');
        town.scene.resume('TownScene');
    }
});
