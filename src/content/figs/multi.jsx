import Story, { Lab } from '../../components/Story.jsx';
import Plot from '../../components/Plot.jsx';
import Space, { Contours, Heat, graph } from '../../components/Space.jsx';
import { Plane, Arrow, Shape } from '../../components/plane.jsx';
import { Dot, Lbl, Poly, Readout, fx } from '../../components/plotkit.jsx';
import { contour, descend } from '../../lib/multi.js';

const r = String.raw, D = Math.PI / 180;
const line = (f, a, b, n = 30) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n));

/* ---------- 3.3 ---------- */
const hill = (x, y) => 2.3 * Math.exp(-((x - 0.9) ** 2) / 1.3 - ((y + 0.2) ** 2) / 1.2) + 1.6 * Math.exp(-((x + 1.5) ** 2) / 0.8 - ((y - 0.4) ** 2) / 0.8);
const HX = [-3, 3], HY = [-2.2, 2.2], LV = [0.15, 0.4, 0.7, 1, 1.3, 1.6, 1.9, 2.2], FLOOR = -1.5;
export function LevelStory() {
  return (
    <Story title="De una montaña a un mapa" tween={['c', 'el', 'az']}
      controls={({ k }) => (k === 1 ? [{ key: 'c', label: 'altura $c$', min: 0.1, max: 2.25, step: 0.05 }] : [])}
      steps={[
        { title: 'La gráfica es un paisaje', state: { k: 0, c: 1, az: 25, el: 26 }, body: r`
Una función $z=f(x,y)$ asigna una altura a cada punto del plano. Todas las alturas juntas forman una **superficie**, como un paisaje sobre un mapa.

El plano de abajo es el dominio; la altura es el valor.` },
        { title: 'Inunda hasta la altura $c$', state: { k: 1, c: 1 }, body: r`
Corta con el plano horizontal $z=c$. La orilla del agua une todos los puntos que tienen la misma altura:

$$f(x,y)=c$$

Al bajar esa orilla al plano se obtiene una **curva de nivel**. Mueve $c$: arriba hay una sola curva, luego una por cada cima, y más abajo una que rodea a las dos.` },
        { title: 'Visto desde arriba', state: { k: 2, el: 88, az: 0 }, body: r`
Dibuja varias curvas a alturas regulares y mira desde arriba. Es un **mapa topográfico**: una superficie completa en una hoja plana.` },
        { title: 'Aprender a leerlo', state: { k: 3, el: 88 }, body: r`
- Curvas **juntas**: mucho desnivel en poco espacio, pendiente fuerte.
- Curvas **separadas**: terreno suave.
- Curvas cerradas que se encogen: una cima o un hoyo.

Un mapa del tiempo usa las mismas curvas: *isobaras* para la presión e *isotermas* para la temperatura.` },
      ]}>
      {({ k, c, az, el }) => {
        const lev = k === 0 ? [] : k === 1 ? [c] : LV;
        const lines = lev.flatMap((v) => contour(hill, HX, HY, v, 46).flatMap((p) => [{ pts: p.map(([x, y]) => [x, y, v]), w: k > 1 ? 2.4 : 4 }, ...(k === 1 ? [{ pts: p.map(([x, y]) => [x, y, FLOOR]), w: 3.5, tone: 'c' }] : [])]));
        const water = k === 1 ? [{ u: HX, v: HY, n: [10, 8], tone: 'c', op: 0.25, f: (x, y) => [x, y, c] }, { u: HX, v: HY, n: [6, 4], tone: 'k', op: 0.18, f: (x, y) => [x, y, FLOOR] }] : [];
        return (<>
          <Space surfaces={[graph(hill, HX, HY, [32, 26]), ...water]} lines={lines} axes={0} cz={k === 1 ? 0.2 : 0.7} R={3} H={380} az={az} el={el} label="Superficie con curvas de nivel" />
          {k === 1 && <Readout items={[['Altura del corte', fx(c, 2)]]} />}
        </>);
      }}
    </Story>
  );
}

