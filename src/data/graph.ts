// Hero graph, computed at build time from the real project data.
// Every node has two positions: in a layered network (tools feed projects) and
// in a force-directed knowledge graph. The browser only interpolates.
import { projects } from './projects';

export interface GraphData {
  /** l label, p project?, n neural and s symbolic position, d label side (-1 above, 1 below) on [desktop, phone]. */
  nodes: { l: string; p: 0 | 1; n: [number, number]; s: [number, number]; d: [number, number] }[];
  /** Relations "project uses tool". */
  links: [number, number][];
  /** Dense connections between neighbouring layers. */
  dense: [number, number][];
}

const round = (v: number) => Math.round(v * 1000) / 1000;

/** Puts each label above or below its node, wherever it covers less. */
function labelSides(unit: number[][], labels: string[], T: number, w: number, h: number, gap: number, projectsOnly: boolean) {
  type Box = [number, number, number, number];
  const at = unit.map(([x, y]) => [x * w, y * h]);
  const taken: Box[] = at.map(([x, y], i) => {
    const r = i >= T ? 10 : 6;
    return [x - r, y - r, x + r, y + r];
  });
  const side = labels.map(() => -1);
  const order = labels.map((_, i) => i).sort((a, b) => Number(b >= T) - Number(a >= T));
  for (const i of order) {
    if (projectsOnly && i < T) continue;
    const half = (labels[i].length * (i >= T ? 7.4 : 6.4)) / 2;
    const top = i >= T ? gap + 5 : gap;
    const boxes = [-1, 1].map((d): Box => {
      const y = at[i][1] + d * top;
      return d < 0 ? [at[i][0] - half, y - 12, at[i][0] + half, y + 2] : [at[i][0] - half, y, at[i][0] + half, y + 14];
    });
    const cost = boxes.map((b) =>
      taken.reduce((sum, o, j) => {
        if (j === i) return sum;
        const ox = Math.min(b[2], o[2]) - Math.max(b[0], o[0]);
        const oy = Math.min(b[3], o[3]) - Math.max(b[1], o[1]);
        return sum + (ox > 0 && oy > 0 ? ox * oy : 0);
      }, 0),
    );
    side[i] = cost[1] < cost[0] ? 1 : -1;
    taken.push(boxes[side[i] < 0 ? 0 : 1]);
  }
  return side;
}

export function buildGraph(): GraphData {
  const tools = [...new Set(projects.flatMap((p) => p.graph))];
  const labels = [...tools, ...projects.map((p) => p.short)];
  const T = tools.length;
  const N = labels.length;
  const links: [number, number][] = projects.flatMap((p, i) =>
    p.graph.map((g) => [T + i, tools.indexOf(g)] as [number, number]),
  );

  // Layered layout: three layers of tools, then the projects as outputs.
  const layers: number[][] = [[], [], []];
  tools.forEach((_, i) => layers[i % 3].push(i));
  layers.push(projects.map((_, i) => T + i));
  const neural: [number, number][] = new Array(N);
  layers.forEach((layer, c) =>
    layer.forEach((node, r) => {
      neural[node] = [c / (layers.length - 1), (r + 0.5) / layer.length];
    }),
  );
  const dense: [number, number][] = [];
  for (let c = 0; c < layers.length - 1; c++)
    for (const a of layers[c]) for (const b of layers[c + 1]) dense.push([a, b]);

  // Force-directed layout, deterministic start on a spiral.
  const pos = labels.map((_, i) => {
    const a = i * 2.399963;
    const r = 0.45 * Math.sqrt((i + 0.5) / N);
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
  const degree = labels.map((_, i) => links.filter((l) => l.includes(i)).length);
  for (let step = 0; step < 900; step++) {
    const heat = 0.03 * (1 - step / 900);
    const f = pos.map(() => [0, 0]);
    for (let i = 0; i < N; i++)
      for (let j = i + 1; j < N; j++) {
        const dx = pos[i][0] - pos[j][0];
        const dy = pos[i][1] - pos[j][1];
        const d2 = dx * dx + dy * dy + 1e-4;
        const k = 0.012 / d2;
        f[i][0] += dx * k;
        f[i][1] += dy * k;
        f[j][0] -= dx * k;
        f[j][1] -= dy * k;
      }
    for (const [a, b] of links) {
      const dx = pos[b][0] - pos[a][0];
      const dy = pos[b][1] - pos[a][1];
      const k = 3.2 / Math.sqrt(degree[b]);
      f[a][0] += dx * k * 0.5;
      f[a][1] += dy * k * 0.5;
      f[b][0] -= dx * k;
      f[b][1] -= dy * k;
    }
    pos.forEach((p, i) => {
      f[i][0] -= p[0] * 0.9;
      f[i][1] -= p[1] * 0.9;
      const m = Math.hypot(f[i][0], f[i][1]) || 1;
      const s = Math.min(heat, m * 0.02);
      p[0] += (f[i][0] / m) * s;
      p[1] += (f[i][1] / m) * s;
    });
  }
  const xs = pos.map((p) => p[0]);
  const ys = pos.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];

  const unit = pos.map((p) => [(p[0] - x0) / (x1 - x0), (p[1] - y0) / (y1 - y0)]);
  const desktop = labelSides(unit, labels, T, 500, 590, 11, false);
  const phone = labelSides(unit, labels, T, 282, 304, 8, true);

  return {
    nodes: labels.map((l, i) => ({
      l,
      p: i >= T ? 1 : 0,
      n: [round(neural[i][0]), round(neural[i][1])],
      s: [round(unit[i][0]), round(unit[i][1])],
      d: [desktop[i], phone[i]],
    })),
    links,
    dense,
  };
}
