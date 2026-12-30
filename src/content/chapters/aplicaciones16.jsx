import { Prose } from '../../components/Tex.jsx';
import { Box, Check, Derive, Example, Table } from '../../components/Blocks.jsx';
import { CoolingFigure, LogisticFigure } from '../figures.jsx';
import { CapStory, SirStory, RelaxLab } from '../figs/ode.jsx';
import { BrineLab, DatingLab } from '../figs/apps1.jsx';

const r = String.raw;

export const Modelos = ({ index }) => (<>
  <Box kind="ask">{r`¿Cómo se pasa de una descripción en palabras a una ecuación que predice?`}</Box>
  <Prose>{r`
Casi todos los modelos de primer orden nacen de una sola frase:

$$\text{ritmo de cambio}=\text{lo que entra}-\text{lo que sale}$$

Modelar es decidir qué entra, qué sale y de qué depende cada cosa. Después se resuelve, con fórmula o con la computadora, y por último se confronta con la realidad. Si no coincide, se revisan las suposiciones, no el álgebra.

## Cómo construir un modelo

1. Elige la cantidad que describe el estado y sus unidades.
2. Escribe todo lo que la aumenta y todo lo que la disminuye, *por unidad de tiempo*.
3. Decide de qué depende cada término: del tiempo, del estado o de ninguno.
4. Busca los equilibrios antes de resolver: dicen hacia dónde va el sistema.
5. Resuelve y comprueba con un caso que ya conozcas.

Las cinco secciones siguientes aplican estos pasos. Todas empiezan con el mismo balance y se diferencian en la forma de los términos.`}</Prose>
  <Table head={['Modelo', 'Ecuación', 'Qué supone', 'Se resuelve']} rows={[
    ['Exponencial (1.6.3)', r`$N'=kN$`, 'cada individuo aporta igual', 'separable'],
    ['Relajación (1.6.1)', r`$y'=\frac1\tau(y_\infty-y)$`, 'retorno proporcional a la distancia', 'separable o lineal'],
    ['Mezclas (1.6.2)', r`$y'+py=q(t)$`, 'pérdida proporcional y aporte externo', 'lineal'],
    ['Logístico (1.6.4)', r`$P'=rP(1-\frac PK)$`, 'recursos limitados', 'separable'],
    ['Con cosecha (1.6.4)', r`$P'=rP(1-\frac PK)-H$`, 'extracción constante', 'separable o numérico'],
    ['Epidemias, SIR (1.6.5)', r`$I'=\beta SI-\gamma I$`, 'mezcla homogénea', 'numérico'],
  ]} />
  <Check q={r`En un modelo de balance, ¿qué significa que $y'=0$?`} options={[
    ['Que no entra ni sale nada', false, r`Puede haber mucho movimiento. En un tanque en equilibrio, el líquido sigue entrando y saliendo sin parar.`],
    ['Que lo que entra iguala a lo que sale', true, r`Un equilibrio es un empate entre flujos, no la ausencia de ellos.`],
    [r`Que $y=0$`, false, r`Es la derivada la que se anula, no la cantidad.`],
  ]} />
  <Box kind="sum">{r`- Todo modelo empieza con un balance: entra menos sale.
- Los equilibrios y su estabilidad suelen decir más que la fórmula.
- Un modelo es útil mientras sus suposiciones lo sean.`}</Box>
  {index}
</>);