const F = (x, y) => 3 - (x * x) / 2 - (y * y) / 4;
export function PartialStory() {
  return (
    <Story title="Una pendiente en cada dirección" tween={['a', 'b', 'az']}
      controls={[{ key: 'a', label: '$a$', min: -1.6, max: 1.6, step: 0.1 }, { key: 'b', label: '$b$', min: -1.6, max: 1.6, step: 0.1 }]}
      steps={[
        { title: '¿Qué pendiente tiene una ladera?', state: { k: 0, a: 1, b: 1, az: 225 }, body: r`
La superficie es $f(x,y)=3-\frac{x^2}{2}-\frac{y^2}{4}$ y estás en el punto $(1,1)$. La pregunta *¿qué pendiente hay aquí?* está incompleta. Depende de hacia dónde camines.` },
        { title: 'Camina solo hacia el este', state: { k: 1, az: 200 }, body: r`
Congela $y=1$ y mueve solo $x$. Tu camino es el corte de la superficie con un plano vertical, una curva de una sola variable. Su pendiente es una derivada normal y corriente:

$$\frac{\partial f}{\partial x}=-x\quad\Rightarrow\quad f_x(1,1)=-1$$

Para calcularla, trata $y$ como si fuera un número.` },
        { title: 'Camina solo hacia el norte', state: { k: 2, az: 250 }, body: r`
Congela ahora $x=1$ y mueve $y$:

$$\frac{\partial f}{\partial y}=-\frac y2\quad\Rightarrow\quad f_y(1,1)=-0.5$$

Son dos números distintos en el mismo punto. En ambas direcciones bajas, pero hacia el este bajas el doble de rápido.` },
        { title: 'Dos tangentes hacen un plano', state: { k: 3, az: 225 }, body: r`
Las dos rectas tangentes se cruzan en el punto y determinan un plano, el **plano tangente**:

$$z=f(a,b)+f_x\,(x-a)+f_y\,(y-b)$$

Cerca del punto, la superficie y el plano casi no se distinguen. Es lo que ocurre con la Tierra: es redonda, pero tu calle parece plana.` },
      ]}>
      {({ k, a, b, az }) => {
        const z = F(a, b), px = -a, py = -b / 2, L = [];
        if (k === 1 || k === 3) { L.push({ pts: line((x) => [x, b, F(x, b)], -2, 2), tone: 'b', w: 4 }); L.push({ pts: line((h) => [a + h, b, z + px * h], -0.9, 0.9, 12), tone: 'k', w: 3 }); }
        if (k === 2 || k === 3) { L.push({ pts: line((y) => [a, y, F(a, y)], -2, 2), tone: 'c', w: 4 }); L.push({ pts: line((h) => [a, b + h, z + py * h], -0.9, 0.9, 12), tone: 'k', w: 3 }); }
        const S = [graph(F, [-2, 2], [-2, 2], [22, 22])];
        if (k === 3) S.push({ tone: 'b', op: 0.45, n: [8, 8], u: [-0.9, 0.9], v: [-0.9, 0.9], f: (h, q) => [a + h, b + q, z + px * h + py * q + 0.02] });
        return (<>
          <Space surfaces={S} lines={L} dots={[{ p: [a, b, z], r: 7 }]} cz={1.3} R={2.6} axes={2.4} az={az} el={32} label="Superficie con trazas y tangentes" />
          <Readout items={[['$f(a,b)$', fx(z, 2)], ['$f_x$', fx(px, 2)], ['$f_y$', fx(py, 2)]]} />
        </>);
      }}
    </Story>
  );
}

