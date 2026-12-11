import { useState } from 'react';
import { ARMADURAS } from '../game/notes.js';
import { useT } from '../i18n/index.jsx';
import { getVisual, setVisual } from '../ui/visual.js';

const MODOS = [
  { id: 'pequenos', label: 'modoPequenos' },
  { id: 'grandes', label: 'modoGrandes' },
  { id: 'misto', label: 'modoMisto' },
];

const ARTICULACOES = [
  { id: 'staccato', label: 'staccato' },
  { id: 'desligado', label: 'desligado' },
  { id: 'legato', label: 'legato' },
];

const TIMBRES = [
  { id: 'madeiras', label: 'timbreClarinete' },
  { id: 'violoncelo', label: 'timbreVioloncelo' },
  { id: 'harpa', label: 'timbreHarpa' },
  { id: 'orgao', label: 'timbreOrgao' },
  { id: 'pianoDigital', label: 'timbrePiano' },
  { id: 'voz', label: 'timbreVoz' },
  { id: 'multi', label: 'timbreMulti' },
];

// Botões de ação: comprar (só sem jogada e com monte), passar (só sem jogada
// e monte vazio), ajustes de som, volume e sair. Os ajustes abrem num painel
// por cima, a pedido: ficam fora do fluxo para não tirar altura da mesa, que
// é o que decide onde as peças ficam.
export default function Controls({
  canDraw,
  canPass,
  onDraw,
  onPass,
  onUndo,
  canUndo,
  onSave,
  onExit,
  soundOn,
  onToggleSound,
  volume,
  onVolume,
  intervalMode,
  onIntervalMode,
  articulation,
  onArticulation,
  timbre,
  onTimbre,
  armadura,
  onArmadura,
  chainGap,
  onChainGap,
  ligarRepetidas,
  onLigarRepetidas,
  gapMin,
  gapMax,
}) {
  const t = useT();
  const [somAberto, setSomAberto] = useState(false);
  const [visual, setVisualState] = useState(getVisual);
  return (
    <div className="controls">
      <button type="button" className="btn primary" onClick={onDraw} disabled={!canDraw}>
        {t('comprar')}
      </button>
      <button type="button" className="btn warning" onClick={onPass} disabled={!canPass}>
        {t('passar')}
      </button>
      {onUndo && (
        <button
          type="button"
          className="btn warning voltar-jogada"
          onClick={onUndo}
          disabled={!canUndo}
          title={t('voltarJogadaTitle')}
        >
          {t('voltarJogada')}
        </button>
      )}
      <button
        type="button"
        className={`sound-toggle ${somAberto ? 'selected' : ''}`}
        aria-expanded={somAberto}
        onClick={() => setSomAberto(!somAberto)}
        title={t('somTitle')}
      >
        {t('som')}
      </button>
      {somAberto && (
        <div className="sound-panel" role="group" aria-label={t('ajustesSom')}>
          <div className="interval-modes" role="radiogroup" aria-label={t('intervalosAria')}>
            <span className="interval-label">{t('intervalos')}</span>
            {MODOS.map((m) => (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={intervalMode === m.id}
                className={intervalMode === m.id ? 'selected' : ''}
                onClick={() => onIntervalMode(m.id)}
                title={t(m.label + 'Hint')}
              >
                {t(m.label)}
              </button>
            ))}
          </div>
          <div className="interval-modes" role="radiogroup" aria-label={t('articulacaoAria')}>
            <span className="interval-label">{t('articulacao')}</span>
            {ARTICULACOES.map((a) => (
              <button
                key={a.id}
                type="button"
                role="radio"
                aria-checked={articulation === a.id}
                className={articulation === a.id ? 'selected' : ''}
                onClick={() => onArticulation(a.id)}
                title={t(a.label + 'Hint')}
              >
                {t(a.label)}
              </button>
            ))}
          </div>
          <div className="interval-modes" role="radiogroup" aria-label={t('repetidasAria')}>
            {[
              { id: false, label: 'notaRepetida' },
              { id: true, label: 'notaLigada' },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                role="radio"
                aria-checked={ligarRepetidas === o.id}
                className={ligarRepetidas === o.id ? 'selected' : ''}
                onClick={() => onLigarRepetidas(o.id)}
                title={t(o.label + 'Hint')}
              >
                {t(o.label)}
              </button>
            ))}
          </div>
          <label className="interval-modes" title={t('timbreTitle')}>
            <span className="interval-label">{t('timbre')}</span>
            <select
              className="timbre-select"
              value={timbre}
              onChange={(e) => {
                onTimbre(e.target.value);
                // Solta a lista: com ela selecionada, o Espaço e o R não chegariam ao jogo.
                e.target.blur();
              }}
            >
              {TIMBRES.map((tb) => (
                <option key={tb.id} value={tb.id}>
                  {t(tb.label)}
                </option>
              ))}
            </select>
          </label>
          <label className="interval-modes" title={t('escalaTitle')}>
            <span className="interval-label">{t('escala')}</span>
            <select
              className="timbre-select"
              value={armadura}
              onChange={(e) => {
                onArmadura(e.target.value);
                e.target.blur();
              }}
            >
              {ARMADURAS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.id === 'natural' ? t('natural') : a.label}
                </option>
              ))}
            </select>
          </label>
          {/* Visual da mesa: Colorido ou Escuro, também aqui além do 🎨 do menu
              (pedido do Pedro). */}
          <div className="interval-modes" role="radiogroup" aria-label={t('visual')} title={t('visualTitle')}>
            <span className="interval-label">{t('visual')}</span>
            {['colorido', 'escuro'].map((v) => (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={visual === v}
                className={visual === v ? 'selected' : ''}
                onClick={() => {
                  setVisual(v);
                  setVisualState(v);
                }}
              >
                {v === 'colorido' ? t('visualColorido') : t('visualEscuro')}
              </button>
            ))}
          </div>
          <label className="speed-control" title={t('velocidadeTitle')}>
            <span className="interval-label">{t('velocidade')}</span>
            <input
              type="range"
              min={gapMin}
              max={gapMax}
              step={0.05}
              value={chainGap}
              onChange={(e) => onChainGap(parseFloat(e.target.value))}
              aria-label={t('velocidadeAria')}
            />
            <span className="speed-value">{t.numero(chainGap)} s</span>
          </label>
        </div>
      )}
      <div className="speed-control volume-control">
        <button
          type="button"
          className="mute-toggle"
          onClick={onToggleSound}
          title={soundOn ? t('silenciar') : t('ativar')}
          aria-label={soundOn ? t('silenciar') : t('ativar')}
        >
          {soundOn ? '🔊' : '🔇'}
        </button>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(volume * 100)}
          onChange={(e) => onVolume(parseInt(e.target.value, 10) / 100)}
          aria-label={t('volume')}
          title={t('volume')}
        />
        <span className="speed-value">{Math.round(volume * 100)}%</span>
      </div>
      {onSave && (
        <button
          type="button"
          className="btn ghost salvar-jogo"
          onClick={onSave}
          title={t('salvarTitle')}
        >
          {t('salvar')}
        </button>
      )}
      <button type="button" className="btn ghost" onClick={onExit}>
        {t('sair')}
      </button>
    </div>
  );
}
