import { Prose } from '../../components/Tex.jsx';
import { Box, Check, Derive, Example, Table } from '../../components/Blocks.jsx';
import { EulerFigure } from '../figures.jsx';
import { OdeOrderLab } from '../figs/quad.jsx';
import { EulerJumpStory, StabilityLab, MidSlopeStory, Rk4Story, SolverLab, StepTable } from '../figs/ode.jsx';

const r = String.raw;

export const NumericoEdo = ({ index }) => (<>
  <Box kind="ask">{r`Si tienes un mapa que indica la dirección en cada punto, ¿necesitas una fórmula para llegar a tu destino?`}</Box>
  <Prose>{r`
No. Basta con mirar la dirección, avanzar un poco y volver a mirar. Eso hacen todos los métodos de esta sección, y también los programas que simulan circuitos, trayectorias y epidemias.

## El puente con la integración numérica

Integra ambos lados de $y'=f(t,y)$ en un paso, de $t_n$ a $t_{n+1}=t_n+h$. El teorema fundamental da una igualdad exacta:

$$y(t_{n+1})=y(t_n)+\int_{t_n}^{t_{n+1}}f\big(t,y(t)\big)\,dt$$

Avanzar un paso es **medir un área**, la que queda bajo la gráfica de la pendiente. La dificultad es que no conocemos esa gráfica, porque depende de la solución que buscamos. Cada método es una forma de estimar el área con la información disponible, y cada uno tiene un pariente en la sección 1.2:`}</Prose>
  <Table head={['Método', 'Cómo estima el área', 'Pariente', 'Error global']} rows={[
    ['Euler', 'altura del borde izquierdo', 'rectángulo izquierdo', r`$O(h)$`],
    ['RK2', 'altura estimada en el centro', 'punto medio', r`$O(h^2)$`],
    ['RK4', 'inicio, centro y final', 'Simpson', r`$O(h^4)$`],
  ]} />
  <Prose>{r`
Aquí también el orden se ve como la pendiente de una recta en escala logarítmica. Compara esta figura con la de la sección 1.2: es la misma idea.`}</Prose>
  <OdeOrderLab />
  {index}
</>);

export const Euler = () => (<>
  <Box kind="ask">{r`¿Hasta dónde se puede llegar usando solo rectas tangentes?`}</Box>
  <Prose>{r`
La derivada es el límite de un cociente. Si $h$ es pequeño pero no nulo,

$$y'(t)\approx\frac{y(t+h)-y(t)}{h}$$

Despeja $y(t+h)$ y usa que $y'=f(t,y)$. Eso es todo el método.`}</Prose>
  <Box kind="key" title="Método de Euler">{r`$$t_{n+1}=t_n+h$$

$$y_{n+1}=y_n+h\,f(t_n,y_n)$$

*Nuevo valor = valor actual + paso × pendiente actual.*`}</Box>
  <EulerJumpStory />
  <Derive title={r`el tamaño del error`} steps={[
    [r`y(t_n+h)=y(t_n)+h\,y'(t_n)+\tfrac{h^2}{2}y''(\xi)`, r`Taylor con residuo: posición, tangente y curvatura.`],
    [r`\text{error local}=\tfrac{h^2}{2}\,y''(\xi)`, r`Euler conserva los dos primeros términos y descarta el tercero. De nuevo, la curvatura es la culpable.`],
    [r`\text{error global}\approx\frac{t_f-t_0}{h}\cdot C\,h^2=C\,(t_f-t_0)\,h`, r`Al sumar los errores de todos los pasos se pierde una potencia de $h$. Esta cuenta omite cómo se propagan, pero acierta en el orden.`],
  ]} />
  <Example area="Cálculo a mano" title="Cuatro pasos de Euler" ask={r`Aproxima $y(2)$ para $y'=y-t^2+1$, $y(0)=0.5$, con $h=0.5$. La solución exacta es $y=(t+1)^2-\frac12e^t$.`}>{r`
**Paso 1.** La pendiente en $(0,\,0.5)$ es $0.5-0+1=1.5$. Avanzamos: $y_1=0.5+0.5\times1.5=1.25$.

**Paso 2.** La pendiente en $(0.5,\,1.25)$ es $1.25-0.25+1=2$. Entonces $y_2=1.25+0.5\times2=2.25$.

**Pasos 3 y 4.** Igual, hasta $y_4=4.4375$. La tabla de abajo tiene todos los valores.

**Error.** $5.3055-4.4375=0.868$. Es grande porque el paso también lo es. Fíjate en cómo aumenta la última columna.`}</Example>
  <StepTable method="euler" />
  <Prose>{r`Ahora experimenta: reduce el paso y observa cómo la poligonal se acerca a la curva.`}</Prose>
  <EulerFigure />
  <Prose>{r`
## Un peligro distinto: la inestabilidad

Podría pensarse que un paso largo solo da resultados imprecisos. A veces es peor: da resultados **absurdos**. Considera $y'=-4y$, cuya solución decae suavemente a cero. Euler produce

$$y_{n+1}=y_n-4h\,y_n=(1-4h)\,y_n$$

En cada paso se multiplica por $1-4h$. Si $h>0.5$, ese factor es menor que $-1$: el método cambia de signo y crece en cada paso. Geométricamente, la tangente es tan larga que cruza el equilibrio y aterriza, del otro lado, más lejos de donde empezó.`}</Prose>
  <StabilityLab />
  <Check q={r`Con $h=0.1$ el error de Euler es $0.08$. ¿Qué paso haría falta para un error cercano a $0.01$?`} options={[
    [r`$h\approx0.0125$`, true, r`El error es proporcional a $h$: para reducirlo 8 veces hay que dividir el paso por 8. Es caro, y motiva los métodos de mayor orden.`],
    [r`$h\approx0.035$`, false, r`Eso correspondería a un método de orden 2, donde $\sqrt8\approx2.8$.`],
    [r`$h\approx0.05$`, false, r`Con la mitad del paso el error solo baja a cerca de $0.04$.`],
  ]} />
  <Box kind="sum">{r`- Euler sigue la tangente durante un paso y vuelve a mirar.
- Cada paso lo deja en una solución vecina.
- Es de orden 1, y puede ser inestable si el paso es largo.`}</Box>
  <Box kind="next">{r`Euler mira una sola vez por paso, y además al principio. ¿Y si miramos también hacia delante?`}</Box>
</>);

