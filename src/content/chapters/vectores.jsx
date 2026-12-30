import { Prose } from '../../components/Tex.jsx';
import { Box, Check, Derive, Example, Table } from '../../components/Blocks.jsx';
import { AddStory, DotStory, SpanStory, CableStory, ProjStory, RampLab, CosineStory, TasteLab, MixStory, ColorLab } from '../figs/vec.jsx';

const r = String.raw;

export const AperturaVec = ({ index }) => (<>
  <Box kind="ask">{r`¿Cómo se calcula con algo que no cabe en un solo número: una fuerza, un color, los gustos de una persona, el estado de una red entera?`}</Box>
  <Prose>{r`
Para decir cuánto pesa una caja basta un número. Para decir dónde está un avión hacen falta tres. Para describir la mezcla de un reactor, uno por cada componente. Para describir una imagen, millones.

Un **vector** guarda todos esos números en orden y permite tratarlos como un solo objeto. Una **matriz** es una máquina que recibe un vector y entrega otro: el gasto a partir de los precios, la población del próximo año a partir de la de hoy, la figura girada a partir de la original.

En el capítulo 1 seguimos una cantidad a lo largo del tiempo. Aquí estudiaremos muchas cantidades a la vez y las relaciones entre ellas.`}</Prose>
  <Box kind="geo">{r`Un vector es una flecha. Una matriz es una manera de mover todas las flechas al mismo tiempo, sin doblar las rectas ni desplazar el origen.`}</Box>
  <Prose>{r`
## El recorrido

Empezaremos por los vectores: cómo se suman, se estiran y se comparan (2.1), y qué resuelven con solo esas operaciones (2.2). Después veremos las matrices como transformaciones del plano (2.3), de donde sale, sin tener que memorizarla, la regla para multiplicarlas.

La sección 2.4 reúne las aplicaciones. Parecen temas distintos, pero en todas trabaja la misma operación, $A\mathbf x$, con un significado diferente en cada una.`}</Prose>
  {index}
</>);

