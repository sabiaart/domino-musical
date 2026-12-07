import { describe, it, expect, beforeEach } from 'vitest';
import { salvarJogo, listarSalvos, abrirSalvo, apagarSalvo, nomePadrao } from '../salvos.js';
import { createMatch, reduce } from '../engine.js';

// Armazenamento falso do navegador, só para os testes.
beforeEach(() => {
  const dados = {};
  globalThis.localStorage = {
    getItem: (k) => (k in dados ? dados[k] : null),
    setItem: (k, v) => {
      dados[k] = String(v);
    },
    removeItem: (k) => delete dados[k],
  };
});

describe('jogos salvos', () => {
  it('salva, lista, abre e apaga uma partida', () => {
    const estado = reduce(createMatch(['Ana', 'Computador']), { type: 'START_GAME' });
    const item = salvarJogo(estado, 'Treino de terças');
    expect(listarSalvos()).toHaveLength(1);
    const aberto = abrirSalvo(item.id);
    expect(aberto.nome).toBe('Treino de terças');
    expect(aberto.estado).toEqual(estado);
    apagarSalvo(item.id);
    expect(listarSalvos()).toHaveLength(0);
  });

  it('sem nome, usa data e hora', () => {
    const estado = reduce(createMatch(['Ana', 'Computador']), { type: 'START_GAME' });
    expect(salvarJogo(estado, '  ').nome).toMatch(/^Jogo de \d\d\/\d\d às \d\dh\d\d$/);
    expect(nomePadrao(new Date(2026, 11, 7, 9, 5))).toBe('Jogo de 07/12 às 09h05');
  });

  it('a partida salva continua do mesmo ponto', () => {
    const estado = reduce(createMatch(['Ana', 'Computador']), { type: 'START_GAME' });
    const item = salvarJogo(estado, 'x');
    const retomado = abrirSalvo(item.id).estado;
    expect(retomado.board).toEqual(estado.board);
    expect(retomado.hands).toEqual(estado.hands);
    expect(retomado.currentPlayer).toBe(estado.currentPlayer);
  });
});
