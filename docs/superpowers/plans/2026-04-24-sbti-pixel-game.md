# SBTI 像素冒险 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 实现一款GBA风格的SBTI像素冒险RPG，支持单人和双人同屏模式，通过双击index.html启动。

**Architecture:** Phaser 3游戏引擎 via CDN。所有资源（像素精灵、音频）用代码生成。使用全局命名空间 `window.SBTI` 组织模块。场景顺序：Title → ModeSelect → CharSelect → Town → Dialogue → Result。SBTI计算引擎独立于游戏逻辑，追踪15个维度的L/M/H评分。

**Tech Stack:** Phaser 3, Canvas, Web Audio API, 原生JavaScript（ES6 class）

---

## 全局约定

- 所有文件通过 `<script>` 标签加载（非ES模块，支持 file:// 协议）
- 全局命名空间：`window.SBTI = window.SBTI || {}`
- 每个文件将自己的类/对象挂载到 `SBTI` 上
- 基础分辨率 240x160，像素完美缩放（image-rendering: pixelated）
- 调色板统一使用 `SBTI.PALETTE`（32色GBA风格）
- 游戏状态存储在 `SBTI.gameState`，在场景间共享

## 文件结构与加载顺序

```
index.html 加载顺序：
1. Phaser 3 CDN
2. js/data/sprites.js          — 精灵像素数据
3. js/data/personalities.js    — 27种人格定义
4. js/data/encounters.js       — 31个遭遇事件
5. js/systems/sprite-generator.js  — 精灵→纹理转换
6. js/systems/sbti-engine.js   — SBTI计算引擎
7. js/systems/audio-manager.js — 芯片音乐
8. js/entities/Player.js       — 玩家实体
9. js/entities/NPC.js          — NPC实体
10. js/scenes/TitleScene.js
11. js/scenes/ModeSelectScene.js
12. js/scenes/CharSelectScene.js
13. js/scenes/TownScene.js
14. js/scenes/DialogueScene.js
15. js/scenes/ResultScene.js
16. js/main.js                 — Phaser配置和启动
```

---

### Task 1: 项目基础 — index.html + main.js

**Files:**
- Create: `index.html`
- Create: `js/main.js`

- [ ] **Step 1: 创建 index.html**

包含：
- meta viewport
- Phaser 3 CDN `<script src="https://cdn.jsdelivr.net/npm/phaser@3.80.1/dist/phaser.min.js"></script>`
- 按加载顺序引入所有JS文件
- 全屏黑色背景，居中canvas
- CSS: `image-rendering: pixelated` 和 `image-rendering: crisp-edges`
- `<div id="game">` 容器

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SBTI 像素冒险</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #000; display: flex; justify-content: center; align-items: center; height: 100vh; overflow: hidden; }
        canvas { image-rendering: pixelated; image-rendering: crisp-edges; }
    </style>
</head>
<body>
    <div id="game"></div>
    <script src="https://cdn.jsdelivr.net/npm/phaser@3.80.1/dist/phaser.min.js"></script>
    <!-- 按依赖顺序加载 -->
    <script src="js/data/sprites.js"></script>
    <script src="js/data/personalities.js"></script>
    <script src="js/data/encounters.js"></script>
    <script src="js/systems/sprite-generator.js"></script>
    <script src="js/systems/sbti-engine.js"></script>
    <script src="js/systems/audio-manager.js"></script>
    <script src="js/entities/Player.js"></script>
    <script src="js/entities/NPC.js"></script>
    <script src="js/scenes/TitleScene.js"></script>
    <script src="js/scenes/ModeSelectScene.js"></script>
    <script src="js/scenes/CharSelectScene.js"></script>
    <script src="js/scenes/TownScene.js"></script>
    <script src="js/scenes/DialogueScene.js"></script>
    <script src="js/scenes/ResultScene.js"></script>
    <script src="js/main.js"></script>
</body>
</html>
```

- [ ] **Step 2: 创建 js/main.js**

Phaser游戏配置：
- 类型：CANVAS
- 宽度：240，高度：160（GBA原生）
- zoom: 4（最终显示960x640）
- 像素完美渲染：`antialias: false, pixelArt: true, roundPixels: true`
- 场景列表：[TitleScene, ModeSelectScene, CharSelectScene, TownScene, DialogueScene, ResultScene]
- 物理引擎：简单arcade（重力0，用于碰撞检测）
- 初始化全局状态 `SBTI.gameState = { mode: null, players: [], encounters: [], scores: {}, drunkTriggered: false }`

```javascript
window.SBTI = window.SBTI || {};
SBTI.gameState = {
    mode: null,          // 'single' | 'dual'
    players: [],         // [{color, hair, x, y}]
    completedEncounters: [],
    scores: {},          // { dimensionId: score }
    drunkTriggered: false
};

