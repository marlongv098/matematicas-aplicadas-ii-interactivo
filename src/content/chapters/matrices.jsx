import { Prose } from '../../components/Tex.jsx';
import { Box, Check, Derive, Example, Table } from '../../components/Blocks.jsx';
import { ColumnsStory, ComposeStory, ProductLab, SystemStory, EliminationLab, CasesLab, GraphStory, WalkLab, LayerStory, SimplexStory, MachineLab, PivotStory, TransformLab, LeslieStory, HarvestLab, FitStory } from '../figs/mat.jsx';

const r = String.raw;

export const Matrices = () => (<>
  <Box kind="ask">{r`La regla para multiplicar matrices, fila por columna, parece un capricho. ¿De dónde sale?`}</Box>
  <Prose>{r`
Una **matriz** es una tabla rectangular de números. Si tiene $m$ filas y $n$ columnas decimos que es de tamaño $m\times n$, y llamamos $a_{ij}$ al número de la fila $i$ y la columna $j$:

$$A=\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&&&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{pmatrix}$$

Un vector columna es una matriz de $n\times1$. Como tabla, una matriz guarda datos: ventas por mes y producto, distancias entre ciudades. Pero su verdadero poder aparece cuando dejamos de verla como un archivo y la vemos como una **acción**.

## Una matriz mueve el plano`}</Prose>
  <ColumnsStory />
  <Box kind="key" title="Producto matriz por vector">{r`$A\mathbf x$ es la combinación de las columnas de $A$ con los pesos de $\mathbf x$:

$$A\mathbf x=x_1\mathbf a_1+x_2\mathbf a_2+\cdots+x_n\mathbf a_n$$

Fila a fila, la componente $i$ del resultado es el producto punto de la fila $i$ de $A$ con $\mathbf x$.`}</Box>
  <Prose>{r`
Las dos lecturas dan el mismo número y conviene tener ambas. *Por columnas* se ve qué se puede alcanzar; *por filas* se calcula rápido. De la primera sale la propiedad que define a las transformaciones **lineales**: respetan las sumas y los escalares.

$$A(\mathbf x+\mathbf y)=A\mathbf x+A\mathbf y\qquad A(c\,\mathbf x)=c\,A\mathbf x$$

## Sumar matrices

Dos matrices del mismo tamaño se suman casilla a casilla, y multiplicar por un número multiplica cada casilla. Son las mismas reglas de los vectores, así que las propiedades también se heredan: $A+B=B+A$, $(A+B)+C=A+(B+C)$ y $c(A+B)=cA+cB$. Si $A$ contiene las ventas de enero y $B$ las de febrero, $A+B$ es el bimestre.

## Multiplicar matrices

Aplicar una transformación y luego otra también es una transformación. La matriz que hace las dos de una vez es el **producto**.`}</Prose>
  <ComposeStory />
  <Derive title={r`la regla fila por columna`} steps={[
    [r`(AB)\mathbf x=A(B\mathbf x)`, r`Lo que exigimos: que $AB$ haga lo mismo que aplicar $B$ y después $A$.`],
    [r`\text{columna }j\text{ de }AB=A\,\mathbf b_j`, r`La columna $j$ de una matriz es el destino de $\mathbf e_j$. $B$ lo envía a $\mathbf b_j$, y $A$ envía eso a $A\mathbf b_j$.`],
    [r`(AB)_{ij}=(\text{fila }i\text{ de }A)\cdot\mathbf b_j`, r`La componente $i$ de $A\mathbf b_j$ es un producto punto con la fila $i$.`],
    [r`(AB)_{ij}=\sum_{k}a_{ik}\,b_{kj}`, r`Escrito con todas las letras. No era un capricho: es la única regla que hace que multiplicar signifique encadenar.`],
  ]} />
  <ProductLab />
  <Prose>{r`
Para que el producto exista, lo que sale de $B$ debe caber en $A$: las filas de $A$ y las columnas de $B$ deben tener la misma longitud. Los tamaños se encadenan como fichas de dominó:

$$\underset{m\times p}{A}\;\underset{p\times n}{B}=\underset{m\times n}{C}$$`}</Prose>
  <Example area="Ingeniería Industrial" title="Del pedido al costo" ask={r`Una mesa lleva 4 tablas, 8 tornillos y 2 h de trabajo; una silla, 2 tablas, 6 tornillos y 1 h. Una tabla cuesta 12, un tornillo 0.5 y una hora 20. El pedido 1 es de 5 mesas y 20 sillas, y el pedido 2, de 10 mesas y 8 sillas. Halla el costo de cada pedido.`}>{r`
**Organizar.** Pedidos por muebles, y muebles por recursos:

$$P=\begin{pmatrix}5&20\\10&8\end{pmatrix}\qquad R=\begin{pmatrix}4&8&2\\2&6&1\end{pmatrix}$$

$$\mathbf c=\begin{pmatrix}12\\0.5\\20\end{pmatrix}$$

**Encadenar.** $PR$ va de pedidos a recursos, y $PR\,\mathbf c$ de pedidos a dinero. Las unidades intermedias se cancelan.

$$PR=\begin{pmatrix}60&160&30\\56&128&28\end{pmatrix}\qquad PR\,\mathbf c=\begin{pmatrix}1400\\1296\end{pmatrix}$$

**Otra agrupación.** $R\mathbf c=(92,47)$ es el costo de cada mueble, y $P(R\mathbf c)$ da el mismo resultado con menos cuentas. Es la propiedad asociativa haciendo un trabajo útil.`}</Example>
  <Table head={['Propiedad del producto', 'Por qué']} rows={[
    [r`$(AB)C=A(BC)$`, 'Encadenar tres acciones no depende de cómo se agrupen'],
    [r`$A(B+C)=AB+AC$`, 'La transformación $A$ respeta las sumas'],
    [r`$AI=IA=A$`, 'La identidad $I$ no mueve nada'],
    [r`$AB\neq BA$ en general`, 'El orden de las acciones importa'],
    [r`$(AB)^T=B^TA^T$`, 'Al intercambiar filas y columnas se invierte el orden'],
  ]} />
  <Box kind="warn">{r`Tres hábitos de los números que fallan aquí. $AB=0$ no obliga a que $A$ o $B$ sean cero. De $AB=AC$ no se puede concluir $B=C$. Y $(A+B)^2$ es $A^2+AB+BA+B^2$, no $A^2+2AB+B^2$.`}</Box>
  <Prose>{r`
## Matrices con nombre

- **Cero** $0$: envía todo al origen.
- **Identidad** $I$: unos en la diagonal, ceros en el resto. No mueve nada.
- **Diagonal**: estira cada eje por separado.
- **Transpuesta** $A^T$: las filas pasan a ser columnas. Permite escribir el producto punto como $\mathbf u^T\mathbf v$.
- **Simétrica**: $A=A^T$. Aparece cuando la relación es mutua, como en una tabla de distancias.
- **Idempotente**: $A^2=A$. Repetirla no cambia nada, y eso es justo lo que hace una proyección: la sombra de una sombra es la misma sombra.

## Deshacer: la inversa

Si una transformación no aplasta el plano, se puede revertir. La matriz que la deshace es la **inversa**:

$$A^{-1}A=AA^{-1}=I$$

Para matrices de $2\times2$ tiene una fórmula corta, y el determinante aparece en el lugar esperado, dividiendo:

$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$

Si el área se multiplicó por $\det A$, la inversa tiene que multiplicarla por $1/\det A$. Si $\det A=0$, no hay regreso posible.`}</Prose>
  <Box kind="geo">{r`Para deshacer *me puse los calcetines y luego los zapatos*, primero se quitan los zapatos. Por eso $(AB)^{-1}=B^{-1}A^{-1}$.`}</Box>
  <Check q={r`$A$ es de $3\times2$ y $B$ es de $2\times4$. ¿Qué productos existen?`} options={[
    [r`Solo $AB$, de $3\times4$`, true, r`Los 2 del centro coinciden. Para $BA$ harían falta 4 = 3.`],
    [r`$AB$ y $BA$`, false, r`En $BA$ las filas de $B$ tienen 4 números y las columnas de $A$ tienen 3: no encajan.`],
    [r`Solo $BA$`, false, r`Revisa los números del centro: $2\times4$ con $3\times2$ no encadena.`],
  ]} />
  <Box kind="sum">{r`- Las columnas de $A$ son los destinos de las flechas básicas.
- $A\mathbf x$ combina columnas; $AB$ encadena acciones, de derecha a izquierda.
- El determinante es el factor de área; si es cero, no hay inversa.`}</Box>
  <Box kind="next">{r`La acción $A\mathbf x$ es siempre la misma operación. Lo que cambia, de una aplicación a otra, es lo que significan $\mathbf x$ y $A$.`}</Box>
</>);

