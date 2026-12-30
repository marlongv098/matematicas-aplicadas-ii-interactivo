import { Prose } from '../../components/Tex.jsx';
import { Box, Check, Derive, Example, Table } from '../../components/Blocks.jsx';
import { LevelStory, PartialStory, GradStory, TargetLab, StripsStory, PathStory, FluxStory, CriticalStory, LagrangeStory, DescentStory } from '../figs/multi.jsx';

const r = String.raw;

export const Derivadas = () => (<>
  <Box kind="ask">{r`En una ladera, ¿qué significa *la* pendiente, si depende de hacia dónde camines?`}</Box>
  <Prose>{r`
Una **función de dos variables** asigna un número $f(x,y)$ a cada punto de una región del plano, su *dominio*. La temperatura de una placa, la altura de un terreno y la ganancia al vender dos productos son ejemplos. Con tres o más variables la idea es la misma, aunque ya no se pueda dibujar la gráfica.

Antes de derivar hay que saber mirar.`}</Prose>
  <LevelStory />
  <Example area="Técnica" title="Las curvas de un valle alargado" ask={r`Describe las curvas de nivel de $h(x,y)=4x^2+y^2$.`}>{r`
**Plantear.** $4x^2+y^2=c$.

- Si $c<0$, no hay puntos: una suma de cuadrados no es negativa.
- Si $c=0$, solo el origen, el fondo del valle.
- Si $c>0$, una elipse con semiejes $\frac{\sqrt c}{2}$ en $x$ y $\sqrt c$ en $y$.

**Leer el terreno.** Las elipses son más estrechas en $x$, así que en esa dirección las curvas están más juntas y la ladera es más empinada. La superficie es un paraboloide elíptico, ya conocido de 3.1.`}</Example>
  <Prose>{r`
## Derivadas parciales

La derivada de una variable compara un cambio en la salida con un cambio en la entrada. Con dos entradas, la forma más simple de proceder es mover **una y dejar quieta la otra**.`}</Prose>
  <PartialStory />
  <Box kind="key" title="Derivadas parciales">{r`$$\frac{\partial f}{\partial x}(a,b)=\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}{h}$$

$$\frac{\partial f}{\partial y}(a,b)=\lim_{k\to0}\frac{f(a,b+k)-f(a,b)}{k}$$

También se escriben $f_x$ y $f_y$. Se calculan con las reglas de siempre, tratando la otra variable como constante.`}</Box>
  <Example area="Química" title="La presión de un gas" ask={r`Para un mol de gas ideal, $P=\frac{8.314\,T}{V}$, con $P$ en kPa, $T$ en kelvin y $V$ en litros. Halla e interpreta las derivadas parciales en $T=300$ y $V=25$.`}>{r`
**Valor.** $P=\frac{8.314\cdot300}{25}\approx99.8$ kPa.

**Respecto a $T$**, con el volumen fijo:

$$\frac{\partial P}{\partial T}=\frac{8.314}{V}\approx0.333\ \text{kPa/K}$$

Cada kelvin adicional sube la presión un tercio de kilopascal.

**Respecto a $V$**, con la temperatura fija:

$$\frac{\partial P}{\partial V}=-\frac{8.314\,T}{V^2}\approx-3.99\ \text{kPa/L}$$

Es negativa: al expandirse, la presión baja. Las unidades de cada parcial son diferentes, y no tiene sentido compararlas directamente.`}</Example>
  <Prose>{r`
## El plano tangente

En una variable, al acercarse a un punto la curva se confunde con su recta tangente. En dos, la superficie se confunde con un plano:

$$L(x,y)=f(a,b)+f_x(a,b)\,(x-a)+f_y(a,b)\,(y-b)$$

Un vector perpendicular a ese plano es $(f_x,\,f_y,\,-1)$.`}</Prose>
  <Box kind="warn">{r`Que existan las dos parciales **no garantiza** que haya plano tangente. Solo dicen lo que ocurre en dos direcciones. La función es **diferenciable** cuando el error de la aproximación, dividido por la distancia al punto, tiende a cero desde *cualquier* dirección. Basta con que las parciales sean continuas cerca del punto.`}</Box>
  <TargetLab />
  <Prose>{r`
La superficie es $f(x,y)=\frac{xy}{x^2+y^2}$, con $f(0,0)=0$. Sobre los ejes vale cero, así que en el origen $f_x=f_y=0$. Pero en cualquier otra dirección hay un salto. Ningún plano se ajusta ahí.

## El gradiente

Con las dos parciales ya podemos calcular la pendiente en cualquier dirección.`}</Prose>
  <GradStory />
  <Box kind="key" title="Gradiente y derivada direccional">{r`$$\nabla f=\left(\frac{\partial f}{\partial x},\,\frac{\partial f}{\partial y}\right)\qquad D_{\mathbf u}f=\nabla f\cdot\mathbf u\quad(\|\mathbf u\|=1)$$

- Apunta en la dirección de máximo crecimiento.
- Su longitud es la pendiente en esa dirección.
- Es perpendicular a la curva de nivel que pasa por el punto.`}</Box>
  <Derive title={r`por qué el gradiente es perpendicular a las curvas de nivel`} steps={[
    [r`f\big(x(t),y(t)\big)=c`, r`Recorremos una curva de nivel. La función no cambia mientras avanzamos.`],
    [r`\frac{d}{dt}f\big(x(t),y(t)\big)=0`, r`La derivada de una constante es cero.`],
    [r`\frac{\partial f}{\partial x}x'(t)+\frac{\partial f}{\partial y}y'(t)=0`, r`Es la **regla de la cadena**: se suma el efecto de cada variable. La estudiaremos en 3.4.2.`],
    [r`\nabla f\cdot(x',y')=0`, r`$(x',y')$ es la dirección en que avanzamos, tangente a la curva. El producto punto cero significa perpendicular.`],
  ]} />
  <Example area="Técnica" title="Todo junto en un punto" ask={r`Para $h(x,y)=4x^2+y^2$ en $(1,2)$, halla el plano tangente, la dirección de máxima subida y la pendiente en la dirección $(1,1)$.`}>{r`
**Parciales.** $h_x=8x$ y $h_y=2y$. En $(1,2)$, $\nabla h=(8,4)$ y $h=8$.

**Plano tangente.**

$$z=8+8(x-1)+4(y-2)=8x+4y-8$$

**Máxima subida.** En la dirección $(8,4)$, o lo que es igual, $(2,1)$. La pendiente ahí es $\sqrt{80}\approx8.94$.

**En la dirección $(1,1)$.** Primero hay que hacerla unitaria: $\mathbf u=\frac{1}{\sqrt2}(1,1)$.

$$D_{\mathbf u}h=\frac{8+4}{\sqrt2}\approx8.49$$

Es menor que la máxima, como debe ser. Olvidar la normalización habría dado 12, una pendiente imposible.`}</Example>
  <Prose>{r`
## Derivar dos veces

Cada parcial es también una función de dos variables y se puede volver a derivar. Las cuatro segundas derivadas se ordenan en la **matriz hessiana**:

$$H=\begin{pmatrix}f_{xx}&f_{xy}\\f_{yx}&f_{yy}\end{pmatrix}$$

$f_{xx}$ y $f_{yy}$ miden la curvatura en cada eje. $f_{xy}$ mide cuánto cambia la pendiente en $x$ al moverse en $y$: la **torsión** de la superficie. Si son continuas, $f_{xy}=f_{yx}$, y la hessiana es simétrica.`}</Prose>
  <Check q={r`En un mapa, estás en una curva de nivel y la siguiente, más alta, está justo al norte. ¿Hacia dónde apunta el gradiente?`} options={[
    [r`Al este, a lo largo de la curva`, false, r`A lo largo de la curva la altura no cambia. El gradiente es perpendicular a ella.`],
    [r`Al norte`, true, r`Es perpendicular a la curva y apunta hacia las alturas mayores.`],
    [r`Al sur`, false, r`Esa es la dirección de máxima bajada, $-\nabla f$.`],
  ]} />
  <Box kind="sum">{r`- Una parcial mueve una variable y congela las demás.
- El plano tangente reúne las dos parciales en una aproximación lineal.
- El gradiente apunta cuesta arriba, en perpendicular a las curvas de nivel.`}</Box>
  <Box kind="next">{r`Con un plano que aproxima y una flecha que indica la subida, se puede estimar, seguir, y sobre todo, decidir.`}</Box>
</>);

