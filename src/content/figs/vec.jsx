import Story, { Lab } from '../../components/Story.jsx';
import Plot from '../../components/Plot.jsx';
import { Plane, Arrow, Grid, Shape, Pick } from '../../components/plane.jsx';
import { Dot, Lbl, Poly, Readout, fx } from '../../components/plotkit.jsx';
import { dot, norm, add, sub, scale, cosine } from '../../lib/linalg.js';

const r = String.raw, D = Math.PI / 180;
const pair = (v, d = 1) => `(${v.map((a) => fx(a, d)).join(', ')})`;
const at = (len, deg) => [len * Math.cos(deg * D), len * Math.sin(deg * D)];
const arc = (R, a, b, c = [0, 0]) => Array.from({ length: 31 }, (_, i) => add(c, at(R, a + ((b - a) * i) / 30)));

/* 2.1 */
export function AddStory() {
  const u = [3, 1];
  return (
    <Story title="Sumar es caminar" tween={['vx', 'vy', 'c', 'px', 'py']}
      controls={({ k }) => [[{ key: 'px', label: 'salida $x$', min: -2, max: 5, step: 0.5 }, { key: 'py', label: 'salida $y$', min: -1, max: 4, step: 0.5 }], [{ key: 'vx', label: '$v_1$', min: -2, max: 4, step: 0.5 }, { key: 'vy', label: '$v_2$', min: -1, max: 4, step: 0.5 }], [{ key: 'vx', label: '$v_1$', min: -2, max: 4, step: 0.5 }, { key: 'vy', label: '$v_2$', min: -1, max: 4, step: 0.5 }], [{ key: 'c', label: 'escalar $c$', min: -1, max: 2.5, step: 0.1 }]][k]}
      steps={[
        { title: 'Una instrucción de viaje', state: { k: 0, vx: 1, vy: 3, c: 1, px: 0, py: 0 }, body: r`
El vector $\mathbf u=(3,1)$ dice: *avanza 3 a la derecha y 1 hacia arriba*. La flecha dibuja esa instrucción.

La lista de números y la flecha son dos retratos de lo mismo. Con la lista se calcula; con la flecha se entiende.` },
        { title: 'No importa dónde empieza', state: { k: 0, px: 3, py: 2.5 }, body: r`
La instrucción no menciona el punto de salida. Si trasladas la flecha sin girarla ni estirarla, sigue siendo **el mismo vector**.

Solo cuentan dos cosas: su longitud y su dirección.` },
        { title: 'Primero una, después la otra', state: { k: 1, px: 0, py: 0, vx: 1, vy: 3 }, body: r`
Para sumar $\mathbf u+\mathbf v$, camina $\mathbf u$ y, desde donde quedaste, camina $\mathbf v$. La suma es el atajo del inicio al final.

Las componentes hacen exactamente eso: los avances horizontales se juntan entre sí, y los verticales también.

$$(3,1)+(1,3)=(4,4)$$` },
        { title: 'El orden no cambia el destino', state: { k: 2 }, body: r`
Ahora camina primero $\mathbf v$ y luego $\mathbf u$. Llegas al mismo sitio por el otro lado de un **paralelogramo**.

El dibujo demuestra que $\mathbf u+\mathbf v=\mathbf v+\mathbf u$: la suma es su diagonal.` },
        { title: 'Estirar, encoger, invertir', state: { k: 3, c: 2 }, body: r`
Multiplicar por un número $c$ cambia la longitud sin salir de la recta. Con $c=2$ se duplica; con $c=0.5$ se reduce a la mitad.

Mueve $c$ hasta valores negativos: la flecha se da la vuelta. Por eso $-\mathbf u$ es *regresar por donde viniste*.` },
      ]}>
      {({ k, vx, vy, c, px, py }) => {
        const v = [vx, vy], w = add(u, v), p = [px, py];
        return (<>
          <Plane x={[-3, 8]} y={[-1.5, 5.5]} label="Suma de vectores y producto por escalar">
            {(s) => (<>
              {k === 2 && <Shape s={s} pts={[[0, 0], u, w, v]} />}
              {k === 0 && <>{(px || py) && <Arrow s={s} to={u} cls="k" thin />}<Poly s={s} cls="guide k" pts={[p, [px + 3, py], add(p, u)]} /><Arrow s={s} from={p} to={add(p, u)} name="u" dy={-24} /></>}
              {(k === 1 || k === 2) && <><Arrow s={s} to={u} name="u" /><Arrow s={s} from={u} to={w} cls="b" name="v" />
                {k === 2 && <><Arrow s={s} to={v} cls="b" name="v" thin /><Arrow s={s} from={v} to={w} name="u" thin /></>}
                <Arrow s={s} to={w} cls="c" name="u + v" dx={-10} /></>}
              {k === 3 && <><Poly s={s} cls="guide k" pts={[scale(-1, u), scale(2.6, u)]} /><Arrow s={s} to={scale(c, u)} cls="c" name="c·u" /><Arrow s={s} to={u} thin /></>}
            </>)}
          </Plane>
          <Readout items={k === 3 ? [['$c\\,\\mathbf u$', pair(scale(c, u))], ['Longitud', fx(norm(scale(c, u)), 2)]] : k ? [['$\\mathbf u$', pair(u)], ['$\\mathbf v$', pair(v)], ['$\\mathbf u+\\mathbf v$', pair(w)]] : [['$\\mathbf u$', '(3, 1)'], ['Empieza en', pair(p)]]} />
        </>);
      }}
    </Story>
  );
}