export function GradStory() {
  const X = [-2.6, 2.6], Y = [-1.7, 2.3], P = [1, 1], G = [-1, -0.5], gm = Math.hypot(...G);
  return (
    <Story title="La flecha que apunta cuesta arriba" tween={['g']}
      controls={({ k }) => (k < 3 ? [{ key: 'g', label: 'rumbo (°)', min: 0, max: 360 }] : [])}
      steps={[
        { title: 'Cualquier dirección', state: { k: 0, g: 60 }, body: r`
La misma superficie, vista desde arriba. Desde $(1,1)$ caminas en la dirección $\mathbf u=(\cos\theta,\operatorname{sen}\theta)$. ¿Qué pendiente encuentras?

Un paso pequeño avanza $\cos\theta$ hacia el este y $\operatorname{sen}\theta$ hacia el norte. Se suman los dos efectos:

$$D_{\mathbf u}f=f_x\cos\theta+f_y\operatorname{sen}\theta$$` },
        { title: 'Es un producto punto', state: { k: 1, g: 206.57 }, body: r`
Reúne las dos parciales en un vector, el **gradiente** $\nabla f=(f_x,f_y)$. Entonces

$$D_{\mathbf u}f=\nabla f\cdot\mathbf u=\|\nabla f\|\cos\varphi$$

donde $\varphi$ es el ángulo entre ambos. Es la sombra de 2.1, y es máxima cuando $\mathbf u$ apunta igual que el gradiente. El gradiente señala la **subida más rápida**, y su longitud es esa pendiente.` },
        { title: 'Caminar sin subir ni bajar', state: { k: 1, g: 116.57 }, body: r`
Gira 90° respecto al gradiente. La sombra desaparece y la pendiente es cero: caminas por la **curva de nivel**.

Por eso el gradiente es siempre perpendicular a las curvas de nivel. La misma razón explica que la dirección de bajada más rápida sea la opuesta, $-\nabla f$.` },
        { title: 'Un campo de flechas', state: { k: 3 }, body: r`
Dibuja el gradiente en muchos puntos. Todas las flechas cruzan las curvas en ángulo recto y se dirigen a la cima. Son más largas donde las curvas están más juntas.

En la cima no hay hacia dónde subir: $\nabla f=\mathbf 0$. Esa será la clave para buscar máximos.` },
      ]}>
      {({ k, g }) => {
        const u = [Math.cos(g * D), Math.sin(g * D)], d = G[0] * u[0] + G[1] * u[1];
        return (<>
          <Plane x={X} y={Y} xl="x" yl="y" label="Curvas de nivel y gradiente">
            {(s) => (<>
              <Heat s={s} f={F} x={X} y={Y} lo={0} hi={3} n={24} /><Contours s={s} f={F} x={X} y={Y} levels={[0, 0.5, 1, 1.5, 2, 2.5, 2.85]} /><Contours s={s} f={F} x={X} y={Y} levels={k === 3 ? [] : [2.25]} cls="c" />
              {k === 3 ? [-2, -1.2, -0.4, 0.4, 1.2, 2].flatMap((x) => [-1.2, -0.5, 0.2, 0.9, 1.6].map((y) => <Arrow key={`${x}${y}`} s={s} from={[x, y]} to={[x - 0.32 * x, y - 0.16 * y]} cls="k" />)) : (<>
                {k === 1 && <Arrow s={s} from={P} to={[P[0] + G[0], P[1] + G[1]]} cls="b" name="∇f" dx={16} dy={34} />}
                <Arrow s={s} from={P} to={[P[0] + u[0] * 0.8, P[1] + u[1] * 0.8]} name="u" /><Dot s={s} x={1} y={1} r={7} cls="c" /></>)}
            </>)}
          </Plane>
          {k < 3 && <Readout items={[['Pendiente $D_{\\mathbf u}f$', fx(d)], ['Máxima posible $\\|\\nabla f\\|$', fx(gm)], ['Vas', Math.abs(d) < 0.02 ? 'a nivel' : d > 0 ? 'subiendo' : 'bajando']]} />}
        </>);
      }}
    </Story>
  );
}

