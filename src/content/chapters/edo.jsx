import { Prose } from '../../components/Tex.jsx';
import { Box, Check, Derive, Example, Table } from '../../components/Blocks.jsx';
import { CoolingFigure, LinearFigure } from '../figures.jsx';
import { SlopeStory, PhaseStory, EqualAreasStory, HalvingLab, DecompStory, MuStory } from '../figs/ode.jsx';

const r = String.raw;

export const Edo = () => (<>
  <Box kind="ask">{r`¿Qué significa «resolver» una ecuación cuya incógnita no es un número, sino una curva completa?`}</Box>
  <Prose>{r`
Una **ecuación diferencial ordinaria de primer orden** relaciona una función con su derivada:

$$y'=f(t,y)$$

Una solución es una función $y(t)$ que cumple la igualdad en todo un intervalo. Si agregamos un punto de partida, $y(t_0)=y_0$, tenemos un **problema de valor inicial**.

Ya resolviste muchas sin llamarlas así. Si $f$ solo depende de $t$, la ecuación $y'=g(t)$ pide una función con derivada conocida, y el teorema fundamental la entrega:

$$y(t)=y_0+\int_{t_0}^tg(s)\,ds$$`}</Prose>
  <Example area="Física" title="Un objeto que se deja caer" ask={r`Se suelta un objeto desde una azotea a 45 m del suelo. Sin considerar el aire, halla su altura en cada instante y el momento del impacto.`}>{r`
**Primera acumulación.** La aceleración es constante, $v'=-9.8$, con $v(0)=0$. Entonces $v(t)=-9.8t$.

**Segunda acumulación.** La altura cumple $h'=v$, con $h(0)=45$:

$$h(t)=45-\int_0^t9.8\,s\,ds=45-4.9t^2$$

**Impacto.** $h=0$ da $t=\sqrt{45/4.9}\approx3.03$ s.

Dos condiciones iniciales, posición y velocidad, fijaron una única historia.`}</Example>
  <Prose>{r`
Lo nuevo aparece cuando $y$ está también a la derecha. Ya no podemos integrar directamente, porque necesitaríamos conocer lo que buscamos. Antes de calcular, miremos.

## La ecuación como mapa`}</Prose>
  <SlopeStory />
  <Box kind="key" title="Existencia y unicidad">{r`Si $f$ y $\partial f/\partial y$ son continuas cerca de $(t_0,y_0)$, por ese punto pasa **exactamente una** solución, al menos durante un tiempo.`}</Box>
  <Prose>{r`
Es la versión rigurosa de *las curvas no se cruzan*. Para quien modela tiene un significado profundo: si conoces la ley y el estado actual, el futuro inmediato está determinado.

## Cuando el tiempo no aparece

En muchos modelos la ley no cambia con el tiempo: $y'=g(y)$. Se llaman ecuaciones **autónomas**. Su campo de pendientes es igual en todas las verticales, y toda la información cabe en una sola gráfica.`}</Prose>
  <PhaseStory />
  <Check q={r`Para $y'=y\,(y-3)$, ¿qué ocurre a largo plazo si $y(0)=2$?`} options={[
    [r`Tiende a $0$`, true, r`Entre $0$ y $3$ el producto es negativo, así que $y$ decrece hacia el equilibrio estable $0$.`],
    [r`Tiende a $3$`, false, r`$3$ es un equilibrio, pero inestable: las soluciones cercanas se alejan.`],
    [r`Crece sin límite`, false, r`Eso sucede si $y(0)>3$.`],
  ]} />
  <Prose>{r`
## Qué camino tomar

El dibujo dice cómo se comportan las soluciones. Para obtener fórmulas hay que reconocer la forma de la ecuación:`}</Prose>
  <Table head={['Si puedes escribirla como…', 'se llama', 'y se resuelve']} rows={[
    [r`$y'=g(t)$`, 'integrable directa', 'integrando'],
    [r`$y'=g(y)\,h(t)$`, 'separable', 'igualando dos áreas (1.4.1)'],
    [r`$y'+p(t)\,y=q(t)$`, 'lineal', 'con un factor integrante (1.4.2)'],
    ['ninguna de las anteriores', 'general', 'paso a paso, con la computadora (1.5)'],
  ]} />
  <Box kind="sum">{r`- La ecuación asigna una pendiente a cada punto; una solución es una curva que las respeta todas.
- La condición inicial elige una curva de la familia.
- En las autónomas, los ceros de $g$ son equilibrios y su signo decide la estabilidad.`}</Box>
  <Box kind="next">{r`El caso más amable es aquel en que la influencia de $t$ y la de $y$ se pueden poner en lados distintos.`}</Box>
</>);