export const AplicacionesMat = ({ index }) => (<>
  <Box kind="ask">{r`¿Cómo puede la misma operación balancear una reacción, recorrer una red de vuelos, predecir un mercado y girar una imagen?`}</Box>
  <Prose>{r`
Porque todas esas situaciones comparten una estructura: varias cantidades de salida, y cada una es una suma ponderada de las cantidades de entrada. Los pesos llenan la matriz. En las secciones que siguen conviene hacerse siempre dos preguntas: *¿qué significa la casilla $a_{ij}$?* y *¿qué se busca?*`}</Prose>
  <Table head={['Aplicación', r`Qué dice $a_{ij}$`, 'Qué se busca']} rows={[
    ['2.4.1 Sistemas de ecuaciones', r`cuánto de $i$ consume cada unidad de $j$`, r`$\mathbf x$ tal que $A\mathbf x=\mathbf b$`],
    ['2.4.2 Grafos', r`si hay conexión de $i$ a $j$`, r`caminos: $A^k$ y sumas`],
    ['2.4.3 Cadenas de Markov', r`probabilidad de pasar de $j$ a $i$`, r`el largo plazo: $A\mathbf u=\mathbf u$`],
    ['2.4.4 Transformaciones', r`destino de cada eje`, r`la figura movida: $A\mathbf x$`],
    ['2.4.5 Poblaciones', r`cuánto aporta la edad $j$ a la edad $i$`, r`el crecimiento: $A\mathbf v=\lambda\mathbf v$`],
    ['2.4.6 Ajuste de datos', r`medición $i$ de la variable $j$`, r`el $\mathbf x$ que más acerca $A\mathbf x$ a $\mathbf b$`],
  ]} />
  <Box kind="warn">{r`Fíjate en el orden de los índices. En grafos se acostumbra leer *de la fila a la columna*, y en las cadenas de Markov de este libro, *de la columna a la fila*. Ambas convenciones existen en los textos; antes de usar una matriz ajena, averigua cuál sigue.`}</Box>
  {index}
</>);

