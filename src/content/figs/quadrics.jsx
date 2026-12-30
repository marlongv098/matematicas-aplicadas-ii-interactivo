import Story, { Lab } from '../../components/Story.jsx';
import Space from '../../components/Space.jsx';
import { Plane, Pick } from '../../components/plane.jsx';
import { Curve, Dot, Lbl, Poly, Readout, fx } from '../../components/plotkit.jsx';
import { T } from '../../components/Tex.jsx';
import { contour } from '../../lib/multi.js';

const r = String.raw, TAU = 2 * Math.PI, D = Math.PI / 180;
const ring = (fx_, fy, z, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const t = (TAU * i) / n; return [fx_(t), fy(t), z]; });

/* ---------- 3.1 ---------- */
export function SliceStory() {
  const [a, b, c] = [2.6, 1.8, 1.4];
  const S = { f: (u, v) => [a * Math.cos(v) * Math.cos(u), b * Math.cos(v) * Math.sin(u), c * Math.sin(v)], u: [0, TAU], v: [-Math.PI / 2, Math.PI / 2], n: [32, 16] };
  return (
    <Story title="Conocer una superficie por sus cortes" tween={['h', 'az', 'el']}
      controls={({ k }) => (k ? [{ key: 'h', label: 'corte', min: -2.5, max: 2.5, step: 0.05 }] : [])}
      steps={[
        { title: 'Una ecuación, una superficie', state: { k: 0, h: 0, az: 30, el: 22 }, body: r`
$$\frac{x^2}{2.6^2}+\frac{y^2}{1.8^2}+\frac{z^2}{1.4^2}=1$$

En el plano, una ecuación entre $x$ e $y$ dibuja una curva. En el espacio, una ecuación entre $x$, $y$ y $z$ dibuja una **superficie**.

Arrástrala para girarla. ¿Cómo se deduce su forma a partir de la ecuación?` },
        { title: 'Corta en horizontal', state: { k: 1, h: 0.7, el: 34 }, body: r`
Fija $z=h$ y mira qué queda. Es una ecuación en $x$ e $y$ que ya conoces:

$$\frac{x^2}{2.6^2}+\frac{y^2}{1.8^2}=1-\frac{h^2}{1.4^2}$$

Una **elipse**. Mueve el corte: es grande en el centro, se encoge al subir y desaparece en $h=1.4$, donde el lado derecho se hace negativo.` },
        { title: 'Corta en vertical', state: { k: 2, h: 0.5, az: 60, el: 18 }, body: r`
Fija ahora $x=h$. Queda otra elipse, en el plano $yz$. Como todos los cortes son elipses, la superficie se llama **elipsoide**.

Las curvas de corte se llaman **trazas**. Con las de dos o tres direcciones se reconstruye la superficie completa, igual que un médico reconstruye un órgano a partir de una tomografía.` },
      ]}>
      {({ k, h, az, el }) => {
        const lim = k === 1 ? c : a, q = 1 - (h * h) / (lim * lim), m = Math.sqrt(Math.max(0, q));
        const tr = !k || q <= 0 ? [] : [{ pts: k === 1 ? ring((t) => a * m * Math.cos(t), (t) => b * m * Math.sin(t), h) : ring((t) => b * m * Math.cos(t), (t) => c * m * Math.sin(t), 0).map(([y, z]) => [h, y, z]), w: 5 }];
        const pl = !k ? [] : [{ tone: 'b', op: 0.22, n: [8, 8], u: [-3, 3], v: [-2.4, 2.4], f: (u, v) => (k === 1 ? [u, v, h] : [h, v, u * 0.65]) }];
        return (<>
          <Space surfaces={[S, ...pl]} lines={tr} az={az} el={el} R={3.1} label="Elipsoide y plano de corte" />
          {k > 0 && <Readout items={[[k === 1 ? 'Plano' : 'Plano', `${k === 1 ? 'z' : 'x'} = ${fx(h, 2)}`], ['Semiejes de la traza', q > 0 ? `${fx((k === 1 ? a : b) * m, 2)} y ${fx((k === 1 ? b : c) * m, 2)}` : 'no hay corte']]} />}
        </>);
      }}
    </Story>
  );
}

