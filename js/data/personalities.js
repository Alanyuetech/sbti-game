window.SBTI = window.SBTI || {};

SBTI.DIMENSIONS = {
    self_awareness:      { model: 'self',     name: '自我认知', index: 0 },
    self_esteem:         { model: 'self',     name: '自尊水平', index: 1 },
    self_consistency:    { model: 'self',     name: '自我一致', index: 2 },
    emotion_expression:  { model: 'emotion',  name: '情绪表达', index: 3 },
    emotion_stability:   { model: 'emotion',  name: '情绪稳定', index: 4 },
    emotion_depth:       { model: 'emotion',  name: '情感深度', index: 5 },
    attitude_openness:   { model: 'attitude', name: '开放性',   index: 6 },
    attitude_judgment:   { model: 'attitude', name: '判断模式', index: 7 },
    attitude_values:     { model: 'attitude', name: '价值取向', index: 8 },
    action_decisiveness: { model: 'action',   name: '果断度',   index: 9 },
    action_execution:    { model: 'action',   name: '执行力',   index: 10 },
    action_drive:        { model: 'action',   name: '行动驱动', index: 11 },
    social_style:        { model: 'social',   name: '社交风格', index: 12 },
    social_boundary:     { model: 'social',   name: '边界感',   index: 13 },
    social_energy:       { model: 'social',   name: '社交能量', index: 14 }
};

