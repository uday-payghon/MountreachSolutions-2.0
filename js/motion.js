/* ==========================================================================
   Mountreach Solutions — Hero Film & Canvas Engine
   Chapters:
     2: Mountain opening with a floating brand emblem
     0: Core services with a rotating reel
     1: Interactive Human + AI levels on a perspective grid
   ========================================================================== */

const hero = $('.hero');
const film = $('#film');
const canvas = $('#lights');
const ctx = canvas.getContext('2d');
const preferStill = matchMedia('(prefers-reduced-motion: reduce)');

/* --------------------------------------------------------------------------
   State & Content Data
   -------------------------------------------------------------------------- */
const CHAPTER_DURATIONS = [14000, 24000, 16000];
const AUTONOMY_INTRO_SHARE = 0.14;
const logoScene = film.innerHTML;

const pillars = [
  { name: 'Web platforms', image: 'assets/images/services/code.webp' },
  { name: 'Mobile apps', image: 'assets/images/services/mobile.webp' },
  { name: 'Data analytics', image: 'assets/images/services/data.webp' },
  { name: 'Custom software', image: 'assets/images/services/team.webp' },
  { name: 'AI & machine learning', image: 'assets/images/services/ai.webp' }
];

const levels = [
  {
    title: 'AI tool',
    image: 'assets/images/services/code.webp',
    description: 'A support agent uses AI to summarise a long ticket, then writes and sends the reply.'
  },
  {
    title: 'AI assistant',
    image: 'assets/images/services/mobile.webp',
    description: 'AI drafts a reply using the support handbook. An agent edits and sends it.'
  },
  {
    title: 'AI partner',
    image: 'assets/images/services/data.webp',
    description: 'AI checks the order history and suggests a refund. A person reviews the evidence and decides.'
  },
  {
    title: 'AI agent',
    image: 'assets/images/services/ai.webp',
    description: 'AI handles routine delivery questions within agreed rules. A person takes over unusual cases.'
  },
  {
    title: 'Autonomous workflow',
    image: 'assets/images/services/team.webp',
    description: 'AI verifies a request, resends the receipt and logs the outcome. People audit the results.'
  }
];

let paused = preferStill.matches;
let visible = true;
let elapsed = 0;
let lastTime = 0;
let frame = 0;
let worldTime = 0;
let orbitAngle = 0;
let duration = CHAPTER_DURATIONS[0];
let activeIndex = -1;
let w = 0;
let h = 0;

/* --------------------------------------------------------------------------
   Scene Switching & Story Progression
   -------------------------------------------------------------------------- */
function chooseLevel(index) {
  paused = true;
  sync();
  const bodyShare = 1 - AUTONOMY_INTRO_SHARE;
  elapsed = (AUTONOMY_INTRO_SHARE + ((index + 0.15) / levels.length) * bodyShare) * duration;
  activeIndex = -1;
  render();
}