export function MorphStory() {
  const zm = 1.55;
  const sheet = (k, sg) => { const z0 = k < 0 ? Math.sqrt(-k / 2) : 0; return { u: [0, TAU], v: [0, 1], n: [34, 11], f: (t, s) => { const z = z0 + (zm - z0) * s, R = Math.sqrt(Math.max(0, k + 2 * z * z)); return [R * Math.cos(t), R * Math.sin(t), sg * z]; } }; };
  return (
    <Story title="Un número cambia la superficie" tween={['q']}
      controls={[{ key: 'q', label: '$k$', min: -1.5, max: 1.5, step: 0.05 }]}
      steps={[
        { title: 'El cono', state: { q: 0 }, body: r`
$$x^2+y^2-2z^2=0$$

A la altura $z$ el corte es una circunferencia de radio $\sqrt2\,|z|$. El radio crece en proporción a la altura, y en $z=0$ se reduce a un punto.

Con $y=0$ quedan dos rectas, $x=\pm\sqrt2\,z$. Circunferencias que crecen en línea recta: un cono.` },
        { title: 'Suma un poco: una cintura', state: { q: 1 }, body: r`
$$x^2+y^2-2z^2=1$$

Ahora en $z=0$ hay una circunferencia de radio 1. El vértice se abrió y apareció una **cintura**. Los cortes verticales son hipérbolas.

Es el **hiperboloide de una hoja**: una sola pieza, por la que se puede pasar de arriba abajo.` },
        { title: 'Resta un poco: dos piezas', state: { q: -1 }, body: r`
$$x^2+y^2-2z^2=-1$$

En $z=0$ se pide $x^2+y^2=-1$, que es imposible. No hay puntos hasta que $2z^2\ge1$.

La superficie se partió en dos: el **hiperboloide de dos hojas**.` },
        { title: 'El cono es la frontera', state: { q: 0.3 }, body: r`
Mueve $k$ despacio de un lado al otro. El cono no es una rareza: es el instante exacto en que una pieza se convierte en dos.

Lejos del centro, las tres superficies casi coinciden, porque frente a $x^2+y^2$ el número $k$ deja de importar. El cono es su **asíntota**.` },
      ]}>
      {({ q }) => (<>
        <Space surfaces={[sheet(q, 1), sheet(q, -1)]} lines={q > 0 ? [{ pts: ring((t) => Math.sqrt(q) * Math.cos(t), (t) => Math.sqrt(q) * Math.sin(t), 0), w: 4 }] : []} az={28} el={16} R={2.75} label="Familia de hiperboloides y cono" />
        <Readout items={[['Ecuación', `x² + y² − 2z² = ${fx(q, 2)}`], ['Superficie', Math.abs(q) < 0.02 ? 'cono' : q > 0 ? 'hiperboloide de una hoja' : 'hiperboloide de dos hojas'], ['Radio en z = 0', q >= 0 ? fx(Math.sqrt(Math.abs(q)), 2) : 'no hay puntos']]} />
      </>)}
    </Story>
  );
}

