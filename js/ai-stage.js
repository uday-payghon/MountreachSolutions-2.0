/* ==========================================================================
   Mountreach Solutions — Interactive AI Solutions Live Canvas Stage
   Synced dynamically with the three #ai accordion items:
     0: Support ticket routing   (neural node routing + human checkpoint)
     1: Demand forecasting       (historical curve + projected forecast)
     2: Equipment monitoring     (live sensor telemetry + anomaly ping)
   ========================================================================== */

(() => {
  'use strict';

  const stage = document.querySelector('#aiStage');
  const canvas = document.querySelector('#aiCanvas');
  const modeBadge = document.querySelector('#aiModeBadge');
  const legendEl = document.querySelector('#aiLegend');
  const aiSection = document.querySelector('#ai');
  if (!stage || !canvas || !aiSection) return;

  const ctx = canvas.getContext('2d');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const detailsEls = Array.from(aiSection.querySelectorAll('details'));
  const tabBtns = Array.from(stage.querySelectorAll('.ai-mode-tabs button'));

  const MODES = [
    {
      label: 'Ticket Routing',
      legend: [
        { color: '#55d5ff', text: 'Incoming' },
        { color: '#9bf0e1', text: 'Auto-routed' },
        { color: '#ffd16a', text: 'Human review' }
      ]
    },
    {
      label: 'Forecasting',
      legend: [
        { color: '#55d5ff', text: 'Actual sales' },
        { color: '#ffd16a', text: 'AI forecast' },
        { color: '#9bf0e1', text: 'Confidence band' }
      ]
    },
    {
      label: 'Monitoring',
      legend: [
        { color: '#9bf0e1', text: 'Normal signal' },
        { color: '#ffd16a', text: 'Flagged change' }
      ]
    }
  ];

  let activeMode = 0;
  let time = 0;
  let lastTs = 0;
  let rafId = 0;
  let visible = true;
  let width = 0;
  let height = 0;

  function setMode(idx, syncAccordion = false) {
    activeMode = idx;
    const cfg = MODES[idx];
    if (modeBadge) modeBadge.textContent = cfg.label;
    if (legendEl) {
      legendEl.innerHTML = cfg.legend
        .map((l) => `<span><i style="background:${l.color}"></i>${l.text}</span>`)
        .join('');
    }
    tabBtns.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === idx)));

    if (syncAccordion && detailsEls[idx]) {
      detailsEls.forEach((d, i) => { d.open = i === idx; });
    }
    draw();
  }

  // Keep accordion items & visual stage mutually exclusive and synced
  detailsEls.forEach((det, idx) => {
    det.addEventListener('toggle', () => {
      if (det.open) {
        detailsEls.forEach((other, j) => {
          if (j !== idx && other.open) other.open = false;
        });
        setMode(idx, false);
      }
    });
  });

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => setMode(idx, true));
  });

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  /* ------------------------------------------------------------------------
     Mode 0: Support Ticket Routing (Live neural flow + human checkpoint)
     ------------------------------------------------------------------------ */
  function drawRouting(w, h, t) {
    const cx = w * 0.48;
    const cy = h * 0.5;
    const inputs = [
      { x: w * 0.14, y: h * 0.24, label: 'Billing' },
      { x: w * 0.14, y: h * 0.5, label: 'Login' },
      { x: w * 0.14, y: h * 0.76, label: 'Refund' }
    ];
    const outputs = [
      { x: w * 0.84, y: h * 0.24, color: '#9bf0e1', label: 'Payments Team' },
      { x: w * 0.84, y: h * 0.5, color: '#9bf0e1', label: 'Support Desk' },
      { x: w * 0.84, y: h * 0.76, color: '#ffd16a', label: 'Lead Review' }
    ];

    // Draw flowing Bézier connections
    inputs.forEach((inp, i) => {
      const grad = ctx.createLinearGradient(inp.x, inp.y, cx, cy);
      grad.addColorStop(0, 'rgba(85,213,255,0.22)');
      grad.addColorStop(1, 'rgba(155,240,225,0.55)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(inp.x, inp.y);
      ctx.bezierCurveTo(w * 0.3, inp.y, w * 0.34, cy, cx, cy);
      ctx.stroke();

      // Travelling packet dot
      const u = (t * 0.42 + i * 0.33) % 1;
      const mu = 1 - u;
      const px = mu * mu * mu * inp.x + 3 * mu * mu * u * (w * 0.3) + 3 * mu * u * u * (w * 0.34) + u * u * u * cx;
      const py = mu * mu * mu * inp.y + 3 * mu * mu * u * inp.y + 3 * mu * u * u * cy + u * u * u * cy;
      ctx.fillStyle = '#55d5ff';
      ctx.beginPath();
      ctx.arc(px, py, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(85,213,255,0.28)';
      ctx.beginPath();
      ctx.arc(px, py, 10, 0, Math.PI * 2);
      ctx.fill();
    });

    outputs.forEach((out, i) => {
      ctx.strokeStyle = i === 2 ? 'rgba(255,209,106,0.48)' : 'rgba(155,240,225,0.42)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.bezierCurveTo(w * 0.64, cy, w * 0.68, out.y, out.x, out.y);
      ctx.stroke();

      const u = (t * 0.38 + i * 0.29 + 0.5) % 1;
      const mu = 1 - u;
      const px = mu * mu * mu * cx + 3 * mu * mu * u * (w * 0.64) + 3 * mu * u * u * (w * 0.68) + u * u * u * out.x;
      const py = mu * mu * mu * cy + 3 * mu * mu * u * cy + 3 * mu * u * u * out.y + u * u * u * out.y;
      ctx.fillStyle = out.color;
      ctx.beginPath();
      ctx.arc(px, py, 4.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Central pulsing AI core
    const pulse = 1 + 0.08 * Math.sin(t * 2.4);
    const coreGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 62 * pulse);
    coreGlow.addColorStop(0, 'rgba(155,240,225,0.52)');
    coreGlow.addColorStop(0.5, 'rgba(7,92,233,0.28)');
    coreGlow.addColorStop(1, 'rgba(7,92,233,0)');
    ctx.fillStyle = coreGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, 62 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Rotating dashed orbital ring around core
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(t * 0.4);
    ctx.strokeStyle = 'rgba(155,240,225,0.48)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.arc(0, 0, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#072248';
    ctx.strokeStyle = '#9bf0e1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 13px Manrope, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('AI', cx, cy + 1);

    // Draw clean input & output labels
    ctx.font = '600 11px Manrope, sans-serif';
    inputs.forEach((inp) => {
      ctx.fillStyle = '#082752';
      ctx.strokeStyle = 'rgba(85,213,255,0.6)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(inp.x, inp.y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#dbeafe';
      ctx.textAlign = 'center';
      ctx.fillText(inp.label, inp.x, inp.y + 22);
    });

    outputs.forEach((out) => {
      ctx.fillStyle = '#082752';
      ctx.strokeStyle = out.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(out.x, out.y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = out.color;
      ctx.beginPath();
      ctx.arc(out.x, out.y, 3.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f1f5f9';
      ctx.textAlign = 'center';
      ctx.fillText(out.label, out.x, out.y + 24);
    });
  }

  /* ------------------------------------------------------------------------
     Mode 1: Demand Forecasting (Actual orders + projected AI curve)
     ------------------------------------------------------------------------ */
  function drawForecast(w, h, t) {
    const padX = w * 0.1;
    const padTop = h * 0.16;
    const padBot = h * 0.18;
    const cw = w - padX * 2;
    const ch = h - padTop - padBot;
    const splitX = padX + cw * 0.56;

    // Horizontal chart guides
    ctx.strokeStyle = 'rgba(148,163,184,0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padTop + (ch * i) / 4;
      ctx.beginPath();
      ctx.moveTo(padX, y);
      ctx.lineTo(w - padX, y);
      ctx.stroke();
    }

    // Forecast separator
    ctx.save();
    ctx.strokeStyle = 'rgba(255,209,106,0.45)';
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.moveTo(splitX, padTop);
    ctx.lineTo(splitX, h - padBot);
    ctx.stroke();
    ctx.restore();

    const sampleY = (u) => {
      const trend = 0.72 - u * 0.44;
      const wave = Math.sin(u * 10.5 + t * 0.9) * 0.08 + Math.cos(u * 5.2 - t * 0.5) * 0.05;
      return padTop + ch * Math.max(0.08, Math.min(0.92, trend + wave));
    };

    // Shaded confidence band on forecast side
    ctx.beginPath();
    for (let i = 0; i <= 30; i++) {
      const u = 0.56 + (0.44 * i) / 30;
      const spread = 12 + i * 0.95;
      const x = padX + cw * u;
      const y = sampleY(u) - spread;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let i = 30; i >= 0; i--) {
      const u = 0.56 + (0.44 * i) / 30;
      const spread = 12 + i * 0.95;
      ctx.lineTo(padX + cw * u, sampleY(u) + spread);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(155,240,225,0.14)';
    ctx.fill();

    // Actual sales line (solid cyan)
    ctx.strokeStyle = '#55d5ff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const u = (0.56 * i) / 40;
      const x = padX + cw * u;
      const y = sampleY(u);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Projected AI forecast line (dashed amber)
    ctx.save();
    ctx.strokeStyle = '#ffd16a';
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    for (let i = 0; i <= 32; i++) {
      const u = 0.56 + (0.44 * i) / 32;
      const x = padX + cw * u;
      const y = sampleY(u);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Highlight current "Today" dot
    const todayY = sampleY(0.56);
    ctx.fillStyle = 'rgba(255,209,106,0.28)';
    ctx.beginPath();
    ctx.arc(splitX, todayY, 12 + Math.sin(t * 3) * 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd16a';
    ctx.beginPath();
    ctx.arc(splitX, todayY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Labels
    ctx.font = '700 11px Manrope, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffd16a';
    ctx.fillText('NOW', splitX, padTop - 10);
    ctx.fillStyle = '#93c5fd';
    ctx.fillText('PAST ORDERS', padX + cw * 0.28, h - padBot + 24);
    ctx.fillStyle = '#fde68a';
    ctx.fillText('AI ESTIMATE', padX + cw * 0.78, h - padBot + 24);
  }

  /* ------------------------------------------------------------------------
     Mode 2: Equipment Monitoring (Live oscilloscope + anomaly alert ping)
     ------------------------------------------------------------------------ */
  function drawMonitoring(w, h, t) {
    const padX = w * 0.08;
    const midY = h * 0.5;
    const cw = w - padX * 2;
    const anomalyU = 0.64;

    // Subtle baseline
    ctx.strokeStyle = 'rgba(155,240,225,0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX, midY);
    ctx.lineTo(w - padX, midY);
    ctx.stroke();

    // Normal tolerance corridor
    ctx.fillStyle = 'rgba(155,240,225,0.06)';
    ctx.fillRect(padX, midY - h * 0.16, cw, h * 0.32);

    // Live sensor waveform with spike near anomalyU
    ctx.strokeStyle = '#9bf0e1';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    const steps = 110;
    let spikeX = 0;
    let spikeY = midY;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = padX + cw * u;
      const normal = Math.sin(u * 20 - t * 3.2) * (h * 0.075) + Math.sin(u * 9 - t * 1.8) * (h * 0.03);
      const dist = u - anomalyU;
      const spike = -Math.exp(-(dist * dist) / 0.0022) * (h * 0.28) * (0.88 + 0.12 * Math.sin(t * 2.5));
      const y = midY + normal + spike;
      if (Math.abs(dist) < 0.006) {
        spikeX = x;
        spikeY = y;
      }
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Pulsing anomaly ping halo
    const ring = (t * 0.85) % 1;
    ctx.strokeStyle = `rgba(255,209,106,${(1 - ring) * 0.85})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(spikeX, spikeY, 8 + ring * 28, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#ffd16a';
    ctx.beginPath();
    ctx.arc(spikeX, spikeY, 6, 0, Math.PI * 2);
    ctx.fill();

    // Callout badge
    ctx.fillStyle = 'rgba(255,209,106,0.16)';
    ctx.strokeStyle = 'rgba(255,209,106,0.6)';
    ctx.lineWidth = 1;
    const bx = Math.min(w - padX - 118, Math.max(padX, spikeX - 59));
    const by = Math.max(16, spikeY - 40);
    ctx.beginPath();
    ctx.roundRect(bx, by, 118, 26, 13);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffe59d';
    ctx.font = '700 10.5px Manrope, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ANOMALY FLAGGED', bx + 59, by + 13.5);
  }

  function draw() {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    if (activeMode === 0) drawRouting(width, height, time);
    else if (activeMode === 1) drawForecast(width, height, time);
    else drawMonitoring(width, height, time);
  }

  function tick(ts) {
    rafId = 0;
    if (!visible || document.hidden || reduceMotion.matches) return;
    const dt = lastTs ? Math.min(ts - lastTs, 64) : 16;
    lastTs = ts;
    time += dt * 0.001;
    draw();
    rafId = requestAnimationFrame(tick);
  }

  function syncLoop() {
    cancelAnimationFrame(rafId);
    lastTs = 0;
    if (visible && !document.hidden && !reduceMotion.matches) {
      rafId = requestAnimationFrame(tick);
    }
  }

  new ResizeObserver(resize).observe(canvas.parentElement);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncLoop();
  }).observe(stage);
  document.addEventListener('visibilitychange', syncLoop);
  reduceMotion.addEventListener('change', () => {
    syncLoop();
    draw();
  });

  setMode(0, false);
  resize();
  syncLoop();
})();
