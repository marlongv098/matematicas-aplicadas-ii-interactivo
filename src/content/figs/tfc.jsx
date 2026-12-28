import Plot, { sample } from '../../components/Plot.jsx';
import Story, { Lab } from '../../components/Story.jsx';
import { Area, Curve, Dot, Lbl, Poly, Readout, fx } from '../../components/plotkit.jsx';
import { simpson } from '../../lib/numeric.js';

const r = String.raw;

/* Capítulo 1: velocidad por horas y distancia acumulada */
export function OdometerLab() {
  const keys = ['v0', 'v1', 'v2', 'v3'];
  return (
    <Lab title="Del velocímetro al odómetro" init={{ v0: 30, v1: 60, v2: 20, v3: 50 }}
      controls={keys.map((k, i) => ({ key: k, label: `hora ${i + 1}`, min: 0, max: 80, step: 5 }))}
      hint="Mueve los controles o haz clic en la gráfica de velocidad para cambiar la altura de una barra.">
      {(p, set) => {
        const v = keys.map((k) => p[k]);
        const acc = v.reduce((a, x) => [...a, a.at(-1) + x], [0]);
        return (<>
          <div className="duo">
            <Plot x={[0, 4]} y={[0, 90]} xl="t (h)" yl="velocidad (km/h)" label="Velocidad constante en cada hora"
              onPick={(t, y) => set(keys[Math.min(3, Math.max(0, Math.floor(t)))], Math.min(80, Math.max(0, Math.round(y / 5) * 5)))}>
              {(s) => v.map((h, i) => (<g key={i}>
                <Area s={s} f={() => h} a={i} b={i + 1} cls={`line ${i % 2 ? 'b' : ''}`} />
                <Lbl s={s} x={i + 0.5} y={h} dy={-8}>{h}</Lbl></g>))}
            </Plot>
            <Plot x={[0, 4]} y={[0, 320]} xl="t (h)" yl="distancia (km)" label="Distancia acumulada">
              {(s) => (<>
                {v.map((h, i) => <Poly key={i} s={s} cls={`curve ${i % 2 ? 'alt' : ''}`} pts={[[i, acc[i]], [i + 1, acc[i + 1]]]} />)}
                {acc.map((d, i) => <g key={i}><Dot s={s} x={i} y={d} />{i > 0 && <Lbl s={s} x={i} y={d} dx={-8} dy={-10} anchor="end">{d}</Lbl>}</g>)}
              </>)}
            </Plot>
          </div>
          <Readout items={[['Suma de áreas', `${acc[4]} km`], ['Altura final', `${acc[4]} km`]]} />
        </>);
      }}
    </Lab>
  );
}

