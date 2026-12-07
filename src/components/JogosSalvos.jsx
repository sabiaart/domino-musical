import { useEffect, useRef, useState } from 'react';
import { listarSalvos, apagarSalvo } from '../game/salvos.js';

// Lista dos jogos salvos, aberta pelo menu. Abrir continua a partida (ou mostra
// a mesa terminada, para tocar e solfejar a cadeia).
export default function JogosSalvos({ onAbrir, onClose }) {
  const [lista, setLista] = useState(listarSalvos);
  const painel = useRef(null);
  useEffect(() => {
    painel.current?.focus({ preventScroll: true });
    const aoTeclar = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [onClose]);

  const apagar = (s) => {
    if (!window.confirm(`Apagar "${s.nome}"? Não dá para desfazer.`)) return;
    apagarSalvo(s.id);
    setLista(listarSalvos());
  };

  return (
    <div className="historia-fundo" onClick={onClose}>
      <article
        className="historia"
        role="dialog"
        aria-modal="true"
        aria-labelledby="salvos-titulo"
        ref={painel}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="salvos-titulo">Jogos salvos</h2>
        {lista.length === 0 ? (
          <p>
            Nenhum jogo salvo ainda. Durante uma partida contra o computador, toque em{' '}
            <strong>Salvar</strong> para guardar o jogo e continuar depois.
          </p>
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
                      {terminado ? 'Terminado' : 'Em andamento'} · {pecas}{' '}
                      {pecas === 1 ? 'peça' : 'peças'} na mesa ·{' '}
                      {new Date(s.salvoEm).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <div className="salvos-acoes">
                    <button type="button" className="btn primary" onClick={() => onAbrir(s)}>
                      {terminado ? 'Abrir' : 'Continuar'}
                    </button>
                    <button type="button" className="btn ghost" onClick={() => apagar(s)}>
                      Apagar
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <button type="button" className="btn primary" onClick={onClose}>
          Fechar
        </button>
      </article>
    </div>
  );
}
