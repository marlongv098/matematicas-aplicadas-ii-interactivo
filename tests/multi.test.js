import { describe, it, expect } from 'vitest';
import { contour, grad, descend } from '../src/lib/multi.js';
import { QUAD } from '../src/content/figs/quadrics.jsx';

describe('capítulo 3', () => {
  it('las superficies de la galería cumplen su ecuación', () => {
    for (const [k, Q] of Object.entries(QUAD)) for (const s of Q.s) for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) {
      const p = s.f(s.u[0] + ((s.u[1] - s.u[0]) * i) / 6, s.v[0] + ((s.v[1] - s.v[0]) * j) / 6);
      expect(Math.abs(Q.F(...p)), k).toBeLessThan(1e-9);
    }
  });
  it('la curva de nivel está a la altura pedida', () => {
    const f = (x, y) => x * x + y * y, S = contour(f, [-2, 2], [-2, 2], 1, 60);
    expect(S.length).toBeGreaterThan(50);
    S.flat().forEach(([x, y]) => expect(f(x, y)).toBeCloseTo(1, 2));
  });
  it('gradiente y descenso', () => {
    grad((x, y) => 4 * x * x + y * y, [1, 2]).forEach((v, i) => expect(v).toBeCloseTo([8, 4][i], 6));
    const g = (x, y) => [8 * x, 2 * y];
    descend(g, [1, 2], 0.1, 2).at(-1).forEach((v, i) => expect(v).toBeCloseTo([0.04, 1.28][i], 12));
    expect(Math.abs(descend(g, [1, 2], 0.26, 60).at(-1)[0])).toBeGreaterThan(10);
  });
});
