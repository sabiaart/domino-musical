import { useState } from 'react';
import Painel from './Painel.jsx';
import { listarSalvos, apagarSalvo } from '../game/salvos.js';
import { useT } from '../i18n/index.jsx';

// Lista dos jogos salvos, aberta pelo menu. Abrir continua a partida (ou mostra
// a mesa terminada, para tocar e solfejar a cadeia).
export default function JogosSalvos({ onAbrir, onClose }) {
  const t = useT();
  const [lista, setLista] = useState(listarSalvos);

  const apagar = (s) => {
    if (!window.confirm(t('apagarConfirma', s.nome))) return;
    apagarSalvo(s.id);
    setLista(listarSalvos());
  };

  return (
    <Painel id="salvos-titulo" titulo={t('salvosTitulo')} onClose={onClose}>
      {lista.length === 0 ? (
        <p>{t('salvosVazio')}</p>
      ) : (
        <ul className="salvos-lista">
          {lista.map((s) => {
            const terminado = s.estado?.phase === 'gameEnd';
            const pecas = s.estado?.board?.length ?? 0;
            return (
              <li key={s.id}>
                <div className="salvos-info">
                  <strong>{s.nome}</strong>
                  <span>
                    {terminado ? t('terminado') : t('emAndamento')} · {t('pecasNaMesa', pecas)} ·{' '}
                    {new Date(s.salvoEm).toLocaleDateString(t.locale)}
                  </span>
                </div>
                <div className="salvos-acoes">
                  <button type="button" className="btn primary" onClick={() => onAbrir(s)}>
                    {terminado ? t('abrir') : t('continuarSalvo')}
                  </button>
                  <button type="button" className="btn ghost" onClick={() => apagar(s)}>
                    {t('apagar')}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Painel>
  );
}
