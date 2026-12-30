export const dot = (u, v) => u.reduce((s, a, i) => s + a * v[i], 0);
export const norm = (u) => Math.sqrt(dot(u, u));
export const add = (u, v) => u.map((a, i) => a + v[i]);
export const sub = (u, v) => u.map((a, i) => a - v[i]);
export const scale = (c, u) => u.map((a) => c * a);
export const cosine = (u, v) => dot(u, v) / (norm(u) * norm(v));
export const transpose = (A) => A[0].map((_, j) => A.map((f) => f[j]));
export const matvec = (A, x) => A.map((f) => dot(f, x));
export const matmul = (A, B) => A.map((f) => transpose(B).map((c) => dot(f, c)));
export const matadd = (A, B) => A.map((f, i) => add(f, B[i]));
export const identity = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => Number(i === j)));
export const matpow = (A, k) => { let P = identity(A.length); for (let i = 0; i < k; i++) P = matmul(P, A); return P; };
export const det2 = ([[a, b], [c, d]]) => a * d - b * c;
export const rot = (deg) => { const t = (deg * Math.PI) / 180; return [[Math.cos(t), -Math.sin(t)], [Math.sin(t), Math.cos(t)]]; };

/** Fracción corta para mostrar: 0.8 → "4/5". */
export const frac = (x) => {
  for (let d = 1; d <= 60; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return d === 1 ? String(n === 0 ? 0 : n) : `${n}/${d}`; }
  return String(Number(x.toFixed(3)));
};

/** Gauss-Jordan sobre la matriz aumentada, guardando cada operación. */
export function rrefSteps(M, vars = M[0].length - 1) {
  let A = M.map((f) => [...f]);
  const out = [{ A: A.map((f) => [...f]), op: 'Matriz aumentada', row: -1, pivot: null }];
  const push = (op, row, pivot) => out.push({ A: A.map((f) => [...f]), op, row, pivot });
  let p = 0;
  for (let c = 0; c < vars && p < A.length; c++) {
    let k = p;
    while (k < A.length && Math.abs(A[k][c]) < 1e-12) k++;
    if (k === A.length) continue;
    if (k !== p) { [A[k], A[p]] = [A[p], A[k]]; push(`F${p + 1} ↔ F${k + 1}`, p, [p, c]); }
    const q = A[p][c];
    if (Math.abs(q - 1) > 1e-12) { A[p] = A[p].map((v) => v / q); push(`F${p + 1} ← F${p + 1} ÷ (${frac(q)})`, p, [p, c]); }
    for (let i = 0; i < A.length; i++) {
      const m = A[i][c];
      if (i === p || Math.abs(m) < 1e-12) continue;
      A[i] = A[i].map((v, j) => v - m * A[p][j]);
      push(`F${i + 1} ← F${i + 1} ${m < 0 ? '+' : '−'} (${frac(Math.abs(m))})·F${p + 1}`, i, [p, c]);
    }
    p++;
  }
  return out;
}
export const solveLin = (A, b) => rrefSteps(A.map((f, i) => [...f, b[i]])).at(-1).A.map((f) => f.at(-1));
/** Recta de mínimos cuadrados [ordenada, pendiente]. */
export const fitLine = (x, y) => {
  const X = x.map((v) => [1, v]), Xt = transpose(X);
  return solveLin(matmul(Xt, X), matvec(Xt, y));
};
