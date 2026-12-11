import { useState } from 'react';
import { isMultiplayerConfigured } from '../net/socket.js';
import { useT } from '../i18n/index.jsx';

// Lobby multiplayer: criar sala, entrar por código e sala de espera.
export default function Lobby({ connected, room, isHost, error, closedReason, actions, onBack }) {
  const t = useT();
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);
  const serverAvailable = isMultiplayerConfigured();

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(room.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard indisponível — o código continua visível na tela
    }
  }

  if (!room) {
    return (
      <div className="lobby">
        <h1>Multiplayer</h1>
        {!serverAvailable && (
          <p className="error">{t('servidorAusente')}</p>
        )}
        {serverAvailable && !connected && <p className="lobby-status">{t('conectando')}</p>}
        {closedReason && <p className="error">{closedReason}</p>}
        {error && <p className="error">{error}</p>}

        <section className="menu-card">
          <h2>{t('criarSala')}</h2>
          <p className="menu-hint">{t('criarSalaHint')}</p>
          <button type="button" className="btn primary big" disabled={!connected} onClick={actions.createRoom}>
            {t('criarSala')}
          </button>
        </section>

        <section className="menu-card">
          <h2>{t('entrarSala')}</h2>
          <div className="join-row">
            <input
              type="text"
              value={code}
              maxLength={6}
              placeholder={t('codigo')}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === 'Enter' && code.trim() && actions.joinRoom(code.trim())}
            />
            <button
              type="button"
              className="btn secondary"
              disabled={!connected || code.trim().length < 4}
              onClick={() => actions.joinRoom(code.trim())}
            >
              {t('entrar')}
            </button>
          </div>
        </section>

        <button type="button" className="btn ghost" onClick={onBack}>
          {t('voltarMenuSeta')}
        </button>
      </div>
    );
  }

  return (
    <div className="lobby">
      <h1>{t('salaEspera')}</h1>
      <div className="room-code" onClick={copyCode} role="button" tabIndex={0} title={t('cliqueCopiar')}>
        <span className="room-code-value">{room.code}</span>
        <span className="room-code-hint">{copied ? t('copiado') : t('cliqueCopiar')}</span>
      </div>

      {error && <p className="error">{error}</p>}

      <ul className="player-list">
        {room.players.map((p) => (
          <li key={p.id} className={p.connected ? '' : 'offline'}>
            {p.name}
            {p.id === room.hostId && ' 👑'}
            {!p.connected && t('desconectado')}
          </li>
        ))}
        {room.players.length < 4 && (
          <li className="player-slot">{t('aguardandoJogadores', room.players.length)}</li>
        )}
      </ul>

      {isHost ? (
        <button
          type="button"
          className="btn primary big"
          disabled={room.players.length < 2}
          onClick={actions.startGame}
        >
          {room.players.length < 2 ? t('aguardandoMais') : t('iniciarPartida')}
        </button>
      ) : (
        <p className="lobby-status">{t('aguardandoAnfitriao')}</p>
      )}

      <button
        type="button"
        className="btn ghost"
        onClick={() => {
          actions.leave();
          onBack();
        }}
      >
        {t('sairSala')}
      </button>
    </div>
  );
}
