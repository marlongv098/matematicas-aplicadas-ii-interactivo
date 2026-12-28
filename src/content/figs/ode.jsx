import Plot, { sample } from '../../components/Plot.jsx';
import Story, { Lab } from '../../components/Story.jsx';
import { Area, Curve, Dot, Lbl, Poly, Readout, Field, clip, fx } from '../../components/plotkit.jsx';
import { Table } from '../../components/Blocks.jsx';
import { solve, eulerStep, rk2Step, rk4Step, rk4Slopes } from '../../lib/numeric.js';

const r = String.raw;
const run = (f, y0, tf, n = 300) => solve(rk4Step, f, 0, y0, tf, n);

/* 1.4 */
export function SlopeStory() {
  const f = (t, y) => t - y, X = [0, 5], Y = [0, 4];
  const sol = (y0) => clip(run(f, y0, 5), 0, 4);
  return (
    <Story title="Una ecuación que dibuja flechas" tween={['y0']}
      controls={[{ key: 'y0', label: '$y(0)$', min: 0, max: 4, step: 0.1 }]}
      steps={[
        { title: 'En cada punto, una dirección', state: { k: 0, y0: 3 }, body: r`
Tomemos $y'=t-y$. La ecuación no dice cuánto vale $y$. Dice algo más modesto: *si pasas por este punto, tu pendiente debe ser esta*.

En $(3,1)$ la pendiente es $3-1=2$. Dibujamos allí un segmento con esa inclinación.` },
        { title: 'Todos los puntos a la vez', state: { k: 1 }, body: r`
Repite en una malla de puntos y aparece el **campo de pendientes**. Es un mapa de corrientes: en cada lugar indica hacia dónde iría una hoja que flota.

Sobre la recta $y=t$ los segmentos son horizontales, porque allí $t-y=0$.` },
        { title: 'Suelta una hoja', state: { k: 2, y0: 3 }, body: r`
Resolver la ecuación con $y(0)=3$ es soltar la hoja en ese punto y seguir la corriente. La solución es una curva **tangente al campo en todos sus puntos**.

Mueve $y(0)$: la ecuación es la misma, pero el punto de partida elige la curva.` },
        { title: 'Una familia que no se cruza', state: { k: 3 }, body: r`
La solución general es una familia, una curva por cada constante:

$$y=t-1+Ce^{-t}$$

Dos curvas nunca se cruzan. Si lo hicieran, en el cruce habría dos direcciones y la ecuación solo permite una. Observa también que todas se acercan a la recta $y=t-1$: a la larga, el punto de partida se olvida.` },
      ]}>
      {({ k, y0 }) => (<>
        <Plot x={X} y={Y} xl="t" yl="y" label="Campo de pendientes de y' = t - y">
          {(s) => (<>
            {k > 0 && <Field s={s} f={f} x={X} y={Y} />}
            {k === 0 && <><Poly s={s} cls="guide solid" pts={[[2.7, 0.4], [3.3, 1.6]]} /><Dot s={s} x={3} y={1} /><Lbl s={s} x={3} y={1} dx={18} dy={14} anchor="start">pendiente 2</Lbl></>}
            {k === 1 && <Poly s={s} cls="guide" pts={[[0, 0], [4, 4]]} />}
            {k === 3 && [0, 0.8, 1.6, 2.4, 3.2, 4].map((c) => <Poly key={c} s={s} cls="curve thin faint" pts={sol(c)} />)}
            {k === 3 && <Poly s={s} cls="guide c" pts={[[1, 0], [5, 4]]} />}
            {k > 1 && <><Poly s={s} pts={sol(y0)} /><Dot s={s} x={0} y={y0} /></>}
          </>)}
        </Plot>
        {k > 1 && <Readout items={[['$y(0)$', fx(y0, 1)], ['$C=y(0)+1$', fx(y0 + 1, 1)], ['$y(5)$', fx(4 + (y0 + 1) * Math.exp(-5))]]} />}
      </>)}
    </Story>
  );
}

