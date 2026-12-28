import { describe, it, expect } from 'vitest';
import katex from 'katex';
import { midpoint, trapezoid, simpson, solve, eulerStep, rk4Step } from '../src/lib/numeric.js';
import { exercises } from '../src/content/exercises.js';
import { rng } from '../src/lib/random.js';
import { toc } from '../src/content/toc.js';

describe('métodos numéricos', () => {
  const f = (x) => x ** 2;
  it('cuadraturas', () => {
    expect(midpoint(f, 0, 1, 100)).toBeCloseTo(1 / 3, 4);
    expect(trapezoid(f, 0, 1, 100)).toBeCloseTo(1 / 3, 4);
    expect(simpson(f, 0, 1, 2)).toBeCloseTo(1 / 3, 12);
    expect(() => simpson(f, 0, 1, 3)).toThrow();
  });
  it('EDO', () => {
    const g = (t, y) => y;
    expect(solve(eulerStep, g, 0, 1, 1, 4).at(-1)[1]).toBeCloseTo(2.44140625, 10);
    expect(solve(rk4Step, g, 0, 1, 1, 20).at(-1)[1]).toBeCloseTo(Math.E, 5);
  });
});

const tex = (s) => [...s.matchAll(/\$([^$]+)\$/g)].forEach((m) => katex.renderToString(m[1], { throwOnError: true }));

describe('ejercicios dinámicos (200 variantes cada uno)', () => {
  for (const [sec, list] of Object.entries(exercises)) {
    for (const ex of list) {
      it(`${sec} ${ex.id}`, () => {
        for (let s = 1; s <= 200; s++) {
          const v = ex.make(rng(s));
          expect(Number.isFinite(v.answer)).toBe(true);
          const c = v.check();
          expect(Math.abs(v.answer - c)).toBeLessThan(Math.max(1e-3, Math.abs(c) * 1e-3));
          [v.q, v.hint, ...v.steps].forEach(tex);
        }
      }, 60000);
    }
  }
});

describe('índice', () => {
  it('rutas únicas', () => expect(new Set(toc.map((t) => t.id)).size).toBe(toc.length));
});
