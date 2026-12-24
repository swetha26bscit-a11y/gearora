/* ============================================================
   Gearora — Bespoke Studio Product Photos (Offline-Safe SVGs)
   Unique dark-blue & orange studio-lit artwork for all 20 items
   ============================================================ */

window.GearoraPhotos = (() => {
  function uid(prefix = "g") {
    return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function studioFrame(inner, bgStart = "#13294d", bgEnd = "#081428", glow = "rgba(255,107,26,0.28)") {
    const id = uid("sf");
    return `
      <svg viewBox="0 0 320 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="bg-${id}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bgStart}" />
            <stop offset="100%" stop-color="${bgEnd}" />
          </linearGradient>
          <radialGradient id="gl-${id}" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stop-color="${glow}" />
            <stop offset="100%" stop-color="rgba(8,20,40,0)" />
          </radialGradient>
          <radialGradient id="sh-${id}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(2,7,18,0.68)" />
            <stop offset="100%" stop-color="rgba(2,7,18,0)" />
          </radialGradient>
        </defs>
        <rect width="320" height="200" fill="url(#bg-${id})" />
        <ellipse cx="160" cy="96" rx="120" ry="82" fill="url(#gl-${id})" />
        <path d="M0 162h320" stroke="rgba(148,184,255,0.12)" stroke-width="1" />
        <ellipse cx="160" cy="166" rx="84" ry="13" fill="url(#sh-${id})" />
        ${inner}
      </svg>
    `;
  }

  const ITEM_ART = {
    // 1. English Willow Cricket Bat
    "CR-BAT-EW": () =>
      studioFrame(
        `
        <g transform="translate(160 100) rotate(-32)">
          <!-- Handle -->
          <rect x="-8" y="-82" width="16" height="44" rx="5" fill="#182235" />
          <path d="M-8 -72h16M-8 -62h16M-8 -52h16" stroke="#ff6b1a" stroke-width="2.5" opacity="0.9" />
          <rect x="-9" y="-85" width="18" height="8" rx="3" fill="#ff6b1a" />
          <!-- Blade -->
          <path d="M-21 -34 C-21 -40 21 -40 21 -34 L24 60 C24 72 12 76 0 76 C-12 76 -24 72 -24 60 Z" fill="#e8c391" stroke="#b3844a" stroke-width="2" />
          <path d="M-12 -32 L-12 68 M-3 -33 L-3 70 M6 -33 L6 70 M15 -30 L15 66" stroke="#c99c63" stroke-width="1.2" opacity="0.55" />
          <!-- Spine & sticker -->
          <path d="M0 -36 L0 56" stroke="#fff3de" stroke-width="3" opacity="0.6" />
          <rect x="-15" y="-12" width="30" height="24" rx="4" fill="#0d1e3a" />
          <path d="M-11 -4 L11 -4 M-8 3 L8 3" stroke="#ff7a26" stroke-width="3" stroke-linecap="round" />
        </g>
        `,
        "#152d52",
        "#091529",
        "rgba(255,156,74,0.28)"
      ),

    // 2. Leather Cricket Match Ball
    "CR-BAL-RD": () => {
      const g = uid("cball");
      return studioFrame(
        `
        <defs>
          <radialGradient id="${g}" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stop-color="#e33b42" />
            <stop offset="55%" stop-color="#a81421" />
            <stop offset="100%" stop-color="#520810" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="100" r="56" fill="url(#${g})" stroke="#6e0a14" stroke-width="2" />
        <ellipse cx="140" cy="74" rx="18" ry="11" fill="rgba(255,255,255,0.24)" transform="rotate(-24 140 74)" />
        <!-- Stitched Seam -->
        <g transform="rotate(-22 160 100)">
          <line x1="104" y1="96" x2="216" y2="96" stroke="#fff2d6" stroke-width="2.2" stroke-dasharray="6 4" />
          <line x1="104" y1="104" x2="216" y2="104" stroke="#fff2d6" stroke-width="2.2" stroke-dasharray="6 4" />
          <line x1="104" y1="100" x2="216" y2="100" stroke="#47070c" stroke-width="1.6" opacity="0.65" />
        </g>
        `,
        "#1b2342",
        "#091124",
        "rgba(239,68,68,0.28)"
      );
    },

    // 3. Cricket Batting Pads (Pair)
    "CR-PAD-PR": () =>
      studioFrame(
        `
        <g transform="translate(132 102) rotate(-6)">
          <rect x="-24" y="-62" width="48" height="122" rx="18" fill="#edf2fc" stroke="#9db4d9" stroke-width="2" />
          <path d="M-24 -24 H24 M-24 2 H24 M-24 28 H24" stroke="#0f2547" stroke-width="2.4" opacity="0.35" />
          <rect x="-18" y="-52" width="36" height="22" rx="8" fill="#ff6b1a" />
          <rect x="-19" y="34" width="38" height="20" rx="6" fill="#132e59" />
          <line x1="-8" y1="-22" x2="-8" y2="26" stroke="#9db4d9" stroke-width="2" opacity="0.55" />
          <line x1="8" y1="-22" x2="8" y2="26" stroke="#9db4d9" stroke-width="2" opacity="0.55" />
        </g>
        <g transform="translate(188 102) rotate(6)">
          <rect x="-24" y="-62" width="48" height="122" rx="18" fill="#dbe6f7" stroke="#8ea8d2" stroke-width="2" />
          <path d="M-24 -24 H24 M-24 2 H24 M-24 28 H24" stroke="#0f2547" stroke-width="2.4" opacity="0.35" />
          <rect x="-18" y="-52" width="36" height="22" rx="8" fill="#ff6b1a" />
          <rect x="-19" y="34" width="38" height="20" rx="6" fill="#132e59" />
          <line x1="-8" y1="-22" x2="-8" y2="26" stroke="#8ea8d2" stroke-width="2" opacity="0.55" />
          <line x1="8" y1="-22" x2="8" y2="26" stroke="#8ea8d2" stroke-width="2" opacity="0.55" />
        </g>
        `,
        "#132b50",
        "#081529",
        "rgba(255,107,26,0.24)"
      ),

    // 4. Cricket Stumps & Bails Set
    "CR-STM-WD": () =>
      studioFrame(
        `
        <rect x="122" y="42" width="14" height="120" rx="5" fill="#e6be83" stroke="#9e743c" stroke-width="1.6" />
        <rect x="153" y="42" width="14" height="120" rx="5" fill="#efd09c" stroke="#9e743c" stroke-width="1.6" />
        <rect x="184" y="42" width="14" height="120" rx="5" fill="#e6be83" stroke="#9e743c" stroke-width="1.6" />
        <!-- Bands -->
        <rect x="122" y="64" width="14" height="10" fill="#ff6b1a" />
        <rect x="153" y="64" width="14" height="10" fill="#ff6b1a" />
        <rect x="184" y="64" width="14" height="10" fill="#ff6b1a" />
        <!-- Bails -->
        <rect x="125" y="34" width="36" height="8" rx="4" fill="#ff8238" stroke="#9e400c" stroke-width="1.2" />
        <rect x="159" y="34" width="36" height="8" rx="4" fill="#ff8238" stroke="#9e400c" stroke-width="1.2" />
        `,
        "#142c52",
        "#081326",
        "rgba(255,136,56,0.26)"
      ),

    // 5. Match Football (Size 5)
    "FB-PRO-05": () => {
      const g = uid("fball");
      return studioFrame(
        `
        <defs>
          <radialGradient id="${g}" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="68%" stop-color="#d2def0" />
            <stop offset="100%" stop-color="#7c93b8" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="100" r="56" fill="url(#${g})" stroke="#4f6b96" stroke-width="2" />
        <polygon points="160,78 180,93 172,117 148,117 140,93" fill="#0c1c36" />
        <path d="M160 78 V46 M180 93 L210 81 M172 117 L193 142 M148 117 L127 142 M140 93 L110 81" stroke="#0c1c36" stroke-width="3" />
        <polygon points="145,45 175,45 168,57 152,57" fill="#ff6b1a" />
        <polygon points="210,72 216,96 202,96 198,82" fill="#0c1c36" />
        <polygon points="110,72 104,96 118,96 122,82" fill="#0c1c36" />
        <polygon points="183,149 201,134 190,127 177,138" fill="#ff6b1a" />
        <polygon points="137,149 119,134 130,127 143,138" fill="#ff6b1a" />
        `,
        "#122a4e",
        "#081529",
        "rgba(59,130,246,0.32)"
      );
    },

    // 6. Training Bibs Set
    "FB-BIB-12": () =>
      studioFrame(
        `
        <!-- Navy bib behind -->
        <g transform="translate(184 102) rotate(8)">
          <path d="M-24 -52 L-10 -52 C-6 -36 6 -36 10 -52 L24 -52 L34 -16 L28 54 L-28 54 L-34 -16 Z" fill="#1b3c70" stroke="#4f82cc" stroke-width="2" />
          <text x="0" y="18" text-anchor="middle" fill="#a8c9fa" font-size="22" font-weight="800" font-family="sans-serif">08</text>
        </g>
        <!-- Orange bib front -->
        <g transform="translate(142 100) rotate(-6)">
          <path d="M-24 -52 L-10 -52 C-6 -36 6 -36 10 -52 L24 -52 L34 -16 L28 54 L-28 54 L-34 -16 Z" fill="#ff6b1a" stroke="#ffb07d" stroke-width="2" />
          <text x="0" y="18" text-anchor="middle" fill="#081428" font-size="24" font-weight="800" font-family="sans-serif">10</text>
        </g>
        `,
        "#11284b",
        "#071324",
        "rgba(255,107,26,0.28)"
      ),

    // 7. Pro Goalkeeper Gloves
    "FB-GKG-09": () =>
      studioFrame(
        `
        <g transform="translate(128 104) rotate(-10)">
          <path d="M-22 50 L-22 6 L-34 -14 C-38 -20 -30 -28 -24 -22 L-16 -10 L-16 -44 C-16 -52 -6 -52 -6 -44 L-6 -14 L-3 -50 C-3 -58 8 -58 8 -50 L8 -14 L12 -46 C12 -54 22 -54 22 -46 L22 -10 L26 -36 C26 -44 35 -42 35 -34 L28 14 L22 50 Z" fill="#ff6b1a" stroke="#ffd2b0" stroke-width="1.8" stroke-linejoin="round" />
          <rect x="-22" y="34" width="44" height="18" rx="4" fill="#0e203d" stroke="#5b88cf" stroke-width="1.6" />
          <rect x="-12" y="39" width="24" height="8" rx="3" fill="#ff9452" />
        </g>
        <g transform="translate(194 104) rotate(10) scale(-1 1)">
          <path d="M-22 50 L-22 6 L-34 -14 C-38 -20 -30 -28 -24 -22 L-16 -10 L-16 -44 C-16 -52 -6 -52 -6 -44 L-6 -14 L-3 -50 C-3 -58 8 -58 8 -50 L8 -14 L12 -46 C12 -54 22 -54 22 -46 L22 -10 L26 -36 C26 -44 35 -42 35 -34 L28 14 L22 50 Z" fill="#f0f5ff" stroke="#8ea9d4" stroke-width="1.8" stroke-linejoin="round" />
          <rect x="-22" y="34" width="44" height="18" rx="4" fill="#0e203d" stroke="#ff6b1a" stroke-width="1.6" />
        </g>
        `,
        "#13294d",
        "#071326",
        "rgba(255,107,26,0.24)"
      ),

    // 8. Carbon Badminton Racket
    "BD-RKT-CB": () =>
      studioFrame(
        `
        <g transform="translate(160 100) rotate(36)">
          <!-- Oval head -->
          <ellipse cx="0" cy="-42" rx="30" ry="40" fill="rgba(18,38,71,0.5)" stroke="#ff6b1a" stroke-width="5" />
          <g stroke="rgba(220,234,255,0.48)" stroke-width="1.1">
            <line x1="-18" y1="-70" x2="-18" y2="-14" /><line x1="-9" y1="-79" x2="-9" y2="-5" />
            <line x1="0" y1="-82" x2="0" y2="-2" /><line x1="9" y1="-79" x2="9" y2="-5" /><line x1="18" y1="-70" x2="18" y2="-14" />
            <line x1="-26" y1="-60" x2="26" y2="-60" /><line x1="-29" y1="-48" x2="29" y2="-48" />
            <line x1="-29" y1="-36" x2="29" y2="-36" /><line x1="-26" y1="-24" x2="26" y2="-24" />
          </g>
          <!-- Shaft -->
          <rect x="-2.5" y="-2" width="5" height="52" fill="#e2ebfc" />
          <path d="M-4 -4 L4 -4 L3 4 L-3 4 Z" fill="#ff6b1a" />
          <!-- Grip -->
          <rect x="-6.5" y="48" width="13" height="36" rx="4" fill="#17243b" stroke="#6d8ab8" stroke-width="1.2" />
          <path d="M-6.5 56 L6.5 60 M-6.5 65 L6.5 69 M-6.5 74 L6.5 78" stroke="#ff7a26" stroke-width="2" />
        </g>
        `,
        "#122a4f",
        "#071326",
        "rgba(255,107,26,0.28)"
      ),

    // 9. Feather Shuttlecocks (Tube/12)
    "BD-SHT-12": () =>
      studioFrame(
        `
        <!-- Tube -->
        <g transform="translate(132 104) rotate(-8)">
          <rect x="-20" y="-58" width="40" height="114" rx="8" fill="#132d57" stroke="#5c8bd6" stroke-width="2" />
          <rect x="-20" y="-58" width="40" height="18" rx="6" fill="#ff6b1a" />
          <rect x="-20" y="40" width="40" height="16" rx="6" fill="#ff6b1a" />
          <rect x="-13" y="-20" width="26" height="44" rx="4" fill="rgba(255,255,255,0.12)" />
          <path d="M-8 -8 H8 M-8 2 H8 M-6 12 H6" stroke="#fff" stroke-width="2" stroke-linecap="round" />
        </g>
        <!-- Shuttlecock -->
        <g transform="translate(200 106) rotate(22)">
          <path d="M-28 -36 L-9 20 L9 20 L28 -36 Z" fill="rgba(240,247,255,0.92)" stroke="#95b0d9" stroke-width="1.6" />
          <line x1="-18" y1="-36" x2="-5" y2="20" stroke="#7d9ac7" stroke-width="1.4" />
          <line x1="0" y1="-36" x2="0" y2="20" stroke="#7d9ac7" stroke-width="1.4" />
          <line x1="18" y1="-36" x2="5" y2="20" stroke="#7d9ac7" stroke-width="1.4" />
          <path d="M-20 -12 H20 M-14 4 H14" stroke="#ff6b1a" stroke-width="2.2" />
          <path d="M-11 20 H11 C11 32 7 38 0 38 C-7 38 -11 32 -11 20 Z" fill="#f5ede1" stroke="#c49f6c" stroke-width="1.4" />
        </g>
        `,
        "#132c52",
        "#081529",
        "rgba(96,165,250,0.28)"
      ),

    // 10. Badminton Net (Tournament)
    "BD-NET-TR": () =>
      studioFrame(
        `
        <rect x="64" y="48" width="8" height="114" rx="3" fill="#ff6b1a" />
        <rect x="248" y="48" width="8" height="114" rx="3" fill="#ff6b1a" />
        <rect x="72" y="54" width="176" height="58" fill="rgba(16,35,66,0.45)" stroke="#edf3ff" stroke-width="2" />
        <rect x="72" y="52" width="176" height="8" fill="#f5f8ff" />
        <g stroke="rgba(220,235,255,0.52)" stroke-width="1.2">
          <path d="M94 60v52M116 60v52M138 60v52M160 60v52M182 60v52M204 60v52M226 60v52" />
          <path d="M72 72h176M72 86h176M72 100h176" />
        </g>
        `,
        "#122a4e",
        "#081326",
        "rgba(255,107,26,0.22)"
      ),

    // 11. Indoor Composite Basketball
    "BB-IND-07": () => {
      const g = uid("bball");
      return studioFrame(
        `
        <defs>
          <radialGradient id="${g}" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stop-color="#ff9a42" />
            <stop offset="56%" stop-color="#ea5c10" />
            <stop offset="100%" stop-color="#872a04" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="100" r="56" fill="url(#${g})" stroke="#611e02" stroke-width="2" />
        <g stroke="#1b1414" stroke-width="3" fill="none" opacity="0.82">
          <line x1="104" y1="100" x2="216" y2="100" />
          <line x1="160" y1="44" x2="160" y2="156" />
          <path d="M120 61 C142 84 142 116 120 139" />
          <path d="M200 61 C178 84 178 116 200 139" />
        </g>
        <ellipse cx="139" cy="73" rx="18" ry="10" fill="rgba(255,235,214,0.22)" transform="rotate(-24 139 73)" />
        `,
        "#142849",
        "#081325",
        "rgba(255,107,26,0.36)"
      );
    },

    // 12. Breakaway Basketball Rim
    "BB-RIM-01": () =>
      studioFrame(
        `
        <!-- Backboard mount -->
        <rect x="116" y="42" width="88" height="44" rx="8" fill="#17325e" stroke="#6c98db" stroke-width="2" />
        <rect x="142" y="54" width="36" height="24" rx="3" fill="none" stroke="#ff6b1a" stroke-width="3" />
        <!-- Net -->
        <path d="M116 86 L132 146 L188 146 L204 86 Z" fill="rgba(255,255,255,0.08)" stroke="#eaf2ff" stroke-width="2" />
        <path d="M124 86 L154 146 M146 86 L176 146 M168 86 L188 146 M196 86 L166 146 M174 86 L144 146 M152 86 L132 146" stroke="#d9e7ff" stroke-width="1.6" opacity="0.7" />
        <!-- Rim ring -->
        <ellipse cx="160" cy="84" rx="46" ry="11" fill="none" stroke="#ff6b1a" stroke-width="7" />
        `,
        "#122749",
        "#071224",
        "rgba(255,107,26,0.3)"
      ),

    // 13. Basketball Air Pump Kit
    "BB-PMP-02": () =>
      studioFrame(
        `
        <g transform="translate(160 100) rotate(-32)">
          <!-- Cylinder -->
          <rect x="-12" y="-56" width="24" height="92" rx="7" fill="#1e3d70" stroke="#7aa3e3" stroke-width="2" />
          <rect x="-12" y="-22" width="24" height="28" fill="#ff6b1a" />
          <!-- Plunger -->
          <rect x="-3" y="36" width="6" height="26" fill="#dbe8ff" />
          <rect x="-24" y="58" width="48" height="12" rx="6" fill="#0f203d" stroke="#ff6b1a" stroke-width="2" />
          <!-- Nozzle + needle -->
          <rect x="-5" y="-68" width="10" height="12" rx="2" fill="#d2e1fa" />
          <line x1="0" y1="-68" x2="0" y2="-86" stroke="#f0f6ff" stroke-width="2.6" stroke-linecap="round" />
        </g>
        <!-- Gauge circle -->
        <circle cx="218" cy="126" r="18" fill="#0c1c36" stroke="#ff6b1a" stroke-width="2.5" />
        <line x1="218" y1="126" x2="226" y2="117" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="218" cy="126" r="3" fill="#fff" />
        `,
        "#132a4f",
        "#071326",
        "rgba(59,130,246,0.28)"
      ),

    // 14. Hex Rubber Dumbbell (10 kg)
    "GY-DMB-10": () =>
      studioFrame(
        `
        <g transform="translate(160 102) rotate(-14)">
          <!-- Handle -->
          <rect x="-46" y="-10" width="92" height="20" rx="6" fill="#b7c8e6" stroke="#5b7296" stroke-width="1.5" />
          <path d="M-28 -10v20M-20 -10v20M-12 -10v20M-4 -10v20M4 -10v20M12 -10v20M20 -10v20M28 -10v20" stroke="#6d83a8" stroke-width="1.4" opacity="0.6" />
          <!-- Left Hex Plate -->
          <polygon points="-86,-22 -64,-42 -42,-42 -36,-22 -36,22 -42,42 -64,42 -86,22" fill="#182233" stroke="#ff6b1a" stroke-width="2.6" />
          <text x="-60" y="7" text-anchor="middle" fill="#ff8f4d" font-size="18" font-weight="800" font-family="sans-serif">10</text>
          <!-- Right Hex Plate -->
          <polygon points="36,-22 42,-42 64,-42 86,-22 86,22 64,42 42,42 36,22" fill="#182233" stroke="#ff6b1a" stroke-width="2.6" />
          <text x="60" y="7" text-anchor="middle" fill="#ff8f4d" font-size="18" font-weight="800" font-family="sans-serif">KG</text>
        </g>
        `,
        "#122646",
        "#071223",
        "rgba(255,107,26,0.28)"
      ),

    // 15. Heavy Resistance Bands Kit
    "GY-RSB-05": () =>
      studioFrame(
        `
        <ellipse cx="122" cy="100" rx="28" ry="50" fill="none" stroke="#3b82f6" stroke-width="12" transform="rotate(-12 122 100)" />
        <ellipse cx="160" cy="102" rx="28" ry="52" fill="none" stroke="#ff6b1a" stroke-width="12" />
        <ellipse cx="198" cy="100" rx="28" ry="50" fill="none" stroke="#22c55e" stroke-width="12" transform="rotate(12 198 100)" />
        <ellipse cx="160" cy="102" rx="28" ry="52" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="3" />
        `,
        "#13294d",
        "#071224",
        "rgba(255,107,26,0.26)"
      ),

    // 16. Kettlebell Cast Iron (16 kg)
    "GY-KTB-16": () =>
      studioFrame(
        `
        <!-- Handle arch -->
        <path d="M124 88 C124 38 196 38 196 88" fill="none" stroke="#2c3e5c" stroke-width="18" stroke-linecap="round" />
        <path d="M124 88 C124 38 196 38 196 88" fill="none" stroke="#6483b3" stroke-width="4" stroke-linecap="round" opacity="0.5" />
        <!-- Cast iron body -->
        <circle cx="160" cy="116" r="46" fill="#18263d" stroke="#ff6b1a" stroke-width="2.6" />
        <rect x="128" y="148" width="64" height="14" rx="5" fill="#111d30" />
        <ellipse cx="144" cy="94" rx="14" ry="8" fill="rgba(255,255,255,0.12)" transform="rotate(-20 144 94)" />
        <text x="160" y="120" text-anchor="middle" fill="#ff893d" font-size="24" font-weight="800" font-family="sans-serif">16KG</text>
        `,
        "#112545",
        "#071122",
        "rgba(255,107,26,0.28)"
      ),

    // 17. Graphite Tennis Racket
    "TN-RKT-290": () =>
      studioFrame(
        `
        <g transform="translate(160 100) rotate(-32)">
          <ellipse cx="0" cy="-36" rx="34" ry="44" fill="rgba(16,38,72,0.5)" stroke="#ff6b1a" stroke-width="6" />
          <g stroke="rgba(230,242,255,0.5)" stroke-width="1.2">
            <line x1="-22" y1="-66" x2="-22" y2="-6" /><line x1="-11" y1="-76" x2="-11" y2="4" />
            <line x1="0" y1="-78" x2="0" y2="6" /><line x1="11" y1="-76" x2="11" y2="4" /><line x1="22" y1="-66" x2="22" y2="-6" />
            <line x1="-30" y1="-54" x2="30" y2="-54" /><line x1="-34" y1="-36" x2="34" y2="-36" /><line x1="-30" y1="-18" x2="30" y2="-18" />
          </g>
          <!-- Throat V -->
          <path d="M-16 2 L-5 36 H5 L16 2" fill="none" stroke="#dbe7ff" stroke-width="6" stroke-linejoin="round" />
          <!-- Handle -->
          <rect x="-7" y="34" width="14" height="44" rx="4" fill="#17243b" stroke="#6f8fc2" stroke-width="1.4" />
          <path d="M-7 44 L7 48 M-7 54 L7 58 M-7 64 L7 68" stroke="#ff7a26" stroke-width="2" />
        </g>
        `,
        "#132b50",
        "#081326",
        "rgba(255,107,26,0.28)"
      ),

    // 18. Pressurized Tennis Balls (Can)
    "TN-BAL-03": () => {
      const g = uid("tball");
      return studioFrame(
        `
        <defs>
          <radialGradient id="${g}" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#f2ff6e" />
            <stop offset="65%" stop-color="#b9db1f" />
            <stop offset="100%" stop-color="#698508" />
          </radialGradient>
        </defs>
        <!-- Can -->
        <rect x="116" y="42" width="44" height="118" rx="10" fill="rgba(210,232,255,0.18)" stroke="#92b2e0" stroke-width="2" />
        <rect x="114" y="38" width="48" height="14" rx="5" fill="#ff6b1a" />
        <circle cx="138" cy="74" r="18" fill="url(#${g})" />
        <circle cx="138" cy="110" r="18" fill="url(#${g})" />
        <circle cx="138" cy="144" r="16" fill="url(#${g})" />
        <!-- Loose ball -->
        <circle cx="198" cy="128" r="28" fill="url(#${g})" stroke="#5b7307" stroke-width="1.6" />
        <path d="M174 114 C190 120 190 144 178 150 M222 114 C206 120 206 144 218 150" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.9" />
        `,
        "#12294d",
        "#081428",
        "rgba(190,226,38,0.24)"
      );
    },

    // 19. Agility Cones (Set of 50)
    "AT-CON-50": () =>
      studioFrame(
        `
        <g transform="translate(120 126)">
          <ellipse cx="0" cy="12" rx="34" ry="12" fill="#e05209" />
          <path d="M-28 10 L-10 -22 H10 L28 10 Z" fill="#ff6b1a" />
          <ellipse cx="0" cy="-22" rx="10" ry="4" fill="#0d1e3a" />
        </g>
        <g transform="translate(200 126)">
          <ellipse cx="0" cy="12" rx="34" ry="12" fill="#2563eb" />
          <path d="M-28 10 L-10 -22 H10 L28 10 Z" fill="#3b82f6" />
          <ellipse cx="0" cy="-22" rx="10" ry="4" fill="#0d1e3a" />
        </g>
        <g transform="translate(160 112)">
          <ellipse cx="0" cy="16" rx="38" ry="13" fill="#e05209" />
          <path d="M-32 14 L-12 -30 H12 L32 14 Z" fill="#ff8238" />
          <path d="M-20 -12 H20" stroke="#fff3e6" stroke-width="5" opacity="0.7" />
          <ellipse cx="0" cy="-30" rx="12" ry="5" fill="#0d1e3a" />
        </g>
        `,
        "#122a4e",
        "#071326",
        "rgba(255,107,26,0.3)"
      ),

    // 20. Multi-Sport Safety Helmet
    "PG-HLM-MS": () =>
      studioFrame(
        `
        <path d="M96 122 C96 66 130 46 164 46 C204 46 226 74 226 112 L226 124 C226 130 218 134 210 134 H104 C98 134 96 130 96 122 Z" fill="#1b3a6d" stroke="#7aa3e3" stroke-width="2.2" />
        <!-- Racing stripe -->
        <path d="M138 49 C156 46 174 46 186 52 L176 110 H148 Z" fill="#ff6b1a" />
        <!-- Vents -->
        <rect x="116" y="76" width="22" height="8" rx="4" fill="#081428" transform="rotate(-14 116 76)" />
        <rect x="184" y="74" width="22" height="8" rx="4" fill="#081428" transform="rotate(14 184 74)" />
        <!-- Visor / Grill -->
        <path d="M214 96 L236 106 L230 128 H206" fill="none" stroke="#ff9552" stroke-width="4" stroke-linejoin="round" />
        <!-- Strap -->
        <path d="M126 134 L152 158 L174 134" fill="none" stroke="#dbe8ff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" />
        `,
        "#13294d",
        "#071326",
        "rgba(59,130,246,0.28)"
      ),
  };

  const CATEGORY_FALLBACK = {
    Cricket: "CR-BAT-EW",
    Football: "FB-PRO-05",
    Badminton: "BD-RKT-CB",
    Basketball: "BB-IND-07",
    Fitness: "GY-DMB-10",
    Tennis: "TN-RKT-290",
    Athletics: "AT-CON-50",
    Protective: "PG-HLM-MS",
  };

  function getPhotoHtml(item) {
    const skuKey = String(item?.sku || "").toUpperCase();
    const fn = ITEM_ART[skuKey] || ITEM_ART[CATEGORY_FALLBACK[item?.category]] || ITEM_ART["FB-PRO-05"];
    return fn();
  }

  return { getPhotoHtml };
})();
