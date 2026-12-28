import { Prose } from '../../components/Tex.jsx';
import { Box, Check, Derive, Example, Table } from '../../components/Blocks.jsx';
import { TfcFigure } from '../figures.jsx';
import { OdometerLab, StripStory, TelescopeStory, SignedLab, SubstStory, PartsStory } from '../figs/tfc.jsx';

const r = String.raw;

export const Apertura = ({ index }) => (<>
  <Box kind="ask">{r`Si sabes a qué ritmo cambia algo, ¿puedes saber cuánto hay? Y si solo sabes cómo depende ese ritmo de lo que hay, ¿puedes predecir el futuro?`}</Box>
  <Prose>{r`
Un velocímetro muestra un ritmo. Un odómetro muestra un total. Son dos instrumentos distintos, pero cuentan la misma historia: si conoces la velocidad en cada instante, puedes reconstruir la distancia, y si conoces la distancia en cada instante, puedes recuperar la velocidad.

Todo este capítulo vive en ese ir y venir. Empecemos por el caso más simple, en el que la velocidad es constante durante cada hora.`}</Prose>
  <OdometerLab />
  <Prose>{r`
Mira las dos gráficas a la vez. A la izquierda, cada hora aporta un rectángulo de *velocidad × tiempo*, es decir, una distancia. A la derecha, esa misma distancia es lo que **sube** la línea en esa hora.

- El **área** de la izquierda es la **subida** de la derecha.
- La **altura** de la izquierda es la **pendiente** de la derecha.

Cambia una barra y comprueba que ambas frases se mantienen. Cuando la velocidad varía de manera continua, los escalones se vuelven una curva, pero las dos frases siguen siendo ciertas. Esa es la idea central de la sección 1.1.`}</Prose>
  <Box kind="geo">{r`Acumular es medir áreas. Cambiar es medir pendientes. El cálculo dice que una operación deshace la otra.`}</Box>
  <Prose>{r`
## El recorrido

Primero entenderemos por qué áreas y pendientes son inversas (1.1). Como muchas áreas no tienen fórmula, aprenderemos a aproximarlas con figuras cada vez más ajustadas (1.2) y a reconocer áreas escondidas en problemas de ingeniería y ciencias (1.3).

Después daremos un giro. En una **ecuación diferencial** el ritmo depende del propio valor que buscamos (1.4). Veremos cuándo se resuelve con una fórmula, cómo seguirla paso a paso cuando no la hay (1.5) y qué fenómenos describe (1.6).`}</Prose>
  {index}
</>);

