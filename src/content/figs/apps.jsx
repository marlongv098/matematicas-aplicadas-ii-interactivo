import Plot, { sample } from '../../components/Plot.jsx';
import Story, { Lab } from '../../components/Story.jsx';
import { Area, Curve, Dot, Lbl, Poly, Readout, fx } from '../../components/plotkit.jsx';
import { simpson } from '../../lib/numeric.js';

const r = String.raw;

export function BetweenStory() {
  const f = (x) => 4 * x - x * x, g = (x) => x;
  return (
    <Story title="Área entre dos curvas" tween={['b']}
      controls={[{ key: 'b', label: 'borde $b$', min: 0.2, max: 4, step: 0.05 }]}
      steps={[
        { title: 'La región', state: { b: 3 }, body: r`
Dos curvas, $f(x)=4x-x^2$ y $g(x)=x$, encierran una región. Se cruzan donde $4x-x^2=x$, es decir, en $x=0$ y $x=3$. Esos cruces son los límites naturales.` },
        { title: 'Una franja típica', state: { b: 1.5 }, body: r`
Corta una franja vertical muy delgada. Va desde la curva de abajo hasta la de arriba, así que su altura es una **resta**:

$$dA=\big(f(x)-g(x)\big)\,dx$$

Da igual si la región está sobre el eje, debajo o lo atraviesa. La altura es siempre techo menos piso.` },
        { title: 'Barre la región', state: { b: 3 }, body: r`
Desliza la franja de un cruce al otro y suma:

$$A=\int_0^3(3x-x^2)\,dx=\Big[\tfrac32x^2-\tfrac13x^3\Big]_0^3=4.5$$` },
        { title: 'Cuando el techo y el piso se cambian', state: { b: 4 }, body: r`
Después de $x=3$ la recta queda por encima. La resta $f-g$ se vuelve negativa y la integral empieza a **descontar**. Si quieres área geométrica, parte en el cruce y resta al revés en el segundo tramo:

$$A=\int_a^b|f-g|\,dx$$` },
      ]}>
      {({ b }) => {
        const c = Math.min(b, 3), q = (x) => 1.5 * x * x - x ** 3 / 3, w = 0.12;
        return (<>
          <Plot x={[0, 4.2]} y={[0, 4.8]} xl="x" label="Región entre una parábola y una recta">
            {(s) => (<>
              <Area s={s} f={f} g={g} a={0} b={c} /><Area s={s} f={g} g={f} a={3} b={b} cls="b" />
              <Area s={s} f={f} g={g} a={Math.max(0, b - w)} b={b} cls="c line" />
              <Curve s={s} f={f} a={0} b={4} /><Curve s={s} f={g} a={0} b={4.2} cls="alt" />
              <Dot s={s} x={0} y={0} /><Dot s={s} x={3} y={3} />
              <Lbl s={s} x={1.2} y={f(1.2)} dx={-14} dy={-8} cls="a">f</Lbl><Lbl s={s} x={1.2} y={1.2} dx={8} dy={20} cls="b">g</Lbl>
            </>)}
          </Plot>
          <Readout items={[['Altura de la franja $f-g$', fx(f(b) - g(b))], ['$\\int_0^b(f-g)$', fx(q(b))], ['Área geométrica', fx(b > 3 ? 9 - q(b) : q(b))]]} />
        </>);
      }}
    </Story>
  );
}

const dem = (t) => 2 + 1.2 * Math.sin(0.9 * t) + 0.15 * t, AVG = simpson(dem, 0, 6, 200) / 6;
export const LevelLab = () => (
  <Lab title="Nivela el agua" init={{ c: 1.4 }} controls={[{ key: 'c', label: 'nivel $c$', min: 0.8, max: 3.8, step: 0.02 }]}
    hint="Busca el nivel donde lo que sobra y lo que falta son iguales.">
    {({ c }) => {
      const over = simpson((x) => Math.max(0, dem(x) - c), 0, 6, 600), under = simpson((x) => Math.max(0, c - dem(x)), 0, 6, 600);
      const ok = Math.abs(c - AVG) < 0.025;
      return (<>
        <Plot x={[0, 6]} y={[0, 4.4]} xl="t" yl="f(t)" h={300} label="Nivel horizontal frente a la curva">
          {(s) => (<>
            <Area s={s} f={(x) => Math.max(dem(x), c)} g={() => c} a={0} b={6} />
            <Area s={s} f={() => c} g={(x) => Math.min(dem(x), c)} a={0} b={6} cls="b" />
            <Curve s={s} f={dem} a={0} b={6} /><Poly s={s} cls="guide solid" pts={[[0, c], [6, c]]} />
          </>)}
        </Plot>
        <Readout items={[['Sobra (encima)', fx(over)], ['Falta (debajo)', fx(under)], [ok ? '¡Ese es el promedio!' : 'Balance', fx(over - under)]]} />
      </>);
    }}
  </Lab>
);

