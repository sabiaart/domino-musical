import { useEffect, useRef } from 'react';

// "Como praticar": passos para treinar o solfejo com o jogo, aberto pelo
// botão do menu (texto combinado com o Pedro).
export default function Praticar({ onClose }) {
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
        aria-labelledby="praticar-titulo"
        ref={painel}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="praticar-titulo">Como praticar o Solfejo Dominó</h2>

        <ol>
          <li>
            <strong>Jogue sem som.</strong> Toque no 🔊 para silenciar as notas e faça a
            partida normalmente.
          </li>
          <li>
            <strong>Solfeje.</strong> Com o jogo jogado, solfeje as notas da mesa, de uma ponta
            à outra.
          </li>
          <li>
            <strong>Confira.</strong> Ligue o som de novo, escolha um timbre em{' '}
            <strong>Som → Timbre</strong> e toque a mesa com o <strong>▶</strong>. Compare o que
            você solfejou com o que o jogo toca.
          </li>
          <li>
            <strong>Repita os trechos difíceis.</strong> Use o <strong>◀◀</strong> para ouvir de
            novo o último trecho, ou as setas sobre as peças para tocar a partir de qualquer
            ponto.
          </li>
        </ol>

        <h3>Dicas</h3>
        <p>
          Comece com a escala <strong>Natural</strong>, no modo <strong>1ª–4ª</strong> e numa
          velocidade mais lenta; depois passe para{' '}
          <strong>5ª–8ª</strong> ou <strong>Misto</strong> e diminua o tempo entre as notas. O
          timbre <strong>Voz</strong> canta o nome das notas, o que ajuda a conferir a pronúncia.
        </p>
        <p>
          Quando a escala natural estiver segura, experimente as escalas com sustenidos e com
          bemóis em <strong>Som → Escala</strong>, aumentando aos poucos o número de sinais.
        </p>

        <button type="button" className="btn primary" onClick={onClose}>
          Fechar
        </button>
      </article>
    </div>
  );
}
