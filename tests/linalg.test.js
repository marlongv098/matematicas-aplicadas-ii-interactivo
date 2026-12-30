import { describe, it, expect } from 'vitest';
import { matmul, matvec, matpow, rrefSteps, solveLin, fitLine, frac, det2, rot } from '../src/lib/linalg.js';
import { MK, LES, NET, BUS, AIR } from '../src/content/figs/mat.jsx';

describe('álgebra lineal del capítulo 2', () => {
  it('sistema del taller', () => solveLin([[10, 12, 15], [6, 8, 12], [12, 12, 18]], [960, 660, 1080]).forEach((v, i) => expect(v).toBeCloseTo([30, 30, 20][i], 9)));
  it('sistema contradictorio termina en 0 = 1 y el propano en 1,5,3,4', () => {
    const last = (M) => rrefSteps(M).at(-1).A;
    const R = last([[1, 1, 1, 10], [1, 2, 3, 20], [2, 3, 4, 31]]);
    expect(R[2].slice(0, 3).every((v) => Math.abs(v) < 1e-12)).toBe(true); expect(Math.abs(R[2][3])).toBeGreaterThan(0.5);
    expect(last([[3, 0, -1, 0, 0], [8, 0, 0, -2, 0], [0, 2, -2, -1, 0]]).map((f) => frac(-4 * f[3]))).toEqual(['1', '5', '3']);
  });
  it('la eliminación empieza por los datos originales', () => expect(rrefSteps([[2, 4, 6], [1, 1, 1]])[0].A).toEqual([[2, 4, 6], [1, 1, 1]]));
  it('Markov: estado estacionario', () => matvec(matpow(MK, 60), [0, 0, 1]).forEach((v, i) => expect(v).toBeCloseTo([24, 13, 10][i] / 47, 10)));
  it('Leslie: vector propio', () => matvec(LES, [18, 6, 1]).forEach((v, i) => expect(v).toBeCloseTo([27, 9, 1.5][i], 12)));
  it('grafos', () => {
    expect(matpow(NET, 2)[0]).toEqual([2, 2, 1, 0, 2]);
    expect(matmul(BUS, AIR)[0][3]).toBe(2); expect(matmul(AIR, BUS)[0]).toEqual([0, 0, 1, 0]);
  });
  it('ajuste y rotación', () => {
    const [b, m] = fitLine([1, 2, 3, 4], [2, 5, 4, 7]);
    expect(b).toBeCloseTo(1, 10); expect(m).toBeCloseTo(1.4, 10); expect(det2(rot(37))).toBeCloseTo(1, 12);
  });
});