export function DotStory() {
  const v = [4, 0];
  return (
    <Story title="El producto punto es una sombra" tween={['a']}
      controls={[{ key: 'a', label: 'ángulo (°)', min: 0, max: 180, step: 1 }]}
      steps={[
        { title: 'Ilumina desde arriba', state: { a: 40 }, body: r`
Deja fijo $\mathbf v$ y haz caer luz perpendicular a él. La flecha $\mathbf u$ proyecta una **sombra** sobre la recta de $\mathbf v$. Su longitud es $\|\mathbf u\|\cos\theta$.

El producto punto multiplica esa sombra por la longitud de $\mathbf v$:

$$\mathbf u\cdot\mathbf v=\|\mathbf u\|\,\|\mathbf v\|\cos\theta$$` },
        { title: 'Alineados: el máximo', state: { a: 0 }, body: r`
Si apuntan igual, la sombra es $\mathbf u$ entero y el producto vale lo máximo posible, $\|\mathbf u\|\,\|\mathbf v\|$.

Ese tope tiene nombre, **desigualdad de Cauchy-Schwarz**, y dice algo evidente: una sombra perpendicular nunca es más larga que el objeto.` },
        { title: 'Perpendiculares: cero', state: { a: 90 }, body: r`
A 90° la sombra desaparece. $\mathbf u\cdot\mathbf v=0$ es la forma algebraica de decir *perpendicular*.

Es una prueba comodísima: para saber si hay ángulo recto basta multiplicar y sumar.` },
        { title: 'Opuestos: negativo', state: { a: 140 }, body: r`
Pasados los 90°, la sombra cae hacia atrás y el producto es negativo.

El **signo** responde una pregunta práctica: ¿van a favor (+), en contra (−) o no tienen que ver (0)?` },
      ]}>
      {({ a }) => {
        const u = at(3, a), p = [u[0], 0];
        return (<>
          <Plane x={[-4, 5]} y={[-1.2, 3.6]} label={`Producto punto con ángulo de ${Math.round(a)} grados`}>
            {(s) => (<>
              <Arrow s={s} to={v} cls="k" name="v" dx={95} dy={32} />
              <Poly s={s} cls="guide k" pts={[u, p]} />
              {Math.abs(u[0]) > 0.02 && <Poly s={s} cls={u[0] > 0 ? 'curve third' : 'guide solid'} pts={[[0, 0], p]} />}
              <Poly s={s} cls="curve thin faint" pts={arc(0.8, 0, a)} />{a > 14 && <Lbl s={s} x={at(1.15, a / 2)[0]} y={at(1.15, a / 2)[1]} dy={4}>θ</Lbl>}
              <Arrow s={s} to={u} name="u" dx={-14} dy={-8} />
              <Lbl s={s} x={u[0] / 2} y={0} dy={26} cls={u[0] > 0 ? 'c' : 'b'}>{Math.abs(u[0]) > 0.6 ? 'sombra' : ''}</Lbl>
            </>)}
          </Plane>
          <Readout items={[['$\\theta$', `${fx(a, 0)}°`], ['Sombra', fx(u[0], 2)], ['$\\mathbf u\\cdot\\mathbf v$', fx(dot(u, v), 2)]]} />
        </>);
      }}
    </Story>
  );
}

