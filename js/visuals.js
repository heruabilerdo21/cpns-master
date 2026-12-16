window.CPNS = window.CPNS || {};

(function () {
  // Bold-Ink Cel-Shaded Cartoon Face Badge for 7-day capsules & monthly activity calendar
  function faceBadge(mood, size = 30) {
    const palettes = {
      pink: { bg: '#f472b6', dark: '#db2777', type: 'happy' },
      blue: { bg: '#38bdf8', dark: '#0284c7', type: 'calm' },
      green: { bg: '#4ade80', dark: '#16a34a', type: 'proud' },
      orange: { bg: '#fb923c', dark: '#ea580c', type: 'focus' },
      purple: { bg: '#c084fc', dark: '#9333ea', type: 'happy' },
      empty: { bg: '#2c2c35', dark: '#1f1f27', type: 'empty' }
    };
    const p = palettes[mood] || palettes.empty;

    if (p.type === 'empty') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="15" fill="#e5e7eb" stroke="#141418" stroke-width="2.2"/>
        <line x1="12.5" y1="18.5" x2="23.5" y2="18.5" stroke="#71717a" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
    }

    let mouth = `<path d="M12.5 23.5 Q18 28.5 23.5 23.5" fill="none" stroke="#141418" stroke-width="2.4" stroke-linecap="round"/>`;
    if (p.type === 'calm') {
      mouth = `<path d="M14 24.5 Q18 26.8 22 24.5" fill="none" stroke="#141418" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (p.type === 'proud') {
      mouth = `<path d="M12 22.8 Q18 29.8 24 22.8 Z" fill="#dc2626" stroke="#141418" stroke-width="2" stroke-linejoin="round"/>`;
    } else if (p.type === 'focus') {
      mouth = `<ellipse cx="18" cy="25" rx="2.4" ry="3" fill="#dc2626" stroke="#141418" stroke-width="1.8"/>`;
    }

    return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="15.2" fill="${p.bg}" stroke="#141418" stroke-width="2.3"/>
      <path d="M25 6 A15.2 15.2 0 0 1 25 30 A13 13 0 0 0 25 6 Z" fill="${p.dark}" opacity="0.45"/>
      <ellipse cx="13" cy="15.5" rx="4.4" ry="5.5" fill="#ffffff" stroke="#141418" stroke-width="2"/>
      <circle cx="13.8" cy="15.8" r="1.9" fill="#141418"/>
      <ellipse cx="23" cy="15.5" rx="4.4" ry="5.5" fill="#ffffff" stroke="#141418" stroke-width="2"/>
      <circle cx="23.8" cy="15.8" r="1.9" fill="#141418"/>
      ${mouth}
    </svg>`;
  }

  // Bold-Ink Cel-Shaded Cartoon Purple Mascot for Tryout Bento Card
  function purpleMascotSVG() {
    return `<svg viewBox="0 0 180 132" class="bento-mascot" aria-hidden="true">
      <g class="mascot-body-breathe">
        <!-- Chunky spiky cartoon ears/tufts -->
        <polygon points="36,52 18,16 62,32" fill="#9333ea" stroke="#141418" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="144,52 162,16 118,32" fill="#9333ea" stroke="#141418" stroke-width="4" stroke-linejoin="round"/>
        <!-- Main bold-ink cel-shaded toon dome -->
        <path d="M22,132 L22,68 C22,32 52,18 90,18 C128,18 158,32 158,68 L158,132 Z" fill="#c084fc" stroke="#141418" stroke-width="4.2" stroke-linejoin="round"/>
        <!-- Cel-shade right shadow -->
        <path d="M126,24 C146,34 156,48 156,68 L156,130 L132,130 C138,94 138,54 126,24 Z" fill="#9333ea" opacity="0.55"/>
        <!-- Spiky dark ink hair tuft on top (homage to reference style!) -->
        <path d="M62,28 L76,8 L92,22 L110,6 L118,26 L132,18 L122,36 Q92,30 62,28 Z" fill="#141418"/>
        <!-- Cute blush -->
        <ellipse cx="44" cy="88" rx="9" ry="4.5" fill="#f472b6" opacity="0.65"/>
        <ellipse cx="136" cy="88" rx="9" ry="4.5" fill="#f472b6" opacity="0.65"/>
        <!-- Huge iconic reference white oval cartoon eyes -->
        <g class="mascot-eyes">
          <ellipse cx="70" cy="70" rx="17" ry="21" fill="#ffffff" stroke="#141418" stroke-width="3.6"/>
          <g class="mascot-pupils">
            <ellipse cx="73" cy="71" rx="6.2" ry="8" fill="#141418"/>
            <circle cx="75.5" cy="67" r="2.3" fill="#ffffff"/>
          </g>
          <ellipse cx="110" cy="70" rx="17" ry="21" fill="#ffffff" stroke="#141418" stroke-width="3.6"/>
          <g class="mascot-pupils">
            <ellipse cx="113" cy="71" rx="6.2" ry="8" fill="#141418"/>
            <circle cx="115.5" cy="67" r="2.3" fill="#ffffff"/>
          </g>
        </g>
        <!-- Crisp cartoon happy mouth -->
        <path d="M77,98 Q90,113 103,98 Z" fill="#dc2626" stroke="#141418" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M84,104 Q90,109 96,104" fill="#fb7185"/>
      </g>
    </svg>`;
  }

  // Bold-Ink Cel-Shaded Cartoon Pink Cloud Mascot for Insight summary banner
  function pinkCloudMascotSVG() {
    return `<svg viewBox="0 0 156 118" class="cloud-mascot" aria-hidden="true">
      <g class="mascot-body-breathe">
        <path d="M18,116 C6,100 10,72 28,66 C26,38 54,20 80,26 C96,10 130,16 138,44 C152,52 154,84 140,116 Z" fill="#f9a8d4" stroke="#141418" stroke-width="4" stroke-linejoin="round"/>
        <path d="M118,22 C132,30 144,50 138,114 L120,114 C128,80 128,46 118,22 Z" fill="#ec4899" opacity="0.45"/>
        <ellipse cx="48" cy="86" rx="8.5" ry="4.2" fill="#f43f5e" opacity="0.52"/>
        <ellipse cx="118" cy="86" rx="8.5" ry="4.2" fill="#f43f5e" opacity="0.52"/>
        <g class="mascot-eyes">
          <ellipse cx="68" cy="68" rx="14" ry="17.5" fill="#ffffff" stroke="#141418" stroke-width="3.4"/>
          <g class="mascot-pupils">
            <ellipse cx="70.5" cy="69" rx="5.2" ry="6.8" fill="#141418"/>
            <circle cx="72.5" cy="65.8" r="2" fill="#ffffff"/>
          </g>
          <ellipse cx="100" cy="68" rx="14" ry="17.5" fill="#ffffff" stroke="#141418" stroke-width="3.4"/>
          <g class="mascot-pupils">
            <ellipse cx="102.5" cy="69" rx="5.2" ry="6.8" fill="#141418"/>
            <circle cx="104.5" cy="65.8" r="2" fill="#ffffff"/>
          </g>
        </g>
        <path d="M76,92 Q84,101 92,92" fill="none" stroke="#141418" stroke-width="3.2" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  // Bold-Ink Cel-Shaded Orange Radial Dial + Toon Mascot Arch for Tryout Screen
  function orangeDialMascotSVG(progressPct, badgeLabel) {
    const pct = Math.max(0, Math.min(100, progressPct || 0));
    const ticks = [];
    const totalTicks = 44;
    for (let i = 0; i <= totalTicks; i++) {
      const deg = -180 + (i / totalTicks) * 180;
      const rad = (deg * Math.PI) / 180;
      const r1 = 128;
      const r2 = i % 4 === 0 ? 140 : 135;
      const x1 = 160 + r1 * Math.cos(rad);
      const y1 = 165 + r1 * Math.sin(rad);
      const x2 = 160 + r2 * Math.cos(rad);
      const y2 = 165 + r2 * Math.sin(rad);
      const active = (i / totalTicks) * 100 <= pct;
      ticks.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${active ? '#fb923c' : 'rgba(255,255,255,0.28)'}" stroke-width="${i % 4 === 0 ? 2.2 : 1.3}" stroke-linecap="round"/>`);
    }

    const knobDeg = -180 + (pct / 100) * 180;
    const knobRad = (knobDeg * Math.PI) / 180;
    const kx = 160 + 148 * Math.cos(knobRad);
    const ky = 165 + 148 * Math.sin(knobRad);
    const arcRadius = 148;
    const arcLen = Math.PI * arcRadius;
    const dashOffset = arcLen * (1 - pct / 100);

    return `<svg viewBox="0 0 320 208" class="dial-mascot-svg" aria-hidden="true">
      <path d="M 12 165 A 148 148 0 0 1 308 165" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="14" stroke-linecap="round"/>
      <path d="M 12 165 A 148 148 0 0 1 308 165" fill="none" stroke="#fb923c" stroke-width="14" stroke-linecap="round" stroke-dasharray="${arcLen.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}"/>
      <circle class="dial-knob-pulse" cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="10" fill="rgba(255,255,255,0.28)"/>
      <circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="6" fill="#ffffff" stroke="#141418" stroke-width="2"/>
      ${ticks.join('')}
      <!-- Bold-Ink Cel-Shaded Toon Mascot Dome -->
      <g class="mascot-body-breathe">
        <path d="M44,206 L44,148 C44,82 94,48 160,48 C226,48 276,82 276,148 L276,206 Z" fill="#fb923c" stroke="#141418" stroke-width="4.6" stroke-linejoin="round"/>
        <!-- 2-tone cel shadow -->
        <path d="M210,58 C252,72 274,104 274,148 L274,204 L236,204 C244,152 240,94 210,58 Z" fill="#ea580c" opacity="0.65"/>
        <!-- Iconic spiky dark cartoon hair tuft -->
        <path d="M112,58 L132,32 L156,48 L182,30 L196,52 L214,42 L202,64 Q160,55 112,58 Z" fill="#141418"/>
        <ellipse cx="94" cy="154" rx="14" ry="7" fill="#dc2626" opacity="0.35"/>
        <ellipse cx="226" cy="154" rx="14" ry="7" fill="#dc2626" opacity="0.35"/>
        <!-- Huge Bold-Ink Oval Cartoon Eyes -->
        <g class="mascot-eyes">
          <ellipse cx="132" cy="126" rx="22" ry="26.5" fill="#ffffff" stroke="#141418" stroke-width="4"/>
          <g class="mascot-pupils">
            <ellipse cx="136" cy="128" rx="8" ry="10.5" fill="#141418"/>
            <circle cx="139" cy="123" r="3" fill="#ffffff"/>
          </g>
          <ellipse cx="188" cy="126" rx="22" ry="26.5" fill="#ffffff" stroke="#141418" stroke-width="4"/>
          <g class="mascot-pupils">
            <ellipse cx="192" cy="128" rx="8" ry="10.5" fill="#141418"/>
            <circle cx="195" cy="123" r="3" fill="#ffffff"/>
          </g>
        </g>
        <!-- Crisp confident toon smile -->
        <path d="M140,164 Q160,182 180,164 Z" fill="#dc2626" stroke="#141418" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M149,172 Q160,178 171,172" fill="#fb7185"/>
      </g>
      ${badgeLabel ? `<g transform="translate(160, 24)">
        <rect x="-48" y="-12" width="96" height="24" rx="12" fill="#fde047" stroke="#141418" stroke-width="2.6"/>
        <text x="0" y="4" text-anchor="middle" fill="#141418" font-size="11" font-weight="900">${badgeLabel}</text>
      </g>` : ''}
    </svg>`;
  }

  // Mini pill bar chart inside the Royal Blue Bento Card
  function miniPillBarsSVG(values) {
    const vals = (values && values.length === 7) ? values : [20, 45, 70, 55, 85, 65, 95];
    const maxV = Math.max(10, ...vals);
    const bars = vals.map((v, i) => {
      const h = Math.max(12, Math.round((v / maxV) * 44));
      const y = 52 - h;
      const fill = i === vals.length - 1 ? '#ffffff' : 'rgba(15,23,42,0.72)';
      return `<rect class="anim-bar" style="animation-delay:${i * 55}ms" x="${8 + i * 22}" y="${y}" width="13" height="${h}" rx="6.5" fill="${fill}"/>`;
    }).join('');
    return `<svg viewBox="0 0 166 58" class="mini-bars-svg" aria-hidden="true">${bars}</svg>`;
  }

  // Mini meter indicator bars inside the Pink Bento Card
  function miniMeterSVG(pctTwk, pctTiu, pctTkp) {
    const items = [
      { v: pctTwk, lbl: 'TWK' },
      { v: pctTiu, lbl: 'TIU' },
      { v: pctTkp, lbl: 'TKP' },
      { v: Math.round((pctTwk + pctTiu + pctTkp) / 3), lbl: 'ALL' }
    ];
    const cols = items.map((it, idx) => {
      const x = 14 + idx * 38;
      const activeH = Math.max(10, Math.round((Math.min(100, it.v) / 100) * 38));
      const y = 44 - activeH;
      return `<g>
        <rect x="${x}" y="6" width="16" height="38" rx="6" fill="rgba(255,255,255,0.45)"/>
        <rect class="anim-bar" style="animation-delay:${idx * 70}ms" x="${x}" y="${y}" width="16" height="${activeH}" rx="6" fill="#18181b"/>
        <text x="${x + 8}" y="56" text-anchor="middle" fill="#831843" font-size="8.5" font-weight="700">${it.lbl}</text>
      </g>`;
    }).join('');
    return `<svg viewBox="0 0 166 60" class="mini-bars-svg" aria-hidden="true">${cols}</svg>`;
  }

  // Interactive SVG Trend Line Chart for Analytics
  function trendChartSVG(tryouts) {
    if (!tryouts || tryouts.length === 0) {
      return `<div class="empty-chart">Belum ada data Tryout. Selesaikan Tryout pertamamu untuk melihat grafik tren skor!</div>`;
    }
    const data = tryouts.slice(-8);
    const W = 520, H = 200, padL = 42, padR = 20, padT = 20, padB = 34;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;

    const maxScore = 550;
    const passLine = 311; // 65+80+166
    const yOf = (val) => padT + innerH - (Math.min(maxScore, val) / maxScore) * innerH;
    const xOf = (idx) => data.length === 1 ? padL + innerW / 2 : padL + (idx / (data.length - 1)) * innerW;

    // Normalize tryouts (if mini/medium, scale to 550 equivalent so trend is comparable)
    const points = data.map((t, i) => {
      const ratio = t.maxTotal ? (t.totalScore / t.maxTotal) : 0;
      const scaled = Math.round(ratio * 550);
      return { x: xOf(i), y: yOf(scaled), raw: t.totalScore, max: t.maxTotal, scaled, passed: t.passedAll, label: `TO #${tryouts.length - data.length + i + 1}` };
    });

    const poly = points.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const area = `${points[0].x.toFixed(1)},${padT + innerH} ${poly} ${points[points.length - 1].x.toFixed(1)},${padT + innerH}`;
    const passY = yOf(passLine);

    const gridLines = [0, 150, 311, 450, 550].map(val => {
      const y = yOf(val);
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${val === 311 ? 'rgba(34,197,94,0.45)' : 'rgba(255,255,255,0.08)'}" stroke-dasharray="${val === 311 ? '5 4' : ''}" stroke-width="1"/>
        <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="${val === 311 ? '#4ade80' : '#71717a'}" font-size="10">${val}</text>`;
    }).join('');

    const dots = points.map(p => `
      <g>
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6" fill="${p.passed ? '#22c55e' : '#fb923c'}" stroke="#161618" stroke-width="2.5"/>
        <text x="${p.x.toFixed(1)}" y="${(p.y - 11).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">${p.raw}</text>
        <text x="${p.x.toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="#a1a1aa" font-size="10">${p.label}</text>
      </g>`).join('');

    return `<svg viewBox="0 0 ${W} ${H}" class="trend-svg" role="img" aria-label="Grafik Tren Skor Tryout">
      <defs>
        <linearGradient id="trendArea" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#b692f6" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#b692f6" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      ${gridLines}
      <text x="${W - padR}" y="${(passY - 5).toFixed(1)}" text-anchor="end" fill="#4ade80" font-size="9.5" font-weight="600">Ambang Batas SKD (311)</text>
      ${points.length > 1 ? `<polygon points="${area}" fill="url(#trendArea)"/>
      <polyline points="${poly}" fill="none" stroke="#b692f6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
      ${dots}
    </svg>`;
  }

  // Bold-Ink Cel-Shaded Expressive Companion Mascot while solving questions
  function companionMascotSVG(mood, category) {
    const catColors = {
      TWK: ['#c084fc', '#9333ea'],
      TIU: ['#60a5fa', '#2563eb'],
      TKP: ['#f472b6', '#db2777']
    };
    let [c1, c2] = catColors[category] || ['#fb923c', '#ea580c'];
    if (mood === 'happy') [c1, c2] = ['#4ade80', '#16a34a'];
    else if (mood === 'encourage') [c1, c2] = ['#fb923c', '#ea580c'];
    else if (mood === 'flag') [c1, c2] = ['#facc15', '#d97706'];

    let faceSvg = '';
    if (mood === 'happy') {
      faceSvg = `
        <g class="mascot-eyes">
          <ellipse cx="29" cy="35" rx="8.2" ry="10.2" fill="#ffffff" stroke="#141418" stroke-width="2.4"/>
          <circle cx="30" cy="35.5" r="3.4" fill="#141418"/>
          <ellipse cx="51" cy="35" rx="8.2" ry="10.2" fill="#ffffff" stroke="#141418" stroke-width="2.4"/>
          <circle cx="52" cy="35.5" r="3.4" fill="#141418"/>
        </g>
        <path d="M32 48 Q40 57 48 48 Z" fill="#dc2626" stroke="#141418" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="11" cy="14" r="3.2" fill="#fde047" stroke="#141418" stroke-width="1.4" class="sparkle-pop"/>
        <circle cx="69" cy="16" r="2.8" fill="#fde047" stroke="#141418" stroke-width="1.4" class="sparkle-pop"/>
      `;
    } else if (mood === 'encourage') {
      faceSvg = `
        <g class="mascot-eyes">
          <ellipse cx="29" cy="36" rx="8" ry="9.8" fill="#ffffff" stroke="#141418" stroke-width="2.4"/>
          <circle cx="30" cy="37" r="3.2" fill="#141418"/>
          <ellipse cx="51" cy="36" rx="8" ry="9.8" fill="#ffffff" stroke="#141418" stroke-width="2.4"/>
          <circle cx="52" cy="37" r="3.2" fill="#141418"/>
        </g>
        <path d="M22 26 L36 30 M58 26 L44 30" stroke="#141418" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M34 50 Q40 53.5 46 50" fill="none" stroke="#141418" stroke-width="2.4" stroke-linecap="round"/>
      `;
    } else {
      faceSvg = `
        <g class="mascot-eyes">
          <ellipse cx="29" cy="35" rx="8.2" ry="10.2" fill="#ffffff" stroke="#141418" stroke-width="2.4"/>
          <g class="mascot-pupils">
            <circle cx="30.6" cy="35.5" r="3.4" fill="#141418"/>
            <circle cx="31.8" cy="33.8" r="1.2" fill="#ffffff"/>
          </g>
          <ellipse cx="51" cy="35" rx="8.2" ry="10.2" fill="#ffffff" stroke="#141418" stroke-width="2.4"/>
          <g class="mascot-pupils">
            <circle cx="52.6" cy="35.5" r="3.4" fill="#141418"/>
            <circle cx="53.8" cy="33.8" r="1.2" fill="#ffffff"/>
          </g>
        </g>
        <path d="M35 50 Q40 53.5 45 50" fill="none" stroke="#141418" stroke-width="2.4" stroke-linecap="round"/>
      `;
    }

    return `<svg viewBox="0 0 80 74" width="64" height="58" class="companion-svg" aria-hidden="true">
      <g class="mascot-body-breathe">
        <path d="M13,71 L13,40 C13,18 25,10 40,10 C55,10 67,18 67,40 L67,71 Z" fill="${c1}" stroke="#141418" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M51,14 C61,20 65,30 65,40 L65,69 L54,69 C57,48 56,28 51,14 Z" fill="${c2}" opacity="0.52"/>
        <path d="M27,15 L36,4 L44,12 L54,4 L56,16 Q40,12 27,15 Z" fill="#141418"/>
        <ellipse cx="20" cy="48" rx="4.5" ry="2.4" fill="#f43f5e" opacity="0.45"/>
        <ellipse cx="60" cy="48" rx="4.5" ry="2.4" fill="#f43f5e" opacity="0.45"/>
        ${faceSvg}
      </g>
    </svg>`;
  }

  // Bold-Ink Cel-Shaded Trio of Study Mascots for the Study Hub Hero Banner
  function studyTrioBannerSVG() {
    return `<svg viewBox="0 0 240 98" class="study-trio-svg" aria-hidden="true">
      <!-- Left Purple TWK Toon -->
      <g class="mascot-body-breathe" style="animation-delay:0s">
        <path d="M14,96 L14,50 C14,26 32,18 50,18 C68,18 86,26 86,50 L86,96 Z" fill="#c084fc" stroke="#141418" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M34,22 L44,10 L54,20 L66,11 L68,24 Z" fill="#141418"/>
        <g class="mascot-eyes">
          <ellipse cx="38" cy="51" rx="8.5" ry="10.5" fill="#ffffff" stroke="#141418" stroke-width="2.6"/><circle cx="40" cy="52" r="3.6" fill="#141418"/>
          <ellipse cx="62" cy="51" rx="8.5" ry="10.5" fill="#ffffff" stroke="#141418" stroke-width="2.6"/><circle cx="64" cy="52" r="3.6" fill="#141418"/>
        </g>
        <path d="M44 68 Q50 74 56 68" fill="none" stroke="#141418" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <!-- Right Pink TKP Toon -->
      <g class="mascot-body-breathe" style="animation-delay:0.7s">
        <path d="M154,96 L154,50 C154,26 172,18 190,18 C208,18 226,26 226,50 L226,96 Z" fill="#f472b6" stroke="#141418" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M174,22 L184,10 L194,20 L206,11 L208,24 Z" fill="#141418"/>
        <g class="mascot-eyes">
          <ellipse cx="178" cy="51" rx="8.5" ry="10.5" fill="#ffffff" stroke="#141418" stroke-width="2.6"/><circle cx="176" cy="52" r="3.6" fill="#141418"/>
          <ellipse cx="202" cy="51" rx="8.5" ry="10.5" fill="#ffffff" stroke="#141418" stroke-width="2.6"/><circle cx="200" cy="52" r="3.6" fill="#141418"/>
        </g>
        <path d="M184 68 Q190 74 196 68" fill="none" stroke="#141418" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <!-- Center Blue TIU Hero -->
      <g class="mascot-body-breathe" style="animation-delay:0.35s">
        <path d="M78,96 L78,44 C78,16 98,10 120,10 C142,10 162,16 162,44 L162,96 Z" fill="#60a5fa" stroke="#141418" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M138,15 C152,22 160,32 160,44 L160,94 L142,94 C146,66 146,34 138,15 Z" fill="#2563eb" opacity="0.52"/>
        <path d="M98,16 L112,2 L124,14 L140,3 L144,18 Q120,13 98,16 Z" fill="#141418"/>
        <ellipse cx="92" cy="62" rx="6" ry="3.2" fill="#f43f5e" opacity="0.45"/>
        <ellipse cx="148" cy="62" rx="6" ry="3.2" fill="#f43f5e" opacity="0.45"/>
        <g class="mascot-eyes">
          <ellipse cx="105" cy="46" rx="10.5" ry="12.8" fill="#ffffff" stroke="#141418" stroke-width="2.8"/>
          <g class="mascot-pupils"><circle cx="107" cy="47" r="4.4" fill="#141418"/><circle cx="108.6" cy="44.8" r="1.4" fill="#ffffff"/></g>
          <ellipse cx="135" cy="46" rx="10.5" ry="12.8" fill="#ffffff" stroke="#141418" stroke-width="2.8"/>
          <g class="mascot-pupils"><circle cx="137" cy="47" r="4.4" fill="#141418"/><circle cx="138.6" cy="44.8" r="1.4" fill="#ffffff"/></g>
        </g>
        <path d="M111 64 Q120 75 129 64 Z" fill="#dc2626" stroke="#141418" stroke-width="2.6" stroke-linejoin="round"/>
      </g>
    </svg>`;
  }

  window.CPNS.Visuals = {
    faceBadge,
    purpleMascotSVG,
    pinkCloudMascotSVG,
    orangeDialMascotSVG,
    miniPillBarsSVG,
    miniMeterSVG,
    trendChartSVG,
    companionMascotSVG,
    studyTrioBannerSVG
  };
})();