export const Sistemas = () => (<>
  <Box kind="ask">{r`Un taller sabe cuánto tiempo tiene cada máquina. ¿Cuánto debe producir de cada artículo para aprovecharlo todo?`}</Box>
  <Prose>{r`
Un **sistema de ecuaciones lineales** pregunta al revés que un producto: conocemos la matriz y el resultado, y buscamos el vector de entrada.

$$A\mathbf x=\mathbf b$$

Empecemos con dos incógnitas, donde todo se puede dibujar. Hay dos maneras de mirarlo, y corresponden a las dos lecturas de $A\mathbf x$.`}</Prose>
  <SystemStory />
  <Box kind="key" title="Operaciones que no cambian la solución">{r`1. Intercambiar dos filas.
2. Multiplicar una fila por un número distinto de cero.
3. Sumar a una fila un múltiplo de otra.`}</Box>
  <Prose>{r`
La tercera es la que gira la recta alrededor del cruce. El **método de Gauss-Jordan** las aplica en orden hasta que la matriz queda en *forma escalonada reducida*: cada fila empieza con un 1, el **pivote**, y ese pivote está solo en su columna.

## Con tres incógnitas

Un taller fabrica tres piezas. La tabla da los minutos que cada pieza necesita en corte, ensamble y acabado, y los minutos disponibles:

$$\left(\begin{array}{ccc|c}10&12&15&960\\6&8&12&660\\12&12&18&1080\end{array}\right)$$

Cada ecuación es ahora un plano en el espacio, y la solución es el punto donde se cortan los tres. El dibujo se complica, pero el procedimiento es el mismo. Avanza operación por operación:`}</Prose>
  <EliminationLab />
  <Prose>{r`
La respuesta son 30, 30 y 20 piezas. Compruébala con la primera fila: $10(30)+12(30)+15(20)=960$.

## Cuántas soluciones hay

Prueba los otros sistemas del laboratorio. No todos terminan igual, y la forma final dice qué ocurrió. El **rango** es la cantidad de pivotes:`}</Prose>
  <Table head={['Lo que se ve al final', 'Rangos', 'Soluciones']} rows={[
    [r`Una fila $0\;0\;\cdots\;0\mid1$`, r`$\operatorname{rango}(A)<\operatorname{rango}(A|\mathbf b)$`, 'Ninguna: los datos se contradicen'],
    ['Un pivote por incógnita', r`$\operatorname{rango}(A)=\operatorname{rango}(A|\mathbf b)=n$`, 'Exactamente una'],
    ['Alguna columna sin pivote', r`$\operatorname{rango}(A)=\operatorname{rango}(A|\mathbf b)<n$`, 'Infinitas: cada columna sin pivote es una variable libre'],
  ]} />
  <CasesLab />
  <Box kind="geo">{r`Nunca hay exactamente dos soluciones. Si dos puntos distintos cumplen el sistema, también lo cumple toda la recta que pasa por ellos.`}</Box>
  <Example area="Ingeniería Química" title="Balancear una combustión" ask={r`Halla los coeficientes de la combustión del propano: $x_1\,\mathrm{C_3H_8}+x_2\,\mathrm{O_2}\to x_3\,\mathrm{CO_2}+x_4\,\mathrm{H_2O}$.`}>{r`
**Una ecuación por elemento.** Los átomos no se crean ni se destruyen:

- Carbono: $3x_1=x_3$
- Hidrógeno: $8x_1=2x_4$
- Oxígeno: $2x_2=2x_3+x_4$

**Resolver.** Son 3 ecuaciones con 4 incógnitas y queda una variable libre: $x_1=\frac14x_4$, $x_2=\frac54x_4$, $x_3=\frac34x_4$. Tiene sentido, porque duplicar una receta balanceada la deja balanceada.

**Elegir.** Con $x_4=4$ se obtienen los enteros más pequeños:

$$\mathrm{C_3H_8}+5\,\mathrm{O_2}\to3\,\mathrm{CO_2}+4\,\mathrm{H_2O}$$`}</Example>
  <Example area="Ingeniería en Energía" title="Un circuito de dos mallas" ask={r`En un circuito, las leyes de Kirchhoff dan $5I_1-2I_2=12$ y $-2I_1+6I_2=4$, en amperios. Halla las corrientes con la matriz inversa.`}>{r`
$$A=\begin{pmatrix}5&-2\\-2&6\end{pmatrix}\qquad\det A=26$$

$$A^{-1}=\frac1{26}\begin{pmatrix}6&2\\2&5\end{pmatrix}$$

$$\begin{pmatrix}I_1\\I_2\end{pmatrix}=\frac1{26}\begin{pmatrix}6&2\\2&5\end{pmatrix}\begin{pmatrix}12\\4\end{pmatrix}=\begin{pmatrix}80/26\\44/26\end{pmatrix}\approx\begin{pmatrix}3.08\\1.69\end{pmatrix}$$

**Cuándo conviene la inversa.** Si cambian las fuentes pero no las resistencias, $A^{-1}$ ya está calculada y cada caso nuevo es un producto. Para un único sistema, eliminar es más rápido y más preciso. En Python usa \`np.linalg.solve\`.`.replaceAll('\\`', '`')}</Example>
  <Check q={r`Un sistema de 3 ecuaciones con 5 incógnitas tiene solución. ¿Cuántas tiene?`} options={[
    [r`Una`, false, r`Con 3 filas hay como mucho 3 pivotes, y quedan al menos 2 columnas libres.`],
    [r`Infinitas`, true, r`Hay al menos dos variables libres, y cada valor de ellas da una solución distinta.`],
    [r`Depende de $\mathbf b$`, false, r`$\mathbf b$ decide si existe alguna solución. El enunciado ya dice que la hay.`],
  ]} />
  <Box kind="sum">{r`- Por filas se buscan cruces; por columnas, una receta.
- Eliminar gira las rectas sin mover la solución.
- Los pivotes cuentan cuánta información independiente hay en las ecuaciones.`}</Box>
  <Box kind="next">{r`Aquí $\mathbf x$ era lo desconocido. En la siguiente aplicación no hay incógnitas: la matriz es el objeto de estudio, y sumar y multiplicar revelan lo que contiene.`}</Box>
</>);