/* TFC parte 1: la franja */
const f1 = (t) => 1.2 + 0.9 * Math.sin(1.1 * t) + 0.12 * t;
export function StripStory() {
  return (
    <Story title="Qué le pasa al área cuando x avanza un poco" tween={['x', 'h']}
      controls={[{ key: 'x', label: '$x$', min: 0.5, max: 4.5, step: 0.1 }, { key: 'h', label: '$h$', min: 0.02, max: 1.4, step: 0.02 }]}
      steps={[
        { title: 'Un área con borde móvil', state: { x: 1.6, h: 0.02, e: 0 }, body: r`
Fija el borde izquierdo en $a=0$ y deja que el derecho, $x$, se mueva. Para cada $x$ hay un área sombreada, así que el área es una **función** de $x$:

$$F(x)=\int_0^x f(t)\,dt$$

Mueve $x$ con el control. $F$ crece deprisa donde la curva es alta y despacio donde es baja. Esa observación ya es casi el teorema.` },
        { title: 'Avanza un paso $h$', state: { x: 2.7, h: 1.2 }, body: r`
Lleva el borde de $x$ a $x+h$. Lo único que se agrega es la franja naranja:

$$F(x+h)-F(x)=\text{área de la franja}$$

La franja tiene ancho $h$ y su techo es curvo. No conocemos su área exacta, pero sí podemos encerrarla.` },
        { title: 'Enciérrala entre dos rectángulos', state: { x: 2.7, h: 1.2, e: 1 }, body: r`
Sean $m$ y $M$ la menor y la mayor altura de $f$ en la franja. El rectángulo bajo cabe dentro y el alto la cubre:

$$m\,h\le F(x+h)-F(x)\le M\,h$$

Divide por $h$. En el centro queda la pendiente media de $F$, atrapada entre dos alturas de $f$.` },
        { title: 'Estrecha la franja', state: { x: 2.7, h: 0.08, e: 1 }, body: r`
Cuando $h\to0$, el techo ya no tiene espacio para subir ni bajar: como $f$ es **continua**, $m$ y $M$ se juntan en $f(x)$. Lo atrapado no tiene escapatoria:

$$F'(x)=f(x)$$

En palabras: *la rapidez con que crece el área es la altura de la curva en el borde*. Compara los tres últimos números mientras acercas $h$ a cero.` },
      ]}>
      {({ x, h, e }) => {
        const dF = simpson(f1, x, x + h, 40);
        const vals = sample(f1, x, x + h, 60).map((q) => q[1]);
        const m = Math.min(...vals), M = Math.max(...vals);
        return (<>
          <Plot x={[0, 6]} y={[0, 3]} xl="t" yl="f(t)" label="Área hasta x y franja de ancho h">
            {(s) => (<>
              <Area s={s} f={f1} a={0} b={x} />
              <Area s={s} f={f1} a={x} b={x + h} cls="b line" />
              <Curve s={s} f={f1} a={0} b={6} />
              {e > 0 && (<>
                <Poly s={s} cls="guide c" pts={[[x, 0], [x, M], [x + h, M], [x + h, 0]]} />
                <Poly s={s} cls="guide k" pts={[[x, m], [x + h, m]]} />
                {h > 0.4 && <><Lbl s={s} x={x + h} y={M} dx={12} cls="c">M</Lbl><Lbl s={s} x={x + h} y={m} dx={12} dy={10}>m</Lbl></>}
              </>)}
              <Dot s={s} x={x} y={f1(x)} />
              <Lbl s={s} x={x / 2} y={0.6} cls="a">F(x)</Lbl>
              <Lbl s={s} x={x} y={0} dy={-6} dx={-10}>x</Lbl>
            </>)}
          </Plot>
          <Readout items={[['$m$', fx(m)], ['$\\frac{F(x+h)-F(x)}{h}$', fx(dF / h)], ['$M$', fx(M)], ['$f(x)$', fx(f1(x))]]} />
        </>);
      }}
    </Story>
  );
}

