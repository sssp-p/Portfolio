# Portfolio Drawer Home

Sun Peishan · AI 产品经理作品集入口页

## 项目结构

```
Portfolio/
├── index.html                                # 主页（贴纸抽屉）
├── assets/
│   ├── main.css                              # 全部样式
│   ├── main.js                               # 主逻辑（渲染贴纸 + Hover 卡片）
│   └── demos.js                              # ★ Demo 配置数据（增删改在这里）
├── demos/                                    # 每个 Demo 一个子目录
│   └── xiaomi-dashboard/
│       └── index.html                        # 数据地窖 Demo
└── README.md
```

## 新增一个 Demo 的完整步骤

1. 在 `demos/` 下新建一个子目录，比如 `demos/my-new-demo/`，把 Demo 的 HTML 放为 `index.html`
2. 打开 `assets/demos.js`，往数组里追加一条对象（复制现有条目改字段即可）
3. 如果要用外部图片贴纸，把图片放到 `assets/stickers/xxx.png`，然后在 demos.js 里填 `stickerAsset: "assets/stickers/xxx.png"`；否则先用 `stickerId` 指向 main.js 内置模板
4. 用 GitHub Desktop 提交，托管平台会自动重新部署

## 本地预览

任何一款静态服务器都可以，最简单的方法（不用装东西）：

```bash
cd /Users/mi/Desktop/Q&A/Portfolio
python3 -m http.server 8080
```

然后浏览器打开 `http://localhost:8080`

## 部署（推荐 Cloudflare Pages）

1. 打开 https://pages.cloudflare.com，用 GitHub 账号登录
2. 「Create a project」→ 连接 GitHub → 选中 `sssp-p/Portfolio` 仓库
3. 构建配置全部**留空**（Framework preset: None，Build command: 空，Output directory: /）
4. 点 Save and Deploy
5. 几十秒后拿到一个 `xxx.pages.dev` 网址，就是可以发给 HR 的公开地址

数据看板 Demo 的公开 URL 会是 `xxx.pages.dev/demos/xiaomi-dashboard/`。

日后任何时候，改代码 → GitHub Desktop 提交 push → 几十秒后网站自动更新，域名不变。

## 视觉设计说明

- 背景：纯黑 `#0a0a0a` + 轻噪点 + 极淡网格
- Header：`Instrument Serif` 巨型透明白字（姓名左上顶头）+ `Space Grotesk` 联系方式（右上顶头）
- 贴纸：Phase 1 用内联 SVG（花丛 + 小动物 + 悬浮耳朵 / 土壤剖面 + 透明管线 + 数据），Phase 2 可替换为 PNG
- Hover：白色发光轮廓 + 玻璃拟态说明卡片 + 半透明虚线引线
