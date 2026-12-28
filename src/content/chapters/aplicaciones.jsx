import { Prose } from '../../components/Tex.jsx';
import { Box, Check, Derive, Example, Table } from '../../components/Blocks.jsx';
import { RevolutionFigure } from '../figures.jsx';
import { BetweenStory, LevelLab, Solid3D, NormalLab } from '../figs/apps.jsx';

const r = String.raw;

export const Aplicaciones = () => (<>
  <Box kind="ask">{r`¿Qué tienen en común el volumen de un tanque, el trabajo de una bomba y la probabilidad de un defecto?`}</Box>
  <Prose>{r`
Los tres se calculan igual. No comparten una fórmula, sino una **manera de pensar**:

1. **Cortar** el objeto en pedazos tan finos que en cada uno todo sea casi constante.
2. **Aproximar** el aporte de un pedazo típico con una multiplicación sencilla.
3. **Sumar** todos los pedazos: la suma se convierte en integral.

El trabajo intelectual está en el segundo paso. Una vez escrito el aporte $dQ$ de un pedazo, la integral se escribe sola. Las fórmulas de esta sección no son para memorizar: son cinco ejemplos del mismo método.

## Franjas: área entre curvas`}</Prose>
  <BetweenStory />
  <Example area="Ingeniería Industrial" title="El excedente del consumidor" ask={r`La demanda de un producto es $p=40-q$ y la oferta es $p=10+0.5q$. Los compradores que habrían pagado más que el precio de equilibrio obtienen un ahorro. ¿Cuánto suma?`}>{r`
**Equilibrio.** $40-q=10+0.5q$ da $q=20$ y $p=20$.

**Pedazo típico.** La unidad número $q$ se habría vendido a $40-q$, pero se paga a $20$. Su comprador ahorra $(40-q)-20$. Es la altura de una franja entre la demanda y la recta del precio.

**Suma.**

$$\int_0^{20}(20-q)\,dq=\Big[20q-\tfrac{q^2}{2}\Big]_0^{20}=200$$

**En el dibujo** es un triángulo de base $20$ y altura $20$.`}</Example>
  <Prose>{r`
## Nivelar: el valor promedio

Imagina que la región bajo la curva es agua contenida entre dos paredes. Si la dejas reposar, se nivela. La altura a la que queda es el **valor promedio** de la función: un rectángulo con la misma base y la misma área.`}</Prose>
  <LevelLab />
  <Box kind="key" title="Valor promedio">{r`$$\bar f=\frac{1}{b-a}\int_a^bf(x)\,dx$$

Si $f$ es continua, alcanza ese valor en algún punto: el nivel del agua siempre corta la curva.`}</Box>
  <Prose>{r`
Es la extensión natural del promedio de siempre. Con $n$ mediciones se suman y se divide por $n$; con infinitas, se integra y se divide por la longitud del intervalo. La demanda media de una red eléctrica, la temperatura media de un día y el costo medio de producción se calculan así.

## Rebanadas: volúmenes

Ahora los pedazos no son franjas, sino rebanadas. Si conoces el área $A(x)$ de cada corte, el volumen de una rebanada es $A(x)\,dx$, y

$$V=\int_a^bA(x)\,dx$$

El caso más frecuente en ingeniería es el de los sólidos que se obtienen al girar un perfil.`}</Prose>
  <Solid3D />
  <Prose>{r`En la práctica, y también en la computadora, se empieza con un número finito de discos. Compara la suma con la integral mientras aumentas su número.`}</Prose>
  <RevolutionFigure />
  <Example area="Ingeniería Química" title="Una pieza con hueco: arandelas" ask={r`La región entre $y=x$ y $y=x^2$, con $0\le x\le1$, gira alrededor del eje $x$. Halla el volumen de la pieza.`}>{r`
**Qué se ve en un corte.** Un círculo grande, de radio $x$, con un agujero de radio $x^2$: una arandela. En $[0,1]$ se cumple $x\ge x^2$, así que la recta es el borde exterior.

$$A(x)=\pi x^2-\pi(x^2)^2=\pi(x^2-x^4)$$

**Suma.**

$$V=\pi\int_0^1(x^2-x^4)\,dx=\pi\left(\tfrac13-\tfrac15\right)=\frac{2\pi}{15}\approx0.419$$

**Error frecuente.** Escribir $\pi(x-x^2)^2$. Se restan las **áreas** de los círculos, no los radios.`}</Example>
  <Prose>{r`
## Esfuerzos: trabajo con fuerza variable

Si la fuerza es constante, el trabajo es *fuerza × distancia*: un rectángulo. Si cambia con la posición, en un tramo muy corto casi no varía, y el aporte es $dW=F(x)\,dx$. El trabajo es el área bajo la gráfica de la fuerza.

Con un resorte, $F=kx$ es una recta que pasa por el origen, y el área es un triángulo: $W=\frac12kx^2$. De ahí viene el $\frac12$ de esa conocida fórmula. Para $k=200$ N/m y un estiramiento de $0.3$ m, el trabajo es $9$ J.`}</Prose>
  <Example area="Ingeniería en Energía" title="Vaciar un tanque por arriba" ask={r`Un tanque cilíndrico de radio 1 m y altura 3 m está lleno de agua ($9800$ N/m³). ¿Qué trabajo mínimo requiere bombear toda el agua hasta el borde superior?`}>{r`
**Cómo cortar.** No todas las partículas suben lo mismo: las del fondo recorren más. Pero todas las de una **misma capa horizontal** suben igual. Cortamos en capas.

**Capa típica** a altura $y$, de grosor $dy$:

- peso: $9800\cdot\pi\cdot1^2\,dy$
- distancia hasta el borde: $3-y$

$$dW=9800\,\pi\,(3-y)\,dy$$

**Suma.**

$$W=9800\pi\int_0^3(3-y)\,dy=9800\pi\cdot4.5\approx138\,544\ \text{J}\approx0.0385\ \text{kWh}$$

**Interpretación.** Equivale a subir todo el peso la distancia media, $1.5$ m.`}</Example>
  <Prose>{r`
## Incertidumbre: probabilidad

En una variable continua no preguntamos por la probabilidad de un valor exacto, que es cero, sino por la de un intervalo. La **densidad** $f_X$ indica qué tan concentrada está la probabilidad en cada zona, igual que la densidad de la varilla indicaba dónde había más masa. La probabilidad es el área, y el área total vale 1.`}</Prose>
  <NormalLab />
  <Prose>{r`
La densidad normal es $\frac{1}{\sqrt{2\pi}}e^{-z^2/2}$, y su antiderivada no es elemental. Las tablas de estadística y las calculadoras obtienen esos valores con métodos numéricos como los de la sección 1.2.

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
  <Box kind="next">{r`Hasta aquí conocíamos el ritmo de cambio como función del **tiempo** o de la **posición**. Pero una taza de café se enfría según lo caliente que esté, y una población crece según cuántos individuos haya. El ritmo depende de la propia incógnita. Necesitamos otra herramienta.`}</Box>
</>);
