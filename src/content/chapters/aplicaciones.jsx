import { Prose } from '../../components/Tex.jsx';
import { Box, Check, Example, Table } from '../../components/Blocks.jsx';
import { RevolutionFigure } from '../figures.jsx';
import { BetweenStory, LevelLab, Solid3D, NormalLab } from '../figs/apps.jsx';
import { PumpStory } from '../figs/apps1.jsx';

const r = String.raw;

export const Aplicaciones = ({ index }) => (<>
  <Box kind="ask">{r`¿Qué tienen en común el volumen de un tanque, el trabajo de una bomba y la probabilidad de un defecto?`}</Box>
  <Prose>{r`
Los tres se calculan igual. No comparten una fórmula, sino una **manera de pensar**:

1. **Cortar** el objeto en pedazos tan finos que en cada uno todo sea casi constante.
2. **Aproximar** el aporte de un pedazo típico con una multiplicación sencilla.
3. **Sumar** todos los pedazos: la suma se convierte en integral.

El trabajo intelectual está en el segundo paso. Una vez escrito el aporte $dQ$ de un pedazo, la integral se escribe sola. Las cinco secciones siguientes no son fórmulas para memorizar: son cinco ejemplos del mismo método.

## Un mapa para reconocer integrales`}</Prose>
  <Table head={['Se busca', 'Pedazo típico', 'Se corta en']} rows={[
    ['Área entre curvas', r`$(f-g)\,dx$`, 'franjas'],
    ['Volumen de revolución', r`$\pi r^2\,dx$`, 'discos'],
    ['Masa', r`$\rho(x)\,dx$`, 'trozos'],
    ['Trabajo', r`$F(x)\,dx$`, 'desplazamientos'],
    ['Energía', r`$P(t)\,dt$`, 'instantes'],
    ['Volumen que fluye', r`$Q(t)\,dt$`, 'instantes'],
    ['Probabilidad', r`$f_X(x)\,dx$`, 'intervalos'],
    ['Ingreso total', r`$r(t)\,dt$`, 'instantes'],
  ]} />
  <Check q={r`Las unidades de $f$ son $\text{g/L}$ y las de $q$, $\text{L/min}$. ¿Qué mide $\int f\,q\,dt$, con $t$ en minutos?`} options={[
    ['Una masa, en gramos', true, r`$\frac{\text g}{\text L}\cdot\frac{\text L}{\text{min}}\cdot\text{min}=\text g$. Revisar unidades es la forma más rápida de saber si el pedazo está bien planteado.`],
    ['Una concentración', false, r`Al multiplicar por el caudal y por el tiempo se cancelan los litros.`],
    ['Un volumen', false, r`Eso sería $\int q\,dt$, sin la concentración.`],
  ]} />
  <Box kind="sum">{r`- Cortar, aproximar un pedazo, sumar.
- Elige los cortes de modo que en cada pedazo todo sea casi constante.
- Las unidades de $dQ$ deben ser las de la cantidad buscada.`}</Box>
  {index}
</>);

