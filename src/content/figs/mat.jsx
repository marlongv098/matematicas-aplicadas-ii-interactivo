import { useState } from 'react';
import Story, { Lab } from '../../components/Story.jsx';
import Plot from '../../components/Plot.jsx';
import { Plane, Arrow, Grid, Shape, Mat, Pick } from '../../components/plane.jsx';
import { Dot, Lbl, Poly, Readout, fx } from '../../components/plotkit.jsx';
import { T } from '../../components/Tex.jsx';
import { add, sub, scale, norm, matvec, matmul, matadd, matpow, identity, det2, rot, frac, rrefSteps, transpose } from '../../lib/linalg.js';

const r = String.raw;
const n1 = (v) => String(Number(v.toFixed(2)) || 0);
const show = (A) => A.map((f) => f.map(n1));
const lerp = (A, B, t) => A.map((f, i) => f.map((v, j) => v + (B[i][j] - v) * t));
const FLAG = [[0, 0], [0, 1.6], [1, 1.6], [1, 1.25], [0.35, 1.25], [0.35, 0.95], [0.8, 0.95], [0.8, 0.6], [0.35, 0.6], [0.35, 0]];
const ID = identity(2);

/* 2.3 */
export function ColumnsStory() {
  return (
    <Story title="Una matriz se lee por columnas" tween={['a', 'b', 'c', 'd']}
      controls={[{ key: 'a', label: '$a$', min: -2, max: 2, step: 0.1 }, { key: 'b', label: '$b$', min: -2, max: 2, step: 0.1 }, { key: 'c', label: '$c$', min: -2, max: 2, step: 0.1 }, { key: 'd', label: '$d$', min: -2, max: 2, step: 0.1 }]}
      steps={[
        { title: 'Antes de mover nada', state: { a: 1, b: 0, c: 0, d: 1, k: 0 }, body: r`
Dos flechas sostienen la cuadrícula: $\mathbf e_1=(1,0)$ y $\mathbf e_2=(0,1)$. Cualquier punto es una receta con ellas: $(1,2)=1\,\mathbf e_1+2\,\mathbf e_2$.

La letra F está para que notes si algo gira, se estira o se refleja.` },
        { title: '¿A dónde van las dos flechas?', state: { a: 2, b: -1, c: 0.5, d: 1.5, k: 0 }, body: r`
Decide el destino de cada una: $\mathbf e_1$ va a $(2,0.5)$ y $\mathbf e_2$ va a $(-1,1.5)$. Escribe esos destinos como **columnas**:

$$A=\begin{pmatrix}2&-1\\0.5&1.5\end{pmatrix}$$

Eso es una matriz: la lista de destinos de las flechas básicas.` },
        { title: 'Lo demás viene solo', state: { k: 1 }, body: r`
La malla sigue siendo recta y pareja, así que las recetas se conservan. El punto $(1,2)$ era una de $\mathbf e_1$ y dos de $\mathbf e_2$, y ahora es una de la primera columna y dos de la segunda:

$$A\begin{pmatrix}1\\2\end{pmatrix}=1\begin{pmatrix}2\\0.5\end{pmatrix}+2\begin{pmatrix}-1\\1.5\end{pmatrix}=\begin{pmatrix}0\\3.5\end{pmatrix}$$` },
        { title: 'Cuánto se agrandó el área', state: { k: 2 }, body: r`
El cuadrado unitario se volvió un paralelogramo. Su área es el **determinante**:

$$\det A=ad-bc=2(1.5)-(-1)(0.5)=3.5$$

Todas las figuras del plano multiplican su área por ese mismo factor. Si el determinante es negativo, además se voltean como en un espejo.` },
        { title: 'Aplastar', state: { a: 2, b: 1, c: 1, d: 0.5, k: 2 }, body: r`
Si las dos columnas quedan alineadas, el plano entero cae sobre una recta. El área es cero y $\det A=0$.

Muchos puntos distintos terminan en el mismo lugar, y no hay forma de saber de dónde venía cada uno. Por eso esta matriz **no tiene inversa**.` },
      ]}>
      {({ a, b, c, d, k }) => {
        const A = [[a, b], [c, d]], p = matvec(A, [1, 2]);
        return (<>
          <Plane x={[-4, 5]} y={[-2, 4]} label="Transformación del plano por una matriz">
            {(s) => (<>
              <Grid s={s} A={A} n={7} />
              {k === 2 ? <Shape s={s} cls={det2(A) < 0 ? 'b' : 'c'} pts={[[0, 0], [1, 0], [1, 1], [0, 1]].map((q) => matvec(A, q))} /> : <Shape s={s} pts={FLAG.map((q) => matvec(A, q))} />}
              {k === 1 && <><Arrow s={s} from={[a, c]} to={[a + b, c + d]} cls="b" thin /><Arrow s={s} from={[a + b, c + d]} to={p} cls="b" thin /><Dot s={s} x={p[0]} y={p[1]} r={7} cls="c" /></>}
              <Arrow s={s} to={[a, c]} name="A e₁" dy={34} /><Arrow s={s} to={[b, d]} cls="b" name="A e₂" dx={-10} />
            </>)}
          </Plane>
          <div className="mats"><Mat name="A =" rows={show(A)} hi={(i, j) => (j ? 'q' : 'r')} /></div>
          <Readout items={[['$\\det A$', fx(det2(A), 2)], ['$A(1,2)$', `(${fx(p[0], 2)}, ${fx(p[1], 2)})`]]} />
        </>);
      }}
    </Story>
  );
}

