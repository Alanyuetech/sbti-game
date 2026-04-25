window.SBTI = window.SBTI || {};
SBTI.DialogueScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function DialogueScene() {
        Phaser.Scene.call(this, { key: 'DialogueScene' });
    },
    create(data) {
        const S = SBTI.SCALE;
        this.encounter = data.encounter;
        this.npc = data.npc;
        this.mode = data.mode;
        this.playerIndex = data.playerIndex;

        const W = 240 * S;
        const H = 160 * S;

        // 半透明覆盖
        this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.65).setScrollFactor(0);

        // 对话框（占屏幕下方大部分，给中文换行和双人选择留足空间）
        const boxW = W - 20 * S;
        const boxH = 104 * S;
        const boxY = H - boxH / 2 - 8 * S;
        this.add.rectangle(W / 2, boxY, boxW, boxH, 0x1a1c2c, 0.96)
            .setStrokeStyle(Math.max(1, Math.floor(S / 2)), 0x73eff7)
            .setScrollFactor(0);

        const boxLeft = (W - boxW) / 2;
        const boxTop = boxY - boxH / 2;

        // NPC名
        this.add.text(boxLeft + 6 * S, boxTop + 5 * S, this.npc.config.name, {
            fontSize: (9 * S) + 'px', fontFamily: 'monospace', color: '#73eff7',
            fontStyle: 'bold'
        }).setScrollFactor(0);

        this.turnText = this.add.text(boxLeft + boxW - 6 * S, boxTop + 6 * S, '', {
            fontSize: (7 * S) + 'px', fontFamily: 'monospace', color: '#ffcd75'
        }).setOrigin(1, 0).setScrollFactor(0);

        // 场景文字
        this.scenarioText = this.add.text(boxLeft + 6 * S, boxTop + 19 * S, '', {
            fontSize: (7 * S) + 'px', fontFamily: 'monospace', color: '#f4f4f4',
            wordWrap: { width: boxW - 12 * S, useAdvancedWrap: true }, lineSpacing: S
        }).setScrollFactor(0);

        // 选择项容器
        this.choiceTexts = [];
        this.selectedChoice = 0;

        // 保存对话框数据供后续使用
        this._boxLeft = boxLeft;
        this._boxTop = boxTop;
        this._boxW = boxW;
        this._boxH = boxH;
        this._scenarioWrapWidth = boxW - 12 * S;
        this._choiceWrapWidth = boxW - 24 * S;

        // 状态: 'typing' -> 'choosing' -> 'done'
        this.turns = this._buildTurns();
        this.turnIndex = 0;
        this.state = 'typing';
        this._startTurn(0);

        // 跳过/选择控制
        this.anyKey = this.input.keyboard.addKeys('E,ENTER,SPACE');
        this.upKeys = this.input.keyboard.addKeys('W,UP');
        this.downKeys = this.input.keyboard.addKeys('S,DOWN');

        SBTI.audio.playBGM('dialogue');
    },

    update(time, delta) {
        if (this.state === 'typing') {
            this._typeTimer += delta;
            if (this._typeTimer > 30) {
                this._typeTimer = 0;
                if (this._charIdx < this._fullText.length) {
                    this._charIdx++;
                    this._setScenarioText(this._fullText.substring(0, this._charIdx));
                    if (this._charIdx % 3 === 0) SBTI.audio.playSFX('text');
                } else {
                    this._showChoices();
                }
            }
            // 跳过打字动画
            if (Phaser.Input.Keyboard.JustDown(this.anyKey.E) ||
                Phaser.Input.Keyboard.JustDown(this.anyKey.ENTER) ||
                Phaser.Input.Keyboard.JustDown(this.anyKey.SPACE)) {
                this._setScenarioText(this._fullText);
                this._showChoices();
            }
        } else if (this.state === 'choosing') {
            if (Phaser.Input.Keyboard.JustDown(this.upKeys.W) ||
                Phaser.Input.Keyboard.JustDown(this.upKeys.UP)) {
                this.selectedChoice = (this.selectedChoice - 1 + this.currentTurn.choices.length) % this.currentTurn.choices.length;
                SBTI.audio.playSFX('select');
                this._updateChoiceHighlight();
            }
            if (Phaser.Input.Keyboard.JustDown(this.downKeys.S) ||
                Phaser.Input.Keyboard.JustDown(this.downKeys.DOWN)) {
                this.selectedChoice = (this.selectedChoice + 1) % this.currentTurn.choices.length;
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

    _buildTurns() {
        const firstPlayer = this.playerIndex || 0;
        const turns = [{
            playerIndex: firstPlayer,
            scenario: this.encounter.scenario,
            choices: this.encounter.choices,
            effectKey: 'effects'
        }];

        if (this.mode === 'dual') {
            const secondPlayer = firstPlayer === 0 ? 1 : 0;
            if (this.encounter.dualSpecial && this.encounter.dualSpecial.player2Choices) {
                turns.push({
                    playerIndex: secondPlayer,
                    scenario: this.encounter.dualSpecial.description || this.encounter.scenario,
                    choices: this.encounter.dualSpecial.player2Choices,
                    effectKey: 'crossEffects'
                });
            } else {
                turns.push({
                    playerIndex: secondPlayer,
                    scenario: this.encounter.scenario,
                    choices: this.encounter.choices,
                    effectKey: 'effects'
                });
            }
        }

        return turns;
    },

    _startTurn(index) {
        this.choiceTexts.forEach(ct => ct.destroy());
        this.choiceTexts = [];
        this.selectedChoice = 0;
        this.turnIndex = index;
        this.currentTurn = this.turns[index];
        this.state = 'typing';
        this._fullText = this.currentTurn.scenario;
        this._charIdx = 0;
        this._typeTimer = 0;
        this._setScenarioText('');

        const playerLabel = `玩家${this.currentTurn.playerIndex + 1}`;
        if (this.turns.length > 1) {
            this.turnText.setText(`${playerLabel}  ${index + 1}/${this.turns.length}`);
        } else {
            this.turnText.setText('');
        }
    },

    _wrapText(text, maxWidth, fontSize) {
        const maxUnits = Math.max(10, Math.floor(maxWidth / fontSize));
        const lines = [];
        let line = '';
        let units = 0;

        Array.from(text).forEach(ch => {
            if (ch === '\n') {
                lines.push(line);
                line = '';
                units = 0;
                return;
            }

            const charUnits = /[\x00-\xff]/.test(ch) ? 0.55 : 1;
            if (line && units + charUnits > maxUnits) {
                lines.push(line);
                line = ch;
                units = charUnits;
            } else {
                line += ch;
                units += charUnits;
            }
        });

        if (line) lines.push(line);
        return lines.join('\n');
    },

    _setScenarioText(text) {
        const S = SBTI.SCALE;
        this.scenarioText.setText(this._wrapText(text, this._scenarioWrapWidth, 7 * S));
    },

    _formatChoiceText(prefix, text) {
        const S = SBTI.SCALE;
        const lines = this._wrapText(text, this._choiceWrapWidth, 7 * S).split('\n');
        return lines.map((line, i) => i === 0 ? `${prefix}${line}` : `  ${line}`).join('\n');
    },

    _showChoices() {
        if (this.state === 'choosing') return;
        this.state = 'choosing';
        this.selectedChoice = 0;

        const S = SBTI.SCALE;
        // 把场景文字往上压缩，在其下方排列选项
        const scenarioBottom = this.scenarioText.y + this.scenarioText.height;
        let nextY = scenarioBottom + 5 * S;

        this.currentTurn.choices.forEach((ch) => {
            const ct = this.add.text(
                this._boxLeft + 10 * S,
                nextY,
                this._formatChoiceText('  ', ch.text),
                {
                    fontSize: (7 * S) + 'px', fontFamily: 'monospace', color: '#94b0c2',
                    wordWrap: { width: this._choiceWrapWidth, useAdvancedWrap: true },
                    lineSpacing: S
                }
            ).setScrollFactor(0);
            this.choiceTexts.push(ct);
            nextY += ct.height + 2 * S;
        });
        this._updateChoiceHighlight();
    },

    _updateChoiceHighlight() {
        this.choiceTexts.forEach((ct, i) => {
            if (i === this.selectedChoice) {
                ct.setText(this._formatChoiceText('▶ ', this.currentTurn.choices[i].text));
                ct.setColor('#ffcd75');
            } else {
                ct.setText(this._formatChoiceText('  ', this.currentTurn.choices[i].text));
                ct.setColor('#94b0c2');
            }
        });
    },

    _confirmChoice() {
        const choice = this.currentTurn.choices[this.selectedChoice];
        const engine = this._getEngineForPlayer(this.currentTurn.playerIndex);
        const effects = choice[this.currentTurn.effectKey] || choice.effects || choice.crossEffects || {};

        // 应用效果
        if (engine) {
            engine.applyChoice(effects);
            if (choice.trigger === 'DRUNK' || (this.encounter.area === 'tavern' && this.selectedChoice === 0)) {
                engine.triggerDrunk();
            }
        }

        SBTI.audio.playSFX('confirm');

        if (this.turnIndex < this.turns.length - 1) {
            this._startTurn(this.turnIndex + 1);
            return;
        }

        this._finishEncounter();
    },

    _getEngineForPlayer(playerIndex) {
        const engines = SBTI.gameState.playerEngines || [];
        return engines[playerIndex] || SBTI.gameState.currentEngine;
    },

    _finishEncounter() {
        const town = this.scene.get('TownScene');

        // 记录完成
        if (town && town._completeEncounter) {
            town._completeEncounter(this.npc, this.encounter.id);
        } else if (!SBTI.gameState.completedEncounters.includes(this.encounter.id)) {
            SBTI.gameState.completedEncounters.push(this.encounter.id);
        }
        SBTI.audio.stopBGM();

        // 关闭场景，回到小镇
        this.scene.stop('DialogueScene');
        if (town) town.scene.resume('TownScene');
    }
});