/* TFC parte 2: sumar subidas */
const G = (x) => 0.5 + 0.6 * x + 0.45 * Math.sin(1.3 * x);
const g = (x) => 0.6 + 0.585 * Math.cos(1.3 * x);
export function TelescopeStory() {
  const L = 5;
  return (
    <Story title="El cambio total es la suma de los cambios pequeños"
      controls={[{ key: 'n', label: 'tramos $n$', min: 1, max: 30 }]}
      steps={[
        { title: 'Una sola subida', state: { n: 1, slope: 0 }, body: r`
La curva es la función acumulada $F$. Al ir de $a$ a $b$, su altura cambia en total

$$F(b)-F(a)$$

Es la columna de la derecha. Solo depende de los extremos: no importa cómo fue el camino.` },
        { title: 'Muchas subidas pequeñas', state: { n: 5 }, body: r`
Parte el camino en tramos. En cada uno $F$ sube un poco, y al apilar las subidas se recupera exactamente la misma columna. Los valores intermedios se cancelan:

$$\big(F(x_1)-F(a)\big)+\big(F(x_2)-F(x_1)\big)+\cdots=F(b)-F(a)$$

Por eso se llama suma *telescópica*: se pliega como un catalejo.` },
        { title: 'Cada subida es pendiente × ancho', state: { n: 5, slope: 1 }, body: r`
Por el teorema del valor medio, en cada tramo hay un punto $c_i$ donde la tangente es paralela a la cuerda:

$$F(x_i)-F(x_{i-1})=F'(c_i)\,\Delta x$$

Pero $F'(c_i)\,\Delta x$ es también el área de un rectángulo de altura $F'(c_i)$. Una **subida** de $F$ equivale a un **área** bajo $F'$.` },
        { title: 'En el límite, la integral', state: { n: 24, slope: 0 }, body: r`
Con más tramos, la suma de rectángulos tiende a la integral, y la columna no se ha movido:

$$\int_a^b F'(x)\,dx=F(b)-F(a)$$

Para calcular un área basta con encontrar una función cuya pendiente sea la altura dada, y restar dos valores.` },
      ]}>
      {({ n, slope }) => {
        const xs = Array.from({ length: n + 1 }, (_, i) => (L * i) / n);
        return (<>
          <Plot x={[0, 6]} y={[0, 4.4]} xl="x" yl="F(x)" label={`Subidas de F en ${n} tramos`}>
            {(s) => (<>
              {xs.slice(1).map((x, i) => {
                const a = xs[i], ya = G(a), yb = G(x), c = i % 2 ? 'b' : '';
                return (<g key={i}>
                  <Poly s={s} cls="guide k" pts={[[a, ya], [x, ya]]} />
                  <Poly s={s} cls={`curve thin ${i % 2 ? 'alt' : ''}`} pts={[[x, ya], [x, yb]]} />
                  <rect className={`area ${c} line`} x={s.sx(5.45)} width={s.sx(5.85) - s.sx(5.45)} y={s.sy(yb)} height={Math.max(0, s.sy(ya) - s.sy(yb))} />
                  {slope > 0 && n <= 10 && <Poly s={s} cls="guide solid" pts={[[a, ya], [x, yb]]} />}
                </g>);
              })}
              <Curve s={s} f={G} a={0} b={L} />
              <Poly s={s} cls="guide k" pts={[[L, G(L)], [5.45, G(L)]]} />
              <Poly s={s} cls="guide k" pts={[[0, G(0)], [5.45, G(0)]]} />
              <Dot s={s} x={0} y={G(0)} /><Dot s={s} x={L} y={G(L)} />
              <Lbl s={s} x={0} y={G(0)} dx={26} dy={18}>F(a)</Lbl><Lbl s={s} x={L} y={G(L)} dx={-8} dy={-12}>F(b)</Lbl>
            </>)}
          </Plot>
          <Readout items={[['Suma de subidas', fx(G(L) - G(0))], ...(n < 3 ? [] : [["$\\sum F'(\\bar x_i)\\Delta x$", fx(xs.slice(1).reduce((q, x) => q + g(x - L / n / 2) * (L / n), 0))]])]} />
        </>);
      }}
    </Story>
  );
}

/* Área con signo */
export const SignedLab = () => (
  <Lab title="Área con signo" init={{ b: 4.4 }} controls={[{ key: 'b', label: '$b$', min: 0.1, max: 6.28, step: 0.02 }]}
    hint="Lleva $b$ hasta el final: las dos regiones miden lo mismo y la integral se anula.">
    {({ b }) => {
      const pos = b < Math.PI ? 1 - Math.cos(b) : 2;
      const neg = b < Math.PI ? 0 : 1 + Math.cos(b);
      return (<>
        <Plot x={[0, 6.4]} y={[-1.3, 1.3]} xl="t" yl="sen t" h={280} label="Área con signo bajo el seno">
          {(s) => (<>
            <Area s={s} f={Math.sin} a={0} b={Math.min(b, Math.PI)} />
            <Area s={s} f={Math.sin} a={Math.PI} b={b} cls="b" />
            <Curve s={s} f={Math.sin} a={0} b={6.28} />
            {b > 1 && <Lbl s={s} x={1.57} y={0.4} cls="a">+</Lbl>}{b > 4.2 && <Lbl s={s} x={4.2} y={-0.4} cls="b">−</Lbl>}
            <Dot s={s} x={b} y={Math.sin(b)} />
          </>)}
        </Plot>
        <Readout items={[['Sobre el eje', fx(pos)], ['Bajo el eje', fx(neg)], ['Integral', fx(pos - neg)], ['Área geométrica', fx(pos + neg)]]} />
      </>);
    }}
  </Lab>
);

