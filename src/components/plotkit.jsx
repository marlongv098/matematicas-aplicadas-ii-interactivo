import { sample } from './Plot.jsx';
import { T } from './Tex.jsx';

export const fx = (v, d = 3) => (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d);
export const Readout = ({ items }) => (
  <dl className="readout">{items.map(([k, v]) => <div key={k}><dt><T>{k}</T></dt><dd>{v}</dd></div>)}</dl>
);
/** Región entre f y g (por defecto el eje) en [a,b]. */
export const Area = ({ s, f, g = () => 0, a, b, cls = '' }) => (b <= a ? null
  : <path className={`area ${cls}`} d={`${s.path([...sample(f, a, b, 90), ...sample(g, a, b, 90).reverse()])}Z`} />);
export const Curve = ({ s, f, a, b, cls = '' }) => <path className={`curve ${cls}`} d={s.path(sample(f, a, b))} />;
export const Poly = ({ s, pts, cls = 'curve' }) => <path className={cls} d={s.path(pts)} />;
export const Dot = ({ s, x, y, r = 5, cls = '' }) => <circle className={`dot ${cls}`} cx={s.sx(x)} cy={s.sy(y)} r={r} />;
export const Lbl = ({ s, x, y, dx = 0, dy = 0, anchor = 'middle', cls = '', children }) => (
  <text className={`lbl ${cls}`} x={s.sx(x) + dx} y={s.sy(y) + dy} textAnchor={anchor}>{children}</text>
);
/** Corta una trayectoria cuando sale del rango visible. */
export const clip = (pts, lo, hi) => {
  const end = pts.findIndex(([, v]) => !(v >= lo && v <= hi));
  return end < 0 ? pts : pts.slice(0, end);
};
export function Field({ f, x, y, s, nx = 18, ny = 12 }) {
  const out = [];
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const t = x[0] + ((i + 0.5) * (x[1] - x[0])) / nx, u = y[0] + ((j + 0.5) * (y[1] - y[0])) / ny;
    const dx = s.sx(t + 1) - s.sx(t), dy = s.sy(u + f(t, u)) - s.sy(u);
    const k = 9 / Math.hypot(dx, dy);
    out.push(<line key={`${i}-${j}`} className="field" x1={s.sx(t) - dx * k} y1={s.sy(u) - dy * k} x2={s.sx(t) + dx * k} y2={s.sy(u) + dy * k} />);
  }
  return out;
}