export const Separables = () => (<>
  <Box kind="ask">{r`¿Qué se está haciendo realmente cuando se «pasa el $dt$ al otro lado»?`}</Box>
  <Prose>{r`
Una ecuación es **separable** si el ritmo de cambio es un producto: un factor que solo depende de $y$ y otro que solo depende de $t$.

$$\frac{dy}{dt}=g(y)\,h(t)$$

El procedimiento habitual es dividir por $g(y)$, multiplicar por $dt$ e integrar. Parece un juego con símbolos, pero detrás hay una igualdad de áreas.`}</Prose>
  <EqualAreasStory />
  <Derive title={r`por qué es legítimo separar`} steps={[
    [r`\frac{y'(t)}{g(y(t))}=h(t)`, r`Se divide por $g(y)$, lo cual es válido mientras $g(y)\neq0$. Ambos lados son funciones de $t$.`],
    [r`\int_{t_0}^{t}\frac{y'(s)}{g(y(s))}\,ds=\int_{t_0}^th(s)\,ds`, r`Si dos funciones son iguales, sus áreas acumuladas también.`],
    [r`\int_{y_0}^{y(t)}\frac{du}{g(u)}=\int_{t_0}^th(s)\,ds`, r`Sustitución $u=y(s)$, $du=y'(s)\,ds$. Este es el verdadero significado de «pasar el $dt$».`],
  ]} />
  <Box kind="warn">{r`Al dividir por $g(y)$ se pierden las soluciones donde $g(y)=0$. Son los **equilibrios**, rectas horizontales, y hay que anotarlos aparte. En $y'=y(1-y)$, por ejemplo, $y=0$ y $y=1$ también son soluciones.`}</Box>
  <Prose>{r`
## El caso que aparece en todas partes

La ecuación separable más importante es $y'=-ky$: el cambio es proporcional a lo que hay. Separando,

$$\int\frac{dy}{y}=-\int k\,dt\;\Rightarrow\;\ln|y|=-kt+C\;\Rightarrow\;y=y_0e^{-kt}$$

Su rasgo geométrico es notable: en tiempos iguales pierde **proporciones** iguales. Por eso existe una *semivida* que no depende de la cantidad inicial.`}</Prose>
  <HalvingLab />
  <Example area="Ingeniería de Sistemas" title="Enfriar un procesador" ask={r`Un procesador a 90 °C se apaga en una sala a 22 °C. Se enfría según $T'=-0.3\,(T-22)$, con $t$ en minutos. Halla $T(t)$ y el momento en que llega a 40 °C.`}>{r`
**Leer la ecuación.** El ritmo depende de la *diferencia* con el ambiente. El equilibrio es $T=22$, y es estable.

**Separar.**

$$\int_{90}^{T}\frac{du}{u-22}=-0.3\int_0^tds\;\Rightarrow\;\ln\frac{T-22}{68}=-0.3t$$

**Despejar.**

$$T(t)=22+68e^{-0.3t}$$

**Tiempo.** Con $T=40$, $e^{-0.3t}=\frac{18}{68}$, y $t=\frac{\ln(68/18)}{0.3}\approx4.43$ min.

**Revisar.** $T(0)=90$, y cuando $t\to\infty$, $T\to22$. Ambas cosas coinciden con el dibujo de abajo.`}</Example>
  <CoolingFigure />
  <Example area="Ingeniería Química" title="El vaciado de un tanque" ask={r`Un tanque pierde agua por un orificio en el fondo. Según Torricelli, el nivel cumple $h'=-0.2\sqrt h$ (m, min), con $h(0)=4$. ¿Cuándo se vacía?`}>{r`
**Separar.** $h^{-1/2}\,dh=-0.2\,dt$. Al integrar desde $4$:

$$2\sqrt h-4=-0.2t\;\Rightarrow\;h(t)=(2-0.1t)^2$$

**Vaciado.** $h=0$ en $t=20$ min. Después, $h=0$: la fórmula deja de valer, porque la parábola volvería a subir y el agua no regresa.

**Comparar.** A diferencia del decaimiento exponencial, que nunca llega a cero, este proceso termina en un tiempo finito.

**Una sutileza.** Si encuentras el tanque vacío, no puedes saber cuándo se vació: muchas historias terminan ahí. En $h=0$ la derivada de $\sqrt h$ es infinita, el teorema de unicidad no se aplica, y las curvas pueden juntarse.`}</Example>
  <Check q={r`¿Cuál de estas ecuaciones **no** es separable?`} options={[
    [r`$y'=ty+t$`, false, r`Sí lo es: $t(y+1)$. A veces hay que factorizar primero.`],
    [r`$y'=t+y$`, true, r`Una suma no se puede escribir como producto de una función de $t$ por una de $y$. Es lineal, y se resuelve en la sección siguiente.`],
    [r`$y'=e^{t-y}$`, false, r`Sí lo es: $e^t\,e^{-y}$.`],
  ]} />
  <Box kind="sum">{r`- Separar es igualar un área medida en $y$ con un área medida en $t$.
- Anota los equilibrios antes de dividir.
- Usa la condición inicial como límite de integración y evitarás la constante $C$.`}</Box>
  <Box kind="next">{r`$y'=t+y$ no se deja separar: el tiempo y el estado se **suman**. Es la situación de cualquier sistema que recibe algo del exterior mientras pierde algo por dentro.`}</Box>
</>);