export const AreaCurvas = () => (<>
  <Box kind="ask">{r`Dos procesos cuestan distinto cada mes. ¿Cuánto se ahorra en total al cambiar de uno a otro?`}</Box>
  <Prose>{r`
Si las dos cantidades fueran constantes, bastaría restarlas y multiplicar por el tiempo. Cuando cambian, la respuesta es el área encerrada entre sus gráficas. Los pedazos son **franjas** verticales, y su altura es una resta.`}</Prose>
  <BetweenStory />
  <Box kind="key" title="Área entre curvas">{r`$$A=\int_a^b\big(\text{techo}-\text{piso}\big)\,dx$$

Los límites suelen ser los puntos donde las curvas se cruzan.`}</Box>
  <Example area="Ingeniería Industrial" title="El excedente del consumidor" ask={r`La demanda de un producto es $p=40-q$ y la oferta es $p=10+0.5q$. Los compradores que habrían pagado más que el precio de equilibrio obtienen un ahorro. ¿Cuánto suma?`}>{r`
**Equilibrio.** $40-q=10+0.5q$ da $q=20$ y $p=20$.

**Pedazo típico.** La unidad número $q$ se habría vendido a $40-q$, pero se paga a $20$. Su comprador ahorra $(40-q)-20$. Es la altura de una franja entre la demanda y la recta del precio.

**Suma.**

$$\int_0^{20}(20-q)\,dq=\Big[20q-\tfrac{q^2}{2}\Big]_0^{20}=200$$

**En el dibujo** es un triángulo de base $20$ y altura $20$.`}</Example>
  <Example area="Ingeniería Industrial" title="Cuándo se paga una máquina" ask={r`Una máquina nueva reduce los costos a un ritmo de $R(t)=12-t$ millones por año, pero su mantenimiento cuesta $M(t)=2t$ millones por año. ¿Hasta cuándo conviene usarla y cuánto se gana en total?`}>{r`
**Hasta cuándo.** Mientras $R>M$. Se igualan cuando $12-t=2t$, en $t=4$ años.

**Ganancia.** El área entre las dos curvas hasta el cruce:

$$\int_0^4(12-3t)\,dt=\Big[12t-\tfrac32t^2\Big]_0^4=24\ \text{millones}$$

**Después del cruce** cada mes adicional resta. El momento de reemplazar la máquina no es cuando deja de funcionar, sino cuando las curvas se cruzan.`}</Example>
  <Prose>{r`
## Franjas horizontales

A veces conviene cortar en horizontal. Si la región está limitada a la derecha por $x=d(y)$ y a la izquierda por $x=i(y)$, cada franja mide $d(y)-i(y)$ de largo y $dy$ de grosor. La región entre $y=\sqrt x$, el eje $x$ y la recta $x=4$ se puede calcular de las dos maneras:

$$\int_0^4\sqrt x\,dx=\int_0^2(4-y^2)\,dy=\frac{16}{3}$$

Elige la orientación en la que una sola fórmula describa todas las franjas.`}</Prose>
  <Check q={r`¿Qué representa $\int_0^2(f-g)\,dx=0$ si $f\neq g$?`} options={[
    [r`Que las curvas coinciden`, false, r`Pueden ser muy distintas.`],
    [r`Que se compensan: a veces gana una y a veces la otra`, true, r`Las zonas donde $f>g$ y donde $f<g$ tienen la misma área. La integral es un balance.`],
    [r`Que el área entre ellas es cero`, false, r`El área geométrica es $\int|f-g|\,dx$, y es positiva.`],
  ]} />
  <Box kind="sum">{r`- La altura de la franja es techo menos piso.
- Los cruces dan los límites y los puntos donde hay que partir.
- En economía e ingeniería, el área entre curvas suele ser un ahorro o una pérdida acumulados.`}</Box>
  <Box kind="next">{r`Hay un caso particular muy útil: comparar una curva con una recta horizontal elegida para que lo que sobra y lo que falta sean iguales.`}</Box>
</>);

export const Promedio = () => (<>
  <Box kind="ask">{r`¿Cuál fue la temperatura promedio de ayer, si cambió en cada instante?`}</Box>
  <Prose>{r`
Con diez mediciones se suman y se divide por diez. Con infinitas, no podemos sumar una por una, pero sí integrar. El dibujo lo explica mejor.

Imagina que la región bajo la curva es agua contenida entre dos paredes. Si la dejas reposar, se nivela. La altura a la que queda es el **valor promedio** de la función: un rectángulo con la misma base y la misma área.`}</Prose>
  <LevelLab />
  <Box kind="key" title="Valor promedio">{r`$$\bar f=\frac{1}{b-a}\int_a^bf(x)\,dx$$

Si $f$ es continua, alcanza ese valor en algún punto: el nivel del agua siempre corta la curva.`}</Box>
  <Example area="Biología" title="La temperatura de un invernadero" ask={r`Entre las 6:00 y las 18:00, la temperatura de un invernadero es $T(t)=15+10\operatorname{sen}(\pi t/12)$ °C, con $t$ en horas desde las 6:00. Halla el promedio y compáralo con la media entre el máximo y el mínimo.`}>{r`
$$\bar T=\frac1{12}\int_0^{12}\left(15+10\operatorname{sen}\tfrac{\pi t}{12}\right)dt$$

$$=15+\frac{20}{\pi}\approx21.4\ \text{°C}$$

**La media de los extremos** es $\frac{15+25}{2}=20$ °C, más baja.

**Por qué no coinciden.** El seno pasa más tiempo cerca de su máximo que de su mínimo. El promedio verdadero tiene en cuenta *cuánto dura* cada valor.`}</Example>
  <Example area="Ingeniería en Energía" title="Por qué la red es de 120 V" ask={r`El voltaje de una toma eléctrica es $V(t)=170\operatorname{sen}(\omega t)$. Su promedio es cero, y sin embargo calienta una resistencia. ¿Qué voltaje constante produciría el mismo calor?`}>{r`
**Qué hay que promediar.** La potencia en una resistencia es $V^2/R$. Importa el promedio de $V^2$, no el de $V$.

**Promediar el cuadrado.** Como $\operatorname{sen}^2\theta=\frac{1-\cos2\theta}{2}$ y el coseno se cancela en un periodo:

$$\overline{V^2}=\frac{170^2}{2}$$

**Voltaje equivalente.** $V_{\text{ef}}=\sqrt{170^2/2}=\frac{170}{\sqrt2}\approx120$ V.

Se llama **valor eficaz**. Los 120 V de la etiqueta no son un máximo ni un promedio simple: son la raíz del promedio del cuadrado.`}</Example>
  <Check q={r`Un auto recorre la mitad de la *distancia* a 40 km/h y la otra mitad a 120 km/h. ¿Su velocidad promedio es 80 km/h?`} options={[
    [r`Sí`, false, r`Sería cierto si hubiera ido la mitad del **tiempo** a cada velocidad.`],
    [r`No, es menor`, true, r`Pasa más tiempo yendo despacio. Para 120 km, tarda $1.5+0.5=2$ h: 60 km/h. El promedio pesa según la duración.`],
    [r`No, es mayor`, false, r`El tramo lento dura más y pesa más.`],
  ]} />
  <Box kind="sum">{r`- El valor promedio es la altura del rectángulo con la misma área.
- Pondera cada valor por el tiempo que dura.
- Decide primero *qué* cantidad debe promediarse: en potencia eléctrica, el cuadrado del voltaje.`}</Box>
  <Box kind="next">{r`Hasta aquí cortamos regiones planas. Los mismos cortes, en el espacio, producen rebanadas.`}</Box>
</>);

