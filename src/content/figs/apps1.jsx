// Figuras de las aplicaciones del capítulo 1 (1.1.x, 1.3.4 y 1.6.x).
import Plot from '../../components/Plot.jsx';
import Story, { Lab } from '../../components/Story.jsx';
import { Plane, Arrow, Shape } from '../../components/plane.jsx';
import { Area, Curve, Dot, Lbl, Poly, Readout, fx } from '../../components/plotkit.jsx';

const r = String.raw;

/* 1.1.1 */
export function RodStory() {
  const rho = (x) => 2 + 0.6 * x, m = (x) => 2 * x + 0.3 * x * x;
  return (
    <Story title="Pesar una varilla trozo a trozo" tween={['x']}
      controls={[{ key: 'x', label: 'hasta $x$', min: 0.2, max: 4, step: 0.05 }]}
      steps={[
        { title: 'Más oscuro, más denso', state: { x: 4, k: 0 }, body: r`
La barra de color es la varilla. Su densidad es $\rho(x)=2+0.6x$ kg/m: el extremo izquierdo tiene 2 kg por metro y el derecho, 4.4.

La gráfica muestra lo mismo con una altura en lugar de un color.` },
        { title: 'Un trozo delgado', state: { x: 2, k: 1 }, body: r`
En un trozo de longitud $dx$ la densidad casi no cambia. Su masa es *densidad por longitud*:

$$dm=\rho(x)\,dx$$

En la gráfica es una franja: su altura es la densidad y su ancho, la longitud del trozo.` },
        { title: 'Acumula hasta $x$', state: { x: 2, k: 2 }, body: r`
La masa de los primeros $x$ metros es la suma de las franjas, es decir, el área sombreada:

$$m(x)=\int_0^x(2+0.6t)\,dt=2x+0.3x^2$$

Mueve $x$ y observa que la masa aumenta más rápido hacia la derecha.` },
        { title: 'La pregunta inversa', state: { x: 3, k: 2 }, body: r`
Si alguien te diera la función de masa acumulada, podrías recuperar la densidad midiendo cuánto aumenta al avanzar un poco: $m'(x)=\rho(x)$.

Es el teorema fundamental en los dos sentidos: integrar densidades da masa, derivar masa da densidad.` },
      ]}>
      {({ x, k }) => (<>
        <Plot x={[0, 4]} y={[-1.7, 5]} xl="x (m)" yl="ρ (kg/m)" label={`Densidad de la varilla y masa hasta ${fx(x, 2)} metros`}>
          {(s) => (<>
            {Array.from({ length: 32 }, (_, i) => <rect key={i} className="bar" style={{ opacity: ((rho(i / 8) - 1.4) / 3.2) * (k === 2 && i / 8 >= x ? 0.25 : 1) }} x={s.sx(i / 8)} width={s.sx(0.125) - s.sx(0) + 0.4} y={s.sy(-0.45)} height={s.sy(-1.05) - s.sy(-0.45)} />)}
            {k === 2 && <Area s={s} f={rho} a={0} b={x} />}
            {k === 1 && <><Area s={s} f={rho} a={x} b={x + 0.14} cls="c line" /><rect className="area c line" x={s.sx(x)} width={s.sx(0.14) - s.sx(0)} y={s.sy(-0.4)} height={s.sy(-1.1) - s.sy(-0.4)} /></>}
            <Curve s={s} f={rho} a={0} b={4} />
            {k > 0 && <><Poly s={s} cls="guide" pts={[[x, -1.1], [x, rho(x)]]} /><Dot s={s} x={x} y={rho(x)} /></>}
          </>)}
        </Plot>
        <Readout items={[['$x$', `${fx(x, 2)} m`], ['$\\rho(x)$', `${fx(rho(x), 2)} kg/m`], ['$m(x)$', `${fx(m(x), 2)} kg`]]} />
      </>)}
    </Story>
  );
}

/* 1.1.2 */
export const PulseLab = () => {
  const P = (t) => t * Math.exp(-t / 2), E = (t) => 4 - (2 * t + 4) * Math.exp(-t / 2);
  return (
    <Lab title="Un medidor de energía" init={{ t: 4 }} hint="Busca el instante en que el medidor sube más rápido. Está justo bajo el máximo de la potencia, en $t=2$."
      controls={[{ key: 't', label: 'tiempo $t$', min: 0, max: 12, step: 0.1 }]}>
      {({ t }) => (<>
        <div className="duo">
          <Plot x={[0, 12]} y={[0, 0.9]} h={300} xl="t (min)" yl="P (kW)" label="Potencia de un arranque">
            {(s) => (<><Area s={s} f={P} a={0} b={t} /><Curve s={s} f={P} a={0} b={12} /><Dot s={s} x={t} y={P(t)} /></>)}
          </Plot>
          <Plot x={[0, 12]} y={[0, 4.4]} h={300} xl="t (min)" yl="E (kW·min)" label="Energía acumulada">
            {(s) => (<><Poly s={s} cls="guide k" pts={[[0, 4], [12, 4]]} /><Curve s={s} f={E} a={0} b={12} cls="alt" /><Dot s={s} x={t} y={E(t)} cls="a" /></>)}
          </Plot>
        </div>
        <Readout items={[['Potencia', `${fx(P(t))} kW`], ['Energía', `${fx(E(t))} kW·min`], ['En la factura', `${fx(E(t) / 60, 4)} kWh`]]} />
      </>)}
    </Lab>
  );
};

