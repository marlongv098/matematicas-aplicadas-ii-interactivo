import Figure from '../components/Figure.jsx';
import Plot, { sample } from '../components/Plot.jsx';
import { T } from '../components/Tex.jsx';
import { midpoint, trapezoid, simpson, eulerStep, rk4Step, solve } from '../lib/numeric.js';

const fx = (v, d = 4) => v.toFixed(d);
const Readout = ({ items }) => (
  <dl className="readout">{items.map(([k, v]) => <div key={k}><dt><T>{k}</T></dt><dd>{v}</dd></div>)}</dl>
);

/* 1.1 — acumulación */
export function TfcFigure() {
  const f = (t) => 2 + Math.sin(t) * 1.5;
  const F = (x) => 2 * x + 1.5 * (1 - Math.cos(x));
  return (
    <Figure title="Área acumulada y su derivada" tween={['x']}
      controls={[{ key: 'x', label: '$x$', min: 0.1, max: 6, step: 0.1 }]}
      steps={[
        { title: 'La tasa $f$', text: 'Arriba, $f(t)$: por ejemplo, potencia consumida.', state: { x: 1 } },
        { title: 'Acumula', text: 'El área sombreada es $F(x)=\\int_0^x f(t)\\,dt$; abajo se dibuja punto a punto.', state: { x: 3 } },
        { title: 'Deriva', text: 'La pendiente de la tangente a $F$ es igual a la altura $f(x)$.', state: { x: 4.7 } },
        { title: 'Evalúa', text: '$\\int_a^b f=F(b)-F(a)$.', state: { x: 6 } },
      ]}>
      {({ x }, set) => (
        <>
          <Plot x={[0, 6]} y={[0, 4]} label="Función f y área acumulada" onPick={(t) => set('x', Math.round(Math.min(6, Math.max(0.1, t)) * 10) / 10)}>
            {({ sx, sy, path }) => (<>
              <path className="area" d={`${path(sample(f, 0, x))}L${sx(x)},${sy(0)}L${sx(0)},${sy(0)}Z`} />
              <path className="curve" d={path(sample(f, 0, 6))} />
              <line className="guide" x1={sx(x)} x2={sx(x)} y1={sy(0)} y2={sy(f(x))} />
              <circle className="dot" cx={sx(x)} cy={sy(f(x))} r="5" />
            </>)}
          </Plot>
          <Plot x={[0, 6]} y={[0, 16]} label="Función acumulada F con su tangente">
            {({ sx, sy, path }) => (<>
              <path className="curve faint" d={path(sample(F, 0, 6))} />
              <path className="curve alt" d={path(sample(F, 0, x))} />
              <path className="guide solid" d={path([[x - 0.8, F(x) - 0.8 * f(x)], [x + 0.8, F(x) + 0.8 * f(x)]])} />
              <circle className="dot" cx={sx(x)} cy={sy(F(x))} r="5" />
            </>)}
          </Plot>
          <Readout items={[['$F(x)$', fx(F(x))], ["$F'(x)=f(x)$", fx(f(x))]]} />
        </>
      )}
    </Figure>
  );
}

/* 1.2 — cuadraturas */
const g = (x) => 1 + Math.exp(-((x - 1.2) ** 2)) * 2 + 0.5 * Math.sin(2 * x);
const EXACT = simpson(g, 0, 4, 4000);
const rules = {
  punto: { name: 'Punto medio', sym: 'M_n', fn: midpoint, order: 2 },
  trapecio: { name: 'Trapecio', sym: 'T_n', fn: trapezoid, order: 2 },
  simpson: { name: 'Simpson', sym: 'S_n', fn: simpson, order: 4 },
};

