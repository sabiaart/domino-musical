import { describe, it, expect } from 'vitest';
import { IDIOMAS, criarT } from '../index.jsx';
import pt from '../pt.jsx';

describe('idiomas', () => {
  it('tem os dez idiomas pedidos', () => {
    expect(IDIOMAS.map((i) => i.id)).toEqual(['pt', 'en', 'es', 'fr', 'de', 'it', 'zh', 'ja', 'ru', 'ar']);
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
    const ar = criarT('ar');
    expect(ar('pecas', 1)).toBe('قطعة واحدة');
    expect(ar('pecas', 2)).toBe('قطعتان');
    expect(ar('pecas', 5)).toBe('5 قطع');
    expect(ar('pecas', 11)).toBe('11 قطعة');
    expect(criarT('it')('pecas', 2)).toBe('2 tessere');
    const ru = criarT('ru');
    expect(ru('pecas', 1)).toBe('1 кость');
    expect(ru('pecas', 3)).toBe('3 кости');
    expect(ru('pecas', 5)).toBe('5 костей');
    expect(ru('pecas', 11)).toBe('11 костей');
    expect(ru('pecas', 22)).toBe('22 кости');
  });

  it('número com vírgula em português e ponto em inglês', () => {
    expect(criarT('pt').numero(0.9)).toBe('0,9');
    expect(criarT('en').numero(0.9)).toBe('0.9');
  });

  it('idioma desconhecido cai no português', () => {
    expect(criarT('xx')('jogar')).toBe('Jogar');
  });
});
