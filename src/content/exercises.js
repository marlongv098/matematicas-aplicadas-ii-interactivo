// Ejercicios dinámicos. Cada `make(r)` genera datos, respuesta, pasos y una
// verificación numérica independiente (`check`) que usan las pruebas.
import { masa, distancia, resorte, bombeo, vidaUtil, datacion, logistico, cosecha, umbral } from './exercises1b.js';
import { exercises3 } from './exercises3.js';
import { exercises2 } from './exercises2.js';
import { midpoint, trapezoid, simpson, solve, eulerStep, rk4Step } from '../lib/numeric.js';

export const f4 = (x) => Number(x.toFixed(4)).toString();
const ref = (f, a, b) => simpson(f, a, b, 2000);
const ode = (f, y0, tf) => solve(rk4Step, f, 0, y0, tf, 4000).at(-1)[1];

export const exercises = {
  '1.1': [
    {
      id: 'descarga', area: 'Ingeniería de Sistemas', title: 'Datos transferidos',
      make(r) {
        const a = r.int(20, 60), b = r.int(2, 6), T = r.int(4, 10);
        return {
          q: `La velocidad de una descarga es $v(t)=${a}+${b}t$ MB/s. ¿Cuántos MB se transfieren en los primeros $${T}$ s?`,
          answer: a * T + (b * T * T) / 2, unit: 'MB',
          hint: 'Acumula la tasa desde 0 hasta T.',
          steps: [`$D=\\int_0^{${T}}(${a}+${b}t)\\,dt$`, `$D=\\left[${a}t+\\dfrac{${b}}{2}t^2\\right]_0^{${T}}=${f4(a * T + (b * T * T) / 2)}$ MB`],
          check: () => ref((t) => a + b * t, 0, T),
        };
      },
    },
  ],
  '1.2.1': [
    {
      id: 'pm-caudal', area: 'Ingeniería Química', title: 'Volumen a partir del caudal',
      make(r) {
        const a = r.int(5, 12), T = r.pick([4, 6, 8]);
        const f = (t) => a * Math.sqrt(1 + t);
        return {
          q: `El caudal de un reactor es $Q(t)=${a}\\sqrt{1+t}$ L/min. Estima el volumen en $[0,${T}]$ con punto medio y $n=4$.`,
          answer: midpoint(f, 0, T, 4), unit: 'L', tol: 0.01,
          hint: `$\\Delta t=${T / 4}$; evalúa en el centro de cada subintervalo.`,
          steps: [`Puntos medios: $${[0, 1, 2, 3].map((i) => f4((i + 0.5) * T / 4)).join(',\\ ')}$`, `$V\\approx ${T / 4}\\sum Q(\\bar t_i)\\approx ${f4(midpoint(f, 0, T, 4))}$ L`],
          check: () => { let s = 0; for (const i of [0, 1, 2, 3]) s += f(((2 * i + 1) * T) / 8); return (s * T) / 4; },
        };
      },
    },
  ],
  '1.2.2': [
    {
      id: 'tr-sensor', area: 'Ingeniería Industrial', title: 'Producción desde datos de sensor',
      make(r) {
        const y = [r.int(20, 30), r.int(31, 45), r.int(40, 55), r.int(35, 50), r.int(25, 40)];
        const v = (y[0] + 2 * (y[1] + y[2] + y[3]) + y[4]);
        return {
          q: `La tasa de una línea (piezas/h) medida cada 2 h fue $${y.join(',\\ ')}$. Estima las piezas producidas en las 8 h.`,
          answer: v, unit: 'piezas',
          hint: 'Trapecio con $\\Delta t=2$.',
          steps: [`$N\\approx\\dfrac{2}{2}\\left[${y[0]}+2(${y[1]}+${y[2]}+${y[3]})+${y[4]}\\right]$`, `$N\\approx ${v}$ piezas`],
          check: () => y.slice(1).reduce((s, yi, i) => s + ((yi + y[i]) / 2) * 2, 0),
        };
      },
    },
  ],
  '1.2.3': [
    {
      id: 'si-biomasa', area: 'Biología', title: 'Crecimiento acumulado de biomasa',
      make(r) {
        const a = r.int(2, 6), T = r.pick([2, 4]);
        const f = (t) => a * Math.exp(-((t - 1) ** 2) / 2);
        return {
          q: `Un cultivo crece a razón de $g(t)=${a}e^{-(t-1)^2/2}$ g/h. Estima la biomasa ganada en $[0,${T}]$ con Simpson y $n=4$.`,
          answer: simpson(f, 0, T, 4), unit: 'g', tol: 0.01,
          hint: `$\\Delta t=${T / 4}$; pesos 1, 4, 2, 4, 1.`,
          steps: [`Valores: $${[0, 1, 2, 3, 4].map((i) => f4(f((i * T) / 4))).join(',\\ ')}$`, `$B\\approx\\dfrac{${T / 4}}{3}(g_0+4g_1+2g_2+4g_3+g_4)\\approx ${f4(simpson(f, 0, T, 4))}$ g`],
          check: () => [1, 4, 2, 4, 1].reduce((s, w, i) => s + w * f((i * T) / 4), 0) * (T / 12),
        };
      },
    },
  ],
  '1.4.1': [
    {
      id: 'reaccion', area: 'Ingeniería Química', title: 'Reacción de segundo orden',
      make(r) {
        const k = r.pick([0.1, 0.2, 0.5]), C0 = r.int(1, 4), T = r.int(2, 8);
        const v = C0 / (1 + k * C0 * T);
        return {
          q: `$\\dfrac{dC}{dt}=-${k}C^2$, $C(0)=${C0}$ mol/L. Halla $C(${T})$.`,
          answer: v, unit: 'mol/L', tol: 0.005,
          hint: 'Separa: $C^{-2}dC=-k\\,dt$.',
          steps: [`$-\\dfrac1C=-${k}t+K$, con $K=-\\dfrac{1}{${C0}}$`, `$C(t)=\\dfrac{${C0}}{1+${f4(k * C0)}t}$`, `$C(${T})\\approx ${f4(v)}$ mol/L`],
          check: () => ode((t, C) => -k * C * C, C0, T),
        };
      },
    },
  ],
  '1.4.2': [
    {
      id: 'inventario', area: 'Ingeniería Industrial', title: 'Inventario con reposición',
      make(r) {
        const R = r.int(20, 50), k = r.pick([0.1, 0.2]), I0 = r.int(20, 60), t = r.int(3, 10);
        const v = R / k + (I0 - R / k) * Math.exp(-k * t);
        return {
          q: `Entran $${R}$ unidades/día y sale una fracción $${k}$ del inventario por día. Con $I(0)=${I0}$, halla $I(${t})$.`,
          answer: v, unit: 'unidades', tol: 0.005,
          hint: `$I'=${R}-${k}I$`,
          steps: [`Equilibrio: $I^*=${f4(R / k)}$`, `$I(t)=${f4(R / k)}+(${I0}-${f4(R / k)})e^{-${k}t}$`, `$I(${t})\\approx ${f4(v)}$`],
          check: () => ode((s, I) => R - k * I, I0, t),
        };
      },
    },
  ],
  '1.5.1': [
    {
      id: 'euler-pob', area: 'Biología', title: 'Dos pasos de Euler',
      make(r) {
        const k = r.pick([0.2, 0.4, 0.5]), K = r.pick([100, 200]), y0 = r.int(10, 30);
        const f = (t, y) => k * y * (1 - y / K);
        const y1 = y0 + f(0, y0), y2 = y1 + f(1, y1);
        return {
          q: `$P'=${k}P(1-P/${K})$, $P(0)=${y0}$. Aproxima $P(2)$ con Euler y $h=1$.`,
          answer: y2, unit: 'individuos', tol: 0.005,
          hint: '$y_{n+1}=y_n+h\\,f(t_n,y_n)$',
          steps: [`$P_1=${y0}+f(${y0})=${f4(y1)}$`, `$P_2=${f4(y1)}+f(${f4(y1)})=${f4(y2)}$`],
          check: () => solve(eulerStep, f, 0, y0, 2, 2).at(-1)[1],
        };
      },
    },
  ],
  '1.5.2': [
    {
      id: 'rk-rc', area: 'Ingeniería en Energía', title: 'Un paso de RK4 en un circuito RC',
      make(r) {
        const V = r.pick([5, 9, 12]), tau = r.pick([1, 2, 4]), h = r.pick([0.5, 1]);
        const f = (t, v) => (V - v) / tau;
        const k1 = f(0, 0), k2 = f(0, (h / 2) * k1), k3 = f(0, (h / 2) * k2), k4 = f(0, h * k3);
        const y = (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
        return {
          q: `Un condensador cumple $v'=(${V}-v)/${tau}$, $v(0)=0$. Calcula $v(${h})$ con un paso de RK4.`,
          answer: y, unit: 'V', tol: 0.001,
          hint: 'Calcula $k_1,k_2,k_3,k_4$ en orden.',
          steps: [`$k_1=${f4(k1)},\\ k_2=${f4(k2)}$`, `$k_3=${f4(k3)},\\ k_4=${f4(k4)}$`, `$v_1=\\dfrac{h}{6}(k_1+2k_2+2k_3+k_4)\\approx ${f4(y)}$ V`],
          check: () => rk4Step(f, 0, 0, h),
        };
      },
    },
  ],
  '1.1.1': [masa],
  '1.1.2': [
    {
      id: 'energia-solar', area: 'Ingeniería en Energía', title: 'Energía de un panel solar',
      make(r) {
        const P = r.int(3, 8), T = r.pick([8, 10, 12]);
        const t1 = r.int(1, 3), t2 = t1 + r.int(3, 5);
        const f = (t) => P * Math.sin((Math.PI * t) / T);
        const F = (t) => -((P * T) / Math.PI) * Math.cos((Math.PI * t) / T);
        return {
          q: `La potencia de un panel es $P(t)=${P}\\sin(\\pi t/${T})$ kW, con $t$ en horas desde el amanecer. Calcula la energía generada entre $t=${t1}$ y $t=${t2}$.`,
          answer: F(t2) - F(t1), unit: 'kWh',
          hint: 'La energía es la integral de la potencia.',
          steps: [`$E=\\int_{${t1}}^{${t2}} ${P}\\sin(\\pi t/${T})\\,dt$`, `$E=\\left[-\\dfrac{${P * T}}{\\pi}\\cos(\\pi t/${T})\\right]_{${t1}}^{${t2}}$`, `$E\\approx ${f4(F(t2) - F(t1))}$ kWh`],
          check: () => ref(f, t1, t2),
        };
      },
    },
  ],
  '1.1.3': [distancia],
  '1.3.1': [
    {
      id: 'ahorro', area: 'Ingeniería Industrial', title: 'Ahorro acumulado (área entre curvas)',
      make(r) {
        const c = r.int(8, 15), m = r.int(1, 2), T = r.int(3, 6);
        const d = c + m * T;
        return {
          q: `El costo por mes del proceso actual es $C_1(t)=${d}$ y el del nuevo es $C_2(t)=${c}+${m}t$ (millones). Calcula el ahorro acumulado hasta que ambos se igualan.`,
          answer: (m * T * T) / 2, unit: 'millones',
          hint: 'Primero halla el cruce de las curvas.',
          steps: [`Cruce: $${d}=${c}+${m}t\\Rightarrow t=${T}$`, `$A=\\int_0^{${T}}(${m * T}-${m}t)\\,dt=${f4((m * T * T) / 2)}$`],
          check: () => ref((t) => d - (c + m * t), 0, T),
        };
      },
    },
  ],
  '1.3.2': [
    {
      id: 'promedio', area: 'Ingeniería en Energía', title: 'Demanda promedio',
      make(r) {
        const B = r.int(40, 80), A = r.int(10, 30);
        const f = (t) => B + A * Math.sin((Math.PI * t) / 12);
        const v = B + (2 * A) / Math.PI;
        return {
          q: `La demanda es $D(t)=${B}+${A}\\sin(\\pi t/12)$ MW. Calcula la demanda promedio en $[0,12]$ h.`,
          answer: v, unit: 'MW', tol: 0.005,
          hint: '$\\bar f=\\frac{1}{b-a}\\int_a^b f$',
          steps: [`$\\bar D=\\dfrac{1}{12}\\int_0^{12}D(t)\\,dt$`, `$\\bar D=${B}+\\dfrac{${2 * A}}{\\pi}\\approx ${f4(v)}$ MW`],
          check: () => ref(f, 0, 12) / 12,
        };
      },
    },
  ],
  '1.3.3': [
    {
      id: 'volumen', area: 'Ingeniería Química', title: 'Volumen de un tanque de revolución',
      make(r) {
        const k = r.int(1, 3), H = r.int(2, 5);
        const v = (Math.PI * k * k * H * H) / 2;
        return {
          q: `Un tanque se genera al rotar $r(x)=${k}\\sqrt{x}$ (m) alrededor del eje $x$, $0\\le x\\le ${H}$. Calcula su volumen.`,
          answer: v, unit: 'm³',
          hint: 'Método de discos.',
          steps: [`$V=\\pi\\int_0^{${H}} r(x)^2dx=\\pi\\int_0^{${H}}${k * k}x\\,dx$`, `$V\\approx ${f4(v)}$ m³`],
          check: () => ref((x) => Math.PI * k * k * x, 0, H),
        };
      },
    },
  ],
  '1.3.4': [resorte, bombeo],
  '1.3.5': [vidaUtil],
  '1.6.1': [
    {
      id: 'enfriamiento', area: 'Ingeniería de Sistemas', title: 'Enfriamiento de un procesador',
      make(r) {
        const T0 = r.int(70, 95), Ta = r.int(18, 28), k = r.pick([0.2, 0.3, 0.4]), t = r.int(3, 10);
        const v = Ta + (T0 - Ta) * Math.exp(-k * t);
        return {
          q: `Al quedar en reposo, un procesador cumple $T'=-${k}(T-${Ta})$, $T(0)=${T0}$ °C ($t$ en min). ¿Qué temperatura tiene a los $${t}$ min?`,
          answer: v, unit: '°C', tol: 0.005,
          hint: 'Ley de enfriamiento de Newton.',
          steps: [`$\\int\\dfrac{dT}{T-${Ta}}=-\\int ${k}\\,dt$`, `$T(t)=${Ta}+${T0 - Ta}e^{-${k}t}$`, `$T(${t})\\approx ${f4(v)}$ °C`],
          check: () => ode((s, T) => -k * (T - Ta), T0, t),
        };
      },
    },
  ],
  '1.6.2': [
    {
      id: 'mezcla', area: 'Ingeniería Química', title: 'Tanque de mezcla',
      make(r) {
        const V = r.pick([100, 200]), q = r.pick([4, 5, 10]), c = r.int(1, 3), t = r.int(10, 40);
        const v = c * V * (1 - Math.exp((-q * t) / V));
        return {
          q: `Un tanque con $${V}$ L de agua pura recibe salmuera de $${c}$ g/L a $${q}$ L/min y sale mezcla al mismo caudal. Halla la sal a los $${t}$ min.`,
          answer: v, unit: 'g', tol: 0.005,
          hint: `$x'+\\dfrac{${q}}{${V}}x=${c * q}$`,
          steps: [`Factor integrante: $\\mu=e^{${f4(q / V)}t}$`, `$(\\mu x)'=${c * q}\\mu\\Rightarrow x(t)=${c * V}\\left(1-e^{-${f4(q / V)}t}\\right)$`, `$x(${t})\\approx ${f4(v)}$ g`],
          check: () => ode((s, x) => c * q - (q / V) * x, 0, t),
        };
      },
    },
  ],
  '1.6.3': [
    datacion,
    {
      id: 'duplicacion', area: 'Biología', title: 'Tiempo de duplicación',
      make(r) {
        const k = r.pick([0.15, 0.25, 0.35, 0.5]);
        return {
          q: `Una colonia sigue $N'=${k}N$ ($t$ en horas). ¿En cuánto tiempo se duplica?`,
          answer: Math.LN2 / k, unit: 'h', tol: 0.005,
          hint: '$N(t)=N_0e^{kt}$',
          steps: [`$2N_0=N_0e^{${k}t}$`, `$t=\\ln 2/${k}\\approx ${f4(Math.LN2 / k)}$ h`],
          check: () => { let t = 0, N = 1; const h = 1e-4; while (N < 2) { N = rk4Step((s, y) => k * y, t, N, h); t += h; } return t; },
        };
      },
    },
  ],
  '1.6.4': [logistico, cosecha],
  '1.6.5': [umbral],
  ...exercises2,
  ...exercises3,
};