const rev = (R, z, n = [34, 14]) => ({ u: [0, TAU], v: z, n, f: (t, s) => [R(s) * Math.cos(t), R(s) * Math.sin(t), s] });
export const QUAD = {
  elipsoide: { name: 'Elipsoide', eq: r`\frac{x^2}{4}+\frac{y^2}{2.25}+z^2=1`, F: (x, y, z) => (x * x) / 4 + (y * y) / 2.25 + z * z - 1, z: ['elipse', -1, 1], x: ['elipse', -2, 2],
    s: [{ u: [0, TAU], v: [-Math.PI / 2, Math.PI / 2], n: [32, 14], f: (u, v) => [2 * Math.cos(v) * Math.cos(u), 1.5 * Math.cos(v) * Math.sin(u), Math.sin(v)] }] },
  parab: { name: 'Paraboloide elíptico', eq: r`z=\frac{x^2}{2}+y^2`, F: (x, y, z) => (x * x) / 2 + y * y - z, cz: 1, z: ['elipse', 0, 2], x: ['parábola', -2, 2], zr: [0, 2],
    s: [{ u: [0, TAU], v: [0, 1], n: [34, 12], f: (t, s) => [2 * s * Math.cos(t), Math.SQRT2 * s * Math.sin(t), 2 * s * s] }] },
  silla: { name: 'Paraboloide hiperbólico', eq: r`z=\frac{x^2-y^2}{2}`, F: (x, y, z) => (x * x - y * y) / 2 - z, z: ['hipérbola', -2, 2], x: ['parábola', -2, 2], xy: 1.9,
    s: [{ u: [-1.9, 1.9], v: [-1.9, 1.9], n: [22, 22], f: (x, y) => [x, y, (x * x - y * y) / 2] }] },
  una: { name: 'Hiperboloide de una hoja', eq: r`x^2+y^2-z^2=1`, F: (x, y, z) => x * x + y * y - z * z - 1, z: ['circunferencia', -1.6, 1.6], x: ['hipérbola', -1.8, 1.8], zr: [-1.6, 1.6], s: [rev((z) => Math.sqrt(1 + z * z), [-1.6, 1.6], [34, 18])] },
  dos: { name: 'Hiperboloide de dos hojas', eq: r`x^2+y^2-z^2=-0.5`, F: (x, y, z) => x * x + y * y - z * z + 0.5, z: ['circunferencia', -1.9, 1.9], x: ['hipérbola', -1.7, 1.7], zr: [-1.9, 1.9],
    s: [1, -1].map((g) => ({ u: [0, TAU], v: [0, 1], n: [34, 10], f: (t, s) => { const R = Math.sqrt(1.9 ** 2 - 0.5) * s; return [R * Math.cos(t), R * Math.sin(t), g * Math.sqrt(R * R + 0.5)]; } })) },
  cono: { name: 'Cono', eq: r`x^2+y^2=z^2`, F: (x, y, z) => x * x + y * y - z * z, z: ['circunferencia', -1.8, 1.8], x: ['hipérbola (rectas si pasa por el vértice)', -1.8, 1.8], zr: [-1.8, 1.8], s: [rev((z) => Math.abs(z), [-1.8, 1.8], [34, 18])] },
  cil: { name: 'Cilindro', eq: r`x^2+y^2=2.25`, F: (x, y) => x * x + y * y - 2.25, z: ['circunferencia', -1.7, 1.7], x: ['dos rectas', -1.5, 1.5], zr: [-1.7, 1.7], s: [rev(() => 1.5, [-1.7, 1.7], [34, 12])] },
};
export const GalleryLab = () => (
  <Lab title="Galería de cuádricas" init={{ s: 'parab', d: 'z', h: 0.8 }} hint="Antes de elegir la dirección del corte, intenta predecir la traza sustituyendo en la ecuación."
    controls={[{ key: 'h', label: 'posición', min: -2, max: 2, step: 0.05 }]}>
    {({ s, d, h }, set) => {
      const Q = QUAD[s], zr = Q.zr ?? [-2, 2], B = Q.xy ?? 2.1;
      const segs = d === 'z' ? (h < zr[0] - 1e-9 || h > zr[1] + 1e-9 ? [] : contour((x, y) => Q.F(x, y, h), [-B, B], [-B, B], 0, 44).map((p) => p.map(([x, y]) => [x, y, h]))) : contour((y, z) => Q.F(h, y, z), [-B, B], zr, 0, 44).map((p) => p.map(([y, z]) => [h, y, z]));
      const plane = { tone: 'b', op: 0.2, n: [8, 8], u: [-2.2, 2.2], v: [-2.2, 2.2], f: (u, v) => (d === 'z' ? [u, v, h] : [h, u, v + (Q.cz ?? 0)]) };
      return (<>
        <Pick label="Superficie" value={s} onChange={(v) => set('s', v)} options={Object.entries(QUAD).map(([k, q]) => [k, q.name])} />
        <Pick label="Corte" value={d} onChange={(v) => set('d', v)} options={[['z', 'horizontal, z = h'], ['x', 'vertical, x = h']]} />
        <Space surfaces={[...Q.s, plane]} lines={segs.map((p) => ({ pts: p, w: 4.5 }))} cz={Q.cz ?? 0} R={2.6} az={32} el={22} label={Q.name} />
        <p><T>{`$${Q.eq}$`}</T></p>
        <Readout items={[['Traza', segs.length ? Q[d][0] : 'no hay corte'], ['Plano', `${d} = ${fx(h, 2)}`]]} />
      </>);
    }}
  </Lab>
);