export function ComposeStory() {
  const S = [[1, 1], [0, 1]], R = rot(90);
  return (
    <Story title="Multiplicar es encadenar" tween={['q']}
      controls={[{ key: 'q', label: 'avance', min: 0, max: 2, step: 0.02 }]}
      steps={[
        { title: 'Dos máquinas', state: { o: 0, q: 0 }, body: r`
Tenemos dos transformaciones: $R$ gira 90° a la izquierda y $S$ inclina hacia la derecha.

$$R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}\qquad S=\begin{pmatrix}1&1\\0&1\end{pmatrix}$$

¿Qué pasa si las usamos una después de otra?` },
        { title: 'Primero girar', state: { o: 0, q: 1 }, body: r`
Aplicamos $R$ a cada punto: $\mathbf x$ pasa a ser $R\mathbf x$.` },
        { title: 'Después inclinar', state: { o: 0, q: 2 }, body: r`
Al resultado le aplicamos $S$, y queda $S(R\mathbf x)$. El efecto total es una sola matriz, el **producto** $SR$, que se lee de derecha a izquierda:

$$SR=\begin{pmatrix}1&-1\\1&0\end{pmatrix}$$

Compruébalo con las columnas: son los destinos finales de $\mathbf e_1$ y $\mathbf e_2$.` },
        { title: 'Al revés no es lo mismo', state: { o: 1, q: 2 }, body: r`
Ahora primero se inclina y luego se gira. La letra termina en otra posición:

$$RS=\begin{pmatrix}0&-1\\1&1\end{pmatrix}$$

$SR\neq RS$. No es una rareza del álgebra: ponerse los calcetines y luego los zapatos tampoco conmuta.` },
      ]}>
      {({ o, q }) => {
        const [first, second] = o ? [S, R] : [R, S];
        const part = (M, t) => (M === R ? rot(90 * t) : lerp(ID, S, t));
        const A = q <= 1 ? part(first, q) : matmul(part(second, q - 1), first);
        const pt = (m) => m.map((z) => matvec(A, z));
        return (<>
          <Plane x={[-4, 4.5]} y={[-2, 3.6]} label="Composición de un giro y una inclinación">
            {(s) => (<>
              <Grid s={s} A={A} n={7} /><path className="curve thin faint" d={`${s.path(FLAG)}Z`} />
              <Shape s={s} pts={pt(FLAG)} /><Arrow s={s} to={matvec(A, [1, 0])} /><Arrow s={s} to={matvec(A, [0, 1])} cls="b" />
            </>)}
          </Plane>
          <div className="mats"><Mat name={o ? 'primero S, luego R' : 'primero R, luego S'} rows={show(A)} hi={(i, j) => (j ? 'q' : 'r')} /></div>
        </>);
      }}
    </Story>
  );
}

export function ProductLab() {
  const A = [[4, 2, 1], [3, 0, 5]], B = [[2, 3], [1, 4], [6, 2]], C = matmul(A, B);
  return (
    <Lab title="Una casilla del producto a la vez" init={{ i: 0, j: 0 }} hint="Toca cualquier casilla de $C$.">
      {({ i, j }, set) => (<>
        <div className="mats">
          <Mat name="A" rows={A} hi={(a) => (a === i ? 'r' : '')} /><span>·</span>
          <Mat name="B" rows={B} hi={(a, b) => (b === j ? 'q' : '')} /><span>=</span>
          <Mat name="C" rows={C} hi={(a, b) => (a === i && b === j ? 't' : '')} onCell={(a, b) => { set('i', a); set('j', b); }} />
        </div>
        <p><T>{`$C_{${i + 1}${j + 1}}=${A[i].map((v, k) => `${v}\\cdot${B[k][j]}`).join('+')}=${C[i][j]}$ — fila ${i + 1} de $A$ por columna ${j + 1} de $B$.`}</T></p>
      </>)}
    </Lab>
  );
}

/* 2.4.1 */
export function SystemStory() {
  const line = (a, b, c) => (Math.abs(b) > Math.abs(a) ? [[-2, (c + 2 * a) / b], [9, (c - 9 * a) / b]] : [[(c + 2 * b) / a, -2], [(c - 9 * b) / a, 9]]);
  return (
    <Story title="Un sistema, dos dibujos" tween={['t', 'u', 'x', 'y']}
      controls={({ k, e }) => (k ? [{ key: 'x', label: '$x$', min: -1, max: 4, step: 0.1 }, { key: 'y', label: '$y$', min: -1, max: 4, step: 0.1 }] : [[], [{ key: 't', label: 'veces restada', min: 0, max: 3, step: 0.1 }], [{ key: 'u', label: 'veces restada', min: 0, max: 2, step: 0.1 }]][e])}
      steps={[
        { title: 'Por filas: rectas que se cruzan', state: { k: 0, e: 0, t: 0, u: 0, x: 0, y: 0 }, body: r`
$$x+2y=8$$

$$3x+y=9$$

Cada ecuación es una recta: el conjunto de puntos que la cumplen. Resolver el sistema es encontrar el punto que está en **las dos**.` },
        { title: 'Eliminar es girar', state: { k: 0, e: 1, t: 3, u: 0 }, body: r`
Resta a la segunda ecuación el triple de la primera: queda $-5y=-15$, es decir, $y=3$.

Mira la recta naranja: al restar, **gira alrededor del punto de cruce** hasta quedar horizontal. La solución nunca se mueve. Por eso está permitido.` },
        { title: 'Y ahora la otra', state: { k: 0, e: 2, t: 3, u: 2 }, body: r`
Resta a la primera el doble de $y=3$: queda $x=2$, una recta vertical.

El método de Gauss reemplaza las rectas inclinadas por otras paralelas a los ejes, donde la respuesta se lee directamente: $(2,3)$.` },
        { title: 'Por columnas: buscar la receta', state: { k: 1, x: 1, y: 1 }, body: r`
El mismo sistema, leído en vertical:

$$x\begin{pmatrix}1\\3\end{pmatrix}+y\begin{pmatrix}2\\1\end{pmatrix}=\begin{pmatrix}8\\9\end{pmatrix}$$

¿Cuántas veces cada flecha hay que caminar para llegar al objetivo? Pruébalo con los controles.` },
        { title: 'La receta es la solución', state: { k: 1, x: 2, y: 3 }, body: r`
Dos de la primera y tres de la segunda: $(2,3)$ otra vez.

La lectura por columnas revela cuándo hay solución: el objetivo debe ser alcanzable. Si las flechas son independientes, siempre lo es, y de una sola manera.` },
      ]}>
      {({ k, t, u, x, y }) => (<>
        {k === 0 ? (
          <Plane x={[-1, 8]} y={[-0.8, 5.4]} xl="x" yl="y" label="Dos rectas y su punto común">
            {(s) => (<><Poly s={s} pts={line(1, 2 - u, 8 - 3 * u)} /><Poly s={s} cls="curve alt" pts={line(3 - t, 1 - 2 * t, 9 - 8 * t)} /><Dot s={s} x={2} y={3} r={8} cls="c" /><Lbl s={s} x={2} y={3} dx={16} dy={-12} anchor="start">(2, 3)</Lbl></>)}
          </Plane>
        ) : (
          <Plane x={[-3, 12]} y={[-1, 10]} label="Combinación de las columnas">
            {(s) => (<>
              <Grid s={s} A={[[1, 2], [3, 1]]} n={6} />
              {Array.from({ length: Math.ceil(Math.abs(x)) }, (_, i) => { const q = Math.sign(x); const e = Math.min(i + 1, Math.abs(x)); return <Arrow key={i} s={s} from={scale(i * q, [1, 3])} to={scale(e * q, [1, 3])} />; })}
              {Array.from({ length: Math.ceil(Math.abs(y)) }, (_, i) => { const q = Math.sign(y), o = scale(x, [1, 3]); const e = Math.min(i + 1, Math.abs(y)); return <Arrow key={i} s={s} from={add(o, scale(i * q, [2, 1]))} to={add(o, scale(e * q, [2, 1]))} cls="b" />; })}
              <circle className="link on" cx={s.sx(8)} cy={s.sy(9)} r="12" /><Lbl s={s} x={8} y={9} dx={18} dy={5} anchor="start">(8, 9)</Lbl>
            </>)}
          </Plane>
        )}
        <Readout items={k ? [['Llegas a', `(${fx(x + 2 * y, 1)}, ${fx(3 * x + y, 1)})`], ['Objetivo', '(8, 9)']] : [['Recta verde', u > 1.99 ? 'x = 2' : u ? `ecuación 1 − ${fx(u, 1)} · (y = 3)` : 'x + 2y = 8'], ['Recta naranja', t > 2.99 ? 'y = 3' : !t ? '3x + y = 9' : `ecuación 2 − ${fx(t, 1)} · ecuación 1`]]} />
      </>)}
    </Story>
  );
}

