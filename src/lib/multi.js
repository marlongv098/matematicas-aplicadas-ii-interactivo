/** Curva de nivel f = c por cuadrados marchantes: devuelve segmentos [[x,y],[x,y]]. */
export function contour(f, x, y, c, n = 50) {
  const X = (i) => x[0] + ((x[1] - x[0]) * i) / n, Y = (j) => y[0] + ((y[1] - y[0]) * j) / n;
  const F = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => f(X(i), Y(j)) - c + 1e-9));
  const out = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], hit = [];
    for (let m = 0; m < 4; m++) {
      const [a, b] = [q[m], q[(m + 1) % 4]], fa = F[a[0]][a[1]], fb = F[b[0]][b[1]];
      if (fa * fb < 0) { const t = fa / (fa - fb); hit.push([X(a[0]) + t * (X(b[0]) - X(a[0])), Y(a[1]) + t * (Y(b[1]) - Y(a[1]))]); }
    }
    if (hit.length >= 2) out.push([hit[0], hit[1]]);
    if (hit.length === 4) out.push([hit[2], hit[3]]);
  }
  return out;
}
/** Gradiente por diferencias centradas; sirve también para comprobar cálculos. */
export const grad = (f, p, h = 1e-5) => p.map((_, i) => { const a = [...p], b = [...p]; a[i] += h; b[i] -= h; return (f(...a) - f(...b)) / (2 * h); });
export const descend = (g, p, lr, n) => { const out = [p]; for (let k = 0; k < n; k++) { const d = g(...out.at(-1)); out.push(out.at(-1).map((v, i) => v - lr * d[i])); } return out; };
