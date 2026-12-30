import { Prose } from '../../components/Tex.jsx';
import { Box, Check, Derive, Example, Table } from '../../components/Blocks.jsx';
import { SliceStory, MorphStory, GalleryLab, FocusStory, TwistStory, EllipsoidLab, RoofStory, LocateStory } from '../figs/quadrics.jsx';

const r = String.raw;

export const AperturaMulti = ({ index }) => (<>
  <Box kind="ask">{r`¿Cómo se estudia algo que depende de varias cosas a la vez: el costo de dos insumos, la temperatura de cada punto de una placa, la altura de un terreno?`}</Box>
  <Prose>{r`
En el capítulo 1 había una variable y las gráficas eran curvas. En el capítulo 2 aprendimos a manejar muchas cantidades juntas, pero las relaciones entre ellas eran siempre lineales. Ahora se unen las dos ideas: funciones curvas de varias variables. Sus gráficas son **superficies**.

Una superficie parece mucho más complicada que una curva. La estrategia de este capítulo es no mirarla toda de una vez:

- **cortarla**, para ver curvas conocidas;
- **acercarse** a un punto, hasta que parezca un plano.

La primera idea permite reconocer formas. La segunda permite calcular con ellas.`}</Prose>
  <Box kind="geo">{r`De lejos, una superficie se conoce por sus cortes. De cerca, por su plano tangente.`}</Box>
  <Prose>{r`
## El recorrido

Empezaremos por las cuádricas (3.1), las superficies curvas más sencillas, y por los objetos que se construyen con ellas (3.2): antenas, torres, cubiertas. Después definiremos la derivada en varias direcciones (3.3), y la usaremos para estimar errores, seguir el calor y encontrar la mejor decisión posible (3.4).

Las figuras en tres dimensiones **se pueden girar**: arrástralas con el ratón o con el dedo.`}</Prose>
  {index}
</>);