export const Volumenes = () => (<>
  <Box kind="ask">{r`¿Cuánto líquido cabe en un recipiente cuya forma no aparece en ninguna tabla de fórmulas?`}</Box>
  <Prose>{r`
Córtalo en **rebanadas**, como un pan. Si conoces el área $A(x)$ de cada corte, el volumen de una rebanada es $A(x)\,dx$, y

$$V=\int_a^bA(x)\,dx$$

El caso más frecuente en ingeniería es el de los sólidos que se obtienen al girar un perfil.`}</Prose>
  <Solid3D />
  <Prose>{r`En la práctica, y también en la computadora, se empieza con un número finito de discos. Compara la suma con la integral mientras aumentas su número.`}</Prose>
  <RevolutionFigure />
  <Example area="Ingeniería Química" title="Una pieza con hueco: arandelas" ask={r`La región entre $y=x$ y $y=x^2$, con $0\le x\le1$, gira alrededor del eje $x$. Halla el volumen de la pieza.`}>{r`
**Qué se ve en un corte.** Un círculo grande, de radio $x$, con un agujero de radio $x^2$: una arandela. En $[0,1]$ se cumple $x\ge x^2$, así que la recta es el borde exterior.

$$A(x)=\pi x^2-\pi(x^2)^2=\pi(x^2-x^4)$$

**Suma.**

$$V=\pi\int_0^1(x^2-x^4)\,dx$$

$$=\pi\left(\tfrac13-\tfrac15\right)=\frac{2\pi}{15}\approx0.419$$

**Error frecuente.** Escribir $\pi(x-x^2)^2$. Se restan las **áreas** de los círculos, no los radios.`}</Example>
  <Example area="Ingeniería Industrial" title="La capacidad de un embudo" ask={r`Un embudo cónico tiene 12 cm de altura y 6 cm de radio en la boca. Deduce su volumen sin usar la fórmula del cono.`}>{r`
**Perfil.** Con $x$ medido desde la punta, el radio crece de manera uniforme: $r(x)=\frac{6}{12}x=\frac x2$.

**Suma de discos.**

$$V=\pi\int_0^{12}\frac{x^2}{4}\,dx=\frac{\pi}{4}\cdot\frac{12^3}{3}=144\pi\approx452\ \text{cm}^3$$

**De dónde sale el tercio.** El cilindro que lo contiene mide $\pi\cdot36\cdot12=432\pi$, justo el triple. El $\frac13$ de la fórmula del cono es el de $\int x^2dx=\frac{x^3}3$: las áreas de los cortes crecen como un cuadrado.`}</Example>
  <Prose>{r`
## Cuando los cortes no son círculos

El método no exige que haya giro. Una pirámide de base cuadrada tiene cortes cuadrados; una carpa puede tener cortes triangulares; un órgano, en una tomografía, tiene cortes irregulares cuya área se mide en cada imagen. En todos vale $V=\int A(x)\,dx$, y en el último la integral se calcula con el método del trapecio o el de Simpson.`}</Prose>
  <Check q={r`Se duplica el radio de un perfil en todos sus puntos. ¿Qué ocurre con el volumen de revolución?`} options={[
    [r`Se duplica`, false, r`El radio está al cuadrado en el área de cada disco.`],
    [r`Se multiplica por 4`, true, r`$\pi(2r)^2=4\pi r^2$ en cada rebanada, y la longitud no cambia.`],
    [r`Se multiplica por 8`, false, r`Eso ocurriría si también se duplicara la longitud.`],
  ]} />
  <Box kind="sum">{r`- Un volumen es la suma de las áreas de sus cortes.
- Al girar un perfil los cortes son discos; si hay hueco, arandelas.
- Se restan las áreas de los círculos, nunca los radios.`}</Box>
  <Box kind="next">{r`Las rebanadas también sirven cuando lo que se suma no es volumen, sino esfuerzo: cada capa de agua de un tanque exige un trabajo diferente.`}</Box>
</>);

