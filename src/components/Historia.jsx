import { useEffect, useRef } from 'react';

// Breve história do dominó e das notas musicais, aberta pelo botão
// "História do jogo" no menu (pedido do Pedro).
export default function Historia({ onClose }) {
  // Abre no começo do texto, com o foco no painel (para o Esc e a leitura).
  const painel = useRef(null);
  useEffect(() => {
    painel.current?.focus({ preventScroll: true });
  }, []);
  // Esc fecha.
  useEffect(() => {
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
        aria-labelledby="historia-titulo"
        ref={painel}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="historia-titulo">Uma breve história</h2>

        <h3>O dominó</h3>
        <p>
          As peças mais antigas parecidas com o dominó vêm da <strong>China</strong>, onde há
          registros delas por volta do século XII, na época da dinastia Song. Eram parentes
          dos dados: cada peça mostrava o resultado de dois dados lançados juntos.
        </p>
        <p>
          O dominó como conhecemos hoje, com a peça em branco e as 28 combinações de 0 a 6,
          aparece na <strong>Itália</strong> do século XVIII, em cidades como Veneza e Nápoles.
          De lá se espalhou pela França e pelo resto da Europa e, ao que tudo indica,
          chegou ao Brasil com os portugueses. Hoje é jogado nas praças, nos bares e nas mesas de família de norte a
          sul do país.
        </p>

        <h3>As notas musicais</h3>
        <p>
          Os nomes das notas nasceram perto do ano <strong>1025</strong>, com o monge italiano{' '}
          <strong>Guido d'Arezzo</strong>. Para ensinar os cantores a afinar, ele usou um hino
          a São João Batista em que cada verso começava uma nota acima do anterior. A primeira
          sílaba de cada verso virou o nome da nota: <em>Ut, Re, Mi, Fa, Sol, La</em>.
        </p>
        <p>
          O <em>Si</em> veio depois, das iniciais de <em>Sancte Ioannes</em> (São João), as
          últimas palavras do hino. E o <em>Ut</em>, difícil de cantar, foi trocado por{' '}
          <em>Dó</em> no século XVII. Cantar as notas pelos nomes é o que chamamos de{' '}
          <strong>solfejo</strong>.
        </p>

        <h3>Curiosidades</h3>
        <ul>
          <li>
            O dominó tradicional tem 7 valores (de 0 a 6), e a escala tem 7 notas (de Dó a
            Si). Por isso as 28 peças do jogo cabem certinho nas notas: cada número virou uma
            nota.
          </li>
          <li>
            Uma das explicações para o nome "dominó" é uma capa com capuz preto usada no
            carnaval de Veneza, que lembrava as peças pretas com pontos brancos.
          </li>
          <li>
            No Brasil, a peça com os dois lados iguais é chamada de carroça. Em inglês ela é
            a <em>double</em>, a "dupla".
          </li>
        </ul>

        <button type="button" className="btn primary" onClick={onClose}>
          Fechar
        </button>
      </article>
    </div>
  );
}