export const AplicacionesDer = ({ index }) => (<>
  <Box kind="ask">{r`¿Qué se gana al saber cómo responde un resultado a cada una de sus causas?`}</Box>
  <Prose>{r`
Todo lo que sigue sale de dos imágenes. En la primera, la superficie se reemplaza por su **plano tangente**, y sirve para estimar cambios. En la segunda, el **gradiente** señala una dirección, y sirve para saber hacia dónde fluye algo o hacia dónde conviene moverse.`}</Prose>
  <Table head={['Pregunta', 'Herramienta', 'Sección']} rows={[
    ['¿Cuánto error arrastra el resultado?', r`$df=f_x\,dx+f_y\,dy$`, '3.4.1 Aproximación y errores'],
    ['¿A qué ritmo cambia, si todo cambia a la vez?', r`$\frac{df}{dt}=\nabla f\cdot\mathbf v$`, '3.4.2 Regla de la cadena'],
    ['¿Hacia dónde fluye?', r`$\mathbf q=-\kappa\,\nabla T$`, '3.4.3 Calor y difusión'],
    ['¿Cuál es el mejor valor posible?', r`$\nabla f=\mathbf 0$`, '3.4.4 Máximos y mínimos'],
    ['¿Y si hay un presupuesto?', r`$\nabla f=\lambda\nabla g$`, '3.4.5 Restricciones'],
    ['¿Y si no se puede despejar?', r`$\mathbf x\leftarrow\mathbf x-\eta\nabla f$`, '3.4.6 Descenso por gradiente'],
  ]} />
  {index}
</>);