export const TrabajoVar = () => (<>
  <Box kind="ask">{r`¿Cuánta energía cuesta vaciar un tanque, si el agua del fondo tiene que subir más que la de arriba?`}</Box>
  <Prose>{r`
Si la fuerza es constante, el trabajo es *fuerza × distancia*: un rectángulo. Si cambia con la posición, en un tramo muy corto casi no varía, y el aporte es $dW=F(x)\,dx$. El trabajo es el área bajo la gráfica de la fuerza.

Con un resorte, $F=kx$ es una recta que pasa por el origen, y el área es un triángulo: $W=\frac12kx^2$. De ahí viene el $\frac12$ de esa conocida fórmula. Para $k=200$ N/m y un estiramiento de $0.3$ m, el trabajo es $9$ J.

## Bombear: cada capa sube una distancia distinta

En un resorte cambia la fuerza. Al vaciar un tanque cambia la **distancia**. La clave es elegir los cortes de modo que en cada pedazo todo suba lo mismo.`}</Prose>
  <PumpStory />
  <Example area="Ingeniería en Energía" title="Vaciar un tanque por arriba" ask={r`Un tanque cilíndrico de radio 1 m y altura 3 m está lleno de agua ($9800$ N/m³). ¿Qué trabajo mínimo requiere bombear toda el agua hasta el borde superior?`}>{r`
**Cómo cortar.** No todas las partículas suben lo mismo: las del fondo recorren más. Pero todas las de una **misma capa horizontal** suben igual. Cortamos en capas.

**Capa típica** a altura $y$, de grosor $dy$:

- peso: $9800\cdot\pi\cdot1^2\,dy$
- distancia hasta el borde: $3-y$

$$dW=9800\,\pi\,(3-y)\,dy$$

**Suma.**

$$W=9800\pi\int_0^3(3-y)\,dy=9800\pi\cdot4.5$$

$$\approx138\,544\ \text{J}\approx0.0385\ \text{kWh}$$

**Interpretación.** Equivale a subir todo el peso la distancia media, $1.5$ m.`}</Example>
  <Example area="Física" title="Subir una cadena" ask={r`Una cadena de 20 m que pesa 30 N por metro cuelga de una azotea. ¿Qué trabajo requiere subirla completa?`}>{r`
**Pedazo típico.** El trozo que está a una profundidad $y$ pesa $30\,dy$ y debe subir $y$ metros:

$$W=\int_0^{20}30y\,dy=15\cdot400=6000\ \text{J}$$

**Otra manera de cortar.** Mira el proceso en el tiempo: cuando ya subieron $x$ metros, cuelgan $20-x$, y la fuerza es $30(20-x)$. Entonces $W=\int_0^{20}30(20-x)\,dx=6000$ J. Son dos cortes diferentes de la misma región.

**Comprobar.** El peso total es 600 N y el centro de la cadena sube 10 m: $600\cdot10=6000$ J.`}</Example>
  <Check q={r`Para sacar la mitad **superior** del agua de un tanque cilíndrico, ¿qué parte del trabajo total se necesita?`} options={[
    [r`La mitad`, false, r`Es la mitad del agua, pero la que menos sube.`],
    [r`Un cuarto`, true, r`El trabajo hasta la profundidad $d$ es proporcional a $d^2$. Con la mitad de la profundidad, $\left(\frac12\right)^2=\frac14$.`],
    [r`Tres cuartos`, false, r`Eso es lo que cuesta la mitad inferior.`],
  ]} />
  <Box kind="sum">{r`- El trabajo es el área bajo la gráfica de la fuerza.
- Se corta de manera que cada pedazo recorra una única distancia.
- Comprueba con el centro de masa: peso total por lo que sube el centro.`}</Box>
  <Box kind="next">{r`La última aplicación no trata de objetos, sino de incertidumbre. Pero el dibujo es el de siempre: un área bajo una curva.`}</Box>
</>);

