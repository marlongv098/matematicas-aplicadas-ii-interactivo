import Plot, { sample } from '../../components/Plot.jsx';
import Story, { Lab } from '../../components/Story.jsx';
import { Area, Curve, Dot, Lbl, Poly, Readout, fx } from '../../components/plotkit.jsx';
import { Table } from '../../components/Blocks.jsx';
import { midpoint, trapezoid, simpson, solve, eulerStep, rk2Step, rk4Step } from '../../lib/numeric.js';

const r = String.raw;
const sci = (v) => {
  if (v === 0) return '$0$';
  const e = Math.floor(Math.log10(Math.abs(v)));
  return `$${(v / 10 ** e).toFixed(1)}\\times10^{${e}}$`;
};

/* Error contra n en escala logarítmica: la pendiente es el orden */
function LogLog({ series, k, y, label }) {
  return (<>
    <Plot x={[1, 6.4]} y={y} xl="log₂ n" yl="log₁₀ error" h={320} label={label}>
      {(s) => series.map(({ name, err, cls }, j) => {
        const pts = [1, 2, 3, 4, 5, 6].map((p) => [p, Math.log10(err(2 ** p))]);
        return (<g key={name}><Poly s={s} pts={pts} cls={`curve ${cls}`} />
          {pts.map(([a, b]) => <Dot key={a} s={s} x={a} y={b} r={a === k ? 7 : 3.5} cls={['a', '', 'c'][j]} />)}
          <Lbl s={s} x={6} y={pts[5][1]} dx={8} dy={[18, -8, -8][j]} anchor="start" cls={['a', 'b', 'c'][j]}>{name}</Lbl></g>);
      })}
    </Plot>
    <Readout items={series.map(({ name, err }) => [`${name}: error al duplicar $n$`, `÷ ${(err(2 ** (k - 1)) / err(2 ** k)).toFixed(1)}`])} />
  </>);
}

const g = (x) => 1 + Math.exp(-((x - 1.2) ** 2)) * 2 + 0.5 * Math.sin(2 * x);
const EX = simpson(g, 0, 4, 4000);
export const QuadOrderLab = () => (
  <Lab title="La pendiente es el orden del método" init={{ k: 5 }} controls={[{ key: 'k', label: '$\\log_2 n$', min: 3, max: 6 }]}
    hint="Cada paso a la derecha duplica $n$. Una recta más inclinada significa que el error cae más rápido.">
    {({ k }) => <LogLog k={k} y={[-8, 1]} label="Error de tres reglas contra n" series={[
      { name: 'M', cls: '', err: (n) => Math.abs(midpoint(g, 0, 4, n) - EX) },
      { name: 'T', cls: 'alt', err: (n) => Math.abs(trapezoid(g, 0, 4, n) - EX) },
      { name: 'S', cls: 'third', err: (n) => Math.abs(simpson(g, 0, 4, n) - EX) },
    ]} />}
  </Lab>
);

const h0 = (t, y) => y - t * t + 1, yT = 9 - 0.5 * Math.E ** 2;
const errOde = (step) => (n) => Math.abs(solve(step, h0, 0, 0.5, 2, n).at(-1)[1] - yT);
export const OdeOrderLab = () => (
  <Lab title="Cuánto se gana al duplicar los pasos" init={{ k: 5 }} controls={[{ key: 'k', label: '$\\log_2 n$', min: 2, max: 6 }]}
    hint="Problema: $y'=y-t^2+1$, $y(0)=0.5$, error en $t=2$.">
    {({ k }) => <LogLog k={k} y={[-8.5, 1]} label="Error de Euler, RK2 y RK4 contra n" series={[
      { name: 'Euler', cls: '', err: errOde(eulerStep) },
      { name: 'RK2', cls: 'alt', err: errOde(rk2Step) },
      { name: 'RK4', cls: 'third', err: errOde(rk4Step) },
    ]} />}
  </Lab>
);