/* ---------- 3.4.1 ---------- */
export function StripsStory() {
  const x = 4, y = 2.6;
  return (
    <Story title="Dos franjas y una esquina" tween={['dx', 'dy']}
      controls={[{ key: 'dx', label: '$dx$', min: 0, max: 1.2, step: 0.02 }, { key: 'dy', label: '$dy$', min: 0, max: 1, step: 0.02 }]}
      steps={[
        { title: 'Un rectángulo que crece', state: { dx: 0.8, dy: 0.6, k: 0 }, body: r`
Una placa mide $x=4$ por $y=2.6$. Al calentarse, sus lados aumentan $dx$ y $dy$. ¿Cuánto aumenta el área $A=xy$?` },
        { title: 'Tres piezas nuevas', state: { k: 1 }, body: r`
Lo que se añade son dos franjas y una esquina:

$$\Delta A=y\,dx+x\,dy+dx\,dy$$

La franja derecha mide $y$ de alto y $dx$ de ancho. La de arriba, $x$ de largo y $dy$ de alto.` },
        { title: 'La esquina se desvanece', state: { dx: 0.2, dy: 0.14, k: 1 }, body: r`
Si los cambios son pequeños, la esquina es un producto de dos números pequeños y casi no cuenta. Lo que queda es el **diferencial**:

$$dA=y\,dx+x\,dy=\frac{\partial A}{\partial x}\,dx+\frac{\partial A}{\partial y}\,dy$$

Las derivadas parciales son los tamaños de las franjas. Observa el error en los datos de abajo: baja mucho más rápido que $dx$ y $dy$.` },
      ]}>
      {({ dx, dy, k }) => {
        const real = (x + dx) * (y + dy) - x * y, lin = y * dx + x * dy;
        return (<>
          <Plane x={[-0.4, 6]} y={[-0.4, 4]} bare label="Placa que se expande">
            {(s) => (<>
              <Shape s={s} pts={[[0, 0], [x, 0], [x, y], [0, y]]} />
              <Shape s={s} cls={k ? 'b' : ''} pts={[[x, 0], [x + dx, 0], [x + dx, y], [x, y]]} /><Shape s={s} cls={k ? 'c' : ''} pts={[[0, y], [x, y], [x, y + dy], [0, y + dy]]} />
              <Shape s={s} cls={k ? 'mute' : ''} pts={[[x, y], [x + dx, y], [x + dx, y + dy], [x, y + dy]]} />
              <Lbl s={s} x={2} y={1.3}>A = xy</Lbl>{k > 0 && <><Lbl s={s} x={x + dx} y={1.3} dx={8} anchor="start" cls="b">y·dx</Lbl><Lbl s={s} x={2} y={y + dy} dy={-8} cls="c">x·dy</Lbl></>}
            </>)}
          </Plane>
          <Readout items={[['Aumento real', fx(real)], ['Diferencial', fx(lin)], ['Diferencia (esquina)', fx(real - lin)], ['Error relativo', real ? `${fx((100 * (real - lin)) / real, 1)} %` : '—']]} />
        </>);
      }}
    </Story>
  );
}