/* Sustitución: franjas que se estiran */
export function SubstStory() {
  const phi = (u) => Math.exp(-u / 2), left = (x) => 2 * x * phi(x * x), N = 8;
  return (
    <Story title="Sustituir es cambiar la regla con que se mide el eje"
      controls={[{ key: 'i', label: 'franja', min: 1, max: N }]}
      steps={[
        { title: 'Una función incómoda', state: { i: 2, all: 0 }, body: r`
Arriba está $2x\,e^{-x^2/2}$ entre $0$ y $2$. Dentro del exponente aparece $u=x^2$, y afuera, justo su derivada $2x$. Abajo está la función sencilla $e^{-u/2}$ entre $u=0$ y $u=4$.

Las dos regiones se ven muy distintas, pero **tienen la misma área**. Veamos por qué.` },
        { title: 'Una franja se ensancha', state: { i: 7 }, body: r`
Sigue la franja naranja. Arriba tiene ancho $\Delta x$. El cambio $u=x^2$ la envía a una franja de ancho

$$\Delta u\approx 2x\,\Delta x$$

Lejos del origen el eje se estira mucho; cerca de cero, se comprime. La derivada $u'=2x$ es el **factor de estiramiento** local.` },
        { title: 'La altura lo compensa', state: { i: 5 }, body: r`
Al pasar abajo, la franja se ensancha $2x$ veces, pero su altura pierde precisamente el factor $2x$:

$$\underbrace{e^{-x^2/2}\cdot 2x}_{\text{altura}}\;\Delta x=\underbrace{e^{-u/2}}_{\text{altura}}\;\underbrace{2x\,\Delta x}_{\Delta u}$$

El área de cada franja no cambia. Prueba con otras.` },
        { title: 'Todas a la vez', state: { i: 5, all: 1 }, body: r`
Como coinciden franja por franja, coinciden en total. Los límites también se traducen: $x=2$ pasa a ser $u=4$.

$$\int_0^2 2x\,e^{-x^2/2}\,dx=\int_0^4 e^{-u/2}\,du=2-2e^{-2}\approx1.729$$

El símbolo $du=g'(x)\,dx$ no es un truco: es la regla de conversión entre anchos.` },
      ]}>
      {({ i, all }) => {
        const a = (2 * (i - 1)) / N, b = (2 * i) / N;
        const area = 2 * (phi(a * a) - phi(b * b));
        const strips = Array.from({ length: N }, (_, k) => [(2 * k) / N, (2 * (k + 1)) / N]);
        return (<>
          <div className="duo">
            <Plot h={235} x={[0, 4.3]} y={[0, 1.4]} xl="x" yl="2x·exp(−x²/2)" label="Integrando en la variable x">
              {(s) => (<>
                <Area s={s} f={left} a={0} b={2} />
                {all > 0 && strips.map(([p, q], k) => <Area key={k} s={s} f={left} a={p} b={q} cls={`line ${k % 2 ? 'c' : ''}`} />)}
                <Area s={s} f={left} a={a} b={b} cls="b line" /><Curve s={s} f={left} a={0} b={2} />
              </>)}
            </Plot>
            <Plot h={235} x={[0, 4.3]} y={[0, 1.4]} xl="u" yl="exp(−u/2)" label="Integrando en la variable u">
              {(s) => (<>
                <Area s={s} f={phi} a={0} b={4} />
                {all > 0 && strips.map(([p, q], k) => <Area key={k} s={s} f={phi} a={p * p} b={q * q} cls={`line ${k % 2 ? 'c' : ''}`} />)}
                <Area s={s} f={phi} a={a * a} b={b * b} cls="b line" /><Curve s={s} f={phi} a={0} b={4} />
              </>)}
            </Plot>
          </div>
          <Readout items={[['$\\Delta x$', fx(b - a)], ['$\\Delta u$', fx(b * b - a * a)], ['Área de la franja (ambas)', fx(area, 4)]]} />
        </>);
      }}
    </Story>
  );
}

