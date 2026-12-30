const W = 640, P = 40;

const ticks = (a, b, n = 6) => {
  const raw = (b - a) / n;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => s >= raw);
  const out = [];
  for (let v = Math.ceil(a / step) * step; v <= b + 1e-9; v += step) out.push(Number(v.toFixed(6)));
  return out;
};

/** Plano cartesiano SVG. `children` recibe las escalas {sx, sy, path}. */
export default function Plot({ x, y, label, xl, yl, h: H = 360, children, onPick, bare }) {
  const sx = (v) => P + ((v - x[0]) / (x[1] - x[0])) * (W - P - 12);
  const sy = (v) => H - P + 12 - ((v - y[0]) / (y[1] - y[0])) * (H - P);
  const path = (pts) => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${sx(a).toFixed(2)},${sy(b).toFixed(2)}`).join('');
  const pick = onPick && ((e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * W;
    const py = ((e.clientY - box.top) / box.height) * H;
    onPick(x[0] + ((px - P) / (W - P - 12)) * (x[1] - x[0]), y[0] + ((H - P + 12 - py) / (H - P)) * (y[1] - y[0]));
  });
  return (
    <svg className={`plot${onPick ? ' pickable' : ''}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} onClick={pick}>
      {!bare && ticks(...x).map((v) => (
        <g key={`x${v}`}><line className="grid" x1={sx(v)} x2={sx(v)} y1={sy(y[0])} y2={sy(y[1])} /><text x={sx(v)} y={H - 10} textAnchor="middle">{v}</text></g>
      ))}
      {!bare && ticks(...y, H < 300 ? 4 : 6).map((v) => (
        <g key={`y${v}`}><line className="grid" x1={sx(x[0])} x2={sx(x[1])} y1={sy(v)} y2={sy(v)} /><text x={P - 6} y={sy(v) + 4} textAnchor="end">{v}</text></g>
      ))}
      {!bare && y[0] <= 0 && y[1] >= 0 && <line className="axis" x1={sx(x[0])} x2={sx(x[1])} y1={sy(0)} y2={sy(0)} />}
      {children({ sx, sy, path })}
      {xl && <text className="ax" x={W - 14} y={H - P + 4} textAnchor="end">{xl}</text>}
      {yl && <text className="ax" x={P + 8} y={28}>{yl}</text>}
    </svg>
  );
}

export const sample = (f, a, b, n = 160) => Array.from({ length: n + 1 }, (_, i) => {
  const t = a + ((b - a) * i) / n;
  return [t, f(t)];
});