function Shapes({ rule, n, sx, sy, path }) {
  const h = 4 / n;
  if (rule === 'punto') {
    return Array.from({ length: n }, (_, i) => {
      const m = (i + 0.5) * h;
      return (<g key={i}><rect className="area box" x={sx(i * h)} width={sx((i + 1) * h) - sx(i * h)} y={sy(g(m))} height={sy(0) - sy(g(m))} />{n <= 24 && <circle className="dot" cx={sx(m)} cy={sy(g(m))} r="3.5" />}</g>);
    });
  }
  if (rule === 'trapecio') {
    return Array.from({ length: n }, (_, i) => (
      <path key={i} className="area box" d={`${path([[i * h, 0], [i * h, g(i * h)], [(i + 1) * h, g((i + 1) * h)], [(i + 1) * h, 0]])}Z`} />
    ));
  }
  return Array.from({ length: n / 2 }, (_, i) => {
    const x0 = 2 * i * h, x1 = x0 + h, x2 = x1 + h;
    const q = (x) => (g(x0) * (x - x1) * (x - x2)) / (2 * h * h) - (g(x1) * (x - x0) * (x - x2)) / (h * h) + (g(x2) * (x - x0) * (x - x1)) / (2 * h * h);
    return <path key={i} className={`area box${i % 2 ? ' alt' : ''}`} d={`${path([[x0, 0], ...sample(q, x0, x2, 30), [x2, 0]])}Z`} />;
  });
}

export function QuadratureFigure({ rule: initial = 'punto', compare = false }) {
  const texts = {
    punto: 'Rectángulos con la altura tomada en el centro.',
    trapecio: 'Los extremos se unen con rectas.',
    simpson: 'Cada par de subintervalos se ajusta con una parábola.',
  };
  const steps = [
    { title: 'Pocos tramos', text: texts[initial], state: { n: 2, rule: initial } },
    { title: 'Duplica $n$', text: 'Observa cómo cambia el error al pasar de 2 a 4.', state: { n: 4 } },
    { title: 'Otra vez', text: `El error se divide aproximadamente por ${2 ** rules[initial].order} cada vez que $n$ se duplica (para $n$ grande).`, state: { n: 8 } },
    { title: 'Refina', text: 'Compara la aproximación con el valor de referencia.', state: { n: 32 } },
  ];
  return (
    <Figure title={compare ? 'Compara las tres reglas' : rules[initial].name} steps={steps}
      controls={[{ key: 'n', label: '$n$', min: 2, max: 40, step: 2 }]}>
      {({ n, rule }, set) => {
        const value = rules[rule].fn(g, 0, 4, n);
        return (<>
          {compare && (
            <div className="tabs" role="group" aria-label="Regla">
              {Object.entries(rules).map(([k, r]) => <button key={k} aria-pressed={k === rule} onClick={() => set('rule', k)}>{r.name}</button>)}
            </div>
          )}
          <Plot x={[0, 4]} y={[0, 4]} label={`Aproximación por ${rules[rule].name} con n igual a ${n}`}>
            {(s) => (<><Shapes rule={rule} n={n} {...s} /><path className="curve" d={s.path(sample(g, 0, 4))} /></>)}
          </Plot>
          <Readout items={[[`$${rules[rule].sym}$`, fx(value, 6)], ['Referencia', fx(EXACT, 6)], ['Error', Math.abs(value - EXACT).toExponential(2)]]} />
        </>);
      }}
    </Figure>
  );
}