/* ---------- 3.4.2 ---------- */
const TF = (x, y) => 20 + 60 * Math.exp(-(x * x) / 4 - (y * y) / 1.8);
const TG = (x, y) => { const e = TF(x, y) - 20; return [(-x / 2) * e, (-y / 0.9) * e]; };
const pos = (t) => [2.2 * Math.cos(t) + 0.3, 1.3 * Math.sin(t) + 0.35], vel = (t) => [-2.2 * Math.sin(t), 1.3 * Math.cos(t)];
const TX = [-3, 3.4], TY = [-1.6, 2.2];
export function PathStory() {
  return (
    <Story title="Un sensor que recorre una placa" tween={['t']}
      controls={[{ key: 't', label: 'tiempo $t$', min: 0, max: 6.28, step: 0.02 }]}
      steps={[
        { title: 'Dos mapas', state: { t: 0.5 }, body: r`
Una placa tiene temperatura $T(x,y)$, más alta en el centro. Un sensor se mueve sobre ella por el camino punteado, en la posición $(x(t),y(t))$.

El sensor no ve el mapa. Solo registra un número que cambia con el tiempo, la gráfica de abajo.` },
        { title: 'Una derivada por cada causa', state: { t: 3.2 }, body: r`
La temperatura cambia porque cambia $x$ y también porque cambia $y$. Cada efecto es *cuánto varía $T$ por metro* por *cuántos metros por segundo*:

$$\frac{dT}{dt}=\frac{\partial T}{\partial x}\frac{dx}{dt}+\frac{\partial T}{\partial y}\frac{dy}{dt}=\nabla T\cdot\mathbf v$$

Es la **regla de la cadena**, y es otra vez un producto punto.` },
        { title: 'Cuando el sensor no nota nada', state: { t: 4.4 }, body: r`
Aquí la velocidad es tangente a la isoterma y perpendicular al gradiente. La temperatura deja de cambiar por un instante: es un máximo **del recorrido**.

No es el punto más caliente de la placa, solo el más caliente del camino. Esta idea resolverá los problemas con restricciones de 3.4.5.` },
      ]}>
      {({ t }) => {
        const p = pos(t), v = vel(t), g = TG(...p), d = g[0] * v[0] + g[1] * v[1], gn = Math.hypot(...g) || 1;
        return (<>
          <Plane x={TX} y={TY} label="Placa caliente y recorrido">
            {(s) => (<>
              <Heat s={s} f={TF} x={TX} y={TY} lo={20} hi={80} n={24} /><Contours s={s} f={TF} x={TX} y={TY} levels={[25, 30, 40, 50, 60, 70, 77]} />
              <Poly s={s} cls="guide k" pts={line(pos, 0, 2 * Math.PI, 60)} />
              <Arrow s={s} from={p} to={[p[0] + (g[0] / gn) * 0.9, p[1] + (g[1] / gn) * 0.9]} cls="b" name="∇T" /><Arrow s={s} from={p} to={[p[0] + v[0] * 0.45, p[1] + v[1] * 0.45]} name="v" /><Dot s={s} x={p[0]} y={p[1]} r={7} cls="c" />
            </>)}
          </Plane>
          <Plot x={[0, 6.3]} y={[20, 80]} h={190} xl="t" yl="T (°C)" label="Temperatura registrada">
            {(s) => (<><Poly s={s} cls="curve alt" pts={line((q) => [q, TF(...pos(q))], 0, 6.28, 90)} /><Dot s={s} x={t} y={TF(...p)} cls="c" /></>)}
          </Plot>
          <Readout items={[['$T$', `${fx(TF(...p), 1)} °C`], ['$dT/dt=\\nabla T\\cdot\\mathbf v$', `${fx(d, 1)} °C/s`]]} />
        </>);
      }}
    </Story>
  );
}

/* ---------- 3.4.3 ---------- */
export function FluxStory() {
  const P = (x, y) => TF(x, y), field = [];
  for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) field.push([-2.7 + i * 0.68, -1.3 + j * 0.62]);
  const stream = (p0) => { const o = [p0]; for (let k = 0; k < 160; k++) { const [x, y] = o.at(-1), g = TG(x, y), n = Math.hypot(...g); if (n < 0.3 || x < TX[0] || x > TX[1] || y < TY[0] || y > TY[1]) break; o.push([x - (0.03 * g[0]) / n, y - (0.03 * g[1]) / n]); } return o; };
  return (
    <Story title="El calor baja por la ladera de la temperatura" tween={['x', 'y']}
      controls={({ k }) => (k === 1 ? [{ key: 'x', label: '$x$', min: -2.6, max: 2.8, step: 0.1 }, { key: 'y', label: '$y$', min: -1.3, max: 1.9, step: 0.1 }] : [])}
      steps={[
        { title: 'Isotermas', state: { k: 0, x: 1.4, y: 0.6 }, body: r`
Una placa con un foco caliente en el centro. Las curvas unen puntos con la misma temperatura.

El calor pasa de lo caliente a lo frío, pero en un plano hay muchas direcciones hacia lo frío. ¿Cuál toma?` },
        { title: 'La bajada más rápida', state: { k: 1, x: 1.4, y: 0.6 }, body: r`
Toma la dirección opuesta al gradiente. Es la **ley de Fourier**:

$$\mathbf q=-\kappa\,\nabla T$$

El signo menos indica que el calor baja, y $\kappa$ mide qué tan buen conductor es el material. Mueve el punto: la flecha siempre cruza la isoterma en ángulo recto.` },
        { title: 'Donde las curvas se aprietan', state: { k: 2 }, body: r`
La temperatura cambia más deprisa donde las isotermas están juntas, y ahí fluye más calor. En el centro el gradiente es cero, y no hay una dirección preferida.` },
        { title: 'Los caminos del calor', state: { k: 3 }, body: r`
Siguiendo las flechas aparecen las **líneas de flujo**. Son perpendiculares a todas las isotermas que cruzan.

Son también los caminos que seguiría el agua en una montaña con esta forma. La lluvia, el calor y un soluto que se difunde obedecen a la misma geometría.` },
      ]}>
      {({ k, x, y }) => {
        const g = TG(x, y);
        return (<>
          <Plane x={TX} y={TY} label="Isotermas y flujo de calor">
            {(s) => (<>
              <Heat s={s} f={P} x={TX} y={TY} lo={20} hi={80} n={26} /><Contours s={s} f={P} x={TX} y={TY} levels={[22, 25, 30, 40, 50, 60, 70, 77]} />
              {k === 1 && <><Arrow s={s} from={[x, y]} to={[x - g[0] * 0.05, y - g[1] * 0.05]} name="q" /><Dot s={s} x={x} y={y} r={7} cls="c" /></>}
              {k === 2 && field.map((p) => { const q = TG(...p); return <Arrow key={p.join()} s={s} from={p} to={[p[0] - q[0] * 0.02, p[1] - q[1] * 0.02]} cls="k" />; })}
              {k === 3 && Array.from({ length: 14 }, (_, i) => <Poly key={i} s={s} cls="curve third" pts={stream([0.25 * Math.cos((i * Math.PI) / 7 + 0.2), 0.17 * Math.sin((i * Math.PI) / 7 + 0.2)])} />)}
            </>)}
          </Plane>
          {k === 1 && <Readout items={[['Temperatura', `${fx(P(x, y), 1)} °C`], ['$\\nabla T$', `(${fx(g[0], 1)}, ${fx(g[1], 1)}) °C/cm`], ['$\\|\\nabla T\\|$', `${fx(Math.hypot(...g), 1)} °C/cm`]]} />}
        </>);
      }}
    </Story>
  );
}

