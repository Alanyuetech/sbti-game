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

        const engines = [];
        if (SBTI.gameState.mode === 'dual') {
            engines.push(SBTI.gameState.currentEngine);
        } else {
            engines.push(SBTI.gameState.currentEngine);
        }

        const result = engines[0].matchPersonality();
        this._showResult(result, 120 * S, 0);

        // 重新开始提示
        this.add.text(120 * S, 153 * S, '按 R 重新开始', {
            fontSize: (7 * S) + 'px', fontFamily: 'monospace', color: '#566c86'
        }).setOrigin(0.5);

        this.input.keyboard.on('keydown-R', () => {
            SBTI.audio.stopBGM();
            SBTI.gameState = {
                mode: null, players: [], completedEncounters: [],
                scores: {}, drunkTriggered: false, currentEngine: null
            };
            this.scene.start('TitleScene');
        });
    },

    _showResult(result, cx, offsetY) {
        const S = SBTI.SCALE;
        // 闪光效果
        const flash = this.add.rectangle(120 * S, 80 * S, 240 * S, 160 * S, 0xffffff, 1);
        this.tweens.add({ targets: flash, alpha: 0, duration: 800 });

        // 人格代号（大字）
        this.add.text(cx, (20 + offsetY) * S, result.id, {
            fontSize: (22 * S) + 'px', fontFamily: 'monospace',
            color: result.color || '#ffcd75',
            stroke: '#1a1c2c', strokeThickness: 2 * S
        }).setOrigin(0.5);

        // 中文名
        this.add.text(cx, (40 + offsetY) * S, result.name, {
            fontSize: (11 * S) + 'px', fontFamily: 'monospace', color: '#f4f4f4'
        }).setOrigin(0.5);

        // 匹配度
        if (result.matchScore !== undefined) {
            this.add.text(cx, (52 + offsetY) * S, `匹配度 ${result.matchScore}%`, {
                fontSize: (8 * S) + 'px', fontFamily: 'monospace', color: '#73eff7'
            }).setOrigin(0.5);
        }

        // 专属台词
        this.add.text(cx, (62 + offsetY) * S, `"${result.quote}"`, {
            fontSize: (8 * S) + 'px', fontFamily: 'monospace', color: '#ffcd75',
            fontStyle: 'italic', wordWrap: { width: 220 * S }, align: 'center'
        }).setOrigin(0.5);

        // 描述
        this.add.text(cx, (76 + offsetY) * S, result.description, {
            fontSize: (7 * S) + 'px', fontFamily: 'monospace', color: '#94b0c2',
            wordWrap: { width: 200 * S }, align: 'center'
        }).setOrigin(0.5, 0);

        // 15维度雷达图
        if (SBTI.gameState.currentEngine) {
            this._drawRadar(cx, (118 + offsetY) * S, 24 * S, SBTI.gameState.currentEngine.getRadarData());
        }

        SBTI.audio.playSFX('fanfare');
    },

    _drawRadar(cx, cy, radius, data) {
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
        data.forEach((dim, i) => {
            const angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
            const lx = cx + Math.cos(angle) * (radius + 10 * S);
            const ly = cy + Math.sin(angle) * (radius + 10 * S);
            this.add.text(lx, ly, dim.label, {
                fontSize: (6 * S) + 'px', fontFamily: 'monospace', color: '#94b0c2'
            }).setOrigin(0.5);
        });
    }
});
