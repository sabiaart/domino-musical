import { describe, it, expect, beforeEach } from 'vitest';
import {
  aplicarAjustesDeAbertura,
  getTimbre,
  getLigarRepetidas,
  getArticulation,
  getIntervalMode,
  getChainGap,
  setTimbre,
  setLigarRepetidas,
  setArticulation,
  setIntervalMode,
  setChainGap,
  getArmadura,
  setArmadura,
} from '../sound.js';

describe('ajustes ao abrir o jogo', () => {
  beforeEach(() => {
    setTimbre('harpa');
    setLigarRepetidas(true);
    setArticulation('staccato');
    setIntervalMode('grandes');
    setChainGap(2.5);
    setArmadura('s4');
  });

  it('a primeira partida começa com piano digital, nota repetida, legato, 1ª–4ª, 0,9 s e escala natural', () => {
    aplicarAjustesDeAbertura();
    expect(getTimbre()).toBe('pianoDigital');
    expect(getLigarRepetidas()).toBe(false);
    expect(getArticulation()).toBe('legato');
    expect(getIntervalMode()).toBe('pequenos');
    expect(getChainGap()).toBeCloseTo(0.9);
    expect(getArmadura()).toBe('natural');
  });
});