export function SpanStory() {
  const u = [2, 0.5];
  return (
    <Story title="Dos direcciones bastan para llegar a todas partes" tween={['a', 'b', 'vx', 'vy']}
      controls={[{ key: 'a', label: '$a$', min: -2, max: 3, step: 0.25 }, { key: 'b', label: '$b$', min: -2, max: 3, step: 0.25 }]}
      steps={[
        { title: 'Una receta con dos ingredientes', state: { a: 1, b: 1, vx: 0.5, vy: 1.5, k: 0 }, body: r`
Una **combinación lineal** $a\,\mathbf u+b\,\mathbf v$ es una receta: toma $a$ veces una flecha, $b$ veces la otra y súmalas.

Mueve $a$ y $b$ y observa el punto de llegada.` },
        { title: 'Una cuadrícula inclinada', state: { a: 2, b: 1.5, k: 1 }, body: r`
Las recetas dibujan una malla: $a$ cuenta pasos en una dirección y $b$ en la otra. Es el papel cuadriculado de siempre, pero torcido.

Los números $(a,b)$ son las **coordenadas** del punto en esa malla. Aquí $a=2$, $b=1.5$.` },
        { title: '¿Se puede llegar a $(3,-1)$?', state: { a: 1.8182, b: -1.2727, k: 2 }, body: r`
Sí, y de una sola manera. Buscar la receta es resolver

$$a(2,0.5)+b(0.5,1.5)=(3,-1)$$

Son dos ecuaciones con dos incógnitas, con solución $a\approx1.82$, $b\approx-1.27$. Esta pregunta vuelve en 2.4.1: **todo sistema lineal busca una receta**.` },
        { title: 'Cuando la malla colapsa', state: { a: 1.5, b: 1, vx: -1, vy: -0.25, k: 1 }, body: r`
Ahora $\mathbf v=-\tfrac12\mathbf u$. Las dos flechas están en la misma recta y ninguna receta sale de ella: la malla se aplastó.

Son **linealmente dependientes**: la segunda flecha no aporta ninguna dirección nueva. Si no son múltiplos una de otra, son **independientes** y generan todo el plano.` },
      ]}>
      {({ a, b, vx, vy, k }) => {
        const v = [vx, vy], p = add(scale(a, u), scale(b, v));
        return (<>
          <Plane x={[-4.5, 6.5]} y={[-2.5, 4.5]} label="Combinaciones lineales de dos vectores">
            {(s) => (<>
              {k > 0 && <Grid s={s} A={[[u[0], vx], [u[1], vy]]} n={4} />}
              <Arrow s={s} to={scale(a, u)} thin /><Arrow s={s} from={scale(a, u)} to={p} cls="b" thin />
              <Arrow s={s} to={u} name="u" dy={40} /><Arrow s={s} to={v} cls="b" name="v" />
              {k === 2 && <circle className="link on" cx={s.sx(3)} cy={s.sy(-1)} r="13" />}
              <Dot s={s} x={p[0]} y={p[1]} r={7} cls="c" />
            </>)}
          </Plane>
          <Readout items={[['$a$', fx(a, 2)], ['$b$', fx(b, 2)], ['$a\\mathbf u+b\\mathbf v$', pair(p, 2)]]} />
        </>);
      }}
    </Story>
  );
}

