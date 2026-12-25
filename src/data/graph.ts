// Hero graph, computed at build time from the real project data.
// Every node has two positions: in a layered network (tools feed projects) and
// in a force-directed knowledge graph. The browser only interpolates.
import { projects } from './projects';

export interface GraphData {
  nodes: { l: string; p: 0 | 1; id?: string; n: [number, number]; s: [number, number] }[];
  /** Relations "project uses tool". */
  links: [number, number][];
  /** Dense connections between neighbouring layers. */
  dense: [number, number][];
}

const round = (v: number) => Math.round(v * 1000) / 1000;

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

  return {
    nodes: labels.map((l, i) => ({
      l,
      p: i >= T ? 1 : 0,
      ...(i >= T ? { id: projects[i - T].id } : {}),
      n: [round(neural[i][0]), round(neural[i][1])],
      s: [round((pos[i][0] - x0) / (x1 - x0)), round((pos[i][1] - y0) / (y1 - y0))],
    })),
    links,
    dense,
  };
}