const SYSTEMS = {
  unica: ['Taller (única)', [[10, 12, 15, 960], [6, 8, 12, 660], [12, 12, 18, 1080]], 'Cada fila contiene el valor de una incógnita: $x_1=30$, $x_2=30$, $x_3=20$.'],
  infinita: ['Cuatro productos (infinitas)', [[10, 12, 15, 20, 960], [6, 8, 12, 14, 660], [12, 12, 18, 24, 1080]], 'Hay 3 pivotes y 4 incógnitas: $x_4=t$ queda libre, y $x_1=30-t$, $x_2=30$, $x_3=20-\\frac23t$.'],
  ninguna: ['Datos contradictorios (ninguna)', [[1, 1, 1, 10], [1, 2, 3, 20], [2, 3, 4, 31]], 'La última fila dice $0=1$: el sistema no tiene solución.'],
  quimica: ['Combustión del propano', [[3, 0, -1, 0, 0], [8, 0, 0, -2, 0], [0, 2, -2, -1, 0]], 'Queda una variable libre. Con $x_4=4$ se obtienen los coeficientes enteros $1,5,3,4$.'],
};
export function EliminationLab() {
  const [k, setK] = useState('unica');
  const [i, setI] = useState(0);
  const [, M, end] = SYSTEMS[k], steps = rrefSteps(M), s = steps[i], last = i === steps.length - 1;
  return (
    <figure className="figure lab">
      <figcaption><span className="kicker">Explora</span> Eliminación, operación por operación</figcaption>
      <Pick label="Sistema" value={k} onChange={(v) => { setK(v); setI(0); }} options={Object.entries(SYSTEMS).map(([v, [t]]) => [v, t])} />
      <div className="mats"><Mat rows={s.A.map((f) => f.map(frac))} bar={M[0].length - 1}
        hi={(a, b) => (s.pivot && s.pivot[0] === a && s.pivot[1] === b ? 't' : a === s.row ? 'q' : Math.abs(s.A[a][b]) < 1e-12 ? 'z' : '')} /></div>
      <p aria-live="polite"><b>{i}/{steps.length - 1}</b> · {s.op}{last && <>. <T>{end}</T></>}</p>
      <div className="step-nav">
        <button onClick={() => setI(i - 1)} disabled={!i}>Atrás</button>
        <button className="primary" onClick={() => setI(last ? 0 : i + 1)}>{last ? 'Reiniciar' : 'Siguiente operación'}</button>
        <button onClick={() => setI(steps.length - 1)} disabled={last}>Ver el final</button>
      </div>
    </figure>
  );
}

export const CasesLab = () => (
  <Lab title="Una, ninguna o infinitas" init={{ a: 2, b: 6 }} hint="Pon $a=1$ y mueve $b$. Después acerca $a$ a $1$ poco a poco: el cruce se va muy lejos."
    controls={[{ key: 'a', label: '$a$', min: -1, max: 3, step: 0.1 }, { key: 'b', label: '$b$', min: 0, max: 8, step: 0.5 }]}>
    {({ a, b }) => {
      const det = 1 - a, par = Math.abs(det) < 1e-9, x = (4 - b) / det;
      return (<>
        <Plane x={[-2, 8]} y={[-2, 5]} xl="x" yl="y" label="Dos rectas según los parámetros">
          {(s) => (<><Poly s={s} pts={[[-2, 6], [8, -4]]} /><Poly s={s} cls="curve alt dash" pts={[[-2, b + 2 * a], [8, b - 8 * a]]} />{!par && <Dot s={s} x={x} y={4 - x} r={7} cls="c" />}</>)}
        </Plane>
        <Readout items={[['Sistema', `x + y = 4,  ${fx(a, 1)}x + y = ${fx(b, 1)}`], ['Determinante', fx(det, 1)], ['Soluciones', par ? (b === 4 ? 'infinitas' : 'ninguna') : `una: (${fx(x, 2)}, ${fx(4 - x, 2)})`]]} />
      </>);
    }}
  </Lab>
);