/* 2.2.1 */
export function CableStory() {
  const W = 100;
  return (
    <Story title="Un semáforo colgado de dos cables" tween={['al', 'be']}
      controls={[{ key: 'al', label: '$\\alpha$ (°)', min: 5, max: 80 }, { key: 'be', label: '$\\beta$ (°)', min: 5, max: 80 }]}
      steps={[
        { title: 'Tres fuerzas en un punto', state: { al: 30, be: 45, k: 0 }, body: r`
Un semáforo pesa 100 N y cuelga de dos cables que forman 30° y 45° con la horizontal. En el nudo actúan tres fuerzas: el peso, que conocemos, y dos tensiones, de las que solo sabemos la dirección.

Como nada se mueve, las tres se cancelan.` },
        { title: 'Ponlas una tras otra', state: { k: 1 }, body: r`
Dibuja las fuerzas punta con cola. Suma cero significa que el recorrido **regresa al inicio**: forman un triángulo cerrado.

Conocemos un lado y las tres direcciones, así que solo hay un triángulo posible. El equilibrio determina las tensiones.` },
        { title: 'De dibujo a ecuaciones', state: { k: 1 }, body: r`
Que el triángulo cierre se escribe componente a componente:

$$-T_1\cos\alpha+T_2\cos\beta=0$$

$$T_1\operatorname{sen}\alpha+T_2\operatorname{sen}\beta=100$$

La solución es $T_1\approx73.2$ N y $T_2\approx89.7$ N. El cable más empinado carga más.` },
        { title: 'El peligro de tensar demasiado', state: { al: 8, be: 8, k: 1 }, body: r`
Baja los dos ángulos. El peso no cambia, pero los lados del triángulo se alargan muchísimo: con 8° cada cable soporta unas 359 N, más de tres veces el peso.

Con cables casi horizontales, hace falta una tensión enorme para obtener un poco de componente vertical. Por eso las líneas eléctricas siempre cuelgan con una curva visible.` },
      ]}>
      {({ al, be, k }) => {
        const S = Math.sin((al + be) * D), T1 = (W * Math.cos(be * D)) / S, T2 = (W * Math.cos(al * D)) / S;
        const t1 = scale(T1, [-Math.cos(al * D), Math.sin(al * D)]), t2 = scale(T2, [Math.cos(be * D), Math.sin(be * D)]);
        const R = Math.max(115, T1 * 1.02, T2 * 1.02);
        return (<>
          {k === 0 ? (
            <Plane x={[-120, 120]} y={[-115, 85]} label="Fuerzas en el nudo">
              {(s) => (<>
                <Poly s={s} cls="guide k" pts={[scale(1.7, t1), [0, 0], scale(1.7, t2)]} />
                <Arrow s={s} to={t1} name="T₁" /><Arrow s={s} to={t2} cls="b" name="T₂" /><Arrow s={s} to={[0, -W]} cls="c" name="peso" dx={24} /><Dot s={s} x={0} y={0} />
              </>)}
            </Plane>
          ) : (
            <Plane x={[-R, R * 0.4]} y={[-R * 0.62, R * 0.5]} label="Polígono de fuerzas cerrado" bare>
              {(s) => { const o = [0, W / 2], q = [0, -W / 2]; return (<>
                <Arrow s={s} from={o} to={q} cls="c" name="peso" dx={44} /><Arrow s={s} from={q} to={add(q, t1)} name="T₁" dy={26} /><Arrow s={s} from={add(q, t1)} to={o} cls="b" name="T₂" dy={-6} />
              </>); }}
            </Plane>
          )}
          <Readout items={[['$T_1$', `${fx(T1, 1)} N`], ['$T_2$', `${fx(T2, 1)} N`], ['Suma', '(0, 0)']]} />
        </>);
      }}
    </Story>
  );
}