export const Vectores = () => (<>
  <Box kind="ask">{r`Una lista de números y una flecha parecen cosas muy distintas. ¿Por qué las tratamos como la misma?`}</Box>
  <Prose>{r`
Un **vector** es una lista finita y ordenada de números. Lo escribimos en negrita, y a sus números los llamamos **componentes**:

$$\mathbf u=(u_1,u_2,\dots,u_n)=\begin{pmatrix}u_1\\u_2\\\vdots\\u_n\end{pmatrix}$$

La cantidad de componentes es su **dimensión**. El conjunto de todos los vectores de dimensión $n$ es $\mathbb R^n$. El orden importa: $(3,1)$ y $(1,3)$ son distintos, igual que lo son *tres calles al este* y *tres calles al norte*.

Con dos o tres componentes podemos dibujarlo. Vamos a aprovecharlo para entender las operaciones y después las usaremos en cualquier dimensión, porque las fórmulas son las mismas.

## Sumar y estirar`}</Prose>
  <AddStory />
  <Box kind="key" title="Las dos operaciones">{r`$$\mathbf u+\mathbf v=(u_1+v_1,\dots,u_n+v_n)$$

$$c\,\mathbf u=(c\,u_1,\dots,c\,u_n)$$

Solo se pueden sumar vectores de la misma dimensión.`}</Box>
  <Prose>{r`
La resta no es una operación nueva: $\mathbf v-\mathbf u=\mathbf v+(-\mathbf u)$. Geométricamente es la flecha que va **de la punta de $\mathbf u$ a la punta de $\mathbf v$**. Es el camino que falta para llegar de un punto a otro, y por eso aparece siempre que hay que medir una diferencia.

Las propiedades siguientes se comprueban componente a componente, porque cada una ya se cumple para los números:`}</Prose>
  <Table head={['Propiedad', 'Qué se ve en el dibujo']} rows={[
    [r`$\mathbf u+\mathbf v=\mathbf v+\mathbf u$`, 'Los dos lados del paralelogramo llegan a la misma esquina'],
    [r`$(\mathbf u+\mathbf v)+\mathbf w=\mathbf u+(\mathbf v+\mathbf w)$`, 'Un recorrido de tres tramos termina igual, se agrupe como se agrupe'],
    [r`$\mathbf u+\mathbf 0=\mathbf u$ y $\mathbf u+(-\mathbf u)=\mathbf 0$`, 'Quedarse quieto; ir y volver'],
    [r`$c(\mathbf u+\mathbf v)=c\,\mathbf u+c\,\mathbf v$`, 'Ampliar un triángulo conserva su forma'],
    [r`$(c+d)\,\mathbf u=c\,\mathbf u+d\,\mathbf u$`, 'Dos tramos sobre la misma recta'],
  ]} />
  <Example area="Física" title="Cruzar un río" ask={r`Una lancha avanza a 4 m/s apuntando directamente a la otra orilla. La corriente la arrastra a 3 m/s río abajo. El río mide 200 m de ancho. ¿Con qué rapidez se mueve, cuánto tarda y dónde llega?`}>{r`
**Elegir ejes.** La primera componente sigue la corriente y la segunda cruza el río. La velocidad real es la suma:

$$\mathbf v=(0,4)+(3,0)=(3,4)$$

**Rapidez.** Es la longitud de la flecha: $\sqrt{3^2+4^2}=5$ m/s.

**Tiempo.** Solo la segunda componente acerca a la otra orilla: $200/4=50$ s. La corriente no ayuda ni estorba para cruzar.

**Llegada.** En 50 s la corriente la desplaza $3\cdot50=150$ m río abajo.

**La lección.** Cada componente vive su vida por separado. Esa independencia es la que hace útil descomponer.`}</Example>
  <Prose>{r`
## Medir: la norma

La longitud de $\mathbf u$ se llama **norma** y sale del teorema de Pitágoras. En dimensiones mayores se aplica una y otra vez, y el resultado conserva la forma:

$$\|\mathbf u\|=\sqrt{u_1^2+u_2^2+\cdots+u_n^2}$$

Con ella se define la **distancia** entre dos puntos, $\|\mathbf u-\mathbf v\|$, y los **vectores unitarios**, los de longitud 1. Para conservar solo la dirección de un vector, se divide por su norma: $\mathbf u/\|\mathbf u\|$.

El dibujo de la suma contiene, además, una desigualdad que ya conoces de caminar por la ciudad, porque el atajo nunca es más largo que el rodeo:

$$\|\mathbf u+\mathbf v\|\le\|\mathbf u\|+\|\mathbf v\|$$

## Comparar: el producto punto

Falta una operación que diga cuánto **coinciden** dos vectores. Se multiplica componente con componente y se suma:

$$\mathbf u\cdot\mathbf v=u_1v_1+u_2v_2+\cdots+u_nv_n$$

El resultado es un número, no un vector. Como cálculo es trivial. Lo interesante es lo que mide.`}</Prose>
  <DotStory />
  <Derive title={r`por qué $\sum u_iv_i$ conoce el ángulo`} steps={[
    [r`\|\mathbf u-\mathbf v\|^2=\|\mathbf u\|^2+\|\mathbf v\|^2-2\|\mathbf u\|\|\mathbf v\|\cos\theta`, r`Los vectores $\mathbf u$, $\mathbf v$ y $\mathbf u-\mathbf v$ forman un triángulo. Esta es la ley de cosenos.`],
    [r`\|\mathbf u-\mathbf v\|^2=(\mathbf u-\mathbf v)\cdot(\mathbf u-\mathbf v)`, r`Porque $\mathbf w\cdot\mathbf w=w_1^2+\cdots+w_n^2=\|\mathbf w\|^2$ para cualquier vector.`],
    [r`=\|\mathbf u\|^2-2\,\mathbf u\cdot\mathbf v+\|\mathbf v\|^2`, r`El producto punto se distribuye sobre la suma, igual que el producto de números.`],
    [r`\mathbf u\cdot\mathbf v=\|\mathbf u\|\,\|\mathbf v\|\cos\theta`, r`Se comparan las dos expresiones y se cancela lo que coincide.`],
  ]} />
  <Box kind="key" title="Propiedades del producto punto">{r`- Conmuta: $\mathbf u\cdot\mathbf v=\mathbf v\cdot\mathbf u$.
- Se distribuye: $\mathbf u\cdot(\mathbf v+\mathbf w)=\mathbf u\cdot\mathbf v+\mathbf u\cdot\mathbf w$.
- Saca escalares: $(c\,\mathbf u)\cdot\mathbf v=c\,(\mathbf u\cdot\mathbf v)$.
- Mide longitudes: $\mathbf u\cdot\mathbf u=\|\mathbf u\|^2\ge0$, y solo vale $0$ si $\mathbf u=\mathbf 0$.
- Tiene un tope: $|\mathbf u\cdot\mathbf v|\le\|\mathbf u\|\,\|\mathbf v\|$.`}</Box>
  <Prose>{r`
El producto punto tiene también una lectura sin ángulos: es una **suma ponderada**. Si $\mathbf p$ contiene precios y $\mathbf q$ cantidades, $\mathbf p\cdot\mathbf q$ es la cuenta total. Si $\mathbf w$ contiene los porcentajes de una asignatura y $\mathbf x$ las notas, $\mathbf w\cdot\mathbf x$ es la nota final.`}</Prose>
  <Check q={r`¿Qué valor de $k$ hace que $(2,k,-1)$ y $(3,1,4)$ sean perpendiculares?`} options={[
    [r`$k=-2$`, true, r`$2\cdot3+k\cdot1+(-1)\cdot4=2+k$, que se anula con $k=-2$. No hizo falta dibujar nada en tres dimensiones.`],
    [r`$k=2$`, false, r`El producto sería $6+2-4=4$, distinto de cero.`],
    [r`Ninguno`, false, r`El producto punto es $2+k$, y siempre se puede anular eligiendo $k$.`],
  ]} />
  <Prose>{r`
## Combinar

Con sumas y escalares se construyen vectores nuevos a partir de unos pocos. ¿Cuántos se pueden alcanzar?`}</Prose>
  <SpanStory />
  <Box kind="key" title="Independencia lineal">{r`Los vectores $\mathbf u$ y $\mathbf v$ son **linealmente independientes** si la única receta que da cero es la trivial:

$$a\,\mathbf u+b\,\mathbf v=\mathbf 0\;\Rightarrow\;a=b=0$$

Dos vectores independientes del plano forman una **base**: todo vector se escribe con ellos de una única manera. En $\mathbb R^n$ hacen falta exactamente $n$.`}</Box>
  <Box kind="warn">{r`En Python, sumar dos *listas* las pega una detrás de otra: \`[1, 2] + [3, 4]\` da \`[1, 2, 3, 4]\`. Para sumar vectores usa \`np.array\`. Y \`u * v\` multiplica componente a componente; el producto punto es \`u @ v\`.`.replaceAll('\\`', '`')}</Box>
  <Box kind="sum">{r`- La suma es un recorrido; el escalar, un estiramiento sobre la misma recta.
- La norma mide longitud, y la norma de una resta mide distancia.
- El producto punto mide coincidencia: positivo a favor, cero en perpendicular, negativo en contra.
- Dos vectores que no son múltiplos entre sí alcanzan todo el plano.`}</Box>
  <Box kind="next">{r`Cada una de estas operaciones resuelve una clase de problemas: cancelar fuerzas, aprovechar un empuje, comparar perfiles, preparar mezclas.`}</Box>
</>);