export const Cuadricas = () => (<>
  <Box kind="ask">{r`¿Cómo se adivina la forma de una superficie con solo leer su ecuación?`}</Box>
  <Prose>{r`
Una **cuádrica** es el conjunto de puntos del espacio que cumplen una ecuación de segundo grado en tres variables:

$$Ax^2+By^2+Cz^2+Dxy+Exz+Fyz$$

$$+\,Gx+Hy+Iz+J=0$$

Son las hermanas mayores de las cónicas. En el plano, el segundo grado da circunferencias, elipses, parábolas e hipérbolas. En el espacio da superficies cuyos cortes son, precisamente, esas curvas. Esa es la herramienta para reconocerlas.`}</Prose>
  <SliceStory />
  <Box kind="key" title="Cómo leer una cuádrica">{r`1. Fija $z=c$ y reconoce la cónica que queda. Observa cómo cambia con $c$.
2. Haz lo mismo con $x=c$ y con $y=c$.
3. Busca los valores de $c$ para los que no queda nada: ahí termina la superficie.`}</Box>
  <Prose>{r`
## Un cono y sus dos vecinos

Cambiar un solo número de la ecuación puede transformar por completo la superficie. Sigue lo que ocurre alrededor del cono.`}</Prose>
  <MorphStory />
  <Prose>{r`
## Las formas básicas

Con los ejes bien colocados, toda cuádrica que no sea un caso degenerado (planos, rectas, un punto o nada) es una de estas:`}</Prose>
  <Table head={['Nombre', 'Ecuación', 'Cortes horizontales', 'Cortes verticales']} rows={[
    ['Elipsoide', r`$\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$`, 'elipses', 'elipses'],
    ['Paraboloide elíptico', r`$z=\frac{x^2}{a^2}+\frac{y^2}{b^2}$`, 'elipses', 'parábolas'],
    ['Paraboloide hiperbólico', r`$z=\frac{x^2}{a^2}-\frac{y^2}{b^2}$`, 'hipérbolas', 'parábolas'],
    ['Hiperboloide de una hoja', r`$\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=1$`, 'elipses', 'hipérbolas'],
    ['Hiperboloide de dos hojas', r`$\frac{x^2}{a^2}+\frac{y^2}{b^2}-\frac{z^2}{c^2}=-1$`, 'elipses o nada', 'hipérbolas'],
    ['Cono', r`$\frac{x^2}{a^2}+\frac{y^2}{b^2}=\frac{z^2}{c^2}$`, 'elipses', 'hipérbolas, o dos rectas'],
    ['Cilindro', 'falta una variable', 'la misma curva siempre', 'rectas'],
  ]} />
  <GalleryLab />
  <Box kind="geo">{r`Los signos cuentan la historia. Tres cuadrados con el mismo signo: superficie cerrada. Un signo distinto: hiperboloide o cono. Una variable sin cuadrado: paraboloide. Una variable ausente: cilindro, que se prolonga sin cambios en esa dirección.`}</Box>
  <Example area="Técnica" title="Ordenar una ecuación" ask={r`Identifica la superficie $x^2+2y^2+z^2-4x+4y-6z+11=0$.`}>{r`
**Completar cuadrados**, agrupando por variable:

$$(x-2)^2-4+2(y+1)^2-2$$

$$+\,(z-3)^2-9+11=0$$

$$(x-2)^2+2(y+1)^2+(z-3)^2=4$$

**Dividir por 4:**

$$\frac{(x-2)^2}{4}+\frac{(y+1)^2}{2}+\frac{(z-3)^2}{4}=1$$

**Leer.** Es un elipsoide con centro en $(2,-1,3)$ y semiejes $2$, $\sqrt2$ y $2$. Los términos de primer grado solo indicaban que el centro no está en el origen.`}</Example>
  <Prose>{r`
## Cuando hay simetría de giro

Si $x$ e $y$ aparecen solo en la combinación $x^2+y^2$, la superficie se obtiene girando una curva alrededor del eje $z$. Conviene entonces medir la distancia al eje:

$$\rho=\sqrt{x^2+y^2},\qquad x=\rho\cos\theta,\qquad y=\rho\operatorname{sen}\theta$$

El cono $x^2+y^2=2z^2$ se escribe $\rho=\sqrt2\,|z|$: dos rectas que giran. Son los sólidos de revolución de 1.3.3, vistos ahora desde su ecuación.`}</Prose>
  <Box kind="warn">{r`Para recuperar el ángulo, $\tan\theta=\frac yx$, con $y$ en el numerador. Como el cociente no distingue cuadrantes opuestos, en Python usa \`np.arctan2(y, x)\`.`.replaceAll('\\`', '`')}</Box>
  <Check q={r`¿Qué superficie es $y=x^2$ en el espacio?`} options={[
    [r`Una parábola`, false, r`En el plano sí. En el espacio, $z$ puede tomar cualquier valor.`],
    [r`Un cilindro parabólico`, true, r`Falta $z$: la misma parábola se repite a todas las alturas, como una canaleta.`],
    [r`Un paraboloide`, false, r`Para eso harían falta dos variables al cuadrado y una de primer grado.`],
  ]} />
  <Box kind="sum">{r`- Una superficie se reconoce por sus trazas.
- Los signos de los cuadrados deciden el tipo.
- El cono separa los hiperboloides de una y de dos hojas.`}</Box>
  <Box kind="next">{r`Estas formas no son solo ejercicios de clasificación. Cada una tiene una propiedad geométrica que la ingeniería aprovecha.`}</Box>
</>);

export const AplicacionesCuad = ({ index }) => (<>
  <Box kind="ask">{r`¿Por qué las antenas, las torres de una central y algunos techos tienen formas tan particulares?`}</Box>
  <Prose>{r`
No es por estética. Cada cuádrica hace algo que ninguna otra superficie hace igual de bien. Si reconoces la propiedad que necesitas, la forma viene dada:`}</Prose>
  <Table head={['Se necesita…', 'La propiedad', 'La cuádrica']} rows={[
    ['concentrar rayos paralelos en un punto', 'todos los rebotes pasan por el foco', '3.2.1 Paraboloide'],
    ['una pared curva y rígida, hecha con vigas rectas', 'contiene dos familias de rectas', '3.2.2 Hiperboloide de una hoja'],
    ['describir un cuerpo redondeado con tres medidas', 'es una esfera estirada', '3.2.3 Elipsoide'],
    ['cubrir un espacio amplio con poco material', 'es arco y cable a la vez', '3.2.4 Paraboloide hiperbólico'],
    ['localizar un emisor sin saber cuándo emitió', 'diferencia de distancias constante', '3.2.5 Hiperboloide de dos hojas'],
  ]} />
  {index}
</>);

