// Capítulo 3. `check` recalcula la respuesta por un camino distinto al de `answer`.
import { simpson } from '../lib/numeric.js';
import { grad, descend } from '../lib/multi.js';

const f4 = (x) => Number(x.toFixed(4)).toString();
const ref = (f, a, b) => simpson(f, a, b, 2000);
const sg = (x) => (x < 0 ? `(${x})` : `${x}`);
const pm = (x) => (x < 0 ? `-${-x}` : `+${x}`);
const D = Math.PI / 180;
const golden = (f, a, b) => { for (let i = 0; i < 90; i++) { const c = a + (b - a) * 0.382, d = a + (b - a) * 0.618; if (f(c) < f(d)) b = d; else a = c; } return (a + b) / 2; };

export const exercises3 = {
  '3.1': [
    {
      id: 'traza', area: 'Técnica', title: 'Radio de un corte',
      make(r) {
        const a = r.int(1, 4), k = r.int(1, 9), z = r.int(1, 4), v = Math.sqrt(k + a * z * z);
        return {
          q: `La superficie $x^2+y^2-${a}z^2=${k}$ se corta con el plano $z=${z}$. ¿Cuál es el radio de la circunferencia que resulta?`,
          answer: v, unit: '', hint: 'Sustituye $z$ y pasa el número al otro lado.',
          steps: [`$x^2+y^2=${k}+${a}\\cdot${z}^2=${k + a * z * z}$`, `Radio: $\\sqrt{${k + a * z * z}}\\approx${f4(v)}$`],
          check: () => { let lo = 0, hi = 50; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (m * m - a * z * z < k) lo = m; else hi = m; } return lo; },
        };
      },
    },
    {
      id: 'centro', area: 'Técnica', title: 'Completar cuadrados',
      make(r) {
        const p = r.int(1, 5), q = r.int(1, 4), s = r.int(1, 4), R = r.int(2, 6), J = p * p + q * q + s * s - R * R;
        return {
          q: `¿Cuál es el radio de la esfera $x^2+y^2+z^2-${2 * p}x+${2 * q}y-${2 * s}z${J === 0 ? '' : pm(J)}=0$?`,
          answer: R, unit: '', hint: 'Agrupa cada variable y completa el cuadrado.',
          steps: [`$(x-${p})^2+(y+${q})^2+(z-${s})^2=${p * p}+${q * q}+${s * s}-${sg(J)}$`, `$=${R * R}$, así que el radio es $${R}$`],
          check: () => { const F = (x) => x * x + q * q + s * s - 2 * p * x - 2 * q * q - 2 * s * s + J; let lo = p, hi = p + 50; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (F(m) < 0) lo = m; else hi = m; } return lo - p; },
        };
      },
    },
  ],
  '3.2.1': [
    {
      id: 'foco', area: 'Ingeniería de Sistemas', title: 'Ubicar el receptor de una antena',
      make(r) {
        const d = r.pick([60, 90, 120, 180, 240]), h = r.pick([8, 10, 15, 20, 30]), v = (d * d) / 16 / h;
        return {
          q: `Una antena parabólica mide $${d}$ cm de diámetro y $${h}$ cm de profundidad. ¿A cuántos centímetros del fondo está el foco?`,
          answer: v, unit: 'cm', hint: 'Usa el **radio**, no el diámetro, en $p=R^2/4d$.',
          steps: [`$R=${d / 2}$ cm`, `$p=\\dfrac{${d / 2}^2}{4\\cdot${h}}\\approx${f4(v)}$ cm`],
          check: () => { const R = d / 2; return h + R / Math.tan(2 * Math.atan((2 * h) / R)); /* rayo del borde reflejado */ },
        };
      },
    },
  ],
  '3.2.2': [
    {
      id: 'torre', area: 'Ingeniería en Energía', title: 'La boca de una torre',
      make(r) {
        const a = r.int(20, 35), c = r.int(50, 90), z = r.int(20, 50), v = a * Math.sqrt(1 + (z * z) / (c * c));
        return {
          q: `Una torre sigue $\\frac{x^2+y^2}{${a}^2}-\\frac{z^2}{${c}^2}=1$, en metros. ¿Qué radio tiene a $${z}$ m por encima del cuello?`,
          answer: v, unit: 'm', hint: 'Despeja $\\rho=\\sqrt{x^2+y^2}$.',
          steps: [`$\\rho=${a}\\sqrt{1+\\frac{${z}^2}{${c}^2}}$`, `$\\rho\\approx${f4(v)}$ m`],
          check: () => a * Math.cosh(Math.asinh(z / c)),
        };
      },
    },
    {
      id: 'cintura', area: 'Ingeniería Industrial', title: 'Un taburete de varillas',
      make(r) {
        const R = r.int(15, 40), g = r.pick([40, 60, 80, 100, 120]), v = R * Math.cos((g / 2) * D);
        return {
          q: `Un taburete se hace con varillas rectas entre dos aros de $${R}$ cm de radio, girados $${g}°$ uno respecto al otro. ¿Cuál es el radio de la cintura?`,
          answer: v, unit: 'cm', hint: 'Es la distancia al eje del punto medio de una varilla.',
          steps: [`$a=R\\cos\\frac{\\varphi}{2}=${R}\\cos${g / 2}°$`, `$a\\approx${f4(v)}$ cm`],
          check: () => Math.hypot((R + R * Math.cos(g * D)) / 2, (R * Math.sin(g * D)) / 2),
        };
      },
    },
  ],
  '3.2.3': [
    {
      id: 'elipsoide', area: 'Biología', title: 'Volumen de una semilla',
      make(r) {
        const l = r.int(8, 14), w = r.int(5, 8), h = r.int(3, 5), v = (Math.PI * l * w * h) / 6;
        return {
          q: `Una semilla mide $${l}\\times${w}\\times${h}$ mm (largo, ancho y grosor totales). Estima su volumen con un elipsoide.`,
          answer: v, unit: 'mm³', hint: 'Los semiejes son la mitad de cada medida.',
          steps: [`$a=${l / 2},\\ b=${w / 2},\\ c=${h / 2}$`, `$V=\\frac43\\pi abc\\approx${f4(v)}$ mm³`],
          check: () => ref((x) => Math.PI * (w / 2) * (h / 2) * (1 - (4 * x * x) / (l * l)), -l / 2, l / 2),
        };
      },
    },
  ],
  '3.2.4': [
    {
      id: 'cubierta', area: 'Ingeniería Industrial', title: 'Altura bajo una cubierta',
      make(r) {
        const L = r.pick([4, 5, 6, 8]), m = r.int(4, 7), k = r.pick([0.05, 0.08, 0.1]), x = r.int(1, L - 1), y = -r.int(1, L - 1), v = m + k * x * y;
        return {
          q: `Un techo tiene altura $z=${m}+${k}\\,xy$ metros, con el origen en el centro. ¿Qué altura libre hay en el punto $(${x},${y})$?`,
          answer: v, unit: 'm', hint: 'Cuidado con el signo de $xy$.',
          steps: [`$xy=${x * y}$`, `$z=${m}+${k}\\cdot(${x * y})=${f4(v)}$ m`],
          check: () => { const [u, w] = [(x + y) / Math.SQRT2, (y - x) / Math.SQRT2]; return m + (k * (u * u - w * w)) / 2; },
        };
      },
    },
  ],
  '3.2.5': [
    {
      id: 'tdoa', area: 'Ingeniería de Sistemas', title: 'Posición de un emisor',
      make(r) {
        const c = r.pick([20, 30, 40, 50]), dt = r.pick([40, 60, 80, 100]), a = (dt * 0.3) / 2, y = r.int(10, 50), v = a * Math.sqrt(1 + (y * y) / (c * c - a * a));
        return {
          q: `Las estaciones A y B están en $(-${c},0)$ y $(${c},0)$ km. Una señal llega a B $${dt}$ µs antes que a A, y viaja a $0.3$ km/µs. Si el emisor está en $y=${y}$ km, halla su coordenada $x$.`,
          answer: v, unit: 'km', tol: 0.005, hint: '$2a$ es la diferencia de distancias, y $b^2=c^2-a^2$.',
          steps: [`$2a=0.3\\cdot${dt}=${f4(2 * a)}$, así que $a=${f4(a)}$`, `$b^2=${c}^2-${f4(a)}^2=${f4(c * c - a * a)}$`, `$x=a\\sqrt{1+\\frac{${y}^2}{b^2}}\\approx${f4(v)}$ km`],
          check: () => { let lo = 0, hi = 5000; for (let i = 0; i < 90; i++) { const m = (lo + hi) / 2; if (Math.hypot(m + c, y) - Math.hypot(m - c, y) < 2 * a) lo = m; else hi = m; } return lo; },
        };
      },
    },
  ],
  '3.3': [
    {
      id: 'parcial', area: 'Técnica', title: 'Una derivada parcial',
      make(r) {
        const a = r.int(1, 5), b = r.int(1, 5), x = r.int(1, 3), y = r.int(1, 3), v = 2 * a * x * y + b * y ** 3;
        return {
          q: `Sea $f(x,y)=${a}x^2y+${b}xy^3$. Calcula $f_x(${x},${y})$.`,
          answer: v, unit: '', hint: 'Trata $y$ como una constante.',
          steps: [`$f_x=${2 * a}xy+${b}y^3$`, `$f_x(${x},${y})=${2 * a * x * y}+${b * y ** 3}=${v}$`],
          check: () => grad((p, q) => a * p * p * q + b * p * q ** 3, [x, y])[0],
        };
      },
    },
    {
      id: 'direccional', area: 'Física', title: 'Pendiente en una dirección',
      make(r) {
        const a = r.int(1, 4), b = r.int(1, 4), x = r.int(1, 4), y = r.int(1, 4), u = r.pick([[3, 4], [4, 3], [-3, 4], [5, 12]]), n = Math.hypot(...u), g = [-2 * a * x, -2 * b * y], v = (g[0] * u[0] + g[1] * u[1]) / n;
        return {
          q: `La altura de una colina es $h=500-${a}x^2-${b}y^2$. Desde $(${x},${y})$ caminas en la dirección $(${u})$. ¿Qué pendiente encuentras?`,
          answer: v, unit: '', hint: 'Convierte la dirección en un vector unitario antes de multiplicar.',
          steps: [`$\\nabla h=(${g})$`, `$\\mathbf u=\\frac{1}{${n}}(${u})$`, `$D_{\\mathbf u}h=\\frac{${g[0] * u[0] + g[1] * u[1]}}{${n}}\\approx${f4(v)}$`],
          check: () => { const h = (t) => 500 - a * (x + (t * u[0]) / n) ** 2 - b * (y + (t * u[1]) / n) ** 2; return (h(1e-4) - h(-1e-4)) / 2e-4; },
        };
      },
    },
  ],
  '3.4.1': [
    {
      id: 'error-relativo', area: 'Ingeniería Química', title: 'Error máximo de un volumen',
      make(r) {
        const R = r.int(4, 12), h = r.int(15, 40), dr = r.pick([0.05, 0.1]), dh = r.pick([0.1, 0.2, 0.3]), v = 100 * ((2 * dr) / R + dh / h);
        return {
          q: `Un cilindro mide $r=${R}\\pm${dr}$ cm y $h=${h}\\pm${dh}$ cm. Estima, con diferenciales, el error relativo máximo de su volumen, en porcentaje.`,
          answer: v, unit: '%', tol: 0.01, hint: 'El radio está elevado al cuadrado.',
          steps: [`$\\frac{dV}{V}=2\\,\\frac{dr}{r}+\\frac{dh}{h}$`, `$=2\\cdot\\frac{${dr}}{${R}}+\\frac{${dh}}{${h}}\\approx${f4(v / 100)}$, es decir, $${f4(v)}\\,\\%$`],
          check: () => { const V = (p, q) => Math.PI * p * p * q, g = grad(V, [R, h]); return (100 * (g[0] * dr + g[1] * dh)) / V(R, h); },
        };
      },
    },
  ],
  '3.4.2': [
    {
      id: 'gas', area: 'Ingeniería Química', title: 'Presión que cambia',
      make(r) {
        const T = r.pick([280, 300, 350]), V = r.pick([20, 25, 30]), a = r.int(1, 4), b = r.pick([0.2, 0.4, 0.5]), v = (8.314 * a) / V + (8.314 * T * b) / (V * V);
        return {
          q: `Un mol de gas cumple $P=8.314\\,T/V$ (kPa, K, L). Está a $${T}$ K y $${V}$ L; la temperatura sube $${a}$ K/min y el volumen **disminuye** $${b}$ L/min. ¿A qué ritmo cambia la presión?`,
          answer: v, unit: 'kPa/min', tol: 0.01, hint: '$dV/dt$ es negativo.',
          steps: [`$P_T=\\frac{8.314}{${V}}\\approx${f4(8.314 / V)}$, $P_V=-\\frac{8.314\\cdot${T}}{${V}^2}\\approx${f4((-8.314 * T) / (V * V))}$`, `$\\frac{dP}{dt}=P_T(${a})+P_V(-${b})\\approx${f4(v)}$ kPa/min`],
          check: () => { const P = (t) => (8.314 * (T + a * t)) / (V - b * t); return (P(1e-4) - P(-1e-4)) / 2e-4; },
        };
      },
    },
  ],
  '3.4.3': [
    {
      id: 'fourier', area: 'Ingeniería en Energía', title: 'Intensidad del gradiente',
      make(r) {
        const a = r.int(1, 4), b = r.int(1, 4), x = r.int(1, 4), y = r.int(1, 4), v = Math.hypot(2 * a * x, 2 * b * y);
        return {
          q: `La temperatura de una placa es $T=90-${a}x^2-${b}y^2$ °C, con $x$, $y$ en cm. ¿Cuál es la magnitud del gradiente en $(${x},${y})$?`,
          answer: v, unit: '°C/cm', hint: 'Calcula las dos parciales y la norma.',
          steps: [`$\\nabla T=(${-2 * a * x},\\,${-2 * b * y})$`, `$\\|\\nabla T\\|=\\sqrt{${(2 * a * x) ** 2 + (2 * b * y) ** 2}}\\approx${f4(v)}$ °C/cm`],
          check: () => Math.hypot(...grad((p, q) => 90 - a * p * p - b * q * q, [x, y])),
        };
      },
    },
  ],
  '3.4.4': [
    {
      id: 'ganancia', area: 'Ingeniería Industrial', title: 'Ganancia máxima',
      make(r) {
        const x = r.int(5, 25), y = r.int(5, 25), p = 2 * x + y, q = x + 4 * y, G = (s, t) => p * s + q * t - s * s - s * t - 2 * t * t;
        return {
          q: `La ganancia es $G=${p}x+${q}y-x^2-xy-2y^2$. ¿Cuál es su valor máximo?`,
          answer: G(x, y), unit: '', hint: 'Iguala a cero las dos parciales y resuelve el sistema.',
          steps: [`$${p}-2x-y=0$ y $${q}-x-4y=0$`, `$x=${x},\\ y=${y}$, y $D=7>0$ con $G_{xx}<0$`, `$G(${x},${y})=${G(x, y)}$`],
          check: () => { const e = descend((s, t) => grad((a, b) => -G(a, b), [s, t], 1e-3), [0, 0], 0.2, 200).at(-1); return G(...e); },
        };
      },
    },
    {
      id: 'caja', area: 'Ingeniería Industrial', title: 'Caja sin tapa',
      make(r) {
        const V = r.pick([4, 32, 108, 50, 20, 256]), x = Math.cbrt(2 * V);
        return {
          q: `Una caja sin tapa debe contener $${V}$ dm³ con el mínimo material. ¿Cuánto mide el lado de su base?`,
          answer: x, unit: 'dm', hint: 'La base es cuadrada y la altura, la mitad del lado.',
          steps: [`$A=xy+\\frac{${2 * V}}{x}+\\frac{${2 * V}}{y}$`, `$A_x=0$ y $A_y=0$ dan $x=y$ y $x^3=${2 * V}$`, `$x\\approx${f4(x)}$ dm`],
          check: () => golden((s) => s * s + (4 * V) / s, 0.1, 50),
        };
      },
    },
  ],
  '3.4.5': [
    {
      id: 'presupuesto', area: 'Ingeniería Industrial', title: 'Repartir un presupuesto',
      make(r) {
        const a = r.int(1, 5), b = r.int(1, 5), B = r.pick([20, 40, 60, 100]), v = (B * B) / (4 * a * b);
        return {
          q: `La producción es $f=xy$. Cada unidad de $x$ cuesta $${a}$ y cada una de $y$, $${b}$. ¿Cuál es la producción máxima con un presupuesto de $${B}$?`,
          answer: v, unit: '', hint: '$(y,x)=\\lambda(a,b)$: se gasta lo mismo en cada insumo.',
          steps: [`$y=${a}\\lambda,\\ x=${b}\\lambda$, y entonces $${a}x=${b}y=${B / 2}$`, `$x=${f4(B / 2 / a)},\\ y=${f4(B / 2 / b)}$`, `$f=${f4(v)}$`],
          check: () => { const s = golden((x) => -x * ((B - a * x) / b), 0, B / a); return (s * (B - a * s)) / b; },
        };
      },
    },
    {
      id: 'distancia-recta', area: 'Ingeniería de Sistemas', title: 'El punto más cercano',
      make(r) {
        const a = r.int(1, 6), b = r.int(1, 6), c = r.int(5, 30), v = c / Math.hypot(a, b);
        return {
          q: `Una carretera sigue la recta $${a}x+${b}y=${c}$ (km). ¿A qué distancia mínima pasa del origen?`,
          answer: v, unit: 'km', hint: 'Minimiza $x^2+y^2$ con Lagrange y toma la raíz.',
          steps: [`$(2x,2y)=\\lambda(${a},${b})$, así que $(x,y)=t(${a},${b})$`, `$t=\\frac{${c}}{${a * a + b * b}}$`, `Distancia: $\\frac{${c}}{\\sqrt{${a * a + b * b}}}\\approx${f4(v)}$ km`],
          check: () => { const s = golden((x) => x * x + ((c - a * x) / b) ** 2, -100, 100); return Math.hypot(s, (c - a * s) / b); },
        };
      },
    },
  ],
  '3.4.6': [
    {
      id: 'paso', area: 'Ingeniería de Sistemas', title: 'Dos pasos de descenso',
      make(r) {
        const a = r.int(1, 4), b = r.int(1, 3), x = r.int(1, 5), y = r.int(1, 5), e = r.pick([0.05, 0.1]), kx = 1 - 2 * a * e, ky = 1 - 2 * b * e, X = x * kx * kx, Y = y * ky * ky, v = a * X * X + b * Y * Y;
        return {
          q: `Aplica dos pasos de descenso por gradiente a $f=${a}x^2+${b}y^2$ desde $(${x},${y})$ con $\\eta=${e}$. ¿Cuánto vale $f$ al final?`,
          answer: v, unit: '', hint: `Cada paso multiplica $x$ por $${f4(kx)}$ e $y$ por $${f4(ky)}$.`,
          steps: [`Primer paso: $(${f4(x * kx)},\\,${f4(y * ky)})$`, `Segundo paso: $(${f4(X)},\\,${f4(Y)})$`, `$f\\approx${f4(v)}$`],
          check: () => { const p = descend((s, t) => [2 * a * s, 2 * b * t], [x, y], e, 2).at(-1); return a * p[0] ** 2 + b * p[1] ** 2; },
        };
      },
    },
  ],
};