/* Punto medio: girar el techo */
export function MidTangentStory() {
  const f = (x) => 2.5 + 0.84 * (x - 2) - 0.35 * (x - 2) ** 2, m = 2, a = 0.5, b = 3.5;
  const exact = simpson(f, a, b, 2), box = f(m) * (b - a);
  return (
    <Story title="Por qué el centro es un buen lugar para medir" tween={['s']}
      controls={[{ key: 's', label: 'giro', min: 0, max: 1, step: 0.02 }]}
      steps={[
        { title: 'Un tramo, un rectángulo', state: { s: 0 }, body: r`
Mira un solo subintervalo. Reemplazamos la curva por un techo horizontal a la altura $f(m)$, donde $m$ es el centro. A la izquierda sobra área y a la derecha falta.

¿Por qué esos dos errores casi se compensan?` },
        { title: 'Gira el techo', state: { s: 1 }, body: r`
Clava un alfiler en el punto $(m,f(m))$ y gira el techo hasta que sea **tangente** a la curva. El triángulo que se pierde a un lado es igual al que se gana al otro, porque el alfiler está justo en el centro.

El área no cambia. Míralo en el valor $M$: permanece fijo durante todo el giro.` },
        { title: 'El rectángulo ya sabía la pendiente', state: { s: 1 }, body: r`
Así que el rectángulo del punto medio tiene la misma área que el trapecio *tangente*, sin haber calculado ninguna derivada. El error ya no depende de la inclinación de la curva: solo de cuánto se **dobla** respecto a su tangente.

- Si la curva es una recta, el error es cero.
- Si es cóncava hacia abajo, queda bajo la tangente y $M$ se pasa.
- Si es convexa, queda por encima y $M$ se queda corto.` },
      ]}>
      {({ s: q }) => {
        const top = (x) => f(m) + q * 0.84 * (x - m);
        return (<>
          <Plot x={[0, 4]} y={[0, 4.2]} xl="x" yl="f(x)" label="Rectángulo que gira hasta ser tangente">
            {(s) => (<>
              <Area s={s} f={top} a={a} b={b} cls="line" />
              <Area s={s} f={top} g={f} a={a} b={b} cls="b" />
              <Curve s={s} f={f} a={0.1} b={3.9} />
              <Poly s={s} cls="guide solid" pts={[[a, top(a)], [b, top(b)]]} />
              <Poly s={s} cls="guide k" pts={[[m, 0], [m, f(m)]]} />
              <Dot s={s} x={m} y={f(m)} r={7} /><Lbl s={s} x={m} y={0} dy={-6} dx={12}>m</Lbl>
            </>)}
          </Plot>
          <Readout items={[['Área bajo el techo ($M$)', fx(box)], ['Área real', fx(exact)], ['Diferencia', fx(box - exact)]]} />
        </>);
      }}
    </Story>
  );
}