export const Lineal = () => (<>
  <Box kind="ask">{r`¿Qué pasa cuando un sistema que tiende a apagarse recibe, además, una entrada constante o variable del exterior?`}</Box>
  <Prose>{r`
Un tanque se vacía mientras una tubería lo alimenta. Un circuito se descarga mientras una fuente lo empuja. Un inventario se consume mientras llegan pedidos. Todos tienen la misma forma:

$$y'+p(t)\,y=q(t)$$

El término $p(t)\,y$ describe lo que el sistema hace por sí mismo, y $q(t)$, lo que llega de fuera. Si $q=0$ la ecuación es **homogénea** y se separa. Si $q\neq0$ es **no homogénea**, el caso de esta sección.

La palabra *lineal* significa que $y$ y $y'$ aparecen solas, sin cuadrados, productos entre ellas ni funciones como $\operatorname{sen}y$. Esa sencillez tiene una consecuencia geométrica muy fuerte.

## Dos partes: la que queda y la que se apaga`}</Prose>
  <DecompStory />
  <Box kind="key" title="Estructura de la solución">{r`$$y(t)=\underbrace{C\,e^{-\int p\,dt}}_{\text{homogénea}}+\underbrace{y_p(t)}_{\text{particular}}$$`}</Box>
  <Prose>{r`
## Cómo encontrarla: el factor integrante

Queremos una sola integral, pero $y$ aparece mezclada. La idea es multiplicar la ecuación por una función $\mu(t)$ que convierta el lado izquierdo en la derivada de **una sola cosa**. Geométricamente, es un cambio de escala que endereza las curvas.`}</Prose>
  <MuStory />
  <Derive title={r`de dónde sale $\mu$`} steps={[
    [r`\mu y'+\mu p\,y=\mu q`, r`Multiplicamos toda la ecuación por una función $\mu(t)$ aún desconocida.`],
    [r`(\mu y)'=\mu y'+\mu' y`, r`La regla del producto se parece mucho al lado izquierdo.`],
    [r`\mu'=\mu\,p\;\Rightarrow\;\mu=e^{\int p\,dt}`, r`Para que coincidan se necesita $\mu'=\mu p$, una ecuación separable. Sirve cualquier solución, así que no hace falta constante.`],
    [r`(\mu y)'=\mu q`, r`La incógnita quedó dentro de una sola derivada.`],
    [r`y=\frac1\mu\left(\int\mu\,q\,dt+C\right)`, r`Se integra y se divide por $\mu$. La $C$, dividida por $\mu$, es la parte homogénea.`],
  ]} />
  <Example area="Ingeniería Química" title="Salmuera en un tanque" ask={r`Un tanque contiene 100 L de agua pura. Entra salmuera de 2 g/L a 5 L/min y sale mezcla al mismo caudal. Halla la cantidad de sal $x(t)$ y cuándo hay 150 g.`}>{r`
**Balance.** Cambio = entrada − salida.

- Entra: $2\ \text{g/L}\times5\ \text{L/min}=10$ g/min.
- Sale: la concentración es $x/100$, así que $\frac{x}{100}\times5=0.05x$ g/min.

$$x'+0.05x=10,\qquad x(0)=0$$

**Factor integrante.** $\mu=e^{0.05t}$:

$$(e^{0.05t}x)'=10e^{0.05t}\;\Rightarrow\;e^{0.05t}x=200e^{0.05t}+C$$

**Condición inicial.** $C=-200$, y

$$x(t)=200\left(1-e^{-0.05t}\right)$$

**Tiempo.** $150=200(1-e^{-0.05t})$ da $t=\frac{\ln4}{0.05}\approx27.7$ min.

**Interpretar.** El límite, $200$ g, corresponde a $2$ g/L en $100$ L: el tanque termina con la concentración de la entrada.`}</Example>
  <Example area="Técnica" title="Con coeficiente variable" ask={r`Resuelve $t\,y'+2y=4t^2$, con $y(1)=2$ y $t>0$.`}>{r`
**Forma estándar.** Primero hay que dejar $y'$ solo: $y'+\frac2t\,y=4t$. Olvidar este paso es el error más común.

**Factor.** $\mu=e^{\int\frac2tdt}=e^{2\ln t}=t^2$.

$$(t^2y)'=4t^3\;\Rightarrow\;t^2y=t^4+C$$

**Condición.** $1\cdot2=1+C$, luego $C=1$:

$$y=t^2+\frac{1}{t^2}$$

**Leer las partes.** $t^2$ es lo que impone la entrada, y $\frac1{t^2}$ es la memoria del inicio, que se apaga.`}</Example>
  <Prose>{r`
## Cuando la entrada oscila

Con una entrada periódica, el sistema responde con la misma frecuencia, pero **atenuado y con retraso**. Cuanto mayor es $p$, más rápido reacciona y mejor sigue a la entrada. Es el principio de los filtros eléctricos y también la razón de que el interior de una casa llegue a su máximo de temperatura horas después del mediodía.`}</Prose>
  <LinearFigure />
  <Check q={r`En $y'+3y=12$, ¿cuál es el valor a largo plazo de $y$?`} options={[
    [r`$12$`, false, r`Con $y=12$ quedaría $y'=12-36<0$: no es un equilibrio.`],
    [r`$4$`, true, r`En equilibrio $y'=0$, así que $3y=12$. La parte homogénea $Ce^{-3t}$ desaparece.`],
    [r`Depende de $y(0)$`, false, r`El inicio solo afecta a $C$, y ese término se apaga.`],
  ]} />
  <Box kind="sum">{r`- Solución = respuesta impuesta por la entrada + memoria del inicio.
- El factor integrante estira cada vertical hasta que las curvas quedan paralelas.
- Escribe la forma estándar antes de calcular $\mu$.`}</Box>
  <Box kind="next">{r`Separables y lineales cubren muchos modelos, pero la mayoría de las ecuaciones reales no son ni lo uno ni lo otro. Aun así, el campo de pendientes siempre está disponible. Vamos a recorrerlo paso a paso.`}</Box>
</>);