/* ---------- 3.2.1 ---------- */
export function FocusStory() {
  const rays = [-3.2, -2.4, -1.6, -0.8, 0.8, 1.6, 2.4, 3.2];
  return (
    <Story title="Por qué todas las señales llegan al mismo punto" tween={['p', 'x', 'g']}
      controls={({ k }) => [{ key: 'p', label: 'foco $p$', min: 0.7, max: 3, step: 0.05 }, ...(k === 1 ? [{ key: 'x', label: 'punto $x$', min: -3.4, max: 3.4, step: 0.1 }] : [])]}
      steps={[
        { title: 'Un corte del plato', state: { k: 0, p: 1.2, x: 2 }, body: r`
Una antena parabólica es un paraboloide. Todos sus cortes por el eje son la misma parábola, así que basta estudiar uno:

$$z=\frac{x^2}{4p}$$

Las señales de un satélite llegan prácticamente paralelas al eje.` },
        { title: 'Cada punto es un espejo pequeño', state: { k: 1, x: 2 }, body: r`
La señal rebota como en un espejo plano colocado sobre la **recta tangente**: el ángulo de llegada es igual al de salida.

La pendiente en $x$ es $\frac{x}{2p}$: cuanto más lejos del centro, más inclinado está el espejo. Mueve $x$ y mira hacia dónde rebota.` },
        { title: 'Un único destino', state: { k: 2 }, body: r`
Todos los rebotes pasan por el **foco**, a una altura $p$ sobre el fondo. Ahí se coloca el receptor.

Además, todos los recorridos tienen la misma longitud, así que las ondas llegan sincronizadas y se refuerzan.` },
        { title: 'Plato hondo o plato plano', state: { k: 2, p: 2.4 }, body: r`
Aumenta $p$: el plato se aplana y el foco se aleja. Al reducirlo, el plato se hace hondo y el foco se acerca al fondo.

Leído al revés, es un faro: una lámpara en el foco produce un haz de rayos paralelos.` },
      ]}>
      {({ k, p, x }) => {
        const z = (t) => (t * t) / (4 * p), top = 4.6, list = k === 1 ? [x] : rays;
        return (<>
          <Plane x={[-4, 4]} y={[-0.5, 4.8]} xl="x" yl="z" label="Reflexión en una parábola">
            {(s) => (<>
              {list.map((t) => <g key={t}><path className="ray in" d={s.path([[t, top], [t, z(t)]])} />{k > 0 && <path className="ray" d={s.path([[t, z(t)], [0, p]])} />}</g>)}
              {k === 1 && <Poly s={s} cls="guide c" pts={[-1.1, 1.1].map((h) => [x + h, z(x) + (h * x) / (2 * p)])} />}
              <Curve s={s} f={z} a={-3.6} b={3.6} />
              {k > 0 && <><Dot s={s} x={0} y={p} r={8} cls="c" /><Lbl s={s} x={0} y={p} dx={14} dy={k === 1 ? -12 : 26} anchor="start" cls="c">foco</Lbl></>}
              {k === 1 && <Dot s={s} x={x} y={z(x)} />}
            </>)}
          </Plane>
          <Readout items={[['Foco', `(0, ${fx(p, 2)})`], ...(k === 1 ? [['Altura del punto', fx(z(x), 2)], ['Distancia al foco', fx(z(x) + p, 2)]] : [['Profundidad en x = 3', fx(z(3), 2)]])]} />
        </>);
      }}
    </Story>
  );
}

