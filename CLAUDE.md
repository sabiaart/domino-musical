# Dominó Musical — contexto para o Claude

Regras do jogo, stack e comandos estão no `README.md`. Aqui ficam as combinações
de trabalho e as decisões que não dá para deduzir do código.

## Como trabalhar com o Pedro

- Responder em português do Brasil, em linguagem simples.
- **Não commitar nem publicar sem o Pedro pedir.** Ele costuma testar em
  localhost antes; push na `main` publica o site (GitHub Pages).
- Rodar `npm test` e `npm run build` antes de publicar.
- Conta do GitHub: **sabiaart** (repo `sabiaart/domino-musical`). Erro 403 citando
  `tieart` é credencial errada em cache: rodar `gh auth login` e `gh auth setup-git`.
- Site: https://sabiaart.github.io/domino-musical/
- Mudanças em `server/` ou no motor do jogo também afetam o servidor multiplayer
  no Render; confirmar se o deploy de lá rodou.

## Decisões do jogo

- Cada partida é um jogo isolado: sem pontos e sem rodadas. Quem bate vence; jogo
  fechado: vence quem tem menos peças; empate se igual.
- Começa a carroça mais grave (Dó-Dó, Ré-Ré…). Ninguém com carroça: compram do
  monte, um de cada vez, até aparecer uma.
- O computador joga uma peça válida por sorteio (sem níveis de dificuldade),
  esperando 5 s antes de jogar.
- Carroça liga sempre pelo meio e a cadeia nunca vira nela.
- Botões ⟲ ⟳ (na coluna de botões à direita da mesa, pedido do Pedro; já estiveram no canto superior direito e no inferior) giram o desenho da mesa 90°, só na tela: a
  cadeia é montada sempre na mesa sem giro e o desenho pronto é girado e
  centralizado (`girarRect` no Board; remontar a cadeia na área de lado às vezes
  a partia; símbolos ⟲ ⟳ um pouco maiores que os dos outros botões); as letras ficam de pé e Horizontal/Vertical seguem a
  tela. O giro não fica salvo e volta a zero a cada partida nova, para a peça que abre o jogo (sempre uma carroça) nascer em pé (pedido do Pedro).
- Botão "🎼 Como praticar" no menu, depois de "História do jogo" (sem colcheias; ícone de pauta musical, pedido do Pedro; já foi microfone) abre os passos de treino (`Praticar.jsx`): jogar com som ou sem som, solfejar as notas da mesa com o jogo jogado, comparar com o que o jogo toca, repetir trechos, repetir sem parar com o ∞ (pedido do Pedro); nas dicas, começar pela escala
  Natural e só depois passar às escalas com sustenidos e bemóis; ao fim, "Teclas no
  computador" explica o Espaço e o R; abaixo do título, o subtítulo em itálico
  "Um jogo e uma ferramenta para a prática do Solfejo"; texto combinado
  com o Pedro.
- Idiomas (pedido do Pedro): português, inglês, espanhol, francês, alemão,
  italiano, mandarim, japonês, russo e árabe (o árabe da direita para a esquerda só
  nos textos; a mesa não vira), escolhidos no 🌐 do menu (primeiro da fila dos botões, antes de História) e guardados no
  navegador (`domino.idioma`); sem escolha, segue o idioma do navegador. Textos em
  `src/i18n/` (um arquivo por idioma, mesmas chaves do `pt.jsx`; teste confere).
  As peças continuam com Dó, Ré, Mi… em todos os idiomas e a Voz canta as
  sílabas (escolha do Pedro). Mudou um texto em português: mudar também nos
  outros nove. Mensagens que vêm do servidor multiplayer seguem em português.
