import { Prose } from '../../components/Tex.jsx';
import { Box, Check, Derive, Example, Table } from '../../components/Blocks.jsx';
import { QuadratureFigure } from '../figures.jsx';
import { QuadOrderLab, MidTangentStory, ConcavityStory, SimpsonStory, BellTable, RulesTable } from '../figs/quad.jsx';

const r = String.raw;

export const Cuadratura = () => (<>
  <Box kind="ask">{r`¿Cómo se mide un área cuando no hay fórmula, o cuando solo se tienen unos cuantos datos de un sensor?`}</Box>
  <Prose>{r`
Hay dos situaciones en las que el teorema fundamental no ayuda en la práctica. La primera es que la antiderivada no se pueda escribir con funciones elementales, como ocurre con $e^{-x^2}$ o $\frac{\operatorname{sen}x}{x}$. La segunda es más común en ingeniería: no hay fórmula para $f$, solo mediciones cada cierto tiempo.

La salida es volver al origen de la integral: cortar en franjas y sumar. La pregunta interesante es **qué techo ponerle a cada franja**.

## Tres techos

Parte $[a,b]$ en $n$ franjas de ancho $\Delta x=\frac{b-a}{n}$, con nodos $x_i=a+i\,\Delta x$. Sobre cada franja sustituimos la curva por una figura que sí sepamos medir:

- un techo **horizontal**, a la altura del centro: *punto medio*;
- un techo **inclinado**, que une los extremos: *trapecio*;
- un techo **curvo**, una parábola sobre cada par de franjas: *Simpson*.

Cambia de regla y de $n$ en la figura, y observa qué tan bien se ajusta cada techo.`}</Prose>
  <QuadratureFigure compare />
  <Prose>{r`
## Medir la calidad: el orden

Toda aproximación tiene un error, y lo importante no es solo su tamaño, sino **cómo disminuye cuando trabajamos más**. Una regla es de orden $p$ si, para $n$ grande, el error se comporta como $C/n^p$. Al duplicar $n$, el error se divide por $2^p$.

En escala logarítmica esa ley se ve como una recta, porque $\log(\text{error})\approx\log C-p\log n$. La **pendiente** de la recta es el orden.`}</Prose>
  <QuadOrderLab />
  <Prose>{r`
Las rectas $M$ y $T$ son casi paralelas: ambas reglas son de orden 2. La de Simpson cae con el doble de inclinación, orden 4. Con ella, duplicar el trabajo divide el error por 16.

## De dónde viene el error

El error aparece donde la curva se separa del techo. Las cotas siguientes lo expresan con precisión:`}</Prose>
  <Table head={['Regla', 'Techo', 'Qué la hace fallar', 'Cota del error']} rows={[
    ['Punto medio', 'horizontal', r`curvatura, $f''$`, r`$\dfrac{K_2(b-a)^3}{24\,n^2}$`],
    ['Trapecio', 'inclinado', r`curvatura, $f''$`, r`$\dfrac{K_2(b-a)^3}{12\,n^2}$`],
    ['Simpson', 'parabólico', r`cuarta derivada, $f^{(4)}$`, r`$\dfrac{K_4(b-a)^5}{180\,n^4}$`],
  ]} />
  <Prose>{r`
Aquí $K_2$ es una cota de $|f''|$ y $K_4$ una cota de $|f^{(4)}|$ en $[a,b]$. No conviene memorizar los números. Lo que importa es la lectura: una curva que se dobla más es más difícil de aproximar, y un intervalo más largo también.`}</Prose>
  <Check q={r`Pasas de $n=10$ a $n=30$ con el trapecio. ¿Qué le ocurre, aproximadamente, al error?`} options={[
    ['Se divide por 3', false, r`Eso sería orden 1. El trapecio es de orden 2.`],
    ['Se divide por 9', true, r`El error es proporcional a $1/n^2$, y $3^2=9$.`],
    ['Se divide por 81', false, r`Ese sería el resultado de Simpson, de orden 4.`],
  ]} />
  <Box kind="next">{r`En las tres secciones que siguen usaremos el mismo ejemplo, $\int_0^1e^{-x^2}dx\approx0.746824$, para comparar las reglas en igualdad de condiciones.`}</Box>
</>);