export const Enfriamiento = () => (<>
  <Box kind="ask">{r`¿Qué tienen en común un café que se enfría, un condensador que se carga y un inventario que se repone?`}</Box>
  <Prose>{r`
Los tres se acercan a un valor final, y lo hacen cada vez más despacio.

El ritmo de cambio es proporcional a la distancia que falta para el equilibrio:

$$y'=\frac{1}{\tau}\,(y_\infty-y)\quad\Rightarrow\quad y=y_\infty+(y_0-y_\infty)\,e^{-t/\tau}$$

Todo el comportamiento está en dos números: hacia **dónde** va, $y_\infty$, y con qué **rapidez**, $\tau$. Cambia de contexto en la figura: la curva es siempre la misma.`}</Prose>
  <RelaxLab />
  <Box kind="geo">{r`La tangente inicial, si se prolonga, alcanza el equilibrio exactamente en $t=\tau$. Es una forma práctica de medir $\tau$ en una gráfica experimental: traza la tangente en el origen y mira dónde corta el nivel final.`}</Box>
  <Prose>{r`
## La ley de enfriamiento de Newton

En un objeto que se enfría, el equilibrio es la temperatura del ambiente $T_a$, y la constante $k=1/\tau$ depende del material, del tamaño y de la ventilación:

$$T'=-k\,(T-T_a)$$`}</Prose>
  <Example area="Ingeniería de Sistemas" title="Enfriar un procesador" ask={r`Un procesador a 90 °C se apaga en una sala a 22 °C. Se enfría según $T'=-0.3\,(T-22)$, con $t$ en minutos. Halla $T(t)$ y el momento en que llega a 40 °C.`}>{r`
**Leer la ecuación.** El ritmo depende de la *diferencia* con el ambiente. El equilibrio es $T=22$, y es estable.

**Separar.**

$$\int_{90}^{T}\frac{du}{u-22}=-0.3\int_0^tds\;\Rightarrow\;\ln\frac{T-22}{68}=-0.3t$$

**Despejar.**

$$T(t)=22+68e^{-0.3t}$$

**Tiempo.** Con $T=40$, $e^{-0.3t}=\frac{18}{68}$, y $t=\frac{\ln(68/18)}{0.3}\approx4.43$ min.

**Revisar.** $T(0)=90$, y cuando $t\to\infty$, $T\to22$. Ambas cosas se ven en la figura siguiente.`}</Example>
  <CoolingFigure />
  <Example area="Biología" title="Estimar la hora a partir de dos lecturas" ask={r`Una muestra se saca de una incubadora a 37 °C y se deja en un laboratorio a 21 °C. A las 10:00 está a 30 °C, y a las 11:00, a 27 °C. ¿A qué hora se sacó?`}>{r`
**Trabajar con la diferencia.** Lo que decae exponencialmente es $T-21$: valía 16 al salir, 9 a las 10:00 y 6 a las 11:00.

**Constante.** En una hora pasó de 9 a 6: $e^{-k}=\frac69$, así que $k=\ln1.5\approx0.405$ por hora.

**Hacia atrás.** Para pasar de 16 a 9: $t=\frac{\ln(16/9)}{\ln1.5}\approx1.42$ h, unos 85 minutos.

**Respuesta.** Se sacó hacia las 8:35. Dos mediciones bastan: una fija la constante y la otra, el punto de la curva.`}</Example>
  <Check q={r`Un café a 80 °C está en una sala a 20 °C. Tarda 10 min en bajar a 50 °C. ¿Qué temperatura tendrá 10 min después?`} options={[
    [r`$20$ °C`, false, r`El ritmo no es constante: disminuye a medida que se acerca al ambiente.`],
    [r`$35$ °C`, true, r`La diferencia pasó de 60 a 30: se redujo a la mitad. En otros 10 min se reduce otra vez a la mitad, a 15.`],
    [r`$25$ °C`, false, r`Se reduce a la mitad la **diferencia** con el ambiente, no la temperatura.`],
  ]} />
  <Box kind="sum">{r`- La distancia al equilibrio decae exponencialmente.
- Dos números lo describen todo: el valor final y la constante de tiempo.
- La tangente inicial corta el nivel final en $t=\tau$.`}</Box>
  <Box kind="next">{r`Un tanque que se mezcla sigue la misma ecuación. La diferencia está en cómo se obtiene: contando lo que entra y lo que sale.`}</Box>
</>);