export const Errores = () => (<>
  <Box kind="ask">{r`Si mides el radio de un tanque con un 1 % de error y su altura con otro 1 %, ¿qué tan confiable es el volumen que calculas?`}</Box>
  <Prose>{r`
Ninguna medición es exacta. Cuando un resultado se calcula a partir de varias, los errores se combinan. El plano tangente dice cómo: cada error se multiplica por la derivada parcial correspondiente, y se suman.`}</Prose>
  <StripsStory />
  <Box kind="key" title="Diferencial total">{r`$$\Delta f\approx df=\frac{\partial f}{\partial x}\,dx+\frac{\partial f}{\partial y}\,dy$$

Para acotar el error máximo se toman valores absolutos:

$$|\Delta f|\lesssim|f_x|\,|dx|+|f_y|\,|dy|$$`}</Box>
  <Example area="Ingeniería Química" title="El volumen de un tanque" ask={r`Un tanque cilíndrico mide $r=10\pm0.1$ dm y $h=20\pm0.2$ dm. Estima el volumen y su error máximo.`}>{r`
**Volumen.** $V=\pi r^2h=2000\pi\approx6283$ dm³.

**Parciales.** $V_r=2\pi rh=400\pi$ y $V_h=\pi r^2=100\pi$.

$$dV=400\pi(0.1)+100\pi(0.2)=60\pi\approx188.5\ \text{dm}^3$$

**Error relativo.** $\frac{60\pi}{2000\pi}=3\,\%$.

**De dónde sale el 3.** Los dos datos tienen un 1 % de error. El radio está al cuadrado y contribuye **dos veces**; la altura, una: $2(1\,\%)+1\,\%$. Si quieres mejorar el resultado, mide mejor el radio.`}</Example>
  <Derive title={r`la regla de los exponentes`} steps={[
    [r`f=C\,x^m\,y^n`, r`Muchas fórmulas de ciencias son productos de potencias.`],
    [r`\ln f=\ln C+m\ln x+n\ln y`, r`El logaritmo convierte los productos en sumas.`],
    [r`\frac{df}{f}=m\,\frac{dx}{x}+n\,\frac{dy}{y}`, r`Se toma el diferencial. Los errores **relativos** se suman, multiplicados por su exponente.`],
  ]} />
  <Example area="Física" title="Medir la gravedad con un péndulo" ask={r`Con un péndulo, $g=\frac{4\pi^2L}{T^2}$. Se midió $L=1.000\pm0.002$ m y $T=2.01\pm0.01$ s. Halla $g$ y su error. ¿Qué medida conviene mejorar?`}>{r`
**Valor.** $g=\frac{4\pi^2}{2.01^2}\approx9.77$ m/s².

**Error relativo.** Con la regla de los exponentes, $L$ aporta $0.2\,\%$ y $T$, $2\times0.50\,\%$. En total, cerca del $1.2\,\%$: $\pm0.12$ m/s².

**Decisión.** El tiempo causa cinco veces más error que la longitud. Medir 20 oscilaciones y dividir por 20 reduce el error de $T$ veinte veces, sin comprar ningún instrumento.`}</Example>
  <Example area="Técnica" title="Una raíz sin calculadora" ask={r`Estima $\sqrt{4.02^2+2.99^2}$.`}>{r`
**Punto cómodo.** $f(x,y)=\sqrt{x^2+y^2}$ vale 5 en $(4,3)$.

**Parciales.** $f_x=\frac xf=0.8$ y $f_y=\frac yf=0.6$.

$$f\approx5+0.8(0.02)+0.6(-0.01)=5.010$$

El valor real es $5.01004$. El plano tangente acertó en cuatro cifras.`}</Example>
  <Check q={r`La potencia en una resistencia es $P=I^2R$. Si $I$ tiene un error del 2 % y $R$, del 1 %, ¿cuál es el error máximo de $P$?`} options={[
    [r`$3\,\%$`, false, r`Falta contar el exponente de $I$.`],
    [r`$5\,\%$`, true, r`$2\times2\,\%+1\,\%$.`],
    [r`$4\,\%$`, false, r`Eso sería solo el aporte de la corriente.`],
  ]} />
  <Box kind="warn">{r`Sumar valores absolutos da el **peor caso**. Si los errores son independientes y aleatorios, es raro que todos empujen hacia el mismo lado, y en estadística se combinan como los lados de un triángulo rectángulo: $\sqrt{e_1^2+e_2^2}$.`}</Box>
  <Box kind="sum">{r`- El diferencial es el cambio medido sobre el plano tangente.
- Cada parcial dice qué tan sensible es el resultado a cada dato.
- En productos de potencias, los errores relativos se multiplican por el exponente y se suman.`}</Box>
  <Box kind="next">{r`Los $dx$ y $dy$ eran errores. Si en su lugar son cambios que ocurren con el tiempo, la misma fórmula dice a qué velocidad cambia el resultado.`}</Box>
</>);