export const Grafos = () => (<>
  <Box kind="ask">{r`En una red de mensajes, ¿de cuántas maneras puede llegar un rumor de una persona a otra? ¿Se pueden contar sin dibujarlas todas?`}</Box>
  <Prose>{r`
Un **grafo** es un conjunto de puntos, los *vértices*, unidos por líneas, las *aristas*. Si las líneas tienen sentido, se llama **grafo dirigido** o digráfica. Modela carreteras, redes sociales, circuitos, cadenas alimentarias y enlaces entre páginas web.

El dibujo es cómodo con cinco vértices e inútil con cinco mil. La matriz no tiene ese problema.`}</Prose>
  <GraphStory />
  <Box kind="key" title="Potencias y caminos">{r`La casilla $(i,j)$ de $A^k$ es la cantidad de caminos de exactamente $k$ pasos de $i$ a $j$. Un camino puede repetir vértices.`}</Box>
  <Derive title={r`por qué funciona para cualquier $k$`} steps={[
    [r`(A^1)_{ij}=a_{ij}`, r`Con un paso, es la definición de la matriz de adyacencia.`],
    [r`A^{k+1}=A^k\,A`, r`Un camino de $k+1$ pasos es uno de $k$ pasos seguido de una flecha.`],
    [r`(A^{k+1})_{ij}=\sum_m(A^k)_{im}\,a_{mj}`, r`Se recorren todos los penúltimos vértices $m$. Cada camino de $i$ a $m$ se puede completar solo si existe la flecha $m\to j$.`],
  ]} />
  <WalkLab />
  <Prose>{r`
## Suma y producto con dos redes

Las propiedades de 2.3 se vuelven muy concretas cuando dos matrices describen dos redes sobre los mismos vértices.`}</Prose>
  <LayerStory />
  <Table head={['Operación', 'Qué cuenta', 'Propiedad']} rows={[
    [r`$A+B$`, 'opciones directas en una red **o** en la otra', r`$A+B=B+A$`],
    [r`$AB$`, 'un paso en $A$ **y luego** uno en $B$', r`$AB\neq BA$ en general`],
    [r`$A(B+C)$`, 'un paso en $A$ y luego uno en $B$ o en $C$', r`$=AB+AC$`],
    [r`$(AB)C$`, 'tres tramos, uno por red', r`$=A(BC)$`],
    [r`$A^T$`, 'la red con todas las flechas invertidas', r`$(AB)^T=B^TA^T$`],
  ]} />
  <Example area="Ingeniería de Sistemas" title="Grupos que se comunican entre sí" ask={r`En la red de cinco personas, un **clan** es un grupo máximo de al menos tres en el que todos se escriben mutuamente. Encuéntralo usando matrices.`}>{r`
**Quedarse con lo mutuo.** Definimos $S$ con $s_{ij}=1$ solo si hay flecha en ambos sentidos. Se obtiene multiplicando casilla a casilla $A$ y $A^T$. Las parejas mutuas son 1-2, 1-3, 2-3 y 3-5.

**Buscar triángulos.** Un clan contiene caminos de tres pasos que salen de una persona y regresan a ella. Los cuenta la diagonal de $S^3$:

$$\operatorname{diag}(S^3)=(2,2,2,0,0)$$

**Leer.** Las personas 1, 2 y 3 tienen valores positivos: forman el clan $\{1,2,3\}$. Cada una aparece con un 2 porque el triángulo se puede recorrer en dos sentidos.

**Las otras dos.** La persona 5 tiene una relación mutua con la 3, pero no completa ningún triángulo. La 4 no tiene ninguna relación mutua.`}</Example>
  <Example area="Biología" title="¿Qué especies comparten alimento?" ask={r`La matriz $M$ indica qué come cada depredador: zorro $(1,1,0)$, búho $(1,0,1)$ y serpiente $(1,1,1)$ sobre ratón, conejo e insecto. ¿Cuántas presas comparte cada par?`}>{r`
$$MM^T=\begin{pmatrix}1&1&0\\1&0&1\\1&1&1\end{pmatrix}\begin{pmatrix}1&1&1\\1&0&1\\0&1&1\end{pmatrix}$$

$$=\begin{pmatrix}2&1&2\\1&2&2\\2&2&3\end{pmatrix}$$

**Fuera de la diagonal** están las presas comunes: el zorro y la serpiente comparten 2, y el zorro y el búho, solo 1.

**En la diagonal** está la cantidad de presas de cada uno.

**Por qué funciona.** La casilla $(i,j)$ es el producto punto de dos filas, que suma un 1 por cada coincidencia. La matriz resulta simétrica, como debe ser: compartir es mutuo. Una tienda usa el mismo cálculo para saber qué clientes compran lo mismo.`}</Example>
  <Check q={r`Si $A$ es la matriz de una red y $(A+A^2+A^3)_{25}=0$, ¿qué sabemos?`} options={[
    [r`No se puede ir de 2 a 5`, false, r`Podría existir un camino de cuatro pasos o más.`],
    [r`No se puede ir de 2 a 5 en tres pasos o menos`, true, r`La suma cuenta caminos de uno, dos o tres pasos, y no hay ninguno. Con $n$ vértices basta revisar hasta $n-1$ pasos.`],
    [r`No se puede ir de 5 a 2`, false, r`Esa información está en la casilla $(5,2)$.`],
  ]} />
  <Box kind="sum">{r`- Una casilla de la matriz es una flecha de la red.
- Sumar es *o*; multiplicar es *y luego*.
- $A^k$ cuenta caminos de $k$ pasos, y la suma de potencias dice quién alcanza a quién.`}</Box>
  <Box kind="next">{r`Hasta aquí una flecha existe o no existe. Si le ponemos una probabilidad, los caminos se vuelven pronósticos.`}</Box>
</>);