export function PhaseStory() {
  const g = (y) => 0.8 * y * (1 - y / 10);
  return (
    <Story title="Equilibrios: leer el futuro sin resolver" tween={['y0']}
      controls={[{ key: 'y0', label: '$y(0)$', min: 0, max: 14, step: 0.1 }]}
      steps={[
        { title: 'Grafica el cambio contra el estado', state: { y0: 2 }, body: r`
Cuando la ecuación no depende del tiempo, como $y'=0.8\,y\,(1-y/10)$, hay un dibujo aún más simple: $y'$ en vertical y $y$ en horizontal (figura de arriba).

Donde la curva está sobre el eje, $y$ crece. Donde está debajo, $y$ decrece.` },
        { title: 'Los ceros son equilibrios', state: { y0: 10 }, body: r`
En $y=0$ y en $y=10$ la curva corta el eje: el cambio es cero y el sistema se queda quieto. Son soluciones constantes, rectas horizontales en la figura de abajo.` },
        { title: 'Las flechas deciden la estabilidad', state: { y0: 13 }, body: r`
Alrededor de $10$ las flechas **apuntan hacia** él: si te desvías, regresas. Es un equilibrio *estable*. Alrededor de $0$ **se alejan**: es *inestable*.

Regla rápida: estable si la curva cruza el eje bajando, inestable si cruza subiendo.` },
      ]}>
      {({ y0 }) => {
        const pts = run((t, y) => g(y), y0, 10);
        const arrow = (s, y) => { const d = Math.sign(g(y)); const X = s.sx(y), Y = s.sy(0); return <path key={y} className="dot" d={`M${X + 9 * d},${Y}l${-13 * d},-7v14Z`} />; };
        return (<>
          <div className="duo">
            <Plot h={235} x={[0, 14]} y={[-5, 3]} xl="y" yl="y′" label="Cambio contra estado">
              {(s) => (<>
                <Curve s={s} f={g} a={0} b={14} />{[1.7, 4, 6.3, 8.4, 11.6, 13.2].map((y) => arrow(s, y))}
                <Dot s={s} x={0} y={0} r={6} cls="c" /><Dot s={s} x={10} y={0} r={6} cls="c" />
                <Poly s={s} cls="guide" pts={[[y0, 0], [y0, g(y0)]]} /><Dot s={s} x={y0} y={g(y0)} cls="a" />
              </>)}
            </Plot>
            <Plot h={235} x={[0, 10]} y={[0, 14]} xl="t" yl="y" label="Solución en el tiempo">
              {(s) => (<><Poly s={s} cls="guide c" pts={[[0, 10], [10, 10]]} /><Poly s={s} pts={pts} /><Dot s={s} x={0} y={y0} cls="a" /></>)}
            </Plot>
          </div>
          <Readout items={[['$y(0)$', fx(y0, 1)], ["$y'(0)$", fx(g(y0))], ['$y(10)$', fx(pts.at(-1)[1])]]} />
        </>);
      }}
    </Story>
  );
}

/* 1.4.1 */
export function EqualAreasStory() {
  const h = (t) => t / 2, q = (y) => 1 / y;
  return (
    <Story title="Separar variables es igualar dos áreas" tween={['t']}
      controls={[{ key: 't', label: '$t$', min: 0, max: 2.6, step: 0.02 }]}
      steps={[
        { title: 'Cada variable en su lado', state: { t: 0.8 }, body: r`
Tomemos $y'=\tfrac12\,t\,y$ con $y(0)=1$. Reúne todo lo que tiene $y$ a la izquierda y todo lo que tiene $t$ a la derecha:

$$\frac{dy}{y}=\frac{t}{2}\,dt$$

Cada lado es el área de una franja delgada: abajo, una franja bajo $1/y$; arriba, una bajo $t/2$.` },
        { title: 'Dos relojes sincronizados', state: { t: 1.6 }, body: r`
La ecuación exige que, en cada instante, las dos franjas tengan **la misma área**. Entonces también son iguales las áreas acumuladas:

$$\int_1^{y}\frac{du}{u}=\int_0^t\frac{s}{2}\,ds$$

Mueve $t$: arriba el área crece, y abajo $y$ tiene que avanzar lo justo para igualarla.` },
        { title: 'Por qué $y$ se dispara', state: { t: 2.5 }, body: r`
Mientras $y$ aumenta, la altura $1/y$ disminuye. Para reunir la misma área, $y$ debe avanzar cada vez más. Ese es el crecimiento explosivo, visto geométricamente.` },
        { title: 'Despejar', state: { t: 2.5 }, body: r`
Calculadas las dos áreas, solo queda álgebra:

$$\ln y=\frac{t^2}{4}\quad\Rightarrow\quad y=e^{t^2/4}$$

Verifícalo: $y'=\tfrac t2e^{t^2/4}=\tfrac12\,t\,y$, y además $y(0)=1$.` },
      ]}>
      {({ t }) => {
        const y = Math.exp((t * t) / 4);
        return (<>
          <div className="duo">
            <Plot h={235} x={[0, 6]} y={[0, 1.6]} xl="t" yl="t/2" label="Área en la variable t">
              {(s) => (<><Area s={s} f={h} a={0} b={t} /><Curve s={s} f={h} a={0} b={3} /><Dot s={s} x={t} y={h(t)} /></>)}
            </Plot>
            <Plot h={235} x={[0, 6]} y={[0, 1.6]} xl="y" yl="1/y" label="Área en la variable y">
              {(s) => (<><Area s={s} f={q} a={1} b={y} cls="b" /><Curve s={s} f={q} a={0.65} b={6} cls="alt" /><Dot s={s} x={y} y={q(y)} /></>)}
            </Plot>
          </div>
          <Readout items={[['$t$', fx(t, 2)], ['Área en $t$', fx((t * t) / 4)], ['Área en $y$', fx(Math.log(y))], ['$y$', fx(y)]]} />
        </>);
      }}
    </Story>
  );
}