export const Tanques = () => (<>
  <Box kind="ask">{r`Si entra agua salada en un tanque de agua dulce y sale la mezcla, ¿qué tan salado llega a ser?`}</Box>
  <Prose>{r`
La cantidad de sal $x(t)$ cambia por dos motivos. Entra con el caudal de llegada y sale con la mezcla:

$$x'=\underbrace{c_{\text{ent}}\,q}_{\text{entra}}-\underbrace{\frac{x}{V}\,q}_{\text{sale}}$$

El primer término no depende de $x$. El segundo sí: cuanta más sal hay, más se pierde. Se supone que el tanque está bien agitado, de modo que la concentración es la misma en todas partes. Es una ecuación lineal, como las de 1.4.2.`}</Prose>
  <BrineLab />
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
  <Box kind="geo">{r`El volumen dividido por el caudal, $V/q$, es el tiempo que tardaría en renovarse todo el contenido. Esa es la constante de tiempo $\tau$ del tanque.`}</Box>
  <Prose>{r`
## Vaciar un tanque

Si solo hay salida, lo que cambia es el nivel. La ley de Torricelli dice que el agua sale con velocidad $\sqrt{2gh}$: cuanto más alto está el nivel, más rápido escapa. El resultado es separable, pero su comportamiento es muy distinto.`}</Prose>
  <Example area="Ingeniería Química" title="El vaciado de un tanque" ask={r`Un tanque pierde agua por un orificio en el fondo. Según Torricelli, el nivel cumple $h'=-0.2\sqrt h$ (m, min), con $h(0)=4$. ¿Cuándo se vacía?`}>{r`
**Separar.** $h^{-1/2}\,dh=-0.2\,dt$. Al integrar desde $4$:

$$2\sqrt h-4=-0.2t\;\Rightarrow\;h(t)=(2-0.1t)^2$$

**Vaciado.** $h=0$ en $t=20$ min. Después, $h=0$: la fórmula deja de valer, porque la parábola volvería a subir y el agua no regresa.

**Comparar.** A diferencia del decaimiento exponencial, que nunca llega a cero, este proceso termina en un tiempo finito.

**Una sutileza.** Si encuentras el tanque vacío, no puedes saber cuándo se vació: muchas historias terminan ahí. En $h=0$ la derivada de $\sqrt h$ es infinita, el teorema de unicidad no se aplica, y las curvas pueden juntarse.`}</Example>
  <Check q={r`Un tanque recibe salmuera de 3 g/L y pierde mezcla al mismo caudal. ¿De qué depende la concentración a largo plazo?`} options={[
    [r`Del caudal`, false, r`El caudal determina qué tan rápido se llega, no a dónde.`],
    [r`Solo de la concentración de entrada`, true, r`En equilibrio lo que entra iguala a lo que sale: $3q=cq$, luego $c=3$ g/L.`],
    [r`De la sal que había al principio`, false, r`Esa memoria se apaga exponencialmente.`],
  ]} />
  <Box kind="sum">{r`- El balance se escribe con cantidades, no con concentraciones.
- El equilibrio de un tanque de mezcla es la concentración de entrada.
- Con mezcla el proceso nunca termina; con vaciado, sí, en un tiempo finito.`}</Box>
  <Box kind="next">{r`En el tanque hay entradas y salidas. En una muestra radiactiva solo hay pérdidas, y eso la convierte en un reloj.`}</Box>
</>);

