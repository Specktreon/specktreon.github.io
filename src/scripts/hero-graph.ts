// Hero background: one set of nodes that morphs between a neural network and a
// knowledge graph. Plain canvas, no library. Stops when off screen or paused.
import type { GraphData } from '../data/graph';

type Mode = 'neural' | 'symbolic';

const HOLD = 6500; // ms spent in each layout
const MORPH = 2200; // ms to move from one to the other
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function parse(color: string): [number, number, number] {
  const h = color.trim().replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

export function initHeroGraph(hero: HTMLElement) {
  const canvas = hero.querySelector<HTMLCanvasElement>('canvas')!;
  const stage = hero.querySelector<HTMLElement>('[data-stage]')!;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const data = JSON.parse(canvas.dataset.graph!) as GraphData;
  const modeButtons = [...hero.querySelectorAll<HTMLButtonElement>('[data-mode]')];
  const pauseButton = hero.querySelector<HTMLButtonElement>('[data-pause]')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  let w = 0;
  let h = 0;
  let box = { x: 0, y: 0, w: 0, h: 0 };
  let small = false;
  let compact = false; // too little room for the tool labels
  let coral = [255, 148, 104];
  let teal = [92, 224, 198];
  let ink = [232, 238, 240];
  let paper = [11, 16, 22];

  let target: Mode = 'neural';
  let from = 0;
  let phase = 0; // 0 = neural, 1 = symbolic
  let changedAt = performance.now();
  let auto = true;
  let paused = reduced.matches;
  let visible = true;
  let frame = 0;
  let last = 0;
  const mouse = { x: -9999, y: -9999 };
  const glow = data.nodes.map(() => 0);
  const xy = data.nodes.map(() => [0, 0]);
  const near = data.nodes.map((_, i) =>
    data.links.filter((l) => l.includes(i)).map(([a, b]) => (a === i ? b : a)),
  );
  // A few signals travelling along the connections.
  const pulses = Array.from({ length: 14 }, (_, i) => ({ edge: (i * 37) % data.dense.length, t: (i * 0.137) % 1 }));

  function readColors() {
    const css = getComputedStyle(document.documentElement);
    coral = parse(css.getPropertyValue('--coral'));
    teal = parse(css.getPropertyValue('--teal'));
    ink = parse(css.getPropertyValue('--ink'));
    paper = parse(css.getPropertyValue('--paper'));
  }

  function resize() {
    const r = hero.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    small = r.width < 760;
    w = r.width;
    h = r.height;
    const dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    const px = small ? 34 : 56;
    const py = small ? 18 : 40;
    const bh = s.height - py * 2;
    const bw = Math.min(s.width - px * 2, bh * 1.25); // keeps the graph readable on wide, short stages
    box = { x: s.left - r.left + (s.width - bw) / 2, y: s.top - r.top + py, w: bw, h: bh };
    compact = bh < 460;
  }

  const rgba = (c: number[], a: number) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

  /** One path for all the edges, then a second pass for those near the pointer. */
  function edges(set: [number, number][], color: number[], width: number, alpha: number, extra: number) {
    const c = ctx!;
    c.lineWidth = width;
    c.strokeStyle = rgba(color, alpha);
    c.beginPath();
    for (const [a, b] of set) {
      c.moveTo(xy[a][0], xy[a][1]);
      c.lineTo(xy[b][0], xy[b][1]);
    }
    c.stroke();
    for (const [a, b] of set) {
      const lit = Math.max(glow[a], glow[b]);
      if (lit < 0.03) continue;
      c.strokeStyle = rgba(color, lit * extra);
      c.beginPath();
      c.moveTo(xy[a][0], xy[a][1]);
      c.lineTo(xy[b][0], xy[b][1]);
      c.stroke();
    }
  }

  function draw(now: number) {
    const c = ctx!;
    const raw = Math.min(1, (now - changedAt) / MORPH);
    phase = mix(from, target === 'symbolic' ? 1 : 0, reduced.matches ? 1 : ease(raw));
    const main = [0, 1, 2].map((i) => mix(coral[i], teal[i], phase));
    c.clearRect(0, 0, w, h);

    data.nodes.forEach((n, i) => {
      const drift = paused ? 0 : small ? 2 : 4;
      let x = box.x + mix(n.n[0], n.s[0], phase) * box.w + Math.sin(now / 1900 + i * 1.7) * drift;
      let y = box.y + mix(n.n[1], n.s[1], phase) * box.h + Math.cos(now / 2300 + i * 2.3) * drift;
      const dx = mouse.x - x;
      const dy = mouse.y - y;
      const d = Math.hypot(dx, dy);
      const pull = Math.max(0, 1 - d / 130);
      x += dx * pull * 0.12;
      y += dy * pull * 0.12;
      glow[i] += (pull - glow[i]) * 0.14;
      xy[i][0] = x;
      xy[i][1] = y;
    });

    if (phase < 0.98) edges(data.dense, main, 1, 0.1 * (1 - phase), 0.45 * (1 - phase));
    if (phase > 0.02) edges(data.links, main, 1.25, 0.38 * phase, 0.6 * phase);

    if (!paused) {
      for (const p of pulses) {
        p.t += 0.011;
        if (p.t >= 1) {
          p.t = 0;
          p.edge = Math.floor(Math.random() * 1e6);
        }
        const set = phase < 0.5 ? data.dense : data.links;
        const [a, b] = set[p.edge % set.length];
        const x = mix(xy[a][0], xy[b][0], p.t);
        const y = mix(xy[a][1], xy[b][1], p.t);
        c.fillStyle = rgba(main, 0.95 * Math.sin(p.t * Math.PI));
        c.beginPath();
        c.arc(x, y, 2, 0, 7);
        c.fill();
      }
    }

    data.nodes.forEach((n, i) => {
      const [x, y] = xy[i];
      const r = (n.p ? (small ? 6 : 8) : small ? 3.5 : 4.5) + glow[i] * 4;
      if (n.p || glow[i] > 0.05) {
        c.fillStyle = rgba(main, 0.1 + glow[i] * 0.16);
        c.beginPath();
        c.arc(x, y, r * 2.3, 0, 7);
        c.fill();
      }
      // Circles (neurons) turn into rounded squares (entities).
      c.fillStyle = n.p ? rgba(main, 1) : rgba(paper, 1);
      c.strokeStyle = rgba(main, 1);
      c.lineWidth = 1.5;
      c.beginPath();
      c.roundRect(x - r, y - r, r * 2, r * 2, mix(r, r * 0.35, phase));
      c.fill();
      c.stroke();
    });

    // Labels belong to the knowledge graph; hovering reveals them any time.
    c.textAlign = 'center';
    data.nodes.forEach((n, i) => {
      const hot = Math.max(glow[i], ...near[i].map((j) => (glow[j] > 0.45 ? glow[j] * 0.9 : 0)));
      const base = n.p ? phase : compact ? 0 : phase * 0.72;
      const alpha = Math.max(base, small ? 0 : hot);
      if (alpha < 0.03) return;
      const size = n.p ? (small ? 12 : 14) : 12.5;
      c.font = `${n.p ? 650 : 450} ${size}px "Hanken Grotesk Variable", sans-serif`;
      const half = c.measureText(n.l).width / 2;
      const x = Math.min(Math.max(xy[i][0], half + 6), w - half - 6);
      const y = xy[i][1] + (n.d[compact ? 1 : 0] < 0 ? -(n.p ? 16 : 11) : n.p ? 27 : 20);
      c.lineWidth = 4;
      c.lineJoin = 'round';
      c.strokeStyle = rgba(paper, alpha * 0.85);
      c.strokeText(n.l, x, y);
      c.fillStyle = rgba(ink, alpha);
      c.fillText(n.l, x, y);
    });
  }

  function setMode(mode: Mode, now = performance.now()) {
    if (mode === target) return;
    from = phase;
    target = mode;
    changedAt = now;
    modeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
  }

  function loop(now: number) {
    frame = requestAnimationFrame(loop);
    if (small && now - last < 32) return; // about 30 fps on phones
    last = now;
    if (auto && now - changedAt > HOLD + MORPH) setMode(target === 'neural' ? 'symbolic' : 'neural', now);
    draw(now);
    if (paused && now - changedAt > MORPH + 100) stop(); // finish a requested morph, then rest
  }
  const start = () => {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  function setPaused(value: boolean) {
    paused = value;
    auto = !value;
    pauseButton.setAttribute('aria-label', value ? pauseButton.dataset.play! : pauseButton.dataset.pauseLabel!);
    document.documentElement.classList.toggle('is-paused', value);
    changedAt = performance.now() - MORPH;
    from = target === 'symbolic' ? 1 : 0;
    start();
  }

  modeButtons.forEach((b) =>
    b.addEventListener('click', () => {
      auto = false; // the visitor chose a view: keep it
      setMode(b.dataset.mode as Mode);
      start();
    }),
  );
  pauseButton.addEventListener('click', () => setPaused(!paused));

  if (matchMedia('(hover: hover)').matches) {
    hero.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      if (paused && !reduced.matches) start();
    });
    hero.addEventListener('pointerleave', () => {
      mouse.x = mouse.y = -9999;
    });
  }

  new ResizeObserver(() => {
    resize();
    draw(performance.now());
  }).observe(hero);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible ? start() : stop();
  }).observe(hero);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  document.addEventListener('themechange', () => {
    readColors();
    draw(performance.now());
  });
  reduced.addEventListener('change', () => setPaused(reduced.matches));

  readColors();
  resize();
  if (paused) {
    // Reduced motion: one still frame of the knowledge graph.
    target = 'symbolic';
    from = phase = 1;
    modeButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === 'symbolic')));
    setPaused(true);
  }
  document.fonts?.ready.then(() => draw(performance.now()));
  start();
}