export const HalvingLab = () => (
  <Lab title="Mismo tiempo, misma proporción" init={{ k: 0.35 }} controls={[{ key: 'k', label: '$k$', min: 0.2, max: 1.2, step: 0.05 }]}
    hint="Los escalones tienen igual ancho, y cada uno baja a la mitad de la altura anterior.">
    {({ k }) => {
      const H = Math.LN2 / k, f = (t) => Math.exp(-k * t);
      return (<>
        <Plot x={[0, 10]} y={[0, 1.1]} xl="t" yl="y / y₀" h={290} label="Decaimiento exponencial con sus vidas medias">
          {(s) => (<>
            {Array.from({ length: Math.min(8, Math.floor(10 / H)) }, (_, i) => i).map((i) => (<g key={i}>
              <Poly s={s} cls="guide" pts={[[i * H, f(i * H)], [(i + 1) * H, f(i * H)], [(i + 1) * H, f((i + 1) * H)]]} />
              <Dot s={s} x={(i + 1) * H} y={f((i + 1) * H)} />
              {i < 3 && <Lbl s={s} x={(i + 1) * H} y={f((i + 1) * H)} dx={6} dy={-8} anchor="start">{['1/2', '1/4', '1/8'][i]}</Lbl>}</g>))}
            <Curve s={s} f={f} a={0} b={10} />
          </>)}
        </Plot>
        <Readout items={[['Semivida $\\ln2/k$', fx(H)], ['Constante de tiempo $1/k$', fx(1 / k)]]} />
      </>);
    }}
  </Lab>
);

/* 1.4.2 */
const p = 0.3, w = 0.5, A = (2 * p) / (p * p + w * w);
const yp = (t) => 4 + A * (p * Math.sin(w * t) - w * Math.cos(w * t));
export function DecompStory() {
  return (
    <Story title="Una respuesta que queda y otra que se apaga" tween={['y0']}
      controls={[{ key: 'y0', label: '$y(0)$', min: 0, max: 8, step: 0.1 }]}
      steps={[
        { title: 'Todas las soluciones', state: { y0: 7.5, k: 0 }, body: r`
La ecuación $y'+0.3\,y=0.3\,(4+2\operatorname{sen}(t/2))$ describe, por ejemplo, un tanque cuya entrada oscila. Desde cualquier inicio, las curvas terminan juntas.` },
        { title: 'La que marca el ritmo', state: { k: 1 }, body: r`
Una de ellas, $y_p$, oscila sin transitorio desde el principio. Es una **solución particular**: la respuesta que impone la entrada $q(t)$.` },
        { title: 'La distancia se encoge', state: { k: 2 }, body: r`
Mide la separación vertical entre tu curva y $y_p$. Al restar las dos ecuaciones, la entrada $q$ se cancela y queda

$$(y-y_p)'+p\,(y-y_p)=0$$

La separación cumple la ecuación **homogénea**, así que decae: $y-y_p=Ce^{-pt}$.` },
        { title: 'La estructura completa', state: { k: 2, y0: 0.5 }, body: r`
$$y=\underbrace{Ce^{-pt}}_{\text{lo que se apaga}}+\underbrace{y_p(t)}_{\text{lo que queda}}$$

La constante $C$ guarda la memoria del inicio, y esa memoria se borra. En ingeniería se habla de régimen *transitorio* y *estacionario*.` },
      ]}>
      {({ y0, k }) => {
        const C = y0 - yp(0), y = (t) => yp(t) + C * Math.exp(-p * t);
        return (<>
          <Plot x={[0, 24]} y={[0, 8]} xl="t" yl="y" label="Soluciones de una ecuación lineal que convergen">
            {(s) => (<>
              {[0, 2, 4, 6, 8].map((c) => <Curve key={c} s={s} f={(t) => yp(t) + (c - yp(0)) * Math.exp(-p * t)} a={0} b={24} cls="thin faint" />)}
              {k > 1 && Array.from({ length: 14 }, (_, i) => i).map((t) => <Poly key={t} s={s} cls="guide solid" pts={[[t, yp(t)], [t, y(t)]]} />)}
              {k > 0 && <Curve s={s} f={yp} a={0} b={24} cls="third" />}
              <Curve s={s} f={y} a={0} b={24} /><Dot s={s} x={0} y={y0} />
              {k > 0 && <Lbl s={s} x={17} y={yp(17)} dy={-14} cls="c">yₚ</Lbl>}
            </>)}
          </Plot>
          <Readout items={[['$C$', fx(C, 2)], ['Separación en $t=5$', fx(C * Math.exp(-p * 5))], ['Separación en $t=15$', fx(C * Math.exp(-p * 15))]]} />
        </>);
      }}
    </Story>
  );
}

