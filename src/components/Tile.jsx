// Peça do dominó musical: cada metade mostra o nome da nota
// sobre a cor correspondente (Dó=vermelho … Si=roxo) e toca essa nota
// quando o mouse passa por cima dela.

import { useContext } from 'react';
import { NOTES, NOTE_COLORS, alteracao } from '../game/notes.js';
import { ArmaduraContext } from './armaduraContext.js';
import { playHoverNote } from '../ui/sound.js';
import { useT } from '../i18n/index.jsx';

const SINAIS = { 1: '♯', [-1]: '♭' };

// Nome da nota com o sinal da armadura (Fá♯, Si♭…).
function nomeNaArmadura(value, armadura) {
  return NOTES[value] + (SINAIS[alteracao(value, armadura)] ?? '');
}

function Half({ value, audible }) {
  const armadura = useContext(ArmaduraContext);
  const sinal = SINAIS[alteracao(value, armadura)];
  return (
    <div
      className="tile-half"
      style={{ '--note-color': NOTE_COLORS[value] }}
      onPointerEnter={
        audible
          ? (e) => {
              // Só no mouse: no toque, o "enter" viria junto com o arrasto.
              if (e.pointerType === 'mouse') playHoverNote(value);
            }
          : undefined
      }
    >
      <span className={`note-name ${sinal ? 'com-sinal' : ''}`}>
        {NOTES[value]}
        {sinal && <span className="acidente">{sinal}</span>}
      </span>
    </div>
  );
}

export default function Tile({
  a,
  b,
  vertical = false,
  back = false,
  unit = null, // px; quando ausente, o CSS define via clamp()
  highlight = false,
  dimmed = false,
  hoverSound = true,
  onClick,
  onDoubleClick,
  onPointerDown,
  title,
  style,
}) {
  const interactive = Boolean(onClick || onDoubleClick || onPointerDown);
  const audible = hoverSound && !back;
  const classes = [
    'tile',
    vertical ? 'vertical' : 'horizontal',
    back ? 'back' : '',
    highlight ? 'playable' : '',
    dimmed ? 'dimmed' : '',
    interactive ? 'clickable' : '',
    audible ? 'audible' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const armadura = useContext(ArmaduraContext);
  const t = useT();
  const label = back
    ? t('pecaVirada')
    : t('peca', nomeNaArmadura(a, armadura), nomeNaArmadura(b, armadura));
  const commonProps = {
    className: classes,
    style: { ...(unit ? { '--unit': `${unit}px` } : {}), ...style },
    title,
  };

  const content = !back && (
    <>
      <Half value={a} audible={audible} />
      <span className="tile-divider" />
      <Half value={b} audible={audible} />
    </>
  );

  // Peça sem ação (mesa, mão do oponente) é conteúdo visual, não um controle:
  // como <div> ela continua recebendo o hover — um <button disabled> não
  // dispara eventos de ponteiro — e fica fora da navegação por teclado.
  if (!interactive) {
    return (
      <div {...commonProps} role="img" aria-label={label}>
        {content}
      </div>
    );
  }

  return (
    <button
      type="button"
      {...commonProps}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      onPointerDown={onPointerDown}
      aria-label={label}
    >
      {content}
    </button>
  );
}
