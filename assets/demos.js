/**
 * Demo Config —— 作品集抽屉的所有 Demo 配置
 *
 * 想新增一个 Demo？只需要在下方 window.DEMOS 数组里追加一条对象，然后：
 *   1. 把 Demo 的 HTML 放到 demos/<你的slug>/index.html
 *   2. 把贴纸图（可选）放到 assets/stickers/<你的slug>.svg 或 .png
 *   3. 填好下面的字段，保存刷新即可
 *
 * 字段说明：
 *   id            必填  唯一标识（英文，无空格）
 *   title         必填  Demo 名称（会显示在说明卡片标题）
 *   problemText   必填  "解决什么问题" 段落
 *   usageText     必填  "怎样使用" 段落
 *   stickerId     必填  贴纸内嵌 SVG 的模板 id（对应 main.js 内的 SVG_TEMPLATES）
 *                       或者 stickerAsset 指向外部图片路径（Phase 2 用）
 *   stickerAsset  可选  外部图片路径（如 assets/stickers/xxx.png），有值时优先使用
 *   targetUrl     必填  点击贴纸跳转的目标链接
 *   openInNewTab  可选  是否新标签打开，默认 true
 */

window.DEMOS = [
  {
    id: "healing-ear",
    title: "耳边世界 · 疗愈 Demo",
    problemText:
      '都市人的孤独与焦虑越来越常见，但音乐、白噪音这类主流疗愈方式缺少陪伴感。这个 Demo 探索一种新形式：把动物叫声做成可交互的疗愈内容——用户不是"听音频"，而是"和小动物打招呼"。',
    usageText:
      "打开 Demo，页面上有几只不同的小动物贴纸。点一下某只动物，它会用自己的声音回应你（喵、汪、咕咕）。多点几只，声音会叠成一片小型自然场景；长按某只动物，它的声音会变成循环背景音，用作专注或入睡时的陪伴。",
    stickerId: "sticker-healing-ear",
    targetUrl: "#", // 疗愈 Demo 上线后替换成 demos/healing-ear/index.html
    openInNewTab: true,
  },
  {
    id: "data-cellar",
    title: "数据地窖 Demo",
    problemText:
      "产品团队常常没有专职数据分析师支持，但 PM 又需要随时查看漏斗、分布、趋势、占比等多维度指标。这个 Demo 把一份小米输入法的用户行为数据，压成一张 PM 自己就能看懂的一体化看板，解决看不到数据和看不懂数据两件事。",
    usageText:
      "打开是一张单页看板。顶部可以切换数据日期范围；左侧导航能跳转到任意模块；每个卡片都能点开查看更细粒度的指标与数据来源。数据经过脱敏，仅用于产品设计能力的呈现。",
    stickerId: "sticker-data-cellar",
    targetUrl: "demos/xiaomi-dashboard/index.html",
    openInNewTab: true,
  },
];