/* Trapecio y concavidad */
export function ConcavityStory() {
  const a = 0.5, b = 3.5, m = 2;
  return (
    <Story title="La cuerda y la concavidad" tween={['q']}
      controls={[{ key: 'q', label: 'curvatura', min: -0.6, max: 0.6, step: 0.02 }]}
      steps={[
        { title: 'La cuerda por encima', state: { q: 0.5, tan: 0 }, body: r`
Ahora el techo une los dos extremos de la curva. Si la curva es convexa ($f''>0$, forma de taza), toda cuerda queda **por encima**: el trapecio se pasa.

El sobrante es la rendija naranja entre la cuerda y la curva.` },
        { title: 'La cuerda por debajo', state: { q: -0.5, tan: 0 }, body: r`
Si la curva es cóncava ($f''<0$, forma de cúpula), la cuerda queda **por debajo** y el trapecio se queda corto.

Sin conocer la integral ya sabes de qué lado está el error: basta con mirar cómo se dobla la curva. Con curvatura cero, el trapecio es exacto.` },
        { title: 'Un sándwich con el punto medio', state: { q: 0.5, tan: 1 }, body: r`
Agrega la tangente en el centro, es decir, la regla del punto medio. Una queda por encima y la otra por debajo: **la integral está atrapada entre $M$ y $T$**, siempre que la concavidad no cambie de signo.

Además, la rendija de la cuerda mide el doble que la de la tangente:

$$\text{error}_T\approx-2\,\text{error}_M$$` },
        { title: 'Una idea para mejorar', state: { q: 0.5, tan: 1 }, body: r`
Si un error es el doble del otro y de signo contrario, se puede promediar para que se cancelen: dos partes de $M$ por una de $T$.

$$\frac{2M+T}{3}$$

Guarda esta combinación. Va a reaparecer, por un camino distinto, en la regla de Simpson.` },
      ]}>
      {({ q, tan }) => {
        const f = (x) => 2 + 0.2 * (x - 2) + q * (x - 2) ** 2, ch = (x) => f(a) + ((f(b) - f(a)) * (x - a)) / (b - a), tg = (x) => f(m) + 0.2 * (x - m);
        const ex = simpson(f, a, b, 2), Tr = trapezoid(f, a, b, 1), M = midpoint(f, a, b, 1);
        return (<>
          <Plot x={[0, 4]} y={[0, 4]} xl="x" yl="f(x)" label="Cuerda y tangente frente a la curva">
            {(s) => (<>
              <Area s={s} f={f} a={a} b={b} />
              <Area s={s} f={ch} g={f} a={a} b={b} cls="b" />
              {tan > 0 && <Area s={s} f={f} g={tg} a={a} b={b} cls="c" />}
              <Curve s={s} f={f} a={0.1} b={3.9} />
              <Poly s={s} cls="guide solid" pts={[[a, ch(a)], [b, ch(b)]]} />
              {tan > 0 && <><Poly s={s} cls="curve third thin" pts={[[a, tg(a)], [b, tg(b)]]} /><Dot s={s} x={m} y={f(m)} cls="c" /></>}
              <Dot s={s} x={a} y={f(a)} /><Dot s={s} x={b} y={f(b)} />
              <Lbl s={s} x={m} y={ch(m)} dy={q > 0 ? -10 : 20} cls="b">T</Lbl>{tan > 0 && <Lbl s={s} x={m} y={f(m)} dy={q > 0 ? 22 : -12} cls="c">M</Lbl>}
            </>)}
          </Plot>
          <Readout items={[['Error de $T$', fx(Tr - ex)], ['Error de $M$', fx(M - ex)], ['$(2M+T)/3$', fx((2 * M + Tr) / 3)], ['Real', fx(ex)]]} />
        </>);
      }}
    </Story>
  );
}

