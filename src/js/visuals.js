window.CPNS = window.CPNS || {};

(function () {
  // Cute expressive face badge for 7-day capsules & monthly activity calendar
  function faceBadge(mood, size = 30) {
    const palettes = {
      pink: { bg: '#f472b6', dark: '#831843', type: 'happy' },
      blue: { bg: '#38bdf8', dark: '#0c4a6e', type: 'calm' },
      green: { bg: '#22c55e', dark: '#14532d', type: 'proud' },
      orange: { bg: '#fb923c', dark: '#7c2d12', type: 'focus' },
      purple: { bg: '#a78bfa', dark: '#3b0764', type: 'happy' },
      empty: { bg: '#e5e7eb', dark: '#9ca3af', type: 'empty' }
    };
    const p = palettes[mood] || palettes.empty;

    if (p.type === 'empty') {
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="16" fill="#eceef2"/>
        <line x1="13" y1="18" x2="23" y2="18" stroke="#c5cad3" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
    }

    let mouth = `<path d="M12.5 21 Q18 26.5 23.5 21" fill="none" stroke="${p.dark}" stroke-width="2.4" stroke-linecap="round"/>`;
    if (p.type === 'calm') {
      mouth = `<path d="M13.5 22 Q18 24.5 22.5 22" fill="none" stroke="${p.dark}" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (p.type === 'proud') {
      mouth = `<path d="M11.5 20.5 Q18 27.5 24.5 20.5 Z" fill="${p.dark}"/>`;
    } else if (p.type === 'focus') {
      mouth = `<circle cx="18" cy="23" r="2.2" fill="${p.dark}"/>`;
    }

    return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="16.5" fill="${p.bg}"/>
      <ellipse cx="12.5" cy="15" rx="2.6" ry="3.2" fill="#ffffff"/>
      <circle cx="13.2" cy="15.3" r="1.4" fill="#18181b"/>
      <ellipse cx="23.5" cy="15" rx="2.6" ry="3.2" fill="#ffffff"/>
      <circle cx="24.2" cy="15.3" r="1.4" fill="#18181b"/>
      ${mouth}
    </svg>`;
  }

  // Purple heart/cloud mascot for Tryout Bento Card (inspired by left reference card)
  function purpleMascotSVG() {
    return `<svg viewBox="0 0 180 128" class="bento-mascot" aria-hidden="true">
      <defs>
        <linearGradient id="pmGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#f3e8ff" stop-opacity="0.95"/>
          <stop offset="55%" stop-color="#c084fc" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#9333ea" stop-opacity="0.7"/>
        </linearGradient>
      </defs>
      <g class="mascot-body-breathe">
        <path d="M18,128 L18,62 C18,28 45,14 68,14 C82,14 90,26 90,34 C90,26 98,14 112,14 C135,14 162,28 162,62 L162,128 Z" fill="url(#pmGrad)"/>
        <ellipse cx="48" cy="84" rx="10" ry="5.5" fill="#f472b6" opacity="0.45"/>
        <ellipse cx="132" cy="84" rx="10" ry="5.5" fill="#f472b6" opacity="0.45"/>
        <g class="mascot-eyes">
          <ellipse cx="72" cy="68" rx="14" ry="17" fill="#ffffff"/>
          <g class="mascot-pupils">
            <circle cx="75" cy="70" r="7.5" fill="#161618"/>
            <circle cx="77.5" cy="67.2" r="2.3" fill="#ffffff"/>
          </g>
          <ellipse cx="108" cy="68" rx="14" ry="17" fill="#ffffff"/>
          <g class="mascot-pupils">
            <circle cx="111" cy="70" r="7.5" fill="#161618"/>
            <circle cx="113.5" cy="67.2" r="2.3" fill="#ffffff"/>
          </g>
        </g>
      </g>
    </svg>`;
  }

  // Pink cloud mascot for Insight summary banner (inspired by right reference card)
  function pinkCloudMascotSVG() {
    return `<svg viewBox="0 0 150 115" class="cloud-mascot" aria-hidden="true">
      <defs>
        <linearGradient id="pkCloud" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fff1f2" stop-opacity="0.95"/>
          <stop offset="100%" stop-color="#f472b6" stop-opacity="0.85"/>
        </linearGradient>
      </defs>
      <g class="mascot-body-breathe">
        <path d="M18,115 C6,102 10,75 28,68 C26,42 52,22 78,28 C94,10 128,16 136,44 C150,52 152,85 138,115 Z" fill="url(#pkCloud)"/>
        <ellipse cx="52" cy="83" rx="8.5" ry="4.5" fill="#ec4899" opacity="0.38"/>
        <ellipse cx="117" cy="83" rx="8.5" ry="4.5" fill="#ec4899" opacity="0.38"/>
        <g class="mascot-eyes">
          <ellipse cx="70" cy="68" rx="11.5" ry="14" fill="#ffffff"/>
          <g class="mascot-pupils">
            <circle cx="72.5" cy="69" r="6" fill="#161618"/>
            <circle cx="74.5" cy="66.8" r="1.9" fill="#ffffff"/>
          </g>
          <ellipse cx="99" cy="68" rx="11.5" ry="14" fill="#ffffff"/>
          <g class="mascot-pupils">
            <circle cx="101.5" cy="69" r="6" fill="#161618"/>
            <circle cx="103.5" cy="66.8" r="1.9" fill="#ffffff"/>
          </g>
        </g>
      </g>
    </svg>`;
  }

  // Warm orange radial dial + mascot arch (inspired by center reference screen!)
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

    // Arc knob position
    const knobDeg = -180 + (pct / 100) * 180;
    const knobRad = (knobDeg * Math.PI) / 180;
    const kx = 160 + 148 * Math.cos(knobRad);
    const ky = 165 + 148 * Math.sin(knobRad);
    const arcRadius = 148;
    const arcLen = Math.PI * arcRadius;
    const dashOffset = arcLen * (1 - pct / 100);

    return `<svg viewBox="0 0 320 205" class="dial-mascot-svg" aria-hidden="true">
      <defs>
        <radialGradient id="orangeGlow" cx="50%" cy="62%" r="58%">
          <stop offset="0%" stop-color="#f97316"/>
          <stop offset="68%" stop-color="#fb923c"/>
          <stop offset="100%" stop-color="#ffedd5"/>
        </radialGradient>
      </defs>
      <!-- Active outer progress arc -->
      <path d="M 12 165 A 148 148 0 0 1 308 165" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="14" stroke-linecap="round"/>
      <path d="M 12 165 A 148 148 0 0 1 308 165" fill="none" stroke="#fb923c" stroke-width="14" stroke-linecap="round" stroke-dasharray="${arcLen.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}"/>
      <circle class="dial-knob-pulse" cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="10" fill="rgba(255,255,255,0.28)"/>
      <circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="6" fill="#ffffff"/>
      ${ticks.join('')}
      <!-- Mascot Dome -->
      <g class="mascot-body-breathe">
        <path d="M40,205 L40,148 C40,78 92,44 160,44 C228,44 280,78 280,148 L280,205 Z" fill="url(#orangeGlow)"/>
        <ellipse cx="98" cy="148" rx="14" ry="7.5" fill="#ea580c" opacity="0.34"/>
        <ellipse cx="222" cy="148" rx="14" ry="7.5" fill="#ea580c" opacity="0.34"/>
        <!-- Eyes -->
        <g class="mascot-eyes">
          <ellipse cx="132" cy="126" rx="19" ry="23" fill="#ffffff"/>
          <g class="mascot-pupils">
            <circle cx="136" cy="129" r="9.5" fill="#161618"/>
            <circle cx="139.2" cy="124.8" r="2.9" fill="#ffffff"/>
          </g>
          <ellipse cx="188" cy="126" rx="19" ry="23" fill="#ffffff"/>
          <g class="mascot-pupils">
            <circle cx="192" cy="129" r="9.5" fill="#161618"/>
            <circle cx="195.2" cy="124.8" r="2.9" fill="#ffffff"/>
          </g>
        </g>
      </g>
      ${badgeLabel ? `<g transform="translate(160, 26)">
        <rect x="-46" y="-12" width="92" height="22" rx="11" fill="#fb923c"/>
        <text x="0" y="3" text-anchor="middle" fill="#18181b" font-size="11" font-weight="700">${badgeLabel}</text>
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

  // Expressive Companion Mascot while solving questions (thinking, happy, encourage, flag)
  function companionMascotSVG(mood, category) {
    const catColors = {
      TWK: ['#a78bfa', '#7c3aed', '#f3e8ff'],
      TIU: ['#60a5fa', '#2563eb', '#dbeafe'],
      TKP: ['#f472b6', '#db2777', '#fce7f3']
    };
    let [c1, c2, c0] = catColors[category] || ['#fb923c', '#ea580c', '#ffedd5'];
    if (mood === 'happy') [c1, c2, c0] = ['#4ade80', '#16a34a', '#dcfce7'];
    else if (mood === 'encourage') [c1, c2, c0] = ['#fb923c', '#ea580c', '#ffedd5'];
    else if (mood === 'flag') [c1, c2, c0] = ['#fbbf24', '#d97706', '#fef3c7'];

    const gid = `cmp_${mood}_${category || 'x'}`;
    let faceSvg = '';
    if (mood === 'happy') {
      faceSvg = `
        <path d="M22 36 Q28 29 34 36" fill="none" stroke="#161618" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M46 36 Q52 29 58 36" fill="none" stroke="#161618" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M31 44 Q40 53 49 44 Z" fill="#161618"/>
        <circle cx="13" cy="14" r="3" fill="#fde047" class="sparkle-pop"/>
        <circle cx="67" cy="16" r="2.6" fill="#fde047" class="sparkle-pop"/>
      `;
    } else if (mood === 'encourage') {
      faceSvg = `
        <g class="mascot-eyes">
          <ellipse cx="29" cy="35" rx="6.5" ry="7.8" fill="#ffffff"/>
          <circle cx="30" cy="36" r="3.4" fill="#161618"/>
          <circle cx="31.2" cy="34.5" r="1.2" fill="#ffffff"/>
          <ellipse cx="51" cy="35" rx="6.5" ry="7.8" fill="#ffffff"/>
          <circle cx="52" cy="36" r="3.4" fill="#161618"/>
          <circle cx="53.2" cy="34.5" r="1.2" fill="#ffffff"/>
        </g>
        <path d="M33 46 Q40 50 47 46" fill="none" stroke="#161618" stroke-width="2.6" stroke-linecap="round"/>
      `;
    } else {
      faceSvg = `
        <g class="mascot-eyes">
          <ellipse cx="29" cy="34" rx="6.8" ry="8.2" fill="#ffffff"/>
          <g class="mascot-pupils">
            <circle cx="30.8" cy="34.5" r="3.6" fill="#161618"/>
            <circle cx="32" cy="33" r="1.2" fill="#ffffff"/>
          </g>
          <ellipse cx="51" cy="34" rx="6.8" ry="8.2" fill="#ffffff"/>
          <g class="mascot-pupils">
            <circle cx="52.8" cy="34.5" r="3.6" fill="#161618"/>
            <circle cx="54" cy="33" r="1.2" fill="#ffffff"/>
          </g>
        </g>
        <path d="M35 46 Q40 49 45 46" fill="none" stroke="#161618" stroke-width="2.4" stroke-linecap="round"/>
      `;
    }

    return `<svg viewBox="0 0 80 72" width="64" height="58" class="companion-svg" aria-hidden="true">
      <defs>
        <linearGradient id="${gid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${c0}"/>
          <stop offset="45%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <g class="mascot-body-breathe">
        <path d="M12,70 L12,38 C12,16 24,8 40,8 C56,8 68,16 68,38 L68,70 Z" fill="url(#${gid})"/>
        <ellipse cx="21" cy="44" rx="5.5" ry="3" fill="#f472b6" opacity="0.45"/>
        <ellipse cx="59" cy="44" rx="5.5" ry="3" fill="#f472b6" opacity="0.45"/>
        ${faceSvg}
      </g>
    </svg>`;
  }

  // Adorable Trio of Study Mascots for the Study Hub Hero Banner
  function studyTrioBannerSVG() {
    return `<svg viewBox="0 0 240 94" class="study-trio-svg" aria-hidden="true">
      <defs>
        <linearGradient id="trPurp" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3e8ff"/><stop offset="100%" stop-color="#9333ea"/></linearGradient>
        <linearGradient id="trBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#dbeafe"/><stop offset="100%" stop-color="#2563eb"/></linearGradient>
        <linearGradient id="trPink" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fce7f3"/><stop offset="100%" stop-color="#ec4899"/></linearGradient>
      </defs>
      <!-- Left Purple TWK Blob -->
      <g class="mascot-body-breathe" style="animation-delay:0s">
        <path d="M14,94 L14,48 C14,24 32,16 50,16 C68,16 86,24 86,48 L86,94 Z" fill="url(#trPurp)"/>
        <g class="mascot-eyes">
          <ellipse cx="39" cy="49" rx="7" ry="8.5" fill="#fff"/><circle cx="41" cy="50" r="3.6" fill="#161618"/>
          <ellipse cx="61" cy="49" rx="7" ry="8.5" fill="#fff"/><circle cx="63" cy="50" r="3.6" fill="#161618"/>
        </g>
        <path d="M44 62 Q50 67 56 62" fill="none" stroke="#161618" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <!-- Right Pink TKP Cloud -->
      <g class="mascot-body-breathe" style="animation-delay:0.7s">
        <path d="M154,94 L154,48 C154,24 172,16 190,16 C208,16 226,24 226,48 L226,94 Z" fill="url(#trPink)"/>
        <g class="mascot-eyes">
          <ellipse cx="179" cy="49" rx="7" ry="8.5" fill="#fff"/><circle cx="177" cy="50" r="3.6" fill="#161618"/>
          <ellipse cx="201" cy="49" rx="7" ry="8.5" fill="#fff"/><circle cx="199" cy="50" r="3.6" fill="#161618"/>
        </g>
        <path d="M184 62 Q190 67 196 62" fill="none" stroke="#161618" stroke-width="2.4" stroke-linecap="round"/>
      </g>
      <!-- Center Blue TIU Hero -->
      <g class="mascot-body-breathe" style="animation-delay:0.35s">
        <path d="M78,94 L78,40 C78,12 98,4 120,4 C142,4 162,12 162,40 L162,94 Z" fill="url(#trBlue)"/>
        <ellipse cx="94" cy="56" rx="6.5" ry="3.4" fill="#f472b6" opacity="0.48"/>
        <ellipse cx="146" cy="56" rx="6.5" ry="3.4" fill="#f472b6" opacity="0.48"/>
        <g class="mascot-eyes">
          <ellipse cx="106" cy="42" rx="8.5" ry="10" fill="#fff"/>
          <g class="mascot-pupils"><circle cx="108" cy="43" r="4.5" fill="#161618"/><circle cx="109.5" cy="41.2" r="1.4" fill="#fff"/></g>
          <ellipse cx="134" cy="42" rx="8.5" ry="10" fill="#fff"/>
          <g class="mascot-pupils"><circle cx="136" cy="43" r="4.5" fill="#161618"/><circle cx="137.5" cy="41.2" r="1.4" fill="#fff"/></g>
        </g>
        <path d="M111 58 Q120 66 129 58" fill="none" stroke="#161618" stroke-width="2.8" stroke-linecap="round"/>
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