export const Markov = () => (<>
  <Box kind="ask">{r`Si cada mes los clientes cambian de operador al azar, ¿por qué el reparto del mercado termina siendo predecible?`}</Box>
  <Prose>{r`
Una **cadena de Markov** describe algo que salta entre estados, con una condición: la probabilidad del siguiente salto depende solo de dónde está **ahora**, no de cómo llegó. Es un proceso *sin memoria*.

Las probabilidades se guardan en la **matriz de transición** $T$. En este libro, $t_{ij}$ es la probabilidad de pasar **al** estado $i$ **desde** el estado $j$. Como desde $j$ hay que ir a alguna parte, incluso quedarse, **cada columna suma 1**.

$$T=\begin{pmatrix}0.7&0.4&0.2\\0.2&0.4&0.3\\0.1&0.2&0.5\end{pmatrix}$$

La primera columna dice que, de los clientes de A, el 70 % se queda, el 20 % pasa a B y el 10 % a C. Si $\mathbf x_k$ es el reparto en el mes $k$, el del mes siguiente es

$$\mathbf x_{k+1}=T\mathbf x_k\qquad\Rightarrow\qquad\mathbf x_k=T^k\mathbf x_0$$`}</Prose>
  <SimplexStory />
  <Box kind="key" title="Convergencia">{r`Si alguna potencia de $T$ tiene **todas** sus entradas positivas, $T$ es **regular**. Entonces existe un único vector de probabilidad con

$$T\mathbf u=\mathbf u$$

y $T^k\mathbf x_0\to\mathbf u$ para cualquier reparto inicial.`}</Box>
  <Derive title={r`cómo calcular $\mathbf u$ sin iterar`} steps={[
    [r`(T-I)\,\mathbf u=\mathbf 0`, r`Se pasa todo al mismo lado. Es un sistema homogéneo como los de 2.4.1.`],
    [r`\begin{aligned}-0.3u_1+0.4u_2+0.2u_3&=0\\0.2u_1-0.6u_2+0.3u_3&=0\end{aligned}`, r`La tercera ecuación sobra: como las columnas de $T-I$ suman 0, es la opuesta de la suma de las otras dos.`],
    [r`u_1=\tfrac{12}{5}u_3,\qquad u_2=\tfrac{13}{10}u_3`, r`Queda una variable libre, y por tanto una recta de soluciones.`],
    [r`u_1+u_2+u_3=1\;\Rightarrow\;\mathbf u=\left(\tfrac{24}{47},\tfrac{13}{47},\tfrac{10}{47}\right)`, r`La condición de probabilidad elige un único punto de esa recta.`],
  ]} />
  <Prose>{r`
## Cuánto tarda en olvidar

Con solo dos estados se ve con claridad qué controla la velocidad. Una máquina que funciona falla un día cualquiera con probabilidad $a$, y si está averiada queda reparada al día siguiente con probabilidad $b$. Las dos curvas parten de situaciones opuestas:`}</Prose>
  <MachineLab />
  <Prose>{r`
La diferencia entre ambas curvas se multiplica cada día por $1-a-b$. Es el decaimiento exponencial del capítulo 1, ahora a saltos: el estado estacionario hace el papel del equilibrio, y la memoria del inicio se apaga.`}</Prose>
  <Example area="Ingeniería Industrial" title="¿Conviene reparar más rápido?" ask={r`Una máquina falla con probabilidad diaria 0.1 y se repara con probabilidad 0.6. ¿Qué fracción de los días funciona? ¿Qué mejora más: bajar las fallas a 0.05 o subir la reparación a 0.9?`}>{r`
**Equilibrio de flujos.** En el estado estacionario, las máquinas que fallan cada día igualan a las que se reparan: $a\,u_1=b\,u_2$. Con $u_1+u_2=1$:

$$u_1=\frac{b}{a+b}=\frac{0.6}{0.7}\approx85.7\,\%$$

**Menos fallas.** $\frac{0.6}{0.65}\approx92.3$ %.

**Reparación más rápida.** $\frac{0.9}{1.0}=90$ %.

Reducir las fallas a la mitad gana aquí, aunque la diferencia es pequeña. Con el costo de cada medida ya se puede decidir.`}</Example>
  <Example area="Biología" title="Una base de ADN que muta" ask={r`En un modelo simple, un sitio del ADN es de tipo purina (R) o pirimidina (Y). En cada generación cambia de tipo con probabilidad $p$, en cualquier sentido. ¿Qué ocurre a largo plazo?`}>{r`
$$T=\begin{pmatrix}1-p&p\\p&1-p\end{pmatrix}$$

**Largo plazo.** Por simetría, $\mathbf u=(\frac12,\frac12)$, sin que importe el valor de $p$.

**Rapidez.** Si el sitio empezó siendo R, la probabilidad de encontrarlo como R tras $k$ generaciones es

$$\frac12+\frac12(1-2p)^k$$

**Para qué sirve.** Leída al revés, la fórmula es un reloj: si se mide qué proporción de sitios coincide entre dos especies, se puede estimar cuántas generaciones las separan. Cuando la proporción se acerca a $\frac12$ el reloj deja de informar, porque la cadena ya olvidó.`}</Example>
  <Check q={r`¿Cuál de estas matrices **no** converge a un estado estacionario desde cualquier inicio?`} options={[
    [r`$\begin{pmatrix}0&1\\1&0\end{pmatrix}$`, true, r`Intercambia los estados cada vez. Desde $(\frac13,\frac23)$ oscila para siempre. Sus potencias siempre tienen ceros: no es regular.`],
    [r`$\begin{pmatrix}0.5&0.5\\0.5&0.5\end{pmatrix}$`, false, r`Converge en un solo paso a $(\frac12,\frac12)$.`],
    [r`$\begin{pmatrix}0&0.5\\1&0.5\end{pmatrix}$`, false, r`Tiene un cero, pero su cuadrado no. Es regular y converge a $(\frac13,\frac23)$.`],
  ]} />
  <Box kind="sum">{r`- Las columnas de $T$ suman 1: nadie desaparece.
- $T$ encoge el triángulo de distribuciones hasta un punto fijo.
- $\mathbf u$ se calcula resolviendo $(T-I)\mathbf u=\mathbf 0$ con suma 1.`}</Box>
  <Box kind="next">{r`El triángulo que se encoge es geometría pura. Volvamos al plano para usar las matrices como lo que son: instrucciones de movimiento.`}</Box>
</>);