export const PuntoMedio = () => (<>
  <Box kind="ask">{r`Si solo puedes medir la altura de una franja en un punto, ¿cuál eliges?`}</Box>
  <Prose>{r`
Podrías medir en el borde izquierdo o en el derecho. Si la curva sube, el izquierdo se queda corto y el derecho se pasa. El centro parece un término medio razonable, pero en realidad es mucho mejor que eso. La razón es geométrica.`}</Prose>
  <MidTangentStory />
  <Box kind="key" title="Regla del punto medio">{r`$$M_n=\Delta x\sum_{i=1}^{n}f(\bar x_i),\qquad \bar x_i=\frac{x_{i-1}+x_i}{2}$$`}</Box>
  <Prose>{r`Ahora repite la idea en muchas franjas. Observa que, a cada lado de los puntos, el sobrante y el faltante son casi iguales.`}</Prose>
  <QuadratureFigure rule="punto" />
  <Prose>{r`
## Cuánto se equivoca

La figura del giro también entrega la fórmula del error. Basta escribir la curva como *tangente más lo que se dobla*.`}</Prose>
  <Derive title={r`el error en una franja de ancho $h$ centrada en $m$`} steps={[
    [r`f(x)\approx f(m)+f'(m)(x-m)+\tfrac12f''(m)(x-m)^2`, r`Desarrollo de Taylor alrededor del centro: altura, inclinación y curvatura.`],
    [r`\int_{m-h/2}^{m+h/2}f(m)\,dx=f(m)\,h`, r`El primer término es el rectángulo del punto medio.`],
    [r`\int_{m-h/2}^{m+h/2}f'(m)(x-m)\,dx=0`, r`El término de inclinación se anula por simetría: son los dos triángulos que se compensan.`],
    [r`\int_{m-h/2}^{m+h/2}\tfrac12f''(m)(x-m)^2dx=\frac{f''(m)}{24}\,h^3`, r`Solo sobrevive la curvatura. Este es el error de una franja.`],
    [r`\int_a^bf\,dx-M_n\approx n\cdot\frac{f''}{24}\,h^3=\frac{(b-a)^3}{24\,n^2}\,f''`, r`Hay $n=(b-a)/h$ franjas. Una potencia de $h$ se gasta en contarlas, y por eso el orden global es 2.`],
  ]} />
  <Example area="Cálculo a mano" title={r`Aproximar $\int_0^1e^{-x^2}dx$ con $n=4$`} ask={r`Usa la regla del punto medio y estima el error antes de conocer el valor real.`}>{r`
**Nodos.** Con $\Delta x=0.25$ los centros son $0.125,\ 0.375,\ 0.625$ y $0.875$. Sus alturas suman $2.994988$ (tabla de abajo).

$$M_4=0.25\times2.994988=0.748747$$

**Cota.** Aquí $f''(x)=(4x^2-2)e^{-x^2}$, cuyo mayor valor absoluto en $[0,1]$ es $2$, en $x=0$:

$$|\text{error}|\le\frac{2\cdot1^3}{24\cdot4^2}\approx0.0052$$

**Comparación.** El error real es $0.0019$: menor que la cota, como debe ser. Una cota es una garantía, no una predicción.`}</Example>
  <BellTable rule="punto" />
  <Check q={r`¿Para cuál de estas funciones es exacta la regla del punto medio, incluso con $n=1$?`} options={[
    [r`$f(x)=5-3x$`, true, r`En una recta la curvatura es cero: el techo girado coincide con la función.`],
    [r`$f(x)=x^2$`, false, r`Tiene curvatura constante $f''=2$, así que siempre queda un error.`],
    [r`$f(x)=|x|$ en $[-1,1]$`, false, r`El centro cae en el pico: da área $0$, y la real es $1$.`],
  ]} />
  <Box kind="sum">{r`- El rectángulo central mide lo mismo que el trapecio tangente.
- La inclinación no produce error; la curvatura sí.
- No usa los extremos, lo cual es útil si $f$ no está definida en ellos.`}</Box>
  <Box kind="next">{r`El punto medio exige evaluar $f$ en los centros. Pero si los datos vienen de un sensor, solo tienes los valores en los bordes. Para eso está el trapecio.`}</Box>
</>);

