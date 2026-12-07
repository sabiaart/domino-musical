import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createMatch, reduce, PHASES } from '../game/engine.js';
import { getEnds } from '../game/board.js';
import { getPlayableTiles, mustDraw, mustPass } from '../game/rules.js';
import { chooseAiAction } from '../game/ai.js';
import { salvarJogo } from '../game/salvos.js';

const AI_INDEX = 1;
// Antes de jogar, o computador espera as notas da peça anterior terminarem,
// para elas não se atropelarem. Comprar e passar não soam nada — nesses casos
// a espera é só de ritmo, e uma sequência de compras não fica arrastada.
const AI_PLAY_DELAY_MS = 5000; // era 4000; o Pedro pediu um pouco mais de espera
const AI_QUIET_DELAY_MS = 900;

// `estadoSalvo`: partida aberta da lista de jogos salvos (continua dali).
export function useSinglePlayerGame(playerName, estadoSalvo = null) {
  const [state, setState] = useState(
    () => estadoSalvo ?? reduce(createMatch([playerName || 'Você', 'Computador']), { type: 'START_GAME' })
  );

  // Voltar a jogada: guarda a partida como estava antes de cada peça sua.
  const historico = useRef([]);
  const atual = useRef(state);
  atual.current = state;

  const dispatch = useCallback((action) => {
    if (action.type === 'PLAY_TILE') {
      const antes = atual.current;
      try {
        reduce(antes, action); // só guarda jogada válida
        historico.current.push(antes);
      } catch {
        return;
      }
    }
    setState((prev) => {
      try {
        return reduce(prev, action);
      } catch {
        return prev; // a UI já bloqueia ações inválidas; ignora por segurança
      }
    });
  }, []);

  // Vez do computador: uma ação por mudança de estado, com atraso natural.
  // Compras encadeiam sozinhas (a vez continua com ele após comprar).
  useEffect(() => {
    if (state.phase !== PHASES.PLAYING || state.currentPlayer !== AI_INDEX) return;
    let action;
    try {
      action = chooseAiAction(state, AI_INDEX);
    } catch {
      return;
    }
    const delay = action.type === 'PLAY_TILE' ? AI_PLAY_DELAY_MS : AI_QUIET_DELAY_MS;
    const timer = setTimeout(() => {
      setState((prev) => {
        if (prev !== state) return prev; // estado mudou: a ação escolhida não vale mais
        try {
          return reduce(prev, action);
        } catch {
          return prev;
        }
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [state]);

  const view = useMemo(() => {
    const ends = getEnds(state.board);
    const myHand = state.hands[0] ?? [];
    const playable = {};
    for (const { tile, sides } of getPlayableTiles(myHand, ends)) {
      playable[tile.id] = sides;
    }
    return {
      mode: 'single',
      myIndex: 0,
      players: state.playerNames.map((name, i) => ({
        name,
        tileCount: state.hands[i]?.length ?? 0,
      })),
      seed: state.seed,
      board: state.board,
      ends,
      myHand,
      playable,
      boneyardCount: state.boneyard.length,
      currentPlayer: state.currentPlayer,
      phase: state.phase,
      result: state.result,
      canDraw: mustDraw(myHand, ends, state.boneyard),
      canPass: mustPass(myHand, ends, state.boneyard),
      paused: null,
    };
  }, [state]);

  const actions = useMemo(
    () => ({
      play: (tileId, side, orient) =>
        dispatch({ type: 'PLAY_TILE', player: 0, tileId, side, orient }),
      draw: () => dispatch({ type: 'DRAW_TILE', player: 0 }),
      pass: () => dispatch({ type: 'PASS', player: 0 }),
      save: (nome) => salvarJogo(atual.current, nome),
      undo: () => {
        const antes = historico.current.pop();
        if (antes) setState(antes);
      },
      newMatch: () => {
        historico.current = [];
        setState(reduce(createMatch([playerName || 'Você', 'Computador']), { type: 'START_GAME' }));
      },
    }),
    [dispatch, playerName]
  );

  return { view, actions, canUndo: historico.current.length > 0 };
}