export function MuStory() {
  const a = 0.5, y = (y0, t) => 4 + (y0 - 4) * Math.exp(-a * t), T = 3;
  return (
    <Story title="El factor integrante estira el papel" tween={['s']}
      controls={[{ key: 's', label: 'estirar', min: 0, max: 1, step: 0.02 }]}
      steps={[
        { title: 'Curvas que se aprietan', state: { s: 0 }, body: r`
Estas son soluciones de $y'+0.5\,y=2$. Se acercan entre sí, y por eso la pendiente depende de la altura $y$. Eso impide integrar directamente: a la derecha aparece la propia incógnita.` },
        { title: 'Estira cada vertical', state: { s: 1 }, body: r`
Imagina el papel de goma. En el instante $t$ lo estiras verticalmente por un factor $\mu(t)=e^{0.5t}$, justo el que compensa el apretón $e^{-0.5t}$.

Las curvas quedan **paralelas**: la misma curva, trasladada hacia arriba o hacia abajo.` },
        { title: 'Paralelas significa integrable', state: { s: 1 }, body: r`
Si todas las curvas tienen la misma pendiente en cada $t$, esa pendiente ya no depende de la altura. Para $w=\mu y$ queda

$$(\mu y)'=\mu\,q$$

que se resuelve con una sola integral. La constante $C$ es la traslación vertical entre curvas.` },
      ]}>
      {({ s: q }) => {
        const m = (t) => Math.exp(q * a * t), top = 8.6 + q * 14.4;
        return (<>
          <Plot x={[0, T]} y={[0, top]} xl="t" yl={q > 0.5 ? 'μ·y' : 'y'} label="Soluciones estiradas por el factor integrante">
            {(s) => (<>
              {[0, 2, 4, 6, 8].map((c, i) => <Curve key={c} s={s} f={(t) => m(t) * y(c, t)} a={0} b={T} cls={i % 2 ? 'alt' : ''} />)}
              {[0.1, 1, 2, 2.9].map((t) => <Poly key={t} s={s} cls="guide c" pts={[[t, m(t) * y(4, t)], [t, m(t) * y(8, t)]]} />)}
            </>)}
          </Plot>
          <Readout items={[['Separación en $t=0$', fx(4, 2)], ['Separación en $t=3$', fx(m(3) * (y(8, 3) - y(4, 3)), 2)]]} />
        </>);
      }}
    </Story>
  );
}

/* 1.5 */
const h0 = (t, y) => y - t * t + 1;
const exact = (t) => (t + 1) ** 2 - 0.5 * Math.exp(t);
export function EulerJumpStory() {
  return (
    <Story title="Por qué se acumula el error" controls={[{ key: 'n', label: 'pasos $n$', min: 2, max: 16 }]}
      steps={[
        { title: 'Camina por la tangente', state: { n: 4, k: 1, fam: 0 }, body: r`
Para $y'=y-t^2+1$ conocemos el punto inicial $(0,\,0.5)$, y la ecuación da la pendiente allí. Sin más información, lo razonable es avanzar **en línea recta** durante un tiempo corto $h$.` },
        { title: 'Caes en otra corriente', state: { n: 4, k: 1, fam: 1 }, body: r`
La solución verdadera se curvó y tú no. El punto donde caes está sobre **otra** curva de la familia (línea morada). La distancia vertical en este primer paso es el *error local*, proporcional a $h^2$.` },
        { title: 'Y sigues la corriente equivocada', state: { n: 4, k: 4, fam: 1 }, body: r`
Desde allí la ecuación te orienta bien, pero para la curva equivocada. Cada paso salta a una nueva, y en este ejemplo las curvas además se separan, de modo que los errores antiguos crecen.` },
        { title: 'Muchos errores pequeños', state: { n: 16, k: 16, fam: 1 }, body: r`
Con $h$ más corto, cada salto es del orden de $h^2$, pero hay $(t_f-t_0)/h$ saltos. En total:

$$\frac1h\cdot h^2=h$$

Por eso Euler es de **orden 1**: la mitad del paso, cerca de la mitad del error, a cambio del doble de trabajo.` },
      ]}>
      {({ n, k, fam }) => {
        const all = solve(eulerStep, h0, 0, 0.5, 2, n), shown = all.slice(0, Math.min(k >= 4 ? n : k, n) + 1), [tl, yl] = shown.at(-1);
        return (<>
          <Plot x={[0, 2]} y={[0, 6]} xl="t" yl="y" label={`Euler con ${n} pasos sobre la familia de soluciones`}>
            {(s) => (<>
              <Field s={s} f={h0} x={[0, 2]} y={[0, 6]} />
              {fam > 0 && shown.slice(1).map(([t, y]) => { const C = (y - (t + 1) ** 2) * Math.exp(-t); return <Poly key={t} s={s} cls="curve third thin" pts={clip(sample((z) => (z + 1) ** 2 + C * Math.exp(z), t, 2, 60), 0, 6)} />; })}
              <Curve s={s} f={exact} a={0} b={2} />
              <Poly s={s} cls="curve alt" pts={shown} />{shown.map(([t, y]) => <Dot key={t} s={s} x={t} y={y} r={n > 8 ? 3 : 5} />)}
              <Poly s={s} cls="guide" pts={[[tl, yl], [tl, exact(tl)]]} />
              <Lbl s={s} x={1.3} y={exact(1.3)} dx={-12} dy={-12} cls="a">exacta</Lbl>
            </>)}
          </Plot>
          <Readout items={[['$h$', fx(2 / n)], ['Euler', fx(yl)], ['Exacta', fx(exact(tl))], ['Error', fx(exact(tl) - yl)]]} />
        </>);
      }}
    </Story>
  );
}