export const Trapecio = () => (<>
  <Box kind="ask">{r`Tienes las lecturas de un sensor cada cierto tiempo. ¿Qué es lo más natural que puedes suponer entre dos lecturas?`}</Box>
  <Prose>{r`
Lo más natural es unirlas con una recta. Al hacerlo, cada franja se convierte en un trapecio, cuya área es *ancho por promedio de las alturas*:

$$\text{área}_i=\Delta x\cdot\frac{f(x_{i-1})+f(x_i)}{2}$$

Suma todas las franjas. Cada nodo interior es el borde derecho de una franja y el izquierdo de la siguiente, así que se cuenta dos veces. Los extremos, solo una. De ahí salen los pesos $1,2,2,\dots,2,1$.`}</Prose>
  <Box kind="key" title="Regla del trapecio">{r`$$T_n=\frac{\Delta x}{2}\Big[f(x_0)+2f(x_1)+\cdots+2f(x_{n-1})+f(x_n)\Big]$$`}</Box>
  <QuadratureFigure rule="trapecio" />
  <Prose>{r`## La curvatura decide el signo del error`}</Prose>
  <ConcavityStory />
  <Derive title={r`el error en una franja $[0,h]$ con curvatura constante $c=f''$`} steps={[
    [r`f(x)-\text{cuerda}(x)=\tfrac{c}{2}\,x(x-h)`, r`La diferencia es una parábola que se anula en los dos extremos y tiene segunda derivada $c$. Solo hay una así.`],
    [r`\int_0^h\tfrac c2\,x(x-h)\,dx=\tfrac c2\left(\tfrac{h^3}{3}-\tfrac{h^3}{2}\right)=-\frac{c}{12}\,h^3`, r`Es negativa si $c>0$: el trapecio se pasa cuando la curva es convexa.`],
    [r`\int_a^bf\,dx-T_n\approx-\frac{(b-a)^3}{12\,n^2}\,f''`, r`Se suman $n$ franjas. El coeficiente $1/12$ es el doble de $1/24$ y tiene signo contrario al del punto medio.`],
  ]} />
  <Example area="Cálculo a mano" title={r`El mismo reto, con trapecios`} ask={r`Aproxima $\int_0^1e^{-x^2}dx$ con $n=4$. ¿Cuántas franjas harían falta para garantizar un error menor que $10^{-4}$?`}>{r`
**Aproximación.** Con los pesos $1,2,2,2,1$ la suma ponderada es $5.943873$:

$$T_4=\frac{0.25}{2}\times5.943873=0.742984$$

**Encierro.** El valor real, $0.746824$, está entre $T_4=0.742984$ y $M_4=0.748747$. El error del trapecio, $-0.0038$, es el doble del error del punto medio, $+0.0019$, con signo opuesto.

**Cuántas franjas.** Con $K_2=2$ pedimos

$$\frac{2}{12\,n^2}<10^{-4}\;\Rightarrow\;n^2>1666.7\;\Rightarrow\;n\ge41$$

Con el punto medio bastarían $29$.`}</Example>
  <BellTable rule="trapecio" />
  <Prose>{r`
## Datos reales: intervalos desiguales

Los sensores fallan y las muestras no siempre están equiespaciadas. El trapecio lo admite sin dificultad, porque cada franja puede tener su propio ancho:

$$\int f\,dt\approx\sum_i\frac{y_{i-1}+y_i}{2}\,(t_i-t_{i-1})$$

Por esta flexibilidad es la regla más usada con datos experimentales. La programarás en el reto del final.`}</Prose>
  <Box kind="warn">{r`Si los datos tienen ruido, agregar más puntos no mejora indefinidamente el resultado. El error de la regla disminuye, pero el del sensor permanece.`}</Box>
  <Box kind="sum">{r`- Unir con rectas equivale a promediar los bordes.
- Si la curva es convexa, se pasa; si es cóncava, se queda corto.
- $T$ y $M$ encierran la integral cuando la concavidad no cambia.`}</Box>
  <Box kind="next">{r`Dos errores de signo contrario, uno el doble del otro. La combinación $\frac{2M+T}{3}$ debería cancelarlos. Vamos a ver qué figura geométrica se esconde ahí.`}</Box>
</>);