/* ---------- 3.4.4 ---------- */
export function CriticalStory() {
  return (
    <Story title="Tres maneras de ser horizontal" tween={['a', 'b', 'c']}
      controls={[{ key: 'a', label: '$a$', min: -0.8, max: 0.8, step: 0.05 }, { key: 'b', label: '$b$', min: -0.8, max: 0.8, step: 0.05 }, { key: 'c', label: '$c$', min: -0.8, max: 0.8, step: 0.05 }]}
      steps={[
        { title: 'Un valle', state: { a: 0.6, b: 0.4, c: 0 }, body: r`
La superficie es $z=ax^2+2c\,xy+by^2$. En el origen el gradiente es cero, así que el plano tangente es horizontal. Es un **punto crítico**.

Con $a,b>0$ la superficie se curva hacia arriba en todas las direcciones: un **mínimo**.` },
        { title: 'Una cima', state: { a: -0.6, b: -0.4, c: 0 }, body: r`
Con $a,b<0$ se curva hacia abajo en todas las direcciones: un **máximo**.` },
        { title: 'Una silla', state: { a: 0.6, b: -0.6, c: 0 }, body: r`
Con signos opuestos, sube en $x$ y baja en $y$. El plano tangente también es horizontal, pero no es ni máximo ni mínimo: es un **punto de silla**.

En una variable esto no podía ocurrir de una manera tan estable.` },
        { title: 'El término cruzado engaña', state: { a: 0.3, b: 0.3, c: 0.55 }, body: r`
Ahora $a$ y $b$ son positivos: sobre los dos ejes la superficie sube. Parece un mínimo. Pero gira la figura y mira en diagonal: ¡baja!

El término $2cxy$ inclina las curvaturas. No basta mirar los ejes; hay que comparar $ab$ con $c^2$:

$$ab-c^2>0:\ \text{máximo o mínimo}\qquad ab-c^2<0:\ \text{silla}$$` },
      ]}>
      {({ a, b, c }) => {
        const f = (x, y) => a * x * x + 2 * c * x * y + b * y * y, dt = a * b - c * c, m = 1.5;
        return (<>
          <Space surfaces={[graph(f, [-m, m], [-m, m], [22, 22])]} lines={[{ pts: line((x) => [x, 0, f(x, 0)], -m, m), w: 3.5 }, { pts: line((y) => [0, y, f(0, y)], -m, m), tone: 'c', w: 3.5 }, ...(Math.abs(c) > 0.05 ? [1, -1].map((g) => ({ pts: line((t) => [t, g * t, f(t, g * t)], -m, m), tone: 'k', w: 2.5, dash: true })) : [])]}
            dots={[{ p: [0, 0, 0], tone: 'k', r: 7 }]} axes={0} R={2.9} zs={0.65} az={32} el={30} label="Punto crítico" />
          <Readout items={[['$ab-c^2$', fx(dt, 2)], ['Tipo', Math.abs(dt) < 0.004 ? 'no concluye' : dt < 0 ? 'punto de silla' : a > 0 ? 'mínimo' : 'máximo']]} />
        </>);
      }}
    </Story>
  );
}

