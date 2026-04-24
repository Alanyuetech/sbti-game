window.SBTI = window.SBTI || {};
SBTI.ResultScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function ResultScene() {
        Phaser.Scene.call(this, { key: 'ResultScene' });
    },
    create() {
        this.cameras.main.setBackgroundColor('#1a1c2c');
        SBTI.audio.playBGM('result');

        const engines = [];
        if (SBTI.gameState.mode === 'dual') {
            // 双人模式：每个玩家需要独立引擎（简化处理：共享一个引擎的结果）
            engines.push(SBTI.gameState.currentEngine);
        } else {
            engines.push(SBTI.gameState.currentEngine);
        }

        const result = engines[0].matchPersonality();
        this._showResult(result, 120, 0);

        // 重新开始提示
        this.add.text(120, 152, '按 R 重新开始', {
            fontSize: '5px', fontFamily: 'monospace', color: '#566c86'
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
        // 闪光效果
        const flash = this.add.rectangle(120, 80, 240, 160, 0xffffff, 1);
        this.tweens.add({ targets: flash, alpha: 0, duration: 800 });

        // 人格代号（大字）
        this.add.text(cx, 20 + offsetY, result.id, {
            fontSize: '20px', fontFamily: 'monospace',
            color: result.color || '#ffcd75',
            stroke: '#1a1c2c', strokeThickness: 2
        }).setOrigin(0.5);

        // 中文名
        this.add.text(cx, 38 + offsetY, result.name, {
            fontSize: '10px', fontFamily: 'monospace', color: '#f4f4f4'
        }).setOrigin(0.5);

        // 匹配度
        if (result.matchScore !== undefined) {
            this.add.text(cx, 50 + offsetY, `匹配度 ${result.matchScore}%`, {
                fontSize: '6px', fontFamily: 'monospace', color: '#73eff7'
            }).setOrigin(0.5);
        }

        // 专属台词
        this.add.text(cx, 60 + offsetY, `"${result.quote}"`, {
            fontSize: '6px', fontFamily: 'monospace', color: '#ffcd75',
            fontStyle: 'italic'
        }).setOrigin(0.5);

        // 描述
        this.add.text(cx, 72 + offsetY, result.description, {
            fontSize: '5px', fontFamily: 'monospace', color: '#94b0c2',
            wordWrap: { width: 200 }, align: 'center'
        }).setOrigin(0.5, 0);

        // 15维度雷达图
        if (SBTI.gameState.currentEngine) {
            this._drawRadar(cx, 110 + offsetY, 30, SBTI.gameState.currentEngine.getRadarData());
        }

        SBTI.audio.playSFX('fanfare');
    },

    _drawRadar(cx, cy, radius, data) {
        const g = this.add.graphics();
        const sides = data.length;
        const models = ['self', 'emotion', 'attitude', 'action', 'social'];
        const modelColors = [0xef7d57, 0xb13e53, 0x3b5dc9, 0x38b764, 0xffcd75];

        // 网格
        g.lineStyle(1, 0x333c57, 0.3);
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
        g.lineStyle(1, 0xef7d57, 0.8);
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
            g.fillCircle(px, py, 2);
        });

        // 标签
        data.forEach((dim, i) => {
            const angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
            const lx = cx + Math.cos(angle) * (radius + 10);
            const ly = cy + Math.sin(angle) * (radius + 10);
            this.add.text(lx, ly, dim.label, {
                fontSize: '3px', fontFamily: 'monospace', color: '#94b0c2'
            }).setOrigin(0.5);
        });
    }
});