export const StabilityLab = () => (
  <Lab title="Cuando el paso es demasiado largo" init={{ h: 0.15 }} controls={[{ key: 'h', label: '$h$', min: 0.05, max: 0.6, step: 0.01 }]}
    hint="Cruza $h=0.25$ (empieza a oscilar) y $h=0.5$ (empieza a crecer).">
    {({ h }) => {
      const n = Math.floor(4 / h), pts = solve(eulerStep, (t, y) => -4 * y, 0, 1, n * h, n), q = 1 - 4 * h;
      return (<>
        <Plot x={[0, 4]} y={[-2, 2]} xl="t" yl="y" h={300} label="Euler para y' = -4y">
          {(s) => (<><Curve s={s} f={(t) => Math.exp(-4 * t)} a={0} b={4} /><Poly s={s} cls="curve alt" pts={clip(pts, -2, 2)} />{clip(pts, -2, 2).map(([t, y]) => <Dot key={t} s={s} x={t} y={y} r={3.5} />)}</>)}
        </Plot>
        <Readout items={[['Factor por paso $1-4h$', fx(q, 2)], ['Comportamiento', q >= 0 ? 'decae bien' : q > -1 + 1e-9 ? 'oscila y decae' : Math.abs(q + 1) < 1e-9 ? 'oscila sin decaer' : 'explota']]} />
      </>);
    }}
  </Lab>
);

export function MidSlopeStory() {
  const y0 = 0.5, h = 2, k1 = h0(0, y0), ym = y0 + (h / 2) * k1, k2 = h0(1, ym), y1 = y0 + h * k2;
  return (
    <Story title="Explorar antes de avanzar"
      steps={[
        { title: 'Euler decide demasiado pronto', state: { k: 0 }, body: r`
Exageremos con un único paso $h=2$. Euler usa la pendiente del **inicio** durante todo el trayecto. Si la curva se dobla, esa pendiente queda anticuada enseguida.` },
        { title: 'Envía un explorador', state: { k: 1 }, body: r`
Camina solo hasta la mitad con la pendiente inicial. Ese punto no es la respuesta: es un lugar desde donde mirar. Pregunta allí la pendiente:

$$k_2=f\!\left(t_0+\tfrac h2,\;y_0+\tfrac h2k_1\right)$$` },
        { title: 'Vuelve y usa lo aprendido', state: { k: 2 }, body: r`
Regresa al inicio y da el paso completo con $k_2$. La pendiente de la mitad representa mejor a todo el tramo, por la misma razón que el **punto medio** le gana al extremo cuando se integra.

Este es el método de Runge-Kutta de orden 2.` },
      ]}>
      {({ k }) => (<>
        <Plot x={[0, 2.3]} y={[0, 6]} xl="t" yl="y" label="Pendiente del inicio y pendiente de la mitad">
          {(s) => (<>
            <Field s={s} f={h0} x={[0, 2.3]} y={[0, 6]} /><Curve s={s} f={exact} a={0} b={2.2} />
            <Poly s={s} cls={k ? 'guide k' : 'curve alt'} pts={[[0, y0], [2, y0 + h * k1]]} /><Dot s={s} x={2} y={y0 + h * k1} /><Lbl s={s} x={2} y={y0 + h * k1} dy={22}>Euler</Lbl>
            {k > 0 && <><Dot s={s} x={1} y={ym} cls="c" /><Poly s={s} cls="curve third" pts={[[0.75, ym - 0.25 * k2], [1.25, ym + 0.25 * k2]]} /><Lbl s={s} x={1} y={ym} dx={10} dy={22} cls="c">k₂</Lbl></>}
            {k > 1 && <><Poly s={s} cls="curve third" pts={[[0, y0], [2, y1]]} /><Dot s={s} x={2} y={y1} cls="c" /><Lbl s={s} x={2} y={y1} dx={14} dy={20} cls="c">RK2</Lbl></>}
            <Dot s={s} x={0} y={y0} />
          </>)}
        </Plot>
        <Readout items={[['Euler', fx(y0 + h * k1)], ...(k > 1 ? [['RK2', fx(y1)]] : []), ['Exacta', fx(exact(2))]]} />
      </>)}
    </Story>
  );
}

