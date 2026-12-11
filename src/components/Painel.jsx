import { useEffect, useRef } from 'react';
import { useT } from '../i18n/index.jsx';

// Painel por cima do menu (História, Como praticar, Jogos salvos): abre no
// começo do texto com o foco nele (para o Esc e a leitura); Esc ou clique fora
// fecham.
export default function Painel({ id, titulo, subtitulo, onClose, children }) {
  const t = useT();
  const painel = useRef(null);
  useEffect(() => {
    painel.current?.focus({ preventScroll: true });
    const aoTeclar = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [onClose]);

  return (
    <div className="historia-fundo" onClick={onClose}>
      <article
        className="historia"
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        ref={painel}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id={id}>{titulo}</h2>
        {subtitulo && <p className="historia-subtitulo">{subtitulo}</p>}
        {children}
        <button type="button" className="btn primary" onClick={onClose}>
          {t('fechar')}
        </button>
      </article>
    </div>
  );
}
