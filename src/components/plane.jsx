import Plot from './Plot.jsx';

/** Plano con la misma escala en ambos ejes: ángulos y longitudes se ven sin deformar. */
export const Plane = ({ x, y, ...rest }) => <Plot x={x} y={y} h={40 + (588 * (y[1] - y[0])) / (x[1] - x[0])} {...rest} />;

export function Arrow({ s, from = [0, 0], to, cls = 'a', name, thin, dash, dx = 0, dy = 0 }) {
  const [x1, y1, x2, y2] = [s.sx(from[0]), s.sy(from[1]), s.sx(to[0]), s.sy(to[1])];
  const L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1) return null;
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, H = Math.min(13, L * 0.6), w = H * 0.45;
  const bx = x2 - ux * H, by = y2 - uy * H;
  return (
    <g className={`vec ${cls}${thin ? ' thin' : ''}`}>
      <line x1={x1} y1={y1} x2={bx} y2={by} strokeDasharray={dash ? '6 5' : undefined} />
      <path d={`M${x2},${y2}L${bx - uy * w},${by + ux * w}L${bx + uy * w},${by - ux * w}Z`} />
      {name && <text className={`lbl ${cls}`} x={(x1 + x2) / 2 + uy * 16 + dx} y={(y1 + y2) / 2 - ux * 16 + 5 + dy} textAnchor="middle">{name}</text>}
    </g>
  );
}

/** Malla del plano transformada por la matriz A. */
export const Grid = ({ s, A, n = 6, cls = '' }) => {
  const P = (x, y) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
  return Array.from({ length: 2 * n + 1 }, (_, i) => i - n).flatMap((k) => [
    <path key={`u${k}`} className={`mesh ${cls}`} d={s.path([P(k, -n), P(k, n)])} />,
    <path key={`v${k}`} className={`mesh ${cls}`} d={s.path([P(-n, k), P(n, k)])} />,
  ]);
};
export const Shape = ({ s, pts, cls = '' }) => <path className={`area line ${cls}`} d={`${s.path(pts)}Z`} />;

/** Matriz en HTML. `hi(i,j)` devuelve una clase; `onCell(i,j)` la hace interactiva. */
export const Mat = ({ rows, name, hi = () => '', onCell, bar, labels }) => (
  <div className="mat-wrap">
    {name && <b className="mat-name">{name}</b>}
    <table className="mat">
      {labels && <thead><tr><th />{labels.map((l) => <th key={l}>{l}</th>)}</tr></thead>}
      <tbody>{rows.map((f, i) => (
        <tr key={i}>{labels && <th>{labels[i]}</th>}{f.map((v, j) => (
          <td key={j} className={`${hi(i, j) || ''}${bar === j ? ' bar' : ''}`}>
            {onCell ? <button onClick={() => onCell(i, j)} aria-label={`fila ${i + 1}, columna ${j + 1}: ${v}`}>{v}</button> : v}
          </td>
        ))}</tr>
      ))}</tbody>
    </table>
  </div>
);

export const Pick = ({ label, options, value, onChange }) => (
  <div className="pick" role="group" aria-label={label}><span>{label}</span>
    {options.map(([v, t]) => <button key={v} aria-pressed={v === value} onClick={() => onChange(v)}>{t}</button>)}
  </div>
);