/* Partes: el rectángulo uv */
export function PartsStory() {
  const v = (u) => 0.4 * u * u + 0.4, u1 = 1;
  return (
    <Story title="Integrar por partes es completar un rectángulo" tween={['b']}
      controls={[{ key: 'b', label: '$u_2$', min: 1.4, max: 3.2, step: 0.05 }]}
      steps={[
        { title: 'Dos cantidades que crecen juntas', state: { b: 2, k: 0 }, body: r`
Cuando $x$ avanza, $u$ y $v$ cambian a la vez y el punto $(u,v)$ dibuja una curva. El producto $uv$ es el área del rectángulo que tiene ese punto como esquina.` },
        { title: 'Dos regiones, no una', state: { b: 3, k: 1 }, body: r`
Al ir de $(u_1,v_1)$ a $(u_2,v_2)$, el rectángulo crece. Lo que gana se reparte entre dos regiones:

- la verde, **debajo** de la curva: $\int v\,du$
- la naranja, **a la izquierda** de la curva: $\int u\,dv$` },
        { title: 'La fórmula se lee en el dibujo', state: { b: 3, k: 2 }, body: r`
Rectángulo grande menos rectángulo pequeño es igual a verde más naranja:

$$u_2v_2-u_1v_1=\int v\,du+\int u\,dv$$

Despeja la que necesites:

$$\int u\,dv=uv-\int v\,du$$

La técnica cambia una región por la otra. Conviene cuando la segunda es más fácil de medir.` },
      ]}>
      {({ b, k }) => {
        const under = 0.4 * (b ** 3 - 1) / 3 + 0.4 * (b - 1), big = b * v(b), small = u1 * v(u1);
        return (<>
          <Plot x={[0, 3.6]} y={[0, 4.8]} xl="u" yl="v" label="Regiones de la integración por partes">
            {(s) => (<>
              {k > 0 && (<>
                <Area s={s} f={v} a={u1} b={b} />
                <path className="area b" d={`${s.path([[0, v(u1)], ...sample(v, u1, b, 60), [0, v(b)]])}Z`} />
                <Area s={s} f={() => v(u1)} a={0} b={u1} cls="mute" />
              </>)}
              <Poly s={s} cls="guide k" pts={[[0, v(b)], [b, v(b)], [b, 0]]} />
              <Poly s={s} cls="guide k" pts={[[0, v(u1)], [u1, v(u1)], [u1, 0]]} />
              <Curve s={s} f={v} a={0} b={3.3} cls="faint" /><Curve s={s} f={v} a={u1} b={b} />
              <Dot s={s} x={u1} y={v(u1)} /><Dot s={s} x={b} y={v(b)} />
              {k > 0 && <><Lbl s={s} x={(u1 + b) / 2 + 0.2} y={0.5} cls="a">∫ v du</Lbl><Lbl s={s} x={b * 0.32} y={v(b) * 0.68} cls="b">∫ u dv</Lbl></>}
            </>)}
          </Plot>
          <Readout items={[['$u_2v_2-u_1v_1$', fx(big - small)], ['$\\int v\\,du$', fx(under)], ['$\\int u\\,dv$', fx(big - small - under)]]} />
        </>);
      }}
    </Story>
  );
}