export const Antenas = () => (<>
  <Box kind="ask">{r`La señal de un satélite llega debilísima. ¿Cómo la reúne una antena en un solo punto?`}</Box>
  <Prose>{r`
La señal de un satélite, la luz de una estrella y la radiación del Sol llegan desde tan lejos que sus rayos son prácticamente paralelos. Una antena los recoge en una superficie grande y los dirige a un receptor pequeño. Para que lleguen **todos**, la forma tiene que ser exactamente un paraboloide.`}</Prose>
  <FocusStory />
  <Box kind="key" title="Paraboloide circular">{r`$$z=\frac{x^2+y^2}{4p}$$

El foco está en $(0,0,p)$. Si el borde tiene radio $R$ y la profundidad es $d$:

$$p=\frac{R^2}{4d}$$`}</Box>
  <Derive title={r`todos los caminos miden lo mismo`} steps={[
    [r`\text{distancia al foco}=\sqrt{x^2+(z-p)^2}`, r`Un punto $(x,z)$ de la parábola y el foco $(0,p)$.`],
    [r`=\sqrt{4pz+z^2-2pz+p^2}`, r`En la parábola, $x^2=4pz$.`],
    [r`=\sqrt{(z+p)^2}=z+p`, r`Aparece un cuadrado perfecto. La raíz desaparece.`],
    [r`(h-z)+(z+p)=h+p`, r`El camino total de un rayo que baja desde una altura $h$, rebota y llega al foco. ¡La $z$ se cancela! Todos los rayos recorren lo mismo y llegan en fase.`],
  ]} />
  <Example area="Ingeniería de Sistemas" title="Dónde va el receptor" ask={r`Una antena mide 3 m de diámetro y 45 cm de profundidad. ¿A qué distancia del fondo se coloca el receptor? ¿Cuánta agua retendría si quedara mirando hacia arriba?`}>{r`
**Foco.** Con $R=1.5$ y $d=0.45$:

$$p=\frac{1.5^2}{4(0.45)}=1.25\ \text{m}$$

**Volumen.** A la altura $z$ el corte es un círculo de área $\pi\cdot4pz$. Es una suma de discos como en 1.3.3:

$$V=\int_0^{d}4\pi p\,z\,dz=2\pi p\,d^2=\tfrac12\pi R^2d\approx1.59\ \text{m}^3$$

Es la mitad del cilindro que la contiene: más de tonelada y media de agua. Por eso los platos grandes llevan desagües.`}</Example>
  <Example area="Ingeniería en Energía" title="Un horno solar" ask={r`Un disco parabólico de 5 m de diámetro recibe 900 W/m² y refleja el 70 % hacia un receptor circular de 25 cm de diámetro. ¿Qué potencia llega y cuántas veces se concentra?`}>{r`
**Potencia.** Cuenta el área que ve el Sol, es decir, la del círculo de la boca, no la de la superficie curva:

$$900\cdot\pi(2.5)^2\cdot0.7\approx12.4\ \text{kW}$$

**Concentración geométrica.** El cociente de las áreas:

$$\left(\frac{5}{0.25}\right)^2=400$$

**¿Por qué no un receptor aún menor?** El Sol no es un punto: ocupa medio grado en el cielo, y su imagen en el foco tiene un tamaño mínimo.`}</Example>
  <Check q={r`En un faro de automóvil, la lámpara está en el foco de un reflector parabólico. ¿Qué pasa si se acerca al fondo?`} options={[
    [r`El haz sale paralelo igualmente`, false, r`Solo sale paralelo si la luz parte del foco.`],
    [r`El haz se abre`, true, r`Los rayos dejan de salir paralelos y divergen. Algunas linternas usan justo ese movimiento para ampliar el haz.`],
    [r`Se apaga`, false, r`La luz sigue saliendo, pero en otras direcciones.`],
  ]} />
  <Box kind="sum">{r`- El paraboloide lleva los rayos paralelos al eje hasta el foco.
- Diámetro y profundidad determinan dónde está: $p=R^2/4d$.
- La energía captada depende del área de la boca.`}</Box>
  <Box kind="next">{r`La antena aprovecha cómo refleja la superficie. La siguiente aplicación aprovecha de qué está hecha: de líneas rectas.`}</Box>
</>);