/* ---------- 3.2.2 ---------- */
export function TwistStory() {
  const N = 28, H = 1.7, R = 1.5;
  return (
    <Story title="Una superficie curva hecha de rectas" tween={['g']}
      controls={[{ key: 'g', label: 'giro (°)', min: 0, max: 180 }]}
      steps={[
        { title: 'Dos aros y muchos hilos', state: { g: 0, k: 0 }, body: r`
Dos aros iguales, unidos por hilos verticales tensos. Los hilos dibujan un **cilindro**.` },
        { title: 'Gira el aro de arriba', state: { g: 100, k: 0 }, body: r`
Al girarlo, los hilos siguen siendo rectos, pero se inclinan. En el centro se acercan al eje y aparece una cintura.

La superficie se ve curva, aunque está formada solo por segmentos rectos. Es un **hiperboloide de una hoja**.` },
        { title: 'La cintura', state: { g: 100, k: 1 }, body: r`
El radio en el centro es el punto medio de un hilo. Si el giro es $\varphi$:

$$a=R\cos\frac{\varphi}{2}$$

Con 0° no hay cintura; con 180° los hilos se cruzan en el eje y queda un **cono**. Otra vez, el cono es el caso límite.` },
        { title: 'Dos familias de rectas', state: { g: 100, k: 2 }, body: r`
Si giras en sentido contrario obtienes la misma superficie, con otra familia de hilos. Por cada punto pasan **dos** rectas.

Juntas forman una malla de triángulos muy rígida, que se puede construir con vigas rectas de acero. Es la razón práctica de que las torres de enfriamiento tengan esta forma.` },
      ]}>
      {({ g, k }) => {
        const th = (i, sg) => { const t = (TAU * i) / N; const A = [R * Math.cos(t), R * Math.sin(t), -H], B = [R * Math.cos(t + sg * g * D), R * Math.sin(t + sg * g * D), H]; return Array.from({ length: 9 }, (_, m) => A.map((v, j) => v + ((B[j] - v) * m) / 8)); };
        const w = R * Math.cos((g * D) / 2);
        const lines = Array.from({ length: N }, (_, i) => ({ pts: th(i, 1), tone: 'a', w: 2 }));
        if (k === 2) for (let i = 0; i < N; i++) lines.push({ pts: th(i, -1), tone: 'c', w: 1.6 });
        [-H, H].forEach((z) => lines.push({ pts: ring((t) => R * Math.cos(t), (t) => R * Math.sin(t), z), tone: 'k', w: 4 }));
        if (k > 0) lines.push({ pts: ring((t) => w * Math.cos(t), (t) => w * Math.sin(t), 0), tone: 'b', w: 4 });
        return (<>
          <Space lines={lines} axes={0} R={2.3} az={20} el={16} label="Hilos entre dos aros" />
          <Readout items={[['Radio de los aros', fx(R, 2)], ['Radio de la cintura', fx(w, 2)], ['Forma', g < 1 ? 'cilindro' : g > 179 ? 'cono' : 'hiperboloide']]} />
        </>);
      }}
    </Story>
  );
}