export const Tfc = () => (<>
  <Box kind="ask">{r`¿Por qué el problema de medir áreas y el problema de medir pendientes, que parecen no tener relación, son el mismo?`}</Box>
  <Prose>{r`
## El área como acumulación

Piensa en una varilla de metal cuya densidad cambia a lo largo de su longitud: $f(t)$ kilogramos por metro en la posición $t$. ¿Cuánta masa hay entre $a$ y $b$?

Si la densidad fuera constante bastaría multiplicar densidad por longitud. Como no lo es, corta la varilla en trozos muy cortos, de longitud $\Delta t$. En cada trozo la densidad casi no varía, así que su masa es aproximadamente $f(t_i)\,\Delta t$: el área de un rectángulo delgado. La masa total es la suma de esos rectángulos, y al afinar los cortes se convierte en la **integral definida**:

$$\int_a^b f(t)\,dt=\lim_{n\to\infty}\sum_{i=1}^{n}f(t_i)\,\Delta t$$

La notación conserva la historia: $\int$ es una S alargada, de *suma*, y $f(t)\,dt$ es el área de una franja de altura $f(t)$ y ancho $dt$.

Una advertencia antes de seguir: donde $f$ es negativa las franjas cuentan en negativo. La integral es un **balance**, no siempre un área en el sentido geométrico.`}</Prose>
  <SignedLab />
  <Prose>{r`
## Primera parte: derivar un área

Ahora deja quieto el extremo izquierdo y mueve el derecho. El área se convierte en una función, y toda función invita a la misma pregunta: ¿cuál es su derivada? Sigue la figura mientras lees.`}</Prose>
  <StripStory />
  <Box kind="key" title="Teorema fundamental, parte 1">{r`Si $f$ es continua en $[a,b]$, entonces para todo $x$ en $(a,b)$

$$\frac{d}{dx}\int_a^x f(t)\,dt=f(x)$$`}</Box>
  <Prose>{r`
En la varilla, el resultado es casi evidente: si alargas un poco el trozo que estás pesando, la masa aumenta según la densidad que hay **en el borde**. Lo que ocurre lejos del borde no cambia.

En la figura siguiente puedes ver las dos funciones juntas. Fíjate en que $F$ es más empinada justo donde $f$ es más alta, y casi plana donde $f$ se acerca a cero.`}</Prose>
  <TfcFigure />
  <Check q={r`Si $G(x)=\int_0^{x}\sqrt{1+t^2}\,dt$, ¿cuánto vale $G'(2)$?`} options={[
    [r`$\sqrt5$`, true, r`La derivada es la altura de la curva en el borde: $\sqrt{1+2^2}$. No hizo falta calcular la integral.`],
    [r`$\sqrt5-1$`, false, r`No hay que restar nada: el borde izquierdo está fijo y no aporta cambio.`],
    [r`$\dfrac{2}{\sqrt5}$`, false, r`Esa es la derivada del integrando. Aquí se deriva el área, no la altura.`],
  ]} />
  <Prose>{r`
### Si el borde se mueve a otro ritmo

A veces el límite superior no es $x$, sino una función $g(x)$. El borde avanza entonces $g'(x)$ veces más rápido que $x$, y el área crece en esa misma proporción:

$$\frac{d}{dx}\int_a^{g(x)}f(t)\,dt=f\big(g(x)\big)\,g'(x)$$

Es la regla de la cadena: *altura en el borde por velocidad del borde*.

## Segunda parte: calcular un área sin sumar

La primera parte dice cómo cambia un área. La segunda la convierte en una herramienta de cálculo. Ahora miraremos la función acumulada y sus subidas.`}</Prose>
  <TelescopeStory />
  <Box kind="key" title="Teorema fundamental, parte 2">{r`Si $F'$ es continua en $[a,b]$, entonces

$$\int_a^bF'(x)\,dx=F(b)-F(a)$$`}</Box>
  <Prose>{r`
Léelo como una frase: *la suma de todos los cambios pequeños es el cambio total*. Por eso el teorema aparece en todas las disciplinas. La integral de un caudal es un volumen, la de una potencia es una energía, la de una tasa de natalidad es un número de nacimientos.

¿Y la constante $C$ de las antiderivadas? Si sumas una constante a $F$, toda la curva sube, pero la **diferencia** entre dos alturas no cambia. Por eso en la integral definida desaparece.`}</Prose>
  <Example area="Física, Química" title="La masa de una varilla" ask={r`Una varilla de 4 m tiene densidad $\rho(x)=2+0.6x$ kg/m. Halla su masa total y la función $m(x)$ que da la masa de los primeros $x$ metros. ¿A qué ritmo aumenta $m$ en $x=3$?`}>{r`
**Acumulación.** La masa hasta $x$ es el área bajo la densidad:

$$m(x)=\int_0^x(2+0.6t)\,dt=2x+0.3x^2$$

**Total.** $m(4)=8+4.8=12.8$ kg.

**Comprobación geométrica.** La región es un trapecio de base $4$ y alturas $2$ y $4.4$. Su área es $4\cdot\frac{2+4.4}{2}=12.8$.

**Ritmo.** Por la primera parte, $m'(3)=\rho(3)=3.8$ kg/m. Es la densidad en ese punto, como esperábamos.`}</Example>
  <Prose>{r`
## Dos formas de transformar un área

Para usar la segunda parte hace falta una antiderivada. Las dos técnicas principales suelen presentarse como manipulaciones de símbolos, pero ambas tienen un dibujo detrás.

### Sustitución: cambiar la escala del eje`}</Prose>
  <SubstStory />
  <Box kind="key" title="Sustitución">{r`Con $u=g(x)$ y $du=g'(x)\,dx$:

$$\int_a^b f\big(g(x)\big)g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$$`}</Box>
  <Example area="Técnica" title={r`Una sustitución para simplificar una raíz`} ask={r`Calcula $\displaystyle\int\frac{x}{\sqrt{x-1}}\,dx$.`}>{r`
**Qué estorba.** La raíz de una suma. Llamamos $u=x-1$, de modo que $x=u+1$ y $du=dx$. Aquí el factor de estiramiento es $1$: el eje solo se traslada.

$$\int\frac{u+1}{\sqrt u}\,du=\int\left(u^{1/2}+u^{-1/2}\right)du=\tfrac23u^{3/2}+2u^{1/2}+C$$

**Volver a $x$:**

$$\tfrac23(x-1)^{3/2}+2\sqrt{x-1}+C$$

**Verificar.** Al derivar queda $\sqrt{x-1}+\frac{1}{\sqrt{x-1}}=\frac{x}{\sqrt{x-1}}$.`}</Example>
  <Prose>{r`### Por partes: completar un rectángulo`}</Prose>
  <PartsStory />
  <Example area="Ingeniería en Energía" title="Un pulso que sube y se apaga" ask={r`La potencia de un arranque es $P(t)=t\,e^{-t/2}$ kW, con $t$ en minutos. ¿Cuánta energía se consume en los primeros 4 minutos?`}>{r`
**Elegir.** Conviene que $u$ se simplifique al derivar: $u=t$ y $dv=e^{-t/2}dt$. Entonces $du=dt$ y $v=-2e^{-t/2}$.

$$\int_0^4te^{-t/2}dt=\Big[-2te^{-t/2}\Big]_0^4+2\int_0^4e^{-t/2}dt$$

**Evaluar.** El primer término vale $-8e^{-2}$ y el segundo, $4-4e^{-2}$:

$$E=4-12e^{-2}\approx2.376\ \text{kW·min}\approx0.0396\ \text{kWh}$$

**¿Es razonable?** El máximo de $P$ ocurre en $t=2$ y vale $2e^{-1}\approx0.74$. Un rectángulo de $4\times0.74\approx2.94$ cubre la región, así que $2.38$ es creíble.`}</Example>
  <Box kind="warn">{r`- En una integral definida por sustitución, cambia también los límites o regresa a $x$ antes de evaluar. No mezcles las dos cosas.
- La segunda parte exige que la función sea continua en todo el intervalo. Aplicarla a $\int_{-1}^1 x^{-2}dx$ da $-2$, un disparate para una función positiva: en $x=0$ la función no está acotada.`}</Box>
  <Box kind="sum">{r`- El área acumulada crece al ritmo de la altura en el borde.
- El cambio total es la suma de los cambios pequeños.
- Sustituir reescala el eje; integrar por partes cambia una región por su complemento en un rectángulo.`}</Box>
  <Box kind="next">{r`La segunda parte tiene una condición silenciosa: hay que **encontrar** $F$. Para $e^{-x^2}$, por ejemplo, no existe una fórmula con funciones elementales. El área, sin embargo, está ahí. La siguiente sección aprende a medirla.`}</Box>
</>);