export const Probabilidad = () => (<>
  <Box kind="ask">{r`Si una pieza puede medir cualquier valor dentro de un rango, ¿cómo se le asigna una probabilidad?`}</Box>
  <Prose>{r`
En una variable continua no preguntamos por la probabilidad de un valor exacto, que es cero, sino por la de un intervalo. La **densidad** $f_X$ indica qué tan concentrada está la probabilidad en cada zona, igual que la densidad de la varilla indicaba dónde había más masa. La probabilidad es el área, y el área total vale 1.`}</Prose>
  <Box kind="key" title="Densidad de probabilidad">{r`$$P(a\le X\le b)=\int_a^bf_X(x)\,dx$$

$$f_X\ge0,\quad\int_{-\infty}^{\infty}f_X(x)\,dx=1$$`}</Box>
  <NormalLab />
  <Prose>{r`
La densidad normal es $\frac{1}{\sqrt{2\pi}}e^{-z^2/2}$, y su antiderivada no es elemental. Las tablas de estadística y las calculadoras obtienen esos valores con métodos numéricos como los de la sección 1.2.`}</Prose>
  <Example area="Ingeniería Industrial" title="Piezas dentro de tolerancia" ask={r`El diámetro de un eje sigue una distribución normal con media 20 mm y desviación 0.02 mm. Se aceptan los ejes entre 19.97 y 20.03 mm. ¿Qué porcentaje se rechaza?`}>{r`
**Estandarizar.** Es una sustitución: con $z=\frac{x-20}{0.02}$ los límites pasan a ser $-1.5$ y $1.5$.

**Área.** En la figura anterior, $P(-1.5\le Z\le1.5)\approx0.8664$.

**Rechazo.** Un 13.4 %, mucho para una línea de producción. Si la desviación bajara a 0.01 mm, los límites serían $\pm3$ y el rechazo, 0.27 %. Reducir la variabilidad a la mitad divide los defectos por 50.`}</Example>
  <Example area="Ingeniería de Sistemas" title="La vida de un disco duro" ask={r`El tiempo hasta la primera falla de un disco tiene densidad $f(t)=\frac1\mu e^{-t/\mu}$, con $\mu=5$ años. ¿Qué probabilidad hay de que falle durante la garantía de 2 años? ¿Y de que dure más de 10?`}>{r`
**Garantía.**

$$P(T\le2)=\int_0^2\tfrac15e^{-t/5}\,dt=\Big[-e^{-t/5}\Big]_0^2$$

$$=1-e^{-0.4}\approx0.330$$

**Más de 10 años.** Lo que queda del área total: $e^{-2}\approx0.135$.

**Cuidado con la media.** La vida media es 5 años, pero el 63 % falla antes: $1-e^{-1}\approx0.632$. Unos pocos discos muy duraderos elevan el promedio.`}</Example>
  <Check q={r`Una densidad vale $f(x)=3$ en un pequeño intervalo. ¿Es un error?`} options={[
    [r`Sí, una probabilidad no puede pasar de 1`, false, r`La altura no es una probabilidad; el área sí lo es.`],
    [r`No, si el área total es 1`, true, r`Por ejemplo, $f=3$ en $[0,\frac13]$. La densidad tiene unidades de probabilidad *por unidad de* $x$.`],
    [r`Depende de la media`, false, r`La media no limita la altura de la densidad.`],
  ]} />
  <Box kind="sum">{r`- La probabilidad de un intervalo es el área bajo la densidad.
- La altura no es una probabilidad: puede ser mayor que 1.
- Estandarizar es hacer una sustitución.`}</Box>
  <Box kind="next">{r`Hasta aquí conocíamos el ritmo de cambio como función del **tiempo** o de la **posición**. Pero una taza de café se enfría según lo caliente que esté, y una población crece según cuántos individuos haya. El ritmo depende de la propia incógnita. Necesitamos otra herramienta.`}</Box>
</>);

