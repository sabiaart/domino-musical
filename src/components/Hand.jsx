import { useState } from 'react';
import { createPortal } from 'react-dom';
import Tile from './Tile.jsx';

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
  const [choosing, setChoosing] = useState(null); // tileId aguardando escolha de ponta
  const [sentidoDe, setSentidoDe] = useState(null); // pedido que já escolheu "vertical"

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

  // Posição da peça: Horizontal ou Vertical e, no vertical, para que lado.
  // Com a mesa girada, os nomes seguem o que se vê na tela.
  function escolhaDePosicao() {
    const { options } = pendingOrient;
    const deLado = giro === 90 || giro === 270;
    const verticais = options.filter((o) => o !== 'horizontal');
    const temHorizontal = options.includes('horizontal');
    const abrirSentido =
      verticais.length > 1 && (!temHorizontal || sentidoDe === pendingOrient);
    const nomeEixo = (emPeNaCadeia) =>
      emPeNaCadeia !== deLado ? (
        <><span className="sinal">▮</span> Vertical</>
      ) : (
        <><span className="sinal">▬</span> Horizontal</>
      );
    const VOLTA = ['up', 'right', 'down', 'left'];
    const NOMES = {
      up: ['▲', 'Para cima'],
      down: ['▼', 'Para baixo'],
      left: ['◀', 'Para a esquerda'],
      right: ['▶', 'Para a direita'],
    };
    return (
      <div className="side-chooser" role="group" aria-label="Escolha a posição">
        {abrirSentido ? (
          verticais.map((o) => {
            const [sinal, nome] = NOMES[VOLTA[(VOLTA.indexOf(o) + giro / 90) % 4]];
            return (
              <button key={o} type="button" onClick={() => onChooseOrient(o)}>
                <span className="sinal">{sinal}</span> {nome}
              </button>
            );
          })
        ) : (
          <>
            {temHorizontal && (
              <button type="button" onClick={() => onChooseOrient('horizontal')}>
                {nomeEixo(false)}
              </button>
            )}
            {verticais.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  verticais.length > 1 ? setSentidoDe(pendingOrient) : onChooseOrient(verticais[0])
                }
              >
                {nomeEixo(true)}
              </button>
            )}
          </>
        )}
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
                <div className="side-chooser" role="group" aria-label="Escolha a ponta">
                  <button type="button" onClick={() => chooseSide(tile.id, 'left')}>
                    <span className="sinal">◀</span> Esquerda
                  </button>
                  <button type="button" onClick={() => chooseSide(tile.id, 'right')}>
                    Direita <span className="sinal">▶</span>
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
                title={isPlayable ? 'Arraste até a mesa ou dê dois cliques' : undefined}
              />
            </div>
          );
        })}
        {hand.length === 0 && <p className="hand-empty">Bati! 🎉</p>}
      </div>
      <p className="hand-hint" style={{ visibility: hasPlayable ? 'visible' : 'hidden' }}>
        Arraste a peça até a ponta da mesa ou dê dois cliques para jogar.
      </p>
    </div>
  );
}
