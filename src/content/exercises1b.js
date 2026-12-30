// Ejercicios de las aplicaciones del capítulo 1. `check` recalcula la respuesta por otro camino.
import { simpson, solve, rk4Step } from '../lib/numeric.js';

const f4 = (x) => Number(x.toFixed(4)).toString();
const ref = (f, a, b) => simpson(f, a, b, 2000);
const bisect = (g, a, b) => { for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (g(m) > 0) a = m; else b = m; } return a; };

export const masa = {
  id: 'masa', area: 'Física', title: 'Masa de un cable no uniforme',
  make(r) {
    const a = r.int(1, 5), b = r.pick([0.2, 0.4, 0.5, 0.8]), L = r.int(3, 10), v = a * L + (b * L * L) / 2;
    return {
      q: `Un cable de $${L}$ m tiene densidad $\\rho(x)=${a}+${b}x$ kg/m. Halla su masa.`,
      answer: v, unit: 'kg', hint: 'Integra la densidad, o calcula el área del trapecio.',
      steps: [`$m=\\int_0^{${L}}(${a}+${b}x)\\,dx$`, `$m=${a}\\cdot${L}+${f4(b / 2)}\\cdot${L}^2=${f4(v)}$ kg`],
      check: () => ref((x) => a + b * x, 0, L),
    };
  },
};
export const distancia = {
  id: 'distancia', area: 'Ingeniería de Sistemas', title: 'Metros que recorre un dron',
  make(r) {
    const a = r.int(2, 6), c = r.int(1, 4), T = c + r.int(1, 4), p = (a * c * c) / 2, q = (a * (T - c) ** 2) / 2;
    return {
      q: `Un dron se mueve en línea recta con velocidad $v(t)=${a}t-${a * c}$ m/s. ¿Qué **distancia** recorre entre $t=0$ y $t=${T}$ s?`,
      answer: p + q, unit: 'm', hint: 'Halla cuándo cambia de sentido y parte la integral ahí.',
      steps: [`$v=0$ en $t=${c}$`, `Primer tramo: $\\int_0^{${c}}|v|\\,dt=${f4(p)}$`, `Segundo tramo: $\\int_{${c}}^{${T}}v\\,dt=${f4(q)}$`, `Total: $${f4(p + q)}$ m`],
      check: () => ref((t) => Math.abs(a * (t - c)), 0, c) + ref((t) => Math.abs(a * (t - c)), c, T),
    };
  },
};
export const resorte = {
  id: 'resorte', area: 'Física', title: 'Estirar un resorte',
  make(r) {
    const k = r.pick([120, 200, 350, 500]), a = r.pick([0.05, 0.1]), b = r.pick([0.2, 0.25, 0.3]), v = (k * (b * b - a * a)) / 2;
    return {
      q: `Un resorte tiene constante $k=${k}$ N/m. ¿Qué trabajo se necesita para pasar de un estiramiento de $${a}$ m a uno de $${b}$ m?`,
      answer: v, unit: 'J', hint: 'No parte del reposo: cambia el límite inferior.',
      steps: [`$W=\\int_{${a}}^{${b}}${k}x\\,dx$`, `$W=${k / 2}(${b}^2-${a}^2)\\approx${f4(v)}$ J`],
      check: () => ref((x) => k * x, a, b),
    };
  },
};
export const bombeo = {
  id: 'bombeo', area: 'Ingeniería en Energía', title: 'Bombear por encima del borde',
  make(r) {
    const R = r.int(1, 3), H = r.int(2, 5), e = r.int(1, 4), v = 9.8 * Math.PI * R * R * (H * e + (H * H) / 2);
    return {
      q: `Un tanque cilíndrico de radio $${R}$ m y altura $${H}$ m está lleno de agua ($9.8$ kN/m³). ¿Qué trabajo requiere bombearla hasta una salida situada $${e}$ m por encima del borde?`,
      answer: v, unit: 'kJ', hint: `Una capa a altura $y$ sube $${H + e}-y$ metros.`,
      steps: [`$dW=9.8\\,\\pi\\cdot${R}^2\\,(${H + e}-y)\\,dy$`, `$W=${f4(9.8 * R * R)}\\,\\pi\\int_0^{${H}}(${H + e}-y)\\,dy\\approx${f4(v)}$ kJ`],
      check: () => ref((y) => 9.8 * Math.PI * R * R * (H + e - y), 0, H),
    };
  },
};
export const vidaUtil = {
  id: 'vida-util', area: 'Ingeniería de Sistemas', title: 'Probabilidad de falla',
  make(r) {
    const mu = r.int(3, 9), a = r.int(1, 3), b = a + r.int(1, 4), v = 100 * (Math.exp(-a / mu) - Math.exp(-b / mu));
    return {
      q: `La vida de un equipo tiene densidad $f(t)=\\frac{1}{${mu}}e^{-t/${mu}}$, con $t$ en años. ¿Qué porcentaje falla entre el año $${a}$ y el año $${b}$?`,
      answer: v, unit: '%', hint: 'Integra la densidad entre los dos tiempos.',
      steps: [`$P=\\left[-e^{-t/${mu}}\\right]_{${a}}^{${b}}=e^{-${a}/${mu}}-e^{-${b}/${mu}}$`, `$P\\approx${f4(v / 100)}$, es decir, $${f4(v)}\\,\\%$`],
      check: () => 100 * ref((t) => Math.exp(-t / mu) / mu, a, b),
    };
  },
};
export const datacion = {
  id: 'datacion', area: 'Química', title: 'Edad de una muestra',
  make(r) {
    const h = r.pick([8, 30, 1600, 5730]), p = r.pick([15, 20, 35, 40, 70]), v = (h * Math.log(100 / p)) / Math.LN2;
    return {
      q: `Un isótopo tiene una semivida de $${h}$ años y en una muestra queda el $${p}\\,\\%$ del contenido inicial. ¿Cuántos años han pasado?`,
      answer: v, unit: 'años', hint: 'Halla $k$ a partir de la semivida y despeja el tiempo.',
      steps: [`$k=\\dfrac{\\ln2}{${h}}$`, `$t=${h}\\cdot\\dfrac{\\ln(100/${p})}{\\ln2}\\approx${f4(v)}$ años`],
      check: () => bisect((t) => 100 * 2 ** (-t / h) - p, 0, 100 * h),
    };
  },
};
export const logistico = {
  id: 'logistico', area: 'Biología', title: 'Tamaño de una población limitada',
  make(r) {
    const k = r.pick([0.2, 0.3, 0.5]), K = r.pick([400, 600, 1000]), P0 = r.pick([20, 50, 80]), t = r.int(4, 12), A = (K - P0) / P0, v = K / (1 + A * Math.exp(-k * t));
    return {
      q: `Una población cumple $P'=${k}P(1-P/${K})$ con $P(0)=${P0}$ y $t$ en meses. ¿Cuántos individuos hay en $t=${t}$?`,
      answer: v, unit: 'individuos', hint: '$P=\\dfrac{K}{1+Ae^{-rt}}$, con $A=\\dfrac{K-P_0}{P_0}$',
      steps: [`$A=\\dfrac{${K}-${P0}}{${P0}}=${f4(A)}$`, `$P(${t})=\\dfrac{${K}}{1+${f4(A)}e^{-${f4(k * t)}}}\\approx${f4(v)}$`],
      check: () => solve(rk4Step, (s, P) => k * P * (1 - P / K), 0, P0, t, 4000).at(-1)[1],
    };
  },
};
export const cosecha = {
  id: 'cosecha', area: 'Biología', title: 'La mayor pesca posible',
  make(r) {
    const k = r.pick([0.2, 0.3, 0.4, 0.6]), K = r.pick([500, 800, 1200, 2000]), v = (k * K) / 4;
    return {
      q: `Un banco de peces crece según $P'=${k}P(1-P/${K})$ toneladas por año. ¿Cuál es la mayor extracción constante que admite un equilibrio?`,
      answer: v, unit: 't/año', hint: 'Es la altura de la cima de la parábola.',
      steps: [`La cima está en $P=${K / 2}$`, `$H=\\dfrac{rK}{4}=\\dfrac{${k}\\cdot${K}}{4}=${f4(v)}$ t/año`],
      check: () => Math.max(...Array.from({ length: 2001 }, (_, i) => { const P = (K * i) / 2000; return k * P * (1 - P / K); })),
    };
  },
};
export const umbral = {
  id: 'umbral', area: 'Biología', title: 'Cuántas personas hay que inmunizar',
  make(r) {
    const g = r.pick([0.1, 0.2, 0.25]), R0 = r.pick([1.5, 2, 3, 5, 8]), b = g * R0, N = r.pick([10000, 50000, 200000]), v = N * (1 - 1 / R0);
    return {
      q: `En un modelo SIR, $\\beta=${f4(b)}$ y $\\gamma=${g}$ por día. En una ciudad de $${N}$ habitantes, ¿cuántos deben ser inmunes, como mínimo, para que no haya brote?`,
      answer: v, unit: 'personas', hint: 'Primero calcula $R_0=\\beta/\\gamma$.',
      steps: [`$R_0=\\dfrac{${f4(b)}}{${g}}=${R0}$`, `Fracción crítica: $1-\\dfrac{1}{${R0}}\\approx${f4(1 - 1 / R0)}$`, `Mínimo: $${f4(v)}$ personas`],
      check: () => N * bisect((m) => b * (1 - m) - g, 0, 1),
    };
  },
};
