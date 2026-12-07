import { useState } from 'react';
import Historia from './Historia.jsx';
import Praticar from './Praticar.jsx';
import JogosSalvos from './JogosSalvos.jsx';

export default function Menu({ initialName, onStartSingle, onGoMultiplayer, onAbrirSalvo }) {
  const [name, setName] = useState(initialName || '');
  const [historia, setHistoria] = useState(false);
  const [praticar, setPraticar] = useState(false);
  const [salvos, setSalvos] = useState(false);

  const trimmed = name.trim();

  return (
    <div className="menu">
      <h1 className="logo">Dominó Musical</h1>
      <p className="subtitulo">Solfejo Dominó</p>
      <p className="menu-hint">
        As peças usam as 7 notas: Dó, Ré, Mi, Fá, Sol, Lá, Si.
      </p>

      <label className="field">
        Seu nome
        <input
          type="text"
          value={name}
          maxLength={16}
          placeholder="Como quer ser chamado?"
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <section className="menu-card">
        <h2>Contra o computador</h2>
        <button
          type="button"
          className="btn primary big"
          disabled={!trimmed}
          onClick={() => onStartSingle(trimmed)}
        >
          Jogar
        </button>
      </section>

      <section className="menu-card">
        <h2>Multiplayer online</h2>
        <p className="menu-hint">2 a 4 jogadores — crie uma sala e compartilhe o código.</p>
        <button
          type="button"
          className="btn secondary big"
          disabled={!trimmed}
          onClick={() => onGoMultiplayer(trimmed)}
        >
          Entrar no lobby
        </button>
      </section>

      {!trimmed && <p className="menu-hint">Digite seu nome para começar.</p>}

      <div className="menu-extras">
        <button type="button" className="btn ghost" onClick={() => setHistoria(true)}>
          📜 História do jogo
        </button>
        <button type="button" className="btn ghost" onClick={() => setPraticar(true)}>
          🎼 Como praticar
        </button>
        <button type="button" className="btn ghost" onClick={() => setSalvos(true)}>
          💾 Jogos salvos
        </button>
      </div>
      {praticar && <Praticar onClose={() => setPraticar(false)} />}
      {salvos && <JogosSalvos onAbrir={onAbrirSalvo} onClose={() => setSalvos(false)} />}
      {historia && <Historia onClose={() => setHistoria(false)} />}
    </div>
  );
}