export const Torres = () => (<>
  <Box kind="ask">{r`¿Cómo se construye una enorme pared curva usando solamente vigas rectas?`}</Box>
  <Prose>{r`
Las torres de enfriamiento de las centrales térmicas superan a veces los 150 metros de altura, con paredes de concreto de unos pocos decímetros de espesor. Su silueta, ancha abajo y estrecha en el cuello, es la de un **hiperboloide de una hoja**.

Puedes fabricar uno en casa con dos aros y varios hilos.`}</Prose>
  <TwistStory />
  <Derive title={r`los hilos rectos forman un hiperboloide`} steps={[
    [r`P(s)=\big(R\cos\alpha,\,-sR\operatorname{sen}\alpha,\,sH\big)\ \text{con}\ \alpha=\tfrac\varphi2`, r`Un hilo, colocado de forma simétrica. Con $s=-1$ está en el aro de abajo y con $s=1$, en el de arriba.`],
    [r`x^2+y^2=R^2\cos^2\alpha+s^2R^2\operatorname{sen}^2\alpha`, r`Distancia al eje, al cuadrado. Es la misma para todos los hilos, porque son giros de este.`],
    [r`x^2+y^2=a^2+\frac{R^2\operatorname{sen}^2\alpha}{H^2}\,z^2`, r`Se sustituye $s=z/H$ y se llama $a=R\cos\alpha$ al radio de la cintura.`],
    [r`\frac{x^2+y^2}{a^2}-\frac{z^2}{c^2}=1`, r`Con $c=\frac{H}{\tan\alpha}$. Un signo negativo y un 1 a la derecha: hiperboloide de una hoja.`],
  ]} />
  <Box kind="geo">{r`Una pared cilíndrica fina se abolla con facilidad, como una lata. En el hiperboloide, un corte horizontal se curva hacia dentro y uno vertical, hacia fuera. Esa doble curvatura la hace mucho más rígida con el mismo material.`}</Box>
  <Example area="Ingeniería en Energía" title="Las medidas de una torre" ask={r`El cuello de una torre tiene 25 m de radio. La base, 100 m más abajo, tiene 45 m de radio, y la boca está 30 m por encima del cuello. Halla la ecuación, el radio de la boca y el volumen de aire.`}>{r`
**Ejes.** Ponemos $z=0$ en el cuello: $a=25$. En la base, $\rho=45$ y $z=-100$:

$$\frac{45^2}{25^2}-\frac{100^2}{c^2}=1$$

$$c^2=\frac{10\,000}{2.24}\approx4464\;\Rightarrow\;c\approx66.8\ \text{m}$$

**Boca.** Con $z=30$:

$$\rho=25\sqrt{1+\frac{900}{4464}}\approx27.4\ \text{m}$$

**Volumen.** Discos de área $\pi\cdot625\left(1+\frac{z^2}{c^2}\right)$ entre $-100$ y $30$:

$$V=625\pi\left[z+\frac{z^3}{3c^2}\right]_{-100}^{30}\approx4.06\times10^5\ \text{m}^3$$`}</Example>
  <Check q={r`Dos ruedas dentadas en ejes que se cruzan sin cortarse pueden tener forma de hiperboloide. ¿Por qué?`} options={[
    [r`Porque son más ligeras`, false, r`El peso depende del grosor, no de esta propiedad.`],
    [r`Porque dos hiperboloides pueden tocarse a lo largo de una recta`, true, r`Comparten una de sus rectas. Los dientes trabajan en toda esa línea de contacto y no en un solo punto.`],
    [r`Porque giran más rápido`, false, r`La relación de velocidades depende de los tamaños.`],
  ]} />
  <Box kind="sum">{r`- Al girar una recta alrededor de un eje que no corta, se genera un hiperboloide de una hoja.
- Por cada punto pasan dos rectas de la superficie.
- La doble curvatura le da rigidez con poco material.`}</Box>
  <Box kind="next">{r`Ahora una forma cerrada: la que toma casi todo lo que en la naturaleza es *redondo, pero no del todo*.`}</Box>
</>);