export function Rk4Story() {
  const h = 2, ks = rk4Slopes(h0, 0, 0.5, h), [k1, k2, k3] = ks, end = rk4Step(h0, 0, 0.5, h);
  const pr = [[0, 0.5], [1, 0.5 + k1], [1, 0.5 + k2], [2, 0.5 + 2 * k3]];
  const names = ['k₁', 'k₂', 'k₃', 'k₄'], off = [[16, -12], [16, 24], [-18, -12], [-22, 6]];
  return (
    <Story title="Cuatro miradas para un solo paso"
      steps={[
        { title: '$k_1$: aquí', state: { n: 1 }, body: r`
La pendiente en el punto de partida. Es todo lo que usaba Euler.

$$k_1=f(t_n,\,y_n)$$` },
        { title: '$k_2$: a mitad de camino', state: { n: 2 }, body: r`
Avanza medio paso con $k_1$ y mira de nuevo.

$$k_2=f\!\left(t_n+\tfrac h2,\,y_n+\tfrac h2k_1\right)$$` },
        { title: '$k_3$: la mitad, corregida', state: { n: 3 }, body: r`
Vuelve al inicio y repite el medio paso, ahora con $k_2$. Llegas al mismo instante, pero a un punto mejor.

$$k_3=f\!\left(t_n+\tfrac h2,\,y_n+\tfrac h2k_2\right)$$` },
        { title: '$k_4$: al final', state: { n: 4 }, body: r`
Cruza el tramo completo con $k_3$ y mira la pendiente de llegada.

$$k_4=f(t_n+h,\,y_n+hk_3)$$` },
        { title: 'Promedia con los pesos de Simpson', state: { n: 5 }, body: r`
$$y_{n+1}=y_n+\frac h6\,(k_1+2k_2+2k_3+k_4)$$

Junta las dos miradas centrales y lee los pesos: $1$ para el inicio, $4$ para el centro, $1$ para el final. **Es la regla de Simpson** aplicada a la pendiente.` },
      ]}>
      {({ n }) => (<>
        <Plot x={[0, 2.4]} y={[0, 8]} xl="t" yl="y" label="Las cuatro pendientes de Runge-Kutta">
          {(s) => (<>
            <Curve s={s} f={exact} a={0} b={2.4} cls="faint" />
            {pr.slice(0, Math.min(n, 4)).map(([t, y], i) => (<g key={i}>
              {i > 0 && i === n - 1 && <Poly s={s} cls="guide k" pts={[[0, 0.5], [t, y]]} />}
              <Poly s={s} cls="guide solid" pts={[[t - (i ? 0.18 : 0), y - (i ? 0.18 : 0) * ks[i]], [t + 0.3, y + 0.3 * ks[i]]]} /><Dot s={s} x={t} y={y} />
              <Lbl s={s} x={t} y={y} dx={off[i][0]} dy={off[i][1]} cls="b">{names[i]}</Lbl></g>))}
            {n === 5 && <><Poly s={s} cls="curve third" pts={[[0, 0.5], [2, end]]} /><Dot s={s} x={2} y={end} r={7} cls="c" /><Lbl s={s} x={2} y={end} dx={24} dy={20} cls="c">RK4</Lbl></>}
          </>)}
        </Plot>
        <Readout items={n === 5 ? [['RK4 (un paso)', fx(end)], ['Exacta', fx(exact(2))], ['Euler (un paso)', fx(0.5 + 2 * k1)]] : names.slice(0, n).map((q, i) => [q, fx(ks[i])])} />
      </>)}
    </Story>
  );
}

export const SolverLab = () => (
  <Lab title="Los tres métodos en la misma carrera" init={{ n: 3 }} controls={[{ key: 'n', label: 'pasos $n$', min: 1, max: 20 }]}>
    {({ n }) => {
      const [e, m, k] = [eulerStep, rk2Step, rk4Step].map((q) => solve(q, h0, 0, 0.5, 2, n)), er = (z) => Math.abs(z.at(-1)[1] - exact(2)).toExponential(1);
      return (<>
        <Plot x={[0, 2]} y={[0, 6]} xl="t" yl="y" h={320} label={`Euler, RK2 y RK4 con ${n} pasos`}>
          {(s) => (<><Curve s={s} f={exact} a={0} b={2} cls="faint" />
            <Poly s={s} pts={e} cls="curve alt" /><Poly s={s} pts={m} cls="curve" /><Poly s={s} pts={k} cls="curve third" />
            {k.map(([t, y]) => <Dot key={t} s={s} x={t} y={y} r={4} cls="c" />)}{e.map(([t, y]) => <Dot key={t} s={s} x={t} y={y} r={3} />)}</>)}
        </Plot>
        <Readout items={[['Error de Euler (naranja)', er(e)], ['Error de RK2 (verde)', er(m)], ['Error de RK4 (morado)', er(k)]]} />
      </>);
    }}
  </Lab>
);

export const StepTable = ({ method }) => {
  const n = 4, h = 0.5, pts = solve(method === 'rk4' ? rk4Step : eulerStep, h0, 0, 0.5, 2, n);
  if (method === 'rk4') {
    return <Table head={['$t_n$', '$y_n$', '$k_1$', '$k_2$', '$k_3$', '$k_4$', 'exacta']} rows={pts.map(([t, y], i) => [fx(t, 1), fx(y, 5), ...(i < n ? rk4Slopes(h0, t, y, h).map((k) => fx(k, 4)) : ['', '', '', '']), fx(exact(t), 5)])} />;
  }
  return <Table head={['$t_n$', '$y_n$', '$f(t_n,y_n)$', 'exacta', 'error']} rows={pts.map(([t, y], i) => [fx(t, 1), fx(y, 4), i < n ? fx(h0(t, y), 4) : '', fx(exact(t), 4), fx(exact(t) - y, 4)])} />;
};