/* Sólido de revolución en perspectiva */
export function Solid3D() {
  const R = (x) => 0.4 + 0.7 * Math.sqrt(x), D = Math.PI / 180;
  const P = (x, rad, a) => [x + 0.38 * rad * Math.sin(a * D), rad * Math.cos(a * D) + 0.12 * rad * Math.sin(a * D)];
  const arc = (x, rad, a) => Array.from({ length: 49 }, (_, i) => P(x, rad, (a * i) / 48));
  return (
    <Story title="De un perfil a un sólido" tween={['a', 'x']}
      controls={[{ key: 'a', label: 'giro (°)', min: 0, max: 360, step: 5 }, { key: 'x', label: 'corte $x$', min: 0.2, max: 4, step: 0.1 }]}
      steps={[
        { title: 'El perfil', state: { a: 0, x: 2.5, k: 0 }, body: r`
Empieza con una región plana: la que está debajo de $r(x)$, entre el eje y la curva. Imagínala como una puerta sujeta al eje $x$ por bisagras.` },
        { title: 'Abre la puerta', state: { a: 130 }, body: r`
Al girar, cada punto de la curva describe un arco de circunferencia alrededor del eje. El radio de ese arco es la altura $r(x)$ que tenía en el dibujo plano.` },
        { title: 'Vuelta completa', state: { a: 360, k: 0 }, body: r`
La región barre un sólido. Es la forma de un tanque, una copa o una tobera: todo lo que sale de un torno.` },
        { title: 'Corta perpendicular al eje', state: { a: 360, k: 1, x: 2.5 }, body: r`
Cualquier corte perpendicular al eje es un **círculo** de radio $r(x)$. Una rebanada de grosor $dx$ es casi un cilindro muy plano:

$$dV=\pi\,r(x)^2\,dx$$

Mueve el corte: el volumen es la suma de esos círculos a lo largo del eje.

$$V=\pi\int_a^b r(x)^2\,dx$$` },
      ]}>
      {({ a, x, k }) => (<>
        <Plot x={[-1, 5]} y={[-2.3, 2.3]} xl="x" label={`Perfil girado ${Math.round(a)} grados`}>
          {(s) => (<>
            {Array.from({ length: Math.floor(a / 20) + 1 }, (_, i) => i * 20).map((q) => <Poly key={q} s={s} cls="curve thin faint" pts={sample((z) => z, 0, 4, 40).map(([z]) => P(z, R(z), q))} />)}
            {[0, 1, 2, 3, 4].map((z) => <Poly key={z} s={s} cls="curve thin" pts={arc(z, R(z), a)} />)}
            <path className="area" d={`${s.path([...sample(R, 0, 4, 60), [4, 0], [0, 0]])}Z`} />
            <Curve s={s} f={R} a={0} b={4} />
            {a > 0 && a < 360 && <path className="area b line" d={`${s.path([...sample((z) => z, 0, 4, 40).map(([z]) => P(z, R(z), a)), [4, 0], [0, 0]])}Z`} />}
            {k > 0 && <><path className="area c line" d={`${s.path(arc(x, R(x), 360))}Z`} /><Poly s={s} cls="guide c" pts={[[x, 0], [x, R(x)]]} /><Lbl s={s} x={x} y={R(x) / 2} dx={-6} anchor="end" cls="c">r(x)</Lbl></>}
          </>)}
        </Plot>
        <Readout items={[['$r(x)$', fx(R(x))], ['Área del corte $\\pi r^2$', fx(Math.PI * R(x) ** 2)], ['Volumen total', fx(simpson((z) => Math.PI * R(z) ** 2, 0, 4, 2000), 2)]]} />
      </>)}
    </Story>
  );
}

export const NormalLab = () => {
  const n = (z) => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
  return (
    <Lab title="Probabilidad como área" init={{ a: -1, b: 1 }} hint="Prueba $[-1,1]$, $[-2,2]$ y $[-3,3]$: la regla 68, 95, 99.7."
      controls={[{ key: 'a', label: '$a$', min: -4, max: 0, step: 0.1 }, { key: 'b', label: '$b$', min: 0, max: 4, step: 0.1 }]}>
      {({ a, b }) => (<>
        <Plot x={[-4, 4]} y={[0, 0.45]} xl="z" h={280} label="Densidad normal estándar">
          {(s) => (<><Area s={s} f={n} a={a} b={b} /><Curve s={s} f={n} a={-4} b={4} /></>)}
        </Plot>
        <Readout items={[['$P(a\\le Z\\le b)$', `${(100 * simpson(n, a, b, 200)).toFixed(2)} %`]]} />
      </>)}
    </Lab>
  );
};