export const Transformaciones = () => (<>
  <Box kind="ask">{r`¿Qué ocurre dentro de un videojuego cuando la cámara gira y miles de objetos se mueven a la vez?`}</Box>
  <Prose>{r`
Una figura en pantalla es una lista de puntos. Transformarla es multiplicar cada punto por la misma matriz, y las tarjetas gráficas están construidas para hacer eso millones de veces por segundo.

Para escribir la matriz basta con preguntar a dónde van $\mathbf e_1$ y $\mathbf e_2$:`}</Prose>
  <Table head={['Acción', 'Matriz', 'Determinante']} rows={[
    [r`Girar un ángulo $\theta$`, r`$\begin{pmatrix}\cos\theta&-\operatorname{sen}\theta\\\operatorname{sen}\theta&\cos\theta\end{pmatrix}$`, '1: conserva el área'],
    [r`Estirar $a$ en $x$ y $b$ en $y$`, r`$\begin{pmatrix}a&0\\0&b\end{pmatrix}$`, r`$ab$`],
    [r`Inclinar`, r`$\begin{pmatrix}1&k\\0&1\end{pmatrix}$`, '1: el área no cambia'],
    [r`Reflejar en el eje $y$`, r`$\begin{pmatrix}-1&0\\0&1\end{pmatrix}$`, r`$-1$: voltea`],
    [r`Proyectar en el eje $x$`, r`$\begin{pmatrix}1&0\\0&0\end{pmatrix}$`, '0: aplasta'],
  ]} />
  <TransformLab />
  <Derive title={r`la matriz de rotación`} steps={[
    [r`\mathbf e_1\mapsto(\cos\theta,\operatorname{sen}\theta)`, r`Es la definición de coseno y seno en la circunferencia de radio 1.`],
    [r`\mathbf e_2\mapsto(-\operatorname{sen}\theta,\cos\theta)`, r`$\mathbf e_2$ está 90° por delante de $\mathbf e_1$, y girar 90° lleva $(x,y)$ a $(-y,x)$.`],
    [r`R_\theta=\begin{pmatrix}\cos\theta&-\operatorname{sen}\theta\\\operatorname{sen}\theta&\cos\theta\end{pmatrix}`, r`Los destinos se colocan como columnas.`],
    [r`R_\alpha R_\beta=R_{\alpha+\beta}`, r`Girar dos veces es girar la suma. Si multiplicas las matrices y comparas las casillas, aparecen las fórmulas de $\cos(\alpha+\beta)$ y $\operatorname{sen}(\alpha+\beta)$.`],
  ]} />
  <Prose>{r`
## El problema de trasladar

Falta el movimiento más sencillo: desplazar. Ninguna matriz de $2\times2$ puede hacerlo, porque siempre $A\mathbf 0=\mathbf 0$. El origen está clavado.`}</Prose>
  <PivotStory />
  <Prose>{r`
Para tratar el traslado como un producto más, se añade una tercera componente que siempre vale 1. Son las **coordenadas homogéneas**:

$$\begin{pmatrix}1&0&t_x\\0&1&t_y\\0&0&1\end{pmatrix}\begin{pmatrix}x\\y\\1\end{pmatrix}=\begin{pmatrix}x+t_x\\y+t_y\\1\end{pmatrix}$$

Con este truco, toda la cadena de movimientos se condensa en **una** matriz que se calcula una vez y se aplica a todos los puntos.`}</Prose>
  <Example area="Ingeniería de Sistemas" title="Un giro alrededor de un punto" ask={r`Halla la matriz homogénea que gira 90° alrededor de $\mathbf c=(1,1)$, y aplícala al punto $(3,1)$.`}>{r`
**Encadenar.** De derecha a izquierda: trasladar $-\mathbf c$, girar, trasladar $\mathbf c$.

$$\begin{pmatrix}1&0&1\\0&1&1\\0&0&1\end{pmatrix}\begin{pmatrix}0&-1&0\\1&0&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&0&-1\\0&1&-1\\0&0&1\end{pmatrix}$$

$$=\begin{pmatrix}0&-1&2\\1&0&0\\0&0&1\end{pmatrix}$$

**Aplicar.** $(3,1,1)\mapsto(-1+2,\,3,\,1)=(1,3,1)$.

**Comprobar con el dibujo.** $(3,1)$ está 2 unidades a la derecha de $\mathbf c$. Tras girar 90° debe estar 2 unidades arriba: $(1,3)$. ✓

**Segunda comprobación.** $\mathbf c$ no debe moverse: $(1,1,1)\mapsto(-1+2,1,1)=(1,1,1)$. ✓`}</Example>
  <Check q={r`Una figura de área 6 se transforma con $\begin{pmatrix}2&1\\0&3\end{pmatrix}$. ¿Cuál es su nueva área?`} options={[
    [r`$36$`, true, r`$\det=6$, y el área se multiplica por ese factor: $6\cdot6=36$, sea cual sea la forma de la figura.`],
    [r`$12$`, false, r`Se sumó en lugar de multiplicar: el determinante es un factor.`],
    [r`Depende de la forma`, false, r`Todas las áreas se multiplican por lo mismo, porque toda figura se aproxima con cuadritos y cada uno se transforma igual.`],
  ]} />
  <Box kind="sum">{r`- Cada matriz de $2\times2$ es un movimiento que deja fijo el origen.
- Encadenar movimientos es multiplicar, de derecha a izquierda.
- Para actuar respecto a otro punto: mover, operar y regresar.`}</Box>
  <Box kind="next">{r`Hemos aplicado cada matriz una sola vez. ¿Qué pasa si la misma transformación se repite año tras año?`}</Box>
</>);

