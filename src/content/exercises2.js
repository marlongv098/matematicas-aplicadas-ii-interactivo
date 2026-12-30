// Capítulo 2. `check` recalcula la respuesta por un camino distinto al de `answer`.
import { dot, norm, sub, cosine, matvec, matmul, matpow, solveLin, det2, fitLine, transpose } from '../lib/linalg.js';

const f4 = (x) => Number(x.toFixed(4)).toString();
const v = (u) => `(${u.map(f4).join(',\\,')})`;
const pm = (A) => `\\begin{pmatrix}${A.map((f) => f.map(f4).join('&')).join('\\\\')}\\end{pmatrix}`;
const sg = (x) => (x < 0 ? `(${x})` : `${x}`);
const D = Math.PI / 180;

export const exercises2 = {
  '2.1': [
    {
      id: 'dron', area: 'Ingeniería de Sistemas', title: 'Distancia entre dos drones',
      make(r) {
        const p = [r.int(0, 9), r.int(0, 9), r.int(2, 9)], q = [r.int(10, 20), r.int(0, 9), r.int(2, 9)], d = sub(q, p);
        return {
          q: `Dos drones están en $${v(p)}$ y $${v(q)}$ (metros). ¿Qué distancia los separa?`,
          answer: norm(d), unit: 'm', hint: 'Resta los vectores y calcula la norma del resultado.',
          steps: [`Diferencia: $${v(d)}$`, `$\\sqrt{${d.map((x) => `${sg(x)}^2`).join('+')}}=\\sqrt{${dot(d, d)}}\\approx${f4(norm(d))}$ m`],
          check: () => Math.hypot(...p.map((x, i) => x - q[i])),
        };
      },
    },
    {
      id: 'perpendicular', area: 'Ingeniería Industrial', title: 'Un corte en ángulo recto',
      make(r) {
        const a = r.int(2, 9), b = r.int(1, 8), c = r.pick([2, 4, 5]);
        return {
          q: `Una fresadora corta en la dirección $${v([a, b])}$. El siguiente corte irá en la dirección $(k,\\,${c})$ y debe ser perpendicular al primero. Halla $k$.`,
          answer: (-b * c) / a, unit: '', hint: 'Dos vectores son perpendiculares si su producto punto es cero.',
          steps: [`$${a}k+${b}\\cdot${c}=0$`, `$k=-\\dfrac{${b * c}}{${a}}\\approx${f4((-b * c) / a)}$`],
          check: () => -c * Math.tan(Math.atan2(b, a)),
        };
      },
    },
  ],
  '2.2.1': [
    {
      id: 'cables', area: 'Física', title: 'Tensión en un cable',
      make(r) {
        const W = r.pick([200, 300, 450, 600]), a = r.pick([20, 30, 40]), b = r.pick([45, 50, 60]);
        const T = (W * Math.cos(b * D)) / Math.sin((a + b) * D);
        return {
          q: `Una lámpara de $${W}$ N cuelga de dos cables que forman $${a}°$ (izquierdo) y $${b}°$ (derecho) con la horizontal. Calcula la tensión del cable izquierdo.`,
          answer: T, unit: 'N', hint: 'Escribe el equilibrio horizontal y el vertical, y elimina la otra tensión.',
          steps: [`$T_1\\cos${a}°=T_2\\cos${b}°$ y $T_1\\operatorname{sen}${a}°+T_2\\operatorname{sen}${b}°=${W}$`, `$T_1=\\dfrac{${W}\\cos${b}°}{\\operatorname{sen}${a + b}°}\\approx${f4(T)}$ N`],
          check: () => solveLin([[-Math.cos(a * D), Math.cos(b * D)], [Math.sin(a * D), Math.sin(b * D)]], [0, W])[0],
        };
      },
    },
    {
      id: 'resultante', area: 'Ingeniería Industrial', title: 'Fuerza que equilibra',
      make(r) {
        const a = [r.int(50, 200), r.int(10, 100)], b = [-r.int(10, 40), r.int(50, 150)], s = [a[0] + b[0], a[1] + b[1]];
        return {
          q: `Sobre un anclaje actúan $\\mathbf F_1=${v(a)}$ N y $\\mathbf F_2=${v(b)}$ N. ¿Qué intensidad debe tener una tercera fuerza que lo mantenga en equilibrio?`,
          answer: norm(s), unit: 'N', hint: 'La tercera fuerza es la opuesta de la resultante, y tiene su misma norma.',
          steps: [`$\\mathbf F_1+\\mathbf F_2=${v(s)}$, así que $\\mathbf F_3=${v(s.map((x) => -x))}$`, `$\\|\\mathbf F_3\\|\\approx${f4(norm(s))}$ N`],
          check: () => Math.sqrt(dot(a, a) + dot(b, b) + 2 * dot(a, b)),
        };
      },
    },
  ],
  '2.2.2': [
    {
      id: 'trabajo', area: 'Física', title: 'Trabajo sobre un carro',
      make(r) {
        const F = [r.int(10, 60), r.int(-20, 40)], d = [r.int(3, 12), r.int(1, 5)], W = dot(F, d);
        return {
          q: `Una fuerza $\\mathbf F=${v(F)}$ N mueve un carro según el desplazamiento $\\mathbf d=${v(d)}$ m. Calcula el trabajo.`,
          answer: W, unit: 'J', hint: '$W=\\mathbf F\\cdot\\mathbf d$',
          steps: [`$W=${F[0]}\\cdot${d[0]}+${sg(F[1])}\\cdot${d[1]}=${W}$ J`],
          check: () => norm(F) * norm(d) * Math.cos(Math.atan2(F[1], F[0]) - Math.atan2(d[1], d[0])),
        };
      },
    },
    {
      id: 'rampa', area: 'Ingeniería Industrial', title: 'Sostener una carga en una rampa',
      make(r) {
        const m = r.int(20, 90), g = r.pick([10, 15, 20, 25, 30]), F = m * 9.8 * Math.sin(g * D);
        return {
          q: `Una carga de $${m}$ kg descansa en una rampa sin fricción inclinada $${g}°$. ¿Qué fuerza paralela a la rampa evita que baje? Usa $g=9.8$ m/s².`,
          answer: F, unit: 'N', hint: 'Proyecta el peso sobre la dirección de la rampa.',
          steps: [`Peso: $${m}\\cdot9.8=${f4(m * 9.8)}$ N`, `Componente paralela: $${f4(m * 9.8)}\\operatorname{sen}${g}°\\approx${f4(F)}$ N`],
          check: () => dot([0, -m * 9.8], [Math.cos(g * D), -Math.sin(g * D)]),
        };
      },
    },
  ],
  '2.2.3': [
    {
      id: 'coseno', area: 'Ingeniería de Sistemas', title: 'Parecido entre dos usuarios',
      make(r) {
        const a = [r.int(1, 5), r.int(0, 5), r.int(0, 5)], b = [r.int(1, 5), r.int(0, 5), r.int(0, 5)], c = cosine(a, b);
        return {
          q: `Dos usuarios calificaron tres series con $${v(a)}$ y $${v(b)}$. Calcula su similitud del coseno (4 decimales).`,
          answer: c, unit: '', hint: 'Producto punto entre el producto de las normas.',
          steps: [`$\\mathbf u\\cdot\\mathbf v=${dot(a, b)}$`, `Normas: $\\sqrt{${dot(a, a)}}$ y $\\sqrt{${dot(b, b)}}$`, `$\\cos\\theta=\\dfrac{${dot(a, b)}}{\\sqrt{${dot(a, a)}}\\sqrt{${dot(b, b)}}}\\approx${f4(c)}$`],
          check: () => { const d = sub(a, b); return (dot(a, a) + dot(b, b) - dot(d, d)) / (2 * norm(a) * norm(b)); },
        };
      },
    },
  ],
  '2.2.4': [
    {
      id: 'aleacion', area: 'Ingeniería Química', title: 'Diluir hasta la concentración pedida',
      make(r) {
        const a = r.pick([5, 10, 15]), b = r.pick([40, 50, 60]), c = r.int(18, 36), V = r.pick([10, 20, 50]), x = (V * (c - a)) / (b - a);
        return {
          q: `Se dispone de ácido al $${a}\\,\\%$ y al $${b}\\,\\%$. ¿Cuántos litros del más concentrado se necesitan para preparar $${V}$ L al $${c}\\,\\%$?`,
          answer: x, unit: 'L', hint: `Busca $t$ con $(1-t)\\,${a}+t\\,${b}=${c}$.`,
          steps: [`$t=\\dfrac{${c}-${a}}{${b}-${a}}\\approx${f4(x / V)}$`, `Volumen: $${V}t\\approx${f4(x)}$ L`],
          check: () => solveLin([[1, 1], [a, b]], [V, c * V])[1],
        };
      },
    },
    {
      id: 'nota', area: 'Ingeniería Industrial', title: 'Dónde ubicar la bodega',
      make(r) {
        const w = [r.int(1, 5), r.int(1, 5), r.int(1, 5)], x = [r.int(0, 10), r.int(20, 40), r.int(50, 80)], s = w[0] + w[1] + w[2], c = dot(w, x) / s;
        return {
          q: `Tres tiendas están en los kilómetros $${x.join(',\\ ')}$ de una carretera y reciben $${w.join(',\\ ')}$ camiones al día. Calcula el promedio de las posiciones ponderado por los camiones.`,
          answer: c, unit: 'km', hint: 'Los pesos son las fracciones de camiones de cada tienda.',
          steps: [`Total: $${s}$ camiones`, `$\\dfrac{${w.map((a, i) => `${a}\\cdot${x[i]}`).join('+')}}{${s}}\\approx${f4(c)}$ km`],
          check: () => { const all = w.flatMap((n, i) => Array(n).fill(x[i])); return all.reduce((p, q) => p + q, 0) / all.length; },
        };
      },
    },
  ],
  '2.3': [
    {
      id: 'costo', area: 'Ingeniería Industrial', title: 'Costo de un pedido',
      make(r) {
        const p = [r.int(2, 9), r.int(2, 9)], R = [[r.int(1, 5), r.int(1, 5)], [r.int(1, 5), r.int(1, 5)]], c = [r.int(3, 9), r.int(10, 20)];
        const q = matmul([p], R)[0], t = dot(q, c);
        return {
          q: `Un pedido es $\\mathbf p=(${p})$ (cajas y bandejas). La matriz de recursos es $R=${pm(R)}$: cada fila da los kg de plástico y las horas de máquina de un producto. Un kg cuesta $${c[0]}$ y una hora, $${c[1]}$. Halla el costo total.`,
          answer: t, unit: '', hint: 'Calcula $\\mathbf p^TR\\,\\mathbf c$ en el orden que prefieras.',
          steps: [`$\\mathbf p^TR=${v(q)}$`, `$${q[0]}\\cdot${c[0]}+${q[1]}\\cdot${c[1]}=${t}$`],
          check: () => dot(p, matvec(R, c)),
        };
      },
    },
    {
      id: 'casilla', area: 'Técnica', title: 'Una casilla del producto',
      make(r) {
        const m = () => [0, 1].map(() => [r.int(-3, 5), r.int(-3, 5)]);
        const A = m(), B = m(), i = r.int(0, 1), j = r.int(0, 1), c = matmul(A, B)[i][j];
        return {
          q: `Sean $A=${pm(A)}$ y $B=${pm(B)}$. Calcula $(AB)_{${i + 1}${j + 1}}$.`,
          answer: c, unit: '', hint: `Fila ${i + 1} de $A$ por columna ${j + 1} de $B$.`,
          steps: [`$${sg(A[i][0])}\\cdot${sg(B[0][j])}+${sg(A[i][1])}\\cdot${sg(B[1][j])}=${c}$`],
          check: () => matmul(transpose(B), transpose(A))[j][i],
        };
      },
    },
    {
      id: 'determinante', area: 'Ingeniería de Sistemas', title: 'Área después de transformar',
      make(r) {
        const A = [[r.int(1, 5), r.int(-3, 3)], [r.int(-3, 3), r.int(1, 5)]], S = r.int(2, 9), d = det2(A);
        return {
          q: `Un logotipo de área $${S}$ cm² se transforma con $${pm(A)}$. ¿Cuál es el área resultante?`,
          answer: S * Math.abs(d), unit: 'cm²', hint: 'El factor de área es el valor absoluto del determinante.',
          steps: [`$\\det=${A[0][0]}\\cdot${A[1][1]}-${sg(A[0][1])}\\cdot${sg(A[1][0])}=${d}$`, `Área: $${S}\\cdot|${d}|=${S * Math.abs(d)}$ cm²`],
          check: () => { const P = [[0, 0], [1, 0], [1, 1], [0, 1]].map((p) => matvec(A, p)); return S * Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % 4]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; },
        };
      },
    },
  ],
  '2.4.1': [
    {
      id: 'taller', area: 'Ingeniería Industrial', title: 'Plan de producción',
      make(r) {
        const x = [r.int(5, 30), r.int(5, 30)], a = r.int(2, 6), b = r.int(1, 5), c = r.int(1, 5); let d = r.int(2, 6); if (a * d === b * c) d += 1;
        const A = [[a, b], [c, d]], s = matvec(A, x);
        return {
          q: `Cada unidad de P necesita $${a}$ h de corte y $${c}$ h de pintura; cada unidad de Q, $${b}$ h y $${d}$ h. Hay $${s[0]}$ h de corte y $${s[1]}$ h de pintura. ¿Cuántas unidades de P se fabrican si se usa todo el tiempo?`,
          answer: x[0], unit: 'unidades', hint: 'Plantea una ecuación por cada recurso y elimina Q.',
          steps: [`$${a}p+${b}q=${s[0]}$ y $${c}p+${d}q=${s[1]}$`, `Determinante: $${a * d - b * c}$`, `$p=\\dfrac{${s[0]}\\cdot${d}-${b}\\cdot${s[1]}}{${a * d - b * c}}=${x[0]}$, $q=${x[1]}$`],
          check: () => solveLin(A, s)[0],
        };
      },
    },
    {
      id: 'mallas', area: 'Ingeniería en Energía', title: 'Corriente en una malla',
      make(r) {
        const R1 = r.int(2, 8), R2 = r.int(2, 8), R3 = r.int(1, 5), V = r.pick([12, 24, 48]);
        const A = [[R1 + R3, -R3], [-R3, R2 + R3]], d = det2(A), I = (V * (R2 + R3)) / d;
        return {
          q: `En un circuito de dos mallas, $${R1 + R3}I_1-${R3}I_2=${V}$ y $-${R3}I_1+${R2 + R3}I_2=0$. Halla $I_1$.`,
          answer: I, unit: 'A', hint: 'Despeja $I_2$ en la segunda ecuación y sustituye.',
          steps: [`$I_2=\\dfrac{${R3}}{${R2 + R3}}I_1$`, `$I_1=\\dfrac{${V}\\cdot${R2 + R3}}{${d}}\\approx${f4(I)}$ A`],
          check: () => V / (R1 + (R2 * R3) / (R2 + R3)),
        };
      },
    },
  ],
  '2.4.2': [
    {
      id: 'caminos', area: 'Ingeniería de Sistemas', title: 'Rutas con un salto intermedio',
      make(r) {
        const A = [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => (i === j ? 0 : r.int(0, 1)))), i = r.int(0, 3), j = (i + r.int(1, 3)) % 4;
        const c = matpow(A, 2)[i][j], mid = [0, 1, 2, 3].filter((k) => A[i][k] && A[k][j]);
        return {
          q: `La red de cuatro servidores tiene matriz $A=${pm(A)}$. ¿Cuántas rutas de exactamente dos pasos van del servidor ${i + 1} al ${j + 1}?`,
          answer: c, unit: 'rutas', hint: `Calcula la casilla $(${i + 1},${j + 1})$ de $A^2$.`,
          steps: [`Fila ${i + 1}: $(${A[i]})$. Columna ${j + 1}: $(${A.map((f) => f[j])})$`, `Producto punto: $${c}$. ${mid.length ? `Intermediarios: ${mid.map((k) => k + 1).join(', ')}` : 'Ningún servidor sirve de intermediario'}`],
          check: () => mid.length,
        };
      },
    },
    {
      id: 'transbordo', area: 'Ingeniería Industrial', title: 'Combinaciones de transporte',
      make(r) {
        const m = () => [0, 1, 2].map(() => [0, 1, 2].map(() => r.int(0, 3)));
        const A = m(), B = m(), c = matmul(A, B)[0][2];
        return {
          q: `$A=${pm(A)}$ cuenta los trenes entre tres terminales y $B=${pm(B)}$, los camiones. ¿De cuántas maneras se va de la terminal 1 a la 3 usando primero un tren y luego un camión?`,
          answer: c, unit: 'maneras', hint: 'Es la casilla $(1,3)$ de $AB$.',
          steps: [`$${A[0].map((x, k) => `${x}\\cdot${B[k][2]}`).join('+')}=${c}$`],
          check: () => { let n = 0; for (let k = 0; k < 3; k++) for (let t = 0; t < A[0][k]; t++) n += B[k][2]; return n; },
        };
      },
    },
  ],
  '2.4.3': [
    {
      id: 'estacionario', area: 'Ingeniería en Energía', title: 'Disponibilidad de una turbina',
      make(r) {
        const a = r.pick([0.05, 0.1, 0.15, 0.2]), b = r.pick([0.4, 0.5, 0.7, 0.8]), u = b / (a + b);
        return {
          q: `Una turbina en marcha falla cada día con probabilidad $${a}$, y una averiada queda reparada con probabilidad $${b}$. A la larga, ¿qué porcentaje de los días funciona?`,
          answer: 100 * u, unit: '%', hint: 'En equilibrio, el flujo de fallas iguala al de reparaciones.',
          steps: [`$${a}u_1=${b}u_2$ y $u_1+u_2=1$`, `$u_1=\\dfrac{${b}}{${a}+${b}}\\approx${f4(u)}$, es decir, $${f4(100 * u)}\\,\\%$`],
          check: () => 100 * matvec(matpow([[1 - a, b], [a, 1 - b]], 300), [1, 0])[0],
        };
      },
    },
    {
      id: 'dospasos', area: 'Biología', title: 'El hábitat dentro de dos días',
      make(r) {
        const a = r.pick([0.1, 0.2, 0.3]), b = r.pick([0.3, 0.4, 0.5]), T = [[1 - a, b], [a, 1 - b]], x1 = matvec(T, [1, 0]), x2 = matvec(T, x1);
        return {
          q: `Un ave cambia del bosque al humedal con probabilidad $${a}$ cada día, y del humedal al bosque con probabilidad $${b}$. Hoy está en el bosque. ¿Con qué probabilidad estará en el bosque dentro de dos días?`,
          answer: x2[0], unit: '', hint: 'Aplica $T$ dos veces a $(1,0)$.',
          steps: [`$T=${pm(T)}$`, `$\\mathbf x_1=${v(x1)}$`, `$\\mathbf x_2=${v(x2)}$; la respuesta es $${f4(x2[0])}$`],
          check: () => (1 - a) ** 2 + a * b,
        };
      },
    },
  ],
  '2.4.4': [
    {
      id: 'rotacion', area: 'Ingeniería de Sistemas', title: 'Girar un personaje',
      make(r) {
        const p = [r.int(1, 9), r.int(1, 9)], g = r.pick([30, 45, 60, 120]), x = p[0] * Math.cos(g * D) - p[1] * Math.sin(g * D);
        return {
          q: `El punto $${v(p)}$ gira $${g}°$ en sentido antihorario alrededor del origen. ¿Cuál es su nueva coordenada $x$?`,
          answer: x, unit: '', hint: 'Usa la primera fila de la matriz de rotación.',
          steps: [`$x'=${p[0]}\\cos${g}°-${p[1]}\\operatorname{sen}${g}°$`, `$x'\\approx${f4(x)}$`],
          check: () => norm(p) * Math.cos(Math.atan2(p[1], p[0]) + g * D),
        };
      },
    },
    {
      id: 'pivote', area: 'Ingeniería Industrial', title: 'Brazo que gira 90° sobre su base',
      make(r) {
        const c = [r.int(1, 6), r.int(1, 6)], p = [c[0] + r.int(1, 6), c[1] + r.int(-3, 5)], d = sub(p, c), y = c[1] + d[0];
        return {
          q: `La base de un brazo robótico está en $${v(c)}$ y la pinza en $${v(p)}$. El brazo gira $90°$ en sentido antihorario sobre su base. ¿Cuál es la nueva coordenada $y$ de la pinza?`,
          answer: y, unit: '', hint: 'Resta la base, gira con $(x,y)\\mapsto(-y,x)$ y vuelve a sumar la base.',
          steps: [`Relativo a la base: $${v(d)}$`, `Girado: $${v([-d[1], d[0]])}$`, `De vuelta: $${v([c[0] - d[1], y])}$, así que $y=${y}$`],
          check: () => matvec(matmul([[1, 0, c[0]], [0, 1, c[1]], [0, 0, 1]], matmul([[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[1, 0, -c[0]], [0, 1, -c[1]], [0, 0, 1]])), [...p, 1])[1],
        };
      },
    },
  ],
  '2.4.5': [
    {
      id: 'leslie', area: 'Biología', title: 'Dos años de una población',
      make(r) {
        const f = r.pick([2, 3, 4]), s = r.pick([0.25, 0.5, 0.75]), x = [r.pick([40, 80, 120]), r.pick([20, 40, 60])], L = [[0, f], [s, 0.5]], y = matvec(L, x), z = matvec(L, y);
        return {
          q: `Una población de aves tiene $${x[0]}$ jóvenes y $${x[1]}$ adultas. Su matriz es $L=${pm(L)}$. ¿Cuántas adultas habrá dentro de dos años?`,
          answer: z[1], unit: 'aves', hint: 'Multiplica por $L$ dos veces.',
          steps: [`Primer año: $${v(y)}$`, `Segundo año: $${v(z)}$`, `Adultas: $${f4(z[1])}$`],
          check: () => matvec(matpow(L, 2), x)[1],
        };
      },
    },
    {
      id: 'captura', area: 'Biología', title: 'Captura sostenible',
      make(r) {
        const l = r.pick([1.1, 1.2, 1.25, 1.4, 1.6]);
        return {
          q: `El valor propio dominante de una población de peces es $\\lambda=${l}$. ¿Qué porcentaje se puede capturar cada año para que se mantenga constante?`,
          answer: 100 * (1 - 1 / l), unit: '%', tol: 0.01, hint: 'La fracción que queda, multiplicada por $\\lambda$, debe dar 1.',
          steps: [`$(1-h)\\,${l}=1$`, `$h=1-\\dfrac{1}{${l}}\\approx${f4(1 - 1 / l)}$, es decir, $${f4(100 * (1 - 1 / l))}\\,\\%$`],
          check: () => (100 * (l - 1)) / l,
        };
      },
    },
  ],
  '2.4.6': [
    {
      id: 'recta', area: 'Ingeniería Química', title: 'Curva de calibración',
      make(r) {
        const x = [0, 1, 2, 3], m0 = r.int(2, 6), b0 = r.int(1, 4), y = x.map((t) => b0 + m0 * t + r.int(-1, 1));
        const sx = 6, sy = y.reduce((a, b) => a + b, 0), sxy = dot(x, y), m = (4 * sxy - sx * sy) / 20;
        return {
          q: `Un sensor marca $${y.join(',\\ ')}$ para concentraciones $0,\\ 1,\\ 2,\\ 3$ g/L. Halla la pendiente de la recta de mínimos cuadrados.`,
          answer: m, unit: '', hint: '$A^TA=\\begin{pmatrix}4&6\\\\6&14\\end{pmatrix}$',
          steps: [`$A^T\\mathbf y=(${sy},\\,${sxy})$`, `$4b+6m=${sy}$ y $6b+14m=${sxy}$`, `$m=\\dfrac{4\\cdot${sxy}-6\\cdot${sy}}{20}=${f4(m)}$`],
          check: () => fitLine(x, y)[1],
        };
      },
    },
  ],
};