export const Cadena = () => (<>
  <Box kind="ask">{r`Un gas se calienta y se comprime al mismo tiempo. ¿Qué tan rápido sube la presión?`}</Box>
  <Prose>{r`
En la vida real, las variables rara vez esperan su turno. Cambian todas a la vez, y el resultado siente la suma de sus efectos.`}</Prose>
  <PathStory />
  <Box kind="key" title="Regla de la cadena">{r`$$\frac{d}{dt}f\big(x(t),y(t)\big)=\frac{\partial f}{\partial x}\frac{dx}{dt}+\frac{\partial f}{\partial y}\frac{dy}{dt}=\nabla f\cdot\mathbf v$$

Con $n$ variables hay $n$ sumandos, uno por cada camino por el que $t$ influye en $f$.`}</Box>
  <Derive title={r`del plano tangente a la regla de la cadena`} steps={[
    [r`\Delta f\approx f_x\,\Delta x+f_y\,\Delta y`, r`Durante un instante $\Delta t$, la función cambia como su plano tangente.`],
    [r`\frac{\Delta f}{\Delta t}\approx f_x\,\frac{\Delta x}{\Delta t}+f_y\,\frac{\Delta y}{\Delta t}`, r`Se divide por $\Delta t$.`],
    [r`\frac{df}{dt}=f_x\,\frac{dx}{dt}+f_y\,\frac{dy}{dt}`, r`Cuando $\Delta t\to0$ la aproximación se vuelve exacta, siempre que $f$ sea diferenciable.`],
  ]} />
  <Example area="Ingeniería Química" title="Calentar y comprimir" ask={r`Un mol de gas está a 300 K en 25 L. La temperatura sube 2 K/min y el volumen baja 0.5 L/min. ¿A qué ritmo cambia la presión?`}>{r`
En 3.3 obtuvimos $P_T\approx0.333$ kPa/K y $P_V\approx-3.99$ kPa/L.

$$\frac{dP}{dt}=0.333(2)+(-3.99)(-0.5)$$

$$\approx0.67+2.00=2.66\ \text{kPa/min}$$

**Leer los sumandos.** Los dos efectos empujan en el mismo sentido, pero tres cuartas partes del aumento se deben a la compresión. La regla no solo da el total: reparte la responsabilidad.`}</Example>
  <Example area="Biología" title="Cuánta madera gana un árbol" ask={r`El tronco de un árbol se modela como un cono de 20 cm de radio y 12 m de altura. Este año el radio crece 0.4 cm y la altura, 30 cm. ¿Cuánto aumenta el volumen?`}>{r`
$V=\frac{\pi}{3}r^2h$, con $h=1200$ cm.

$$\frac{dV}{dt}=\frac\pi3\left(2rh\,\frac{dr}{dt}+r^2\,\frac{dh}{dt}\right)$$

$$=\frac\pi3\big(2\cdot20\cdot1200\cdot0.4+400\cdot30\big)$$

$$=\frac\pi3(19\,200+12\,000)\approx32\,700\ \text{cm}^3$$

Unos 33 litros en el año. El engrosamiento, casi invisible, aporta más madera que los 30 cm de altura.`}</Example>
  <Prose>{r`
## Derivar sin despejar

Si una ecuación $F(x,y)=0$ relaciona dos variables, la regla de la cadena da la pendiente de la curva sin tener que despejar $y$. A lo largo de la curva $F$ no cambia, y entonces $F_x+F_y\,y'=0$:

$$\frac{dy}{dx}=-\frac{F_x}{F_y}$$

En la elipse $x^2+4y^2=8$, en el punto $(2,1)$, la pendiente es $-\frac{2x}{8y}=-\frac12$.`}</Prose>
  <Check q={r`Un ciclista pasa por un punto donde $\nabla h=(0.1,0)$, con el eje $x$ hacia el este. Si pedalea hacia el norte a 5 m/s, ¿a qué ritmo cambia su altura?`} options={[
    [r`$0.5$ m/s`, false, r`Eso ocurriría si fuera hacia el este, en la dirección del gradiente.`],
    [r`$0$ m/s`, true, r`$\nabla h\cdot\mathbf v=(0.1,0)\cdot(0,5)=0$. Va por una curva de nivel.`],
    [r`$-0.5$ m/s`, false, r`Así bajaría si pedaleara hacia el oeste.`],
  ]} />
  <Box kind="sum">{r`- Hay un sumando por cada variable que cambia.
- El ritmo de cambio a lo largo de un camino es $\nabla f\cdot\mathbf v$.
- Si el camino es perpendicular al gradiente, el valor no cambia.`}</Box>
  <Box kind="next">{r`El sensor recorría un camino elegido por nosotros. El calor elige el suyo.`}</Box>
</>);