export const RungeKutta = () => (<>
  <Box kind="ask">{r`En lugar de dar pasos más cortos, ¿se pueden dar pasos más inteligentes?`}</Box>
  <Prose>{r`
La debilidad de Euler es usar la pendiente del inicio como si valiera para todo el paso. Los métodos de Runge-Kutta gastan unas evaluaciones extra en **explorar** el tramo y después dan un solo paso con una pendiente mejor.

## Primero, dos miradas`}</Prose>
  <MidSlopeStory />
  <Prose>{r`
Con una sola evaluación adicional, el error pasa de orden 1 a orden 2. Es la misma ganancia que obtuvo el punto medio frente al rectángulo izquierdo: medir en el centro cancela el efecto de la inclinación.

## Después, cuatro

Si el punto medio dio orden 2, la regla de Simpson debería inspirar algo de orden 4. Necesita la pendiente al inicio, en el centro y al final. Como no conocemos la solución en esos puntos, hay que estimarlos uno tras otro, y cada estimación usa la anterior.`}</Prose>
  <Rk4Story />
  <Box kind="key" title="Runge-Kutta de orden 4">{r`
$$\begin{aligned}k_1&=f(t_n,\,y_n)\\k_2&=f(t_n+\tfrac h2,\;y_n+\tfrac h2k_1)\\k_3&=f(t_n+\tfrac h2,\;y_n+\tfrac h2k_2)\\k_4&=f(t_n+h,\;y_n+hk_3)\end{aligned}$$

$$y_{n+1}=y_n+\frac h6\,(k_1+2k_2+2k_3+k_4)$$`}</Box>
  <Derive title={r`la relación con Simpson`} steps={[
    [r`y'=g(t)`, r`Supón que la pendiente no depende de $y$.`],
    [r`k_1=g(t_n),\quad k_2=k_3=g(t_n+\tfrac h2),\quad k_4=g(t_n+h)`, r`Las dos miradas centrales coinciden.`],
    [r`y_{n+1}=y_n+\frac h6\left[g(t_n)+4\,g(t_n+\tfrac h2)+g(t_n+h)\right]`, r`Es exactamente la regla de Simpson en un intervalo de ancho $h$ con su punto central.`],
  ]} />
  <Example area="Cálculo a mano" title="El primer paso, completo" ask={r`Para $y'=y-t^2+1$, $y(0)=0.5$, calcula $y_1$ con RK4 y $h=0.5$.`}>{r`
**Inicio.** $k_1=f(0,\,0.5)=1.5$.

**Centro.** $k_2=f(0.25,\;0.5+0.25\times1.5)=f(0.25,\,0.875)=1.8125$.

**Centro, corregido.** $k_3=f(0.25,\;0.5+0.25\times1.8125)=f(0.25,\,0.953125)=1.890625$.

**Final.** $k_4=f(0.5,\;0.5+0.5\times1.890625)=f(0.5,\,1.4453125)=2.1953125$.

**Promedio.**

$$y_1=0.5+\frac{0.5}{6}\,(1.5+3.625+3.78125+2.1953125)=1.425130$$

El valor exacto es $1.425639$. El error es cercano a $0.0005$, mientras que el de Euler en ese mismo paso fue $0.176$.`}</Example>
  <StepTable method="rk4" />
  <SolverLab />
  <Prose>{r`
## ¿Vale la pena el trabajo extra?

RK4 evalúa $f$ cuatro veces por paso, así que la comparación justa es a **igual número de evaluaciones**: RK4 con $n$ pasos frente a Euler con $4n$. Aun así, gana con mucha diferencia en problemas suaves. Duplicar los pasos divide el error de Euler por 2 y el de RK4 por 16.

## Sistemas de ecuaciones

Nada cambia si $y$ es un vector: posición y velocidad, o susceptibles, infectados y recuperados. Las mismas cuatro líneas funcionan componente a componente. Con esa versión simularás una epidemia en el laboratorio.`}</Prose>
  <Box kind="warn">{r`RK4 no es infalible. También se vuelve inestable con pasos demasiado largos, y pierde orden si $f$ tiene saltos. Los programas profesionales ajustan $h$ en cada paso: comparan dos estimaciones y, si difieren demasiado, lo reducen.`}</Box>
  <Check q={r`RK4 con $h=0.2$ tiene un error de $1.6\times10^{-4}$. ¿Cuál esperas con $h=0.1$?`} options={[
    [r`$8\times10^{-5}$`, false, r`Eso sería orden 1.`],
    [r`$1\times10^{-5}$`, true, r`Orden 4: la mitad del paso divide el error por $2^4=16$.`],
    [r`$4\times10^{-5}$`, false, r`Eso sería orden 2.`],
  ]} />
  <Box kind="sum">{r`- Explorar primero y avanzar después.
- RK2 es el punto medio; RK4 es Simpson.
- Al duplicar los pasos, el error de RK4 se divide por 16.`}</Box>
  <Box kind="next">{r`Ya tenemos la geometría, las fórmulas y la computadora. Es hora de usarlas juntas para describir el mundo.`}</Box>
</>);
