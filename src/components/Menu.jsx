import { useState } from 'react';
import Historia from './Historia.jsx';
import Praticar from './Praticar.jsx';
import JogosSalvos from './JogosSalvos.jsx';
import { IDIOMAS, useIdioma } from '../i18n/index.jsx';
import { getVisual, setVisual, VISUAIS } from '../ui/visual.js';

export default function Menu({ initialName, onStartSingle, onGoMultiplayer, onAbrirSalvo }) {
  const { t, idioma, setIdioma } = useIdioma();
  const [name, setName] = useState(initialName || '');
  const [historia, setHistoria] = useState(false);
  const [praticar, setPraticar] = useState(false);
  const [salvos, setSalvos] = useState(false);
  const [visual, setVisualState] = useState(getVisual);

  const trimmed = name.trim();

  return (
    <div className="menu">
      <h1 className="logo">{t('titulo')}</h1>
      <p className="subtitulo">{t('subtitulo')}</p>
      <p className="menu-hint">{t('notasHint')}</p>

      <label className="field">
        {t('seuNome')}
        <input
          type="text"
          value={name}
          maxLength={16}
          placeholder={t('nomePlaceholder')}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <section className="menu-card">
        <h2>{t('contraComputador')}</h2>
        <button
          type="button"
          className="btn primary big"
          disabled={!trimmed}
          onClick={() => onStartSingle(trimmed)}
        >
          {t('jogar')}
        </button>
      </section>

      <section className="menu-card">
        <h2>{t('multiplayer')}</h2>
        <p className="menu-hint">{t('multiHint')}</p>
        <button
          type="button"
          className="btn secondary big"
          disabled={!trimmed}
          onClick={() => onGoMultiplayer(trimmed)}
        >
          {t('entrarLobby')}
        </button>
      </section>

      {!trimmed && <p className="menu-hint">{t('digiteNome')}</p>}

      <div className="menu-extras">
        {/* Ordem da fila (pedido do Pedro): Idioma, História, Como praticar,
            Visual, Jogos salvos. Idioma e visual ficam guardados no navegador. */}
        <label className="idioma-escolha" title={t('idioma')}>
          <span aria-hidden="true">🌐</span>
          <select
            value={idioma}
            onChange={(e) => {
              setIdioma(e.target.value);
              e.target.blur();
            }}
            aria-label={t('idioma')}
          >
            {IDIOMAS.map((i) => (
              <option key={i.id} value={i.id}>
                {i.nome}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="btn ghost" onClick={() => setHistoria(true)}>
          {t('historiaBtn')}
        </button>
        <button type="button" className="btn ghost" onClick={() => setPraticar(true)}>
          {t('praticarBtn')}
        </button>
        <label className="idioma-escolha" title={t('visualTitle')}>
          <span aria-hidden="true">🎨</span>
          <select
            value={visual}
            onChange={(e) => {
              setVisual(e.target.value);
              setVisualState(e.target.value);
              e.target.blur();
            }}
            aria-label={t('visual')}
          >
            {VISUAIS.map((v) => (
              <option key={v} value={v}>
                {v === 'colorido' ? t('visualColorido') : t('visualEscuro')}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className="btn ghost" onClick={() => setSalvos(true)}>
          {t('salvosBtn')}
        </button>
      </div>
      {praticar && <Praticar onClose={() => setPraticar(false)} />}
      {salvos && <JogosSalvos onAbrir={onAbrirSalvo} onClose={() => setSalvos(false)} />}
      {historia && <Historia onClose={() => setHistoria(false)} />}
    </div>
  );
}