export const Calor = () => (<>
  <Box kind="ask">{r`Una barra se calienta por un extremo. ¿Cómo «sabe» el calor hacia dónde ir?`}</Box>
  <Prose>{r`
No lo sabe. En cada punto, las partículas más agitadas empujan a sus vecinas, y el resultado neto es que la energía pasa de donde hay más a donde hay menos. El gradiente apunta hacia donde la temperatura aumenta; el calor va en sentido contrario.`}</Prose>
  <FluxStory />
  <Box kind="key" title="Leyes de flujo">{r`$$\textbf{Fourier (calor):}\quad\mathbf q=-\kappa\,\nabla T$$

$$\textbf{Fick (sustancias):}\quad\mathbf J=-D\,\nabla C$$

El flujo es cuánto atraviesa cada metro cuadrado en cada segundo. Las dos leyes son la misma frase: *se fluye cuesta abajo, y más rápido donde hay más pendiente*.`}</Box>
  <Example area="Ingeniería en Energía" title="Una placa de cobre" ask={r`La temperatura de una placa de cobre es $T=80-2x^2-y^2$ °C, con $x$, $y$ en centímetros. Halla la dirección y la intensidad del flujo de calor en $(3,2)$. La conductividad es $\kappa=400$ W/(m·K).`}>{r`
**Gradiente.** $\nabla T=(-4x,-2y)=(-12,-4)$ °C/cm.

**Dirección.** $-\nabla T=(12,4)$, es decir, hacia $(3,1)$. Se aleja del centro, que es la zona más caliente. No apunta exactamente en línea recta desde el centro, $(3,2)$, porque la placa se enfría más deprisa en $x$.

**Intensidad.** $\|\nabla T\|=\sqrt{160}\approx12.6$ °C/cm $=1265$ °C/m:

$$q=400\cdot1265\approx5.1\times10^5\ \text{W/m}^2$$

**Cuidado con las unidades.** Los centímetros se convierten a metros antes de multiplicar por $\kappa$.`}</Example>
  <Example area="Biología" title="Una bacteria que busca alimento" ask={r`La concentración de un nutriente es $C=100\,e^{-(x^2+y^2)/50}$, con $x$, $y$ en milímetros. Una bacteria en $(5,5)$ se orienta hacia donde la concentración aumenta más rápido. ¿Hacia dónde va?`}>{r`
**Concentración.** $C(5,5)=100e^{-1}\approx36.8$.

**Gradiente.** $C_x=-\frac{2x}{50}C=-0.2(36.8)\approx-7.36$, y lo mismo para $y$:

$$\nabla C\approx(-7.36,-7.36)$$

**Dirección.** Hacia $(-1,-1)$, en línea recta al origen, donde está la fuente.

**Dos movimientos opuestos.** El nutriente se difunde en la dirección $-\nabla C$, alejándose. La bacteria sube por $+\nabla C$. A este comportamiento se le llama *quimiotaxis*.`}</Example>
  <Prose>{r`
## Una ventana

En una pared delgada la temperatura cambia solo en una dirección, y el gradiente es *diferencia entre espesor*. Un vidrio de 4 mm con $\kappa=0.8$ y 10 °C de diferencia entre sus dos caras deja pasar $0.8\cdot\frac{10}{0.004}=2000$ W por metro cuadrado. En una ventana real la diferencia entre las caras del vidrio es mucho menor, porque el aire en contacto con ellas también aísla. El doble vidrio añade una capa de aire, con $\kappa\approx0.025$, y reduce muchísimo ese flujo.`}</Prose>
  <Check q={r`En un punto de una placa, $\nabla T=\mathbf 0$. ¿Qué se puede asegurar?`} options={[
    [r`Que la placa está fría`, false, r`El gradiente no informa sobre la temperatura, sino sobre cómo cambia.`],
    [r`Que por ese punto no fluye calor en ese instante`, true, r`Sin pendiente no hay flujo. Puede ser el punto más caliente, el más frío o una silla.`],
    [r`Que toda la placa tiene la misma temperatura`, false, r`Para eso el gradiente tendría que ser cero en todas partes.`],
  ]} />
  <Box kind="sum">{r`- Calor y sustancias fluyen en la dirección $-\nabla$.
- El flujo cruza las isotermas en ángulo recto.
- Isotermas juntas significan flujo intenso.`}</Box>
  <Box kind="next">{r`Donde el gradiente es cero, nada empuja hacia ningún lado. Esos puntos tranquilos son los que se buscan al optimizar.`}</Box>
</>);