/* ---------- 3.4.5 ---------- */
export function LagrangeStory() {
  const f = (x, y) => x * y, X = [-0.5, 9], Y = [-0.4, 5.2];
  return (
    <Story title="Buscar la cima sin salirse del camino" tween={['x']}
      controls={[{ key: 'x', label: '$x$', min: 0.2, max: 7.8, step: 0.1 }]}
      steps={[
        { title: 'Un presupuesto', state: { k: 0, x: 1.5 }, body: r`
La producción es $f(x,y)=xy$, con $x$ horas de trabajo e $y$ de máquina. Una hora de trabajo cuesta 1 y una de máquina, 2. Hay 8 para gastar:

$$x+2y=8$$

Las curvas verdes unen combinaciones que producen lo mismo. Solo puedes moverte por la recta.` },
        { title: 'Cruzar significa que aún se puede mejorar', state: { k: 1, x: 2 }, body: r`
En $x=2$ la recta **cruza** una curva de nivel. A un lado se produce menos y al otro, más. Sigue avanzando por la recta: todavía hay niveles más altos.` },
        { title: 'En el óptimo, se tocan', state: { k: 1, x: 4 }, body: r`
En $x=4$, $y=2$ la recta ya no cruza la curva: es **tangente** a ella. Hacia cualquiera de los dos lados se baja. Es el máximo, con producción 8.` },
        { title: 'Gradientes alineados', state: { k: 2, x: 4 }, body: r`
Si las curvas son tangentes, sus perpendiculares coinciden. El gradiente de $f$ y el de la restricción $g=x+2y$ apuntan en la misma dirección:

$$\nabla f=\lambda\,\nabla g$$

Aquí $(y,x)=(2,4)=2\,(1,2)$, con $\lambda=2$. Mueve $x$: en cualquier otro punto las dos flechas se separan.` },
      ]}>
      {({ k, x }) => {
        const y = (8 - x) / 2, v = f(x, y);
        return (<>
          <Plane x={X} y={Y} xl="x" yl="y" label="Curvas de nivel y restricción">
            {(s) => (<>
              <Contours s={s} f={f} x={[0.01, 9]} y={[0.01, 5.2]} levels={[2, 4, 6, 8, 11, 15, 20]} />{k > 0 && <Contours s={s} f={f} x={[0.01, 9]} y={[0.01, 5.2]} levels={[v]} cls="c" />}
              <Poly s={s} cls="curve alt" pts={[[0, 4], [8, 0]]} />
              {k === 2 && <><Arrow s={s} from={[x, y]} to={[x + y * 0.42, y + x * 0.42]} name="∇f" dx={-18} dy={-14} /><Arrow s={s} from={[x, y]} to={[x + 0.5, y + 1]} cls="b" name="∇g" dx={34} dy={24} /></>}
              <Dot s={s} x={x} y={y} r={8} cls="c" />
            </>)}
          </Plane>
          <Readout items={[['Punto', `(${fx(x, 1)}, ${fx(y, 1)})`], ['Producción $xy$', fx(v, 2)], ...(k === 2 ? [['Cocientes $f_x/g_x$ y $f_y/g_y$', `${fx(y, 2)} y ${fx(x / 2, 2)}`]] : [])]} />
        </>);
      }}
    </Story>
  );
}

