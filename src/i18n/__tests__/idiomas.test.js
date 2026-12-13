import { describe, it, expect } from 'vitest';
import { IDIOMAS, criarT } from '../index.jsx';
import pt from '../pt.jsx';

describe('idiomas', () => {
  it('tem português e inglês', () => {
    expect(IDIOMAS.map((i) => i.id)).toEqual(['pt', 'en']);
  });

  it('cada idioma tem todas as chaves do português, do mesmo tipo', () => {
    for (const { id, textos } of IDIOMAS) {
      for (const chave of Object.keys(pt)) {
        expect(textos, `${id}.${chave}`).toHaveProperty(chave);
        expect(typeof textos[chave], `${id}.${chave}`).toBe(typeof pt[chave]);
      }
      for (const chave of Object.keys(textos)) {
        expect(pt, `chave a mais em ${id}: ${chave}`).toHaveProperty(chave);
      }
    }
  });

  it('traduz com plurais e nomes', () => {
    const en = criarT('en');
    expect(en('pecas', 1)).toBe('1 tile');
    expect(en('pecas', 3)).toBe('3 tiles');
    expect(en.nome('Computador')).toBe('Computer');
  });

  it('número com vírgula em português e ponto em inglês', () => {
    expect(criarT('pt').numero(0.9)).toBe('0,9');
    expect(criarT('en').numero(0.9)).toBe('0.9');
  });

  it('idioma desconhecido cai no português', () => {
    expect(criarT('xx')('jogar')).toBe('Jogar');
  });
});