/* Simpson: cuerda + segmento parabólico */
export function SimpsonStory() {
  const h = 1.5, x0 = 0.5, y0 = 1.2, y2 = 1.8;
  return (
    <Story title="El área bajo una parábola que pasa por tres puntos" tween={['y1']}
      controls={[{ key: 'y1', label: '$y_1$', min: 0.4, max: 3.6, step: 0.05 }]}
      steps={[
        { title: 'Tres puntos', state: { y1: 2.7, k: 0 }, body: r`
Toma dos subintervalos seguidos, cada uno de ancho $h$, con alturas $y_0,y_1,y_2$. Por tres puntos con abscisas distintas pasa **una única** parábola (una recta, si están alineados). Queremos su área, sin buscar su ecuación.` },
        { title: 'Primero, el trapecio', state: { k: 1 }, body: r`
Une los extremos con una cuerda. Debajo queda un trapecio de base $2h$:

$$A_1=2h\cdot\frac{y_0+y_2}{2}=h\,(y_0+y_2)$$

Falta el casquete entre la cuerda y la parábola.` },
        { title: 'Luego, el casquete de Arquímedes', state: { k: 2 }, body: r`
Encierra el casquete en el paralelogramo de lados verticales. Su altura vertical es lo que el punto central sobresale de la cuerda:

$$d=y_1-\frac{y_0+y_2}{2}$$

Arquímedes demostró que un segmento de parábola ocupa siempre **dos tercios** de ese paralelogramo:

$$A_2=\frac23\,(2h)\,d$$` },
        { title: 'Suma y aparecen los pesos 1, 4, 1', state: { k: 2, y1: 2.2 }, body: r`
$$A_1+A_2=\frac h3\,\big(y_0+4y_1+y_2\big)$$

El 4 no es un número mágico: el punto central pesa más porque decide la altura del casquete. Mueve $y_1$ y verás que la fórmula también vale cuando el punto cae por debajo de la cuerda; entonces $d<0$ y el casquete se resta.` },
      ]}>
      {({ y1, k }) => {
        const m = x0 + h, x2 = x0 + 2 * h, ch = (x) => y0 + ((y2 - y0) * (x - x0)) / (2 * h), d = y1 - (y0 + y2) / 2;
        const p = (x) => ch(x) + d * (1 - ((x - m) / h) ** 2);
        return (<>
          <Plot x={[0, 4]} y={[0, 4]} xl="x" label="Parábola por tres puntos, cuerda y paralelogramo">
            {(s) => (<>
              {k > 0 && <Area s={s} f={ch} a={x0} b={x2} cls="line" />}
              {k > 1 && <><Area s={s} f={p} g={ch} a={x0} b={x2} cls="b" /><Poly s={s} cls="guide c" pts={[[x0, y0], [x0, y0 + d], [x2, y2 + d], [x2, y2]]} />
                <Poly s={s} cls="guide solid" pts={[[m, ch(m)], [m, y1]]} /><Lbl s={s} x={m} y={(ch(m) + y1) / 2} dx={12} dy={5} cls="b">d</Lbl></>}
              <Curve s={s} f={p} a={x0} b={x2} />
              {[[x0, y0, 'y₀'], [m, y1, 'y₁'], [x2, y2, 'y₂']].map(([x, y, t]) => <g key={t}><Dot s={s} x={x} y={y} /><Lbl s={s} x={x} y={y} dy={-12}>{t}</Lbl></g>)}
              <Lbl s={s} x={x0 + h / 2} y={0} dy={-6}>h</Lbl><Lbl s={s} x={m + h / 2} y={0} dy={-6}>h</Lbl>
            </>)}
          </Plot>
          <Readout items={[['Trapecio', fx(h * (y0 + y2))], ['Casquete', fx((4 / 3) * h * d)], ['$\\frac h3(y_0+4y_1+y_2)$', fx((h / 3) * (y0 + 4 * y1 + y2))]]} />
        </>);
      }}
    </Story>
  );
}

/* Tablas calculadas en vivo */
const bell = (x) => Math.exp(-x * x), BELL = simpson(bell, 0, 1, 2000);
export function BellTable({ rule }) {
  if (rule === 'punto') {
    const xs = [0.125, 0.375, 0.625, 0.875];
    return <Table head={['$i$', '$\\bar x_i$', '$e^{-\\bar x_i^2}$']} rows={xs.map((x, i) => [`${i + 1}`, `${x}`, bell(x).toFixed(6)]).concat([['', '**suma**', xs.reduce((q, x) => q + bell(x), 0).toFixed(6)]])} />;
  }
  const w = rule === 'trapecio' ? [1, 2, 2, 2, 1] : [1, 4, 2, 4, 1];
  const xs = [0, 0.25, 0.5, 0.75, 1];
  return <Table head={['$x_i$', '$e^{-x_i^2}$', 'peso', 'producto']} rows={xs.map((x, i) => [`${x}`, bell(x).toFixed(6), `${w[i]}`, (w[i] * bell(x)).toFixed(6)]).concat([['', '', '**suma**', xs.reduce((q, x, i) => q + w[i] * bell(x), 0).toFixed(6)]])} />;
}
export const RulesTable = () => (
  <Table head={['$n$', 'error de $M_n$', 'error de $T_n$', 'error de $S_n$']} rows={[2, 4, 8, 16, 32].map((n) => [`${n}`, ...[midpoint, trapezoid, simpson].map((q) => sci(Math.abs(q(bell, 0, 1, n) - BELL)))])} />
);