/* 1.6 */
export function CapStory() {
  const K = 500, q = 0.4, P0 = 20, P = (t) => K / (1 + (K / P0 - 1) * Math.exp(-q * t)), g = (x) => q * x * (1 - x / K), T = Math.log(24) / q;
  return (
    <Story title="De dónde sale la forma de S" tween={['t']} controls={[{ key: 't', label: '$t$', min: 0, max: 20, step: 0.1 }]}
      steps={[
        { title: 'Pocos individuos', state: { t: 2 }, body: r`
Arriba, la velocidad de crecimiento según el tamaño $P$: una parábola con ceros en $0$ y en $K=500$. Al comienzo estás a la izquierda: hay espacio de sobra, pero pocos que se reproduzcan. El crecimiento es casi exponencial.` },
        { title: 'La cima', state: { t: T }, body: r`
La parábola es simétrica, así que su punto más alto está en $P=K/2$. Allí la población crece lo más rápido posible, a razón de $rK/4=50$ por unidad de tiempo.

En la curva de abajo ese instante es el **punto de inflexión**: deja de acelerar y empieza a frenar.` },
        { title: 'El freno', state: { t: 16 }, body: r`
Al otro lado de la cima el factor $1-P/K$ domina: cada individuo nuevo encuentra menos recursos. La velocidad cae a cero y la curva se aplana hacia la capacidad de carga $K$.

La **S** es el recorrido por la parábola, visto en el tiempo.` },
      ]}>
      {({ t }) => (<>
        <div className="duo">
          <Plot h={235} x={[0, 540]} y={[-10, 60]} xl="P" yl="P′" label="Velocidad de crecimiento contra población">
            {(s) => (<><Curve s={s} f={g} a={0} b={520} cls="alt" /><Poly s={s} cls="guide c" pts={[[K / 2, 0], [K / 2, 50]]} /><Dot s={s} x={P(t)} y={g(P(t))} r={7} cls="a" /></>)}
          </Plot>
          <Plot h={235} x={[0, 20]} y={[0, 540]} xl="t" yl="P" label="Población en el tiempo">
            {(s) => (<><Poly s={s} cls="guide k" pts={[[0, K], [20, K]]} /><Poly s={s} cls="guide c" pts={[[0, K / 2], [T, K / 2]]} /><Curve s={s} f={P} a={0} b={20} cls="faint" /><Curve s={s} f={P} a={0} b={Math.max(0.01, t)} /><Dot s={s} x={t} y={P(t)} r={7} cls="a" /></>)}
          </Plot>
        </div>
        <Readout items={[['$t$', fx(t, 1)], ['$P$', fx(P(t), 0)], ["$P'$", fx(g(P(t)), 1)]]} />
      </>)}
    </Story>
  );
}