export const Elipsoides = () => (<>
  <Box kind="ask">{r`¿Qué forma tiene la Tierra, si no es una esfera? ¿Y una bacteria, una semilla o un tanque de gas?`}</Box>
  <Prose>{r`
Una esfera se describe con un número. Un **elipsoide**, con tres: sus semiejes $a$, $b$ y $c$. Es el modelo natural de un cuerpo redondeado que mide distinto en cada dirección, y basta medirlo a lo largo de tres ejes.

$$\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$$

Geométricamente es una esfera de radio 1 estirada por los factores $a$, $b$ y $c$.`}</Prose>
  <EllipsoidLab />
  <Derive title={r`el volumen, sin integrar`} steps={[
    [r`(u,v,w)\mapsto(au,\,bv,\,cw)`, r`Esta transformación lleva la esfera $u^2+v^2+w^2=1$ al elipsoide.`],
    [r`\det\begin{pmatrix}a&0&0\\0&b&0\\0&0&c\end{pmatrix}=abc`, r`Es lineal, y en 2.3 vimos que el determinante es el factor de área. En el espacio es el factor de volumen.`],
    [r`V=abc\cdot\frac43\pi`, r`El volumen de la esfera, multiplicado por ese factor.`],
  ]} />
  <Box kind="warn">{r`Con la **superficie** no hay un atajo así: cada parte se estira de manera diferente. El área exacta de un elipsoide no tiene fórmula elemental en general, y el valor de la figura es una aproximación con un error de alrededor del 1 %.`}</Box>
  <Example area="Biología" title="Volumen de una célula" ask={r`Al microscopio, una célula mide 10 µm de largo y 6 µm de ancho, y se supone simétrica alrededor de su eje largo. Estima su volumen y el radio de la esfera equivalente.`}>{r`
**Semiejes.** Son la mitad de las medidas: $a=5$ y $b=c=3$ µm.

$$V=\tfrac43\pi(5)(3)(3)=60\pi\approx188.5\ \text{µm}^3$$

**Esfera equivalente.** $r=\sqrt[3]{45}\approx3.56$ µm.

**Por qué importa la forma.** Para un mismo volumen, la esfera tiene la menor superficie. Una célula alargada tiene más membrana para intercambiar nutrientes. Compruébalo con la *superficie extra* de la figura.`}</Example>
  <Example area="Ingeniería de Sistemas" title="La Tierra en el GPS" ask={r`El sistema de referencia WGS 84 modela la Tierra con radio ecuatorial $a=6378.137$ km y polar $b=6356.752$ km. ¿Cuánto se aparta de una esfera? ¿Se notaría en un globo de 30 cm?`}>{r`
**Diferencia.** $a-b\approx21.4$ km: la Tierra está achatada un 0.34 %.

**Esfera de igual volumen.** $\sqrt[3]{a^2b}\approx6371$ km, el valor que suele citarse como radio de la Tierra.

**En el globo.** Con 150 mm de radio, la diferencia sería $150\cdot0.0034\approx0.5$ mm. A simple vista, una esfera.

**En un GPS.** Un error de 21 km es inaceptable. Por eso los receptores calculan con el elipsoide.`}</Example>
  <Check q={r`Un huevo se modela como un elipsoide. Si todas sus medidas aumentan un 10 %, ¿cuánto aumenta su volumen?`} options={[
    [r`$10\,\%$`, false, r`Eso ocurriría si creciera en una sola dirección.`],
    [r`$30\,\%$`, false, r`Es una buena aproximación, pero no exacta: $3\times10\,\%$ es el diferencial de 3.4.1.`],
    [r`$33.1\,\%$`, true, r`$1.1^3=1.331$. Los tres factores se multiplican.`],
  ]} />
  <Box kind="sum">{r`- Un elipsoide es una esfera transformada por una matriz diagonal.
- Su volumen es $\frac43\pi abc$; su superficie no tiene fórmula simple.
- Entre todas las formas con el mismo volumen, la esfera tiene la menor superficie.`}</Box>
  <Box kind="next">{r`El elipsoide se curva hacia el mismo lado en todas las direcciones. La próxima superficie hace lo contrario.`}</Box>
</>);

