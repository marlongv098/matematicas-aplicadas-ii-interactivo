import { Prose } from '../../components/Tex.jsx';
import { Box, Check, Example } from '../../components/Blocks.jsx';
import { RodStory, PulseLab, TripStory } from '../figs/apps1.jsx';

const r = String.raw;

export const Masa = () => (<>
  <Box kind="ask">{r`¿Cómo se pesa un objeto que no es igual en todas partes, sin ponerlo en una balanza?`}</Box>
  <Prose>{r`
Una varilla uniforme de 4 m que pesa 2 kg por metro tiene 8 kg de masa: basta multiplicar. Pero muchos objetos reales no son uniformes. Una aleación se enfría de manera desigual, un suelo es más compacto cuanto más profundo, un hueso es más denso en los extremos.

En esos casos conocemos la **densidad lineal** $\rho(x)$, los kilogramos por metro que hay en cada posición, y buscamos la masa. La densidad es un ritmo: indica cuánta masa se gana por cada metro que se avanza.`}</Prose>
  <RodStory />
  <Box kind="key" title="Masa y densidad">{r`$$m(x)=\int_0^x\rho(t)\,dt\qquad\text{y}\qquad m'(x)=\rho(x)$$`}</Box>
  <Example area="Física, Química" title="La masa de una varilla" ask={r`Una varilla de 4 m tiene densidad $\rho(x)=2+0.6x$ kg/m. Halla su masa total y la función $m(x)$ que da la masa de los primeros $x$ metros. ¿A qué ritmo aumenta $m$ en $x=3$?`}>{r`
**Acumulación.** La masa hasta $x$ es el área bajo la densidad:

$$m(x)=\int_0^x(2+0.6t)\,dt=2x+0.3x^2$$

**Total.** $m(4)=8+4.8=12.8$ kg.

**Comprobación geométrica.** La región es un trapecio de base $4$ y alturas $2$ y $4.4$. Su área es $4\cdot\frac{2+4.4}{2}=12.8$.

**Ritmo.** Por la primera parte, $m'(3)=\rho(3)=3.8$ kg/m. Es la densidad en ese punto, como esperábamos.`}</Example>
  <Prose>{r`
## Dónde se equilibra

Si quieres sostener la varilla con un solo dedo, no sirve ponerlo en la mitad, porque el lado derecho pesa más. El punto de equilibrio es un promedio de las posiciones, en el que cada trozo cuenta según su masa $\rho(x)\,dx$:

$$\bar x=\frac{\int_0^Lx\,\rho(x)\,dx}{\int_0^L\rho(x)\,dx}$$`}</Prose>
  <Example area="Física" title="El punto de equilibrio" ask={r`Halla el centro de masa de la varilla anterior, con $\rho(x)=2+0.6x$ y $L=4$. ¿En qué punto habría que cortarla para obtener dos trozos de igual masa?`}>{r`
**Centro de masa.**

$$\int_0^4(2x+0.6x^2)\,dx=\Big[x^2+0.2x^3\Big]_0^4=28.8$$

$$\bar x=\frac{28.8}{12.8}=2.25\ \text{m}$$

**El corte.** Pedimos $m(x)=6.4$, es decir, $0.3x^2+2x-6.4=0$. La raíz positiva es $x\approx2.363$ m.

**No coinciden.** El centro de masa tiene en cuenta también *qué tan lejos* está cada trozo; el corte, solo cuánta masa queda a cada lado.`}</Example>
  <Check q={r`La masa acumulada de un cable es $m(x)=3x+x^2$ kg. ¿Cuál es su densidad en $x=2$ m?`} options={[
    [r`$7$ kg/m`, true, r`$\rho=m'=3+2x$. Es la primera parte del teorema leída al revés.`],
    [r`$10$ kg/m`, false, r`Esa es la masa de los primeros 2 m, en kg, no una densidad.`],
    [r`$5$ kg/m`, false, r`Es la densidad **media** de los primeros 2 m, $10/2$. En el borde es mayor.`],
  ]} />
  <Box kind="sum">{r`- La masa es el área bajo la densidad.
- La densidad en un punto es la pendiente de la masa acumulada.
- El centro de masa es un promedio de posiciones, ponderado por la masa.`}</Box>
  <Box kind="next">{r`La densidad es masa por metro. Si en lugar de metros hay segundos, y en lugar de masa hay energía, el mismo cálculo dice cuánto pagarás en la factura de la luz.`}</Box>
</>);