export const Datacion = () => (<>
  <Box kind="ask">{r`¿Cómo se sabe la edad de un trozo de madera de hace cuatro mil años?`}</Box>
  <Prose>{r`
Si cada individuo se reproduce al mismo ritmo $k$, entonces $N'=kN$ y el crecimiento es exponencial. Con pérdidas en lugar de nacimientos, la misma ecuación describe la desintegración radiactiva: $N'=-kN$.

En 1.4.1 vimos el rasgo que la distingue: en tiempos iguales se pierde la misma **proporción**. El tiempo en que queda la mitad, la *semivida*, no depende de cuánto había. Por eso basta medir qué fracción queda para saber cuánto tiempo pasó.`}</Prose>
  <DatingLab />
  <Box kind="key" title="Semivida y edad">{r`$$T_{1/2}=\frac{\ln2}{k}\qquad\text{y}\qquad t=T_{1/2}\,\frac{\ln(N_0/N)}{\ln2}$$

Si hay crecimiento en vez de pérdida, $\frac{\ln2}{k}$ es el **tiempo de duplicación**.`}</Box>
  <Example area="Química" title="Datar con carbono 14" ask={r`Una muestra conserva el 60 % del carbono 14 que tenía en vida. La semivida es de 5730 años. ¿Qué antigüedad tiene?`}>{r`
**Constante.** De $\frac12=e^{-5730k}$ sale $k=\frac{\ln2}{5730}\approx1.21\times10^{-4}$ por año.

**Tiempo.** $0.60=e^{-kt}$, luego

$$t=-\frac{\ln0.60}{k}=5730\cdot\frac{\ln(1/0.60)}{\ln2}\approx4223\ \text{años}$$

**¿Es razonable?** Queda más de la mitad, así que ha pasado menos de una semivida. Correcto.`}</Example>
  <Example area="Biología" title="Contaminación de un cultivo" ask={r`Un cultivo se contaminó con una bacteria que se duplica cada 20 minutos. A las 15:00 se cuentan 64 000 bacterias por mililitro. Si la contaminación empezó con unas 1000, ¿cuándo ocurrió?`}>{r`
**Contar duplicaciones.** $\frac{64\,000}{1000}=64=2^6$: fueron seis.

**Tiempo.** $6\times20=120$ minutos. Ocurrió hacia las 13:00.

**Con la fórmula.** $k=\frac{\ln2}{20}$ y $t=\frac{\ln64}{k}=20\cdot6=120$. Pensar en duplicaciones es más rápido cuando el cociente es una potencia de 2, y sirve para comprobar en los demás casos.`}</Example>
  <Box kind="warn">{r`El método tiene un alcance limitado. Tras unas diez semividas queda menos de una milésima parte y la medición se pierde en el ruido. Por eso el carbono 14 no sirve para fechar dinosaurios: para eso se usan isótopos con semividas de millones de años.`}</Box>
  <Check q={r`Después de tres semividas, ¿qué fracción de la muestra queda?`} options={[
    [r`$\frac18$`, true, r`Se reduce a la mitad tres veces: $\frac12\cdot\frac12\cdot\frac12$.`],
    [r`$\frac13$`, false, r`La pérdida no se reparte en partes iguales.`],
    [r`Nada`, false, r`La exponencial se acerca a cero, pero no lo alcanza.`],
  ]} />
  <Box kind="sum">{r`- La exponencial cambia en proporciones iguales en tiempos iguales.
- La fracción que queda es un reloj, sin importar la cantidad inicial.
- Todo reloj tiene un rango en el que es fiable.`}</Box>
  <Box kind="next">{r`La desintegración puede seguir para siempre. El crecimiento, no: tarde o temprano se acaba el espacio o el alimento.`}</Box>
</>);