/* ---------- 3.2.3 ---------- */
export const EllipsoidLab = () => (
  <Lab title="Estirar una esfera" init={{ a: 2, b: 1.2, c: 1 }} hint="Duplica un solo semieje: el volumen se duplica. Duplica los tres: se multiplica por 8."
    controls={[{ key: 'a', label: '$a$', min: 0.4, max: 2.6, step: 0.1 }, { key: 'b', label: '$b$', min: 0.4, max: 2.6, step: 0.1 }, { key: 'c', label: '$c$', min: 0.4, max: 2.6, step: 0.1 }]}>
    {({ a, b, c }) => {
      const V = (4 / 3) * Math.PI * a * b * c, p = 1.6075, S = 4 * Math.PI * (((a * b) ** p + (a * c) ** p + (b * c) ** p) / 3) ** (1 / p), re = Math.cbrt(a * b * c);
      return (<>
        <Space surfaces={[{ u: [0, TAU], v: [-Math.PI / 2, Math.PI / 2], n: [32, 16], f: (u, v) => [a * Math.cos(v) * Math.cos(u), b * Math.cos(v) * Math.sin(u), c * Math.sin(v)] }]}
          lines={[{ pts: ring((t) => a * Math.cos(t), (t) => b * Math.sin(t), 0), w: 3 }]} R={2.9} az={30} el={20} label="Elipsoide" />
        <Readout items={[['Volumen', fx(V, 2)], ['Superficie (aprox.)', fx(S, 2)], ['Esfera de igual volumen', `radio ${fx(re, 2)}`], ['Superficie extra', `${fx(100 * (S / (4 * Math.PI * re * re) - 1), 1)} %`]]} />
      </>);
    }}
  </Lab>
);

/* ---------- 3.2.4 ---------- */
export function RoofStory() {
  const n = 12;
  return (
    <Story title="Un techo curvo con tablas rectas" tween={['h', 'az', 'el']}
      controls={[{ key: 'h', label: 'altura', min: 0, max: 1.5, step: 0.05 }]}
      steps={[
        { title: 'Un marco plano', state: { h: 0, k: 0, az: -28, el: 26 }, body: r`
Cuatro vigas forman un cuadrado, con listones rectos entre dos lados opuestos. El techo es plano, y el agua se queda encima.` },
        { title: 'Levanta dos esquinas opuestas', state: { h: 0.8, k: 0 }, body: r`
Sube dos esquinas opuestas y baja las otras dos. Los listones siguen rectos, pero cada uno tiene una inclinación distinta. La superficie se curva: es un **paraboloide hiperbólico**, la silla de montar.

Con el centro en el origen, $z=h\,xy$ si el lado mide 2.` },
        { title: 'También en la otra dirección', state: { h: 0.8, k: 1 }, body: r`
Los listones de la otra familia también son rectos. En $z=h\,xy$, al fijar $x$ queda $z=(hx)\,y$, una recta; y lo mismo al fijar $y$.

Con dos familias de rectas, el encofrado del concreto se arma con tablas comunes.` },
        { title: 'Una curva hacia arriba y otra hacia abajo', state: { h: 0.8, k: 2, az: -28, el: 22 }, body: r`
Camina de una esquina alta a la otra: bajas y vuelves a subir, como un cable que cuelga. Camina entre las bajas: subes y vuelves a bajar, como un arco.

Un cable resiste bien la tracción y un arco, la compresión. El techo combina ambos, y por eso puede ser muy delgado. En el centro el terreno es horizontal, pero no es ni cima ni valle: es un **punto de silla**, que reaparecerá en 3.4.4.` },
      ]}>
      {({ h, k, az, el }) => {
        const z = (x, y) => h * x * y, L = [];
        for (let i = 0; i <= n; i++) { const t = -1 + (2 * i) / n, m = Array.from({ length: 9 }, (_, j) => -1 + j / 4); if (k < 2) L.push({ pts: m.map((q) => [t, q, z(t, q)]), tone: 'a', w: 2 }); if (k === 1) L.push({ pts: m.map((q) => [q, t, z(q, t)]), tone: 'c', w: 2 }); }
        const e = Array.from({ length: 21 }, (_, j) => -1 + j / 10);
        [-1, 1].forEach((q) => { L.push({ pts: e.map((t) => [q, t, z(q, t)]), tone: 'k', w: 4 }); L.push({ pts: e.map((t) => [t, q, z(t, q)]), tone: 'k', w: 4 }); });
        if (k === 2) { L.push({ pts: e.map((t) => [t, t, z(t, t)]), tone: 'b', w: 4.5 }); L.push({ pts: e.map((t) => [t, -t, z(t, -t)]), tone: 'c', w: 4.5 }); }
        return (<>
          <Space surfaces={[{ u: [-1, 1], v: [-1, 1], n: [16, 16], op: k === 2 ? 0.9 : 0.5, f: (x, y) => [x, y, z(x, y)] }]} lines={L} dots={k === 2 ? [{ p: [0, 0, 0], tone: 'k' }] : []} axes={0} R={1.75} az={az} el={el} label="Paraboloide hiperbólico" />
          <Readout items={[['Ecuación', `z = ${fx(h, 2)}·xy`], ['Esquinas', `±${fx(h, 2)}`]]} />
        </>);
      }}
    </Story>
  );
}

