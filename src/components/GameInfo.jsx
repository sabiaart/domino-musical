// Jogadores com quantas peças cada um tem na mão, de quem é a vez e o monte.
import { useT } from '../i18n/index.jsx';

export default function GameInfo({ players, boneyardCount, currentPlayer, phase, myIndex }) {
  const t = useT();
  return (
    <aside className="scoreboard">
      <ul>
        {players.map((p, i) => (
          <li key={i} className={phase === 'playing' && currentPlayer === i ? 'turn' : ''}>
            <span className="score-name">
              {t.nome(p.name)}
              {i === myIndex ? t('voce') : ''}
            </span>
            <span className="score-value">
              {t('pecas', p.tileCount)}
            </span>
          </li>
        ))}
      </ul>
      <div className="scoreboard-meta">
        <span>{t('monte', boneyardCount)}</span>
      </div>
    </aside>
  );
}