export const AplicacionesVec = ({ index }) => (<>
  <Box kind="ask">{r`¿Qué tienen en común un semáforo que cuelga, un sistema de recomendación y una mezcla de pinturas?`}</Box>
  <Prose>{r`
En los tres hay varias cantidades que deben tratarse juntas, y en los tres se usan las operaciones de la sección anterior. Lo que cambia es la pregunta. Reconocerla es lo que permite pasar del enunciado al cálculo:`}</Prose>
  <Table head={['Si la pregunta es…', 'la operación es', 'y se desarrolla en']} rows={[
    ['¿se cancelan?, ¿cuál es el efecto total?', r`sumar: $\sum\mathbf F_i$`, '2.2.1 Fuerzas en equilibrio'],
    ['¿qué parte se aprovecha en esta dirección?', r`proyectar: $\mathbf F\cdot\mathbf d$`, '2.2.2 Trabajo y proyecciones'],
    ['¿cuánto se parecen?', r`comparar: $\cos\theta$`, '2.2.3 Similitud entre datos'],
    ['¿qué se puede obtener combinando estos?', r`ponderar: $\sum w_i\mathbf p_i$`, '2.2.4 Mezclas y colores'],
  ]} />
  {index}
</>);

export const Fuerzas = () => (<>
  <Box kind="ask">{r`¿Por qué un cable muy tenso se rompe con más facilidad que uno flojo que sostiene el mismo peso?`}</Box>
  <Prose>{r`
Una fuerza tiene intensidad y dirección, de modo que es un vector. Cuando varias actúan sobre un punto, el efecto conjunto es su suma, la **resultante**. Según la primera ley de Newton, si el punto está en reposo la resultante es cero:

$$\mathbf F_1+\mathbf F_2+\cdots+\mathbf F_k=\mathbf 0$$

Una sola igualdad de vectores contiene dos ecuaciones en el plano y tres en el espacio. Eso permite calcular fuerzas que no se pueden medir directamente.`}</Prose>
  <CableStory />
  <Derive title={r`las tensiones para ángulos cualesquiera`} steps={[
    [r`T_1\cos\alpha=T_2\cos\beta`, r`Equilibrio horizontal: un cable tira hacia la izquierda tanto como el otro hacia la derecha.`],
    [r`T_1\operatorname{sen}\alpha+T_2\operatorname{sen}\beta=W`, r`Equilibrio vertical: entre los dos sostienen el peso.`],
    [r`T_1\left(\operatorname{sen}\alpha+\frac{\cos\alpha\operatorname{sen}\beta}{\cos\beta}\right)=W`, r`Se despeja $T_2=T_1\frac{\cos\alpha}{\cos\beta}$ y se sustituye.`],
    [r`T_1=\frac{W\cos\beta}{\operatorname{sen}(\alpha+\beta)},\qquad T_2=\frac{W\cos\alpha}{\operatorname{sen}(\alpha+\beta)}`, r`Al reunir los términos aparece el seno de una suma. Si $\alpha+\beta\to0$, el denominador tiende a cero y las tensiones crecen sin límite.`],
  ]} />
  <Box kind="geo">{r`La fórmula y el triángulo dicen lo mismo: si dos lados son casi paralelos, tienen que ser muy largos para cerrar el triángulo sobre un tercer lado fijo.`}</Box>
  <Example area="Ingeniería Industrial" title="La tercera cuerda" ask={r`Dos operarios tiran de una máquina con fuerzas $\mathbf F_1=(200,50)$ N y $\mathbf F_2=(-80,160)$ N. ¿Qué fuerza debe hacer un tercero para que la máquina no se mueva? Da su intensidad y su dirección.`}>{r`
**Resultante de los dos primeros.** $\mathbf F_1+\mathbf F_2=(120,210)$.

**Condición de equilibrio.** El tercero debe cancelarla: $\mathbf F_3=(-120,-210)$ N.

**Intensidad.** $\|\mathbf F_3\|=\sqrt{120^2+210^2}=\sqrt{58500}\approx241.9$ N.

**Dirección.** Las dos componentes son negativas, así que apunta abajo y a la izquierda. El ángulo con la horizontal es $\arctan(210/120)\approx60.3°$, medido desde el semieje negativo.

**Cuidado con la calculadora.** $\arctan(-210/-120)$ también da $60.3°$, que apunta hacia el lado contrario. El cociente pierde los signos: decide el cuadrante con el dibujo, o usa \`arctan2\` en Python.`.replaceAll('\\`', '`')}</Example>
  <Check q={r`Un cuadro cuelga de dos cables simétricos que forman 30° con la horizontal. ¿Cómo es la tensión de cada cable comparada con el peso $W$?`} options={[
    [r`Es $W/2$`, false, r`Solo ocurriría si los cables fueran verticales y cada uno sostuviera la mitad.`],
    [r`Es igual a $W$`, true, r`$2T\operatorname{sen}30°=W$, y como $\operatorname{sen}30°=\frac12$, resulta $T=W$. El triángulo de fuerzas es equilátero.`],
    [r`Es $2W$`, false, r`Eso ocurre con un ángulo menor, de unos 14.5°.`],
  ]} />
  <Box kind="sum">{r`- Equilibrio significa que las flechas, puestas una tras otra, cierran un polígono.
- Una ecuación vectorial equivale a una ecuación por cada componente.
- Los cables casi horizontales multiplican la tensión.`}</Box>
  <Box kind="next">{r`Aquí las fuerzas se cancelaban. Cuando algo sí se mueve, interesa otra cosa: qué parte de la fuerza va en la dirección del movimiento.`}</Box>
</>);