export const Extremos = () => (<>
  <Box kind="ask">{r`Vendes dos productos que compiten entre sí. ¿Qué cantidades dan la mayor ganancia?`}</Box>
  <Prose>{r`
En la cima de una montaña no se puede subir más en ninguna dirección. Si el gradiente no fuera cero, bastaría seguirlo para seguir subiendo. Por tanto, en un máximo o en un mínimo interior,

$$\nabla f=\mathbf 0$$

Los puntos que lo cumplen se llaman **críticos**. Pero la condición es necesaria, no suficiente: hay otra manera de ser horizontal.`}</Prose>
  <CriticalStory />
  <Derive title={r`de dónde sale $ab-c^2$`} steps={[
    [r`ax^2+2cxy+by^2=a\left(x+\frac cay\right)^2+\frac{ab-c^2}{a}\,y^2`, r`Se completa el cuadrado en $x$, con $a\neq0$.`],
    [r`ab-c^2>0`, r`Los dos cuadrados tienen el signo de $a$: la superficie se curva siempre hacia el mismo lado.`],
    [r`ab-c^2<0`, r`Los cuadrados tienen signos opuestos: sube en una dirección y baja en otra. Es una silla.`],
    [r`a=\tfrac12f_{xx},\quad b=\tfrac12f_{yy},\quad c=\tfrac12f_{xy}`, r`Cerca de un punto crítico, toda función suave se parece a esta forma. Los coeficientes son las segundas derivadas divididas por 2.`],
  ]} />
  <Box kind="key" title="Criterio de la segunda derivada">{r`En un punto crítico, sea $D=\det H=f_{xx}f_{yy}-f_{xy}^2$.

- $D>0$ y $f_{xx}>0$: **mínimo** local.
- $D>0$ y $f_{xx}<0$: **máximo** local.
- $D<0$: **punto de silla**.
- $D=0$: el criterio no decide.`}</Box>
  <Prose>{r`
El determinante aparece otra vez como resumen de una matriz. En el lenguaje de 2.4.5: los valores propios de $H$ son las curvaturas en las dos direcciones principales, y $D$ es su producto. Si tienen el mismo signo, es una cima o un valle; si no, una silla.`}</Prose>
  <Example area="Ingeniería Industrial" title="Dos productos que compiten" ask={r`La ganancia por vender $x$ e $y$ unidades es $G=50x+60y-x^2-xy-2y^2$. Halla el máximo.`}>{r`
**Punto crítico.**

$$G_x=50-2x-y=0$$

$$G_y=60-x-4y=0$$

Es un sistema lineal, como los de 2.4.1: $x=20$, $y=10$.

**Clasificar.** $G_{xx}=-2$, $G_{yy}=-4$, $G_{xy}=-1$:

$$D=(-2)(-4)-(-1)^2=7>0,\qquad G_{xx}<0$$

Es un máximo, con $G(20,10)=800$.

**El término $-xy$** describe la competencia: cada unidad de un producto reduce lo que se gana con el otro. Si se ignorara, se fabricarían $25$ y $15$, y la ganancia real sería $700$.`}</Example>
  <Example area="Ingeniería Industrial" title="La caja con menos cartón" ask={r`Diseña una caja rectangular sin tapa con un volumen de 32 dm³ que use el menor material posible.`}>{r`
**Función.** Con base $x$ por $y$ y altura $z=\frac{32}{xy}$, el área es

$$A=xy+2xz+2yz=xy+\frac{64}{y}+\frac{64}{x}$$

**Punto crítico.**

$$A_x=y-\frac{64}{x^2}=0,\qquad A_y=x-\frac{64}{y^2}=0$$

De la primera, $y=\frac{64}{x^2}$. Al sustituir en la segunda resulta $x^3=64$: $x=y=4$ y $z=2$.

**Clasificar.** $A_{xx}=\frac{128}{x^3}=2$, $A_{yy}=2$, $A_{xy}=1$: $D=3>0$. Es un mínimo, con $48$ dm².

**La forma.** Base cuadrada y la mitad de altura. Dos de estas cajas, boca con boca, forman un cubo.`}</Example>
  <Box kind="warn">{r`El criterio es **local**. Para asegurar que un máximo es el mayor de todos hay que mirar también los bordes del dominio, o comprobar que la función baja sin límite al alejarse.`}</Box>
  <Check q={r`$f(x,y)=x^2+4xy+y^2$ tiene un punto crítico en el origen. ¿De qué tipo es?`} options={[
    [r`Mínimo, porque $f_{xx}$ y $f_{yy}$ son positivas`, false, r`Eso solo describe los ejes. Prueba con $(1,-1)$: $f=1-4+1=-2$, por debajo de cero.`],
    [r`Silla`, true, r`$D=2\cdot2-4^2=-12<0$. El término cruzado domina.`],
    [r`Máximo`, false, r`Sobre el eje $x$, $f=x^2$ aumenta.`],
  ]} />
  <Box kind="sum">{r`- En un extremo interior, el gradiente es cero.
- La hessiana distingue cimas, valles y sillas.
- No basta mirar los ejes: el término cruzado puede cambiarlo todo.`}</Box>
  <Box kind="next">{r`En la caja, el volumen estaba fijado y pudimos despejar una variable. Muchas veces no se puede. Hay una manera más elegante de tratar las restricciones.`}</Box>
</>);