function changeScene(chapterIndex, manual = false) {
  elapsed = 0;
  activeIndex = -1;
  duration = CHAPTER_DURATIONS[chapterIndex];
  hero.dataset.chapter = String(chapterIndex);

  if (chapterIndex === 0) {
    film.innerHTML =
      `<div class="reel">${pillars
        .map((p) => `<div class="tile"><img class="tile-bg" src="${p.image}" alt="" decoding="async"><span>${p.name}</span></div>`)
        .join('')}</div>`;
    const modelBtn = $('#model');
    if (modelBtn) modelBtn.addEventListener('click', () => {
      slide(1, true);
      film.querySelector('.orbitNode').focus();
    });
  } else if (chapterIndex === 1) {
    orbitAngle = 0;
    film.innerHTML = `
      <div class="autonomyStage">
        <div class="autonomyIntro on" id="autoIntro">
          <div class="tcsFive"><b>5</b><span>Level human + AI<br>service autonomy model</span></div>
        </div>
        <div class="autonomyShowcase" id="autoShowcase" inert>
          <div class="orbitHub" id="orbitHub" aria-label="Circular showcase of five Human and AI levels">
            <div class="orbitTrack outer" aria-hidden="true"></div>
            <div class="orbitTrack inner" aria-hidden="true"></div>
            <div class="orbitCore" aria-hidden="true">
              <img src="assets/images/brand/mark.svg" alt="">
              <span>Human + AI</span>
            </div>
            ${levels
              .map(
                (lvl, i) => `
              <button type="button" class="orbitNode" data-index="${i}" aria-label="${i + 1}: ${lvl.title}">
                <img src="${lvl.image}" alt="">
                <span class="nodeNum">0${i + 1}</span>
              </button>`
              )
              .join('')}
          </div>
          <div class="autonomyBeat" id="autoBeat" aria-live="polite">
            <div class="beatStep"></div>
            <h2 class="beatTitle"></h2>
            <p class="beatDesc"></p>
            <div class="beatPips" role="group" aria-label="Five levels of Human and AI">
              ${levels
                .map((lvl, i) => `<button type="button" class="pip" aria-label="${i + 1}: ${lvl.title}"><span></span></button>`)
                .join('')}
            </div>
          </div>
        </div>
      </div>`;
    film.querySelectorAll('.pip, .orbitNode').forEach((btn) => {
      const idx = Number(btn.dataset.index ?? Array.from(btn.parentElement.children).indexOf(btn));
      btn.addEventListener('click', () => chooseLevel(idx));
    });
  } else {
    film.innerHTML = logoScene;
  }

  film.setAttribute('aria-hidden', chapterIndex === 1 ? 'false' : 'true');

  if (manual) {
    paused = preferStill.matches ? true : false;
    sync();
  }

  if (chapterIndex === 1 && paused) elapsed = duration * AUTONOMY_INTRO_SHARE;

  if (!paused) {
    $('#intro').animate(
      [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
      { duration: 620, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
    film.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 520, easing: 'ease-out' });
  }

  render();
}

function animateStory() {
  if (current === 2) return;

  if (current === 0) {
    const position = (elapsed * pillars.length) / duration;
    const active = Math.min(pillars.length - 1, Math.floor(position));
    const rate = Math.min(1, (position - active) * 4);
    const offset = active === 0 ? 0 : active - 1 + rate * rate * (3 - 2 * rate);
    const tiles = film.querySelectorAll('.tile');
    if (!tiles.length) return;

    const radius = tiles[0].offsetHeight * 0.72;
    tiles.forEach((tile, k) => {
      const relative = ((k - offset + 7.5) % 5) - 2.5;
      tile.style.transform = `rotateX(${-72 * relative}deg) translateZ(${radius}px)`;
      tile.style.opacity = String(Math.max(0, 1 - Math.abs(relative) * 0.48));
    });
    activeIndex = active;
    return;
  }

  const prog = Math.min(1, elapsed / duration);
  const autoIntro = $('#autoIntro');
  const autoShowcase = $('#autoShowcase');
  const autoBeat = $('#autoBeat');
  const orbitHub = $('#orbitHub');
  const nodes = film.querySelectorAll('.orbitNode');
  const pips = film.querySelectorAll('.pip');

  if (prog < AUTONOMY_INTRO_SHARE) {
    if (activeIndex !== -1) {
      autoIntro.classList.add('on');
      autoShowcase.classList.remove('on');
      autoShowcase.inert = true;
      pips.forEach((p) => p.setAttribute('aria-pressed', 'false'));
      activeIndex = -1;
    }
    return;
  }

  const bodyProg = (prog - AUTONOMY_INTRO_SHARE) / (1 - AUTONOMY_INTRO_SHARE);
  const j = Math.min(levels.length - 1, Math.floor(bodyProg * levels.length));

  // Smooth circular orbit rotation bringing the active node to 3 o'clock (0 rad)
  const targetAngle = -j * ((Math.PI * 2) / levels.length);
  if (paused) {
    orbitAngle = targetAngle;
  } else {
    orbitAngle += (targetAngle - orbitAngle) * 0.08;
  }

  if (orbitHub && nodes.length) {
    const compact = w <= 740;
    const radius = orbitHub.offsetWidth * (compact ? 0.41 : 0.43);

    nodes.forEach((node, k) => {
      const a = orbitAngle + k * ((Math.PI * 2) / levels.length);
      const x = Math.cos(a) * radius;
      const y = Math.sin(a) * radius;
      // Rightmost node (cos ≈ 1) gets spotlight focus
      const focus = Math.max(0, (Math.cos(a) + 1) * 0.5);
      const scale = k === j ? 1.18 : 0.72 + focus * 0.16;
      node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      node.style.zIndex = String(k === j ? 4 : Math.round(focus * 3));
      node.setAttribute('aria-pressed', String(k === j));
    });
  }

  if (j !== activeIndex) {
    autoIntro.classList.remove('on');
    autoShowcase.classList.add('on');
    autoShowcase.inert = false;
    $('.beatStep').textContent = `0${j + 1} / 0${levels.length}`;
    $('.beatTitle').textContent = levels[j].title;
    $('.beatDesc').textContent = levels[j].description;

    if (!paused) {
      autoBeat.animate(
        [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 560, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      );
    }

    pips.forEach((p, k) => {
      p.setAttribute('aria-pressed', String(k === j));
      p.classList.toggle('done', k < j);
    });
    activeIndex = j;
  }
}

/* --------------------------------------------------------------------------
   Canvas Renderers
   -------------------------------------------------------------------------- */
function renderBlueprintGrid() {
  const horizon = h * 0.34;
  const vpX = w * 0.5;
  const fov = Math.max(360, w * 0.32);
  const planeY = h * 0.38;
  const depth = 1600;
  const drift = (worldTime * 58) % 160;
  const maxX = 2600;

  // Deep oceanic backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#0e5c9e');
  bg.addColorStop(0.28, '#0a4b84');
  bg.addColorStop(0.52, '#06315b');
  bg.addColorStop(1, '#02152b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Soft horizon glow
  const hGlow = ctx.createRadialGradient(vpX, horizon, 20, vpX, horizon, w * 0.68);
  hGlow.addColorStop(0, 'rgba(72, 188, 248, 0.34)');
  hGlow.addColorStop(0.5, 'rgba(28, 118, 186, 0.14)');
  hGlow.addColorStop(1, 'rgba(2, 21, 43, 0)');
  ctx.fillStyle = hGlow;
  ctx.fillRect(0, 0, w, h);

  const project = (gx, gz) => {
    const s = fov / (gz + fov);
    return { x: vpX + gx * s, y: horizon + planeY * s, s };
  };

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, horizon - 10, w, h - horizon + 10);
  ctx.clip();

  // Receding vertical grid lines
  for (let c = -12; c <= 12; c++) {
    const gx = c * 160;
    const isMajor = c % 3 === 0;
    const pNear = project(gx, 20);
    const pFar = project(gx, depth);
    const grad = ctx.createLinearGradient(pFar.x, pFar.y, pNear.x, pNear.y);
    grad.addColorStop(0, 'rgba(120, 214, 255, 0)');
    grad.addColorStop(0.35, isMajor ? 'rgba(165, 232, 255, 0.32)' : 'rgba(110, 198, 255, 0.14)');
    grad.addColorStop(1, isMajor ? 'rgba(190, 238, 255, 0.46)' : 'rgba(120, 206, 255, 0.2)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = isMajor ? 1.25 : 0.75;
    ctx.beginPath();
    ctx.moveTo(pFar.x, pFar.y);
    ctx.lineTo(pNear.x, pNear.y);
    ctx.stroke();
  }

  // Scrolling horizontal grid lines & luminous intersection crosses
  for (let r = 0; r <= 10; r++) {
    const gz = ((r * 160 - drift) + depth) % depth;
    if (gz < 15) continue;
    const isMajor = r % 3 === 0;
    const fade = Math.min(1, Math.max(0, (1 - gz / depth) * 1.4));
    const pl = project(-maxX, gz);
    const pr = project(maxX, gz);

    ctx.strokeStyle = isMajor
      ? `rgba(168, 232, 255, ${fade * 0.38})`
      : `rgba(105, 196, 255, ${fade * 0.16})`;
    ctx.lineWidth = isMajor ? 1.15 : 0.7;
    ctx.beginPath();
    ctx.moveTo(pl.x, pl.y);
    ctx.lineTo(pr.x, pr.y);
    ctx.stroke();

    if (isMajor) {
      for (let c = -9; c <= 9; c += 3) {
        const pt = project(c * 160, gz);
        if (pt.x < -40 || pt.x > w + 40) continue;
        const pulse = 0.65 + 0.35 * Math.sin(worldTime * 1.8 + c * 0.9 + r * 1.3);
        const rad = Math.max(10, pt.s * 34) * pulse;
        const glow = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, rad);
        glow.addColorStop(0, `rgba(220, 248, 255, ${fade * 0.82 * pulse})`);
        glow.addColorStop(0.3, `rgba(110, 218, 255, ${fade * 0.32 * pulse})`);
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
        ctx.fill();

        const arm = rad * 0.9;
        ctx.strokeStyle = `rgba(235, 250, 255, ${fade * 0.6 * pulse})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pt.x - arm, pt.y);
        ctx.lineTo(pt.x + arm, pt.y);
        ctx.moveTo(pt.x, pt.y - arm * 0.45);
        ctx.lineTo(pt.x, pt.y + arm * 0.45);
        ctx.stroke();
      }
    }
  }
  ctx.restore();

  // Horizon mist fade
  const mist = ctx.createLinearGradient(0, horizon - 20, 0, horizon + h * 0.22);
  mist.addColorStop(0, 'rgba(10, 75, 132, 1)');
  mist.addColorStop(0.35, 'rgba(10, 75, 132, 0.52)');
  mist.addColorStop(1, 'rgba(10, 75, 132, 0)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, horizon - 20, w, h * 0.22 + 20);

  // Subtle edge vignette
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.48, Math.min(w, h) * 0.18, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
  vig.addColorStop(0, 'rgba(0, 18, 40, 0)');
  vig.addColorStop(1, 'rgba(1, 10, 24, 0.46)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
}

function renderRibbonWaves(t, compact) {
  const lineGrad = ctx.createLinearGradient(0, 0, w, 0);
  lineGrad.addColorStop(0, '#247bff00');
  lineGrad.addColorStop(compact ? 0.12 : 0.35, '#208bff44');
  lineGrad.addColorStop(0.6, '#22cfff');
  lineGrad.addColorStop(0.85, '#6dfff1');
  lineGrad.addColorStop(1, '#9ae469');

  const waveY = (x, a) => {
    const bend = Math.sin(6 * x + 2 * t + a * 0.75);
    const wave = Math.sin(10 * x - 3 * t + a * 0.9);
    return (compact ? 118 : h * 0.5) + (compact ? 130 : h) * ((0.74 - x) * 0.84 + 0.18 * bend + 0.056 * wave + 0.13 * a * Math.cos(5 * x + t));
  };

  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i <= 42; i++) {
    const a = i / 21 - 1;
    ctx.beginPath();
    for (let n = 0; n <= 110; n++) {
      ctx.lineTo((w * n) / 110, waveY(n / 110, a));
    }
    ctx.strokeStyle = i === 20 ? '#a1f4e2' : lineGrad;
    ctx.lineWidth = i === 20 ? 3 : i % 14 === 0 ? 1.6 : 0.65;
    ctx.globalAlpha = i === 20 ? 0.96 : i % 14 === 0 ? 0.56 : 0.21;
    ctx.stroke();

    const px = (i * 0.381966 + t / Math.PI + 1) % 1;
    const py = waveY(px, a);
    ctx.globalAlpha = px < 0.36 && !compact ? 0.1 : 0.85;
    ctx.fillStyle = '#b9ffff';
    ctx.beginPath();
    ctx.arc(px * w, py, i % 5 === 0 ? 1.9 : 0.9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
}

/* --------------------------------------------------------------------------
   Render Loop & Playback Controls
   -------------------------------------------------------------------------- */
function resizeFilm() {
  w = hero.clientWidth;
  h = hero.clientHeight;
  document.documentElement.style.setProperty('--banner', `${h}px`);
  const scale = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  render();
}

function render() {
  if (!w) return;
  const t = ((current + elapsed / duration) * Math.PI * 2) / 3;
  const compact = w <= 740;

  ctx.clearRect(0, 0, w, h);
  animateStory();

  if (current === 1) {
    renderBlueprintGrid();
  } else {
    renderRibbonWaves(t, compact);
  }

  $('.track div').style.transform = `scaleX(${(chapterPosition + elapsed / duration) / chapterOrder.length})`;
}

function tick(now) {
  frame = 0;
  if (paused || !visible || document.hidden) return;
  const dt = lastTime ? Math.min(now - lastTime, 64) : 16;
  lastTime = now;
  elapsed += dt;
  worldTime += dt * 0.001;

  if (elapsed >= duration) {
    slide(1);
  } else {
    render();
  }
  frame = requestAnimationFrame(tick);
}

function sync() {
  const stop = paused || !visible || document.hidden;
  hero.classList.toggle('paused', stop);
  $('#play').classList.toggle('stopped', paused);
  $('#play').setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
  $('#intro').setAttribute('aria-live', paused ? 'polite' : 'off');

  hero.getAnimations({ subtree: true }).forEach((anim) => {
    if (anim instanceof CSSTransition) return;
    if (stop && !(anim instanceof CSSAnimation)) {
      anim.finish();
      return;
    }
    stop ? anim.pause() : anim.play();
  });

  cancelAnimationFrame(frame);
  lastTime = 0;
  if (!stop) {
    frame = requestAnimationFrame(tick);
  }
}

/* --------------------------------------------------------------------------
   Event Listeners & Bootstrap
   -------------------------------------------------------------------------- */
$('#play').addEventListener('click', () => {
  paused = !paused;
  sync();
});

hero.addEventListener('focusin', (e) => {
  if (e.target.closest('#intro, .autonomyShowcase')) {
    paused = true;
    sync();
  }
});

preferStill.addEventListener('change', () => {
  paused = preferStill.matches;
  sync();
});

new ResizeObserver(resizeFilm).observe(hero);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  sync();
}).observe(hero);
document.addEventListener('visibilitychange', sync);

slide(0);
resizeFilm();
sync();