const config = {
    type: Phaser.CANVAS,
    width: 240,
    height: 160,
    parent: 'game',
    zoom: 4,
    pixelArt: true,
    backgroundColor: '#1a1c2c',
    physics: {
        default: 'arcade',
        arcade: { gravity: { y: 0 } }
    },
    scene: [
        SBTI.TitleScene,
        SBTI.ModeSelectScene,
        SBTI.CharSelectScene,
        SBTI.TownScene,
        SBTI.DialogueScene,
        SBTI.ResultScene
    ]
};

const game = new Phaser.Game(config);
```

- [ ] **Step 3: 创建目录结构**

```bash
mkdir -p js/data js/systems js/entities js/scenes
```

- [ ] **Step 4: 验证基础加载**

在浏览器打开 index.html，确认控制台无报错，Phaser canvas正常显示（黑屏即可，场景稍后实现）。

---

### Task 2: 精灵数据 — sprites.js

**Files:**
- Create: `js/data/sprites.js`

- [ ] **Step 1: 定义GBA调色板**

32色调色板（参考 PICO-8 扩展 + GBA风格），挂载到 `SBTI.PALETTE`：

```javascript
window.SBTI = window.SBTI || {};

SBTI.PALETTE = [
    '#1a1c2c', '#5d275d', '#b13e53', '#ef7d57',  // 0-3: 深色系
    '#ffcd75', '#a7f070', '#38b764', '#257179',   // 4-7: 自然色
    '#29366f', '#3b5dc9', '#41a6f6', '#73eff7',   // 8-11: 蓝色系
    '#f4f4f4', '#94b0c2', '#566c86', '#333c57',   // 12-15: 灰色系
    '#2c2137', '#764462', '#d77355', '#f5b964',   // 16-19: 暖色
    '#c4a65a', '#7daa52', '#2d7d42', '#1e5a6e',   // 20-23: 绿色系
    '#1e3a5f', '#3060a0', '#5cacee', '#a0d8ef',   // 24-27: 天空色
    '#e8d4a0', '#c0a060', '#804020', '#602010'    // 28-31: 棕色系
];
```

- [ ] **Step 2: 定义角色精灵模板**

创建 `SBTI.SPRITES` 对象，包含以下精灵数据。每个精灵用二维数组表示，每个值是调色板索引（0=透明）。

**角色身体模板** (16x24, 4帧行走动画)：
- 定义基础身体模板 `bodyBase`，包含头部、身体、腿部
- 定义4个行走帧（站立、左脚前、站立、右脚前）
- 角色外观通过替换颜色索引实现（换色不换形状）

**NPC精灵** (16x24)：
- 16个NPC各有独特外观（用不同颜色和细节区分）
- 每个 NPC 有 idle 动画（2帧：轻微上下浮动）

**建筑图块** (16x16)：
- 地面草地、道路、地砖
- 建筑外墙、门、窗、屋顶
- 树木、花坛、路灯
- 6个区域的入口标识（镜子屋、情绪公园、态度商场、行动工地、社交广场、酒馆）

**UI元素**：
- 对话框边框图块
- 选择光标精灵
- 雷达图绘制（代码绘制，非精灵）
- SBTI logo 像素文字

实现者需要为上述所有精灵生成完整的像素数据。每个精灵定义为：
```javascript
{
    name: 'player_body',
    width: 16,
    height: 24,
    frames: [
        [ [0,0,0,12,12,12,12,0,0,0,0,0,0,0,0,0], ... ], // 帧0
        [ [0,0,0,12,12,12,12,0,0,0,0,0,0,0,0,0], ... ], // 帧1
        ...
    ]
}
```

数据量较大，实现者应确保所有精灵视觉上可辨识且风格统一。

---

### Task 3: 人格数据 — personalities.js

**Files:**
- Create: `js/data/personalities.js`

- [ ] **Step 1: 定义27种人格类型**

挂载到 `SBTI.PERSONALITIES`，数组格式，每个人格包含：

```javascript
SBTI.PERSONALITIES = [
    {
        id: 'CTRL',
        name: '拿捏者',
        quote: '怎么样，被我拿捏了吧？',
        description: '行走的任务管理器，擅长控场和理清局面。生活的最后一块备份硬盘。',
        color: '#ef7d57',       // 主题色（用于结果卡）
        dimensions: {           // 理想维度分布（用于匹配计算）
            self_awareness: 'H',
            self_esteem: 'H',
            self_consistency: 'H',
            emotion_expression: 'L',
            emotion_stability: 'H',
            emotion_depth: 'M',
            attitude_openness: 'M',
            attitude_judgment: 'H',
            attitude_values: 'H',
            action_decisiveness: 'H',
            action_execution: 'H',
            action_drive: 'H',
            social_style: 'M',
            social_boundary: 'H',
            social_energy: 'M'
        }
    },
    // ... 其余26种人格，每个人都有唯一的 dimensions 分布
];
```

实现者需为全部27种人格定义完整的 `dimensions` 映射。维度组合应确保：
- 每种人格的15维度L/M/H组合在逻辑上一致（如 BOSS 大量H，DEAD 大量L）
- 27种人格的维度组合互不重复
- HHHH 不需要 dimensions（当匹配度<60%时触发）
- DRUNK 的维度分布中 emotion 相关维度特别高

- [ ] **Step 2: 定义维度元数据**

```javascript
SBTI.DIMENSIONS = {
    // 自我模型
    self_awareness:    { model: 'self',     name: '自我认知', index: 0 },
    self_esteem:       { model: 'self',     name: '自尊水平', index: 1 },
    self_consistency:  { model: 'self',     name: '自我一致', index: 2 },
    // 情绪模型
    emotion_expression: { model: 'emotion', name: '情绪表达', index: 3 },
    emotion_stability:  { model: 'emotion', name: '情绪稳定', index: 4 },
    emotion_depth:      { model: 'emotion', name: '情感深度', index: 5 },
    // 态度模型
    attitude_openness:  { model: 'attitude', name: '开放性',  index: 6 },
    attitude_judgment:  { model: 'attitude', name: '判断模式', index: 7 },
    attitude_values:    { model: 'attitude', name: '价值取向', index: 8 },
    // 行动模型
    action_decisiveness: { model: 'action', name: '果断度',   index: 9 },
    action_execution:    { model: 'action', name: '执行力',   index: 10 },
    action_drive:        { model: 'action', name: '行动驱动', index: 11 },
    // 社交模型
    social_style:    { model: 'social', name: '社交风格', index: 12 },
    social_boundary: { model: 'social', name: '边界感',   index: 13 },
    social_energy:   { model: 'social', name: '社交能量', index: 14 }
};
```

---

### Task 4: 遭遇事件数据 — encounters.js

**Files:**
- Create: `js/data/encounters.js`

- [ ] **Step 1: 定义31个遭遇事件**

挂载到 `SBTI.ENCOUNTERS`，数组格式。每个遭遇包含：

```javascript
SBTI.ENCOUNTERS = [
    {
        id: 'mirror_01',
        area: 'mirror_house',       // 所属区域
        npcId: 'mirror_npc_1',      // 对应NPC
        trigger: 'interact',        // 触发方式：interact（与NPC对话）
        scenario: '你在镜子屋看到一面巨大的镜子，镜中的你突然开口说话了："嘿，你觉得你自己是个什么样的人？"',
        choices: [
            {
                text: '我很清楚自己是谁，想做什么',
                effects: { self_awareness: 2, self_esteem: 1 }
            },
            {
                text: '说实话...我也不太确定',
                effects: { self_awareness: -1, self_consistency: -1 }
            },
            {
                text: '管他呢，做好眼前的事就行了',
                effects: { self_awareness: -1, action_decisiveness: 1 }
            }
        ],
        dualSpecial: null           // 双人模式特殊效果（null=无）
    },
    // ... 其余30个遭遇事件
];
```

分配规则：
- 镜子屋（自我）：6个遭遇，主要影响 self_* 维度
- 情绪公园（情绪）：6个遭遇，主要影响 emotion_* 维度
- 态度商场（态度）：6个遭遇，主要影响 attitude_* 维度
- 行动工地（行动）：6个遭遇，主要影响 action_* 维度
- 社交广场（社交）：6个遭遇，主要影响 social_* 维度
- 酒馆（隐藏）：1个遭遇（"来一杯"触发DRUNK判定）

每个遭遇的情境描述应符合SBTI的荒诞幽默风格，贴近中国年轻人的日常生活场景。选择题的 effects 值范围 -2 到 +2。

部分遭遇（约8个）包含 `dualSpecial` 字段，定义双人模式下的特殊交互效果：
```javascript
dualSpecial: {
    description: '你的同伴也在旁边，TA会怎么做？',
    crossEffects: {
        // 对方选择的key → 对己方的影响
        'help':    { social_boundary: 1 },
        'watch':   { social_boundary: -1, social_energy: -1 }
    }
}
```

---

### Task 5: 精灵生成器 — sprite-generator.js

**Files:**
- Create: `js/systems/sprite-generator.js`

- [ ] **Step 1: 实现精灵数据到Phaser纹理的转换器**

```javascript
SBTI.SpriteGenerator = {
    // 将像素数组生成Phaser纹理
    // pixelData: 二维数组，每个值是调色板索引（0=透明）
    generateTexture(scene, key, pixelData, width, height) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = pixelData.length;
        const ctx = canvas.getContext('2d');
        const palette = SBTI.PALETTE;

        for (let y = 0; y < pixelData.length; y++) {
            for (let x = 0; x < pixelData[y].length; x++) {
                const colorIdx = pixelData[y][x];
                if (colorIdx > 0) {
                    ctx.fillStyle = palette[colorIdx % palette.length];
                    ctx.fillRect(x, y, 1, 1);
                }
            }
        }
        scene.textures.addCanvas(key, canvas);
    },

    // 批量注册所有精灵到场景
    registerAll(scene) {
        const sprites = SBTI.SPRITES;
        for (const [key, sprite] of Object.entries(sprites)) {
            if (sprite.frames) {
                // 多帧精灵 → spritesheet
                const canvas = document.createElement('canvas');
                canvas.width = sprite.width * sprite.frames.length;
                canvas.height = sprite.height;
                const ctx = canvas.getContext('2d');
                sprite.frames.forEach((frame, frameIdx) => {
                    for (let y = 0; y < frame.length; y++) {
                        for (let x = 0; x < frame[y].length; x++) {
                            const c = frame[y][x];
                            if (c > 0) {
                                ctx.fillStyle = SBTI.PALETTE[c % SBTI.PALETTE.length];
                                ctx.fillRect(frameIdx * sprite.width + x, y, 1, 1);
                            }
                        }
                    }
                });
                scene.textures.addSpriteSheet(key, canvas, {
                    frameWidth: sprite.width,
                    frameHeight: sprite.height
                });
            } else {
                // 单帧精灵
                this.generateTexture(scene, key, sprite.data, sprite.width, sprite.height);
            }
        }
    },

    // 生成带颜色的角色变体
    generatePlayerSprite(scene, key, bodyTemplate, colorMap) {
        // colorMap: { 调色板原始索引 → 新颜色索引 } 替换特定区域颜色
        // 用于角色自定义
        // ...
    }
};
```

---

### Task 6: SBTI计算引擎 — sbti-engine.js

**Files:**
- Create: `js/systems/sbti-engine.js`

- [ ] **Step 1: 实现SBTI评分和匹配引擎**

```javascript
SBTI.SBTIEngine = class {
    constructor() {
        this.scores = {};
        this.drunkTriggered = false;
        // 初始化所有维度为0
        Object.keys(SBTI.DIMENSIONS).forEach(dim => {
            this.scores[dim] = 0;
        });
    }

    // 应用一个选择的效果
    applyChoice(choiceEffects) {
        for (const [dim, value] of Object.entries(choiceEffects)) {
            if (this.scores[dim] !== undefined) {
                this.scores[dim] += value;
            }
        }
    }

    // 将累积分数转为 L/M/H
    getDimensionLevels() {
        const levels = {};
        for (const [dim, score] of Object.entries(this.scores)) {
            if (score <= -3) levels[dim] = 'L';
            else if (score >= 3) levels[dim] = 'H';
            else levels[dim] = 'M';
        }
        return levels;
    }

    // 匹配到人格类型
    matchPersonality() {
        // 隐藏类型优先检测
        if (this.drunkTriggered) {
            return SBTI.PERSONALITIES.find(p => p.id === 'DRUNK');
        }

        const levels = this.getDimensionLevels();
        let bestMatch = null;
        let bestScore = -1;

        for (const personality of SBTI.PERSONALITIES) {
            if (personality.id === 'HHHH' || personality.id === 'DRUNK') continue;
            const matchPercent = this.calculateMatch(levels, personality.dimensions);
            if (matchPercent > bestScore) {
                bestScore = matchPercent;
                bestMatch = personality;
            }
        }

        // 如果最高匹配度 < 60%，返回 HHHH
        if (bestScore < 60) {
            return SBTI.PERSONALITIES.find(p => p.id === 'HHHH');
        }

        return { ...bestMatch, matchScore: bestScore };
    }

    // 计算匹配百分比
    calculateMatch(playerLevels, targetDimensions) {
        let matches = 0;
        let total = 0;
        for (const dim of Object.keys(SBTI.DIMENSIONS)) {
            total++;
            if (playerLevels[dim] === targetDimensions[dim]) {
                matches++;
            }
        }
        return Math.round((matches / total) * 100);
    }

    // 触发酒鬼判定
    triggerDrunk() {
        this.drunkTriggered = true;
    }

    // 重置
    reset() {
        Object.keys(this.scores).forEach(dim => { this.scores[dim] = 0; });
        this.drunkTriggered = false;
    }

    // 生成15维度雷达图数据
    getRadarData() {
        const levels = this.getDimensionLevels();
        const data = [];
        for (const [dim, meta] of Object.entries(SBTI.DIMENSIONS)) {
            data.push({
                label: meta.name,
                value: levels[dim] === 'L' ? 1 : levels[dim] === 'M' ? 2 : 3,
                level: levels[dim]
            });
        }
        return data;
    }
};
```

---

### Task 7: 芯片音乐管理器 — audio-manager.js

**Files:**
- Create: `js/systems/audio-manager.js`

- [ ] **Step 1: 实现Web Audio API芯片音乐系统**

```javascript
SBTI.AudioManager = class {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.currentBGM = null;
        this.bgmGain = null;
        this.initialized = false;
    }

    init() {
        if (this.initialized) return;
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.3;
        this.masterGain.connect(this.ctx.destination);
        this.bgmGain = this.ctx.createGain();
        this.bgmGain.gain.value = 0.5;
        this.bgmGain.connect(this.masterGain);
        this.initialized = true;
    }

    // 播放单个音符
    playNote(frequency, duration, type = 'square', gainNode = null) {
        if (!this.initialized) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.value = frequency;
        gain.gain.value = 0.3;
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(gainNode || this.masterGain);
        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    }

    // 定义BGM旋律（音符频率 + 节拍时长）
    // 使用简单音序器循环播放

    playBGM(name) {
        this.stopBGM();
        const tracks = {
            title:    { notes: [...], tempo: 140, type: 'square' },
            town:     { notes: [...], tempo: 120, type: 'triangle' },
            dialogue: { notes: [...], tempo: 100, type: 'sine' },
            result:   { notes: [...], tempo: 160, type: 'square' }
        };
        // 循环播放逻辑...
    }

    stopBGM() {
        if (this.currentBGM) {
            clearTimeout(this.currentBGM.timer);
            this.currentBGM = null;
        }
    }

    // 音效
    playSFX(name) {
        const sfx = {
            select:   () => this.playNote(880, 0.1, 'square'),
            confirm:  () => { this.playNote(523, 0.08, 'square'); setTimeout(() => this.playNote(659, 0.08, 'square'), 80); setTimeout(() => this.playNote(784, 0.15, 'square'), 160); },
            step:     () => this.playNote(100, 0.05, 'triangle'),
            discover: () => { this.playNote(440, 0.1, 'square'); setTimeout(() => this.playNote(660, 0.1, 'square'), 100); setTimeout(() => this.playNote(880, 0.2, 'square'), 200); }
        };
        if (sfx[name]) sfx[name]();
    }
};
```

实现者需要编写4首BGM旋律的完整音符序列。参考GBA游戏风格：
- 标题BGM：欢快C大调旋律，方波
- 小镇BGM：悠闲G大调，三角波+轻鼓点
- 对话BGM：安静Am调，正弦波
- 结果BGM：紧张鼓点渐强到欢快爆发

音符频率参考：C4=262, D4=294, E4=330, F4=349, G4=392, A4=440, B4=494, C5=523

---

### Task 8: 玩家实体 — Player.js

**Files:**
- Create: `js/entities/Player.js`

- [ ] **Step 1: 实现玩家类**

```javascript
SBTI.Player = class {
    constructor(scene, x, y, config) {
        // config: { colorIdx, hairIdx, controls: { up, down, left, right, interact } }
        this.scene = scene;
        this.config = config;
        this.speed = 60; // 像素/秒

        // 创建精灵（使用SpriteGenerator生成的纹理）
        this.sprite = scene.physics.add.sprite(x, y, 'player_' + config.colorIdx + '_' + config.hairIdx);
        this.sprite.setCollideWorldBounds(true);
        this.sprite.setDepth(1);

        // 方向：'down', 'up', 'left', 'right'
        this.facing = 'down';
        this.isMoving = false;

        // 输入
        this.cursors = scene.input.keyboard.addKeys(config.controls);
        this.lastStepTime = 0;
    }

    update(time, delta) {
        const body = this.sprite.body;
        let vx = 0, vy = 0;

        if (this.cursors.left.isDown)  { vx = -this.speed; this.facing = 'left'; }
        else if (this.cursors.right.isDown) { vx = this.speed; this.facing = 'right'; }
        if (this.cursors.up.isDown)    { vy = -this.speed; this.facing = 'up'; }
        else if (this.cursors.down.isDown) { vy = this.speed; this.facing = 'down'; }

        body.setVelocity(vx, vy);
        this.isMoving = vx !== 0 || vy !== 0;

        // 播放行走动画
        if (this.isMoving) {
            this.sprite.play(`walk_${this.facing}`, true);
            // 脚步声节流
            if (time - this.lastStepTime > 200) {
                SBTI.audio.playSFX('step');
                this.lastStepTime = time;
            }
        } else {
            this.sprite.play(`idle_${this.facing}`, true);
        }
    }

    getPosition() {
        return { x: this.sprite.x, y: this.sprite.y };
    }

    destroy() {
        this.sprite.destroy();
    }
};
```

控制映射：
- 玩家1：`{ up: 'W', down: 'S', left: 'A', right: 'D', interact: 'E' }`
- 玩家2：`{ up: 'UP', down: 'DOWN', left: 'LEFT', right: 'RIGHT', interact: 'ENTER' }`

---

### Task 9: NPC实体 — NPC.js

**Files:**
- Create: `js/entities/NPC.js`

- [ ] **Step 1: 实现NPC类**

```javascript
SBTI.NPC = class {
    constructor(scene, x, y, config) {
        // config: { id, name, spriteKey, encounterId, wanderRange, dialogIntro }
        this.scene = scene;
        this.config = config;
        this.encounterCompleted = false;

        this.sprite = scene.physics.add.sprite(x, y, config.spriteKey);
        this.sprite.setImmovable(true);
        this.sprite.setDepth(1);

        // 名字标签
        this.nameTag = scene.add.text(x, y - 12, config.name, {
            fontSize: '6px',
            fontFamily: 'monospace',
            color: '#ffcd75'
        }).setOrigin(0.5).setDepth(2);

        // 互动提示气泡（！）
        this.indicator = scene.add.text(x, y - 16, '!', {
            fontSize: '8px',
            fontFamily: 'monospace',
            color: '#ef7d57'
        }).setOrigin(0.5).setDepth(2);

        // 闲逛行为
        this.wanderTimer = 0;
        this.wanderRange = config.wanderRange || 20;
        this.originX = x;
        this.originY = y;
    }

    update(time, delta) {
        // 名字和指示器跟随精灵
        this.nameTag.setPosition(this.sprite.x, this.sprite.y - 12);
        this.indicator.setPosition(this.sprite.x, this.sprite.y - 16);

        // 隐藏已完成NPC的指示器
        if (this.encounterCompleted) {
            this.indicator.setVisible(false);
        }

        // 简单闲逛AI
        this.wanderTimer -= delta;
        if (this.wanderTimer <= 0) {
            this.wanderTimer = 2000 + Math.random() * 3000;
            const dx = (Math.random() - 0.5) * this.wanderRange;
            const dy = (Math.random() - 0.5) * this.wanderRange;
            this.scene.tweens.add({
                targets: this.sprite,
                x: Phaser.Math.Clamp(this.originX + dx, this.originX - this.wanderRange, this.originX + this.wanderRange),
                y: Phaser.Math.Clamp(this.originY + dy, this.originY - this.wanderRange, this.originY + this.wanderRange),
                duration: 1000,
                ease: 'Linear'
            });
        }
    }

    // 检测玩家是否在交互范围内
    isPlayerNearby(playerSprite, range = 20) {
        const dist = Phaser.Math.Distance.Between(
            this.sprite.x, this.sprite.y,
            playerSprite.x, playerSprite.y
        );
        return dist <= range;
    }

    complete() {
        this.encounterCompleted = true;
        this.indicator.setVisible(false);
    }

    destroy() {
        this.sprite.destroy();
        this.nameTag.destroy();
        this.indicator.destroy();
    }
};
```

---

### Task 10: 标题画面 — TitleScene.js

**Files:**
- Create: `js/scenes/TitleScene.js`

- [ ] **Step 1: 实现标题画面场景**

```javascript
SBTI.TitleScene = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function TitleScene() { Phaser.Scene.call(this, { key: 'TitleScene' }); },

    create() {
        // 生成精灵纹理
        SBTI.SpriteGenerator.registerAll(this);

        // 初始化音频（需要用户交互触发）
        SBTI.audio = new SBTI.AudioManager();

        // 背景：深蓝渐变 + 星星粒子
        this.cameras.main.setBackgroundColor('#1a1c2c');
        for (let i = 0; i < 30; i++) {
            this.add.text(
                Phaser.Math.Between(10, 230),
                Phaser.Math.Between(10, 150),
                '·',
                { fontSize: (2 + Math.random() * 3) + 'px', color: '#73eff7' }
            );
        }

        // SBTI标题（大像素字）
        const title = this.add.text(120, 40, 'SBTI', {
            fontSize: '24px',
            fontFamily: 'monospace',
            color: '#ffcd75',
            stroke: '#1a1c2c',
            strokeThickness: 2
        }).setOrigin(0.5);

        // 副标题
        this.add.text(120, 62, '像素冒险', {
            fontSize: '10px',
            fontFamily: 'monospace',
            color: '#73eff7'
        }).setOrigin(0.5);

        // 闪烁的"按任意键开始"
        this.startText = this.add.text(120, 120, '按任意键开始', {
            fontSize: '7px',
            fontFamily: 'monospace',
            color: '#f4f4f4'
        }).setOrigin(0.5);

        this.tweens.add({
            targets: this.startText,
            alpha: 0.3,
            duration: 600,
            yoyo: true,
            repeat: -1
        });

        // 标题弹跳动画
        this.tweens.add({
            targets: title,
            y: 35,
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // 按任意键开始
        this.input.keyboard.once('keydown', () => {
            SBTI.audio.init();
            SBTI.audio.playSFX('confirm');
            this.scene.start('ModeSelectScene');
        });
    }
});
```

---

### Task 11: 模式选择场景 — ModeSelectScene.js

**Files:**
- Create: `js/scenes/ModeSelectScene.js`

- [ ] **Step 1: 实现模式选择场景**

两个选项卡片："单人冒险"和"双人同屏"。
- 方向键/WASD 切换选择（高亮框）
- Enter/E 确认
- 确认后设置 `SBTI.gameState.mode`，跳转到 CharSelectScene
- 每个选项旁显示像素小图标（单人=一个小人，双人=两个小人）

---

### Task 12: 角色选择场景 — CharSelectScene.js

**Files:**
- Create: `js/scenes/CharSelectScene.js`

- [ ] **Step 1: 实现角色选择场景**

- 显示角色预览（居中大精灵）
- 左右键切换颜色（4种：红、蓝、绿、紫）
- 上下键切换发型（4种：短发、长发、双马尾、光头）
- 确认后保存到 `SBTI.gameState.players`
- 双人模式下，玩家2接着选（"玩家2请选择"提示）
- 两人颜色不能相同（自动跳过已选颜色）
- 确认后跳转到 TownScene

---

### Task 13: 小镇探索场景 — TownScene.js

**Files:**
- Create: `js/scenes/TownScene.js`

这是最核心的场景，包含小镇地图、NPC、探索和遭遇触发。

- [ ] **Step 1: 实现小镇Tilemap**

用代码生成tilemap（不用Tiled等外部工具）：
- 地图尺寸：30x20 tiles（480x320像素，camera跟随）
- 中心广场：4x4石砖地面
- 6个区域入口分布在广场周围
- 道路连接各区域
- 草地、树木、装饰物填充空白区域

使用 Phaser 的 `this.make.tilemap()` + `this.add.tileset()` 或直接用精灵图块手动摆放。

- [ ] **Step 2: 生成NPC**

根据 `SBTI.ENCOUNTERS` 的区域分配，在各区域入口处放置NPC：
```javascript
this.npcs = SBTI.ENCOUNTERS.map(enc => {
    const pos = this.getAreaPosition(enc.area);
    return new SBTI.NPC(this, pos.x + offset, pos.y + offset, {
        id: enc.npcId,
        name: enc.npcId.replace('_', ' '),
        spriteKey: 'npc_' + enc.area,
        encounterId: enc.id
    });
});
```

- [ ] **Step 3: 创建玩家**

单人模式创建1个Player，双人模式创建2个。
设置玩家与NPC的碰撞检测。

- [ ] **Step 4: 实现交互检测**

每帧检测玩家是否靠近未完成的NPC，如果是则显示交互提示。按下互动键时：
1. 查找最近的未完成NPC
2. 阻止玩家移动
3. 从 `SBTI.ENCOUNTERS` 找到对应的遭遇
4. 启动 DialogueScene，传入遭遇数据

```javascript
// 在update中
this.players.forEach(player => {
    player.update(time, delta);
    if (Phaser.Input.Keyboard.JustDown(player.cursors.interact)) {
        const nearNPC = this.npcs.find(npc =>
            !npc.encounterCompleted && npc.isPlayerNearby(player.sprite)
        );
        if (nearNPC) {
            const encounter = SBTI.ENCOUNTERS.find(e => e.id === nearNPC.config.encounterId);
            this.scene.launch('DialogueScene', {
                encounter,
                npc: nearNPC,
                playerIndex: this.players.indexOf(player),
                mode: SBTI.gameState.mode
            });
            this.scene.pause();
        }
    }
});
```

- [ ] **Step 5: 完成检测**

当所有31个遭遇完成后，自动跳转到 ResultScene：
```javascript
const allDone = SBTI.gameState.completedEncounters.length >= SBTI.ENCOUNTERS.length;
if (allDone) {
    this.scene.start('ResultScene');
}
```

- [ ] **Step 6: 双人模式特殊处理**

双人模式额外逻辑：
- 两人都可以独立触发NPC对话
- 一个玩家在对话中时，另一个玩家仍可移动（但不能触发同一个NPC）
- 当一个玩家触发对话且遭遇有 dualSpecial 时，通知另一个玩家也需要做选择

---

### Task 14: 对话场景 — DialogueScene.js

**Files:**
- Create: `js/scenes/DialogueScene.js`

- [ ] **Step 1: 实现对话框UI**

半透明覆盖层（不暂停底层场景或使用 Phaser scene 管理）：
- 底部对话框（40px高），像素风边框
- 文字逐字显示（typewriter效果），每帧前进1个字
- 按互动键跳过动画，直接显示全文

- [ ] **Step 2: 实现选择系统**

情境描述显示完后，显示2-3个选项：
- 选项列表，上下键选择，互动键确认
- 选中项有 `▶` 前缀
- 确认时播放音效
- 应用选择效果到SBTI引擎

```javascript
confirmChoice(choiceIndex) {
    const encounter = this.encounter;
    const choice = encounter.choices[choiceIndex];

    // 应用效果
    const engine = SBTI.gameState.currentEngine;
    engine.applyChoice(choice.effects);

    // 记录完成
    SBTI.gameState.completedEncounters.push(encounter.id);

    // 酒馆特殊检测
    if (encounter.area === 'tavern' && choiceIndex === 0) {
        engine.triggerDrunk();
    }

    // 标记NPC完成
    this.npc.complete();

    SBTI.audio.playSFX('confirm');
    this.scene.stop('DialogueScene');
    this.scene.resume('TownScene');
}
```

- [ ] **Step 3: 双人模式对话处理**

双人模式下遭遇被触发时：
- 显示两个玩家的选择界面（先玩家1选，再玩家2选）
- 如果有 dualSpecial，应用交叉效果
- 两人选完后一起返回小镇

---

### Task 15: 结果场景 — ResultScene.js

**Files:**
- Create: `js/scenes/ResultScene.js`

- [ ] **Step 1: 实现人格结果展示**

华丽的揭示动画：
1. 黑屏 → 闪白 → 人格代号大字出现
2. 中文名 + 专属台词渐入
3. 人格描述滚动显示
4. 匹配度百分比
5. 15维度雷达图（用Canvas绘制）

```javascript
// 雷达图绘制
drawRadarChart(x, y, radius, data) {
    const graphics = this.add.graphics();
    const sides = data.length; // 15个维度

    // 背景网格
    graphics.lineStyle(1, 0x566c86, 0.5);
    for (let level = 1; level <= 3; level++) {
        const r = (radius / 3) * level;
        for (let i = 0; i < sides; i++) {
            const angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
            const nextAngle = (Math.PI * 2 / sides) * (i + 1) - Math.PI / 2;
            graphics.lineBetween(
                x + Math.cos(angle) * r, y + Math.sin(angle) * r,
                x + Math.cos(nextAngle) * r, y + Math.sin(nextAngle) * r
            );
        }
    }

    // 数据多边形
    graphics.fillStyle(0xef7d57, 0.4);
    graphics.lineStyle(1, 0xef7d57);
    graphics.beginPath();
    data.forEach((dim, i) => {
        const angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
        const r = (radius / 3) * dim.value;
        const px = x + Math.cos(angle) * r;
        const py = y + Math.sin(angle) * r;
        if (i === 0) graphics.moveTo(px, py);
        else graphics.lineTo(px, py);
    });
    graphics.closePath();
    graphics.fillPath();
    graphics.strokePath();

    // 维度标签
    data.forEach((dim, i) => {
        const angle = (Math.PI * 2 / sides) * i - Math.PI / 2;
        const lx = x + Math.cos(angle) * (radius + 8);
        const ly = y + Math.sin(angle) * (radius + 8);
        this.add.text(lx, ly, dim.label, {
            fontSize: '3px', fontFamily: 'monospace', color: '#94b0c2'
        }).setOrigin(0.5);
    });
}
```

- [ ] **Step 2: 双人结果展示**

双人模式下：
- 左右并排两人的结果卡片
- 中间显示"友谊指数"（基于两人维度差异计算）
- 友谊指数评价文案（如"天作之合"、"相爱相杀"、"平行宇宙"等）

- [ ] **Step 3: 重新开始选项**

结果显示完后，"按R重新开始"提示。重置所有状态，回到标题画面。

---

### Task 16: 集成调试与打磨

**Files:**
- Modify: 所有文件（按需修复）

- [ ] **Step 1: 完整流程测试**

从标题到结果的完整单人流程，确保：
- 所有场景正确切换
- 31个遭遇全部可触发
- SBTI计算结果正确
- 雷达图正确绘制
- 音频正常播放

- [ ] **Step 2: 双人模式测试**

- 两人同时移动不冲突
- NPC交互正常
- 双人对话流程正确
- 结果并排显示正确

- [ ] **Step 3: 视觉打磨**

- 确保所有精灵在4x缩放下清晰
- 对话框动画流畅
- 场景切换过渡效果
- 修复可能的渲染bug

- [ ] **Step 4: 最终验证**

在浏览器中直接打开 index.html（file:// 协议），确认一切正常运行。