export const Poblaciones = () => (<>
  <Box kind="ask">{r`Dos poblaciones tienen hoy el mismo tamaño. ¿Por qué una puede duplicarse mientras la otra desaparece?`}</Box>
  <Prose>{r`
En el capítulo 1 modelamos la población con un solo número. Pero mil recién nacidos y mil ancianos no tienen el mismo futuro. Si separamos la población por edades, el estado es un vector, y el paso de un año al siguiente, una matriz.

La **matriz de Leslie** tiene una estructura fácil de leer: la primera fila contiene las crías por hembra de cada edad, y debajo de la diagonal está la fracción que sobrevive y pasa a la edad siguiente.

$$L=\begin{pmatrix}0.5&2.5&3\\0.5&0&0\\0&0.25&0\end{pmatrix}\qquad\mathbf x_{k+1}=L\,\mathbf x_k$$`}</Prose>
  <LeslieStory />
  <Box kind="key" title="Valores y vectores propios">{r`Si $L\mathbf v=\lambda\mathbf v$ con $\mathbf v\neq\mathbf 0$, entonces $\mathbf v$ es un **vector propio** y $\lambda$ su **valor propio**. Sobre esa dirección, multiplicar por la matriz equivale a multiplicar por un número:

$$L^k\mathbf v=\lambda^k\mathbf v$$`}</Box>
  <Derive title={r`cómo se encuentra $\lambda$`} steps={[
    [r`(L-\lambda I)\,\mathbf v=\mathbf 0`, r`Buscamos soluciones distintas de cero de un sistema homogéneo.`],
    [r`\det(L-\lambda I)=0`, r`Solo existen si la matriz aplasta, es decir, si su determinante es cero.`],
    [r`\lambda^3-0.5\lambda^2-1.25\lambda-0.375=0`, r`Al desarrollar el determinante (y cambiar el signo) queda un polinomio en $\lambda$.`],
    [r`(\lambda-1.5)(\lambda+0.5)^2=0`, r`Las raíces son $1.5$ y $-0.5$. Domina la de mayor tamaño: $1.5^k$ crece mientras $(-0.5)^k$ se apaga cambiando de signo. Esa era la oscilación de los primeros años.`],
  ]} />
  <Box kind="geo">{r`El estado estacionario de Markov es el mismo fenómeno con $\lambda=1$: una dirección que la matriz no cambia. Un valor propio mayor que 1 significa crecimiento; menor que 1, extinción.`}</Box>
  <Prose>{r`
## Capturar sin agotar

Si cada año se retira una fracción $h$ de todas las edades, la nueva matriz es $(1-h)L$, y su factor de crecimiento, $(1-h)\lambda$. La población se mantiene cuando ese producto es exactamente 1.`}</Prose>
  <HarvestLab />
  <Example area="Biología" title="La captura sostenible" ask={r`Para la población anterior, con $\lambda=1.5$, calcula la fracción máxima que se puede retirar cada año sin que disminuya.`}>{r`
**Condición.** $(1-h)\cdot1.5=1$.

**Resolver.** $h=1-\frac{1}{1.5}=\frac13$, un 33.3 %.

**Límites del modelo.** Supone tasas constantes, captura igual en todas las edades y una composición ya estabilizada. Un año malo rompe las tres cosas, y por eso en la práctica se deja un margen.`}</Example>
  <Example area="Ingeniería Industrial" title="El parque de computadores" ask={r`Una empresa compra 40 equipos nuevos cada año. El 90 % pasa del primer al segundo año, y el 70 % del segundo al tercero. Al terminar el tercero se retiran todos. ¿Cuántos equipos tendrá a la larga?`}>{r`
**Modelo.** Hay una entrada externa, así que el paso es $\mathbf x_{k+1}=S\mathbf x_k+\mathbf c$:

$$S=\begin{pmatrix}0&0&0\\0.9&0&0\\0&0.7&0\end{pmatrix}\qquad\mathbf c=\begin{pmatrix}40\\0\\0\end{pmatrix}$$

**Equilibrio.** $\mathbf x=S\mathbf x+\mathbf c$ da $x_1=40$, $x_2=36$ y $x_3=25.2$: unos 101 equipos.

**La misma idea del capítulo 1.** Un sistema que pierde por dentro y recibe de fuera se estabiliza donde ambas cosas se compensan, igual que el tanque de salmuera.`}</Example>
  <Check q={r`Los valores propios de una matriz de Leslie son $0.9$, $-0.4$ y $0.1$. ¿Qué ocurre con la población?`} options={[
    [r`Se extingue lentamente`, true, r`El mayor en tamaño es $0.9<1$: a largo plazo se pierde un 10 % cada año.`],
    [r`Oscila sin cambiar de tamaño`, false, r`El valor negativo produce oscilaciones, pero $0.4^k$ se apaga muy pronto.`],
    [r`Se mantiene`, false, r`Haría falta que el valor dominante fuera exactamente 1.`],
  ]} />
  <Box kind="sum">{r`- Una matriz aplicada muchas veces acaba mostrando su dirección dominante.
- El valor propio dominante es el factor de crecimiento a largo plazo.
- La composición por edades se estabiliza aunque el total siga cambiando.`}</Box>
  <Box kind="next">{r`En todos estos modelos la matriz era conocida. Pero en un laboratorio lo que hay son mediciones con error, y hay que deducir el modelo a partir de ellas.`}</Box>
</>);

