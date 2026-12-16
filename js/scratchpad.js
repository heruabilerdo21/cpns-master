window.CPNS = window.CPNS || {};

(function () {
  const COLORS = [
    { id: 'amber', hex: '#fde047', label: 'Kuning' },
    { id: 'white', hex: '#ffffff', label: 'Putih' },
    { id: 'dark', hex: '#18181b', label: 'Hitam' },
    { id: 'blue', hex: '#38bdf8', label: 'Biru' },
    { id: 'pink', hex: '#f472b6', label: 'Pink' },
    { id: 'green', hex: '#4ade80', label: 'Hijau' }
  ];

  const state = {
    open: false,
    mode: 'pad', // 'pad' (bottom sheet) | 'overlay' (draw directly on screen)
    paper: 'dark', // 'dark' | 'light'
    color: '#fde047',
    size: 3.5,
    tool: 'pen', // 'pen' | 'eraser'
    expanded: false,
    strokes: [], // Array of { tool, color, size, points: [{x, y}] }
    drawing: false,
    currentStroke: null
  };

  let rootEl = null;
  let canvas = null;
  let ctx = null;
  let fabEl = null;

  function ensureDOM() {
    if (rootEl) return;

    fabEl = document.createElement('button');
    fabEl.id = 'scratch-fab';
    fabEl.className = 'scratch-fab';
    fabEl.type = 'button';
    fabEl.title = 'Buka Kertas Coret-Coretan';
    fabEl.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg><span>Coretan</span>`;
    fabEl.addEventListener('click', toggle);
    document.body.appendChild(fabEl);

    rootEl = document.createElement('div');
    rootEl.id = 'scratch-root';
    rootEl.className = 'scratch-root hidden';
    document.body.appendChild(rootEl);

    window.addEventListener('resize', () => {
      if (state.open) resizeCanvas(true);
    });
  }

  function renderUI() {
    if (!rootEl) return;
    if (!state.open) {
      rootEl.className = 'scratch-root hidden';
      rootEl.innerHTML = '';
      if (fabEl) fabEl.classList.remove('active');
      return;
    }

    if (fabEl) fabEl.classList.add('active');
    const isOverlay = state.mode === 'overlay';
    rootEl.className = `scratch-root ${isOverlay ? 'mode-overlay' : 'mode-pad'} ${state.expanded ? 'is-expanded' : ''} paper-${state.paper}`;

    rootEl.innerHTML = `
      <div class="scratch-toolbar">
        <div class="scratch-tools-left">
          <button class="sc-chip ${!isOverlay ? 'active' : ''}" data-sc="mode-pad" title="Papan Kertas Buram">📝 Kertas</button>
          <button class="sc-chip ${isOverlay ? 'active' : ''}" data-sc="mode-overlay" title="Coret Langsung di Atas Soal">🎯 Di Soal</button>
          ${!isOverlay ? `<button class="sc-icon-btn" data-sc="toggle-paper" title="Ganti Kertas Gelap/Putih">${state.paper === 'dark' ? '🌙' : '☀️'}</button>` : ''}
          ${!isOverlay ? `<button class="sc-icon-btn" data-sc="toggle-expand" title="Perbesar/Perkecil Papan">${state.expanded ? '⤓' : '⤢'}</button>` : ''}
        </div>

        <div class="scratch-tools-mid">
          ${COLORS.map(c => `
            <button class="sc-color-dot ${state.tool === 'pen' && state.color === c.hex ? 'active' : ''}"
              data-sc="color" data-val="${c.hex}" title="${c.label}"
              style="background:${c.hex}"></button>
          `).join('')}
          <span class="sc-divider"></span>
          <button class="sc-size-btn ${state.tool === 'pen' && state.size === 2 ? 'active' : ''}" data-sc="size" data-val="2" title="Tipis"><i style="width:5px;height:5px"></i></button>
          <button class="sc-size-btn ${state.tool === 'pen' && state.size === 3.5 ? 'active' : ''}" data-sc="size" data-val="3.5" title="Sedang"><i style="width:8px;height:8px"></i></button>
          <button class="sc-size-btn ${state.tool === 'pen' && state.size === 7 ? 'active' : ''}" data-sc="size" data-val="7" title="Tebal"><i style="width:12px;height:12px"></i></button>
          <button class="sc-icon-btn ${state.tool === 'eraser' ? 'active' : ''}" data-sc="eraser" title="Penghapus">🧹</button>
        </div>

        <div class="scratch-tools-right">
          <button class="sc-icon-btn" data-sc="undo" title="Urungkan (Undo)">↩</button>
          <button class="sc-icon-btn" data-sc="clear" title="Hapus Semua">🗑️</button>
          <button class="sc-close-btn" data-sc="close" title="Tutup Coretan">✕</button>
        </div>
      </div>
      <div class="scratch-canvas-wrap">
        <canvas id="scratch-canvas" class="scratch-canvas"></canvas>
      </div>
    `;

    canvas = document.getElementById('scratch-canvas');
    ctx = canvas.getContext('2d');
    bindCanvasEvents();
    bindToolbarEvents();
    resizeCanvas(true);
  }

  function resizeCanvas(redraw) {
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (redraw) redrawAll();
  }

  function drawStroke(st) {
    if (!ctx || !st || !st.points || st.points.length === 0) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (st.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 22;
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = st.size;
      ctx.strokeStyle = st.color;
    }

    const pts = st.points;
    ctx.beginPath();
    if (pts.length === 1) {
      ctx.arc(pts[0].x, pts[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fillStyle = st.tool === 'eraser' ? 'rgba(0,0,0,1)' : st.color;
      ctx.fill();
    } else {
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function redrawAll() {
    if (!ctx || !canvas) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    state.strokes.forEach(drawStroke);
  }

  function getPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function bindCanvasEvents() {
    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      state.drawing = true;
      const pt = getPoint(e);
      state.currentStroke = {
        tool: state.tool,
        color: state.color,
        size: state.size,
        points: [pt]
      };
      state.strokes.push(state.currentStroke);
      if (state.strokes.length > 80) state.strokes.shift();
      drawStroke(state.currentStroke);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!state.drawing || !state.currentStroke) return;
      e.preventDefault();
      const pt = getPoint(e);
      const pts = state.currentStroke.points;
      const prev = pts[pts.length - 1];
      if (Math.hypot(pt.x - prev.x, pt.y - prev.y) < 1.5) return;
      pts.push(pt);
      redrawAll();
    });

    const endDraw = () => {
      state.drawing = false;
      state.currentStroke = null;
    };
    canvas.addEventListener('pointerup', endDraw);
    canvas.addEventListener('pointercancel', endDraw);
  }

  function bindToolbarEvents() {
    rootEl.querySelector('.scratch-toolbar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sc]');
      if (!btn) return;
      const act = btn.dataset.sc;
      if (act === 'close') {
        close();
      } else if (act === 'mode-pad') {
        state.mode = 'pad';
        state.strokes = [];
        renderUI();
      } else if (act === 'mode-overlay') {
        state.mode = 'overlay';
        state.strokes = [];
        renderUI();
      } else if (act === 'toggle-paper') {
        state.paper = state.paper === 'dark' ? 'light' : 'dark';
        if (state.paper === 'light' && (state.color === '#ffffff' || state.color === '#fde047')) {
          state.color = '#18181b';
        } else if (state.paper === 'dark' && state.color === '#18181b') {
          state.color = '#fde047';
        }
        renderUI();
      } else if (act === 'toggle-expand') {
        state.expanded = !state.expanded;
        renderUI();
      } else if (act === 'color') {
        state.tool = 'pen';
        state.color = btn.dataset.val;
        renderUI();
      } else if (act === 'size') {
        state.tool = 'pen';
        state.size = Number(btn.dataset.val);
        renderUI();
      } else if (act === 'eraser') {
        state.tool = state.tool === 'eraser' ? 'pen' : 'eraser';
        renderUI();
      } else if (act === 'undo') {
        state.strokes.pop();
        redrawAll();
      } else if (act === 'clear') {
        state.strokes = [];
        redrawAll();
      }
    });
  }

  function open(mode) {
    ensureDOM();
    if (mode) state.mode = mode;
    state.open = true;
    renderUI();
  }

  function close() {
    state.open = false;
    renderUI();
  }

  function toggle() {
    if (state.open) close();
    else open();
  }

  function clear() {
    state.strokes = [];
    if (state.open) redrawAll();
  }

  document.addEventListener('DOMContentLoaded', ensureDOM);
  if (document.readyState !== 'loading') ensureDOM();

  window.CPNS.Scratchpad = { open, close, toggle, clear };
})();