/* ---------- 3.2.5 ---------- */
export function LocateStory() {
  const A = [-3, 0], B = [3, 0], C = [0, 4], ds = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const X = [-6, 6], Y = [-2.6, 5.4];
  return (
    <Story title="Encontrar un emisor escuchando" tween={['px', 'py']}
      controls={[{ key: 'px', label: 'emisor $x$', min: -5, max: 5, step: 0.1 }, { key: 'py', label: 'emisor $y$', min: -2, max: 5, step: 0.1 }]}
      steps={[
        { title: 'Dos estaciones y un sonido', state: { k: 0, px: 1.5, py: 1.8 }, body: r`
Un emisor desconocido lanza una señal. La estación B la oye antes que la A. No sabemos cuándo salió, pero sí la **diferencia** entre las dos llegadas.

Multiplicada por la velocidad de la señal, esa diferencia de tiempo es una diferencia de distancias: $d_A-d_B$.` },
        { title: 'Los puntos con la misma diferencia', state: { k: 1 }, body: r`
¿Qué puntos producen exactamente esa diferencia? Forman una **hipérbola** con focos en A y B, y solo una de sus ramas, la más cercana a B.

En el espacio, al girarla alrededor de la recta AB, se obtiene una hoja de un hiperboloide de dos hojas.` },
        { title: 'Una tercera estación', state: { k: 2 }, body: r`
La pareja A–C da una segunda hipérbola. El emisor está en las dos a la vez, es decir, en el **cruce**.

En el espacio hacen falta cuatro estaciones, para cruzar tres hiperboloides.` },
        { title: 'Cuándo se equivoca más', state: { k: 2, px: -4.6, py: 0.6 }, body: r`
Lleva el emisor lejos de las estaciones o detrás de una de ellas. Las curvas se cruzan con un ángulo pequeño, y un error pequeño en el tiempo desplaza mucho el cruce.

La geometría de las estaciones importa tanto como la precisión de los relojes.` },
      ]}>
      {({ k, px, py }) => {
        const p = [px, py], d1 = ds(p, A) - ds(p, B), d2 = ds(p, A) - ds(p, C);
        return (<>
          <Plane x={X} y={Y} label="Localización por diferencias de distancia">
            {(s) => (<>
              {k > 0 && <path className="level c" d={contour((x, y) => ds([x, y], A) - ds([x, y], B), X, Y, d1, 90).map(([a, b]) => s.path([a, b])).join('')} />}
              {k > 1 && <path className="level on" d={contour((x, y) => ds([x, y], A) - ds([x, y], C), X, Y, d2, 90).map(([a, b]) => s.path([a, b])).join('')} />}
              {k === 0 && <><Poly s={s} cls="guide k" pts={[A, p]} /><Poly s={s} cls="guide" pts={[B, p]} /></>}
              {[[A, 'A'], [B, 'B'], ...(k > 1 ? [[C, 'C']] : [])].map(([q, n]) => <g key={n}><Dot s={s} x={q[0]} y={q[1]} r={8} cls="a" /><Lbl s={s} x={q[0]} y={q[1]} dy={26} cls="a">{n}</Lbl></g>)}
              <Dot s={s} x={px} y={py} r={7} />
            </>)}
          </Plane>
          <Readout items={[['$d_A-d_B$', fx(d1, 2)], ...(k > 1 ? [['$d_A-d_C$', fx(d2, 2)]] : []), ['$d_A$ (desconocida)', fx(ds(p, A), 2)]]} />
        </>);
      }}
    </Story>
  );
}