/* 2.2.2 */
export function ProjStory() {
  const v = [3, 4];
  return (
    <Story title="Descomponer: lo que ayuda y lo que no" tween={['g', 't']}
      controls={({ k }) => [{ key: 'g', label: 'riel (°)', min: 0, max: 90 }, ...(k === 2 ? [{ key: 't', label: '$t$', min: 0, max: 6, step: 0.05 }] : [])]}
      steps={[
        { title: 'Una fuerza y un riel', state: { g: 20, t: 0, k: 0 }, body: r`
Tiras de un vagón con la fuerza $\mathbf F=(3,4)$, pero el vagón solo puede moverse a lo largo de un riel. ¿Qué parte de tu fuerza sirve?` },
        { title: 'Dos piezas en ángulo recto', state: { k: 1, g: 20 }, body: r`
Parte $\mathbf F$ en dos: una **paralela** al riel, que mueve el vagón, y otra **perpendicular**, que solo aprieta las ruedas.

La paralela es la sombra de $\mathbf F$, ahora como vector. Si $\mathbf d$ es la dirección del riel:

$$\operatorname{proy}_{\mathbf d}\mathbf F=\frac{\mathbf F\cdot\mathbf d}{\mathbf d\cdot\mathbf d}\,\mathbf d$$` },
        { title: 'Gira el riel', state: { k: 1, g: 53.13 }, body: r`
Cuando el riel apunta como la fuerza, todo se aprovecha y la parte perpendicular desaparece. A medida que giras, una pieza crece a costa de la otra, y siempre se cumple Pitágoras:

$$\|\mathbf F\|^2=\|\text{paralela}\|^2+\|\text{perpendicular}\|^2$$` },
        { title: 'La sombra es el punto más cercano', state: { k: 2, g: 20, t: 1.5 }, body: r`
Otra forma de verlo: recorre el riel con $t$ y mide la distancia hasta la punta de $\mathbf F$. ¿Dónde es mínima?

Justo cuando el segmento que las une es **perpendicular** al riel. La proyección es la mejor aproximación de $\mathbf F$ que se puede construir usando solo la dirección $\mathbf d$. Con esta idea ajustaremos datos en 2.4.6.` },
      ]}>
      {({ g, t, k }) => {
        const d = at(1, g), c = dot(v, d), p = scale(c, d), q = scale(t, d), e = sub(v, q);
        return (<>
          <Plane x={[-1, 7]} y={[-0.8, 5]} label="Proyección de una fuerza sobre una dirección">
            {(s) => (<>
              <Poly s={s} cls="guide k" pts={[scale(-1, d), scale(8, d)].filter(([, y]) => y > -1)} />
              {k === 1 && <><Arrow s={s} to={p} cls="c" name="paralela" dx={g * 0.9} dy={38} /><Arrow s={s} from={p} to={v} cls="b" name={norm(sub(v, p)) > 0.8 ? 'perpendicular' : ''} dx={50} /></>}
              {k === 2 && <><Poly s={s} cls="guide solid" pts={[q, v]} /><Dot s={s} x={q[0]} y={q[1]} r={7} cls="c" /></>}
              <Arrow s={s} to={v} name="F" dx={-22} dy={-4} />
            </>)}
          </Plane>
          <Readout items={k === 2 ? [['Avance $t$', fx(t, 2)], ['Distancia a $\\mathbf F$', fx(norm(e))], ['Mínimo en $t=\\mathbf F\\cdot\\mathbf d$', fx(c, 2)]] : [['Paralela', fx(c, 2)], ['Perpendicular', fx(norm(sub(v, p)), 2)], ['$\\|\\mathbf F\\|$', '5.00']]} />
        </>);
      }}
    </Story>
  );
}

