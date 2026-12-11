// Português (Brasil): o idioma de origem. Os outros arquivos têm as mesmas chaves.
// Os textos de "Como praticar" e "História do jogo" foram combinados com o Pedro.

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

export default {
  // Menu
  titulo: 'Dominó Musical',
  subtitulo: 'Solfejo Dominó',
  notasHint: 'As peças usam as 7 notas: Dó, Ré, Mi, Fá, Sol, Lá, Si.',
  idioma: 'Idioma',
  seuNome: 'Seu nome',
  nomePlaceholder: 'Como quer ser chamado?',
  contraComputador: 'Contra o computador',
  jogar: 'Jogar',
  multiplayer: 'Multiplayer online',
  multiHint: '2 a 4 jogadores — crie uma sala e compartilhe o código.',
  entrarLobby: 'Entrar no lobby',
  digiteNome: 'Digite seu nome para começar.',
  historiaBtn: '📜 História do jogo',
  praticarBtn: '🎼 Como praticar',
  salvosBtn: '💾 Jogos salvos',
  visual: 'Visual',
  visualColorido: 'Colorido',
  visualEscuro: 'Escuro',
  visualTitle: 'Cores da mesa e das peças',
  fechar: 'Fechar',

  // Jogo
  computador: 'Computador',
  voce: ' (você)',
  empate: 'Jogo fechado — empate!',
  voceBateu: 'Você bateu! 🎉',
  voceVenceuMenos: 'Jogo fechado — você venceu com menos peças! 🎉',
  bateu: (nome) => `${nome} bateu.`,
  venceuMenos: (nome) => `Jogo fechado — ${nome} venceu com menos peças.`,
  semPecas: 'sem peças',
  pecasNaMao: (n) => `${plural(n, 'peça', 'peças')} na mão`,
  novoJogo: 'Novo jogo',
  aguardandoNovoJogo: 'Aguardando o anfitrião iniciar um novo jogo…',
  voltarMenu: 'Voltar ao menu',
  pausado: (nome, s) => `⏸ Jogo pausado — aguardando ${nome} reconectar (${s}s)`,
  vezDe: (nome) => `Vez de ${nome}…`,
  fimDeJogo: 'Fim de jogo',
  suaVez: 'Sua vez!',
  pecas: (n) => plural(n, 'peça', 'peças'),
  monte: (n) => `Monte: ${n}`,
  desconectado: ' (desconectado)',

  // Mão e escolhas
  esquerda: 'Esquerda',
  direita: 'Direita',
  paraCima: 'Para cima',
  paraBaixo: 'Para baixo',
  horizontal: 'Horizontal',
  vertical: 'Vertical',
  escolhaPosicao: 'Escolha a posição',
  escolhaPonta: 'Escolha a ponta',
  arrasteTitle: 'Arraste até a mesa ou dê dois cliques',
  bati: 'Bati! 🎉',
  arrasteHint: 'Arraste a peça até a ponta da mesa ou dê dois cliques para jogar.',

  // Botões
  comprar: 'Comprar',
  passar: 'Passar',
  voltarJogada: '↶ Voltar',
  voltarJogadaTitle: 'Desfaz a sua última jogada (e a resposta do computador)',
  som: '🎚 Som',
  somTitle: 'Intervalos, articulação, timbre e velocidade',
  ajustesSom: 'Ajustes de som',
  silenciar: 'Silenciar notas',
  ativar: 'Ativar notas',
  volume: 'Volume',
  salvar: '💾 Salvar',
  salvarTitle: 'Guarda o jogo para continuar depois (lista em Jogos salvos, no menu)',
  sair: 'Sair',

  // Painel de Som
  intervalos: 'Intervalos',
  intervalosAria: 'Intervalos entre as notas',
  modoPequenos: '1ª–4ª',
  modoPequenosHint: 'Intervalos de 1ª, 2ª, 3ª e 4ª, subindo ou descendo',
  modoGrandes: '5ª–8ª',
  modoGrandesHint: 'Intervalos de 5ª, 6ª, 7ª e 8ª, subindo ou descendo',
  modoMisto: 'Misto',
  modoMistoHint: 'Mistura os dois grupos de intervalos',
  articulacao: 'Articulação',
  articulacaoAria: 'Articulação das notas',
  staccato: 'Staccato',
  staccatoHint: 'Notas curtas e destacadas',
  desligado: 'Desligado',
  desligadoHint: 'Notas pouco ligadas, com uma pequena separação',
  legato: 'Legato',
  legatoHint: 'Notas totalmente ligadas, emendando na seguinte',
  repetidasAria: 'Notas repetidas',
  notaRepetida: 'Nota repetida',
  notaRepetidaHint: 'A nota repetida soa de novo a cada vez',
  notaLigada: 'Nota ligada',
  notaLigadaHint: 'A nota repetida fica soando, ligada, por todos os tempos',
  timbre: 'Timbre',
  timbreTitle: 'Família de instrumentos das notas',
  timbreClarinete: 'Clarinete',
  timbreVioloncelo: 'Violoncelo',
  timbreHarpa: 'Harpa celta',
  timbreOrgao: 'Órgão de tubos',
  timbrePiano: 'Piano digital',
  timbreVoz: 'Voz (solfejo)',
  timbreMulti: 'Multitimbre',
  escala: 'Escala',
  escalaTitle: 'Escala natural ou com sustenidos ou bemóis',
  natural: 'Natural',
  velocidade: 'Velocidade',
  velocidadeTitle: 'Tempo entre as notas ao tocar a cadeia',
  velocidadeAria: 'Tempo entre as notas, em segundos',

  // Botões da mesa
  pausar: 'Pausar',
  pausarTitle: 'Pausar (Espaço)',
  continuar: 'Continuar',
  continuarTitle: 'Continuar (Espaço)',
  tocarMesa: 'Tocar a mesa',
  tocarMesaTitle: 'Tocar a mesa inteira (Espaço)',
  parar: 'Parar',
  repetir: 'Repetir o último trecho',
  repetirTitle: 'Repetir o último trecho (tecla R)',
  loopLigar: 'Ligar o loop',
  loopDesligar: 'Desligar o loop',
  loopTitle: 'Loop: repetir sem parar a mesa inteira ou o trecho tocado',
  loopLigadoTitle: 'Loop ligado: o trecho recomeça sozinho (clique para desligar)',
  girarEsq: 'Girar a mesa para a esquerda',
  girarEsqTitle: 'Girar a mesa 90° para a esquerda',
  girarDir: 'Girar a mesa para a direita',
  girarDirTitle: 'Girar a mesa 90° para a direita',
  zoomMenos: 'Diminuir o zoom',
  zoomMais: 'Aumentar o zoom',
  tocarAteFinal: 'Tocar daqui até a ponta final',
  tocarAteInicial: 'Tocar daqui até a ponta inicial',
  mesaVazia: 'A mesa está vazia',
  pecaVirada: 'Peça virada',
  peca: (a, b) => `Peça ${a}-${b}`,

  // Salvar
  salvarPrompt: 'Nome do jogo salvo:',
  salvoOk: 'Jogo salvo. Para abrir de novo, use "Jogos salvos" no menu.',
  salvarErro: 'Não foi possível salvar: o navegador está sem espaço.',
  nomeSalvo: (data, hora) => `Jogo de ${data} às ${hora}`,
  salvosTitulo: 'Jogos salvos',
  salvosVazio: (
    <>
      Nenhum jogo salvo ainda. Durante uma partida contra o computador, toque em{' '}
      <strong>Salvar</strong> para guardar o jogo e continuar depois.
    </>
  ),
  terminado: 'Terminado',
  emAndamento: 'Em andamento',
  pecasNaMesa: (n) => `${plural(n, 'peça', 'peças')} na mesa`,
  abrir: 'Abrir',
  continuarSalvo: 'Continuar',
  apagar: 'Apagar',
  apagarConfirma: (nome) => `Apagar "${nome}"? Não dá para desfazer.`,

  // Lobby
  servidorAusente: (
    <>
      O servidor multiplayer ainda não está publicado neste site. Jogue contra o computador,
      ou rode o jogo localmente com <code>npm run server</code>.
    </>
  ),
  conectando: 'Conectando ao servidor…',
  criarSala: 'Criar sala',
  criarSalaHint: 'Você recebe um código para compartilhar com os amigos.',
  entrarSala: 'Entrar em uma sala',
  codigo: 'CÓDIGO',
  entrar: 'Entrar',
  voltarMenuSeta: '← Voltar ao menu',
  salaEspera: 'Sala de espera',
  cliqueCopiar: 'Clique para copiar',
  copiado: 'Copiado! ✓',
  aguardandoJogadores: (n) => `aguardando jogadores… (${n}/4)`,
  aguardandoMais: 'Aguardando mais jogadores…',
  iniciarPartida: 'Iniciar partida',
  aguardandoAnfitriao: 'Aguardando o anfitrião iniciar a partida…',
  sairSala: 'Sair da sala',

  // Como praticar
  praticarTitulo: 'Como praticar o Solfejo Dominó',
  praticarSubtitulo: 'Um jogo e uma ferramenta para a prática do Solfejo',
  praticarCorpo: (
    <>
      <ol>
        <li>
          <strong>Jogue com som ou sem som.</strong> Para treinar o ouvido, deixe o som ligado;
          para treinar a leitura e jogar o Dominó, toque no 🔊 para silenciar as notas.
        </li>
        <li>
          <strong>Solfeje.</strong> Com o jogo jogado, solfeje as notas da mesa.
        </li>
        <li>
          <strong>Confira.</strong> Com o som ligado, toque a mesa com o <strong>▶</strong>.
          Compare o seu solfejo com o que o jogo toca.
        </li>
        <li>
          <strong>Repita os trechos difíceis.</strong> Use o <strong>◀◀</strong> para ouvir de
          novo o último trecho selecionado. Use as setas sobre as peças para tocar a partir de
          qualquer ponto.
        </li>
        <li>
          <strong>Repita sem parar com o loop.</strong>
          <ul>
            <li>Toque no <strong>∞</strong> para ligar o loop (ele fica dourado).</li>
            <li>Para a mesa inteira, toque no <strong>▶</strong>.</li>
            <li>Para tocar de uma peça até a ponta, toque na seta dessa peça.</li>
            <li>Para tocar só entre duas peças, toque na seta da peça onde o trecho começa e, enquanto ele toca, na seta da peça onde ele termina. As duas ficam com um contorno dourado.</li>
            <li>O trecho recomeça sozinho depois de 1 segundo de silêncio. Para parar, toque no <strong>⏹</strong> ou desligue o <strong>∞</strong>.</li>
          </ul>
        </li>
        <li>
          <strong>Ajuste o som.</strong> No botão <strong>Som</strong>, escolha os{' '}
          <strong>Intervalos</strong>, a <strong>Articulação</strong>,{' '}
          <strong>Nota repetida</strong> ou <strong>Nota ligada</strong>, o{' '}
          <strong>Timbre</strong>, a <strong>Escala</strong> e a <strong>Velocidade</strong>.
        </li>
      </ol>

      <h3>Dicas</h3>
      <p>
        Comece com a escala <strong>Natural</strong>, no modo <strong>1ª–4ª</strong> e numa
        velocidade mais lenta; depois passe para <strong>5ª–8ª</strong> ou{' '}
        <strong>Misto</strong> e diminua o tempo entre as notas. O timbre <strong>Voz</strong>{' '}
        canta o nome das notas, o que ajuda a conferir a pronúncia.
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
    </>
  ),

  // História do jogo
  historiaTitulo: 'Uma breve história',
  historiaCorpo: (
    <>
      <h3>O dominó</h3>
      <p>
        As peças mais antigas parecidas com o dominó vêm da <strong>China</strong>, onde há
        registros delas por volta do século XII, na época da dinastia Song. Eram parentes dos
        dados: cada peça mostrava o resultado de dois dados lançados juntos.
      </p>
      <p>
        O dominó como conhecemos hoje, com a peça em branco e as 28 combinações de 0 a 6,
        aparece na <strong>Itália</strong> do século XVIII, em cidades como Veneza e Nápoles.
        De lá se espalhou pela França e pelo resto da Europa e, ao que tudo indica, chegou ao
        Brasil com os portugueses. Hoje é jogado nas praças, nos bares e nas mesas de família
        de norte a sul do país.
      </p>

      <h3>As notas musicais</h3>
      <p>
        Os nomes das notas nasceram perto do ano <strong>1025</strong>, com o monge italiano{' '}
        <strong>Guido d'Arezzo</strong>. Para ensinar os cantores a afinar, ele usou um hino a
        São João Batista em que cada verso começava uma nota acima do anterior. A primeira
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
          O dominó tradicional tem 7 valores (de 0 a 6), e a escala tem 7 notas (de Dó a Si).
          Por isso as 28 peças do jogo cabem certinho nas notas: cada número virou uma nota.
        </li>
        <li>
          Uma das explicações para o nome "dominó" é uma capa com capuz preto usada no carnaval
          de Veneza, que lembrava as peças pretas com pontos brancos.
        </li>
        <li>
          No Brasil, a peça com os dois lados iguais é chamada de carroça. Em inglês ela é a{' '}
          <em>double</em>, a "dupla".
        </li>
      </ul>
    </>
  ),
};
