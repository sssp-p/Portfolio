/* ============================================================
   Portfolio Drawer Home — 主逻辑 v3
   - 贴纸使用自由轮廓 SVG（跟随内容形状，非规则矩形）
   - 耳朵按参考图重画（写实黑白半调点阵风）
   - Hover 卡片智能定位，永不出屏幕
   ============================================================ */

(function () {
  "use strict";

  // ============================================================
  // Sticker A —— 疗愈：花丛 + 3 只小动物 + 悬浮半调耳朵 + 声波
  // 采用自由轮廓（非矩形）：白色描边 = 内容包络路径
  // ============================================================
  const SVG_HEALING_EAR = `
<svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="耳边世界疗愈 Demo">
  <defs>
    <linearGradient id="ha-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fbeee0"/>
      <stop offset="1" stop-color="#efd5b8"/>
    </linearGradient>
    <linearGradient id="ha-grass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3c8f56"/>
      <stop offset="1" stop-color="#1e5a30"/>
    </linearGradient>
    <linearGradient id="ha-leafDark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2d6b3f"/>
      <stop offset="1" stop-color="#164422"/>
    </linearGradient>
    <linearGradient id="ha-leafMid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4ea366"/>
      <stop offset="1" stop-color="#2d7a48"/>
    </linearGradient>
    <linearGradient id="ha-leafPink" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f7c1cf"/>
      <stop offset="1" stop-color="#dc8ba0"/>
    </linearGradient>

    <!-- 半调点阵图案 —— 用于耳朵 -->
    <pattern id="ha-halftone-fine" width="3.5" height="3.5" patternUnits="userSpaceOnUse">
      <circle cx="1.75" cy="1.75" r="0.9" fill="#0d0d0d"/>
    </pattern>
    <pattern id="ha-halftone-mid" width="4" height="4" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.25" fill="#0d0d0d"/>
    </pattern>
    <pattern id="ha-halftone-dark" width="4.5" height="4.5" patternUnits="userSpaceOnUse">
      <circle cx="2.25" cy="2.25" r="1.8" fill="#0d0d0d"/>
    </pattern>

    <!-- 用于耳朵各区域的裁剪 -->
    <clipPath id="ha-ear-clip">
      <path d="M 200 62
               C 232 62, 258 82, 262 118
               C 266 148, 260 172, 250 194
               C 244 210, 236 224, 228 234
               C 222 246, 214 254, 206 254
               C 194 254, 184 248, 178 240
               C 160 220, 148 190, 148 148
               C 148 108, 164 78, 186 68
               C 190 64, 196 62, 200 62 Z"/>
    </clipPath>

    <filter id="ha-noise">
      <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="7"/>
      <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.20  0 0 0 0.14 0"/>
      <feComposite in2="SourceGraphic" operator="in"/>
    </filter>
  </defs>

  <!-- ========== 定义整个贴纸的自由外轮廓形状 ========== -->
  <!-- 这个 path 会用作 background 剪裁 + 白色描边 -->
  <defs>
    <path id="ha-outline"
          d="M 200 40
             C 240 44, 268 74, 272 116
             C 274 148, 264 174, 252 196
             C 258 218, 268 236, 300 254
             C 340 276, 372 300, 372 336
             C 372 372, 344 400, 300 416
             C 320 440, 328 462, 314 480
             C 296 500, 262 494, 232 476
             C 208 490, 176 490, 148 476
             C 118 494, 82 494, 66 476
             C 52 460, 62 434, 84 414
             C 40 400, 12 372, 12 336
             C 12 300, 44 276, 88 252
             C 100 232, 112 214, 128 200
             C 122 176, 122 148, 132 116
             C 144 78, 172 44, 200 40 Z"/>
  </defs>

  <!-- ========== 白色底 + 阴影内容层 ========== -->
  <!-- 白色描边 -->
  <use href="#ha-outline" fill="#f6f2ea"/>

  <!-- 内容区剪裁 -->
  <g clip-path="url(#ha-content-clip)">
    <clipPath id="ha-content-clip">
      <use href="#ha-outline"/>
    </clipPath>

    <!-- 底色 -->
    <use href="#ha-outline" fill="url(#ha-sky)"/>

    <!-- 远景植物 -->
    <g fill="url(#ha-leafDark)">
      <path d="M -20 500 L -20 320 Q 30 260 60 300 Q 90 240 130 290 Q 170 220 210 280 Q 250 240 290 290 Q 330 220 370 290 Q 400 260 420 320 L 420 500 Z"/>
    </g>
    <!-- 中景大叶 -->
    <g fill="url(#ha-leafMid)">
      <path d="M 20 500 Q 10 400 40 340 Q 70 300 110 320 Q 120 380 100 440 Q 90 490 60 500 Z"/>
      <path d="M 300 500 Q 380 450 380 360 Q 360 310 320 330 Q 310 400 320 460 Q 330 490 340 500 Z"/>
    </g>
    <!-- 粉色叶子点缀 -->
    <g fill="url(#ha-leafPink)">
      <ellipse cx="70" cy="360" rx="18" ry="46" transform="rotate(-16 70 360)"/>
      <ellipse cx="105" cy="390" rx="16" ry="42" transform="rotate(-8 105 390)"/>
      <ellipse cx="320" cy="380" rx="18" ry="46" transform="rotate(16 320 380)"/>
    </g>

    <!-- 前景草地 -->
    <path d="M -20 460 Q 200 415 420 460 L 420 500 L -20 500 Z" fill="url(#ha-grass)"/>

    <!-- ========== 悬浮半调耳朵（按参考图黑白点阵风） ========== -->
    <g>
      <!-- 落在草地上的柔和阴影 -->
      <ellipse cx="200" cy="266" rx="52" ry="6" fill="rgba(0,0,0,0.22)"/>
      <!-- 白色底 -->
      <path d="M 200 62
               C 232 62, 258 82, 262 118
               C 266 148, 260 172, 250 194
               C 244 210, 236 224, 228 234
               C 222 246, 214 254, 206 254
               C 194 254, 184 248, 178 240
               C 160 220, 148 190, 148 148
               C 148 108, 164 78, 186 68
               C 190 64, 196 62, 200 62 Z"
            fill="#f4f0e6"/>

      <!-- 半调点阵纹理层（跟随耳朵形状） -->
      <g clip-path="url(#ha-ear-clip)">
        <!-- 整体轻点阵铺底 -->
        <rect x="140" y="55" width="140" height="210" fill="url(#ha-halftone-fine)" opacity="0.55"/>

        <!-- 耳廓（helix）暗区 —— 上方与外沿更密的点 -->
        <path d="M 200 62
                 C 232 62, 258 82, 262 118
                 C 266 148, 260 172, 250 194
                 L 232 190
                 C 240 168, 244 146, 240 122
                 C 236 90, 216 76, 200 76
                 C 190 76, 182 80, 176 90
                 C 168 108, 168 132, 178 152
                 L 162 156
                 C 148 128, 152 96, 168 80
                 C 178 68, 190 62, 200 62 Z" fill="url(#ha-halftone-mid)" opacity="0.9"/>

        <!-- 对耳轮（antihelix）暗带 -->
        <path d="M 178 130
                 C 188 128, 200 138, 202 156
                 C 204 174, 198 190, 192 202
                 L 178 200
                 C 184 186, 186 172, 184 158
                 C 182 148, 176 142, 172 142
                 L 170 132 Z" fill="url(#ha-halftone-dark)" opacity="0.85"/>

        <!-- 耳甲腔 (concha) —— 最深的黑阴影 -->
        <path d="M 196 132
                 C 214 132, 224 148, 220 172
                 C 218 190, 208 200, 196 198
                 C 184 196, 178 182, 182 164
                 C 184 148, 190 134, 196 132 Z"
              fill="#0d0d0d"/>

        <!-- 耳屏 (tragus) 阴影 -->
        <path d="M 162 172
                 C 168 172, 174 180, 172 192
                 C 170 200, 162 202, 158 196
                 C 156 190, 156 178, 162 172 Z"
              fill="url(#ha-halftone-dark)" opacity="0.9"/>

        <!-- 耳垂内阴影 -->
        <ellipse cx="200" cy="238" rx="10" ry="8" fill="url(#ha-halftone-mid)" opacity="0.75"/>

        <!-- 高光小圆点 -->
        <circle cx="182" cy="178" r="3" fill="#f4f0e6"/>
      </g>

      <!-- 耳朵外轮廓黑线 -->
      <path d="M 200 62
               C 232 62, 258 82, 262 118
               C 266 148, 260 172, 250 194
               C 244 210, 236 224, 228 234
               C 222 246, 214 254, 206 254
               C 194 254, 184 248, 178 240
               C 160 220, 148 190, 148 148
               C 148 108, 164 78, 186 68
               C 190 64, 196 62, 200 62 Z"
            fill="none" stroke="#0d0d0d" stroke-width="2.2" stroke-linejoin="round"/>
    </g>

    <!-- 声波涟漪 -->
    <g stroke="rgba(60,40,20,0.55)" stroke-width="1.2" fill="none">
      <path d="M 130 288 Q 200 270 270 288" opacity="0.7"/>
      <path d="M 105 306 Q 200 285 295 306" opacity="0.5"/>
      <path d="M 82 322 Q 200 300 318 322" opacity="0.35"/>
    </g>

    <!-- ========== 小动物们（花丛中） ========== -->
    <!-- 小猫（左） -->
    <g transform="translate(120 400)">
      <ellipse cx="0" cy="30" rx="34" ry="5" fill="rgba(0,0,0,0.22)"/>
      <ellipse cx="0" cy="6" rx="30" ry="24" fill="#f2a95a"/>
      <ellipse cx="0" cy="-10" rx="26" ry="22" fill="#f2a95a"/>
      <path d="M -18 -20 L -12 -8 L -26 -8 Z" fill="#f2a95a" stroke="#3a2010" stroke-width="1"/>
      <path d="M 18 -20 L 12 -8 L 26 -8 Z" fill="#f2a95a" stroke="#3a2010" stroke-width="1"/>
      <path d="M -18 -20 L -15 -12 L -22 -12 Z" fill="#e88d3a"/>
      <path d="M 18 -20 L 15 -12 L 22 -12 Z" fill="#e88d3a"/>
      <ellipse cx="-9" cy="-10" rx="3" ry="4" fill="#1a1a1a"/>
      <ellipse cx="9" cy="-10" rx="3" ry="4" fill="#1a1a1a"/>
      <circle cx="-8" cy="-11" r="0.9" fill="#fff"/>
      <circle cx="10" cy="-11" r="0.9" fill="#fff"/>
      <path d="M -3 -2 L 3 -2 L 0 1 Z" fill="#3a2010"/>
      <path d="M 0 1 Q -3 5 -5 4 M 0 1 Q 3 5 5 4" stroke="#3a2010" stroke-width="1" fill="none"/>
      <circle cx="-16" cy="-2" r="3.5" fill="#f7b6b8" opacity="0.75"/>
      <circle cx="16" cy="-2" r="3.5" fill="#f7b6b8" opacity="0.75"/>
      <g stroke="#3a2010" stroke-width="0.7">
        <line x1="-12" y1="-2" x2="-26" y2="-4"/>
        <line x1="-12" y1="1" x2="-26" y2="2"/>
        <line x1="12" y1="-2" x2="26" y2="-4"/>
        <line x1="12" y1="1" x2="26" y2="2"/>
      </g>
    </g>

    <!-- 小熊（中） -->
    <g transform="translate(200 415)">
      <ellipse cx="0" cy="26" rx="34" ry="5" fill="rgba(0,0,0,0.22)"/>
      <circle cx="-20" cy="-20" r="9" fill="#8b5a3c" stroke="#3a2010" stroke-width="1"/>
      <circle cx="20" cy="-20" r="9" fill="#8b5a3c" stroke="#3a2010" stroke-width="1"/>
      <circle cx="-20" cy="-20" r="5" fill="#c58e63"/>
      <circle cx="20" cy="-20" r="5" fill="#c58e63"/>
      <ellipse cx="0" cy="0" rx="30" ry="26" fill="#a06a44"/>
      <ellipse cx="0" cy="6" rx="15" ry="12" fill="#d9b088"/>
      <circle cx="-10" cy="-4" r="3" fill="#1a1a1a"/>
      <circle cx="10" cy="-4" r="3" fill="#1a1a1a"/>
      <circle cx="-9" cy="-5" r="0.9" fill="#fff"/>
      <circle cx="11" cy="-5" r="0.9" fill="#fff"/>
      <ellipse cx="0" cy="1" rx="3.5" ry="2.6" fill="#1a1a1a"/>
      <path d="M 0 4 Q -3 8 -5 7 M 0 4 Q 3 8 5 7" stroke="#3a2010" stroke-width="1.2" fill="none"/>
      <circle cx="-15" cy="3" r="3.5" fill="#f7b6b8" opacity="0.65"/>
      <circle cx="15" cy="3" r="3.5" fill="#f7b6b8" opacity="0.65"/>
    </g>

    <!-- 小仓鼠（右） -->
    <g transform="translate(275 405)">
      <ellipse cx="0" cy="28" rx="30" ry="5" fill="rgba(0,0,0,0.22)"/>
      <ellipse cx="-13" cy="-19" rx="6" ry="8" fill="#c99b7c" stroke="#3a2010" stroke-width="1"/>
      <ellipse cx="13" cy="-19" rx="6" ry="8" fill="#c99b7c" stroke="#3a2010" stroke-width="1"/>
      <ellipse cx="-13" cy="-19" rx="3" ry="4.5" fill="#e5c3a1"/>
      <ellipse cx="13" cy="-19" rx="3" ry="4.5" fill="#e5c3a1"/>
      <ellipse cx="0" cy="4" rx="26" ry="22" fill="#d4a67f"/>
      <ellipse cx="0" cy="10" rx="17" ry="12" fill="#f6ecd8"/>
      <circle cx="-8" cy="-1" r="2.6" fill="#1a1a1a"/>
      <circle cx="8" cy="-1" r="2.6" fill="#1a1a1a"/>
      <circle cx="-7" cy="-2" r="0.7" fill="#fff"/>
      <circle cx="9" cy="-2" r="0.7" fill="#fff"/>
      <path d="M -2 4 L 2 4 L 0 6 Z" fill="#3a2010"/>
      <path d="M 0 6 Q -3 9 -4 8 M 0 6 Q 3 9 4 8" stroke="#3a2010" stroke-width="0.8" fill="none"/>
      <circle cx="-13" cy="4" r="3.5" fill="#f7b6b8" opacity="0.7"/>
      <circle cx="13" cy="4" r="3.5" fill="#f7b6b8" opacity="0.7"/>
    </g>

    <!-- 花朵们 —— 前景零散 -->
    <g transform="translate(60 460)">
      <g>
        <circle cx="0" cy="-10" r="10" fill="#f28eb0"/>
        <circle cx="-9" cy="-4" r="10" fill="#f28eb0"/>
        <circle cx="9" cy="-4" r="10" fill="#f28eb0"/>
        <circle cx="-6" cy="6" r="9" fill="#f28eb0"/>
        <circle cx="6" cy="6" r="9" fill="#f28eb0"/>
      </g>
      <circle cx="0" cy="0" r="6" fill="#fff2c2"/>
      <circle cx="0" cy="0" r="3" fill="#e6a533"/>
    </g>
    <g transform="translate(345 465)">
      <ellipse cx="0" cy="-12" rx="4" ry="10" fill="#ffd042"/>
      <ellipse cx="-10" cy="-6" rx="4" ry="10" fill="#ffd042" transform="rotate(-45 -10 -6)"/>
      <ellipse cx="10" cy="-6" rx="4" ry="10" fill="#ffd042" transform="rotate(45 10 -6)"/>
      <ellipse cx="-12" cy="4" rx="4" ry="10" fill="#ffd042" transform="rotate(-75 -12 4)"/>
      <ellipse cx="12" cy="4" rx="4" ry="10" fill="#ffd042" transform="rotate(75 12 4)"/>
      <circle cx="0" cy="0" r="5" fill="#8b4a12"/>
    </g>
    <g transform="translate(160 475)">
      <path d="M -8 0 Q -10 -14 0 -18 Q 10 -14 8 0 Q 5 4 0 3 Q -5 4 -8 0 Z" fill="#e04746"/>
      <path d="M 0 3 L 0 22" stroke="#2d7a48" stroke-width="1.5"/>
    </g>
    <g transform="translate(240 480)">
      <circle cx="-6" cy="-4" r="6" fill="#a887e6"/>
      <circle cx="6" cy="-4" r="6" fill="#a887e6"/>
      <circle cx="0" cy="-10" r="6" fill="#a887e6"/>
      <circle cx="-4" cy="4" r="6" fill="#a887e6"/>
      <circle cx="4" cy="4" r="6" fill="#a887e6"/>
      <circle cx="0" cy="-3" r="3" fill="#fff2c2"/>
    </g>
  </g>

  <!-- 白色轮廓（覆盖在最上层） -->
  <use href="#ha-outline" class="outline"/>
</svg>`;

  // ============================================================
  // Sticker B —— 数据地窖：土壤剖面 4 层 + 3 根透明管线
  // 自由轮廓：不规则土壤剖面形状
  // ============================================================
  const SVG_DATA_CELLAR = `
<svg viewBox="0 0 800 340" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="数据地窖 Demo">
  <defs>
    <linearGradient id="dc-l1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6a4527"/><stop offset="1" stop-color="#523320"/>
    </linearGradient>
    <linearGradient id="dc-l2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c9a06c"/><stop offset="1" stop-color="#a67f4d"/>
    </linearGradient>
    <linearGradient id="dc-l3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eee1c7"/><stop offset="1" stop-color="#cbb896"/>
    </linearGradient>
    <linearGradient id="dc-l4" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3f2914"/><stop offset="1" stop-color="#241608"/>
    </linearGradient>
    <linearGradient id="dc-pipe" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="rgba(255,255,255,0.55)"/>
      <stop offset="0.3" stop-color="rgba(210,240,255,0.15)"/>
      <stop offset="0.7" stop-color="rgba(180,220,255,0.1)"/>
      <stop offset="1" stop-color="rgba(255,255,255,0.32)"/>
    </linearGradient>
    <filter id="dc-noise">
      <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="5"/>
      <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.22 0"/>
      <feComposite in2="SourceGraphic" operator="in"/>
    </filter>

    <!-- 自由轮廓：不规则土壤剖面形状 —— 上边随起伏地表线，下边随碎石凸起 -->
    <path id="dc-outline"
          d="M 20 22
             C 60 12, 120 18, 180 22
             C 240 26, 300 14, 360 22
             C 420 30, 480 18, 540 22
             C 600 26, 660 14, 720 20
             C 750 22, 780 26, 780 40
             L 782 300
             C 782 314, 770 322, 750 320
             C 720 316, 680 328, 640 324
             C 600 320, 560 330, 520 326
             C 480 322, 440 332, 400 328
             C 360 324, 320 332, 280 328
             C 240 324, 200 332, 160 328
             C 120 324, 80 330, 50 324
             C 30 320, 18 314, 18 300
             L 18 40
             C 18 30, 18 24, 20 22 Z"/>
    <clipPath id="dc-clip"><use href="#dc-outline"/></clipPath>
  </defs>

  <!-- 米白底 -->
  <use href="#dc-outline" fill="#f6f2ea"/>

  <g clip-path="url(#dc-clip)">
    <!-- 4 层土壤 -->
    <rect x="0" y="0" width="800" height="90" fill="url(#dc-l1)"/>
    <rect x="0" y="90" width="800" height="80" fill="url(#dc-l2)"/>
    <rect x="0" y="170" width="800" height="80" fill="url(#dc-l3)"/>
    <rect x="0" y="250" width="800" height="120" fill="url(#dc-l4)"/>

    <!-- 层间不规则边界 -->
    <path d="M 0 90 Q 140 78 280 90 Q 420 102 560 90 Q 700 78 800 90" stroke="#3d2413" stroke-width="2" fill="none"/>
    <path d="M 0 170 Q 160 160 320 172 Q 480 184 640 170 Q 720 162 800 170" stroke="#8a6a3a" stroke-width="2" fill="none"/>
    <path d="M 0 250 Q 140 240 280 252 Q 420 264 560 250 Q 700 240 800 250" stroke="#5a4020" stroke-width="2" fill="none"/>

    <!-- 噪点纹理 -->
    <rect x="0" y="0" width="800" height="340" filter="url(#dc-noise)" opacity="0.7"/>

    <!-- 底层碎石 -->
    <g fill="#7a5a38">
      <circle cx="60" cy="298" r="6"/>
      <circle cx="120" cy="315" r="5"/>
      <circle cx="180" cy="302" r="7"/>
      <circle cx="240" cy="318" r="5"/>
      <circle cx="300" cy="302" r="6"/>
      <circle cx="360" cy="315" r="5"/>
      <circle cx="420" cy="300" r="7"/>
      <circle cx="480" cy="318" r="5"/>
      <circle cx="540" cy="302" r="6"/>
      <circle cx="600" cy="315" r="5"/>
      <circle cx="660" cy="300" r="7"/>
      <circle cx="720" cy="318" r="5"/>
    </g>

    <!-- 管线 A: 二进制 -->
    <g>
      <rect x="0" y="38" width="800" height="30" fill="url(#dc-pipe)" opacity="0.9"/>
      <rect x="0" y="38" width="800" height="30" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="1.1"/>
      <rect x="0" y="40" width="800" height="3.5" fill="rgba(255,255,255,0.35)"/>
      <text x="24" y="59" font-family="ui-monospace, 'JetBrains Mono', monospace" font-size="14" fill="rgba(255,255,255,0.95)" letter-spacing="2.5">
        01001010 11010001 00110101 01011010 11001010 00110101 10100110 01011010
      </text>
    </g>

    <!-- 管线 B: K 线 -->
    <g>
      <rect x="0" y="115" width="800" height="34" fill="url(#dc-pipe)" opacity="0.9"/>
      <rect x="0" y="115" width="800" height="34" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="1.1"/>
      <rect x="0" y="117" width="800" height="3.5" fill="rgba(255,255,255,0.35)"/>
      <g stroke-width="1">
        ${generateKline()}
      </g>
    </g>

    <!-- 管线 C: 折线 -->
    <g>
      <rect x="0" y="195" width="800" height="30" fill="url(#dc-pipe)" opacity="0.9"/>
      <rect x="0" y="195" width="800" height="30" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="1.1"/>
      <rect x="0" y="197" width="800" height="3.5" fill="rgba(255,255,255,0.35)"/>
      <polyline points="10,218 50,206 90,212 130,204 170,215 210,206 250,218 290,208 330,216 370,204 410,214 450,206 490,218 530,208 570,215 610,204 650,216 690,206 730,214 770,210"
                fill="none" stroke="rgba(200,240,255,0.98)" stroke-width="1.4"/>
      <g fill="rgba(255,255,255,0.95)">
        <circle cx="10" cy="218" r="1.6"/>
        <circle cx="130" cy="204" r="1.6"/>
        <circle cx="250" cy="218" r="1.6"/>
        <circle cx="370" cy="204" r="1.6"/>
        <circle cx="490" cy="218" r="1.6"/>
        <circle cx="610" cy="204" r="1.6"/>
        <circle cx="730" cy="214" r="1.6"/>
      </g>
    </g>
  </g>

  <!-- 白色描边 -->
  <use href="#dc-outline" class="outline"/>
</svg>`;

  function generateKline() {
    let out = "";
    const startX = 20;
    const step = 25;
    const baseY = 132;
    const cGreen = "#4ade80";
    const cRed = "#f87171";
    for (let i = 0; i < 31; i++) {
      const x = startX + i * step;
      const up = Math.sin(i * 1.3) > -0.15;
      const bodyH = 7 + Math.abs(Math.sin(i * 0.8)) * 9;
      const wickH = bodyH + 6 + Math.abs(Math.cos(i * 0.6)) * 6;
      const color = up ? cGreen : cRed;
      out += `<line x1="${x}" y1="${baseY - wickH / 2}" x2="${x}" y2="${
        baseY + wickH / 2
      }" stroke="rgba(255,255,255,0.55)"/>`;
      out += `<rect x="${x - 4}" y="${baseY - bodyH / 2}" width="8" height="${bodyH}" fill="${color}"/>`;
    }
    return out;
  }

  const SVG_TEMPLATES = {
    "sticker-healing-ear": SVG_HEALING_EAR,
    "sticker-data-cellar": SVG_DATA_CELLAR,
  };

  // ============================================================
  // 渲染贴纸 + 绑定交互
  // ============================================================
  const board = document.getElementById("stickerBoard");
  const cardLayer = document.querySelector(".hat-card-layer");
  const demos = Array.isArray(window.DEMOS) ? window.DEMOS : [];
  if (!board) return;

  const REQUIRED = ["id", "title", "problemText", "usageText", "targetUrl"];

  demos.forEach((demo, idx) => {
    const missing = REQUIRED.filter((k) => !demo[k]);
    const hasStickerSource = demo.stickerAsset || demo.stickerId;
    if (missing.length || !hasStickerSource) {
      console.warn(
        `[demos.js] 跳过第 ${idx} 条 Demo（id="${demo.id || "?"}"），缺少字段：`,
        missing.concat(hasStickerSource ? [] : ["stickerAsset/stickerId"])
      );
      return;
    }

    const link = document.createElement("a");
    link.className = `sticker sticker--${demo.id}`;
    link.href = demo.targetUrl;
    if (demo.openInNewTab !== false) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    link.setAttribute("aria-label", demo.title);
    link.dataset.demoId = demo.id;

    if (demo.stickerAsset) {
      const img = document.createElement("img");
      img.src = demo.stickerAsset;
      img.alt = demo.title;
      img.loading = "lazy";
      img.style.cssText = "width:100%;height:100%;object-fit:contain;";
      link.appendChild(img);
      img.addEventListener("error", () => {
        link.innerHTML = "";
        renderFallback(link, demo.title);
      });
    } else if (SVG_TEMPLATES[demo.stickerId]) {
      link.insertAdjacentHTML("beforeend", SVG_TEMPLATES[demo.stickerId]);
    } else {
      renderFallback(link, demo.title);
    }

    board.appendChild(link);
    bindHoverCard(link, demo);
  });

  function renderFallback(link, title) {
    const fb = document.createElement("span");
    fb.textContent = title;
    fb.style.cssText =
      "display:flex;align-items:center;justify-content:center;width:100%;height:100%;padding:24px 32px;color:#1a1a1a;font-family:var(--font-sans);font-size:22px;font-weight:400;background:#f6f2ea;border-radius:20px;border:2px solid rgba(255,255,255,0.75);";
    link.appendChild(fb);
  }

  // ============================================================
  // Hover 卡片
  // ============================================================
  function bindHoverCard(link, demo) {
    let cardEl = null;
    let lineEl = null;
    let showTimer, hideTimer;

    function show() {
      clearTimeout(hideTimer);
      if (cardEl) return;
      showTimer = setTimeout(doShow, 60);
    }
    function hide() {
      clearTimeout(showTimer);
      hideTimer = setTimeout(doHide, 120);
    }

    function doShow() {
      const rect = link.getBoundingClientRect();
      const isMobile = window.matchMedia("(max-width: 767px)").matches;

      cardEl = document.createElement("div");
      cardEl.className = "hat-card";
      cardEl.setAttribute("role", "tooltip");
      cardEl.innerHTML = `
        <div class="hat-card-title">${escapeHtml(demo.title)}</div>
        <div class="hat-card-section">
          <span class="hat-card-label">解决什么问题</span>
          <p class="hat-card-text">${escapeHtml(demo.problemText)}</p>
        </div>
        <div class="hat-card-section">
          <span class="hat-card-label">怎样使用</span>
          <p class="hat-card-text">${escapeHtml(demo.usageText)}</p>
        </div>
      `;
      cardLayer.appendChild(cardEl);
      if (!isMobile) positionCard(cardEl, rect);
      requestAnimationFrame(() => cardEl.classList.add("is-visible"));
    }

    function doHide() {
      if (cardEl) {
        cardEl.classList.remove("is-visible");
        const el = cardEl;
        setTimeout(() => el.remove(), 340);
        cardEl = null;
      }
      if (lineEl) {
        lineEl.classList.remove("is-visible");
        const el = lineEl;
        setTimeout(() => el.remove(), 340);
        lineEl = null;
      }
    }

    function positionCard(card, stickerRect) {
      card.style.left = "-9999px";
      card.style.top = "-9999px";
      card.style.visibility = "hidden";
      requestAnimationFrame(() => {
        const cardW = card.offsetWidth;
        const cardH = card.offsetHeight;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const margin = 28;
        const pad = 16;

        const spaceRight = vw - stickerRect.right - margin;
        const spaceLeft = stickerRect.left - margin;
        const spaceBottom = vh - stickerRect.bottom - margin;

        let left, top, side;
        if (spaceRight >= cardW) {
          side = "right";
          left = stickerRect.right + margin;
          top = stickerRect.top + stickerRect.height / 2 - cardH / 2;
        } else if (spaceLeft >= cardW) {
          side = "left";
          left = stickerRect.left - margin - cardW;
          top = stickerRect.top + stickerRect.height / 2 - cardH / 2;
        } else if (spaceBottom >= cardH) {
          side = "bottom";
          left = stickerRect.left + stickerRect.width / 2 - cardW / 2;
          top = stickerRect.bottom + margin;
        } else {
          side = "top";
          left = stickerRect.left + stickerRect.width / 2 - cardW / 2;
          top = stickerRect.top - margin - cardH;
        }
        left = Math.max(pad, Math.min(vw - cardW - pad, left));
        top = Math.max(pad, Math.min(vh - cardH - pad, top));
        card.style.left = `${left}px`;
        card.style.top = `${top}px`;
        card.style.visibility = "visible";

        drawLine(stickerRect, { x: left, y: top, w: cardW, h: cardH }, side);
      });
    }

    function drawLine(sr, cb, side) {
      lineEl = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      lineEl.classList.add("hat-line");
      lineEl.setAttribute("width", "100%");
      lineEl.setAttribute("height", "100%");
      let sx, sy, cx, cy;
      if (side === "right") {
        sx = sr.right; sy = sr.top + sr.height / 2;
        cx = cb.x; cy = cb.y + cb.h / 2;
      } else if (side === "left") {
        sx = sr.left; sy = sr.top + sr.height / 2;
        cx = cb.x + cb.w; cy = cb.y + cb.h / 2;
      } else if (side === "bottom") {
        sx = sr.left + sr.width / 2; sy = sr.bottom;
        cx = cb.x + cb.w / 2; cy = cb.y;
      } else {
        sx = sr.left + sr.width / 2; sy = sr.top;
        cx = cb.x + cb.w / 2; cy = cb.y + cb.h;
      }
      const midX = (sx + cx) / 2;
      const midY = (sy + cy) / 2;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      let d;
      if (side === "right" || side === "left") {
        d = `M ${sx} ${sy} C ${midX} ${sy}, ${midX} ${cy}, ${cx} ${cy}`;
      } else {
        d = `M ${sx} ${sy} C ${sx} ${midY}, ${cx} ${midY}, ${cx} ${cy}`;
      }
      path.setAttribute("d", d);
      path.setAttribute("class", "hat-line-path");
      lineEl.appendChild(path);
      cardLayer.appendChild(lineEl);
      requestAnimationFrame(() => lineEl.classList.add("is-visible"));
    }

    link.addEventListener("mouseenter", show);
    link.addEventListener("focus", show);
    link.addEventListener("mouseleave", hide);
    link.addEventListener("blur", hide);
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { cardLayer.innerHTML = ""; }, 120);
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
})();