export const Cubiertas = () => (<>
  <Box kind="ask">{r`¿Cómo puede sostenerse un techo de concreto de varios metros con solo unos centímetros de espesor?`}</Box>
  <Prose>{r`
Una hoja de papel no se sostiene si está plana, pero sí al doblarla un poco. La curvatura da rigidez. A mediados del siglo XX, arquitectos como Félix Candela cubrieron grandes espacios con láminas muy finas en forma de **paraboloide hiperbólico**.

La forma tiene otra ventaja decisiva: se construye con tablas rectas.`}</Prose>
  <RoofStory />
  <Derive title={r`$z=xy$ es la misma silla que $z=x^2-y^2$`} steps={[
    [r`u=\frac{x+y}{\sqrt2},\qquad v=\frac{y-x}{\sqrt2}`, r`Coordenadas giradas 45°. Son las diagonales del cuadrado.`],
    [r`u^2-v^2=\frac{(x+y)^2-(y-x)^2}{2}`, r`Se restan los cuadrados.`],
    [r`u^2-v^2=2xy`, r`Al desarrollar, solo sobrevive el término cruzado.`],
    [r`z=h\,xy=\frac h2\left(u^2-v^2\right)`, r`Visto desde las diagonales, es un paraboloide hiperbólico en su forma habitual: parábola hacia arriba en $u$ y hacia abajo en $v$.`],
  ]} />
  <Example area="Ingeniería Industrial" title="Diseñar una cubierta" ask={r`Un techo cubre un cuadrado de 10 m de lado. Dos esquinas opuestas están a 7 m de altura y las otras dos, a 3 m. Halla su ecuación, el volumen que encierra y la pendiente máxima.`}>{r`
**Ecuación.** Con el origen en el centro, las esquinas están en $(\pm5,\pm5)$. La altura media es 5 y la variación, $\pm2$:

$$z=5+k\,xy,\qquad 25k=2\;\Rightarrow\;z=5+0.08\,xy$$

**Volumen.** El término $xy$ es positivo en dos cuadrantes y negativo en los otros dos, y se cancela. Queda $5\cdot100=500$ m³, igual que con un techo plano a 5 m.

**Pendiente máxima.** Está en las esquinas. Con el gradiente de 3.3, $\nabla z=(0.08y,\,0.08x)$:

$$\|\nabla z\|=0.08\sqrt{50}\approx0.566$$

Unos 29.5°. En el centro la pendiente es cero, pero el agua no se acumula, porque en dos direcciones baja.`}</Example>
  <Check q={r`¿Qué curva se obtiene al cortar $z=xy$ con el plano $z=1$?`} options={[
    [r`Dos rectas`, false, r`Eso ocurre solo con $z=0$: los ejes $x=0$ e $y=0$.`],
    [r`Una hipérbola`, true, r`$xy=1$, la hipérbola más conocida. De ahí viene el nombre de la superficie.`],
    [r`Una parábola`, false, r`Las parábolas aparecen en los cortes verticales por las diagonales.`],
  ]} />
  <Box kind="sum">{r`- El paraboloide hiperbólico se curva en sentidos opuestos en dos direcciones.
- Contiene dos familias de rectas, lo que facilita construirlo.
- Su centro es un punto de silla.`}</Box>
  <Box kind="next">{r`Queda una cuádrica, la que viene en dos piezas. No sirve para construir, sino para encontrar.`}</Box>
</>);

