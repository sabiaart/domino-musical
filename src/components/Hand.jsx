import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Tile from './Tile.jsx';
import { useT } from '../i18n/index.jsx';

// Mão do jogador. Duas formas de jogar uma peça destacada:
// - duplo clique: joga sozinha (se encaixar nas duas pontas, sempre pergunta qual);
// - arrastar: leva a peça até a zona de encaixe na ponta da mesa.
// Peça de notas diferentes que cabe nas duas posições: um balão pergunta se
// ela entra deitada (horizontal) ou em pé (vertical).
export default function Hand({
  hand,
  playable,
  myTurn,
  ends,
  onPlay,
  onDragStart,
  draggingId,
  pendingOrient,
  onChooseOrient,
  onCancelOrient,
  giro = 0,
}) {
  const t = useT();
  const [choosing, setChoosing] = useState(null); // tileId aguardando escolha de ponta
  const [sentidoDe, setSentidoDe] = useState(null); // etapa "para que lado" aberta
  const pedidoRef = useRef({ pedido: null, n: 0 });
  if (pedidoRef.current.pedido !== pendingOrient) {
    pedidoRef.current = { pedido: pendingOrient, n: pedidoRef.current.n + 1 };
  }
  const chave = pedidoRef.current.n;

  function handleDoubleClick(tile) {
    const sides = playable[tile.id];
    if (!sides || sides.length === 0) return;
    if (pendingOrient?.tileId === tile.id) {
      onCancelOrient();
      return;
    }
    // Encaixa nas duas pontas: sempre pergunta qual, mesmo que as duas pontas
    // tenham a mesma nota (a peça vai para lugares diferentes da mesa).
    if (sides.length > 1) {
      setChoosing(choosing === tile.id ? null : tile.id);
      return;
    }
    setChoosing(null);
    onPlay(tile.id, sides[0]);
  }

  function chooseSide(tileId, side) {
    setChoosing(null);
    onPlay(tileId, side);
  }

  // Posição da peça: Horizontal ou Vertical e, se der para os dois lados, para
  // qual (com um sentido só, não pergunta). Com a mesa girada, os nomes seguem
  // o que se vê na tela. Ícones "<" e ">", virados para cima e para baixo em
  // Cima e Baixo (pedido do Pedro).
  function escolhaDePosicao() {
    const VOLTA = ['up', 'right', 'down', 'left'];
    const NOMES = { up: t('paraCima'), down: t('paraBaixo'), left: t('esquerda'), right: t('direita') };
    const SEGUNDO = { down: true, right: true };
    const ORDEM = ['left', 'right', 'down', 'up'];
    const itens = pendingOrient.options.map((o) => ({
      o,
      tela: VOLTA[(VOLTA.indexOf(o) + giro / 90) % 4],
    }));
    const grupos = [
      { nome: 'Horizontal', rotulo: t('horizontal'), itens: itens.filter((x) => x.tela === 'left' || x.tela === 'right') },
      { nome: 'Vertical', rotulo: t('vertical'), itens: itens.filter((x) => x.tela === 'up' || x.tela === 'down') },
    ].filter((g) => g.itens.length > 0);
    const aberto =
      grupos.length === 1 ? grupos[0] : grupos.find((g) => sentidoDe === `${chave}:${g.nome}`);
    const rotulo = (nome, segundo, virado = false) => {
      const sinal = (
        <span className={`sinal ${virado ? 'virado' : ''} ${virado && segundo ? 'baixo' : ''}`}>{segundo ? '>' : '<'}</span>
      );
      // Ícone sempre depois da palavra (pedido do Pedro).
      return <>{nome} {sinal}</>;
    };
    return (
      <div className="side-chooser" role="group" aria-label={t('escolhaPosicao')}>
        {aberto
          ? [...aberto.itens]
              // Esquerda antes de Direita; Para baixo antes de Para cima (pedido do Pedro).
              .sort((a, b) => ORDEM.indexOf(a.tela) - ORDEM.indexOf(b.tela))
              .map(({ o, tela }) => (
                <button key={o} type="button" onClick={() => onChooseOrient(o)}>
                  {rotulo(NOMES[tela], !!SEGUNDO[tela], tela === 'up' || tela === 'down')}
                </button>
              ))
          : grupos.map((g, k) => (
              <button
                key={g.nome}
                type="button"
                onClick={() =>
                  g.itens.length === 1
                    ? onChooseOrient(g.itens[0].o)
                    : setSentidoDe(`${chave}:${g.nome}`)
                }
              >
                {/* Ícone: um pequeno retângulo na própria posição (pedido do Pedro). */}
                {g.rotulo}{' '}
                <span
                  className={`retangulo ${g.nome === 'Horizontal' ? 'deitado' : 'em-pe'}`}
                  aria-hidden="true"
                />
              </button>
            ))}
      </div>
    );
  }

  const hasPlayable = myTurn && Object.keys(playable).length > 0;

  // As escolhas (ponta, posição) aparecem embaixo da mesa, no meio, numa faixa
  // onde as peças não entram: não tapam nada (pedido do Pedro).
  const noAviso = (conteudo) => {
    const alvo = document.getElementById('escolha-jogada');
    return alvo ? createPortal(conteudo, alvo) : conteudo;
  };

  return (
    <div className="hand-area">
      <div className="hand" data-my-turn={myTurn}>
        {hand.map((tile) => {
          const sides = playable[tile.id] ?? [];
          const isPlayable = myTurn && sides.length > 0;
          return (
            <div key={tile.id} className={`hand-slot ${draggingId === tile.id ? 'dragging' : ''}`}>
              {pendingOrient?.tileId === tile.id && noAviso(escolhaDePosicao())}
              {choosing === tile.id && noAviso(
                <div className="side-chooser" role="group" aria-label={t('escolhaPonta')}>
                  <button type="button" onClick={() => chooseSide(tile.id, 'left')}>
                    {t('esquerda')} <span className="sinal">&lt;</span>
                  </button>
                  <button type="button" onClick={() => chooseSide(tile.id, 'right')}>
                    {t('direita')} <span className="sinal">&gt;</span>
                  </button>
                </div>
              )}
              <Tile
                a={tile.a}
                b={tile.b}
                highlight={isPlayable}
                dimmed={myTurn && !isPlayable}
                onDoubleClick={isPlayable ? () => handleDoubleClick(tile) : undefined}
                onPointerDown={
                  isPlayable && onDragStart
                    ? (e) => {
                        setChoosing(null);
                        onCancelOrient?.();
                        onDragStart(tile, sides, e);
                      }
                    : undefined
                }
                title={isPlayable ? t('arrasteTitle') : undefined}
              />
            </div>
          );
        })}
        {hand.length === 0 && <p className="hand-empty">{t('bati')}</p>}
      </div>
      <p className="hand-hint" style={{ visibility: hasPlayable ? 'visible' : 'hidden' }}>
        {t('arrasteHint')}
      </p>
    </div>
  );
}