export const Restricciones = () => (<>
  <Box kind="ask">{r`¿Cuál es la mejor decisión cuando el dinero, el tiempo o el material son limitados?`}</Box>
  <Prose>{r`
Casi ningún problema real permite elegir libremente. Hay un presupuesto, una capacidad, un volumen que cumplir. Ya no buscamos la cima de la montaña, sino el punto más alto **de un sendero** que la recorre.`}</Prose>
  <LagrangeStory />
  <Box kind="key" title="Multiplicadores de Lagrange">{r`Los candidatos a máximo o mínimo de $f$ sobre la curva $g(x,y)=k$ cumplen

$$\nabla f=\lambda\,\nabla g,\qquad g(x,y)=k$$

siempre que $\nabla g\neq\mathbf 0$. Son tres ecuaciones con tres incógnitas: $x$, $y$ y $\lambda$.`}</Box>
  <Derive title={r`por qué los gradientes se alinean`} steps={[
    [r`h(t)=f\big(x(t),y(t)\big)`, r`Recorremos la restricción y anotamos los valores de $f$. Es una función de una sola variable.`],
    [r`h'(t)=\nabla f\cdot\mathbf v=0`, r`En el máximo su derivada es cero. Por la regla de la cadena, $\nabla f$ es perpendicular al camino. Es lo que le ocurría al sensor de 3.4.2.`],
    [r`\nabla g\cdot\mathbf v=0`, r`El camino es una curva de nivel de $g$, así que $\nabla g$ también le es perpendicular.`],
    [r`\nabla f=\lambda\,\nabla g`, r`En el plano, dos vectores perpendiculares a la misma dirección son paralelos.`],
  ]} />
  <Example area="Técnica" title="El punto de una recta más cercano al origen" ask={r`Minimiza $f=x^2+y^2$ con la condición $x+y=1$.`}>{r`
**Gradientes.** $\nabla f=(2x,2y)$ y $\nabla g=(1,1)$.

$$2x=\lambda,\qquad2y=\lambda,\qquad x+y=1$$

Las dos primeras dan $x=y$, y la tercera, $x=y=\frac12$. El mínimo es $f=\frac12$.

**Geometría.** Las curvas de nivel son circunferencias que crecen desde el origen. La primera que toca la recta lo hace en ese punto, y la toca de manera tangente. Es la proyección de 2.2.2.

**Con desigualdad.** Si la condición es $x+y\ge1$, el resultado no cambia, porque el origen queda fuera de lo permitido. Si es $x+y\le1$, el origen es válido y el mínimo es $0$: la restricción **no actúa**. Conviene comprobar siempre que la respuesta de un programa cumple las condiciones.`}</Example>
  <Example area="Ingeniería Industrial" title="La lata más económica" ask={r`¿Qué proporciones debe tener una lata cilíndrica de 355 cm³ para usar el mínimo de aluminio?`}>{r`
Minimizar $S=2\pi r^2+2\pi rh$ con $V=\pi r^2h=355$.

$$4\pi r+2\pi h=\lambda\,2\pi rh,\qquad2\pi r=\lambda\,\pi r^2$$

De la segunda, $\lambda=\frac2r$. En la primera: $4\pi r+2\pi h=4\pi h$, es decir,

$$h=2r$$

**Medidas.** $2\pi r^3=355$ da $r\approx3.84$ cm y $h\approx7.67$ cm. Vista de lado, la lata ideal es un cuadrado.

**¿Por qué las latas reales son más altas?** Porque el modelo ignora cosas: las tapas son más gruesas, los discos se recortan con desperdicio y la lata debe caber en la mano. Cada una se puede añadir a la función, y el método sigue siendo el mismo.`}</Example>
  <Prose>{r`
## Qué significa $\lambda$

No es solo una incógnita auxiliar. Mide cuánto mejoraría el óptimo si la restricción se aflojara un poco. En la figura, con un presupuesto de 8 la producción máxima es 8 y $\lambda=2$: cada unidad adicional de presupuesto permitiría producir unas 2 unidades más. En economía se llama **precio sombra**, y dice cuánto vale la pena pagar por un recurso.`}</Prose>
  <Check q={r`En un problema de producción, $\lambda=0.3$ para las horas de máquina. Alquilar una hora más cuesta lo mismo que ganan 0.5 unidades. ¿Conviene?`} options={[
    [r`Sí`, false, r`Se ganarían unas 0.3 unidades y se pagarían 0.5.`],
    [r`No`, true, r`Una hora más solo aporta unas 0.3 unidades. $\lambda$ es el precio máximo razonable.`],
    [r`Falta información`, false, r`Para un cambio pequeño, $\lambda$ contiene justo lo que se necesita.`],
  ]} />
  <Box kind="sum">{r`- En el óptimo, la curva de nivel y la restricción son tangentes.
- Eso equivale a que sus gradientes estén alineados.
- $\lambda$ es el valor de aflojar la restricción en una unidad.`}</Box>
  <Box kind="next">{r`En todos los ejemplos pudimos resolver las ecuaciones. Un modelo de inteligencia artificial tiene millones de variables y ninguna fórmula. Se resuelve caminando.`}</Box>
</>);