export const Trabajo = () => (<>
  <Box kind="ask">{r`Si arrastras una maleta tirando de la correa hacia arriba y hacia adelante, ¿qué parte de tu esfuerzo la hace avanzar?`}</Box>
  <Prose>{r`
En el capítulo 1 calculamos el trabajo como fuerza por distancia, dando por hecho que ambas tenían la misma dirección. Cuando no es así, solo cuenta la parte de la fuerza que acompaña al movimiento. Es la sombra que ya conocemos.`}</Prose>
  <ProjStory />
  <Box kind="key" title="Trabajo de una fuerza constante">{r`$$W=\mathbf F\cdot\mathbf d=\|\mathbf F\|\,\|\mathbf d\|\cos\theta$$

Es positivo si la fuerza ayuda, cero si es perpendicular y negativo si se opone.`}</Box>
  <Derive title={r`de dónde sale la fórmula de la proyección`} steps={[
    [r`\mathbf p=t\,\mathbf d`, r`La proyección está sobre la recta de $\mathbf d$, así que es un múltiplo suyo. Falta saber cuál.`],
    [r`(\mathbf F-t\,\mathbf d)\cdot\mathbf d=0`, r`Lo que sobra, $\mathbf F-\mathbf p$, debe ser perpendicular a $\mathbf d$.`],
    [r`\mathbf F\cdot\mathbf d-t\,(\mathbf d\cdot\mathbf d)=0`, r`Se distribuye el producto punto.`],
    [r`t=\frac{\mathbf F\cdot\mathbf d}{\mathbf d\cdot\mathbf d}`, r`Y la proyección es $t\,\mathbf d$. Si $\mathbf d$ es unitario, el denominador es 1.`],
  ]} />
  <Example area="Ingeniería Industrial" title="La maleta" ask={r`Una persona tira de una maleta con 80 N a lo largo de una correa inclinada 30°, y la lleva 10 m por un pasillo horizontal. ¿Cuánto trabajo realiza? ¿Y si baja la correa hasta 10°?`}>{r`
**A 30°.** $W=80\cdot10\cdot\cos30°\approx692.8$ J.

**A 10°.** $W=80\cdot10\cdot\cos10°\approx787.8$ J, un 14 % más con la misma fuerza.

**Lo que se pierde.** A 30°, la componente vertical es $80\operatorname{sen}30°=40$ N. No hace trabajo, porque la maleta no sube, pero tampoco es inútil: alivia el peso sobre las ruedas y reduce la fricción. Un buen ángulo equilibra ambos efectos.`}</Example>
  <Prose>{r`
## Un plano inclinado

El ejemplo clásico de descomposición es una caja en una rampa. El peso siempre apunta hacia abajo, pero la caja solo puede moverse a lo largo de la superficie. Conviene usar ejes **inclinados con la rampa**: uno paralelo y otro perpendicular.`}</Prose>
  <RampLab />
  <Example area="Ingeniería en Energía" title="Un panel mal orientado" ask={r`Un panel solar de 2 m² recibe 900 W/m². La dirección hacia el sol es $\mathbf s=(0.6,0,0.8)$. Compara la potencia que recibe si está horizontal, con normal $\mathbf n=(0,0,1)$, y si se inclina con normal $\mathbf n=(0.5,0,0.866)$.`}>{r`
La radiación aprovechada depende de la proyección de la dirección del sol sobre la normal del panel:

$$P=900\cdot2\cdot(\mathbf s\cdot\mathbf n)$$

**Horizontal.** $\mathbf s\cdot\mathbf n=0.8$, y $P=1440$ W.

**Inclinado.** $\mathbf s\cdot\mathbf n=0.3+0.693=0.993$, y $P\approx1787$ W, un 24 % más.

**El máximo.** Se alcanza cuando $\mathbf n=\mathbf s$, con 1800 W. Un seguidor solar es un mecanismo que mantiene ese producto punto cerca de 1 durante todo el día.`}</Example>
  <Check q={r`Un satélite describe una órbita circular. ¿Qué trabajo realiza la gravedad sobre él?`} options={[
    [r`Ninguno`, true, r`La gravedad apunta al centro y la velocidad es tangente: siempre son perpendiculares. Por eso el satélite no gana ni pierde rapidez.`],
    [r`Positivo`, false, r`Lo sería si la fuerza tuviera una componente a favor del movimiento, como en un objeto que cae.`],
    [r`Negativo`, false, r`Eso ocurriría si el satélite se alejara de la Tierra.`],
  ]} />
  <Box kind="sum">{r`- Proyectar separa un vector en una parte útil y otra perpendicular.
- El trabajo es un producto punto, y su signo dice si la fuerza ayuda o frena.
- La proyección es el punto más cercano: esa es la semilla del ajuste de datos.`}</Box>
  <Box kind="next">{r`Hasta ahora las flechas vivían en el espacio físico. Pero el ángulo se calcula igual cuando las componentes son horas de cine o niveles de una proteína.`}</Box>
</>);