/* 1.3 — sólido de revolución */
export function RevolutionFigure() {
  const r = (x) => 0.4 + Math.sqrt(x) * 0.7;
  const V = (n) => midpoint((x) => Math.PI * r(x) ** 2, 0, 4, n);
  return (
    <Figure title="Volumen por discos" controls={[{ key: 'n', label: 'discos', min: 1, max: 40 }]}
      steps={[
        { title: 'El perfil', text: 'El contorno $r(x)$ gira alrededor del eje.', state: { n: 1 } },
        { title: 'Rebana', text: 'Cada disco aporta $\\pi r(\\bar x_i)^2\\Delta x$.', state: { n: 6 } },
        { title: 'Límite', text: '$V=\\pi\\int_a^b r(x)^2\\,dx$.', state: { n: 40 } },
      ]}>
      {({ n }) => (<>
        <Plot x={[0, 4]} y={[-2, 2]} label={`Sólido de revolución aproximado con ${n} discos`}>
          {({ sx, sy, path }) => {
            const h = 4 / n;
            return (<>
              {Array.from({ length: n }, (_, i) => {
                const rad = r((i + 0.5) * h);
                return (<g key={i}><rect className="area box" x={sx(i * h)} width={sx(h) - sx(0)} y={sy(rad)} height={sy(-rad) - sy(rad)} />
                  <ellipse className="rim" cx={sx((i + 1) * h)} cy={sy(0)} rx={Math.min(14, (sx(h) - sx(0)) / 3)} ry={sy(0) - sy(rad)} /></g>);
              })}
              <path className="curve" d={path(sample(r, 0, 4))} />
              <path className="curve" d={path(sample((x) => -r(x), 0, 4))} />
            </>);
          }}
        </Plot>
        <Readout items={[['Suma de discos', fx(V(n))], ['Integral', fx(V(4000))]]} />
      </>)}
    </Figure>
  );
}

/* 1.4 y 1.5 — campos de pendientes */
function Field({ f, x, y, sx, sy, nx = 18, ny = 12 }) {
  const out = [];
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const t = x[0] + ((i + 0.5) * (x[1] - x[0])) / nx, u = y[0] + ((j + 0.5) * (y[1] - y[0])) / ny;
    const dx = sx(t + 1) - sx(t), dy = sy(u + f(t, u)) - sy(u);
    const k = 9 / Math.hypot(dx, dy);
    out.push(<line key={`${i}-${j}`} className="field" x1={sx(t) - dx * k} y1={sy(u) - dy * k} x2={sx(t) + dx * k} y2={sy(u) + dy * k} />);
  }
  return out;
}

const clip = (pts, lo, hi) => {
  const end = pts.findIndex(([, v]) => !(v >= lo && v <= hi));
  return end < 0 ? pts : pts.slice(0, end);
};

function FieldFigure({ title, f, x, y, start, steps, controls }) {
  return (
    <Figure title={title} steps={steps} controls={controls} tween={['y0', 'k', 'a', 'H']}>
      {(p, set) => {
        const rhs = f(p);
        const y0 = p.y0 ?? start;
        const pts = solve(rk4Step, rhs, x[0], y0, x[1], 300);
        return (<>
          <Plot x={x} y={y} label={`${title}. Curva que inicia en ${fx(y0, 1)}`} onPick={(_, v) => set('y0', Math.round(Math.min(y[1], Math.max(y[0], v)) * 10) / 10)}>
            {(s) => (<>
              <Field f={rhs} x={x} y={y} {...s} />
              <path className="curve" d={s.path(clip(pts, y[0], y[1]))} />
              <circle className="dot" cx={s.sx(x[0])} cy={s.sy(y0)} r="5" />
            </>)}
          </Plot>
          <Readout items={[['$y(0)$', fx(y0, 1)], [`$y(${x[1]})$`, clip(pts, y[0], y[1]).length === pts.length ? fx(pts.at(-1)[1], 3) : 'fuera de la gráfica']]} />
          <p className="hint">Haz clic en la gráfica para cambiar la condición inicial.</p>
        </>);
      }}
    </Figure>
  );
}

export const CoolingFigure = () => (
  <FieldFigure title="Enfriamiento de un componente" x={[0, 15]} y={[0, 100]} start={90}
    f={(p) => (t, T) => -p.k * (T - 22)}
    controls={[{ key: 'k', label: '$k$', min: 0.05, max: 1, step: 0.05 }]}
    steps={[
      { title: 'Caliente', text: "$T'=-k(T-22)$ con $T(0)=90$.", state: { y0: 90, k: 0.3 } },
      { title: 'Más ventilación', text: 'Un $k$ mayor acerca antes la curva al ambiente.', state: { k: 0.8 } },
      { title: 'Frío', text: 'Si $T_0<22$, la curva sube hacia el mismo equilibrio.', state: { y0: 5, k: 0.3 } },
    ]} />
);