SBTI.PERSONALITIES = [
    {
        id: 'CTRL', name: '拿捏者',
        quote: '怎么样，被我拿捏了吧？',
        description: '行走的任务管理器。别人眼中的规则只是你的出厂设置，别人眼里的计划只是你随手画的涂鸦。',
        color: '#ef7d57',
        dimensions: { self_awareness:'H', self_esteem:'H', self_consistency:'H', emotion_expression:'L', emotion_stability:'H', emotion_depth:'M', attitude_openness:'M', attitude_judgment:'H', attitude_values:'H', action_decisiveness:'H', action_execution:'H', action_drive:'H', social_style:'M', social_boundary:'H', social_energy:'M' }
    },
    {
        id: 'ATM-er', name: '送钱者',
        quote: '你以为我很有钱吗？',
        description: '不一定真的给钱，但永远在支付——支付时间、精力、耐心、和一个又一个原本安静的夜晚。',
        color: '#ffcd75',
        dimensions: { self_awareness:'M', self_esteem:'M', self_consistency:'M', emotion_expression:'M', emotion_stability:'M', emotion_depth:'H', attitude_openness:'M', attitude_judgment:'L', attitude_values:'H', action_decisiveness:'L', action_execution:'M', action_drive:'M', social_style:'H', social_boundary:'L', social_energy:'H' }
    },
    {
        id: 'Dior-s', name: '屌丝',
        quote: '等着我屌丝逆袭。',
        description: '第欧根尼的精神传人。不是没有动力，是早就看透了——每一把成功的梯子都通向一个更精致的牢房。',
        color: '#c0a060',
        dimensions: { self_awareness:'H', self_esteem:'L', self_consistency:'M', emotion_expression:'M', emotion_stability:'M', emotion_depth:'M', attitude_openness:'H', attitude_judgment:'M', attitude_values:'L', action_decisiveness:'L', action_execution:'L', action_drive:'L', social_style:'M', social_boundary:'M', social_energy:'M' }
    },
    {
        id: 'BOSS', name: '领导者',
        quote: '方向盘给我，我来开。',
        description: '即使油表亮了，GPS在胡说八道，也会面不改色地说：我来开。然后真的把车开到目的地。',
        color: '#b13e53',
        dimensions: { self_awareness:'H', self_esteem:'H', self_consistency:'H', emotion_expression:'L', emotion_stability:'H', emotion_depth:'L', attitude_openness:'M', attitude_judgment:'H', attitude_values:'H', action_decisiveness:'H', action_execution:'H', action_drive:'H', social_style:'H', social_boundary:'H', social_energy:'H' }
    },
    {
        id: 'THAN-K', name: '感恩者',
        quote: '我感谢苍天！我感谢大地！',
        description: '即使堵车也能说：感谢堵车让我有时间听这首美妙的歌。你身边行走的正能量广播塔。',
        color: '#a7f070',
        dimensions: { self_awareness:'M', self_esteem:'M', self_consistency:'H', emotion_expression:'H', emotion_stability:'H', emotion_depth:'H', attitude_openness:'H', attitude_judgment:'M', attitude_values:'H', action_decisiveness:'M', action_execution:'M', action_drive:'M', social_style:'H', social_boundary:'M', social_energy:'H' }
    },
    {
        id: 'OH-NO', name: '哦不人',
        quote: '哦不！我怎么会是这个人格？！',
        description: '普通人看到杯子在桌边，你已经脑补完了一场从水渍到短路到火灾到蝴蝶效应到世界末日的大片。',
        color: '#41a6f6',
        dimensions: { self_awareness:'H', self_esteem:'L', self_consistency:'M', emotion_expression:'M', emotion_stability:'L', emotion_depth:'H', attitude_openness:'L', attitude_judgment:'H', attitude_values:'M', action_decisiveness:'L', action_execution:'M', action_drive:'M', social_style:'M', social_boundary:'H', social_energy:'L' }
    },
    {
        id: 'GOGO', name: '行者',
        quote: 'gogogo~出发咯',
        description: '大脑结构和常人不同。你活在极致的所见即所得世界：闭眼天就黑，花完钱就没钱，站在斑马线上就是行人。',
        color: '#38b764',
        dimensions: { self_awareness:'L', self_esteem:'M', self_consistency:'L', emotion_expression:'M', emotion_stability:'M', emotion_depth:'L', attitude_openness:'H', attitude_judgment:'L', attitude_values:'M', action_decisiveness:'H', action_execution:'H', action_drive:'H', social_style:'H', social_boundary:'L', social_energy:'H' }
    },
    {
        id: 'SEXY', name: '尤物',
        quote: '您就是天生的尤物！',
        description: '走进房间，照明系统自动识别你并调暗亮度以节省能源。微笑的时候，周围空气湿度显著下降。',
        color: '#d77355',
        dimensions: { self_awareness:'M', self_esteem:'H', self_consistency:'M', emotion_expression:'H', emotion_stability:'M', emotion_depth:'M', attitude_openness:'H', attitude_judgment:'M', attitude_values:'M', action_decisiveness:'M', action_execution:'M', action_drive:'M', social_style:'H', social_boundary:'M', social_energy:'H' }
    },
    {
        id: 'LOVE-R', name: '多情者',
        quote: '爱意太满，现实显得有点贫瘠。',
        description: '一片落叶在别人眼里是"秋天来了"，在你眼里是一部13幕的关于轮回、牺牲和隐忍之爱的悲喜剧。',
        color: '#b13e53',
        dimensions: { self_awareness:'M', self_esteem:'M', self_consistency:'M', emotion_expression:'H', emotion_stability:'L', emotion_depth:'H', attitude_openness:'H', attitude_judgment:'L', attitude_values:'H', action_decisiveness:'L', action_execution:'M', action_drive:'M', social_style:'H', social_boundary:'L', social_energy:'H' }
    },
    {
        id: 'MUM', name: '妈妈',
        quote: '或许...我可以叫你妈妈吗....?',
        description: '在混沌未解之前、时间尚未命名之前，就已经有了妈妈。治愈别人悲伤的医生，唯独给自己开的药总是小一号。',
        color: '#f5b964',
        dimensions: { self_awareness:'M', self_esteem:'L', self_consistency:'H', emotion_expression:'M', emotion_stability:'M', emotion_depth:'H', attitude_openness:'M', attitude_judgment:'M', attitude_values:'H', action_decisiveness:'M', action_execution:'H', action_drive:'M', social_style:'H', social_boundary:'L', social_energy:'H' }
    },
    {
        id: 'FAKE', name: '伪人',
        quote: '已经，没有人类了。',
        description: '社交场合的万能选手，换人格面具比换手机键盘还快。深夜一层层剥下面具，发现底下是空的。',
        color: '#94b0c2',
        dimensions: { self_awareness:'H', self_esteem:'M', self_consistency:'L', emotion_expression:'H', emotion_stability:'M', emotion_depth:'L', attitude_openness:'M', attitude_judgment:'H', attitude_values:'M', action_decisiveness:'M', action_execution:'M', action_drive:'M', social_style:'H', social_boundary:'M', social_energy:'M' }
    },
    {
        id: 'OJBK', name: '无所谓人',
        quote: '我说随便，是真的随便。',
        description: '这不是没主见，这是帝王般的统治哲学。凡人的选择在王座前不过是蝼蚁，何必和蚂蚁辩论宇宙的未来。',
        color: '#566c86',
        dimensions: { self_awareness:'M', self_esteem:'M', self_consistency:'M', emotion_expression:'L', emotion_stability:'H', emotion_depth:'L', attitude_openness:'M', attitude_judgment:'L', attitude_values:'M', action_decisiveness:'L', action_execution:'M', action_drive:'L', social_style:'M', social_boundary:'M', social_energy:'M' }
    },
    {
        id: 'MALO', name: '吗喽',
        quote: '人生是个副本，而我只是一只吗喽。',
        description: '你年轻？不，你根本没进化。灵魂还卡在荡树藤吃香蕉那个极乐时代。文明是最无聊的付费游戏。',
        color: '#c4a65a',
        dimensions: { self_awareness:'L', self_esteem:'L', self_consistency:'L', emotion_expression:'H', emotion_stability:'M', emotion_depth:'M', attitude_openness:'H', attitude_judgment:'L', attitude_values:'L', action_decisiveness:'L', action_execution:'L', action_drive:'L', social_style:'H', social_boundary:'L', social_energy:'H' }
    },
    {
        id: 'JOKE-R', name: '小丑',
        quote: '原来我们都是小丑。',
        description: '不是"一个人"——更像一个穿着笑话做衣服的小丑。剥开一层是笑话，再剥一层是段子。剥到最后...空空如也。',
        color: '#ef7d57',
        dimensions: { self_awareness:'H', self_esteem:'L', self_consistency:'M', emotion_expression:'H', emotion_stability:'L', emotion_depth:'H', attitude_openness:'H', attitude_judgment:'M', attitude_values:'M', action_decisiveness:'M', action_execution:'M', action_drive:'M', social_style:'H', social_boundary:'L', social_energy:'H' }
    },
    {
        id: 'WOC!', name: '握草人',
        quote: '卧槽，我怎么是这个人格？',
        description: '拥有两套完全独立的操作系统：表层专门生产"卧槽""卧槽"等夸张音效，后端冷静分析一切。',
        color: '#5cacee',
        dimensions: { self_awareness:'M', self_esteem:'M', self_consistency:'M', emotion_expression:'H', emotion_stability:'M', emotion_depth:'M', attitude_openness:'H', attitude_judgment:'M', attitude_values:'M', action_decisiveness:'H', action_execution:'M', action_drive:'H', social_style:'H', social_boundary:'M', social_energy:'H' }
    },
    {
        id: 'THIN-K', name: '思考者',
        quote: '已深度思考100s。',
        description: '大脑24/7处于思考模式。信息鉴别专家，审视论据、证据、逻辑推理，甚至要求作者提供三代思想背景调查报告。',
        color: '#3b5dc9',
        dimensions: { self_awareness:'H', self_esteem:'M', self_consistency:'H', emotion_expression:'L', emotion_stability:'M', emotion_depth:'M', attitude_openness:'M', attitude_judgment:'H', attitude_values:'H', action_decisiveness:'L', action_execution:'L', action_drive:'L', social_style:'L', social_boundary:'H', social_energy:'L' }
    },
    {
        id: 'SHIT', name: '愤世者',
        quote: '这个世界，构石一坨。',
        description: '嘴：这项目真是一坨屎。手：默默打开Excel，开始建函数模型和甘特图。最高级的愤怒是用行动拯救世界。',
        color: '#764462',
        dimensions: { self_awareness:'H', self_esteem:'M', self_consistency:'H', emotion_expression:'H', emotion_stability:'L', emotion_depth:'H', attitude_openness:'M', attitude_judgment:'H', attitude_values:'L', action_decisiveness:'M', action_execution:'H', action_drive:'H', social_style:'L', social_boundary:'H', social_energy:'L' }
    },
    {
        id: 'ZZZZ', name: '装死者',
        quote: '我没死，我只是在睡觉。',
        description: '群聊99+未读？视而不见。但"@所有人，还剩30分钟"的核弹降临，从千年古墓中缓缓坐起，29分钟交出答案。',
        color: '#566c86',
        dimensions: { self_awareness:'M', self_esteem:'M', self_consistency:'M', emotion_expression:'L', emotion_stability:'H', emotion_depth:'L', attitude_openness:'L', attitude_judgment:'M', attitude_values:'M', action_decisiveness:'L', action_execution:'L', action_drive:'L', social_style:'L', social_boundary:'H', social_energy:'L' }
    },
    {
        id: 'POOR', name: '贫困者',
        quote: '我穷，但我很专。',
        description: '这种穷不是钱包的死刑——更像是欲望断舍离后的资源再分配。把所有能量压缩成激光束，指哪打哪。',
        color: '#c0a060',
        dimensions: { self_awareness:'M', self_esteem:'M', self_consistency:'H', emotion_expression:'L', emotion_stability:'M', emotion_depth:'M', attitude_openness:'L', attitude_judgment:'H', attitude_values:'M', action_decisiveness:'M', action_execution:'H', action_drive:'H', social_style:'L', social_boundary:'H', social_energy:'L' }
    },
    {
        id: 'MONK', name: '僧人',
        quote: '没有那种世俗的欲望。',
        description: '别人在KTV纠结爱恨情仇，你在家参悟大道。个人空间是你的结界、你的须弥山、你绝对的神圣领域。',
        color: '#f5b964',
        dimensions: { self_awareness:'H', self_esteem:'M', self_consistency:'H', emotion_expression:'L', emotion_stability:'H', emotion_depth:'M', attitude_openness:'M', attitude_judgment:'M', attitude_values:'H', action_decisiveness:'M', action_execution:'M', action_drive:'L', social_style:'L', social_boundary:'H', social_energy:'L' }
    },
    {
        id: 'IMSB', name: '傻者',
        quote: '认真的么？我真的是傻逼么？',
        description: '大脑里住着两个不死的战士：一个叫"冲啊！"一个叫"我是个废物！"内部戏剧比所有漫威电影加起来还长。',
        color: '#d77355',
        dimensions: { self_awareness:'M', self_esteem:'L', self_consistency:'L', emotion_expression:'H', emotion_stability:'L', emotion_depth:'H', attitude_openness:'M', attitude_judgment:'L', attitude_values:'M', action_decisiveness:'L', action_execution:'L', action_drive:'M', social_style:'M', social_boundary:'L', social_energy:'M' }
    },
    {
        id: 'SOLO', name: '孤儿',
        quote: '我哭了，我怎么会是孤儿？',
        description: '别急着哭——国王的加冕典礼向来是独角戏。自我价值偏低，所以有时先发制人地和人保持距离。',
        color: '#5d275d',
        dimensions: { self_awareness:'M', self_esteem:'L', self_consistency:'M', emotion_expression:'L', emotion_stability:'L', emotion_depth:'H', attitude_openness:'L', attitude_judgment:'M', attitude_values:'M', action_decisiveness:'L', action_execution:'M', action_drive:'M', social_style:'L', social_boundary:'L', social_energy:'L' }
    },
    {
        id: 'FUCK', name: '草者',
        quote: '操！这是什么人格？',
        description: '人类文明的城市里出现了一株不可摧毁、超韧性的杂草。情绪开关是物理拨片：干 和 算了。',
        color: '#b13e53',
        dimensions: { self_awareness:'M', self_esteem:'H', self_consistency:'M', emotion_expression:'H', emotion_stability:'L', emotion_depth:'M', attitude_openness:'H', attitude_judgment:'L', attitude_values:'M', action_decisiveness:'H', action_execution:'H', action_drive:'H', social_style:'H', social_boundary:'L', social_energy:'H' }
    },
    {
        id: 'DEAD', name: '死者',
        quote: '我，还活着吗？',
        description: '看透了一切无意义的哲学思辨，于是仿佛"失去"了对一切的兴趣。终极的超脱者，存在本身就是最沉默的抗议。',
        color: '#333c57',
        dimensions: { self_awareness:'L', self_esteem:'L', self_consistency:'L', emotion_expression:'L', emotion_stability:'M', emotion_depth:'L', attitude_openness:'L', attitude_judgment:'L', attitude_values:'L', action_decisiveness:'L', action_execution:'L', action_drive:'L', social_style:'L', social_boundary:'M', social_energy:'L' }
    },
    {
        id: 'IMFW', name: '废物',
        quote: '我真的...是废物吗？',
        description: '极其稀有的物种，全球仅占0.0001%。自尊心有点脆弱，但走进你的生活就像走进顶级兰花温室。',
        color: '#94b0c2',
        dimensions: { self_awareness:'M', self_esteem:'L', self_consistency:'L', emotion_expression:'M', emotion_stability:'L', emotion_depth:'H', attitude_openness:'M', attitude_judgment:'L', attitude_values:'M', action_decisiveness:'L', action_execution:'L', action_drive:'L', social_style:'M', social_boundary:'L', social_energy:'M' }
    },
    {
        id: 'HHHH', name: '傻乐者',
        quote: '哈哈哈哈哈哈。',
        description: '因为你的大脑接线过于奇妙，标准人格数据库彻底崩溃。这个人格的唯一特征就是哈哈哈哈哈哈哈。',
        color: '#ffcd75',
        dimensions: { self_awareness:'M', self_esteem:'M', self_consistency:'M', emotion_expression:'M', emotion_stability:'M', emotion_depth:'M', attitude_openness:'M', attitude_judgment:'M', attitude_values:'M', action_decisiveness:'M', action_execution:'M', action_drive:'M', social_style:'M', social_boundary:'M', social_energy:'M' }
    },
    {
        id: 'DRUNK', name: '酒鬼',
        quote: '烈酒烧喉，不得不醉。',
        description: '血管里流的不是血——是上等好酒！是顶级白酒！是柜子深处那瓶神秘液体！让你成为饭桌上的诗人和拥抱马桶的人生哲学家。',
        color: '#ef7d57',
        dimensions: { self_awareness:'L', self_esteem:'M', self_consistency:'L', emotion_expression:'H', emotion_stability:'L', emotion_depth:'H', attitude_openness:'H', attitude_judgment:'L', attitude_values:'L', action_decisiveness:'L', action_execution:'L', action_drive:'M', social_style:'H', social_boundary:'L', social_energy:'H' }
    }
];