export const Similitud = () => (<>
  <Box kind="ask">{r`¿Cómo decide una aplicación que tus gustos se parecen a los de alguien que nunca has visto?`}</Box>
  <Prose>{r`
Una persona se puede describir con sus calificaciones; un documento, con la frecuencia de sus palabras; una muestra biológica, con la actividad de sus genes. En todos los casos se obtiene un vector, a menudo con miles de componentes, y la pregunta *¿se parecen?* se vuelve geométrica.

Hay dos maneras de responderla, y no siempre coinciden.`}</Prose>
  <CosineStory />
  <Box kind="key" title="Similitud del coseno">{r`$$\operatorname{sim}(\mathbf u,\mathbf v)=\frac{\mathbf u\cdot\mathbf v}{\|\mathbf u\|\,\|\mathbf v\|}\in[-1,1]$$

Si todas las componentes son no negativas, como en conteos o calificaciones, el resultado está entre 0 y 1.`}</Box>
  <Prose>{r`
Nada de esto depende de poder dibujar los vectores. En cinco dimensiones no hay lámina que los muestre, pero el producto punto y las normas se calculan igual, y dos vectores cualesquiera siempre caben en *un* plano, donde forman un ángulo de verdad.`}</Prose>
  <TasteLab />
  <Example area="Ingeniería de Sistemas" title="Un buscador en miniatura" ask={r`Se cuentan las palabras *energía*, *red* y *célula* en dos documentos: $D_1=(4,3,0)$ y $D_2=(1,0,5)$. La búsqueda «energía red» es $\mathbf q=(1,1,0)$. ¿Qué documento debe aparecer primero?`}>{r`
**Primer documento.** $\mathbf q\cdot D_1=7$, $\|\mathbf q\|=\sqrt2$, $\|D_1\|=5$:

$$\operatorname{sim}=\frac{7}{5\sqrt2}\approx0.990$$

**Segundo documento.** $\mathbf q\cdot D_2=1$, $\|D_2\|=\sqrt{26}$:

$$\operatorname{sim}=\frac{1}{\sqrt2\sqrt{26}}\approx0.139$$

Gana $D_1$ con claridad. Al dividir por la norma, un documento largo no obtiene ventaja solo por repetir muchas veces todas las palabras.`}</Example>
  <Example area="Biología" title="Genes que trabajan juntos" ask={r`La actividad de dos genes en cuatro momentos es $\mathbf g=(2,4,6,8)$ y $\mathbf h=(11,12,13,14)$. ¿Varían de forma coordinada?`}>{r`
**Primer intento.** La similitud directa da $\cos\theta=\frac{260}{\sqrt{120}\sqrt{630}}\approx0.946$. Es alta, pero no concluyente: casi cualquier par de vectores positivos da un valor alto.

**Quitar el nivel medio.** Lo que interesa es cómo *cambian*. Restamos a cada uno su promedio, 5 y 12.5:

$$\tilde{\mathbf g}=(-3,-1,1,3),\qquad\tilde{\mathbf h}=(-1.5,-0.5,0.5,1.5)$$

**Comparar.** Ahora $\tilde{\mathbf g}=2\tilde{\mathbf h}$: apuntan exactamente igual y el coseno es 1.

**Un viejo conocido.** El coseno entre vectores centrados es el **coeficiente de correlación** de la estadística. Una correlación es un ángulo.`}</Example>
  <Check q={r`Un cliente compra exactamente el triple de cada producto que otro. ¿Cuál es su similitud del coseno?`} options={[
    [r`$1$`, true, r`$\mathbf v=3\mathbf u$ apunta en la misma dirección. El factor 3 se cancela al dividir por las normas.`],
    [r`$1/3$`, false, r`El tamaño no interviene: aparece en el numerador y también en el denominador.`],
    [r`$3$`, false, r`El coseno nunca pasa de 1.`],
  ]} />
  <Box kind="warn">{r`Elegir la medida es una decisión de modelado. Si importa el *cuánto*, como al comparar el consumo eléctrico de dos fábricas, usa la distancia. Si importa la *proporción*, usa el coseno.`}</Box>
  <Box kind="sum">{r`- Cualquier objeto descrito por una lista de medidas es un vector.
- El coseno compara direcciones e ignora tamaños.
- La correlación es el coseno después de restar los promedios.`}</Box>
  <Box kind="next">{r`Hemos sumado, proyectado y comparado. Queda la operación más creativa: obtener algo nuevo combinando lo que ya se tiene.`}</Box>
</>);

