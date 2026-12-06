import { describe, it, expect } from 'vitest';
import { alteracao, posFreq, posFreqNaArmadura, ARMADURAS } from '../notes.js';

describe('armadura', () => {
  it('natural não altera nada', () => {
    for (let v = 0; v < 7; v++) expect(alteracao(v, 'natural')).toBe(0);
  });

  it('sustenidos na ordem Fá, Dó, Sol, Ré, Lá, Mi, Si', () => {
    const alteradas = (a) => [0, 1, 2, 3, 4, 5, 6].filter((v) => alteracao(v, a) === 1);
    expect(alteradas('s1')).toEqual([3]);
    expect(alteradas('s2')).toEqual([0, 3]);
    expect(alteradas('s5')).toEqual([0, 1, 3, 4, 5]);
    expect(alteradas('s7')).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });

  it('bemóis na ordem Si, Mi, Lá, Ré, Sol, Dó, Fá', () => {
    const alteradas = (a) => [0, 1, 2, 3, 4, 5, 6].filter((v) => alteracao(v, a) === -1);
    expect(alteradas('b1')).toEqual([6]);
    expect(alteradas('b2')).toEqual([2, 6]);
    expect(alteradas('b5')).toEqual([1, 2, 4, 5, 6]);
    expect(alteradas('b6')).toEqual([0, 1, 2, 4, 5, 6]);
    expect(alteradas('b7')).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });

  it('a nota alterada sobe ou desce meio tom', () => {
    const fa = 3 + 7 * 4; // Fá 4 (código)
    expect(posFreqNaArmadura(fa, 's1') / posFreq(fa)).toBeCloseTo(2 ** (1 / 12));
    const si = 6 + 7 * 4;
    expect(posFreqNaArmadura(si, 'b1') / posFreq(si)).toBeCloseTo(2 ** (-1 / 12));
    expect(posFreqNaArmadura(fa, 'b1')).toBe(posFreq(fa));
  });

  it('são 15 opções: natural, 7 de sustenidos e 7 de bemóis', () => {
    expect(ARMADURAS).toHaveLength(15);
  });
});
