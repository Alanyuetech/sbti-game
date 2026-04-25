# SBTI 像素冒险

一个基于 Phaser 3 的像素风 RPG 性格测试游戏。在像素小镇中探索六大区域，与 NPC 对话做出选择，最终揭示你的 SBTI 人格类型。

## 玩法

1. 打开 `index.html`（推荐使用本地服务器，例如 `python -m http.server 8080` 或 `npx serve .`）
2. 按任意键开始
3. 选择 **单人冒险** 或 **双人同屏** 模式
4. 选择角色外观（方向键切换，空格/回车确认）
5. 在小镇中探索，WASD 移动，**E 键**（玩家1）/ **回车键**（玩家2）与 NPC 对话
6. 完成所有对话后查看你的 SBTI 人格结果

### 双人模式操作

| | 玩家 1 | 玩家 2 |
|---|---|---|
| 移动 | W A S D | 方向键 |
| 对话 | E | 回车 |

## 六大区域

| 区域 | 测试维度 | NPC |
|---|---|---|
| 镜子屋 | 自我认知、自尊水平、自我一致 | 镜灵、倒影、回声 |
| 情绪公园 | 情绪表达、情绪稳定、情感深度 | 暖暖、泪泪、笑笑 |
| 态度商场 | 开放性、判断模式、价值取向 | 挑剔、佛系、潮流 |
| 行动工地 | 果断度、执行力、行动驱动 | 工头、快快、蜗牛 |
| 社交广场 | 社交风格、边界感、社交能量 | 社牛、话唠、影子 |
| 酒馆（隐藏） | 特殊触发 | 酒保 |

## 25 种人格类型

每个区域通过 6 道情景选择题（共 31 道）测试 15 个维度，综合计算得出 25 种人格之一：拿捏者、送钱者、领导者、感恩者、行者、尤物、思考者、吗喽……等等。

## 技术栈

- **Phaser 3.80** — 游戏引擎（Canvas 渲染器）
- **纯 JavaScript** — 无构建工具，无框架依赖
- **程序化像素画** — 所有精灵通过 Canvas API 实时生成
- **8-bit 音效** — Web Audio API 合成芯片音乐

## 项目结构

```
├── index.html              # 游戏入口
├── js/
│   ├── main.js             # Phaser 配置与游戏状态
│   ├── data/
│   │   ├── sprites.js      # 32 色调色板 & 像素画生成函数
│   │   ├── personalities.js # 25 种人格定义
│   │   └── encounters.js   # 31 道情景选择题
│   ├── entities/
│   │   ├── Player.js       # 玩家角色（移动、动画、交互）
│   │   └── NPC.js          # NPC（闲置动画、接近检测）
│   ├── scenes/
│   │   ├── TitleScene.js
│   │   ├── ModeSelectScene.js
│   │   ├── CharSelectScene.js
│   │   ├── TownScene.js    # 小镇探索主场景
│   │   ├── DialogueScene.js
│   │   └── ResultScene.js  # 人格结果展示
│   └── systems/
│       ├── sprite-generator.js # 精灵纹理注册
│       ├── sbti-engine.js      # 人格计算引擎
│       └── audio-manager.js    # 芯片音乐 & 音效
└── docs/
    └── superpowers/         # 设计文档
```

## 运行

```bash
# 方式一：Python
python -m http.server 8080

# 方式二：Node.js
npx serve .

# 然后浏览器打开 http://localhost:8080
```

## 许可证

[MIT](LICENSE)
