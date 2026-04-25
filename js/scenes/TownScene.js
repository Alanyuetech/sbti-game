window.SBTI = window.SBTI || {};
SBTI.TownScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function TownScene() {
        Phaser.Scene.call(this, { key: 'TownScene' });
    },
    create() {
        const S = SBTI.SCALE;
        this.physics.world.setBounds(0, 0, 480 * S, 320 * S);
        this.cameras.main.setBounds(0, 0, 480 * S, 320 * S);

        // 初始化SBTI引擎
        const playerCount = SBTI.gameState.mode === 'dual' ? 2 : 1;
        SBTI.gameState.playerEngines = [];
        for (let i = 0; i < playerCount; i++) {
            SBTI.gameState.playerEngines.push(new SBTI.SBTIEngine());
        }
        SBTI.gameState.currentEngine = SBTI.gameState.playerEngines[0];
        SBTI.audio.playBGM('town');

        // 收集墙壁（需要在创建玩家后再添加碰撞）
        this.walls = [];

        // 绘制小镇地图
        this._buildMap();

        // 创建NPC
        this.npcs = [];
        this._createNPCs();
        this._refreshNPCProgress();

        // 创建玩家
        this.players = [];
        const p1 = SBTI.gameState.players[0];
        this.players.push(new SBTI.Player(this, 240 * S, 160 * S, {
            colorIdx: p1.colorIdx, hairIdx: p1.hairIdx,
            controls: { up: 'W', down: 'S', left: 'A', right: 'D', interact: 'E' }
        }));

        if (SBTI.gameState.mode === 'dual' && SBTI.gameState.players.length > 1) {
            const p2 = SBTI.gameState.players[1];
            this.players.push(new SBTI.Player(this, 250 * S, 160 * S, {
                colorIdx: p2.colorIdx, hairIdx: p2.hairIdx,
                controls: { up: 'UP', down: 'DOWN', left: 'LEFT', right: 'RIGHT', interact: 'ENTER' }
            }));
        }

        // 碰撞：玩家 vs NPC + 墙壁
        this.players.forEach(p => {
            this.npcs.forEach(n => this.physics.add.collider(p.sprite, n.sprite));
            this.walls.forEach(w => this.physics.add.collider(p.sprite, w));
        });

        // 相机跟随
        this.cameras.main.startFollow(this.players[0].sprite, true, 0.1, 0.1);

        // UI: 进度条
        this.progressText = this.add.text(5 * S, 5 * S, '', {
            fontSize: (6 * S) + 'px', fontFamily: 'monospace', color: '#ffcd75',
            backgroundColor: '#000000cc', padding: { x: S, y: S }
        }).setScrollFactor(0).setDepth(10);
        this._updateProgress();

        // 互动提示
        this.interactHint = this.add.text(120 * S, 140 * S, '', {
            fontSize: (7 * S) + 'px', fontFamily: 'monospace', color: '#ffcd75',
            backgroundColor: '#000000cc', padding: { x: 2 * S, y: S }
        }).setOrigin(0.5).setScrollFactor(0).setDepth(10).setVisible(false);

        this.inDialogue = false;

        // 在create中注册一次resume监听
        this.events.on('resume', () => {
            this.inDialogue = false;
            this._refreshNPCProgress();
            this._updateProgress();
            if (SBTI.gameState.completedEncounters.length >= SBTI.ENCOUNTERS.length) {
                this._goToResults(true);
            }
        });
    },

    update(time, delta) {
        if (this.inDialogue) return;
        this.players.forEach(p => p.update(time, delta));
        this.npcs.forEach(n => n.update(time, delta));

        // 互动检测
        let nearNPC = null;
        for (const p of this.players) {
            if (p.isInteractPressed()) {
                nearNPC = this.npcs.find(n => this._npcHasAvailableEncounter(n) && n.isPlayerNearby(p.sprite));
                if (nearNPC) {
                    this._startEncounter(nearNPC, p);
                    break;
                }
            }
        }

        // 显示提示
        const anyNear = this.npcs.find(n => this._npcHasAvailableEncounter(n) &&
            this.players.some(p => n.isPlayerNearby(p.sprite)));
        if (anyNear) {
            this.interactHint.setVisible(true).setText('按 E/Enter 对话');
        } else {
            this.interactHint.setVisible(false);
        }

        // 完成检测
        if (SBTI.gameState.completedEncounters.length >= SBTI.ENCOUNTERS.length) {
            this._goToResults(false);
        }
    },

    _buildMap() {
        const S = SBTI.SCALE;
        const areas = [
            { name: 'mirror_house', x: 3, y: 3, label: '镜子屋' },
            { name: 'emotion_park', x: 25, y: 3, label: '情绪公园' },
            { name: 'attitude_mall', x: 3, y: 15, label: '态度商场' },
            { name: 'action_site', x: 25, y: 15, label: '行动工地' },
            { name: 'social_plaza', x: 14, y: 15, label: '社交广场' },
            { name: 'tavern', x: 14, y: 3, label: '酒馆' }
        ];

        // 地面
        for (let ty = 0; ty < 20; ty++) {
            for (let tx = 0; tx < 30; tx++) {
                const x = tx * 16 * S; const y = ty * 16 * S;
                // 道路
                if ((ty >= 8 && ty <= 11) || (tx >= 12 && tx <= 17)) {
                    this.add.image(x, y, 'tile_road');
                } else {
                    this.add.image(x, y, 'tile_grass');
                }
            }
        }

        // 中心广场
        for (let ty = 8; ty <= 11; ty++) {
            for (let tx = 12; tx <= 17; tx++) {
                this.add.image(tx * 16 * S, ty * 16 * S, 'tile_stone');
            }
        }

        // 区域入口
        areas.forEach(a => {
            const bx = a.x * 16 * S; const by = a.y * 16 * S;
            this.add.image(bx, by, `entrance_${a.name}`);
            this.add.text(bx + 8 * S, by + 20 * S, a.label, {
                fontSize: (6 * S) + 'px', fontFamily: 'monospace', color: '#f4f4f4',
                backgroundColor: '#000000aa', padding: { x: S, y: 0 }
            }).setOrigin(0.5);

            // 不可穿越的墙壁
            const wall = this.physics.add.staticImage(bx + 8 * S, by + 8 * S);
            wall.setImmovable(true);
            wall.body.setSize(16 * S, 16 * S);
            wall.setVisible(false);
            this.walls.push(wall);
        });

        // 装饰树
        const trees = [[0,0],[7,0],[22,0],[29,0],[0,12],[29,12],[0,19],[29,19],[7,19],[22,19]];
        trees.forEach(([tx, ty]) => {
            this.add.image(tx * 16 * S, ty * 16 * S, 'tile_tree');
            const wall = this.physics.add.staticImage(tx * 16 * S + 8 * S, ty * 16 * S + 8 * S);
            wall.setImmovable(true);
            wall.body.setSize(12 * S, 6 * S);
            wall.body.setOffset(2 * S, 10 * S);
            wall.setVisible(false);
            this.walls.push(wall);
        });

        // 路灯
        [[12, 8], [17, 8], [12, 11], [17, 11]].forEach(([tx, ty]) => {
            this.add.image(tx * 16 * S, ty * 16 * S, 'tile_lamp');
        });
    },

    _createNPCs() {
        const S = SBTI.SCALE;
        const positions = {
            mirror_house: [{ x: 60, y: 75 }, { x: 90, y: 65 }, { x: 50, y: 90 }],
            emotion_park: [{ x: 420, y: 75 }, { x: 440, y: 85 }, { x: 400, y: 90 }],
            attitude_mall: [{ x: 60, y: 270 }, { x: 80, y: 255 }, { x: 50, y: 265 }],
            action_site: [{ x: 420, y: 270 }, { x: 440, y: 255 }, { x: 400, y: 265 }],
            social_plaza: [{ x: 230, y: 260 }, { x: 250, y: 270 }, { x: 215, y: 255 }],
            tavern: [{ x: 230, y: 75 }, { x: 250, y: 80 }, { x: 240, y: 70 }]
        };

        for (const area of SBTI.SPRITES.AREA_NAMES) {
            const count = area === 'tavern' ? 1 : 3;
            const npcsForArea = SBTI.ENCOUNTERS.filter(e => e.area === area);
            const encountersPerNPC = Math.ceil(npcsForArea.length / count);
            for (let i = 0; i < count; i++) {
                const basePos = positions[area][i] || { x: 240, y: 160 };
                const assignedEncounters = npcsForArea
                    .slice(i * encountersPerNPC, (i + 1) * encountersPerNPC)
                    .map(e => e.id);
                const npcNames = {
                    mirror_house: ['镜灵','倒影','回声'],
                    emotion_park: ['暖暖','泪泪','笑笑'],
                    attitude_mall: ['挑剔','佛系','潮流'],
                    action_site: ['工头','快快','蜗牛'],
                    social_plaza: ['社牛','话唠','影子'],
                    tavern: ['酒保']
                };
                const npc = new SBTI.NPC(this, basePos.x * S, basePos.y * S, {
                    area: area, index: i,
                    name: (npcNames[area] && npcNames[area][i]) || 'NPC',
                    encounterId: assignedEncounters[0] || null,
                    encounterIds: assignedEncounters
                });
                this.npcs.push(npc);
            }
        }
    },

    _startEncounter(npc, player) {
        const encounterId = this._getNextEncounterId(npc);
        const encounter = SBTI.ENCOUNTERS.find(e => e.id === encounterId);
        if (!encounter) return;

        this.inDialogue = true;
        SBTI.audio.playSFX('discover');

        this.scene.launch('DialogueScene', {
            encounter, npc,
            playerIndex: this.players.indexOf(player),
            mode: SBTI.gameState.mode
        });
        this.scene.pause();
    },

    _getCompletedSet() {
        return new Set(SBTI.gameState.completedEncounters || []);
    },

    _getNPCEncounterIds(npc) {
        return npc.config.encounterIds || (npc.config.encounterId ? [npc.config.encounterId] : []);
    },

    _getNextEncounterId(npc) {
        const completed = this._getCompletedSet();
        return this._getNPCEncounterIds(npc).find(id => !completed.has(id));
    },

    _npcHasAvailableEncounter(npc) {
        return !!this._getNextEncounterId(npc);
    },

    _completeEncounter(npc, encounterId) {
        if (!SBTI.gameState.completedEncounters.includes(encounterId)) {
            SBTI.gameState.completedEncounters.push(encounterId);
        }
        if (npc) {
            const remaining = this._getNPCEncounterIds(npc)
                .filter(id => !SBTI.gameState.completedEncounters.includes(id))
                .length;
            npc.setRemainingEncounters(remaining);
        }
    },

    _refreshNPCProgress() {
        if (!this.npcs) return;
        this.npcs.forEach(npc => {
            const remaining = this._getNPCEncounterIds(npc)
                .filter(id => !SBTI.gameState.completedEncounters.includes(id))
                .length;
            npc.setRemainingEncounters(remaining);
        });
    },

    _goToResults(withDelay) {
        if (this.ending) return;
        this.ending = true;
        SBTI.audio.stopBGM();
        if (withDelay) {
            this.time.delayedCall(500, () => this.scene.start('ResultScene'));
        } else {
            this.scene.start('ResultScene');
        }
    },

    _updateProgress() {
        const done = SBTI.gameState.completedEncounters.length;
        const total = SBTI.ENCOUNTERS.length;
        this.progressText.setText(`进度: ${done}/${total}`);
    }
});
