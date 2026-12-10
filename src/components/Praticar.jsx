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
        <p className="historia-subtitulo">
          Um jogo e uma ferramenta para a prática do Solfejo
        </p>

        <ol>
          <li>
            <strong>Jogue com som ou sem som.</strong> Para treinar o ouvido, deixe o som
            ligado; para treinar a leitura e jogar o Dominó, toque no 🔊 para silenciar as notas.
          </li>
          <li>
            <strong>Solfeje.</strong> Com o jogo jogado, solfeje as notas da mesa.
          </li>
          <li>
            <strong>Confira.</strong> Com o som ligado, toque a mesa com o <strong>▶</strong>. Compare o seu
            solfejo com o que o jogo toca.
          </li>
          <li>
            <strong>Repita os trechos difíceis.</strong> Use o <strong>◀◀</strong> para ouvir de
            novo o último trecho selecionado. Use as setas sobre as peças para tocar a partir de qualquer
            ponto.
          </li>
          <li>
            <strong>Ajuste o som.</strong> No botão <strong>Som</strong>, escolha os{' '}
            <strong>Intervalos</strong>, a <strong>Articulação</strong>,{' '}
            <strong>Nota repetida</strong> ou <strong>Nota ligada</strong>, o <strong>Timbre</strong>, a <strong>Escala</strong> e
            a <strong>Velocidade</strong>.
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

        <p>
          Com a opção <strong>Nota ligada</strong>, as notas repetidas soam como uma só, e fica
          mais fácil perceber as unidades do discurso melódico, as frases.
        </p>

        <h3>Teclas no computador</h3>
        <ul>
          <li>
            <strong>Espaço:</strong> com nada tocando, toca a mesa inteira, de uma ponta à outra;
            tocando, pausa; pausado, continua de onde parou.
          </li>
          <li>
            <strong>R:</strong> repete do começo o último trecho tocado, depois de 1 segundo de
            silêncio (o mesmo que o botão <strong>◀◀</strong>).
          </li>
        </ul>

        <button type="button" className="btn primary" onClick={onClose}>
          Fechar
        </button>
      </article>
    </div>
  );
}