export const Ajuste = () => (<>
  <Box kind="ask">{r`Cuando un sistema no tiene solución porque los datos tienen error, ¿cuál es la mejor respuesta posible?`}</Box>
  <Prose>{r`
En 2.4.1, un sistema contradictorio era un callejón sin salida. En la práctica es lo habitual: se mide más veces de las necesarias y las mediciones no concuerdan del todo. No tiene sentido descartarlas. Hay que encontrar el modelo que **menos se equivoque** con todas a la vez.`}</Prose>
  <FitStory />
  <Derive title={r`las ecuaciones normales`} steps={[
    [r`A\mathbf w\approx\mathbf y`, r`$A$ tiene una columna de unos y una columna con los valores $x_i$. $\mathbf w=(b,m)$ es lo que buscamos.`],
    [r`\mathbf e=\mathbf y-A\mathbf w`, r`El vector de errores va del plano de las predicciones a los datos.`],
    [r`A^T\mathbf e=\mathbf 0`, r`En el punto más cercano, $\mathbf e$ es perpendicular a cada columna de $A$. Las filas de $A^T$ son esas columnas.`],
    [r`A^TA\,\mathbf w=A^T\mathbf y`, r`Se sustituye $\mathbf e$. Es un sistema cuadrado y pequeño: $2\times2$ para una recta, sin importar cuántos datos haya.`],
  ]} />
  <Box kind="key" title="Mínimos cuadrados">{r`El vector $\mathbf w$ que hace mínima la suma $\|\mathbf y-A\mathbf w\|^2$ cumple

$$A^TA\,\mathbf w=A^T\mathbf y$$

Si las columnas de $A$ son independientes, la solución es única.`}</Box>
  <Example area="Técnica" title="El ajuste a mano" ask={r`Ajusta una recta a $(1,2)$, $(2,5)$, $(3,4)$ y $(4,7)$.`}>{r`
$$A=\begin{pmatrix}1&1\\1&2\\1&3\\1&4\end{pmatrix}$$

$$A^TA=\begin{pmatrix}4&10\\10&30\end{pmatrix}\qquad A^T\mathbf y=\begin{pmatrix}18\\52\end{pmatrix}$$

**Resolver.** $4b+10m=18$ y $10b+30m=52$ dan $m=1.4$, $b=1$.

**Errores.** $\mathbf e=(-0.4,\,1.2,\,-1.2,\,0.4)$.

**Comprobar la perpendicularidad.** Con la columna de unos: $-0.4+1.2-1.2+0.4=0$. Con la de $x$: $-0.4+2.4-3.6+1.6=0$. ✓

**Interpretar.** Que los errores sumen cero quiere decir que la recta pasa por el punto promedio, $(2.5,4.5)$.`}</Example>
  <Prose>{r`
## No solo rectas

El método pide que el modelo sea lineal en los **coeficientes**, no en $x$. Para una parábola $y=c_0+c_1x+c_2x^2$ basta añadir a $A$ una columna con los cuadrados. Para un modelo con varias variables, una columna por cada una.

Los crecimientos exponenciales también entran, tras un cambio: si $y=Ce^{kt}$, entonces $\ln y=\ln C+kt$, que es una recta en $t$. Así se estiman, con datos reales, las constantes que en el capítulo 1 venían dadas.`}</Prose>
  <Example area="Biología" title="Estimar la tasa de una colonia" ask={r`Una colonia mide 100, 165, 270 y 450 miles de bacterias en $t=0,1,2,3$ h. Estima $k$ en el modelo $N=N_0e^{kt}$.`}>{r`
**Transformar.** $\ln N=(4.605,\,5.106,\,5.598,\,6.109)$.

**Ajustar.** Con $\sum t=6$, $\sum t^2=14$, $\sum\ln N=21.419$ y $\sum t\ln N=34.631$:

$$k=\frac{4(34.631)-6(21.419)}{4(14)-6^2}\approx0.500$$

**Interpretar.** La colonia se duplica cada $\ln2/0.5\approx1.39$ h, y $N_0\approx e^{4.604}\approx100$ mil.

**Una advertencia.** Ajustar el logaritmo da la misma importancia a los errores *relativos*. Si interesan los absolutos, hay que ajustar la exponencial directamente.`}</Example>
  <Box kind="warn">{r`Un ajuste siempre devuelve una respuesta, también cuando el modelo no es adecuado. Dibuja los errores: si muestran un patrón, como una curva, falta algo en el modelo. Y no confíes en él lejos de los datos que lo originaron.`}</Box>
  <Check q={r`Se ajusta una recta a 200 mediciones. ¿De qué tamaño es el sistema $A^TA\,\mathbf w=A^T\mathbf y$?`} options={[
    [r`$200\times200$`, false, r`Ese sería $AA^T$. El orden importa.`],
    [r`$2\times2$`, true, r`$A^T$ es $2\times200$ y $A$ es $200\times2$. El producto es $2\times2$: una ecuación por coeficiente, no por dato.`],
    [r`$200\times2$`, false, r`Ese es el tamaño de $A$, antes de multiplicar por $A^T$.`],
  ]} />
  <Box kind="sum">{r`- Ajustar es proyectar los datos sobre el plano de lo que el modelo puede predecir.
- El error mínimo es perpendicular a las columnas de $A$.
- $A^TA\,\mathbf w=A^T\mathbf y$ convierte un sistema sin solución en uno que sí la tiene.`}</Box>
  <Prose>{r`
## Cierre del capítulo

Empezamos con una flecha y una suma. Con el producto punto apareció la perpendicularidad, y de ella, la proyección. Las matrices permitieron hacer muchas de esas operaciones a la vez. En esta última sección se reunieron todas: columnas que se combinan, un ángulo recto y un sistema de ecuaciones. Las herramientas eran pocas; lo que creció fue la variedad de preguntas que saben responder.`}</Prose>
</>);