- Visual (pedido do Pedro): "Colorido" (padrão) ou "Escuro" (antes "Cinza e preto"): mesa cinza-escuro (#4a4d50; já foi #6a6d70),
  peças pretas e a cor da nota dentro do círculo; círculo prateado, nome branco,
  bordas iguais ao colorido; divisória com a mesma cor sólida (#8f8a80) nos dois
  visuais; círculo e nome exatamente do mesmo tamanho do colorido (já foram menores no
  escuro; pedido do Pedro). Escolhido no 🎨 do menu (na fila dos botões: 🌐, História, Como praticar, 🎨, Jogos salvos)
  e também em Som → Visual (saiu e voltou ao painel de Som, pedidos do Pedro); guardado no navegador (`domino.visual`, `src/ui/visual.js`,
  atributo `data-visual` no `<html>`).
- Botões do menu (História, Como praticar, Jogos salvos) curtos e na mesma linha (pedido do Pedro).
- Botão "📜 História do jogo" no menu abre um painel (`Historia.jsx`) com a origem do dominó, a das notas (Guido d'Arezzo) e curiosidades (pedido do Pedro).
- Menu com o título "Dominó Musical" centralizado, sem o símbolo de colcheias, e o subtítulo "Solfejo Dominó" abaixo (pedido do Pedro).
- Mão do computador: peças viradas pequenas (13 px de unidade no computador,
  8 no celular em pé, 7 deitado), quebrando de linha, para não cobrir o Sair
  (pedido do Pedro).
- Linhas das bordas das peças finas e cinza (borda de 1 px, cor #2e2e2e; a divisória é cinza sólido de 1 px, igual nos dois visuais, moldura
  marfim e aro dourado das jogáveis mais finos), a pedido do Pedro.
- As peças da mesa se encostam, sem vão entre elas (`gap` 0 em `layoutChain`;
  antes ficava 10% da unidade), pedido do Pedro.
- Nomes das notas nas peças com 0,38 da unidade (já foi 0,44; diminuiu junto
  com o círculo, que passou de 0,84 para 0,72 da unidade, pedido do Pedro), em branco puro com
  brilho (pedido do Pedro).
- Cadeia que passa da área da mesa (comum no celular) não rola: a mesa inteira
  encolhe junto até caber (zoom para longe, `zoomParaCaber` no Board). As peças
  não mudam de lugar entre si (pedido do Pedro).
- **Peça já posta nunca muda de lugar nem de forma.** A cadeia nasce da primeira
  peça, no centro, e cresce pelas pontas na ordem das jogadas (`seq`).
- Peça de notas diferentes: o jogador escolhe horizontal ou vertical, entre as
  posições que não encurralam a ponta.
- Sempre perguntar quando houver escolha (pedido do Pedro): peça que encaixa nas
  duas pontas pergunta Esquerda/Direita, mesmo com as duas pontas na mesma nota;
  e pergunta Horizontal/Vertical quando as duas posições servem.
- O aviso "Sua vez!" fica embaixo da mesa, logo acima da mão, na mesma cor de "Vez de Computador…"; "Vez de Computador…",
  pausa e "Fim de jogo" ficam no alto, acima da mesa (pedido do Pedro). Os dois
  lugares ficam sempre reservados, para a mesa não mudar de altura. No celular
  deitado os dois ficam na coluna da direita.
- O fim de jogo não cobre a mesa: dá para continuar tocando a cadeia. O resultado
  ocupa o lugar da mão, sem tirar altura da mesa. Os ajustes de som ficam atrás
  do botão "Som", num painel por cima, pelo mesmo motivo (pedido do Pedro).

- A carroça de abertura nasce sempre em pé (pedido do Pedro; já foi sorteada
  entre em pé e deitada).
- Horizontal/Vertical: a posição vale se ainda guarda lugar para uma carroça
  adiante; antes exigia reserva maior e a opção sumia no começo do jogo.
- Zoom da mesa nos botões − e + (no fim da coluna de botões à direita), em 8 níveis (1; 1,25; 1,5; 1,85; 2,2; 2,6; 3,1; 3,7x; pedido do Pedro), arrastando
  a mesa ampliada; volta ao normal a cada partida. A mesa não tem barra de
  rolagem (pedido do Pedro). Mesa mais comprida: margens laterais de 4 px no
  computador e 2 px no celular em pé (antes 12 e 8); mais alta também, com
  menos espaço interno e avisos e rodapé mais justos (pedido do Pedro).
- Nas dicas do Como praticar: com Nota ligada fica mais fácil perceber as
  unidades do discurso melódico, as frases (pedido do Pedro).
- Círculo prateado, intenso e brilhante (aro finíssimo, de 0,5 px, com halo; pedido do Pedro), em volta de cada nome de nota (já foi dourado);
  botão Voltar em cor de terra, terracota (já foi rosa); mão do jogador com
  peças um pouco menores e mais afastadas; Comprar e Passar menores; a frase
  "Arraste a peça…" aparece também no celular, com o lugar sempre reservado
  para a mesa não mudar de altura (pedidos do Pedro).
- Celular em pé: o Sair fica à esquerda da legenda "Monte", com a mesma
  altura e largura (pedido do Pedro).

- Escolha de posição a partir da terceira peça da mesa, de qualquer lado (a
  segunda segue reto; encostada na carroça não vira). Horizontal/Vertical e,
  só quando os dois sentidos servem, "Esquerda / Direita" ou "Para cima / Para baixo"
  (com um sentido só, não pergunta). Ícones depois da palavra: em Horizontal/Vertical, um pequeno retângulo deitado
  ou em pé; nos sentidos, "<" e ">" virados para cima e para
  baixo (pedido do Pedro); "Para baixo" fica à esquerda de "Para cima" (pedido do Pedro). Botões "Comprar" e "Passar" (curtos). `orient` 'left'/'right'/'up'/
  'down' em `board.js` também vale no servidor multiplayer. Pedido do Pedro.
  Cima/Baixo vale a partida toda quando a ponta corre na horizontal (pedido do
  Pedro, aceitando ~4% de cadeias partidas na simulação; antes era só nas
  primeiras peças, com menos de 2%). Ponta que já sobe ou desce só segue no
  próprio sentido.
- "↶ Voltar" (voltar jogada; só contra o computador): desfaz a última peça sua e o que
  veio depois; dá para voltar várias (pedido do Pedro).

- "💾 Salvar" na partida contra o computador e "💾 Jogos salvos" no menu (pedido do
  Pedro): guarda o estado inteiro da partida no navegador (`salvos.js`, até 50),
  com nome (sugere data e hora). Da lista dá para continuar uma partida em
  andamento ou abrir uma mesa terminada para tocar e solfejar a cadeia (o Salvar
  continua visível com o jogo terminado); apagar
  pede confirmação. Só no navegador em que foi salvo.

## Decisões de som

- Ao abrir o jogo (cada carregamento da página), a primeira partida começa com
  Voz (antes Piano digital), Nota repetida, Legato, intervalos 1ª–4ª, 0,9 s entre as notas e
  escala Natural
  (`aplicarAjustesDeAbertura` em sound.js, chamado no main.jsx; pedido do
  Pedro). O que o jogador muda vale até fechar a página. Volume e som
  ligado/desligado continuam como foram deixados.

- Extensão: Sol 1 a Dó 5 **na numeração do Pedro, em que o Dó central é o Dó 3**
  (98 a 1046 Hz; no código, com Dó 4 central, G2 a C6). Ao falar de oitavas com
  ele, usar essa numeração. Dó, Sol, Lá e Si têm quatro alturas; Ré, Mi e Fá,
  três. Antes foi Sol 1 a Fá 4; Fá 2 a Mi 4 e Fá 2 a Si 4 estavam na numeração
  com Dó 4 central. Modos de intervalo: 1ª–4ª, 5ª–8ª e misto, trocáveis
  durante a partida.
- Prioridade: o intervalo entre as duas notas da mesma peça sempre segue o modo;
  entre peças, a oitava pode mudar para manter isso.
- Peça jogada: 2 s entre o começo de uma nota e o da seguinte (o Pedro já
  testou 1 s, 1,2 s, 1,5 s e 1,8 s); o computador espera 5 s antes da peça seguinte. A articulação decide quanto desse
  tempo a nota soa.
- Carroça toca a nota duas vezes. Opção "Nota repetida / Nota ligada" no painel de Som (pedido do Pedro, padrão Nota repetida): em Nota ligada, a mesma nota na mesma altura várias vezes seguidas soa uma vez só, segurada por todos os tempos (duas vezes = dois tempos; com carroça no meio, quatro). Vale para a cadeia tocada e para a carroça jogada. Vale também no 5ª–8ª e no misto (pedido do Pedro): ligando, a nota repetida e a carroça
  repetem a mesma altura, mesmo que o uníssono não seja um intervalo daquele modo.
- Armadura no painel de Som (pedido do Pedro): Natural (padrão), de 1
  a 7 sustenidos (Fá, Dó, Sol, Ré, Lá, Mi, Si) ou de 1 a 7 bemóis (Si, Mi, Lá, Ré,
  Sol, Dó, Fá).
  A altura muda meio tom, e as peças mostram o ♯ ou o ♭ junto do nome (pedido
  do Pedro; `ArmaduraContext`). A Voz canta só a sílaba. A lista se chama "Escala" na tela (pedido do Pedro). Nela aparecem só "Natural", "1♯"… "7♯" e "1♭"… "7♭", sem o nome da tonalidade (pedido do Pedro). Fica salva (`domino.armadura`); vale na próxima nota.
- Pausar ou parar deixa a nota em curso terminar, para evitar estalo.
- Botões ▶/⏸, ⏹ e ◀◀ (antes "R"; trocado pelo símbolo de voltar dos aparelhos de som, a pedido do Pedro) sempre visíveis numa coluna só no lado direito da mesa, com ⟲ ⟳ e − + abaixo, todos à mesma distância (`.mesa-botoes`; pedido do
  Pedro; já estiveram em fila no alto à direita, no canto superior esquerdo e duas vezes no inferior esquerdo); parado, o ▶ toca a mesa inteira, como o Espaço. Botões de 28 px no computador e 22 px no celular (pedido do Pedro: um pouco menores). O botão R repete o último trecho como a
  tecla R; antes só aparecia em telas de toque, hoje aparece também no computador.
- Botão ∞ (loop infinito; antes 🔁, difícil de reconhecer; na coluna logo depois do ◀◀; pedido do Pedro): ligado, fica
  dourado e o trecho que estiver tocando (a mesa inteira pelo ▶ ou de uma peça
  até a ponta pelas setas) recomeça sozinho depois de 1 s de silêncio, sem fim,
  até o ⏹ ou desligar o loop. Não fica salvo. Trecho entre duas peças (pedido do
  Pedro): com o ∞ ligado e um trecho tocando, a seta de uma peça mais adiante no
  mesmo sentido marca o fim; o loop repete do começo até ela, e as duas peças
  ficam com contorno dourado tracejado (`aoTocarSeta`, `marcas` no Board). O R
  repete o mesmo trecho.
- Teclado: Espaço pausa/continua a cadeia e, parada, toca a mesa inteira desde
  a primeira ponta. R repete do começo o último trecho tocado, depois de 1 s de
  silêncio (os dois toques no Espaço foram trocados pelo R a pedido do Pedro).
  Não agem dentro de campos de texto ou listas, nem com Ctrl/Alt; nas barras de
  velocidade e volume funcionam (elas ficam selecionadas depois de arrastar), e
  a lista de timbres solta a seleção depois da escolha.
- Velocidade de 0,05 s a 3,5 s (o Pedro já testou 3 s e 4 s), padrão 1,5 s quando a
  barra nunca foi mexida; pico das notas perto de 0 dB, com limitador.
- Articulação (pedido do Pedro): Staccato (no máximo 0,2 s), Desligado (padrão;
  50% do tempo até a seguinte, mais perto do staccato a pedido do Pedro; 80%
  ficou ligado demais, com decay suave: cai a 70% e some em até
  0,25 s) e Legato (ataques o mais emendados possível, pedido do Pedro: a nota segura o
  volume cheio até a seguinte e as duas trocam em 0,06 s, com a entrada da
  seguinte encurtada para caber nessa troca; antes durava o tempo até a seguinte
  mais 0,15 s, caindo a 70%). Vale para a peça jogada e a cadeia,
  não para a prévia do mouse. Já houve Normal (nota sumindo em até 1,2 s) e um
  Legato de 90%, retirados.
- Timbre: Clarinete (padrão), Violoncelo, Harpa celta (resgatada a
  pedido do Pedro; volume 30% acima dos outros, também a pedido dele), Órgão de tubos (`orgao`) e Piano digital (`pianoDigital`, som de teclado elétrico por FM; entrou a pedido do Pedro no lugar do piano de concerto e depois da celesta, que nos graves soava como ruído) e Voz (`voz`, solfejo: canta a sílaba de cada nota por síntese de formantes, em `solfejo.js`, com o volume igualado por conta, sem compressor: o compressor aumentava as consoantes e fazia chiado e um "u" no começo; consoantes refeitas a pedido do Pedro: Dó com estalo curto, sem soar "Ió"; Ré com "r" de toque, sem sopro; Mi e Lá sem "u" no ataque; Fá, Sol e Si com sopro bem fraco; nos agudos o primeiro formante sobe acima da nota e as ressonâncias alargam, para a vogal ficar mais clara; para soar mais humana: pulso de glote no lugar do dente de serra, cinco formantes, passagem consoante-vogal em curva e a nota chegando um tico abaixo; segura o volume até o fim mesmo no staccato, senão a vogal quase não soava). Se a síntese não bastar, o próximo passo combinado é gravar as 7 sílabas em três alturas com uma voz própria (gravações de cantores famosos foram descartadas por direitos e por serem em italiano). Opção Multitimbre (`multi`, pedido do Pedro): cada peça soa inteira num timbre só, e a peça seguinte sorteia outro, diferente do anterior, entre todos, Voz incluída. Antes as duas notas da peça tinham timbres diferentes, sem a Voz. A harpa e o piano digital não sustentam: vai morrendo desde o toque, e a
  articulação decide quando a corda é abafada (até 4 s no legato). No código, o id do
  clarinete continua `madeiras`, para não perder a escolha salva. São sintetizados, não gravações, e valem também para a prévia
  do mouse. Harpa e piano digital são calculados nota a nota (`sintese.js`:
  Karplus-Strong e FM), guardadas e pré-calculadas ao
  abrir o som; clarinete, violoncelo e órgão têm harmônicos próprios, ruído de
  sopro/arco/vento e filtro que abre no ataque. Todos têm eco de sala (maior no
  órgão). Picos calibrados perto de 0,9 em toda a extensão. Já foram testados e retirados a pedido do Pedro: Simples, cordas,
  guitarra elétrica, trompete, trombone, flautas de bambu e de
  madeira, marimba, violino, voz, piano de concerto e celesta.

## Celular

- Deitado: layout próprio, com 48 px livres nas laterais e sem margem embaixo
  (pedido do Pedro). O Android foi aprovado.
- Para sobrar mesa (pedido do Pedro):
  cabeçalho em pé numa linha só (o placar mostra só o monte), e o Sair fica
  pequeno no canto de cima à direita, fora da fila dos botões, 20 px abaixo da
  borda (pedido do Pedro).
- Escolha Esquerda/Direita e Horizontal/Vertical: botões com letras do tamanho de Comprar e Passar (pedido do Pedro) embaixo da
  mesa, no meio (portal em `#escolha-jogada`, no Board), numa faixa de 46 px
  que a cadeia nunca ocupa (`FAIXA_ESCOLHA_PX`), para não tapar peça nenhuma.
  Pedido do Pedro; já estiveram no meio da mesa, acima da peça da mão, ao lado
  e abaixo do "Sua vez!" e no alto da mesa.
- No lado direito da mesa há uma faixa livre da largura da coluna de botões, medida na
  tela: as peças não entram nela e os botões nunca cobrem peça (pedido do Pedro;
  antes era uma faixa no alto, quando os botões ficavam em fila).
- O painel de Som fica preso logo acima dos botões (no tablet cobria a fila de
  cima); no celular deitado continua preso à coluna da direita.

## Pendências e limitações

- A correção da faixa vazia embaixo no iPhone deitado (`position: fixed` na tela
  de jogo) não teve retorno confirmado.
- A cadeia não se parte mais: sem lugar dentro da mesa (carroça na borda), a
  ponta passa da borda e a mesa encolhe para caber, em vez de quebrar a linha.
  A quebra de linha só sobra se não houver lugar nem fora da mesa.
- O multiplayer não foi testado no navegador depois das últimas mudanças.
- O painel de navegador embutido no app não toca áudio: o som só pode ser
  conferido pelo Pedro, em um navegador normal.