export const Simpson = () => (<>
  <Box kind="ask">{r`Si las rectas fallan porque la curva se dobla, ¿por qué no usar un techo que también se doble?`}</Box>
  <Prose>{r`
La curva más sencilla que se dobla es la parábola. Para fijar una hacen falta tres puntos, y por eso Simpson trabaja con las franjas **de dos en dos**. Esta es la razón de que $n$ deba ser par.

Lo sorprendente es que no hay que hallar la ecuación de la parábola. Basta con un trapecio y un resultado que Arquímedes conocía hace más de dos mil años.`}</Prose>
  <SimpsonStory />
  <Derive title={r`de la figura a la fórmula`} steps={[
    [r`A=h\,(y_0+y_2)+\tfrac43h\left(y_1-\tfrac{y_0+y_2}{2}\right)`, r`Trapecio más dos tercios del paralelogramo de base $2h$ y altura $d$.`],
    [r`A=h\,(y_0+y_2)-\tfrac23h\,(y_0+y_2)+\tfrac43h\,y_1`, r`Se separa el término de $y_1$.`],
    [r`A=\tfrac h3\,(y_0+4y_1+y_2)`, r`De los extremos queda un tercio y del centro, cuatro tercios.`],
    [r`S_n=\tfrac{\Delta x}{3}\big[y_0+4y_1+2y_2+4y_3+\cdots+4y_{n-1}+y_n\big]`, r`Al pegar parábolas, los nodos donde se unen se cuentan dos veces ($1+1=2$). Los centros conservan su 4.`],
  ]} />
  <Box kind="key" title="Regla de Simpson">{r`Con $n$ par:

$$S_n=\frac{\Delta x}{3}\Big[f(x_0)+4\!\sum_{i\ \text{impar}}\!f(x_i)+2\!\!\sum_{\substack{i\ \text{par}\\0<i<n}}\!\!f(x_i)+f(x_n)\Big]$$`}</Box>
  <QuadratureFigure rule="simpson" />
  <Prose>{r`
## Las dos ideas eran la misma

En la sección anterior combinamos $M$ y $T$ para cancelar errores. En esta pusimos parábolas. El resultado coincide exactamente:

$$S_{2n}=\frac{2M_n+T_n}{3}$$

Compruébalo en un par de franjas de ancho $h$: $M=2h\,y_1$ y $T=h\,(y_0+y_2)$, de modo que $\frac{2M+T}{3}=\frac h3(y_0+4y_1+y_2)$.

## Un regalo: también es exacta con cúbicas

Construimos la regla para parábolas, pero acierta con todo polinomio de grado 3. El motivo es la simetría. Respecto al centro de las dos franjas, el término cúbico $(x-m)^3$ es **impar**: su área a la izquierda cancela la de la derecha. La regla también le asigna cero, porque da el mismo peso a los dos extremos. El primer término que la hace fallar es el de grado 4, y por eso en su error aparece $f^{(4)}$.`}</Prose>
  <Example area="Cálculo a mano" title={r`El mismo reto, con parábolas`} ask={r`Aproxima $\int_0^1e^{-x^2}dx$ con $n=4$ y compara con los métodos anteriores.`}>{r`
**Aproximación.** Con los pesos $1,4,2,4,1$ la suma ponderada es $8.962265$:

$$S_4=\frac{0.25}{3}\times8.962265=0.746855$$

**Error.** Unas tres cienmilésimas, $3.1\times10^{-5}$. Con **las mismas cinco evaluaciones** que el trapecio, el resultado es unas 120 veces más preciso.

**Cuántas franjas para $10^{-4}$.** En $[0,1]$ se tiene $|f^{(4)}|\le12$. Entonces

$$\frac{12}{180\,n^4}<10^{-4}\;\Rightarrow\;n^4>666.7\;\Rightarrow\;n\ge5.1$$

Como debe ser par, $n=6$. El trapecio necesitaba $41$.`}</Example>
  <BellTable rule="simpson" />
  <Prose>{r`Esta es la comparación completa para el mismo ejemplo. Lee cada columna de arriba hacia abajo y calcula cuánto se divide el error en cada fila:`}</Prose>
  <RulesTable />
  <Check q={r`Tienes 10 lecturas equiespaciadas de un sensor. ¿Puedes aplicar Simpson a todas?`} options={[
    ['Sí, 10 es par', false, r`Lo que debe ser par es el número de **franjas**. Con 10 lecturas hay 9.`],
    ['No directamente: hay 9 franjas', true, r`Una solución común es usar Simpson en 8 franjas y trapecio en la restante.`],
    ['No, Simpson solo sirve con fórmulas', false, r`También sirve con datos, siempre que estén equiespaciados y el número de franjas sea par.`],
  ]} />
  <Box kind="warn">{r`El orden 4 supone que la función es suave. Si $f$ tiene picos, saltos o una derivada infinita, como $\sqrt x$ en cero, Simpson pierde gran parte de su ventaja. Conviene partir el intervalo en los puntos conflictivos.`}</Box>
  <Box kind="sum">{r`- Parábola = trapecio + casquete, y el casquete es $\frac23$ de su paralelogramo.
- Los pesos $1,4,1$ salen de esa suma.
- Al duplicar $n$, el error se divide por 16.`}</Box>
  <Box kind="next">{r`Ya sabemos medir áreas, con fórmula o sin ella. Falta la habilidad más útil: reconocer cuándo un problema que no habla de áreas es, en el fondo, una integral.`}</Box>
</>);
