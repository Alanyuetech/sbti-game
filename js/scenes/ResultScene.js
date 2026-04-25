window.SBTI = window.SBTI || {};
SBTI.ResultScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function ResultScene() {
        Phaser.Scene.call(this, { key: 'ResultScene' });
    },
    create() {
        const S = SBTI.SCALE;
        this.cameras.main.setBackgroundColor('#1a1c2c');
        SBTI.audio.playBGM('result');

        const flash = this.add.rectangle(120 * S, 80 * S, 240 * S, 160 * S, 0xffffff, 1);
        this.tweens.add({ targets: flash, alpha: 0, duration: 800 });

        const engines = SBTI.gameState.mode === 'dual'
            ? SBTI.gameState.playerEngines
            : [SBTI.gameState.currentEngine];

        if (SBTI.gameState.mode === 'dual' && engines.length >= 2) {
            const result1 = engines[0].matchPersonality();
            const result2 = engines[1].matchPersonality();
            this._showResult(result1, 62 * S, 0, engines[0], '玩家1', true);
            this._showResult(result2, 178 * S, 0, engines[1], '玩家2', true);
            this._showFriendship(engines[0], engines[1]);
        } else {
            const result = engines[0].matchPersonality();
            this._showResult(result, 120 * S, 0, engines[0], '', false);
        }
        SBTI.audio.playSFX('fanfare');

        // 重新开始提示
        this.add.text(120 * S, 153 * S, '按 R 重新开始', {
            fontSize: (7 * S) + 'px', fontFamily: 'monospace', color: '#566c86'
        }).setOrigin(0.5);

        this.input.keyboard.on('keydown-R', () => {
            SBTI.audio.stopBGM();
            SBTI.gameState = {
                mode: null, players: [], completedEncounters: [],
                scores: {}, drunkTriggered: false, currentEngine: null,
                playerEngines: []
            };
            this.scene.start('TitleScene');
        });
    },

    _showResult(result, cx, offsetY, engine, title, compact) {
        const S = SBTI.SCALE;
        if (title) {
            this.add.text(cx, (9 + offsetY) * S, title, {
                fontSize: (8 * S) + 'px', fontFamily: 'monospace', color: '#73eff7'
            }).setOrigin(0.5);
        }

        // 人格代号（大字）
        this.add.text(cx, (compact ? 27 : 20 + offsetY) * S, result.id, {
            fontSize: ((compact ? 17 : 22) * S) + 'px', fontFamily: 'monospace',
            color: result.color || '#ffcd75',
            stroke: '#1a1c2c', strokeThickness: 2 * S
        }).setOrigin(0.5);

        // 中文名
        this.add.text(cx, (compact ? 43 : 40 + offsetY) * S, result.name, {
            fontSize: ((compact ? 9 : 11) * S) + 'px', fontFamily: 'monospace', color: '#f4f4f4'
        }).setOrigin(0.5);

        // 匹配度
        if (result.matchScore !== undefined) {
            this.add.text(cx, (compact ? 54 : 52 + offsetY) * S, `匹配度 ${result.matchScore}%`, {
                fontSize: (8 * S) + 'px', fontFamily: 'monospace', color: '#73eff7'
            }).setOrigin(0.5);
        }

        // 专属台词
        this.add.text(cx, (compact ? 65 : 62 + offsetY) * S, `"${result.quote}"`, {
            fontSize: (8 * S) + 'px', fontFamily: 'monospace', color: '#ffcd75',
            fontStyle: 'italic', wordWrap: { width: (compact ? 104 : 220) * S, useAdvancedWrap: true }, align: 'center'
        }).setOrigin(0.5);

        // 描述
        this.add.text(cx, (compact ? 83 : 76 + offsetY) * S, result.description, {
            fontSize: (7 * S) + 'px', fontFamily: 'monospace', color: '#94b0c2',
            wordWrap: { width: (compact ? 106 : 200) * S, useAdvancedWrap: true }, align: 'center'
        }).setOrigin(0.5, 0);

        // 15维度雷达图
        if (engine) {
            this._drawRadar(
                cx,
                (compact ? 125 : 118 + offsetY) * S,
                (compact ? 15 : 24) * S,
                engine.getRadarData(),
                !compact
            );
        }

    },

    _showFriendship(engine1, engine2) {
        const S = SBTI.SCALE;
        const levels1 = engine1.getDimensionLevels();
        const levels2 = engine2.getDimensionLevels();
        let matches = 0;
        const dims = Object.keys(SBTI.DIMENSIONS);
        dims.forEach(dim => {
            if (levels1[dim] === levels2[dim]) matches++;
        });
        const score = Math.round((matches / dims.length) * 100);
        this.add.text(120 * S, 146 * S, `双人默契度 ${score}%`, {
            fontSize: (8 * S) + 'px', fontFamily: 'monospace', color: '#ffcd75'
        }).setOrigin(0.5);
    },

    _drawRadar(cx, cy, radius, data, showLabels) {
        const S = SBTI.SCALE;
        const g = this.add.graphics();
        const sides = data.length;
        const models = ['self', 'emotion', 'attitude', 'action', 'social'];
        const modelColors = [0xef7d57, 0xb13e53, 0x3b5dc9, 0x38b764, 0xffcd75];

        // 网格
        g.lineStyle(Math.max(1, Math.floor(S / 2)), 0x333c57, 0.4);
        for (let level = 1; level <= 3; level++) {
            const r = (radius / 3) * level;
            const pts = [];
            for (let i = 0; i < sides; i++) {
                const angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
                pts.push({ x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r });
            }
            g.beginPath();
            pts.forEach((p, i) => i === 0 ? g.moveTo(p.x, p.y) : g.lineTo(p.x, p.y));
            g.closePath();
            g.strokePath();
        }

        // 数据多边形
        g.fillStyle(0xef7d57, 0.3);
        g.lineStyle(Math.max(1, Math.floor(S / 2)), 0xef7d57, 0.8);
        g.beginPath();
        data.forEach((dim, i) => {
            const angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
            const r = (radius / 3) * dim.value;
            const px = cx + Math.cos(angle) * r;
            const py = cy + Math.sin(angle) * r;
            i === 0 ? g.moveTo(px, py) : g.lineTo(px, py);
        });
        g.closePath();
        g.fillPath();
        g.strokePath();

        // 顶点圆点
        data.forEach((dim, i) => {
            const angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
            const r = (radius / 3) * dim.value;
            const px = cx + Math.cos(angle) * r;
            const py = cy + Math.sin(angle) * r;
            const mi = models.indexOf(dim.model);
            g.fillStyle(modelColors[mi] || 0xffffff, 1);
            g.fillCircle(px, py, 2 * S);
        });

        // 标签
        if (showLabels) {
            data.forEach((dim, i) => {
                const angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
                const lx = cx + Math.cos(angle) * (radius + 10 * S);
                const ly = cy + Math.sin(angle) * (radius + 10 * S);
                this.add.text(lx, ly, dim.label, {
                    fontSize: (6 * S) + 'px', fontFamily: 'monospace', color: '#94b0c2'
                }).setOrigin(0.5);
            });
        }
    }
});