/* 1.1.3 */
export function TripStory() {
  const v = (t) => 3 * (t - 1) * (t - 3), p = (t) => t ** 3 - 6 * t * t + 9 * t;
  const dist = (t) => (t <= 1 ? p(t) : t <= 3 ? 8 - p(t) : 8 + p(t));
  return (
    <Story title="Ir, volver y volver a ir" tween={['t']}
      controls={[{ key: 't', label: 'tiempo $t$', min: 0, max: 4, step: 0.02 }]}
      steps={[
        { title: 'Hacia adelante', state: { t: 1 }, body: r`
Un robot parte del origen y recorre un pasillo. Arriba está su velocidad; abajo, el pasillo visto desde el techo.

Entre $t=0$ y $t=1$ la velocidad es positiva. El área verde, 4 m, es lo que avanza.` },
        { title: 'Marcha atrás', state: { t: 3 }, body: r`
Entre $t=1$ y $t=3$ la velocidad es negativa: retrocede. El área naranja también mide 4 m, pero **descuenta**.

En $t=3$ está otra vez en el inicio. Su desplazamiento es cero, aunque ha recorrido 8 metros.` },
        { title: 'Dos totales', state: { t: 4 }, body: r`
En el último minuto avanza otros 4 m. Compara las dos lecturas:

- con signo: $4-4+4=4$ m, el **desplazamiento**;
- sin signo: $4+4+4=12$ m, la **distancia**.

Mueve $t$ y observa cuándo aumentan las dos a la vez y cuándo no.` },
      ]}>
      {({ t }) => (<>
        <Plot x={[0, 4]} y={[-4, 9.5]} h={300} xl="t (min)" yl="v (m/min)" label="Velocidad del robot">
          {(s) => (<>
            <Area s={s} f={v} a={0} b={Math.min(t, 1)} /><Area s={s} f={v} a={1} b={Math.min(t, 3)} cls="b" /><Area s={s} f={v} a={3} b={t} />
            <Curve s={s} f={v} a={0} b={4} /><Dot s={s} x={t} y={v(t)} />
          </>)}
        </Plot>
        <Plot x={[-0.5, 4.8]} y={[-1, 1.4]} h={130} bare label="Posición del robot en el pasillo">
          {(s) => (<>
            <Poly s={s} cls="guide k" pts={[[0, 0], [4.5, 0]]} />{[0, 1, 2, 3, 4].map((q) => <Lbl key={q} s={s} x={q} y={-0.5} dy={14}>{`${q} m`}</Lbl>)}
            {Math.abs(v(t)) > 0.4 && <Arrow s={s} from={[p(t), 0.75]} to={[p(t) + Math.sign(v(t)) * 0.45, 0.75]} cls={v(t) > 0 ? 'a' : 'b'} />}
            <Dot s={s} x={p(t)} y={0} r={11} cls="c" />
          </>)}
        </Plot>
        <Readout items={[['Desplazamiento $\\int v$', `${fx(p(t), 2)} m`], ['Distancia $\\int|v|$', `${fx(dist(t), 2)} m`]]} />
      </>)}
    </Story>
  );
}

