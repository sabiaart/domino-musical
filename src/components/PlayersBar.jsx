import Tile from './Tile.jsx';
import { useT } from '../i18n/index.jsx';

// Oponentes: nome, indicador de vez e peças viradas (apenas a quantidade).
export default function PlayersBar({ players, myIndex, currentPlayer, phase }) {
  const t = useT();
  return (
    <div className="players-bar">
      {players.map((p, i) => {
        if (i === myIndex) return null;
        const isTurn = phase === 'playing' && currentPlayer === i;
        return (
          <div key={i} className={`opponent ${isTurn ? 'turn' : ''} ${p.connected === false ? 'offline' : ''}`}>
            <div className="opponent-name">
              {isTurn && <span className="turn-dot" aria-hidden="true" />}
              {t.nome(p.name)}
              {p.connected === false && <span className="offline-tag">{t('desconectado')}</span>}
            </div>
            <div className="opponent-tiles" aria-label={t('pecas', p.tileCount)}>
              {Array.from({ length: Math.min(p.tileCount, 14) }, (_, k) => (
                <Tile key={k} back />
              ))}
              <span className="tile-count">{p.tileCount}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
