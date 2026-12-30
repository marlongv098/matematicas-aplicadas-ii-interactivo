import { useRef, useState } from 'react';
import { contour } from '../lib/multi.js';

const W = 640, D = Math.PI / 180;
const TONE = { a: '--accent', b: '--alt', c: '--third', k: '--soft' };

/**
 * Escena 3D en SVG: se proyecta, se ordena por profundidad y se pinta de atrás hacia adelante.
 * surfaces: {f:(u,v)=>[x,y,z], u:[a,b], v:[a,b], n:[nu,nv], tone, op}
 * lines: {pts, tone, w, dash}  ·  dots: {p, tone, r}  ·  labels: {p, t, tone}  ·  arrows: {from, to, tone}
 */
export default function Space({ surfaces = [], lines = [], dots = [], labels = [], arrows = [], az = 30, el = 22, R = 3, H = 400, zs = 1, cz = 0, axes = R * 0.95, names = ['x', 'y', 'z'], label }) {
  const [off, setOff] = useState([0, 0]);
  const drag = useRef(null);
  const A = (az + off[0]) * D, e = Math.max(-89, Math.min(89, el + off[1])) * D;
  const [ca, sa, ce, se] = [Math.cos(A), Math.sin(A), Math.cos(e), Math.sin(e)];
  const k = H / (2.15 * R);
  const P = ([x, y, z]) => { const X = x * ca - y * sa, Y = x * sa + y * ca, Z = (z - cz) * zs; return [W / 2 + X * k, H / 2 - (Z * ce + Y * se) * k, Y * ce - Z * se]; };
  const items = [];
  surfaces.forEach(({ f, u, v, n = [20, 20], tone = 'a', op = 0.9 }, si) => {
    const G = Array.from({ length: n[0] + 1 }, (_, i) => Array.from({ length: n[1] + 1 }, (_, j) => P(f(u[0] + ((u[1] - u[0]) * i) / n[0], v[0] + ((v[1] - v[0]) * j) / n[1]))));
    for (let i = 0; i < n[0]; i++) for (let j = 0; j < n[1]; j++) {
      const q = [G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1]];
      const a = q[2].map((t, m) => t - q[0][m]), b = q[3].map((t, m) => t - q[1][m]);
      // la profundidad ya está en unidades del modelo: se lleva a píxeles para la normal
      const N = [a[1] * b[2] * k - a[2] * k * b[1], a[2] * k * b[0] - a[0] * b[2] * k, a[0] * b[1] - a[1] * b[0]];
      const L = Math.hypot(...N);
      if (!(L > 1e-6)) continue;
      const lit = Math.abs(N[0] * -0.35 + N[1] * -0.6 + N[2] * 0.72) / L;
      const c = `color-mix(in srgb, var(${TONE[tone]}) ${Math.round(88 - 58 * lit)}%, var(--paper))`;
      items.push([(q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4, <path key={`s${si}-${i}-${j}`} d={`M${q.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('L')}Z`} style={{ fill: c, stroke: c, opacity: op }} strokeWidth="0.7" />]);
    }
  });
  const seg = (pts, tone, w, dash, key, bias = 0.06) => pts.slice(1).forEach((p, i) => {
    const a = P(pts[i]), b = P(p);
    items.push([(a[2] + b[2]) / 2 - bias * R, <line key={`${key}-${i}`} x1={a[0].toFixed(1)} y1={a[1].toFixed(1)} x2={b[0].toFixed(1)} y2={b[1].toFixed(1)} style={{ stroke: `var(${TONE[tone]})` }} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '5 4' : undefined} />]);
  });
  const cut = (a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => a.map((v, m) => v + ((b[m] - v) * i) / n));
  if (axes) [[axes, 0, 0], [0, axes, 0], [0, 0, axes / zs]].forEach((t, i) => seg(cut([0, 0, 0].map((v, m) => (m === 2 && i === 2 ? 0 : v)), t), 'k', 1.3, false, `ax${i}`, 0));
  lines.forEach((l, i) => seg(l.pts, l.tone ?? 'b', l.w ?? 3, l.dash, `l${i}`));
  arrows.forEach((r, i) => {
    seg(cut(r.from, r.to, 6), r.tone ?? 'b', 3.4, false, `r${i}`, 0.1);
    const a = P(r.from), b = P(r.to), L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (L < 4) return;
    const [ux, uy] = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    items.push([b[2] - 0.12 * R, <path key={`h${i}`} d={`M${b[0] + ux * 6},${b[1] + uy * 6}L${b[0] - ux * 8 - uy * 6},${b[1] - uy * 8 + ux * 6}L${b[0] - ux * 8 + uy * 6},${b[1] - uy * 8 - ux * 6}Z`} style={{ fill: `var(${TONE[r.tone ?? 'b']})` }} />]);
  });
  dots.forEach((d, i) => { const p = P(d.p); items.push([p[2] - 0.14 * R, <circle key={`d${i}`} cx={p[0]} cy={p[1]} r={d.r ?? 6} style={{ fill: `var(${TONE[d.tone ?? 'b']})` }} />]); });
  items.sort((a, b) => b[0] - a[0]);
  const text = [...labels, ...(axes ? names.map((t, i) => ({ p: [0, 1, 2].map((m) => (m === i ? (i === 2 ? (axes * 1.08) / zs : axes * 1.08) : 0)), t, ax: true })) : [])];
  const turn = (dx, dy) => setOff(([a, b]) => [a + dx, Math.max(-85 - el, Math.min(85 - el, b + dy))]);
  const key = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] };
  return (
    <svg className="plot space" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${label}. Figura 3D: gira con las flechas del teclado.`} tabIndex={0}
      onKeyDown={(ev) => { if (key[ev.key]) { ev.preventDefault(); turn(...key[ev.key]); } }}
      onPointerDown={(ev) => { drag.current = [ev.clientX, ev.clientY]; ev.currentTarget.setPointerCapture(ev.pointerId); }}
      onPointerMove={(ev) => { if (!drag.current) return; turn(-(ev.clientX - drag.current[0]) * 0.5, (ev.clientY - drag.current[1]) * 0.4); drag.current = [ev.clientX, ev.clientY]; }}
      onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
      {items.map((i) => i[1])}
      {text.map((l, i) => { const p = P(l.p); return <text key={i} className={l.ax ? 'ax' : `lbl ${l.tone ?? ''}`} x={p[0] + (l.dx ?? 0)} y={p[1] + (l.dy ?? 0) + 4} textAnchor="middle">{l.t}</text>; })}
      <text x={W - 12} y={H - 10} textAnchor="end" className="turn">⟲ arrastra para girar</text>
    </svg>
  );
}

/** Curvas de nivel sobre un Plot: s son sus escalas. */
export const Contours = ({ s, f, x, y, levels, n = 56, cls = '' }) => levels.map((c) => (
  <path key={c} className={`level ${cls}`} d={contour(f, x, y, c, n).map(([a, b]) => `M${s.sx(a[0]).toFixed(1)},${s.sy(a[1]).toFixed(1)}L${s.sx(b[0]).toFixed(1)},${s.sy(b[1]).toFixed(1)}`).join('')} />
));
/** Fondo coloreado por el valor de f. */
export const Heat = ({ s, f, x, y, lo, hi, n = 30 }) => {
  const dx = (x[1] - x[0]) / n, dy = (y[1] - y[0]) / n, out = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const t = Math.max(0, Math.min(1, (f(x[0] + (i + 0.5) * dx, y[0] + (j + 0.5) * dy) - lo) / (hi - lo)));
    out.push(<rect key={`${i}-${j}`} x={s.sx(x[0] + i * dx)} y={s.sy(y[0] + (j + 1) * dy)} width={s.sx(dx) - s.sx(0)} height={s.sy(0) - s.sy(dy)} shapeRendering="crispEdges" style={{ fill: 'var(--alt)', opacity: 0.04 + 0.6 * t }} />);
  }
  return out;
};
export const graph = (f, x, y, n = [22, 22], extra = {}) => ({ f: (u, v) => [u, v, f(u, v)], u: x, v: y, n, ...extra });