/* 1.3.4 */
export function PumpStory() {
  const c = 9800 * Math.PI;
  return (
    <Story title="Vaciar un tanque por capas" tween={['y']}
      controls={[{ key: 'y', label: 'altura $y$', min: 0, max: 2.95, step: 0.05 }]}
      steps={[
        { title: 'Una capa cerca del borde', state: { y: 2.6, k: 0 }, body: r`
El tanque tiene 3 m de altura y 1 m de radio, y el agua debe salir por arriba. Una capa cercana al borde sube muy poco: $3-y$ es pequeño.` },
        { title: 'Una capa del fondo', state: { y: 0.4, k: 0 }, body: r`
Esta capa pesa lo mismo que la anterior, pero sube casi 3 metros. Su trabajo es mucho mayor.

Todos los puntos de una capa horizontal suben la misma distancia. Por eso se corta así, y no en vertical.` },
        { title: 'El trabajo de una capa', state: { y: 1.5, k: 0 }, body: r`
Con grosor $dy$, el peso es $9800\,\pi\,dy$ y la subida, $3-y$:

$$dW=9800\,\pi\,(3-y)\,dy$$

Esa es la altura de una franja en la gráfica de la derecha.` },
        { title: 'Suma desde arriba', state: { y: 0, k: 1 }, body: r`
Al bajar el nivel, las franjas se acumulan y forman un triángulo. El trabajo total es su área.

Prueba a detenerte en la mitad, $y=1.5$: ya salió la mitad del agua, pero solo se ha hecho una cuarta parte del trabajo.` },
      ]}>
      {({ y, k }) => (<>
        <Plane x={[-1.6, 7]} y={[-0.4, 3.9]} bare label="Tanque cilíndrico y trabajo por capa">
          {(s) => (<>
            <Shape s={s} cls="" pts={[[-1, 0], [1, 0], [1, k ? y : 3], [-1, k ? y : 3]]} />
            <Poly s={s} cls="curve thin" pts={[[-1, 3], [-1, 0], [1, 0], [1, 3]]} />
            <Shape s={s} cls="b" pts={[[-1, y], [1, y], [1, y + 0.1], [-1, y + 0.1]]} />
            {3 - y > 0.15 && <Arrow s={s} from={[0, y + 0.1]} to={[0, 3.05]} cls="c" />}
            <Lbl s={s} x={0.12} y={(y + 3) / 2} anchor="start" cls="c">{3 - y > 0.6 ? '3 − y' : ''}</Lbl>
            <Poly s={s} cls="guide k" pts={[[2.6, 0], [2.6, 3]]} /><Poly s={s} pts={[[2.6, 3], [5.6, 0]]} />
            {k === 1 && <Shape s={s} pts={[[2.6, 3], [2.6, y], [5.6 - y, y]]} />}
            <Shape s={s} cls="b" pts={[[2.6, y], [5.6 - y, y], [5.6 - y, y + 0.1], [2.6, y + 0.1]]} />
            <Lbl s={s} x={0} y={3.3} dy={-4}>tanque</Lbl><Lbl s={s} x={4.1} y={3.3} dy={-4}>trabajo de cada capa</Lbl>
          </>)}
        </Plane>
        <Readout items={[['Esta capa sube', `${fx(3 - y, 2)} m`], ['Trabajo hasta este nivel', `${fx((c * (3 - y) ** 2) / 2000, 1)} kJ`], ['Parte del total', `${fx((100 * (3 - y) ** 2) / 9, 0)} %`]]} />
      </>)}
    </Story>
  );
}

/* 1.6.2 */
export const BrineLab = () => (
  <Lab title="Un tanque de 100 litros" init={{ q: 5, c: 2, x0: 0 }} hint="Cambia el caudal: la curva llega antes o después, pero al mismo nivel. Ahora cambia la concentración."
    controls={[{ key: 'c', label: 'entrada (g/L)', min: 0, max: 4, step: 0.25 }, { key: 'q', label: 'caudal (L/min)', min: 1, max: 20 }, { key: 'x0', label: 'sal inicial (g)', min: 0, max: 400, step: 20 }]}>
    {({ q, c, x0 }) => {
      const k = q / 100, f = (t) => 100 * c + (x0 - 100 * c) * Math.exp(-k * t);
      return (<>
        <Plot x={[0, 90]} y={[0, 420]} h={300} xl="t (min)" yl="sal (g)" label="Cantidad de sal en el tanque">
          {(s) => (<><Poly s={s} cls="guide c" pts={[[0, 100 * c], [90, 100 * c]]} /><Curve s={s} f={f} a={0} b={90} /><Dot s={s} x={0} y={x0} cls="a" />{1 / k < 90 && <Dot s={s} x={1 / k} y={f(1 / k)} />}</>)}
        </Plot>
        <Readout items={[['Entra', `${fx(c * q, 1)} g/min`], ['Sale al inicio', `${fx(k * x0, 1)} g/min`], ['Equilibrio', `${fx(100 * c, 0)} g`], ['$\\tau=V/q$', `${fx(1 / k, 1)} min`]]} />
      </>);
    }}
  </Lab>
);

/* 1.6.3 */
export const DatingLab = () => (
  <Lab title="Leer la edad en una fracción" init={{ p: 60, h: 5730 }} hint="Pon 50 %, 25 % y 12.5 %: la edad aumenta una semivida cada vez."
    controls={[{ key: 'p', label: 'queda (%)', min: 2.5, max: 100, step: 0.5 }]}>
    {({ p, h }) => {
      const f = (t) => 100 * 2 ** (-t / h), t = h * Math.log2(100 / p);
      return (<>
        <Plot x={[0, 32000]} y={[0, 105]} h={300} xl="años" yl="carbono 14 (%)" label="Carbono 14 restante según la edad">
          {(s) => (<>
            {[1, 2, 3, 4].map((i) => <g key={i}><Poly s={s} cls="guide k" pts={[[i * h, 0], [i * h, f(i * h)]]} /><Dot s={s} x={i * h} y={f(i * h)} r={4} cls="c" /></g>)}
            <Curve s={s} f={f} a={0} b={32000} /><Poly s={s} cls="guide solid" pts={[[0, p], [t, p], [t, 0]]} /><Dot s={s} x={t} y={p} r={7} />
          </>)}
        </Plot>
        <Readout items={[['Queda', `${fx(p, 1)} %`], ['Semividas', fx(t / h, 2)], ['Edad', `${fx(t, 0)} años`]]} />
      </>);
    }}
  </Lab>
);