export const Descenso = () => (<>
  <Box kind="ask">{r`¿Cómo «aprende» una máquina? ¿Qué está haciendo exactamente cuando se entrena?`}</Box>
  <Prose>{r`
Está bajando una montaña. Se define una función que mide el error del modelo, con una variable por cada parámetro, y se busca el punto más bajo. Con millones de variables no hay forma de despejar $\nabla f=\mathbf 0$, pero sí de calcular el gradiente en un punto y dar un paso en sentido contrario.`}</Prose>
  <DescentStory />
  <Box kind="key" title="Descenso por gradiente">{r`$$\mathbf x_{k+1}=\mathbf x_k-\eta\,\nabla f(\mathbf x_k)$$

El número $\eta$ se llama **tasa de aprendizaje**. Se repite hasta que el gradiente sea casi cero.`}</Box>
  <Example area="Ingeniería de Sistemas" title="Dos pasos a mano" ask={r`Aplica dos pasos a $h(x,y)=4x^2+y^2$ desde $(1,2)$ con $\eta=0.1$.`}>{r`
**Primer paso.** $\nabla h(1,2)=(8,4)$:

$$(1,2)-0.1(8,4)=(0.2,\,1.6)$$

La altura baja de $8$ a $2.72$.

**Segundo paso.** $\nabla h(0.2,1.6)=(1.6,3.2)$:

$$(0.2,1.6)-0.1(1.6,3.2)=(0.04,\,1.28)$$

La altura baja a $1.64$.

**Observa.** $x$ casi ha llegado a cero, mientras $y$ avanza despacio. En un valle alargado, el paso que conviene en una dirección es demasiado corto en la otra.`}</Example>
  <Derive title={r`hasta dónde puede llegar $\eta$`} steps={[
    [r`f(x)=\tfrac12\,m\,x^2`, r`Cerca del mínimo, y en cada dirección principal, la función se parece a una parábola con curvatura $m$.`],
    [r`x_{k+1}=x_k-\eta\,m\,x_k=(1-\eta m)\,x_k`, r`Cada paso multiplica la distancia al mínimo por un factor fijo.`],
    [r`|1-\eta m|<1\;\Rightarrow\;\eta<\frac2m`, r`Para que el factor reduzca. La dirección más curva es la que manda: en $h$, $m=8$ y $\eta<0.25$.`],
  ]} />
  <Prose>{r`
## Ajustar un modelo es descender

En 2.4.6 ajustamos una recta resolviendo $A^TA\,\mathbf w=A^T\mathbf y$. También se puede descender por la función de error $E(\mathbf w)=\|\mathbf y-A\mathbf w\|^2$, cuyo gradiente es

$$\nabla E=-2A^T(\mathbf y-A\mathbf w)$$

Con dos parámetros es más rápido resolver el sistema. Con millones, o cuando el modelo no es lineal, descender es el único camino practicable. Las redes neuronales se entrenan así, y el algoritmo que calcula el gradiente, la *retropropagación*, es la regla de la cadena de 3.4.2 aplicada capa por capa.

## Otros caminos

El gradiente solo informa sobre la pendiente. El **método de Newton** usa además la curvatura, es decir, la hessiana:

$$\mathbf x_{k+1}=\mathbf x_k-H^{-1}\,\nabla f(\mathbf x_k)$$

En $h=4x^2+y^2$ llega al mínimo en un solo paso, porque la función es exactamente cuadrática.`}</Prose>
  <Table head={['Método', 'Qué necesita', 'Ventaja', 'Inconveniente']} rows={[
    ['Descenso por gradiente', r`$\nabla f$`, 'sencillo, sirve con millones de variables', 'lento en valles alargados'],
    ['Newton', r`$\nabla f$ y $H$`, 'muy rápido cerca del mínimo', r`calcular e invertir $H$ es caro`],
    ['Cuasi-Newton (BFGS)', r`$\nabla f$`, r`estima $H$ sobre la marcha`, 'guarda una matriz grande'],
  ]} />
  <Box kind="warn">{r`Bajar siempre no garantiza llegar al punto más bajo. El método se detiene en cualquier hondonada: un **mínimo local**. Probar varios puntos de partida es una defensa sencilla.`}</Box>
  <Check q={r`Durante un entrenamiento, el error crece en cada paso hasta hacerse enorme. ¿Qué es lo primero que hay que probar?`} options={[
    [r`Dar más pasos`, false, r`Si diverge, más pasos lo alejan todavía más.`],
    [r`Reducir la tasa de aprendizaje`, true, r`El factor $|1-\eta m|$ superó 1. Un paso más corto lo devuelve al rango estable.`],
    [r`Aumentar la tasa de aprendizaje`, false, r`Empeoraría el rebote.`],
  ]} />
  <Box kind="sum">{r`- Descender es dar pasos en la dirección $-\nabla f$.
- El paso debe ser menor que $2/m$, donde $m$ es la mayor curvatura.
- Entrenar un modelo es minimizar un error, y la regla de la cadena hace posible calcular el gradiente.`}</Box>
  <Box kind="next" title="Cierre del capítulo">{r`El plano tangente permitió estimar y el gradiente, orientarse. En esta última sección se cruzan los tres capítulos: el método de Euler, los mínimos cuadrados y el gradiente son, vistos de cerca, la misma idea de avanzar poco a poco siguiendo una dirección.`}</Box>
</>);