export const RampLab = () => (
  <Lab title="Una caja de 10 kg en una rampa" init={{ g: 25, mu: 0.4 }} hint="Busca, para cada $\mu$, el ángulo en que empieza a deslizar. Debe cumplir $\tan\theta=\mu$, sin importar la masa."
    controls={[{ key: 'g', label: 'ángulo (°)', min: 0, max: 60 }, { key: 'mu', label: 'fricción $\\mu$', min: 0, max: 1, step: 0.05 }]}>
    {({ g, mu }) => {
      const W = 98, t = -g * D, dir = [Math.cos(t), Math.sin(t)], n = [Math.sin(-t), Math.cos(t)];
      const par = W * Math.sin(g * D), nor = W * Math.cos(g * D), max = mu * nor, k = 1 / 32;
      const o = [1.5, 3.4];
      const base = (x) => o[1] - 0.45 * Math.cos(t) - (x - o[0]) * Math.tan(g * D);
      const box = [[-0.55, -0.4], [0.55, -0.4], [0.55, 0.4], [-0.55, 0.4]].map(([a, b]) => add(o, add(scale(a, dir), scale(b, n))));
      return (<>
        <Plane x={[-3, 7]} y={[-0.6, 5]} label="Peso descompuesto en una rampa">
          {(s) => (<>
            <Poly s={s} cls="curve thin" pts={[[-3, base(-3)], [7, base(7)]]} />
            <Shape s={s} pts={box} />
            <Arrow s={s} from={o} to={add(o, [0, -W * k])} cls="k" name="peso" dx={-10} />
            <Arrow s={s} from={o} to={add(o, scale(par * k, dir))} cls="b" name={par > 20 ? 'baja' : ''} />
            <Arrow s={s} from={o} to={add(o, scale(-nor * k, n))} cls="c" thin />
          </>)}
        </Plane>
        <Readout items={[['Empuja hacia abajo', `${fx(par, 1)} N`], ['Presiona la rampa', `${fx(nor, 1)} N`], ['Fricción máxima', `${fx(max, 1)} N`], ['La caja', par > max ? 'desliza' : 'se queda']]} />
      </>);
    }}
  </Lab>
);

/* 2.2.3 */
export function CosineStory() {
  const A = [4, 1], B = [2, 0.5], C = [3.5, 3];
  const ang = (u, v) => (Math.acos(Math.min(1, cosine(u, v))) / D);
  return (
    <Story title="¿Quién se parece más a Ana?" tween={['m']}
      steps={[
        { title: 'Personas como flechas', state: { k: 0, m: 0 }, body: r`
Una plataforma registra cuántas horas por semana ve cada persona de acción y de drama. Ana $(4,1)$, Bruno $(2,0.5)$, Carla $(3.5,3)$.

Cada persona es un vector. ¿A quién le recomendarías lo que le gusta a Ana?` },
        { title: 'La distancia no decide', state: { k: 1 }, body: r`
Mide la distancia de Ana a cada uno: $\sqrt{4.25}\approx2.06$ en ambos casos. Según esta medida, Bruno y Carla se parecen igual a Ana.

Algo se nos escapa: Bruno solo ve *menos* televisión.` },
        { title: 'La dirección es el gusto', state: { k: 2 }, body: r`
La proporción entre géneros está en la **dirección**, no en la longitud. Bruno apunta exactamente como Ana. Carla se desvía unos 26.6°.

El coseno del ángulo resume el parecido:

$$\cos\theta=\frac{\mathbf u\cdot\mathbf v}{\|\mathbf u\|\,\|\mathbf v\|}$$` },
        { title: 'Todos a la misma longitud', state: { k: 2, m: 1 }, body: r`
Dividir por la norma lleva cada flecha a la circunferencia de radio 1 (aquí, ampliada). Se borra el *cuánto* y queda el *qué*.

Ana y Bruno coinciden: su similitud es 1. La de Carla es 0.894.` },
      ]}>
      {({ k, m }) => {
        const S = (u) => scale(1 + m * (3 / norm(u) - 1), u);
        const [a, b, c] = [A, B, C].map(S);
        return (<>
          <Plane x={[-0.5, 5.5]} y={[-0.4, 3.6]} xl="acción" yl="drama" label="Tres personas como vectores">
            {(s) => (<>
              {m > 0.01 && <Poly s={s} cls="curve thin faint" pts={arc(3, 0, 90)} />}
              {k === 2 && <Poly s={s} cls="curve third" pts={arc(1.4, 14.04, 40.6)} />}
              <Arrow s={s} to={c} cls="c" /><Arrow s={s} to={a} /><Arrow s={s} to={b} cls="b" />
              {k === 1 && <><Poly s={s} cls="guide k" pts={[A, B].map(([x, y]) => [x + 0.03, y - 0.12])} /><Poly s={s} cls="guide k" pts={[A, C]} /></>}
              <Lbl s={s} x={c[0]} y={c[1]} dy={-10} cls="c">Carla</Lbl><Lbl s={s} x={a[0]} y={a[1]} dx={12} dy={m > 0.5 ? -6 : 4} anchor="start" cls="a">Ana</Lbl><Lbl s={s} x={b[0]} y={b[1]} dy={24} cls="b">Bruno</Lbl>
            </>)}
          </Plane>
          <Readout items={k < 2 ? [['Distancia Ana–Bruno', fx(norm(sub(A, B)))], ['Distancia Ana–Carla', fx(norm(sub(A, C)))]] : [['cos Ana–Bruno', fx(cosine(A, B))], ['cos Ana–Carla', fx(cosine(A, C))], ['Ángulo', `${fx(ang(A, C), 1)}°`]]} />
        </>);
      }}
    </Story>
  );
}