export const LinearFigure = () => (
  <FieldFigure title="Entrada periódica: transitorio y estacionario" x={[0, 30]} y={[0, 8]} start={0}
    f={(p) => (t, u) => p.a * (4 + 2 * Math.sin(t / 2) - u)}
    controls={[{ key: 'a', label: '$p$', min: 0.1, max: 2, step: 0.1 }]}
    steps={[
      { title: 'Arranque', text: "$y'+p\\,y=p\\,(4+2\\sin(t/2))$ con $y(0)=0$.", state: { y0: 0, a: 0.3 } },
      { title: 'Otro inicio', text: 'La parte homogénea $Ce^{-pt}$ se extingue: todas las curvas convergen.', state: { y0: 7.5 } },
      { title: 'Respuesta rápida', text: 'Con $p$ grande la salida sigue de cerca a la entrada.', state: { a: 2 } },
    ]} />
);

/* 1.5 — Euler / RK4 paso a paso */
const h0 = (t, y) => y - t * t + 1;
const exact = (t) => (t + 1) ** 2 - 0.5 * Math.exp(t);

export function EulerFigure() {
  return (
    <Figure title="Euler paso a paso" controls={[{ key: 'n', label: 'pasos $n$', min: 2, max: 40 }]}
      steps={[
        { title: 'Inicio', text: "$y'=y-t^2+1$, $y(0)=0.5$. Se conoce el punto y la pendiente.", state: { n: 4, k: 0 } },
        { title: 'Un paso', text: 'Se avanza por la tangente: $y_1=y_0+h\\,f(t_0,y_0)$.', state: { n: 4, k: 1 } },
        { title: 'El error crece', text: 'Cada paso parte del valor aproximado anterior.', state: { n: 4, k: 4 } },
        { title: 'Reduce $h$', text: 'Euler es de orden 1: con la mitad de $h$, cerca de la mitad del error.', state: { n: 8, k: 8 } },
        { title: 'Muchos pasos', text: 'La poligonal se acerca a la solución exacta.', state: { n: 32, k: 32 } },
      ]}>
      {({ n, k }) => {
        const all = solve(eulerStep, h0, 0, 0.5, 2, n);
        const shown = all.slice(0, Math.min(k, n) + 1);
        const [tl, yl] = shown.at(-1);
        return (<>
          <Plot x={[0, 2]} y={[0, 6]} label={`Método de Euler con ${n} pasos`}>
            {(s) => (<>
              <Field f={h0} x={[0, 2]} y={[0, 6]} {...s} />
              <path className="curve faint" d={s.path(sample(exact, 0, 2))} />
              <path className="curve alt" d={s.path(shown)} />
              {shown.map(([t, y]) => <circle key={t} className="dot" cx={s.sx(t)} cy={s.sy(y)} r={n > 16 ? 2.5 : 4.5} />)}
            </>)}
          </Plot>
          <Readout items={[['$t$', fx(tl, 3)], ['Euler', fx(yl)], ['Exacta', fx(exact(tl))], ['Error', Math.abs(exact(tl) - yl).toExponential(2)]]} />
        </>);
      }}
    </Figure>
  );
}

export const LogisticFigure = () => (
  <FieldFigure title="Población con cosecha" x={[0, 20]} y={[0, 600]} start={50}
    f={(p) => (t, P) => 0.5 * P * (1 - P / 500) - p.H}
    controls={[{ key: 'H', label: 'cosecha $H$', min: 0, max: 80, step: 2.5 }]}
    steps={[
      { title: 'Sin cosecha', text: "$P'=0.5P(1-P/500)$.", state: { H: 0, y0: 50 } },
      { title: 'Cosecha moderada', text: 'Aparecen un umbral y un equilibrio menor que $K$.', state: { H: 40, y0: 150 } },
      { title: 'Bajo el umbral', text: 'Si $P_0$ es pequeño, la población se extingue.', state: { y0: 80 } },
      { title: 'Sobreexplotación', text: 'Con $H>rK/4=62.5$ no hay equilibrios.', state: { H: 70, y0: 500 } },
    ]} />
);