export const Logistico = () => (<>
  <Box kind="ask">{r`¿Cuántos peces se pueden pescar cada año sin que desaparezcan?`}</Box>
  <Prose>{r`
Ninguna población crece exponencialmente para siempre. El modelo **logístico** agrega un freno: el ritmo por individuo baja a medida que se agotan los recursos.

$$P'=r\,P\left(1-\frac PK\right)$$`}</Prose>
  <CapStory />
  <Derive title={r`la fórmula logística`} steps={[
    [r`\frac{dP}{P(1-P/K)}=r\,dt`, r`Es separable. Los equilibrios $P=0$ y $P=K$ se anotan aparte.`],
    [r`\frac{1}{P(1-P/K)}=\frac1P+\frac{1}{K-P}`, r`Fracciones parciales: el área se parte en dos logaritmos.`],
    [r`\ln\frac{P}{K-P}=rt+C`, r`El cociente entre lo ocupado y lo que queda libre crece exponencialmente.`],
    [r`P(t)=\frac{K}{1+A\,e^{-rt}},\qquad A=\frac{K-P_0}{P_0}`, r`Se despeja $P$ y se usa la condición inicial.`],
  ]} />
  <Example area="Biología" title="El momento de máximo crecimiento" ask={r`Con $r=0.4$ por día, $K=500$ y $P_0=20$, ¿cuándo crece más rápido la población, y a qué ritmo?`}>{r`
**Geometría.** El máximo de la parábola está en $P=K/2=250$. No hace falta derivar la solución.

**Tiempo.** $A=\frac{480}{20}=24$. La condición $P=K/2$ equivale a $Ae^{-rt}=1$:

$$t=\frac{\ln24}{0.4}\approx7.95\ \text{días}$$

**Ritmo.** $\frac{rK}{4}=50$ individuos por día.`}</Example>
  <Prose>{r`
## Cosechar sin agotar

Si se extraen $H$ individuos por unidad de tiempo, la ecuación es $P'=rP(1-P/K)-H$. Restar $H$ **baja la parábola**. Al bajar, sus dos cortes con el eje se acercan: el derecho es el equilibrio estable y el izquierdo, un umbral de extinción.

Cuando $H$ llega a la altura de la cima, $\frac{rK}{4}$, los dos cortes se funden. Si la supera, no queda ningún equilibrio y la población se extingue, sin importar cuántos individuos había. En la figura, con $r=0.5$ y $K=500$, ese límite es $62.5$.`}</Prose>
  <LogisticFigure />
  <Box kind="warn">{r`Este modelo no avisa con suavidad. Muy cerca del límite el sistema parece saludable, y un pequeño aumento de la cosecha elimina el equilibrio. Este cambio brusco se llama **bifurcación**, y es una lección importante para la gestión de recursos.`}</Box>
  <Check q={r`Una población logística tiene $K=800$. ¿Con qué tamaño crece más rápido?`} options={[
    [r`$800$`, false, r`Ahí el crecimiento es cero: es el equilibrio.`],
    [r`$400$`, true, r`Es la cima de la parábola, $K/2$. Mantener la población cerca de ese valor permite la mayor extracción.`],
    [r`Con el menor posible`, false, r`El ritmo *por individuo* es máximo ahí, pero hay muy pocos individuos.`],
  ]} />
  <Box kind="sum">{r`- El freno logístico es una parábola con dos equilibrios.
- El crecimiento máximo, $rK/4$, ocurre en $K/2$.
- Extraer más que ese máximo elimina el equilibrio.`}</Box>
  <Box kind="next">{r`Hasta ahora bastó una cantidad. En una epidemia hay al menos dos que se influyen: los que pueden enfermar y los que contagian.`}</Box>
</>);

export const Epidemias = () => (<>
  <Box kind="ask">{r`¿Por qué una epidemia se detiene antes de contagiar a toda la población?`}</Box>
  <Prose>{r`
Cuando varias cantidades se influyen mutuamente se obtiene un sistema. El modelo SIR no tiene una solución elemental, pero la geometría y RK4 permiten entenderlo por completo.`}</Prose>
  <SirStory />
  <Prose>{r`
El umbral también responde una pregunta de salud pública. Si una fracción suficiente ya es inmune, $S$ empieza por debajo de $\gamma/\beta=1/R_0$ y no hay brote. La fracción crítica es

$$1-\frac{1}{R_0}$$

Con $R_0=2.5$, es el 60 %. El modelo supone que todos se mezclan por igual, algo que no ocurre en la realidad, de modo que el número orienta, pero no sustituye a un estudio epidemiológico.`}</Prose>
  <Check q={r`Una enfermedad tiene $R_0=4$. ¿Qué fracción debe ser inmune para evitar un brote?`} options={[
    [r`$25\,\%$`, false, r`Ese es $1/R_0$, la fracción de susceptibles que se puede tolerar.`],
    [r`$75\,\%$`, true, r`$1-\frac14$. Cuanto más contagiosa es, mayor es la cobertura necesaria.`],
    [r`$100\,\%$`, false, r`No hace falta: basta con que cada enfermo contagie, en promedio, a menos de una persona.`],
  ]} />
  <Box kind="sum">{r`- Dos cantidades que se influyen forman un sistema de ecuaciones.
- Los contagios bajan cuando quedan pocos susceptibles, no cuando se acaban.
- El umbral $1/R_0$ decide si hay brote.`}</Box>
  <Box kind="next" title="Cierre del capítulo">{r`Empezamos con un velocímetro y un odómetro. Aprendimos a acumular cambios conocidos y, después, a predecir cuando el cambio depende del propio estado. Debajo de todo hay una misma imagen: áreas que se acumulan y pendientes que guían.`}</Box>
</>);