export function TasteLab() {
  const cats = ['Acción', 'Drama', 'Comedia', 'Ciencia', 'Terror'];
  const users = [['Diana', [5, 1, 2, 4, 3]], ['Elías', [1, 5, 4, 2, 0]], ['Fabio', [2, 1, 5, 1, 5]]];
  return (
    <Lab title="Tu vector de cinco dimensiones" init={{ x0: 4, x1: 1, x2: 2, x3: 5, x4: 1 }} hint="Duplica o reduce a la mitad todas tus calificaciones: el orden no cambia."
      controls={cats.map((c, i) => ({ key: `x${i}`, label: c, min: 0, max: 5 }))}>
      {(p) => {
        const me = cats.map((_, i) => p[`x${i}`]), ok = norm(me) > 0;
        const rank = users.map(([n, v]) => [n, ok ? cosine(me, v) : 0, v]).sort((a, b) => b[1] - a[1]);
        return (<>
          <Plot x={[0, 5]} y={[0, 5.7]} h={260} bare label="Tu perfil frente al más parecido">
            {(s) => cats.map((c, i) => (<g key={c}>
              <rect className="bar" x={s.sx(i + 0.15)} width={s.sx(0.33) - s.sx(0)} y={s.sy(me[i])} height={s.sy(0) - s.sy(me[i])} />
              <rect className="bar b" x={s.sx(i + 0.5)} width={s.sx(0.33) - s.sx(0)} y={s.sy(rank[0][2][i])} height={s.sy(0) - s.sy(rank[0][2][i])} />
              <Lbl s={s} x={i + 0.5} y={5} dy={-8}>{c}</Lbl>
            </g>))}
          </Plot>
          <Readout items={[['Barras', `tú · ${rank[0][0]}`], ...rank.map(([n, c]) => [n, ok ? fx(c) : '—'])]} />
        </>);
      }}
    </Lab>
  );
}