/* ---------- 3.4.6 ---------- */
export function DescentStory() {
  const f = (x, y) => 4 * x * x + y * y, g = (x, y) => [8 * x, 2 * y], X = [-3.6, 3.6], Y = [-2.4, 3];
  return (
    <Story title="Bajar una montaña con niebla" tween={['lr']}
      controls={[{ key: 'lr', label: 'paso $\\eta$', min: 0.01, max: 0.27, step: 0.01 }, { key: 'n', label: 'pasos', min: 0, max: 30 }]}
      steps={[
        { title: 'Solo ves el suelo que pisas', state: { lr: 0.05, n: 1 }, body: r`
Quieres llegar al fondo de $h(x,y)=4x^2+y^2$, pero hay niebla. Solo puedes medir la inclinación bajo tus pies.

La estrategia: mira hacia dónde baja más, da un paso y repite.

$$\mathbf x_{k+1}=\mathbf x_k-\eta\,\nabla h(\mathbf x_k)$$` },
        { title: 'Muchos pasos pequeños', state: { lr: 0.05, n: 25 }, body: r`
Con $\eta=0.05$ el recorrido es suave. Primero baja por la ladera empinada y después avanza despacio por el fondo del valle, donde el gradiente es pequeño.` },
        { title: 'Pasos más largos: zigzag', state: { lr: 0.22, n: 25 }, body: r`
Con $\eta=0.22$ cada paso se pasa de largo y cae en la ladera de enfrente. Aún llega, pero rebotando. En $x$, cada paso multiplica por $1-8\eta=-0.76$.` },
        { title: 'Demasiado largos: se escapa', state: { lr: 0.26, n: 12 }, body: r`
Con $\eta=0.26$ el factor es $-1.08$: cada rebote sube más que el anterior y el método **diverge**.

El límite, $\eta<0.25$, lo impone la dirección más curva. Es la misma inestabilidad del método de Euler en 1.5.1, y no es casualidad: el descenso por gradiente *es* el método de Euler aplicado a $\mathbf x'=-\nabla h$.` },
      ]}>
      {({ lr, n }) => {
        const pts = descend(g, [1.7, 2.5], lr, Math.round(n)), e = pts.at(-1), v = f(...e);
        return (<>
          <Plane x={X} y={Y} label="Recorrido del descenso por gradiente">
            {(s) => (<>
              <Heat s={s} f={(x, y) => Math.sqrt(f(x, y))} x={X} y={Y} lo={0} hi={8} n={24} /><Contours s={s} f={f} x={X} y={Y} levels={[0.3, 1, 2.5, 5, 9, 14, 20, 28]} />
              <Poly s={s} cls="curve alt thin" pts={pts} />{pts.map((p, i) => <Dot key={i} s={s} x={p[0]} y={p[1]} r={i ? 4 : 7} cls={i ? '' : 'a'} />)}<Dot s={s} x={0} y={0} r={5} cls="c" />
            </>)}
          </Plane>
          <Readout items={[['Posición', `(${fx(e[0], 2)}, ${fx(e[1], 2)})`], ['Altura', fx(v)], ['Factor en $x$', fx(1 - 8 * lr, 2)], ['Factor en $y$', fx(1 - 2 * lr, 2)]]} />
        </>);
      }}
    </Story>
  );
}

export const TargetLab = () => {
  const z = (x, y) => (x * y) / (x * x + y * y);
  return (
    <Lab title="Una superficie con parciales, pero sin plano tangente" init={{ g: 45 }} hint="En 0° y en 90° el valor es 0. En 45° es 0.5, sin importar lo cerca que estés del origen."
      controls={[{ key: 'g', label: 'dirección (°)', min: 0, max: 180 }]}>
      {({ g }) => {
        const c = Math.cos(g * D), s = Math.sin(g * D);
        return (<>
          <Space surfaces={[{ u: [0.04, 1.6], v: [0, 2 * Math.PI], n: [10, 56], f: (q, t) => [q * Math.cos(t), q * Math.sin(t), Math.sin(2 * t) / 2] }]} lines={[{ pts: line((q) => [q * c, q * s, c * s], 0.02, 1.6), w: 5 }]} axes={0} R={1.75} az={20} el={38} label="Función sin límite en el origen" />
          <Readout items={[['Valor a lo largo de esa dirección', fx(z(c, s), 2)]]} />
        </>);
      }}
    </Lab>
  );
};