export const Energia = () => (<>
  <Box kind="ask">{r`La factura de electricidad cobra kilovatios-hora. ¿Qué se está midiendo exactamente?`}</Box>
  <Prose>{r`
La **potencia** es el ritmo al que se usa la energía. Un horno de 2 kW encendido 3 horas consume $2\times3=6$ kWh: un rectángulo. Pero casi ningún aparato consume siempre lo mismo. La energía es entonces el área bajo la curva de potencia:

$$E=\int_{t_1}^{t_2}P(t)\,dt$$

El medidor de tu casa es una máquina de integrar. Gira más rápido cuando la potencia es mayor, y el número que muestra es la función acumulada $E(t)$.`}</Prose>
  <PulseLab />
  <Example area="Ingeniería en Energía" title="Un pulso que sube y se apaga" ask={r`La potencia de un arranque es $P(t)=t\,e^{-t/2}$ kW, con $t$ en minutos. ¿Cuánta energía se consume en los primeros 4 minutos?`}>{r`
**Elegir.** Conviene que $u$ se simplifique al derivar: $u=t$ y $dv=e^{-t/2}dt$. Entonces $du=dt$ y $v=-2e^{-t/2}$.

$$\int_0^4te^{-t/2}dt=\Big[-2te^{-t/2}\Big]_0^4+2\int_0^4e^{-t/2}dt$$

**Evaluar.** El primer término vale $-8e^{-2}$ y el segundo, $4-4e^{-2}$:

$$E=4-12e^{-2}\approx2.376\ \text{kW·min}\approx0.0396\ \text{kWh}$$

**¿Es razonable?** El máximo de $P$ ocurre en $t=2$ y vale $2e^{-1}\approx0.74$. Un rectángulo de $4\times0.74\approx2.94$ cubre la región, así que $2.38$ es creíble.`}</Example>
  <Example area="Ingeniería de Sistemas" title="El consumo diario de un servidor" ask={r`Un servidor consume $P(t)=200+50\operatorname{sen}(\pi t/12)$ W, con $t$ en horas desde las 6 de la mañana. ¿Cuánta energía usa en un día? ¿Y solo en las primeras 12 horas?`}>{r`
**Día completo.** La parte del seno sube tanto como baja en 24 horas, y su integral es cero:

$$E=\int_0^{24}200\,dt=4800\ \text{Wh}=4.8\ \text{kWh}$$

**Primeras 12 horas.** El seno es positivo todo el tiempo:

$$2400+50\cdot\frac{12}{\pi}\Big[-\cos\tfrac{\pi t}{12}\Big]_0^{12}$$

$$=2400+\frac{1200}{\pi}\approx2782\ \text{Wh}$$

**La lección.** Reconocer una simetría ahorra cuentas. El exceso del día, unos 382 Wh, se compensa exactamente por la noche.`}</Example>
  <Box kind="warn">{r`Cuida las unidades. El kilovatio (kW) es un ritmo y el kilovatio-hora (kWh) es una cantidad. Decir *kilovatios por hora* es como decir *kilómetros por hora por hora*.`}</Box>
  <Check q={r`En una gráfica de potencia contra tiempo, un aparato A tiene el doble de potencia que B, pero funciona la mitad del tiempo. ¿Cuál consume más?`} options={[
    [r`A`, false, r`Tiene mayor altura, pero también la mitad del ancho.`],
    [r`Los dos igual`, true, r`Son dos rectángulos distintos con la misma área.`],
    [r`B`, false, r`Tiene más ancho, pero la mitad de la altura.`],
  ]} />
  <Box kind="sum">{r`- La energía es el área bajo la curva de potencia.
- El medidor muestra $E(t)$, y su rapidez de giro es $P(t)$.
- Las unidades de la integral son las de la altura por las del ancho.`}</Box>
  <Box kind="next">{r`La potencia de un aparato nunca es negativa. La velocidad de un vehículo sí puede serlo, y entonces hay que decidir qué se quiere medir.`}</Box>
</>);

export const Movimiento = () => (<>
  <Box kind="ask">{r`Sales de casa, das una vuelta y regresas. ¿Recorriste cero kilómetros?`}</Box>
  <Prose>{r`
El **desplazamiento** compara el punto final con el inicial. La **distancia recorrida** cuenta todo el camino. Los dos salen de la velocidad, pero con integrales distintas. Aquí es donde importa la advertencia de la sección anterior: la integral es un *balance*, no siempre un área.`}</Prose>
  <TripStory />
  <Box kind="key" title="Dos preguntas, dos integrales">{r`$$\text{desplazamiento}=\int_a^bv(t)\,dt$$

$$\text{distancia}=\int_a^b|v(t)|\,dt$$`}</Box>
  <Example area="Ingeniería de Sistemas" title="El robot de un almacén" ask={r`Un robot se mueve por un pasillo con velocidad $v(t)=3t^2-12t+9$ m/min durante 4 minutos. ¿Dónde termina y cuántos metros recorre?`}>{r`
**Cambios de sentido.** $v=3(t-1)(t-3)$: avanza hasta $t=1$, retrocede hasta $t=3$ y vuelve a avanzar.

**Posición.** $s(t)=t^3-6t^2+9t$, con $s(0)=0$. En los instantes clave:

$$s(1)=4,\qquad s(3)=0,\qquad s(4)=4$$

**Desplazamiento.** $s(4)-s(0)=4$ m.

**Distancia.** Tramo a tramo: $4+4+4=12$ m.

**Qué dato usar.** Para saber dónde está, el desplazamiento. Para estimar el desgaste de las ruedas o la batería, la distancia.`}</Example>
  <Prose>{r`
## El mismo balance en otros contextos

Siempre que el ritmo pueda cambiar de signo aparecen las dos preguntas. En una cuenta, el *saldo* suma ingresos y resta gastos, y el *movimiento* suma los dos. En un embalse, el cambio de nivel es la integral de entradas menos salidas. En una población, la de nacimientos menos muertes.`}</Prose>
  <Check q={r`Si $\int_0^5v\,dt=0$ y $v$ es continua y no es siempre cero, ¿qué se puede asegurar?`} options={[
    [r`El objeto no se movió`, false, r`Que el balance sea cero no significa que no haya habido movimiento.`],
    [r`Terminó donde empezó y cambió de sentido`, true, r`El área positiva y la negativa se cancelan, así que $v$ tuvo los dos signos.`],
    [r`La distancia recorrida es cero`, false, r`La distancia es $\int|v|\,dt$, y es positiva.`],
  ]} />
  <Box kind="sum">{r`- Integrar $v$ da el cambio neto de posición.
- Integrar $|v|$ da el camino total: hay que partir donde $v$ cambia de signo.
- La diferencia entre ambas aparece en cualquier balance de entradas y salidas.`}</Box>
  <Box kind="next">{r`En estas tres aplicaciones encontramos la antiderivada sin dificultad. Para $e^{-x^2}$, o para una tabla de mediciones, no la hay. Toca aprender a medir el área directamente.`}</Box>
</>);