/* 2.4.2 */
const P5 = [[1, 3.2], [3.4, 4.3], [3, 2.45], [1.4, 0.5], [5.6, 2]];
export const NET = [[0, 1, 1, 1, 0], [1, 0, 1, 0, 0], [1, 1, 0, 0, 1], [0, 1, 0, 0, 1], [0, 0, 1, 1, 0]];
function Edge({ s, p, q, cls = '', bend = 0.12 }) {
  const a = [s.sx(p[0]), s.sy(p[1])], b = [s.sx(q[0]), s.sy(q[1])], d = sub(b, a), L = norm(d);
  const c = [(a[0] + b[0]) / 2 - d[1] * bend, (a[1] + b[1]) / 2 + d[0] * bend];
  const e = sub(b, c), u = scale(1 / norm(e), e), tip = sub(b, scale(20, u)), k = sub(tip, scale(12, u));
  const f = scale(20 / norm(sub(c, a)), sub(c, a));
  if (!L) return null;
  return (<g><path className={`link ${cls}`} d={`M${add(a, f)}Q${c} ${k}`} /><path className={`head ${cls}`} d={`M${tip}L${k[0] - u[1] * 6},${k[1] + u[0] * 6}L${k[0] + u[1] * 6},${k[1] - u[0] * 6}Z`} /></g>);
}
const Net = ({ pts, A, B, on = [], hot = [], names, label, x = [-1, 7.8], y = [0, 4.8] }) => (
  <Plane x={x} y={y} label={label} bare>
    {(s) => (<>
      {pts.flatMap((p, i) => pts.map((q, j) => (A?.[i][j] ? <Edge key={`a${i}${j}`} s={s} p={p} q={q} cls={hot.includes(`a${i}${j}`) ? 'on' : ''} /> : null)))}
      {B && pts.flatMap((p, i) => pts.map((q, j) => (B[i][j] ? <Edge key={`b${i}${j}`} s={s} p={p} q={q} cls={`b ${hot.includes(`b${i}${j}`) ? 'on' : ''}`} bend={i === 2 ? 0.2 : -0.2} /> : null)))}
      {pts.map((p, i) => <g key={i}><circle className={`node${on.includes(i) ? ' on' : ''}`} cx={s.sx(p[0])} cy={s.sy(p[1])} r="19" /><text className="lbl" x={s.sx(p[0])} y={s.sy(p[1]) + 5} textAnchor="middle">{names?.[i] ?? i + 1}</text></g>)}
    </>)}
  </Plane>
);
const walks = (A, i, j, k) => (k === 0 ? (i === j ? [[i]] : []) : A[i].flatMap((v, m) => (v ? walks(A, m, j, k - 1).map((w) => [i, ...w]) : [])));

export function GraphStory() {
  const A2 = matpow(NET, 2), C = matadd(NET, A2);
  const views = [[NET, 'A ='], [NET, 'A ='], [A2, 'A² ='], [C, 'A + A² =']];
  return (
    <Story title="Una red escrita como matriz"
      steps={[
        { title: 'De flechas a números', state: { k: 0 }, body: r`
Cinco personas de una empresa; una flecha de $i$ a $j$ indica que $i$ le envía mensajes a $j$. La **matriz de adyacencia** lo registra:

$$a_{ij}=\begin{cases}1&\text{si hay flecha }i\to j\\0&\text{si no}\end{cases}$$

La fila 1 dice que la persona 1 escribe a 2, 3 y 4.` },
        { title: 'Sumar filas y columnas', state: { k: 1 }, body: r`
La suma de una fila cuenta flechas que **salen**; la de una columna, flechas que **llegan**. La columna 3 suma 3: la persona 3 recibe de 1, 2 y 5.

La diagonal es cero, porque nadie se escribe a sí mismo.` },
        { title: 'Multiplicar es dar dos pasos', state: { k: 2 }, body: r`
¿De cuántas maneras llega un mensaje de 1 a 5 con **un intermediario**? Hay que encontrar un $k$ con flechas $1\to k$ y $k\to5$. El producto $a_{1k}\,a_{k5}$ vale 1 solo si existen las dos:

$$(A^2)_{15}=\sum_ka_{1k}\,a_{k5}=2$$

Son $1\to3\to5$ y $1\to4\to5$. La regla *fila por columna* cuenta caminos.` },
        { title: 'Sumar es juntar opciones', state: { k: 3 }, body: r`
$A$ cuenta los caminos de un paso y $A^2$ los de dos. La suma $A+A^2$ cuenta los de **uno o dos**.

Aquí no queda ningún cero: cualquier mensaje llega a toda la red en dos pasos o menos. Cuando una suma $A+A^2+\cdots$ no tiene ceros, la red es **fuertemente conexa**.` },
      ]}>
      {({ k }) => (<>
        <Net pts={P5} A={NET} label="Red de comunicación entre cinco personas" on={k === 0 ? [0] : k === 1 ? [2] : k === 2 ? [0, 4] : []}
          hot={[['a01', 'a02', 'a03'], ['a02', 'a12', 'a42'], ['a02', 'a24', 'a03', 'a34'], []][k]} />
        <div className="mats"><Mat name={views[k][1]} rows={views[k][0]} labels={[1, 2, 3, 4, 5]} hi={(i, j) => (k === 0 ? (i === 0 ? 'q' : '') : k === 1 ? (j === 2 ? 'q' : '') : k === 2 ? (i === 0 && j === 4 ? 't' : '') : '')} /></div>
      </>)}
    </Story>
  );
}

export const WalkLab = () => (
  <Lab title="Cuenta caminos en la red" init={{ n: 3, i: 0, j: 4 }} hint="Elige una casilla: la fila es la salida y la columna, la llegada."
    controls={[{ key: 'n', label: 'pasos', min: 1, max: 4 }]}>
    {({ n, i, j }, set) => {
      const P = matpow(NET, n), W = walks(NET, i, j, n), w = W[0] ?? [];
      return (<>
        <Net pts={P5} A={NET} label={`Un camino de ${i + 1} a ${j + 1}`} on={[i, j]} hot={w.slice(1).map((v, m) => `a${w[m]}${v}`)} />
        <div className="mats"><Mat name={`A${['', '', '²', '³', '⁴'][n]} =`} rows={P} labels={[1, 2, 3, 4, 5]} hi={(a, b) => (a === i && b === j ? 't' : '')} onCell={(a, b) => { set('i', a); set('j', b); }} />
          <ol className="log">{W.slice(0, 12).map((v) => <li key={v.join()}>{v.map((z) => z + 1).join(' → ')}</li>)}{!W.length && 'No hay caminos de esa longitud.'}{W.length > 12 && <li>… y {W.length - 12} más</li>}</ol></div>
      </>);
    }}
  </Lab>
);