export function SirStory() {
  const sim = (b, c) => {
    const dt = 0.25, F = ([S, I]) => [-b * S * I, b * S * I - c * I], add = (u, k, h) => [u[0] + h * k[0], u[1] + h * k[1]];
    let u = [0.99, 0.01]; const out = [[0, ...u]];
    for (let i = 1; i <= 400; i++) {
      const a = F(u), d = F(add(u, a, dt / 2)), e = F(add(u, d, dt / 2)), g = F(add(u, e, dt));
      u = [0, 1].map((j) => u[j] + (dt / 6) * (a[j] + 2 * d[j] + 2 * e[j] + g[j])); out.push([i * dt, ...u]);
    }
    return out;
  };
  return (
    <Story title="Una epidemia sube y baja" tween={['b', 'c']}
      controls={[{ key: 'b', label: '$\\beta$', min: 0.05, max: 1, step: 0.01 }, { key: 'c', label: '$\\gamma$', min: 0.05, max: 0.6, step: 0.01 }]}
      steps={[
        { title: 'Tres grupos', state: { b: 0.5, c: 0.2 }, body: r`
Divide la población en susceptibles $S$, infectados $I$ y recuperados $R$, medidos como fracciones. Los contagios ocurren al encontrarse $S$ e $I$, con intensidad $\beta$. La recuperación avanza a ritmo $\gamma$:

$$S'=-\beta SI,\quad I'=\beta SI-\gamma I,\quad R'=\gamma I$$` },
        { title: 'El instante del pico', state: { b: 0.5, c: 0.2 }, body: r`
Factoriza: $I'=(\beta S-\gamma)\,I$. Los infectados suben mientras $S>\gamma/\beta$ y bajan después. El pico ocurre **justo cuando** $S$ cruza ese umbral, la línea punteada.

La epidemia no se frena porque se acaben los infectados, sino porque escasean los susceptibles.` },
        { title: 'Aplanar la curva', state: { b: 0.3, c: 0.2 }, body: r`
Reduce $\beta$, es decir, los contactos. El umbral $\gamma/\beta$ sube, el pico llega más tarde y es más bajo. Al comienzo, cuando $S\approx1$, todo depende de

$$R_0=\frac\beta\gamma$$` },
        { title: 'Sin epidemia', state: { b: 0.15, c: 0.2 }, body: r`
Si $R_0<1$, cada infectado contagia en promedio a menos de una persona y $I$ decrece desde el principio.` },
      ]}>
      {({ b, c }) => {
        const d = sim(b, c), pk = d.reduce((q, u) => (u[2] > q[2] ? u : q));
        return (<>
          <Plot x={[0, 100]} y={[0, 1]} xl="días" label="Modelo SIR">
            {(s) => (<>
              {c / b < 1 && <Poly s={s} cls="guide k" pts={[[0, c / b], [100, c / b]]} />}
              <Poly s={s} pts={d.map((u) => [u[0], u[1]])} /><Poly s={s} cls="curve alt" pts={d.map((u) => [u[0], u[2]])} /><Poly s={s} cls="curve third" pts={d.map((u) => [u[0], 1 - u[1] - u[2]])} />
              {pk[0] > 0 && <><Poly s={s} cls="guide" pts={[[pk[0], 0], [pk[0], pk[1]]]} /><Dot s={s} x={pk[0]} y={pk[2]} /><Dot s={s} x={pk[0]} y={pk[1]} cls="a" /></>}
              <Lbl s={s} x={95} y={d.at(-20)[1]} dy={-10} cls="a">S</Lbl><Lbl s={s} x={95} y={1 - d.at(-20)[1] - d.at(-20)[2]} dy={18} cls="c">R</Lbl><Lbl s={s} x={pk[0]} y={pk[2]} dx={14} dy={-8} cls="b">I</Lbl>
            </>)}
          </Plot>
          <Readout items={[['$R_0$', fx(b / c, 2)], ['Pico de $I$', `${(100 * pk[2]).toFixed(1)} %`], ['Día del pico', fx(pk[0], 0)], ['Umbral $\\gamma/\\beta$', c / b < 1 ? fx(c / b, 2) : 'no se alcanza']]} />
        </>);
      }}
    </Story>
  );
}

const CTX = {
  frio: { name: 'Enfriamiento', y0: 90, inf: 22, unit: '°C', t: 'min', eq: "$T'=-k(T-T_a)$, con $\\tau=1/k$" },
  tanque: { name: 'Mezcla', y0: 0, inf: 80, unit: 'g/L', t: 'min', eq: "$c'=\\frac qV(c_{in}-c)$, con $\\tau=V/q$" },
  rc: { name: 'Circuito RC', y0: 0, inf: 95, unit: 'V', t: 'ms', eq: "$v'=\\frac{1}{RC}(V-v)$, con $\\tau=RC$" },
  inv: { name: 'Inventario', y0: 15, inf: 70, unit: 'unid.', t: 'días', eq: "$I'=R-kI$, con $\\tau=1/k$" },
};
export const RelaxLab = () => (
  <Lab title="Cuatro problemas, una sola curva" init={{ tau: 4, c: 'frio' }} controls={[{ key: 'tau', label: '$\\tau$', min: 1, max: 8, step: 0.5 }]}
    hint="Tras un tiempo $\tau$ se ha recorrido el 63 % del camino al equilibrio; tras $3\tau$, el 95 %.">
    {({ tau, c }, set) => {
      const q = CTX[c], f = (t) => q.inf + (q.y0 - q.inf) * Math.exp(-t / tau);
      return (<>
        <div className="tabs" role="group" aria-label="Contexto">{Object.entries(CTX).map(([k, v]) => <button key={k} aria-pressed={k === c} onClick={() => set('c', k)}>{v.name}</button>)}</div>
        <Plot x={[0, 24]} y={[0, 100]} xl={`t (${q.t})`} yl={q.unit} h={300} label={`Relajación al equilibrio: ${q.name}`}>
          {(s) => (<><Poly s={s} cls="guide k" pts={[[0, q.inf], [24, q.inf]]} /><Curve s={s} f={f} a={0} b={24} />
            {[1, 2, 3].map((i) => <g key={i}><Poly s={s} cls="guide" pts={[[i * tau, 0], [i * tau, f(i * tau)]]} /><Dot s={s} x={i * tau} y={f(i * tau)} /><Lbl s={s} x={i * tau} y={0} dy={-6} dx={6} anchor="start">{i === 1 ? 'τ' : `${i}τ`}</Lbl></g>)}</>)}
        </Plot>
        <Readout items={[[q.eq, `${q.name}`], ['Valor en $\\tau$', `${fx(f(tau), 1)} ${q.unit}`], ['Valor en $3\\tau$', `${fx(f(3 * tau), 1)} ${q.unit}`]]} />
      </>);
    }}
  </Lab>
);
