/* Interactive Spot-the-Difference SVG Puzzles (找不同) */
window.SPOT_DIFF_LEVELS = [
  {
    id: 'diff-1',
    levelNum: 6,
    type: 'diff',
    titleZh: '企鵝冰屋派對',
    titleEn: 'Penguin Igloo Party',
    descZh: '找出左右兩幅圖畫中 5 個不同的地方，並試試用完整句子說出來！',
    descEn: 'Find 5 differences between the two pictures and describe them aloud!',
    diffs: [
      { id: 'd1', x: 76, y: 58, r: 34, zh: '左邊天空係金色太陽，右邊係彎彎月亮！', en: 'There is a golden sun on the left, but a crescent moon on the right!' },
      { id: 'd2', x: 205, y: 125, r: 30, zh: '左邊小企鵝戴紅色冷帽，右邊戴藍色冷帽！', en: 'The little penguin wears a red beanie on the left, and a blue beanie on the right!' },
      { id: 'd3', x: 325, y: 210, r: 32, zh: '左邊雪地上有兩條小魚，右邊只有一條小魚！', en: 'There are two fish on the snow on the left, but only one on the right!' },
      { id: 'd4', x: 112, y: 182, r: 32, zh: '左邊冰屋門口係黃色拱門，右邊係紫色拱門！', en: 'The igloo doorway is yellow on the left, and purple on the right!' },
      { id: 'd5', x: 315, y: 68, r: 30, zh: '右邊天空多咗一粒閃亮星星！', en: 'There is an extra shining star in the sky on the right!' }
    ],
    renderSvg(isRight) {
      return `
      <svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${isRight ? '右圖' : '左圖'}">
        <defs>
          <linearGradient id="sky1-${isRight}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#bae6fd"/>
            <stop offset="100%" stop-color="#e0f2fe"/>
          </linearGradient>
        </defs>
        <rect width="400" height="280" fill="url(#sky1-${isRight})"/>
        <!-- Snow hills -->
        <ellipse cx="90" cy="255" rx="150" ry="62" fill="#ffffff"/>
        <ellipse cx="310" cy="260" rx="165" ry="68" fill="#f0f9ff"/>
        <rect x="0" y="235" width="400" height="50" fill="#ffffff"/>
        <!-- Diff 1: Sun vs Moon -->
        ${isRight
          ? `<path d="M88 38 A24 24 0 1 0 88 80 A18 18 0 1 1 88 38 Z" fill="#facc15" stroke="#eab308" stroke-width="2"/>`
          : `<g><circle cx="76" cy="58" r="22" fill="#facc15"/><g stroke="#f59e0b" stroke-width="3" stroke-linecap="round"><line x1="76" y1="26" x2="76" y2="18"/><line x1="76" y1="90" x2="76" y2="98"/><line x1="44" y1="58" x2="36" y2="58"/><line x1="108" y1="58" x2="116" y2="58"/><line x1="54" y1="36" x2="48" y2="30"/><line x1="98" y1="80" x2="104" y2="86"/></g></g>`
        }
        <!-- Cloud -->
        <g fill="#ffffff" opacity="0.92">
          <circle cx="220" cy="56" r="18"/><circle cx="242" cy="50" r="22"/><circle cx="264" cy="58" r="16"/>
        </g>
        <!-- Diff 5: Extra star on right -->
        ${isRight
          ? `<polygon points="315,44 321,60 338,60 324,70 330,86 315,76 300,86 306,70 292,60 309,60" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>`
          : `<circle cx="315" cy="68" r="4" fill="#bae6fd"/>`
        }
        <!-- Igloo -->
        <path d="M46 225 A68 68 0 0 1 182 225 Z" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="3"/>
        <line x1="56" y1="190" x2="172" y2="190" stroke="#bae6fd" stroke-width="2.5"/>
        <line x1="114" y1="157" x2="114" y2="225" stroke="#bae6fd" stroke-width="2.5"/>
        <!-- Diff 4: Doorway color -->
        <path d="M88 225 A24 28 0 0 1 136 225 Z" fill="${isRight ? '#a855f7' : '#facc15'}" stroke="#ffffff" stroke-width="3"/>
        <!-- Penguin -->
        <g transform="translate(205,178)">
          <ellipse cx="0" cy="14" rx="34" ry="42" fill="#1e293b"/>
          <ellipse cx="0" cy="18" rx="23" ry="31" fill="#ffffff"/>
          <circle cx="-11" cy="-8" r="5" fill="#1e293b"/><circle cx="-10" cy="-9.5" r="1.8" fill="#fff"/>
          <circle cx="11" cy="-8" r="5" fill="#1e293b"/><circle cx="12" cy="-9.5" r="1.8" fill="#fff"/>
          <circle cx="-18" cy="1" r="4.5" fill="#fda4af" opacity="0.7"/>
          <circle cx="18" cy="1" r="4.5" fill="#fda4af" opacity="0.7"/>
          <polygon points="-7,0 7,0 0,9" fill="#f97316"/>
          <ellipse cx="-14" cy="54" rx="11" ry="6" fill="#f97316"/>
          <ellipse cx="14" cy="54" rx="11" ry="6" fill="#f97316"/>
          <!-- Diff 2: Hat color -->
          <path d="M-24 -26 C-24 -52 24 -52 24 -26 Z" fill="${isRight ? '#2563eb' : '#ef4444'}"/>
          <rect x="-27" y="-30" width="54" height="9" rx="4.5" fill="#ffffff"/>
          <circle cx="0" cy="-50" r="7" fill="#fde047"/>
        </g>
        <!-- Fish bucket / snow fish (Diff 3: 2 fish vs 1 fish) -->
        <g transform="translate(310,205)">
          <ellipse cx="0" cy="0" rx="18" ry="10" fill="#38bdf8"/>
          <polygon points="15,0 26,-9 26,9" fill="#0284c7"/>
          <circle cx="-8" cy="-2" r="2.2" fill="#0f172a"/>
        </g>
        ${isRight ? '' : `
        <g transform="translate(342,226)">
          <ellipse cx="0" cy="0" rx="15" ry="8" fill="#fb923c"/>
          <polygon points="13,0 22,-7 22,7" fill="#ea580c"/>
          <circle cx="-6" cy="-1.5" r="2" fill="#0f172a"/>
        </g>`}
      </svg>`;
    }
  },
  {
    id: 'diff-2',
    levelNum: 7,
    type: 'diff',
    titleZh: '快樂校巴返學去',
    titleEn: 'Happy School Bus Morning',
    descZh: '仔細觀察兩輛黃色校巴同周圍景物，搵出 5 個唔同！',
    descEn: 'Look carefully at the school bus and scenery to spot 5 differences!',
    diffs: [
      { id: 'b1', x: 64, y: 120, r: 34, zh: '左邊大樹上有三個紅蘋果，右邊只有兩個！', en: 'There are three red apples on the tree on the left, but only two on the right!' },
      { id: 'b2', x: 185, y: 158, r: 30, zh: '左邊校巴車窗有兩位小朋友，右邊只有一位！', en: 'There are two children in the bus windows on the left, but only one on the right!' },
      { id: 'b3', x: 306, y: 194, r: 28, zh: '左邊校巴車頭燈係黃色，右邊變咗紅色！', en: 'The bus headlight is yellow on the left, and red on the right!' },
      { id: 'b4', x: 162, y: 222, r: 28, zh: '左邊後車輪中間係灰色，右邊係鮮橙色！', en: 'The back wheel hub is gray on the left, and orange on the right!' },
      { id: 'b5', x: 356, y: 138, r: 32, zh: '左邊巴士站牌係綠色，右邊係紅色！', en: 'The bus stop sign is green on the left, and red on the right!' }
    ],
    renderSvg(isRight) {
      return `
      <svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${isRight ? '右圖' : '左圖'}">
        <rect width="400" height="280" fill="#dbeafe"/>
        <rect x="0" y="210" width="400" height="70" fill="#64748b"/>
        <line x1="15" y1="246" x2="385" y2="246" stroke="#fde047" stroke-width="5" stroke-dasharray="26 18"/>
        <rect x="0" y="195" width="400" height="18" fill="#86efac"/>
        <!-- Tree -->
        <rect x="52" y="142" width="22" height="58" rx="6" fill="#92400e"/>
        <circle cx="63" cy="118" r="42" fill="#22c55e"/>
        <circle cx="46" cy="112" r="8" fill="#ef4444"/>
        <circle cx="78" cy="108" r="8" fill="#ef4444"/>
        ${isRight ? '' : `<circle cx="63" cy="134" r="8" fill="#ef4444"/>`}
        <!-- Bus body -->
        <rect x="118" y="122" width="200" height="96" rx="18" fill="#facc15" stroke="#eab308" stroke-width="3"/>
        <rect x="118" y="182" width="200" height="12" fill="#f97316"/>
        <!-- Windows -->
        <rect x="134" y="138" width="42" height="36" rx="7" fill="#e0f2fe"/>
        <rect x="184" y="138" width="42" height="36" rx="7" fill="#e0f2fe"/>
        <rect x="234" y="138" width="42" height="36" rx="7" fill="#e0f2fe"/>
        <rect x="284" y="138" width="26" height="44" rx="6" fill="#bae6fd"/>
        <!-- Kids in windows -->
        <circle cx="155" cy="160" r="11" fill="#fed7aa"/>
        <path d="M144 157 Q155 144 166 157" fill="#1e293b"/>
        ${isRight ? '' : `<g><circle cx="205" cy="160" r="11" fill="#fed7aa"/><path d="M194 157 Q205 144 216 157" fill="#7c2d12"/></g>`}
        <!-- Diff 3: Headlight -->
        <circle cx="308" cy="198" r="9" fill="${isRight ? '#ef4444' : '#fef08a'}" stroke="#ca8a04" stroke-width="2"/>
        <!-- Wheels -->
        <circle cx="162" cy="220" r="21" fill="#1e293b"/>
        <circle cx="162" cy="220" r="9" fill="${isRight ? '#f97316' : '#cbd5e1'}"/>
        <circle cx="272" cy="220" r="21" fill="#1e293b"/>
        <circle cx="272" cy="220" r="9" fill="#cbd5e1"/>
        <!-- Diff 5: Bus stop sign -->
        <rect x="352" y="148" width="7" height="58" fill="#475569"/>
        <circle cx="355" cy="136" r="19" fill="${isRight ? '#ef4444' : '#10b981'}" stroke="#fff" stroke-width="3"/>
        <rect x="346" y="132" width="18" height="8" rx="3" fill="#ffffff"/>
      </svg>`;
    }
  },
  {
    id: 'diff-3',
    levelNum: 8,
    type: 'diff',
    titleZh: '彩虹果園野餐日',
    titleEn: 'Rainbow Orchard Picnic',
    descZh: '果園入面有好多可愛細節，試下搵出 5 個不同之處！',
    descEn: 'Find 5 playful differences in this sunny orchard picnic!',
    diffs: [
      { id: 'c1', x: 200, y: 55, r: 42, zh: '右邊天空多咗一條繽紛彩虹！', en: 'There is a colorful rainbow in the sky on the right!' },
      { id: 'c2', x: 90, y: 120, r: 30, zh: '左邊蝴蝶係橙色，右邊蝴蝶係粉紅色！', en: 'The butterfly is orange on the left, and pink on the right!' },
      { id: 'c3', x: 205, y: 200, r: 34, zh: '左邊野餐布上係西瓜，右邊係菠蘿！', en: 'There is a watermelon on the picnic mat on the left, and a pineapple on the right!' },
      { id: 'c4', x: 324, y: 208, r: 32, zh: '左邊池塘有兩隻鴨仔，右邊只有一隻鴨仔！', en: 'There are two ducks in the pond on the left, and only one on the right!' },
      { id: 'c5', x: 74, y: 224, r: 30, zh: '左邊草地係黃色小花，右邊係藍色小花！', en: 'The flower on the grass is yellow on the left, and blue on the right!' }
    ],
    renderSvg(isRight) {
      return `
      <svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${isRight ? '右圖' : '左圖'}">
        <rect width="400" height="280" fill="#e0f2fe"/>
        ${isRight ? `
        <g fill="none" stroke-width="7" opacity="0.85">
          <path d="M120 110 A80 75 0 0 1 280 110" stroke="#f87171"/>
          <path d="M128 110 A72 67 0 0 1 272 110" stroke="#facc15"/>
          <path d="M136 110 A64 59 0 0 1 264 110" stroke="#4ade80"/>
          <path d="M144 110 A56 51 0 0 1 256 110" stroke="#60a5fa"/>
        </g>` : ''}
        <ellipse cx="200" cy="245" rx="260" ry="95" fill="#86efac"/>
        <!-- Pond -->
        <ellipse cx="325" cy="215" rx="62" ry="32" fill="#38bdf8" stroke="#bae6fd" stroke-width="3"/>
        <!-- Duck 1 -->
        <g transform="translate(306,208)">
          <ellipse cx="0" cy="4" rx="13" ry="8" fill="#facc15"/>
          <circle cx="-8" cy="-4" r="7" fill="#facc15"/>
          <polygon points="-15,-4 -21,-2 -15,1" fill="#f97316"/>
          <circle cx="-10" cy="-6" r="1.5" fill="#0f172a"/>
        </g>
        <!-- Diff 4: Duck 2 -->
        ${isRight ? '' : `
        <g transform="translate(345,216)">
          <ellipse cx="0" cy="4" rx="11" ry="7" fill="#fde047"/>
          <circle cx="-7" cy="-3" r="6" fill="#fde047"/>
          <polygon points="-13,-3 -18,-1 -13,1" fill="#f97316"/>
        </g>`}
        <!-- Picnic mat -->
        <polygon points="135,235 162,182 252,182 276,235" fill="#fca5a5" stroke="#ef4444" stroke-width="3"/>
        <!-- Diff 3: Watermelon vs Pineapple -->
        ${isRight
          ? `<g transform="translate(205,202)"><ellipse cx="0" cy="4" rx="15" ry="18" fill="#facc15" stroke="#d97706" stroke-width="2"/><polygon points="-8,-14 0,-28 8,-14" fill="#16a34a"/></g>`
          : `<g transform="translate(205,204)"><path d="M-22 6 A22 22 0 0 1 22 6 Z" fill="#ef4444" stroke="#16a34a" stroke-width="5"/><circle cx="-7" cy="-3" r="2" fill="#0f172a"/><circle cx="5" cy="-5" r="2" fill="#0f172a"/><circle cx="0" cy="1" r="2" fill="#0f172a"/></g>`
        }
        <!-- Diff 2: Butterfly -->
        <g transform="translate(90,120)">
          <ellipse cx="-11" cy="-6" rx="12" ry="9" fill="${isRight ? '#f472b6' : '#fb923c'}"/>
          <ellipse cx="11" cy="-6" rx="12" ry="9" fill="${isRight ? '#f472b6' : '#fb923c'}"/>
          <ellipse cx="-9" cy="6" rx="9" ry="7" fill="${isRight ? '#fbcfe8' : '#fdba74'}"/>
          <ellipse cx="9" cy="6" rx="9" ry="7" fill="${isRight ? '#fbcfe8' : '#fdba74'}"/>
          <rect x="-2.5" y="-12" width="5" height="24" rx="2.5" fill="#1e293b"/>
        </g>
        <!-- Diff 5: Flower -->
        <g transform="translate(74,224)">
          <line x1="0" y1="0" x2="0" y2="26" stroke="#15803d" stroke-width="4"/>
          <circle cx="-10" cy="0" r="8" fill="${isRight ? '#3b82f6' : '#facc15'}"/>
          <circle cx="10" cy="0" r="8" fill="${isRight ? '#3b82f6' : '#facc15'}"/>
          <circle cx="0" cy="-10" r="8" fill="${isRight ? '#3b82f6' : '#facc15'}"/>
          <circle cx="0" cy="10" r="8" fill="${isRight ? '#3b82f6' : '#facc15'}"/>
          <circle cx="0" cy="0" r="7" fill="#f97316"/>
        </g>
      </svg>`;
    }
  }
];