export const Localizacion = () => (<>
  <Box kind="ask">{r`¿Cómo se localiza el origen de un sonido, un sismo o un avión sin saber en qué momento se emitió la señal?`}</Box>
  <Prose>{r`
Si supiéramos cuándo salió la señal, bastaría medir cuánto tardó: distancia igual a velocidad por tiempo, y el emisor estaría en una esfera alrededor de la estación. Pero casi nunca se sabe.

Lo que sí se puede medir con mucha precisión es la **diferencia** entre las llegadas a dos estaciones. Al restar, el instante desconocido desaparece.`}</Prose>
  <LocateStory />
  <Derive title={r`de la diferencia a la hipérbola`} steps={[
    [r`d_A-d_B=2a`, r`$2a$ es la diferencia medida. Las estaciones están en $(\mp c,0)$.`],
    [r`\sqrt{(x+c)^2+y^2}=2a+\sqrt{(x-c)^2+y^2}`, r`Se pasa una raíz al otro lado antes de elevar al cuadrado.`],
    [r`cx-a^2=a\sqrt{(x-c)^2+y^2}`, r`Tras elevar y simplificar queda una sola raíz.`],
    [r`\frac{x^2}{a^2}-\frac{y^2}{c^2-a^2}=1`, r`Se eleva otra vez. Es una hipérbola con focos en las estaciones. En el espacio, $y^2$ se reemplaza por $y^2+z^2$: un hiperboloide de dos hojas.`],
  ]} />
  <Example area="Ingeniería de Sistemas" title="Localizar un transmisor" ask={r`Dos estaciones están a 60 km una de otra. Una señal de radio llega a B 100 µs antes que a A. ¿En qué curva está el transmisor? Si además se sabe que está 40 km al norte de la línea que las une, ¿cuál es su posición?`}>{r`
**Diferencia de distancias.** A 300 000 km/s, en 100 µs la señal recorre 30 km. Entonces $2a=30$ y $a=15$.

**Hipérbola.** Con $c=30$:

$$\frac{x^2}{225}-\frac{y^2}{675}=1$$

La señal llegó antes a B, así que es la rama del lado de B.

**Posición.** Con $y=40$:

$$x=15\sqrt{1+\frac{1600}{675}}\approx27.5\ \text{km}$$

**Precisión necesaria.** Un error de 1 µs en los relojes equivale a 300 m de diferencia. Por eso estos sistemas dependen de relojes muy bien sincronizados.`}</Example>
  <Prose>{r`
Los receptores GPS resuelven un problema equivalente. El reloj del receptor no es exacto, y ese error se trata como una incógnita más: tres coordenadas y un tiempo, y por tanto **cuatro** satélites. Al restar las ecuaciones por parejas, el error del reloj desaparece y quedan hiperboloides.`}</Prose>
  <Check q={r`Si la señal llega a las dos estaciones al mismo tiempo, ¿dónde puede estar el emisor?`} options={[
    [r`Solo en el punto medio`, false, r`El punto medio cumple, pero no es el único.`],
    [r`En la mediatriz del segmento que las une`, true, r`Con $a=0$ la hipérbola se convierte en una recta: los puntos a igual distancia de ambas. En el espacio es un plano.`],
    [r`En cualquier parte`, false, r`La igualdad de distancias es una condición fuerte.`],
  ]} />
  <Box kind="sum">{r`- Una diferencia de tiempos fija una hoja de hiperboloide.
- Cada estación adicional aporta una superficie más; la posición es el cruce.
- La precisión depende también del ángulo con que se cruzan.`}</Box>
  <Box kind="next">{r`Hemos usado las superficies como un todo. Ahora nos acercaremos a un solo punto y preguntaremos: ¿qué pendiente hay aquí?`}</Box>
</>);
