window.SBTI = window.SBTI || {};

SBTI.ENCOUNTERS = [
    // ============================================================
    // 镜子之屋 (mirror_house) — 6 encounters
    // Focus: self_awareness, self_esteem, self_consistency
    // ============================================================

    // mirror_01: 照镜子，镜中的你开口问"你觉得自己是什么样的人？"
    {
        id: 'mirror_01',
        area: 'mirror_house',
        npcId: 'npc_mirror_1',
        scenario: '你走到一面巨大的镜子前，镜中的你突然开口说话了——"嘿，你觉得自己是个什么样的人？"',
        choices: [
            {
                text: '认真地想了一下，说"我还在探索自己"',
                effects: { self_awareness: 2, self_esteem: 1, self_consistency: 0 }
            },
            {
                text: '自信地回答"我是个很清楚自己要什么的人"',
                effects: { self_esteem: 2, self_awareness: -1, self_consistency: 1 }
            },
            {
                text: '"别问我，我也说不清"——然后快速走开',
                effects: { self_awareness: -1, self_consistency: -1, self_esteem: -1 }
            }
        ],
        dualSpecial: null
    },

    // mirror_02: 找到一本旧日记，翻开看到自己一年前写的话
    {
        id: 'mirror_02',
        area: 'mirror_house',
        npcId: 'npc_mirror_2',
        scenario: '你在角落发现一本落灰的日记本，翻开一看是你自己一年前写的——"今年一定要变得更厉害"。你的目光停在这行字上。',
        choices: [
            {
                text: '笑了笑，心想"确实在变好，虽然慢了点"',
                effects: { self_awareness: 2, self_esteem: 1, self_consistency: 1 }
            },
            {
                text: '有点心虚，赶紧翻过去不看了',
                effects: { self_consistency: -2, self_esteem: -1 }
            },
            {
                text: '拿出手机，在备忘录重新写一条新的目标',
                effects: { self_consistency: 1, self_awareness: 1, action_decisiveness: 1 }
            }
        ],
        dualSpecial: {
            description: '你的同伴凑过来看了一眼日记...',
            player2Choices: [
                { text: '"你当时写的还挺认真的"', crossEffects: { social_boundary: 1, self_esteem: 1 } },
                { text: '"哈哈哈这个好中二"', crossEffects: { social_energy: 1, self_esteem: -1 } },
                { text: '默默走开，不看别人的隐私', crossEffects: { social_boundary: 2 } }
            ]
        }
    },

    // mirror_03: 一个陌生人对你说"你看起来像个很厉害的人"
    {
        id: 'mirror_03',
        area: 'mirror_house',
        npcId: 'npc_mirror_3',
        scenario: '一个路过的陌生人突然停下来对你说："你看起来像个很厉害的人，是做什么的？"',
        choices: [
            {
                text: '坦然介绍自己，顺便聊了几句',
                effects: { self_esteem: 2, self_awareness: 1, social_style: 1 }
            },
            {
                text: '"啊？没有没有，我很普通的"——连忙摆手',
                effects: { self_esteem: -1, self_consistency: 0, self_awareness: 1 }
            },
            {
                text: '礼貌微笑，但心里想"这人是不是要推销什么"',
                effects: { self_awareness: 1, self_esteem: 0, social_boundary: 1 }
            }
        ],
        dualSpecial: null
    },

    // mirror_04: 看到朋友发的朋友圈在炫耀成就，你的反应
    {
        id: 'mirror_04',
        area: 'mirror_house',
        npcId: 'npc_mirror_4',
        scenario: '你刷到一条朋友圈——平时不起眼的同学晒出了大厂offer。底下一片"牛逼""太强了"的评论。',
        choices: [
            {
                text: '真心点个赞，评论一句"恭喜！"，然后继续刷',
                effects: { self_esteem: 1, self_consistency: 1, self_awareness: 0 }
            },
            {
                text: '默默划过去，但心里开始跟自己比较',
                effects: { self_awareness: 2, self_esteem: -2 }
            },
            {
                text: '放下手机，想想自己最近在忙什么',
                effects: { self_awareness: 2, self_consistency: 1, self_esteem: 0 }
            }
        ],
        dualSpecial: null
    },

    // mirror_05: 深夜独处时突然开始想人生意义
    {
        id: 'mirror_05',
        area: 'mirror_house',
        npcId: 'npc_mirror_5',
        scenario: '深夜两点，你一个人在镜子屋的尽头坐下来，突然开始想——"我到底在过什么样的生活？"',
        choices: [
            {
                text: '认真想了一会儿，觉得虽然不完美，但至少在往前走',
                effects: { self_awareness: 2, self_esteem: 1, self_consistency: 1 }
            },
            {
                text: '越想越焦虑，拿出手机开始刷短视频逃避',
                effects: { self_awareness: -1, self_esteem: -1, emotion_stability: -1 }
            },
            {
                text: '拿出纸笔，把自己当下的想法全写下来',
                effects: { self_awareness: 2, self_consistency: 2, emotion_depth: 1 }
            }
        ],
        dualSpecial: {
            description: '你的同伴也没睡，看到你在发呆...',
            player2Choices: [
                { text: '坐过来陪你一起沉默', crossEffects: { social_energy: 1, emotion_depth: 1 } },
                { text: '"别想了，明天再说"', crossEffects: { social_boundary: 1, emotion_stability: 1 } },
                { text: '"你没事吧？要聊聊吗？"', crossEffects: { social_style: 1, self_awareness: 1 } }
            ]
        }
    },

    // mirror_06: 有人当面批评你，你的第一反应
    {
        id: 'mirror_06',
        area: 'mirror_house',
        npcId: 'npc_mirror_6',
        scenario: '镜子里的你表情严肃地说："说实话，你最大的缺点是什么？你敢面对吗？"',
        choices: [
            {
                text: '"我知道我最大的问题是XX，正在改"',
                effects: { self_awareness: 2, self_consistency: 2, self_esteem: 1 }
            },
            {
                text: '"每个人都有缺点啊，这有什么好说的"',
                effects: { self_awareness: -1, self_esteem: 1, self_consistency: -1 }
            },
            {
                text: '沉默了一会儿，说"我不确定，让我想想"',
                effects: { self_awareness: 1, self_consistency: 0, self_esteem: 0 }
            }
        ],
        dualSpecial: null
    },

    // ============================================================
    // 情绪公园 (emotion_park) — 6 encounters
    // Focus: emotion_expression, emotion_stability, emotion_depth
    // ============================================================

    // emotion_01: 看到一只受伤的小猫在路边
    {
        id: 'emotion_01',
        area: 'emotion_park',
        npcId: 'npc_emotion_1',
        scenario: '你在公园小路上发现一只受伤的小猫，缩在角落发出微弱的叫声。它的眼睛望着你。',
        choices: [
            {
                text: '蹲下来轻轻抚摸它，然后想办法送宠物医院',
                effects: { emotion_expression: 1, emotion_depth: 2, action_execution: 1 }
            },
            {
                text: '心里很难受，但不确定怎么帮，犹豫着走开了',
                effects: { emotion_depth: 1, emotion_stability: -1, action_decisiveness: -1 }
            },
            {
                text: '拍照发朋友圈求助，看看有没有人能来救',
                effects: { emotion_expression: 1, emotion_stability: 1, social_style: 1 }
            }
        ],
        dualSpecial: {
            description: '你的同伴也看到了这只小猫...',
            player2Choices: [
                { text: '"我们一起来救它吧！"', crossEffects: { social_energy: 1, action_drive: 1 } },
                { text: '默默蹲下，跟你一起看', crossEffects: { emotion_depth: 1, social_boundary: 0 } },
                { text: '"走吧，别看了，太多流浪猫了"', crossEffects: { emotion_stability: 1, emotion_depth: -1 } }
            ]
        }
    },

    // emotion_02: 好朋友突然在你面前大哭
    {
        id: 'emotion_02',
        area: 'emotion_park',
        npcId: 'npc_emotion_2',
        scenario: '你正和朋友坐在公园长椅上聊天，ta突然话锋一转开始红了眼眶，然后控制不住地哭了出来。你...',
        choices: [
            {
                text: '什么都不说，默默递上纸巾，拍拍ta的背',
                effects: { emotion_depth: 2, emotion_stability: 1, emotion_expression: 0 }
            },
            {
                text: '"怎么了？跟我说说"，然后认真倾听',
                effects: { emotion_expression: 1, emotion_depth: 1, social_style: 1 }
            },
            {
                text: '有点手足无措，安慰了两句但自己也快哭了',
                effects: { emotion_expression: 2, emotion_stability: -2, emotion_depth: 1 }
            }
        ],
        dualSpecial: null
    },

    // emotion_03: 收到前男/女友的婚礼请柬
    {
        id: 'emotion_03',
        area: 'emotion_park',
        npcId: 'npc_emotion_3',
        scenario: '手机弹出一条消息——前任给你发了婚礼电子请柬。你的心跳漏了一拍。',
        choices: [
            {
                text: '看了一眼，深呼吸，回复"恭喜，但就不去了"',
                effects: { emotion_stability: 2, emotion_expression: 1, self_awareness: 1 }
            },
            {
                text: '愣了好久，然后把手机扣在桌上不想管',
                effects: { emotion_stability: -2, emotion_depth: 1 }
            },
            {
                text: '截图发给闺蜜/兄弟吐槽一番，用幽默化解',
                effects: { emotion_expression: 2, emotion_stability: 1, social_style: 1 }
            }
        ],
        dualSpecial: null
    },

    // emotion_04: 看完一部超感人的电影，灯亮了
    {
        id: 'emotion_04',
        area: 'emotion_park',
        npcId: 'npc_emotion_4',
        scenario: '你刚看完一部超感人的电影，片尾曲响起，灯光慢慢亮起来。你还在情绪里没出来。',
        choices: [
            {
                text: '安静地坐到最后一个字走完，慢慢消化情绪',
                effects: { emotion_depth: 2, emotion_expression: 0, emotion_stability: 1 }
            },
            {
                text: '擦掉眼泪，马上打开豆瓣写短评',
                effects: { emotion_expression: 2, emotion_depth: 1 }
            },
            {
                text: '假装在看手机，不想让人看到自己眼圈红了',
                effects: { emotion_expression: -1, emotion_stability: 1, self_esteem: 0 }
            }
        ],
        dualSpecial: {
            description: '你的同伴也在旁边擦眼泪...',
            player2Choices: [
                { text: '"你也哭了？哈哈哈"', crossEffects: { social_energy: 1, emotion_expression: 1 } },
                { text: '假装没看到，给对方留空间', crossEffects: { social_boundary: 1, emotion_depth: 1 } },
                { text: '递过去一张纸巾', crossEffects: { social_style: 1, emotion_depth: 1 } }
            ]
        }
    },

    // emotion_05: 被领导当众表扬，全场都在看你
    {
        id: 'emotion_05',
        area: 'emotion_park',
        npcId: 'npc_emotion_5',
        scenario: '会议上领导突然点名表扬你："这个项目做得非常好，XX功不可没！"全场的目光都投向你。',
        choices: [
            {
                text: '站起来认真说"谢谢，这是大家共同努力的结果"',
                effects: { emotion_expression: 1, emotion_stability: 2, self_esteem: 1 }
            },
            {
                text: '尴尬地笑笑，低下头，希望快点翻篇',
                effects: { emotion_stability: -1, emotion_expression: -1, self_esteem: 0 }
            },
            {
                text: '心里爽翻了，表面淡定地点了个头',
                effects: { self_esteem: 2, emotion_expression: -1, self_consistency: 1 }
            }
        ],
        dualSpecial: null
    },

    // emotion_06: 半夜收到一条让人心慌的消息
    {
        id: 'emotion_06',
        area: 'emotion_park',
        npcId: 'npc_emotion_6',
        scenario: '凌晨一点，手机突然亮了。是一条让你心跳加速的消息——可能是工作出了大问题，也可能是一条让你担心的内容。',
        choices: [
            {
                text: '深呼吸几次，告诉自己"现在想也没用，明天处理"',
                effects: { emotion_stability: 2, self_awareness: 1, emotion_expression: 0 }
            },
            {
                text: '立刻爬起来开始处理，不解决睡不着',
                effects: { action_execution: 2, emotion_stability: -1, action_drive: 1 }
            },
            {
                text: '转发给朋友，需要一个倾诉的对象',
                effects: { emotion_expression: 2, emotion_stability: 0, social_energy: -1 }
            }
        ],
        dualSpecial: null
    },

    // ============================================================
    // 态度商场 (attitude_mall) — 6 encounters
    // Focus: attitude_openness, attitude_judgment, attitude_values
    // ============================================================

    // attitude_01: 商场里看到一件丑到爆但很贵的衣服
    {
        id: 'attitude_01',
        area: 'attitude_mall',
        npcId: 'npc_attitude_1',
        scenario: '你在商场看到一件衣服，丑到你觉得"这设计是认真的吗"。翻了一下价格牌——5800块。你的反应是...',
        choices: [
            {
                text: '拍下来发给朋友吐槽，"这审美是在挑战人类极限"',
                effects: { attitude_judgment: 1, attitude_openness: -1, social_style: 1 }
            },
            {
                text: '想想可能有人觉得好看，审美这种事不好说',
                effects: { attitude_openness: 2, attitude_judgment: -1, attitude_values: 1 }
            },
            {
                text: '"卖这么贵一定有它的道理"——开始认真研究设计细节',
                effects: { attitude_openness: 1, attitude_judgment: 1, attitude_values: 0 }
            }
        ],
        dualSpecial: null
    },

    // attitude_02: 朋友推荐了一个你觉得很离谱的观点
    {
        id: 'attitude_02',
        area: 'attitude_mall',
        npcId: 'npc_attitude_2',
        scenario: '朋友兴奋地跟你说："你知道吗，我觉得人根本不需要买房，一辈子租房才是最优解！"你的第一反应...',
        choices: [
            {
                text: '"有意思，说说你的理由？"——先听完再判断',
                effects: { attitude_openness: 2, attitude_judgment: 1, attitude_values: 0 }
            },
            {
                text: '"那老了怎么办？房租涨价怎么办？"——直接抛出反驳',
                effects: { attitude_judgment: 2, attitude_values: 1, attitude_openness: -1 }
            },
            {
                text: '"你开心就好"——不争论，但也不认同',
                effects: { attitude_openness: 0, attitude_judgment: 0, social_boundary: 1 }
            }
        ],
        dualSpecial: {
            description: '你的同伴也听到了这个观点...',
            player2Choices: [
                { text: '"我觉得ta说得有点道理诶"', crossEffects: { attitude_openness: 1, social_style: 1 } },
                { text: '跟你对视一眼，默契地笑了', crossEffects: { social_energy: 1, attitude_judgment: 1 } },
                { text: '"别争了，各有各的道理"', crossEffects: { attitude_values: 1, social_boundary: 1 } }
            ]
        }
    },

    // attitude_03: 面试官问"你对996怎么看"
    {
        id: 'attitude_03',
        area: 'attitude_mall',
        npcId: 'npc_attitude_3',
        scenario: '面试官推了推眼镜问你："你怎么看待996工作制？"你感觉这个问题是个陷阱。',
        choices: [
            {
                text: '"我觉得效率比时长重要，但关键时期可以加班"',
                effects: { attitude_values: 1, attitude_judgment: 2, self_awareness: 1 }
            },
            {
                text: '直说："反对。生活质量也是生产力的一部分"',
                effects: { attitude_values: 2, attitude_openness: 0, self_consistency: 2 }
            },
            {
                text: '"看情况吧，如果有意义的加班我可以接受"',
                effects: { attitude_judgment: 0, attitude_values: 0, attitude_openness: 1 }
            }
        ],
        dualSpecial: null
    },

    // attitude_04: 有人告诉你一个颠覆认知的科学发现
    {
        id: 'attitude_04',
        area: 'attitude_mall',
        npcId: 'npc_attitude_4',
        scenario: '有人告诉你："最新研究表明，你以为的自由意志可能根本不存在，所有决定都是大脑在你意识到之前就做好的。"你的反应...',
        choices: [
            {
                text: '"这个我看过！是里贝特实验对吧？"——你居然了解',
                effects: { attitude_openness: 2, attitude_judgment: 1, self_awareness: 1 }
            },
            {
                text: '"那我现在做的选择算什么？"——开始怀疑人生',
                effects: { attitude_openness: 1, self_awareness: 2, emotion_stability: -1 }
            },
            {
                text: '"这种理论听听就好，别太当真"',
                effects: { attitude_judgment: 1, attitude_openness: -2, attitude_values: 1 }
            }
        ],
        dualSpecial: null
    },

    // attitude_05: 两个朋友吵架了，都来找你评理
    {
        id: 'attitude_05',
        area: 'attitude_mall',
        npcId: 'npc_attitude_5',
        scenario: '两个朋友闹翻了，分别来找你吐槽对方。A说"B太过分了"，B说"A根本不理解我"。你夹在中间...',
        choices: [
            {
                text: '两边都听完，然后各自指出问题在哪',
                effects: { attitude_judgment: 2, attitude_values: 1, social_style: 1 }
            },
            {
                text: '"你们俩我都理解，但这事儿你们得自己沟通"',
                effects: { social_boundary: 2, attitude_values: 1, attitude_judgment: 0 }
            },
            {
                text: '选择站在你觉得更对的那一边，直接说',
                effects: { attitude_judgment: 1, attitude_values: 2, social_boundary: -2 }
            }
        ],
        dualSpecial: {
            description: '你的同伴也被拉去评理了...',
            player2Choices: [
                { text: '跟你统一战线，一起分析', crossEffects: { social_style: 1, attitude_judgment: 1 } },
                { text: '"我不想掺和你们的事"', crossEffects: { social_boundary: 2 } },
                { text: '试图帮你调解两个朋友的关系', crossEffects: { social_energy: 1, action_drive: 1 } }
            ]
        }
    },

    // attitude_06: 看到网上一个爆款产品，所有人都在买
    {
        id: 'attitude_06',
        area: 'attitude_mall',
        npcId: 'npc_attitude_6',
        scenario: '全网都在推一款你从没听说过的产品，"买它！"的帖子刷屏了。你的首页全是这个。',
        choices: [
            {
                text: '先搜搜差评和测评，再做决定',
                effects: { attitude_judgment: 2, attitude_values: 1, attitude_openness: 0 }
            },
            {
                text: '"这么火肯定有原因"——跟风下单了',
                effects: { attitude_openness: 0, attitude_judgment: -2, action_decisiveness: 1 }
            },
            {
                text: '"越火越不想买"——反手关掉页面',
                effects: { attitude_values: 2, attitude_judgment: 1, attitude_openness: -1 }
            }
        ],
        dualSpecial: null
    },

    // ============================================================
    // 行动工地 (action_site) — 6 encounters
    // Focus: action_decisiveness, action_execution, action_drive
    // ============================================================

    // action_01: 突然停电了，你的项目还有30分钟截止
    {
        id: 'action_01',
        area: 'action_site',
        npcId: 'npc_action_1',
        scenario: '你正在赶一个重要项目，还有30分钟截止——突然停电了。屏幕黑了，WiFi断了，一片漆黑。',
        choices: [
            {
                text: '立刻打开手机热点，用笔记本电池继续赶',
                effects: { action_execution: 2, action_decisiveness: 2, action_drive: 1 }
            },
            {
                text: '先打电话给领导说明情况，争取延期',
                effects: { action_decisiveness: 1, social_style: 1, action_execution: 0 }
            },
            {
                text: '"算了，明天再说吧"——合上电脑躺平',
                effects: { action_drive: -2, action_execution: -2, action_decisiveness: -1 }
            }
        ],
        dualSpecial: {
            description: '你的同伴也在赶同一个项目...',
            player2Choices: [
                { text: '"用我的手机热点！快来！"', crossEffects: { action_drive: 2, social_energy: 1 } },
                { text: '帮忙找蜡烛和充电宝', crossEffects: { action_execution: 1, social_style: 1 } },
                { text: '"别急别急，先冷静一下"', crossEffects: { emotion_stability: 1, action_decisiveness: 0 } }
            ]
        }
    },

    // action_02: 旅行时迷路了，手机也没电
    {
        id: 'action_02',
        area: 'action_site',
        npcId: 'npc_action_2',
        scenario: '你在旅行的路上迷路了，掏出手机发现只剩3%的电。周围是陌生的街道，天快黑了。',
        choices: [
            {
                text: '用最后一点电看一眼地图方向，然后凭记忆走',
                effects: { action_decisiveness: 2, action_execution: 1, action_drive: 1 }
            },
            {
                text: '找最近的店问路，虽然有点社恐但没办法了',
                effects: { action_execution: 1, social_style: 1, action_decisiveness: 1 }
            },
            {
                text: '找个地方坐下来，等有人经过再问',
                effects: { action_drive: -1, action_decisiveness: -1, social_energy: -1 }
            }
        ],
        dualSpecial: null
    },

    // action_03: 有人给你一个机会，但需要明天就做决定
    {
        id: 'action_03',
        area: 'action_site',
        npcId: 'npc_action_3',
        scenario: '一个很好的机会摆在面前——但要求明天就给答复。你需要考虑，但时间不等人。',
        choices: [
            {
                text: '当场拍板："干了！先上车再说"',
                effects: { action_decisiveness: 2, action_drive: 2, attitude_openness: 1 }
            },
            {
                text: '花一晚上认真分析利弊，明早做决定',
                effects: { action_decisiveness: 1, action_execution: 1, attitude_judgment: 1 }
            },
            {
                text: '"要不还是算了吧"——怕做错选择所以放弃',
                effects: { action_drive: -2, action_decisiveness: -1, self_esteem: -1 }
            }
        ],
        dualSpecial: null
    },

    // action_04: 你的计划被意外打乱，只剩1小时
    {
        id: 'action_04',
        area: 'action_site',
        npcId: 'npc_action_4',
        scenario: '你花了一整天做的计划，突然因为一个意外全被打乱了。只剩1小时能补救。',
        choices: [
            {
                text: '快速重新排优先级，先做最重要的',
                effects: { action_execution: 2, action_decisiveness: 2, action_drive: 1 }
            },
            {
                text: '有点崩溃，但强迫自己冷静下来再想',
                effects: { emotion_stability: 1, action_decisiveness: 1, action_execution: 1 }
            },
            {
                text: '放弃原计划，换一个全新的方案从头来',
                effects: { action_decisiveness: 1, attitude_openness: 1, action_drive: 0 }
            }
        ],
        dualSpecial: null
    },

    // action_05: 领导说"这个项目你来负责"，但你完全不了解
    {
        id: 'action_05',
        area: 'action_site',
        npcId: 'npc_action_5',
        scenario: '领导突然把一个项目交给你负责："你来牵头吧。"问题是你对这个领域完全不了解。',
        choices: [
            {
                text: '"好的！"——接下来疯狂自学，边干边学',
                effects: { action_drive: 2, action_execution: 2, action_decisiveness: 1 }
            },
            {
                text: '"这个我可能不太擅长，能否安排人带带我？"',
                effects: { self_awareness: 2, action_decisiveness: 1, social_style: 1 }
            },
            {
                text: '"领导，说实话我不太懂这个，能不能换人？"',
                effects: { self_awareness: 1, action_drive: -1, self_esteem: -1 }
            }
        ],
        dualSpecial: {
            description: '你的同伴也被拉进了这个项目...',
            player2Choices: [
                { text: '"没事，我帮你查资料！"', crossEffects: { action_execution: 1, social_energy: 1 } },
                { text: '"哈哈同病相怜，一起学吧"', crossEffects: { action_drive: 1, social_style: 1 } },
                { text: '"你确定你行吗？"', crossEffects: { self_esteem: -1, self_awareness: 1 } }
            ]
        }
    },

    // action_06: 两份工作offer摆在面前，一个稳定一个冒险
    {
        id: 'action_06',
        area: 'action_site',
        npcId: 'npc_action_6',
        scenario: '两个offer摆在面前：一个是稳定的国企/大厂，一个是充满不确定性的创业公司。你必须在三天内决定。',
        choices: [
            {
                text: '选稳定的——"先有安全感，以后再冒险也不迟"',
                effects: { action_decisiveness: 1, attitude_values: 1, action_drive: 0 }
            },
            {
                text: '选创业公司——"年轻不拼什么时候拼"',
                effects: { action_drive: 2, action_decisiveness: 1, attitude_openness: 1 }
            },
            {
                text: '列一个详细的对比表格，把所有因素量化再决定',
                effects: { action_execution: 1, attitude_judgment: 2, action_decisiveness: 0 }
            }
        ],
        dualSpecial: null
    },

    // ============================================================
    // 社交广场 (social_plaza) — 6 encounters
    // Focus: social_style, social_boundary, social_energy
    // ============================================================

    // social_01: 走进一个满桌都是陌生人的聚会
    {
        id: 'social_01',
        area: 'social_plaza',
        npcId: 'npc_social_1',
        scenario: '你走进一个聚会，发现满桌子都是你不认识的人。他们正聊得火热，你站在门口。',
        choices: [
            {
                text: '直接走过去，自我介绍："嗨，我是XX，你们在聊什么？"',
                effects: { social_style: 2, social_energy: 1, social_boundary: 0 }
            },
            {
                text: '找个角落坐下，等有人主动跟你说话',
                effects: { social_style: -1, social_energy: -1, social_boundary: 1 }
            },
            {
                text: '拿出手机假装在回消息，其实在找出口',
                effects: { social_energy: -2, social_style: -2, social_boundary: 0 }
            }
        ],
        dualSpecial: null
    },

    // social_02: 朋友拜托你帮一个很麻烦的忙
    {
        id: 'social_02',
        area: 'social_plaza',
        npcId: 'npc_social_2',
        scenario: '朋友发消息："能不能帮我搬家？就这周末。"但你这周末已经安排好了，而且搬家真的很累。',
        choices: [
            {
                text: '"行，我来"——取消自己的计划去帮忙',
                effects: { social_style: 1, social_boundary: -2, social_energy: -1 }
            },
            {
                text: '"这周末不太行，要不我帮你叫个搬家公司？"',
                effects: { social_boundary: 1, social_style: 1, action_decisiveness: 1 }
            },
            {
                text: '"不好意思啊，这周末有安排了"——直接拒绝',
                effects: { social_boundary: 2, social_energy: 0, social_style: -1 }
            }
        ],
        dualSpecial: null
    },

    // social_03: 发现室友一直在偷偷用你的东西
    {
        id: 'social_03',
        area: 'social_plaza',
        npcId: 'npc_social_3',
        scenario: '你发现室友一直在偷偷用你的护肤品/零食，而且用完了也不说。你亲眼看到ta从你柜子里拿东西。',
        choices: [
            {
                text: '当面说："嘿，你用我东西能提前说一声吗？"',
                effects: { social_boundary: 2, social_style: 1, action_decisiveness: 1 }
            },
            {
                text: '把东西锁起来，不主动挑明但避免再被用',
                effects: { social_boundary: 0, social_style: -1, self_esteem: -1 }
            },
            {
                text: '发一条含沙射影的朋友圈，希望ta能看到',
                effects: { social_boundary: -1, social_style: -1, emotion_expression: 1 }
            }
        ],
        dualSpecial: {
            description: '你的同伴也跟这个室友有过摩擦...',
            player2Choices: [
                { text: '"我陪你一起去跟ta说"', crossEffects: { social_energy: 1, social_boundary: 1 } },
                { text: '"算了，别伤了和气"', crossEffects: { social_boundary: -1, emotion_stability: 1 } },
                { text: '"要不我们一起搬？"', crossEffects: { action_drive: 1, social_style: 1 } }
            ]
        }
    },

    // social_04: 同事在群里@你，说了一些让你不舒服的话
    {
        id: 'social_04',
        area: 'social_plaza',
        npcId: 'npc_social_4',
        scenario: '工作群里，同事@你说："这个事情上次不是你负责的吗？怎么又出问题了？"群里一片沉默。',
        choices: [
            {
                text: '在群里冷静回复事实经过，不带情绪',
                effects: { social_boundary: 1, social_style: 1, emotion_stability: 2 }
            },
            {
                text: '私聊对方："有什么咱们私下说，别在群里"',
                effects: { social_boundary: 2, social_style: 1, attitude_judgment: 1 }
            },
            {
                text: '假装没看到，不想在群里起冲突',
                effects: { social_boundary: -1, social_style: -1, emotion_stability: 0 }
            }
        ],
        dualSpecial: null
    },

    // social_05: 一个很久不联系的朋友突然约你出来
    {
        id: 'social_05',
        area: 'social_plaza',
        npcId: 'npc_social_5',
        scenario: '微信弹出一条消息——一个三四年没联系的朋友："最近怎么样？出来坐坐？"你看着这个名字陷入回忆。',
        choices: [
            {
                text: '"好啊！好久不见"——去见一面，叙叙旧',
                effects: { social_energy: 1, social_style: 1, emotion_depth: 1 }
            },
            {
                text: '"最近比较忙，下次吧"——委婉推掉',
                effects: { social_boundary: 1, social_energy: -1 }
            },
            {
                text: '先翻翻ta的朋友圈，看看是不是要借钱',
                effects: { attitude_judgment: 1, social_boundary: 0, self_awareness: 0 }
            }
        ],
        dualSpecial: null
    },

    // social_06: 聚会上有人一直讲你不感兴趣的话题
    {
        id: 'social_06',
        area: 'social_plaza',
        npcId: 'npc_social_6',
        scenario: '聚会上有个人一直在讲你完全不了解也不感兴趣的话题（可能是某个小众爱好的细节），而且停不下来。',
        choices: [
            {
                text: '认真听，偶尔点头回应——万一学到什么呢',
                effects: { social_style: 1, attitude_openness: 1, social_energy: -1 }
            },
            {
                text: '找机会把话题引到大家都能参与的方向',
                effects: { social_style: 2, social_energy: 1, action_decisiveness: 1 }
            },
            {
                text: '假装上厕所，出去透气',
                effects: { social_boundary: 1, social_energy: 0, social_style: -1 }
            }
        ],
        dualSpecial: null
    },

    // ============================================================
    // 隐藏酒馆 (tavern) — 1 encounter
    // Hidden DRUNK trigger
    // ============================================================

    // tavern_01: 酒馆老板递过来一杯酒说"来一杯？"
    {
        id: 'tavern_01',
        area: 'tavern',
        npcId: 'npc_tavern_1',
        scenario: '你推开一扇隐蔽的木门，发现一间温暖的酒馆。老板擦着杯子抬头看你："哟，稀客啊。来一杯？"',
        choices: [
            {
                text: '来一杯！',
                effects: { action_decisiveness: 1, social_style: 1, emotion_expression: 1 },
                trigger: 'DRUNK'
            },
            {
                text: '"给我来杯热可可吧"——选了最乖的选项',
                effects: { self_awareness: 1, social_boundary: 1, emotion_stability: 1 }
            },
            {
                text: '"不了，我就是随便看看"——转身要走',
                effects: { social_boundary: 2, action_decisiveness: 0, social_energy: -1 }
            }
        ],
        dualSpecial: null
    }
];
