/* ============================================================
   海上生存 · 数据表（资源 / 建筑 / 配方 / 目标 / 科技时代）
   ============================================================ */
(function () {
  'use strict';

  const RES = {
    wood:      { name: '木头',   color: '#c69a5e' },
    plastic:   { name: '塑料',   color: '#7fc3d8' },
    leaf:      { name: '棕榈叶', color: '#5fa06a' },
    rope:      { name: '绳索',   color: '#c9b184' },
    scrap:     { name: '废金属', color: '#9aa8ab' },
    stone:     { name: '石头',   color: '#8f9692' },
    clay:      { name: '黏土',   color: '#b18364' },
    copper:    { name: '铜矿',   color: '#6fbfa0' },
    sulfur:    { name: '硫磺',   color: '#e0c14e' },
    coral:     { name: '珊瑚',   color: '#e08a7e' },
    seaweed:   { name: '海藻',   color: '#6aa87a' },
    fish:      { name: '生鱼',   color: '#a9c4c9' },
    cookedFish:{ name: '熟鱼',   color: '#e0b47a' },
    driedFish: { name: '鱼干',   color: '#c98a4e' },
    sharkMeat: { name: '鲨鱼肉', color: '#c98f8f' },
    coconut:   { name: '椰子',   color: '#b7a07a' },
    water:     { name: '淡水',   color: '#8fdde6' },
    potato:    { name: '土豆',   color: '#d0b47a' },
    seed:      { name: '种子',   color: '#a7c477' },
    ingot:     { name: '铜锭',   color: '#d08f6a' },
    bandage:   { name: '绷带',   color: '#e2d7cc' },
    pearl:     { name: '深海珍珠', color: '#dce9ef' },
    obsidian:  { name: '黑曜石', color: '#5b5566' },
    core:      { name: '共鸣核心', color: '#9ad7ff' },
    relic:     { name: '遗迹碎片', color: '#7ff0dc' },
    abyss:     { name: '深渊结晶', color: '#b58cff' }
  };

  const RES_ORDER = ['wood', 'plastic', 'leaf', 'rope', 'scrap', 'stone', 'clay', 'copper', 'water', 'fish', 'cookedFish', 'driedFish', 'ingot', 'bandage', 'pearl', 'obsidian', 'relic', 'abyss', 'core'];

  const STRUCTS = {
    foundation: {
      name: '基础地板', desc: '向四周扩建木筏，每一次延伸都是一寸陆地。',
      cost: { wood: 4 }, tier: 0, size: [1.94, 0.2, 1.94], solid: false, key: 'B'
    },
    purifier: {
      name: '海水净化器', desc: '蒸馏海水。投入木头作燃料，产出 4 份淡水。',
      cost: { wood: 6, plastic: 4, scrap: 2 }, tier: 1, size: [0.95, 1.0, 0.8], solid: true
    },
    grill: {
      name: '简易烤架', desc: '烤熟鱼肉与鲨鱼肉，消除生食风险。',
      cost: { wood: 6, stone: 4 }, tier: 1, size: [1.05, 0.9, 0.95], solid: true
    },
    collector: {
      name: '雨水收集器', desc: '下雨时自动积水，是风暴里唯一的礼物。',
      cost: { wood: 4, plastic: 4, leaf: 2 }, tier: 1, size: [1.1, 1.3, 1.1], solid: true
    },
    storage: {
      name: '储物箱', desc: '整理物资，使每种资源上限 +25。',
      cost: { wood: 8, rope: 2 }, tier: 1, size: [1.2, 0.75, 0.8], solid: true
    },
    bed: {
      name: '简易床铺', desc: '夜晚睡到天亮。恢复体力，但海面不会替你守夜。',
      cost: { wood: 8, leaf: 6 }, tier: 1, size: [1.2, 0.6, 2.1], solid: true
    },
    torch: {
      name: '火把', desc: '夜间的光与热，也能驱散一点恐惧。',
      cost: { wood: 2, leaf: 2, scrap: 1 }, tier: 1, size: [0.3, 2.3, 0.3], solid: false
    },
    research: {
      name: '研究台', desc: '分析珊瑚、铜矿与硫磺，换取研究点。',
      cost: { wood: 10, scrap: 4, plastic: 3 }, tier: 1, size: [1.45, 1.1, 1.0], solid: true
    },
    plant: {
      name: '种植箱', desc: '种下种子，等待 90 秒收获两颗土豆。',
      cost: { wood: 8, leaf: 3, seed: 1 }, tier: 1, size: [1.6, 0.75, 1.0], solid: true
    },
    furnace: {
      name: '熔炉', desc: '用 2 铜矿 + 1 木头冶炼 1 块铜锭。',
      cost: { stone: 10, scrap: 6 }, tier: 2, size: [1.15, 1.7, 1.0], solid: true
    },
    sail: {
      name: '船帆', desc: '升帆后航速大幅提升。按 R 升帆 / 收帆。',
      cost: { wood: 10, leaf: 8, rope: 4 }, tier: 2, size: [0.6, 4.2, 2.1], solid: false
    },
    helm: {
      name: '舵轮', desc: '掌舵改变航向。靠近按 E 掌舵，← → 转舵。',
      cost: { wood: 8, scrap: 4 }, tier: 2, size: [1.2, 1.5, 0.6], solid: true
    },
    bait: {
      name: '鲨鱼诱饵', desc: '投放后引开鲨鱼 120 秒。',
      cost: { fish: 2, rope: 3, scrap: 2 }, tier: 2, size: [0.4, 1.6, 0.8], solid: false
    },
    beacon: {
      name: '求救信标', desc: '启动信标，在风暴与鲨群中坚持 45 秒，等待救援。',
      cost: { scrap: 20, copper: 6, sulfur: 4, ingot: 3 }, tier: 3, size: [1.0, 3.0, 1.0], solid: true
    },
    solarStill: {
      name: '太阳能蒸馏器', desc: '白天的烈阳把海水蒸成淡水，每隔约 40 秒积攒 1 份（上限 3）。',
      cost: { plastic: 6, scrap: 2, leaf: 2 }, tier: 2, size: [1.1, 1.0, 1.1], solid: true
    },
    driftNet: {
      name: '漂流网', desc: '随浪过滤海面，每隔一段时间自动缠住一条鱼（上限 2）。',
      cost: { rope: 5, leaf: 4, wood: 2 }, tier: 2, size: [1.7, 1.2, 0.7], solid: false
    },
    dryingRack: {
      name: '晾晒架', desc: '把 1 条生鱼晒成 2 份鱼干：更耐存放，也更抗饿。',
      cost: { wood: 6, rope: 3, leaf: 3 }, tier: 1, size: [1.4, 1.7, 0.6], solid: true
    },
    lanternPost: {
      name: '风灯柱', desc: '高处的暖光。夜间靠近可压低恐惧，也会照亮甲板。',
      cost: { wood: 5, leaf: 2, scrap: 2 }, tier: 1, size: [0.45, 2.6, 0.45], solid: false
    },
    deck: {
      name: '二层甲板', desc: '在木筏上方架起第二层。站上甲板按 Space 攀爬，上层可继续放置建筑。',
      cost: { wood: 8, rope: 4, scrap: 2 }, tier: 2, size: [1.95, 0.16, 1.95], solid: false, upper: true
    }
  };

  // 季节：风向、浪高、能见度与风暴概率整体变化
  const SEASONS = [
    {
      id: 'monsoon', name: '季风间隙', days: 3, stormChance: 0.20,
      wind: 0.55, wave: 1.0, vis: 1.0,
      desc: '风从侧后方来，海面还算讲道理。'
    },
    {
      id: 'gale', name: '风暴季', days: 4, stormChance: 0.82,
      wind: 1.0, wave: 1.55, vis: 0.68,
      desc: '浪高、雨密、能见度低。每一块地板都该被重新系紧。'
    },
    {
      id: 'doldrums', name: '无风带', days: 3, stormChance: 0.05,
      wind: 0.16, wave: 0.70, vis: 1.15,
      desc: '海面像镜子。淡水与食物会变得比风更珍贵。'
    }
  ];

  const NOTES = [
    { id: 'n1', title: '漂流日志 · 第一页', text: '“第七天。淡水比昨天少了一半。海面很平，像有人在下面托着它。”' },
    { id: 'n2', title: '航海图残片', text: '“坐标被海水泡烂了，只剩下一行字：往南，别回头。”' },
    { id: 'n3', title: '船医的记录', text: '“低体温会先偷走判断力，然后才是力气。发抖的时候，先找火。”' },
    { id: 'n4', title: '一封没寄出的信', text: '“如果你读到这封信，说明木筏还在漂。别在夜里下水，那不是鱼。”' },
    { id: 'n5', title: '研究员的便签', text: '“深海阴影出现前，夜光藻会先熄灭。它们比我们更早感到害怕。”' },
    { id: 'n6', title: '航海日志 · 风暴页', text: '“浪高过桅杆时，别抓帆。抓船。船会活下来，帆不会。”' },
    { id: 'n7', title: '孩子的涂鸦', text: '“一张木筏，几道波浪，还有一个很大的、长着很多牙齿的影子。”' },
    { id: 'n8', title: '信标维护手册', text: '“按下启动后，你只有四十五秒。风暴不是意外，是它不想让你被看见。”' },
    { id: 'n9', title: '遗迹铭文 · 环廊', text: '“环廊的铭文只认三种东西：盐、火，以及愿意沉下去的人。我们不是第一批，也不会是最后一批。”' },
    { id: 'n10', title: '舱室记录 · 水压闸', text: '“把三道镜片依次点亮，闸室才会承认你。结晶不是矿物，是它呼吸时留下的东西。”' },
    { id: 'n11', title: '守望者 · 甲板刻痕', text: '“它守着核心，不吃不睡。甲壳闭合时刀枪不入；只有当它吸气，背上那道光会亮起来——那是唯一的机会。”' }
  ];

  const RECIPES = [
    {
      id: 'rope', cat: 'survival', name: '绳索', tier: 1,
      desc: '把棕榈叶搓成结实的绳索，一切建造的基础。',
      cost: { leaf: 3 }, repeat: true, give: { rope: 1 }
    },
    {
      id: 'bandage', cat: 'survival', name: '绷带', tier: 1,
      desc: '止血与包扎。按 H 使用，恢复 35 点生命。',
      cost: { leaf: 2, rope: 1 }, repeat: true, give: { bandage: 1 }
    },
    {
      id: 'hammer', cat: 'tools', name: '建筑锤', tier: 0,
      desc: '解锁木筏扩建与全部建造选项。', cost: { wood: 4, leaf: 4 },
      unique: true, flag: 'hammer'
    },
    {
      id: 'spear', cat: 'tools', name: '木制长矛', tier: 1,
      desc: '驱赶鲨鱼，也可以在浅水里自卫。', cost: { wood: 6, scrap: 2 },
      unique: true, flag: 'spear'
    },
    {
      id: 'rod', cat: 'tools', name: '钓鱼竿', tier: 1,
      desc: '在木筏边抛竿。耐心，是海上最贵的资源。', cost: { wood: 5, rope: 3 },
      unique: true, flag: 'rod'
    },
    {
      id: 'torch', cat: 'tools', name: '手持火把', tier: 1,
      desc: '随身的光与热，夜间不会在甲板上迷路。', cost: { wood: 2, leaf: 2, scrap: 1 },
      unique: true, flag: 'torch'
    },
    {
      id: 'dive', cat: 'tools', name: '潜水装备', tier: 2,
      desc: '面镜与配重，水下呼吸上限 +70 秒。', cost: { plastic: 8, rope: 4, scrap: 3 },
      unique: true, flag: 'dive'
    },
    {
      id: 'copperSpear', cat: 'tools', name: '铜制长矛', tier: 2,
      desc: '更锋利的矛头，对鲨鱼造成 45 点伤害。', cost: { wood: 4, ingot: 3 },
      unique: true, flag: 'copperSpear'
    },
    {
      id: 'oxygenTank', cat: 'tools', name: '备用氧气瓶', tier: 2,
      desc: '再延长 60 秒水下呼吸。', cost: { scrap: 6, plastic: 4, ingot: 2 },
      unique: true, flag: 'oxygenTank'
    }
  ];

  const TIERS = [
    { name: '漂流', need: 0 },
    { name: '定居', need: 1 },
    { name: '航海', need: 4 },
    { name: '深蓝', need: 9 },
    { name: '远洋', need: 15 }
  ];

  const OBJECTIVES = [
    { id: 'collect', text: '用钩索打捞 8 件漂流物', check: S => S.collected >= 8 },
    { id: 'water', text: '建造净水器，喝下第一口淡水', check: S => S.drankWater },
    { id: 'expand', text: '把木筏扩建到 16 格', check: S => Object.keys(S.raft.tiles).length >= 16 },
    { id: 'tier2', text: '积累研究点，进入航海时代', check: S => S.tier >= 2 },
    { id: 'fish', text: '钓到第一条鱼', check: S => S.fishCaught >= 1 },
    { id: 'shark', text: '用长矛击退鲨鱼', check: S => S.sharkRepelled >= 1 },
    { id: 'island', text: '乘筏抵达并登上第一座岛', check: S => S.visitedIsland },
    { id: 'day5', text: '活到第 5 天', check: S => S.day >= 5 },
    { id: 'beacon', text: '启动求救信标，离开这片海', check: S => S.beaconActive }
  ];

  // 漂流日志主线：按天数推进，每章解锁一段记录
  const STORY = [
  {
    id: 'c1', day: 1, title: '第一章 · 醒来的海', sub: '木筏是唯一还认得你的东西。',
    note: 'n1', text: '你在咸味里醒来。太阳把海面压成一块晃眼的铁皮。先打捞，先喝水，先活过今天。'
  },
  {
    id: 'c2', day: 2, title: '第二章 · 鸟往低处飞', sub: '风暴季的第一阵风来了。',
    note: 'n6', text: '海鸟贴着浪尖飞，说明远处有低压。把帆收一半，把地板再系一遍——风会替你重新排列木筏。'
  },
  {
    id: 'c3', day: 3, title: '第三章 · 漂来的箱子', sub: '有人比你更早在这片海上。',
    note: 'n2', text: '一只钉着铜角的木箱撞上筏边。里面是一张泡烂的航海图，只剩一句：往南，别回头。'
  },
  {
    id: 'c4', day: 5, title: '第四章 · 深海的轮廓', sub: '它一直在下面，只是你以前看不见。',
    note: 'n5', text: '夜光藻整片熄灭。你第一次看清那个影子有多大——它绕着木筏游，像在丈量一块浮木。'
  },
  {
    id: 'c5', day: 7, title: '第五章 · 信标的回声', sub: '信号发出去，回答你的不一定是人。',
    note: 'n8', text: '信标启动后，风暴从三个方向合拢。手册上写着坚持四十五秒。它没写四十五秒之后的事。'
  },
  {
    id: 'c6', day: 10, title: '终章 · 离海', sub: '你要么离开这片海，要么成为它的一部分。',
    note: 'n4', text: '海平面尽头出现一道不属于云的灰线。你把最后一瓶淡水绑在腰间，把木筏朝向它。'
  }
  ];

  window.SEA_DATA = { RES, RES_ORDER, STRUCTS, RECIPES, TIERS, OBJECTIVES, NOTES, SEASONS, STORY };
})();
