export function midpoint(f, a, b, n) {
  const h = (b - a) / n;
  let s = 0;
  for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h);
  return s * h;
}

export function trapezoid(f, a, b, n) {
  const h = (b - a) / n;
  let s = (f(a) + f(b)) / 2;
  for (let i = 1; i < n; i++) s += f(a + i * h);
  return s * h;
}

export function simpson(f, a, b, n) {
  if (n % 2 !== 0) throw new Error('n debe ser par');
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

export function eulerStep(f, t, y, h) {
  return y + h * f(t, y);
}

export function rk4Slopes(f, t, y, h) {
  const k1 = f(t, y);
  const k2 = f(t + h / 2, y + (h / 2) * k1);
  const k3 = f(t + h / 2, y + (h / 2) * k2);
  const k4 = f(t + h, y + h * k3);
  return [k1, k2, k3, k4];
}

export function rk4Step(f, t, y, h) {
  const [k1, k2, k3, k4] = rk4Slopes(f, t, y, h);
  return y + (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
}

/** Devuelve [[t0,y0], ..., [tf,yn]] */
export function solve(step, f, t0, y0, tf, n) {
  const h = (tf - t0) / n;
  const pts = [[t0, y0]];
  let y = y0;
  for (let i = 0; i < n; i++) {
    y = step(f, t0 + i * h, y, h);
    pts.push([t0 + (i + 1) * h, y]);
  }
  return pts;
}

/** Runge-Kutta de orden 2 (punto medio). */
export function rk2Step(f, t, y, h) {
  return y + h * f(t + h / 2, y + (h / 2) * f(t, y));
}