const CITY = [[0.8, 3.8], [3.4, 4], [3.6, 0.9], [6.1, 2.4]], CN = ['B', 'M', 'C', 'S'];
export const BUS = [[0, 1, 1, 0], [0, 0, 1, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
export const AIR = [[0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 0, 1], [1, 0, 0, 0]];
export function LayerStory() {
  const V = [[AIR, 'V ='], [matadd(BUS, AIR), 'B + V ='], [matmul(BUS, AIR), 'B·V ='], [matmul(AIR, BUS), 'V·B ='], [matpow(matadd(BUS, AIR), 2), '(B + V)² =']];
  return (
    <Story title="Dos redes sobre las mismas ciudades"
      steps={[
        { title: 'Buses y vuelos', state: { k: 0 }, body: r`
Cuatro ciudades: Bogotá, Medellín, Cali y Santa Marta (B, M, C, S), con rutas inventadas. La matriz $B$ registra los buses (líneas continuas) y $V$, los vuelos (discontinuas). Las dos usan el mismo orden de ciudades, y por eso se pueden operar.` },
        { title: 'La suma: ¿cuántas opciones directas?', state: { k: 1 }, body: r`
$B+V$ superpone las redes. La casilla $(B,M)$ vale **2**: se puede ir en bus o en avión.

Sumar es *esto o aquello*. Como da igual qué red se dibuje primero, $B+V=V+B$.` },
        { title: 'El producto: transbordos', state: { k: 2 }, body: r`
$B\cdot V$ cuenta los viajes con **primer tramo en bus y segundo en avión**. De Bogotá a Santa Marta hay 2, pasando por Medellín o por Cali.

Multiplicar es *esto y luego aquello*.` },
        { title: 'El orden de los transbordos', state: { k: 3 }, body: r`
$V\cdot B$ exige volar primero. De Bogotá a Santa Marta hay ahora 0 maneras, pero aparecen otras: de Bogotá a Cali volando a Medellín y siguiendo en bus.

$BV\neq VB$ porque *bus y luego avión* no es lo mismo que *avión y luego bus*.` },
        { title: 'La propiedad distributiva', state: { k: 4 }, body: r`
Con cualquier transporte en cada tramo, los viajes de dos etapas son

$$(B+V)^2=B^2+BV+VB+V^2$$

Son las cuatro combinaciones posibles: bus-bus, bus-avión, avión-bus y avión-avión. No se puede escribir $2BV$, porque los dos términos del centro cuentan viajes distintos.` },
      ]}>
      {({ k }) => (<>
        <Net pts={CITY} A={BUS} B={AIR} names={CN} label="Red de buses y red de vuelos" on={[[], [0, 1], [0, 3], [0, 2], []][k]}
          hot={[[], ['a01', 'b01'], ['a01', 'b13', 'a02', 'b23'], ['b01', 'a12'], []][k]} />
        <div className="mats">{k === 0 && <Mat name="B =" rows={BUS} labels={CN} />}<Mat name={V[k][1]} rows={V[k][0]} labels={CN} hi={(i, j) => ((k === 1 && !i && j === 1) || (k === 2 && !i && j === 3) || (k === 3 && !i && j === 2) ? 't' : '')} /></div>
      </>)}
    </Story>
  );
}

/* 2.4.3 */
export const MK = [[0.7, 0.4, 0.2], [0.2, 0.4, 0.3], [0.1, 0.2, 0.5]];
const VT = [[0, 0], [6, 0], [3, 5.196]];
const bary = (p) => VT.reduce((s, v, i) => add(s, scale(p[i], v)), [0, 0]);
export function SimplexStory() {
  const pw = (k) => { const f = Math.floor(k); return lerp(matpow(MK, f), matpow(MK, f + 1), k - f); };
  const u = [24 / 47, 13 / 47, 10 / 47], E = identity(3);
  const lab = (s, c) => ['A', 'B', 'C'].map((n, i) => <Lbl key={n} s={s} x={VT[i][0]} y={VT[i][1]} dx={[-16, 16, 0][i]} dy={[6, 6, -12][i]} cls={c}>{n}</Lbl>);
  return (
    <Story title="Todas las distribuciones caben en un triángulo" tween={['n', 'p1', 'p2']}
      controls={[{ key: 'n', label: 'meses $k$', min: 0, max: 6, step: 1 }]}
      steps={[
        { title: 'Un punto, un reparto', state: { k: 0, n: 0, p1: 0.5, p2: 0.3 }, body: r`
Tres operadores, A, B y C, se reparten el mercado con proporciones que suman 1. Ese reparto es un punto del triángulo: es una mezcla de los vértices, como en 2.2.4.

En el vértice A, todos los clientes son de A. El punto dibujado es $\mathbf x_0=(0.5,0.3,0.2)$.` },
        { title: 'Un mes después', state: { k: 1, n: 1 }, body: r`
Cada mes algunos clientes cambian. La columna $j$ de $T$ dice a dónde van los del operador $j$. El nuevo reparto es

$$\mathbf x_1=T\mathbf x_0=(0.51,\,0.28,\,0.21)$$

Pero $T$ no mueve solo ese punto: mueve **todo el triángulo**. Su imagen es el triángulo pequeño, cuyos vértices son las columnas de $T$.` },
        { title: 'Otro mes', state: { k: 1, n: 2 }, body: r`
El triángulo se encoge otra vez. Su área se multiplica en cada paso por $\det T=0.07$.

Dos repartos iniciales muy diferentes quedan casi juntos. **La cadena olvida de dónde partió.**` },
        { title: 'El punto que no se mueve', state: { k: 2, n: 5 }, body: r`
Los triángulos encajados se cierran sobre un único punto $\mathbf u$, el **estado estacionario**:

$$T\mathbf u=\mathbf u,\qquad\mathbf u=\left(\tfrac{24}{47},\tfrac{13}{47},\tfrac{10}{47}\right)$$

A la larga, A tendrá un 51.1 % del mercado, B un 27.7 % y C un 21.3 %, sea cual sea el comienzo. Los clientes siguen cambiando, pero las entradas compensan las salidas.` },
      ]}>
      {({ k, n, p1, p2 }) => {
        const Q = pw(n), x0 = [p1, p2, 1 - p1 - p2], x = matvec(Q, x0), z = bary(x);
        return (<>
          <Plane x={[-1.5, 7.5]} y={[-0.7, 5.9]} label="Triángulo de distribuciones" bare>
            {(s) => (<>
              <path className="area" d={`${s.path(E.map(bary))}Z`} />{lab(s)}
              {Array.from({ length: Math.floor(n + 1e-9) }, (_, m) => <path key={m} className="curve thin faint" d={`${s.path(transpose(matpow(MK, m)).map(bary))}Z`} />)}
              <Shape s={s} cls="b" pts={transpose(Q).map(bary)} />
              {k === 2 && <><circle className="link on" cx={s.sx(bary(u)[0])} cy={s.sy(bary(u)[1])} r="14" /><Lbl s={s} x={bary(u)[0]} y={bary(u)[1]} dx={26} dy={5} anchor="start">u</Lbl></>}
              <Dot s={s} x={z[0]} y={z[1]} r={6} cls="c" />
            </>)}
          </Plane>
          <Readout items={[['Mes', fx(n, 0)], ['A', fx(x[0])], ['B', fx(x[1])], ['C', fx(x[2])]]} />
          <div className="mats opt"><Mat name="T =" rows={MK} labels={['A', 'B', 'C']} /></div>
        </>);
      }}
    </Story>
  );
}

export const MachineLab = () => (
  <Lab title="Una máquina que falla y se repara" init={{ a: 0.1, b: 0.6 }} hint="Prueba $a=b=1$: la máquina alterna y nunca se estabiliza. La matriz no es regular."
    controls={[{ key: 'a', label: 'falla $a$', min: 0.05, max: 1, step: 0.05 }, { key: 'b', label: 'se repara $b$', min: 0.05, max: 1, step: 0.05 }]}>
    {({ a, b }) => {
      const M = [[1 - a, b], [a, 1 - b]], run = (x) => { const o = [[0, x[0]]]; let y = x; for (let k = 1; k <= 15; k++) { y = matvec(M, y); o.push([k, y[0]]); } return o; };
      const g = run([1, 0]), h = run([0, 1]), u = b / (a + b), osc = a + b > 1.999;
      return (<>
        <Plot x={[0, 15]} y={[0, 1.05]} h={300} xl="día" yl="P(funciona)" label="Probabilidad de que la máquina funcione">
          {(s) => (<>{!osc && <Poly s={s} cls="guide c" pts={[[0, u], [15, u]]} />}<Poly s={s} pts={g} /><Poly s={s} cls="curve alt" pts={h} />{g.map(([k, v]) => <Dot key={k} s={s} x={k} y={v} r={4} cls="a" />)}{h.map(([k, v]) => <Dot key={k} s={s} x={k} y={v} r={4} />)}</>)}
        </Plot>
        <div className="mats"><Mat name="T =" rows={show(M)} /></div>
        <Readout items={[['Largo plazo $\\frac{b}{a+b}$', osc ? 'no converge' : fx(u)], ['La diferencia inicial se multiplica cada día por $1-a-b$', fx(1 - a - b, 2)]]} />
      </>);
    }}
  </Lab>
);

/* 2.4.4 */
export function PivotStory() {
  const c = [3.5, 1.5], sq = FLAG.map((p) => add(p, [3.5, 1.5]));
  return (
    <Story title="Girar una pieza sobre su esquina" tween={['s', 'g', 'w']}
      controls={[{ key: 'g', label: 'ángulo (°)', min: 0, max: 180 }]}
      steps={[
        { title: 'El intento directo', state: { s: 0, g: 70, w: 0 }, body: r`
Queremos girar la letra 70° sobre su esquina inferior, el punto $\mathbf c=(3.5,1.5)$. Si aplicamos directamente la matriz de rotación, la pieza sale volando.

Las matrices siempre dejan quieto el **origen**, y giran todo lo demás a su alrededor.` },
        { title: 'Lleva la esquina al origen', state: { s: 1, g: 0, w: 0 }, body: r`
Primero traslada: resta $\mathbf c$ a todos los puntos. La esquina queda en el único sitio donde la rotación no la moverá.` },
        { title: 'Gira', state: { s: 1, g: 70, w: 0 }, body: r`
Ahora sí: la rotación hace justo lo que esperamos.

$$R=\begin{pmatrix}\cos\theta&-\operatorname{sen}\theta\\\operatorname{sen}\theta&\cos\theta\end{pmatrix}$$` },
        { title: 'Devuélvela a su sitio', state: { s: 1, g: 70, w: 1 }, body: r`
Suma $\mathbf c$ para deshacer el traslado:

$$\mathbf x\mapsto R(\mathbf x-\mathbf c)+\mathbf c$$

Mover, operar y regresar. El mismo esquema sirve para ampliar una foto respecto a su centro o para girar la articulación de un robot.` },
      ]}>
      {({ s: m, g, w }) => {
        const f = (p) => add(matvec(rot(g), sub(p, scale(m, c))), scale(w, c));
        return (
          <Plane x={[-3, 6.5]} y={[-1, 5.2]} label="Rotación de una figura alrededor de un punto">
            {(s) => (<><path className="curve thin faint" d={`${s.path(sq)}Z`} /><Shape s={s} pts={sq.map(f)} /><Dot s={s} x={f(c)[0]} y={f(c)[1]} r={7} /><Dot s={s} x={0} y={0} r={5} cls="c" /><Lbl s={s} x={0} y={0} dx={-10} dy={20} cls="c">origen</Lbl></>)}
          </Plane>
        );
      }}
    </Story>
  );
}

const MOVES = {
  nada: ['Nada', () => ID], rotar: ['Rotar', (v) => rot(90 * v)], escalar: ['Ampliar', (v) => [[1 + v, 0], [0, 1 + v]]],
  estirar: ['Estirar en x', (v) => [[1 + v, 0], [0, 1]]], inclinar: ['Inclinar', (v) => [[1, v], [0, 1]]],
  reflejar: ['Reflejar en y', () => [[-1, 0], [0, 1]]], proyectar: ['Proyectar en x', () => [[1, 0], [0, 0]]],
};
export function TransformLab() {
  const opts = Object.entries(MOVES).map(([k, [t]]) => [k, t]);
  return (
    <Lab title="Taller de transformaciones" init={{ m1: 'rotar', m2: 'nada', v: 0.5 }} hint="Elige dos distintas e intercambia el orden. ¿Qué parejas sí conmutan?"
      controls={[{ key: 'v', label: 'intensidad', min: -1, max: 1, step: 0.05 }]}>
      {({ m1, m2, v }, set) => {
        const A = matmul(MOVES[m2][1](v), MOVES[m1][1](v)), D = det2(A);
        return (<>
          <Pick label="Primero" options={opts} value={m1} onChange={(k) => set('m1', k)} />
          <Pick label="Después" options={opts} value={m2} onChange={(k) => set('m2', k)} />
          <Plane x={[-4.5, 4.5]} y={[-2.2, 3.6]} label="Figura transformada">
            {(s) => (<><Grid s={s} A={A} n={8} /><path className="curve thin faint" d={`${s.path(FLAG)}Z`} /><Shape s={s} cls={D < 0 ? 'b' : ''} pts={FLAG.map((p) => matvec(A, p))} /><Arrow s={s} to={[A[0][0], A[1][0]]} /><Arrow s={s} to={[A[0][1], A[1][1]]} cls="b" /></>)}
          </Plane>
          <div className="mats"><Mat name="M =" rows={show(A)} hi={(i, j) => (j ? 'q' : 'r')} /></div>
          <Readout items={[['$\\det M$', fx(D, 2)], ['Efecto', Math.abs(D) < 1e-9 ? 'aplasta: sin inversa' : D < 0 ? 'voltea la figura' : 'conserva la orientación']]} />
        </>);
      }}
    </Lab>
  );
}

/* 2.4.5 */
export const LES = [[0.5, 2.5, 3], [0.5, 0, 0], [0, 0.25, 0]];
const CLS = ['Edad 0', 'Edad 1', 'Edad 2'];
export function LeslieStory() {
  const hist = (n) => { const o = [[100, 0, 0]]; for (let k = 0; k < n; k++) o.push(matvec(LES, o.at(-1))); return o; };
  const H = hist(12);
  return (
    <Story title="Una población con edades"
      controls={[{ key: 'n', label: 'año', min: 0, max: 12 }]}
      steps={[
        { title: 'Cien recién nacidas', state: { n: 0 }, body: r`
Liberamos 100 hembras recién nacidas en una reserva. El estado es un vector de tres edades: $\mathbf x_0=(100,0,0)$.

Cada año sobrevive la mitad de las de edad 0 y un cuarto de las de edad 1. En promedio, una hembra tiene 0.5, 2.5 o 3 crías hembra al año, según su edad sea 0, 1 o 2.` },
        { title: 'Los primeros años son irregulares', state: { n: 3 }, body: r`
Avanza año a año. La composición salta de 100 % de recién nacidas a mitad y mitad, y luego a 80 %, porque al principio todas tenían la misma edad.

Cada salto es el mismo producto, $\mathbf x_{k+1}=L\mathbf x_k$.` },
        { title: 'La forma se estabiliza', state: { n: 12 }, body: r`
Las proporciones oscilan cada vez menos y se acercan a **72 %, 24 % y 4 %**, es decir, a la dirección $(18,6,1)$.

El vector sigue creciendo, pero ya casi no cambia de dirección.` },
        { title: 'Una dirección especial', state: { n: 12 }, body: r`
Si la población ya tuviera esa composición, un año después sería la misma, multiplicada por 1.5:

$$L\begin{pmatrix}18\\6\\1\end{pmatrix}=\begin{pmatrix}27\\9\\1.5\end{pmatrix}=1.5\begin{pmatrix}18\\6\\1\end{pmatrix}$$

Una dirección que la matriz solo estira se llama **vector propio**, y el factor, **valor propio**. Aquí dice que la población crece un 50 % anual a largo plazo.` },
      ]}>
      {({ n }) => {
        const m = Math.round(n), x = H[m], tot = x[0] + x[1] + x[2];
        return (<>
          <div className="duo">
            <Plot x={[0, 3]} y={[-0.14, 1.12]} h={235} bare label="Composición por edades">
              {(s) => CLS.map((c, i) => <g key={c}><rect className={`bar ${['', 'b', 'c'][i]}`} x={s.sx(i + 0.2)} width={s.sx(0.6) - s.sx(0)} y={s.sy(x[i] / tot)} height={s.sy(0) - s.sy(x[i] / tot)} /><Lbl s={s} x={i + 0.5} y={x[i] / tot} dy={-6}>{`${fx((100 * x[i]) / tot, 0)} %`}</Lbl><Lbl s={s} x={i + 0.5} y={0} dy={18}>{c.toLowerCase()}</Lbl></g>)}
            </Plot>
            <Plot x={[0, 12]} y={[0, 1.1]} h={235} xl="año" label="Proporciones a lo largo del tiempo">
              {(s) => [0, 1, 2].map((i) => <Poly key={i} s={s} cls={`curve ${['', 'alt', 'third'][i]}`} pts={H.slice(0, m + 1).map((y, k) => [k, y[i] / (y[0] + y[1] + y[2])])} />)}
            </Plot>
          </div>
          <Readout items={[...CLS.map((c, i) => [c, fx(x[i], 0)]), ['Total', fx(tot, 0)]]} />
        </>);
      }}
    </Story>
  );
}

export const HarvestLab = () => (
  <Lab title="¿Cuánto se puede capturar?" init={{ h: 20, s: 0.5 }} hint="Con $s=0.5$, busca la captura que mantiene la población constante."
    controls={[{ key: 'h', label: 'captura (%)', min: 0, max: 60 }, { key: 's', label: 'crías que sobreviven', min: 0.1, max: 0.9, step: 0.05 }]}>
    {({ h, s: sv }) => {
      const L = [[0.5, 2.5, 3], [sv, 0, 0], [0, 0.25, 0]].map((f) => f.map((v) => v * (1 - h / 100)));
      let y = [18, 6, 1]; const pts = [[0, 25]]; let g = 1;
      for (let k = 1; k <= 200; k++) { const z = matvec(L, y), t = z[0] + z[1] + z[2]; g = t / (y[0] + y[1] + y[2]); if (k <= 15) { pts.push([k, t]); y = z; } else y = scale(1 / t, z); }
      const top = Math.max(50, ...pts.map((p) => p[1])) * 1.05;
      return (<>
        <Plot x={[0, 15]} y={[0, Math.min(top, 400)]} h={280} xl="año" yl="población" label="Población con captura">
          {(s) => <Poly s={s} pts={pts.slice(0, Math.max(2, pts.findIndex((p) => p[1] > 400) + 1 || 16))} />}
        </Plot>
        <Readout items={[['Factor de crecimiento $\\lambda$', fx(g)], ['Destino', g > 1.007 ? 'crece' : g < 0.993 ? 'se extingue' : 'se mantiene']]} />
      </>);
    }}
  </Lab>
);

/* 2.4.6 */
const DX = [1, 2, 3, 4], DY = [2, 5, 4, 7];
export function FitStory() {
  return (
    <Story title="La recta que menos se equivoca" tween={['b', 'm']}
      controls={[{ key: 'b', label: '$b$', min: -1, max: 4, step: 0.1 }, { key: 'm', label: '$m$', min: 0, max: 2.5, step: 0.1 }]}
      steps={[
        { title: 'Cuatro mediciones', state: { k: 0, b: 3, m: 0.4 }, body: r`
Cuatro mediciones, $(1,2)$, $(2,5)$, $(3,4)$ y $(4,7)$. Parecen seguir una recta $y=b+mx$, pero ninguna pasa por todas: son cuatro ecuaciones y dos incógnitas.

Los segmentos son los **errores** de la recta de prueba.` },
        { title: 'Errores al cuadrado', state: { k: 1, b: 3, m: 0.4 }, body: r`
Sumar los errores tal cual no sirve, porque los positivos cancelan a los negativos. Usamos sus **cuadrados**, y podemos dibujarlos como tales.

Mueve $b$ y $m$ para reducir el área total antes de seguir.` },
        { title: 'La mejor recta', state: { k: 1, b: 1, m: 1.4 }, body: r`
El mínimo se alcanza en $y=1+1.4x$, con área total $3.2$. Cualquier otro cambio la aumenta.

¿Cómo se encuentra sin probar? Mirando el problema desde otro espacio.` },
        { title: 'La misma pregunta, como proyección', state: { k: 2, b: 1.6, m: 1.5 }, body: r`
Pon todas las mediciones en un solo vector, $\mathbf y=(2,5,4,7)$. Las predicciones $b(1,1,1,1)+m(1,2,3,4)$ recorren un **plano** dentro de $\mathbb R^4$, y $\mathbf y$ está fuera de él.

La suma de cuadrados es la distancia de $\mathbf y$ a ese plano, al cuadrado. Mueve $b$ y $m$: el punto camina por el plano.` },
        { title: 'La sombra otra vez', state: { k: 2, b: 1, m: 1.4 }, body: r`
La distancia es mínima cuando el error es **perpendicular al plano**. Es la proyección de 2.2.2, con dos direcciones en vez de una.

Ser perpendicular a las dos columnas de $A$ se escribe $A^T(\mathbf y-A\mathbf w)=\mathbf 0$. De ahí salen todas las fórmulas del ajuste.` },
      ]}>
      {({ k, b, m }) => {
        const e = DX.map((x, i) => DY[i] - b - m * x), S = e.reduce((s, v) => s + v * v, 0);
        const O = (U, V, h = 0) => [0.36 * U + 0.55 * V, 0.34 * V + h];
        const q = O((b - 1) * 2 + (m - 1.4) * 5, (m - 1.4) * Math.sqrt(5)), top = [0, Math.sqrt(3.2)];
        return (<>
          {k < 2 ? (
            <Plane x={[-1.5, 8.5]} y={[0, 7.6]} xl="x" yl="y" label="Recta de ajuste y errores">
              {(s) => (<>
                {k === 1 && DX.map((x, i) => { const p = b + m * x, w = e[i]; return <Shape key={x} s={s} cls="b" pts={[[x, p], [x, p + w], [x + Math.abs(w), p + w], [x + Math.abs(w), p]]} />; })}
                <Poly s={s} pts={[[-1.5, b - 1.5 * m], [8.5, b + 8.5 * m]].map(([x, y]) => [x, y])} />
                {DX.map((x, i) => <g key={x}><Poly s={s} cls="guide solid" pts={[[x, DY[i]], [x, b + m * x]]} /><Dot s={s} x={x} y={DY[i]} r={7} cls="c" /></g>)}
              </>)}
            </Plane>
          ) : (
            <Plane x={[-4, 4]} y={[-1.7, 2.6]} label="Proyección sobre el plano de las predicciones" bare>
              {(s) => (<>
                <Shape s={s} pts={[O(-7, -2.4), O(5, -2.4), O(8, 2.4), O(-4, 2.4)]} />
                <Lbl s={s} x={-3} y={-1.1} dy={24} anchor="start" cls="a">plano de las predicciones</Lbl>
                <Poly s={s} cls="guide k" pts={[[0, 0], top]} /><Poly s={s} cls="guide solid" pts={[q, top]} />
                <Dot s={s} x={0} y={0} r={4} cls="a" /><Dot s={s} x={q[0]} y={q[1]} r={7} cls="a" /><Dot s={s} x={top[0]} y={top[1]} r={8} cls="c" /><Lbl s={s} x={0} y={top[1]} dy={-14} cls="c">y (mediciones)</Lbl>
              </>)}
            </Plane>
          )}
          <Readout items={[['Suma de cuadrados', fx(S, 2)], ...(k === 2 ? [['Distancia', fx(Math.sqrt(S), 2)]] : [['Suma de errores', fx(e.reduce((x, y) => x + y, 0), 2)]])]} />
        </>);
      }}
    </Story>
  );
}