/* 2.2.4 */
export function MixStory() {
  const P = [1, 1], Q = [6, 2], R = [2.5, 4.6];
  return (
    <Story title="Mezclar es quedarse entre medias" tween={['t', 'c']}
      controls={({ k }) => [{ key: 't', label: 'parte de q', min: 0, max: 1, step: 0.01 }, ...(k ? [{ key: 'c', label: 'parte de r', min: 0, max: 1, step: 0.01 }] : [])]}
      steps={[
        { title: 'Dos soluciones', state: { t: 0.5, c: 0, k: 0 }, body: r`
Cada solución es un vector con sus concentraciones: $\mathbf p=(1,1)$ y $\mathbf q=(6,2)$, en g/L de sal y de azúcar. Mezcla volúmenes iguales y obtienes el **punto medio**, $(3.5,1.5)$.` },
        { title: 'El segmento de las mezclas', state: { t: 0.8, k: 0 }, body: r`
Con una fracción $t$ de $\mathbf q$ y el resto de $\mathbf p$:

$$(1-t)\,\mathbf p+t\,\mathbf q=\mathbf p+t(\mathbf q-\mathbf p)$$

La segunda forma se lee como un viaje: sal de $\mathbf p$ y recorre la fracción $t$ del camino hacia $\mathbf q$. Ninguna mezcla se sale del segmento.` },
        { title: 'Tres ingredientes: un triángulo', state: { t: 0.4, c: 0.3, k: 1 }, body: r`
Añade $\mathbf r=(2.5,4.6)$. Las mezclas posibles llenan el **triángulo**. Cada punto interior corresponde a una única receta de tres fracciones que suman 1.

Es una combinación lineal con dos reglas: pesos no negativos y suma igual a 1. Se llama **combinación convexa**.` },
        { title: '¿Qué es imposible?', state: { t: 0.55, c: 0.45, k: 2 }, body: r`
¿Se puede preparar $(5,4)$ con estos tres frascos? Está fuera del triángulo, así que no: haría falta una cantidad negativa de algún ingrediente.

El dibujo responde antes de hacer ninguna cuenta. El mismo argumento explica por qué una pantalla no puede mostrar todos los colores que ve el ojo.` },
      ]}>
      {({ t, c, k }) => {
        const c2 = k ? Math.min(c, 1 - t) : 0, a = 1 - t - c2, m = add(add(scale(a, P), scale(t, Q)), scale(c2, R));
        return (<>
          <Plane x={[0, 8]} y={[0, 5.2]} xl="sal" yl="azúcar" label="Mezclas como combinaciones convexas">
            {(s) => (<>
              {k > 0 ? <Shape s={s} pts={[P, Q, R]} /> : <Poly s={s} pts={[P, Q]} />}
              {[[P, 'p', 'a'], [Q, 'q', 'b'], ...(k ? [[R, 'r', 'c']] : [])].map(([z, n, cl]) => <g key={n}><Dot s={s} x={z[0]} y={z[1]} r={7} cls={cl === 'b' ? '' : cl} /><Lbl s={s} x={z[0]} y={z[1]} dx={-14} dy={-8} cls={cl}>{n}</Lbl></g>)}
              {k === 2 && <><circle className="link on" cx={s.sx(5)} cy={s.sy(4)} r="10" /><Lbl s={s} x={5} y={4} dx={16} dy={5} anchor="start">imposible</Lbl></>}
              <circle className="node on" cx={s.sx(m[0])} cy={s.sy(m[1])} r="9" />
            </>)}
          </Plane>
          <Readout items={[['p', `${fx(100 * a, 0)} %`], ['q', `${fx(100 * t, 0)} %`], ...(k ? [['r', `${fx(100 * c2, 0)} %`]] : []), ['Mezcla', pair(m, 2)]]} />
        </>);
      }}
    </Story>
  );
}

export function ColorLab() {
  const cols = { coral: [235, 94, 85], azul: [40, 90, 200], verde: [60, 170, 90], amarillo: [250, 205, 60] };
  const css = (v) => `rgb(${v.map((x) => Math.round(x)).join(',')})`;
  const names = Object.keys(cols).map((n) => [n, n]);
  return (
    <Lab title="Colores: vectores que se ven" init={{ p: 'coral', q: 'azul', t: 0.4 }} hint="El gris usa los pesos $(0.299,\,0.587,\,0.114)$: el ojo es más sensible al verde."
      controls={[{ key: 't', label: 'mezcla $t$', min: 0, max: 1, step: 0.01 }]}>
      {({ p, q, t }, set) => {
        const m = add(scale(1 - t, cols[p]), scale(t, cols[q])), g = dot(m, [0.299, 0.587, 0.114]);
        return (<>
          <Pick label="Color p" options={names} value={p} onChange={(v) => set('p', v)} />
          <Pick label="Color q" options={names} value={q} onChange={(v) => set('q', v)} />
          <div className="swatches">{Array.from({ length: 11 }, (_, i) => <span key={i} style={{ background: css(add(scale(1 - i / 10, cols[p]), scale(i / 10, cols[q]))) }} />)}</div>
          <div className="swatches"><span style={{ background: css(m) }} /><span style={{ background: css([g, g, g]) }} /></div>
          <Readout items={[['Mezcla (R, G, B)', pair(m, 0)], ['Gris (producto punto)', fx(g, 0)]]} />
        </>);
      }}
    </Lab>
  );
}