export const Mezclas = () => (<>
  <Box kind="ask">{r`Con solo tres frascos, ¿qué mezclas se pueden preparar y cuáles son imposibles?`}</Box>
  <Prose>{r`
Mezclar es formar una combinación lineal con una condición física: las proporciones no pueden ser negativas y deben sumar el total. Esa condición recorta el plano infinito de las combinaciones y deja una figura con bordes.`}</Prose>
  <MixStory />
  <Box kind="key" title="Combinación convexa">{r`$$\mathbf m=w_1\mathbf p_1+\cdots+w_k\mathbf p_k$$

$$w_i\ge0,\qquad w_1+\cdots+w_k=1$$

Las mezclas de dos ingredientes forman un segmento; las de tres, un triángulo; las de cuatro en el espacio, un tetraedro.`}</Box>
  <Prose>{r`
También es la definición de **promedio ponderado** y la de **centro de masa**. Si en los puntos $\mathbf p_i$ hay masas $m_i$, el sistema se equilibra en $\sum m_i\mathbf p_i/\sum m_i$, que es la combinación convexa con pesos proporcionales a las masas. Por eso el centro de masa siempre queda dentro de la figura que forman.`}</Prose>
  <Example area="Ingeniería Química" title="Preparar un fertilizante" ask={r`El producto A contiene 10 % de nitrógeno y 20 % de fósforo; el B, 30 % y 10 %. Se necesitan 100 kg de una mezcla con 18 % de nitrógeno. ¿Cuánto se usa de cada uno y qué porcentaje de fósforo resulta?`}>{r`
**Plantear.** $\mathbf a=(10,20)$, $\mathbf b=(30,10)$ y la mezcla es $(1-t)\mathbf a+t\mathbf b$.

**Nitrógeno.** $10+20t=18$ da $t=0.4$: 60 kg de A y 40 kg de B.

**Fósforo.** $20-10t=16$ %. No se puede elegir: al fijar una componente, el punto del segmento queda determinado y la otra viene dada.

**¿Y si se exigieran 18 % y 18 %?** El punto $(18,18)$ no está en el segmento. Haría falta un tercer ingrediente que no esté alineado con los otros dos.`}</Example>
  <Prose>{r`
## El color como vector

Una pantalla describe cada color con tres números entre 0 y 255: la intensidad de rojo, verde y azul. Un degradado es el segmento entre dos colores, y convertir una foto a grises es un producto punto con unos pesos fijos, repetido en cada píxel.`}</Prose>
  <ColorLab />
  <Check q={r`Los puntos $\mathbf p=(0,0)$ y $\mathbf q=(8,4)$ se mezclan y se obtiene $(6,3)$. ¿Qué fracción de $\mathbf q$ hay?`} options={[
    [r`$3/4$`, true, r`$(6,3)=\frac34(8,4)$. El punto está más cerca del ingrediente que más pesa.`],
    [r`$1/4$`, false, r`Esa es la fracción de $\mathbf p$. La mezcla $(2,1)$ tendría un cuarto de $\mathbf q$.`],
    [r`No es posible`, false, r`$(6,3)$ sí está en el segmento, porque es un múltiplo de $\mathbf q$ entre 0 y 1.`],
  ]} />
  <Box kind="sum">{r`- Mezclar es promediar con pesos que suman 1.
- Las mezclas posibles forman la figura cuyos vértices son los ingredientes.
- Fuera de ella, la receta exigiría una cantidad negativa.`}</Box>
  <Box kind="next">{r`En las cuatro aplicaciones calculamos varias sumas ponderadas a la vez. Hacerlo de forma ordenada, con todos los pesos en una tabla, es exactamente lo que hace una matriz.`}</Box>
</>);
