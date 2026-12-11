// English. Same keys as pt.jsx. Note names stay Dó, Ré, Mi… (solfège game).

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

export default {
  titulo: 'Musical Dominoes',
  subtitulo: 'Solfège Dominoes',
  notasHint: 'The tiles use the 7 notes: Dó, Ré, Mi, Fá, Sol, Lá, Si.',
  idioma: 'Language',
  seuNome: 'Your name',
  nomePlaceholder: 'What should we call you?',
  contraComputador: 'Against the computer',
  jogar: 'Play',
  multiplayer: 'Online multiplayer',
  multiHint: '2 to 4 players — create a room and share the code.',
  entrarLobby: 'Enter the lobby',
  digiteNome: 'Type your name to start.',
  historiaBtn: '📜 History of the game',
  praticarBtn: '🎼 How to practice',
  salvosBtn: '💾 Saved games',
  visual: 'Look',
  visualColorido: 'Colorful',
  visualEscuro: 'Dark',
  visualTitle: 'Colors of the table and tiles',
  fechar: 'Close',

  computador: 'Computer',
  voce: ' (you)',
  empate: 'Blocked game — a tie!',
  voceBateu: 'You went out! 🎉',
  voceVenceuMenos: 'Blocked game — you won with fewer tiles! 🎉',
  bateu: (nome) => `${nome} went out.`,
  venceuMenos: (nome) => `Blocked game — ${nome} won with fewer tiles.`,
  semPecas: 'no tiles',
  pecasNaMao: (n) => `${plural(n, 'tile', 'tiles')} in hand`,
  novoJogo: 'New game',
  aguardandoNovoJogo: 'Waiting for the host to start a new game…',
  voltarMenu: 'Back to menu',
  pausado: (nome, s) => `⏸ Game paused — waiting for ${nome} to reconnect (${s}s)`,
  vezDe: (nome) => `${nome}'s turn…`,
  fimDeJogo: 'Game over',
  suaVez: 'Your turn!',
  pecas: (n) => plural(n, 'tile', 'tiles'),
  monte: (n) => `Boneyard: ${n}`,
  desconectado: ' (disconnected)',

  esquerda: 'Left',
  direita: 'Right',
  paraCima: 'Up',
  paraBaixo: 'Down',
  horizontal: 'Horizontal',
  vertical: 'Vertical',
  escolhaPosicao: 'Choose the position',
  escolhaPonta: 'Choose the end',
  arrasteTitle: 'Drag to the table or double-click',
  bati: 'I went out! 🎉',
  arrasteHint: 'Drag the tile to an end of the table or double-click to play.',

  comprar: 'Draw',
  passar: 'Pass',
  voltarJogada: '↶ Undo',
  voltarJogadaTitle: "Undo your last move (and the computer's reply)",
  som: '🎚 Sound',
  somTitle: 'Intervals, articulation, timbre and speed',
  ajustesSom: 'Sound settings',
  silenciar: 'Mute notes',
  ativar: 'Unmute notes',
  volume: 'Volume',
  salvar: '💾 Save',
  salvarTitle: 'Keep the game to continue later (listed in Saved games, in the menu)',
  sair: 'Exit',

  intervalos: 'Intervals',
  intervalosAria: 'Intervals between the notes',
  modoPequenos: '1st–4th',
  modoPequenosHint: 'Intervals of a 1st, 2nd, 3rd and 4th, up or down',
  modoGrandes: '5th–8th',
  modoGrandesHint: 'Intervals of a 5th, 6th, 7th and 8th, up or down',
  modoMisto: 'Mixed',
  modoMistoHint: 'Mixes both groups of intervals',
  articulacao: 'Articulation',
  articulacaoAria: 'Articulation of the notes',
  staccato: 'Staccato',
  staccatoHint: 'Short, detached notes',
  desligado: 'Non legato',
  desligadoHint: 'Slightly separated notes',
  legato: 'Legato',
  legatoHint: 'Fully connected notes, flowing into the next',
  repetidasAria: 'Repeated notes',
  notaRepetida: 'Repeated note',
  notaRepetidaHint: 'A repeated note sounds again each time',
  notaLigada: 'Tied note',
  notaLigadaHint: 'A repeated note keeps sounding, tied, through all its beats',
  timbre: 'Timbre',
  timbreTitle: 'Instrument family of the notes',
  timbreClarinete: 'Clarinet',
  timbreVioloncelo: 'Cello',
  timbreHarpa: 'Celtic harp',
  timbreOrgao: 'Pipe organ',
  timbrePiano: 'Digital piano',
  timbreVoz: 'Voice (solfège)',
  timbreMulti: 'Multitimbre',
  escala: 'Scale',
  escalaTitle: 'Natural scale or with sharps or flats',
  natural: 'Natural',
  velocidade: 'Speed',
  velocidadeTitle: 'Time between notes when playing the chain',
  velocidadeAria: 'Time between notes, in seconds',

  pausar: 'Pause',
  pausarTitle: 'Pause (Space)',
  continuar: 'Resume',
  continuarTitle: 'Resume (Space)',
  tocarMesa: 'Play the table',
  tocarMesaTitle: 'Play the whole table (Space)',
  parar: 'Stop',
  repetir: 'Repeat the last passage',
  repetirTitle: 'Repeat the last passage (R key)',
  loopLigar: 'Turn loop on',
  loopDesligar: 'Turn loop off',
  loopTitle: 'Loop: repeat the whole table or the played passage endlessly',
  loopLigadoTitle: 'Loop on: the passage starts over by itself (click to turn off)',
  girarEsq: 'Rotate the table left',
  girarEsqTitle: 'Rotate the table 90° to the left',
  girarDir: 'Rotate the table right',
  girarDirTitle: 'Rotate the table 90° to the right',
  zoomMenos: 'Zoom out',
  zoomMais: 'Zoom in',
  tocarAteFinal: 'Play from here to the last end',
  tocarAteInicial: 'Play from here to the first end',
  mesaVazia: 'The table is empty',
  pecaVirada: 'Face-down tile',
  peca: (a, b) => `Tile ${a}-${b}`,

  salvarPrompt: 'Name of the saved game:',
  salvoOk: 'Game saved. To open it again, use "Saved games" in the menu.',
  salvarErro: 'Could not save: the browser is out of space.',
  nomeSalvo: (data, hora) => `Game of ${data} at ${hora}`,
  salvosTitulo: 'Saved games',
  salvosVazio: (
    <>
      No saved games yet. During a game against the computer, tap <strong>Save</strong> to
      keep the game and continue later.
    </>
  ),
  terminado: 'Finished',
  emAndamento: 'In progress',
  pecasNaMesa: (n) => `${plural(n, 'tile', 'tiles')} on the table`,
  abrir: 'Open',
  continuarSalvo: 'Continue',
  apagar: 'Delete',
  apagarConfirma: (nome) => `Delete "${nome}"? This cannot be undone.`,

  servidorAusente: (
    <>
      The multiplayer server is not published on this site yet. Play against the computer, or
      run the game locally with <code>npm run server</code>.
    </>
  ),
  conectando: 'Connecting to the server…',
  criarSala: 'Create room',
  criarSalaHint: 'You get a code to share with your friends.',
  entrarSala: 'Join a room',
  codigo: 'CODE',
  entrar: 'Join',
  voltarMenuSeta: '← Back to menu',
  salaEspera: 'Waiting room',
  cliqueCopiar: 'Click to copy',
  copiado: 'Copied! ✓',
  aguardandoJogadores: (n) => `waiting for players… (${n}/4)`,
  aguardandoMais: 'Waiting for more players…',
  iniciarPartida: 'Start game',
  aguardandoAnfitriao: 'Waiting for the host to start the game…',
  sairSala: 'Leave room',

  praticarTitulo: 'How to practice with Solfège Dominoes',
  praticarSubtitulo: 'A game and a tool for practicing solfège',
  praticarCorpo: (
    <>
      <ol>
        <li>
          <strong>Play with or without sound.</strong> To train your ear, keep the sound on; to
          train your reading and just play dominoes, tap 🔊 to mute the notes.
        </li>
        <li>
          <strong>Sing.</strong> Once the game is played, sing the notes on the table in
          solfège.
        </li>
        <li>
          <strong>Check.</strong> With the sound on, play the table with <strong>▶</strong>.
          Compare your singing with what the game plays.
        </li>
        <li>
          <strong>Repeat the hard passages.</strong> Use <strong>◀◀</strong> to hear the last
          selected passage again. Use the arrows on the tiles to play from any point.
        </li>
        <li>
          <strong>Repeat nonstop with the loop.</strong>
          <ul>
            <li>Tap <strong>∞</strong> to turn the loop on (it turns gold).</li>
            <li>For the whole table, tap <strong>▶</strong>.</li>
            <li>To play from a tile to the end, tap that tile’s arrow.</li>
            <li>To play only between two tiles, tap the arrow of the tile where the passage starts and, while it plays, the arrow of the tile where it ends. Both get a gold outline.</li>
            <li>The passage starts over by itself after 1 second of silence. To stop, tap <strong>⏹</strong> or turn <strong>∞</strong> off.</li>
          </ul>
        </li>
        <li>
          <strong>Adjust the sound.</strong> In the <strong>Sound</strong> button, choose the{' '}
          <strong>Intervals</strong>, the <strong>Articulation</strong>,{' '}
          <strong>Repeated note</strong> or <strong>Tied note</strong>, the{' '}
          <strong>Timbre</strong>, the <strong>Scale</strong> and the <strong>Speed</strong>.
        </li>
      </ol>

      <h3>Tips</h3>
      <p>
        Start with the <strong>Natural</strong> scale, in <strong>1st–4th</strong> mode and at a
        slower speed; then move on to <strong>5th–8th</strong> or <strong>Mixed</strong> and
        shorten the time between notes. The <strong>Voice</strong> timbre sings the note names,
        which helps you check your pronunciation.
      </p>
      <p>
        When the natural scale feels secure, try the scales with sharps and flats in{' '}
        <strong>Sound → Scale</strong>, gradually increasing the number of accidentals.
      </p>
      <p>
        With the <strong>Tied note</strong> option, repeated notes sound as one, and it becomes
        easier to hear the units of the melodic discourse: the phrases.
      </p>

      <h3>Computer keys</h3>
      <ul>
        <li>
          <strong>Space:</strong> when nothing is playing, plays the whole table from one end to
          the other; while playing, pauses; when paused, resumes where it stopped.
        </li>
        <li>
          <strong>R:</strong> repeats the last played passage from the start, after 1 second of
          silence (same as the <strong>◀◀</strong> button).
        </li>
      </ul>
    </>
  ),

  historiaTitulo: 'A brief history',
  historiaCorpo: (
    <>
      <h3>Dominoes</h3>
      <p>
        The oldest tiles resembling dominoes come from <strong>China</strong>, where they are
        recorded around the 12th century, during the Song dynasty. They were relatives of dice:
        each tile showed the result of two dice thrown together.
      </p>
      <p>
        Dominoes as we know them today, with the blank and the 28 combinations from 0 to 6,
        appeared in 18th-century <strong>Italy</strong>, in cities such as Venice and Naples.
        From there they spread to France and the rest of Europe and, it seems, reached Brazil
        with the Portuguese. Today the game is played in squares, bars and at family tables all
        over the country.
      </p>

      <h3>The musical notes</h3>
      <p>
        The names of the notes were born around the year <strong>1025</strong>, with the
        Italian monk <strong>Guido d'Arezzo</strong>. To teach singers to sing in tune, he used
        a hymn to Saint John the Baptist in which each line began one note higher than the one
        before. The first syllable of each line became the name of a note:{' '}
        <em>Ut, Re, Mi, Fa, Sol, La</em>.
      </p>
      <p>
        <em>Si</em> came later, from the initials of <em>Sancte Ioannes</em> (Saint John), the
        last words of the hymn. And <em>Ut</em>, hard to sing, was replaced by <em>Do</em> in
        the 17th century. Singing the notes by their names is what we call{' '}
        <strong>solfège</strong>.
      </p>

      <h3>Curiosities</h3>
      <ul>
        <li>
          Traditional dominoes have 7 values (0 to 6), and the scale has 7 notes (Do to Si).
          That is why the 28 tiles fit the notes perfectly: each number became a note.
        </li>
        <li>
          One explanation for the name "domino" is a black hooded cape worn at the Venice
          carnival, which looked like the black tiles with white dots.
        </li>
        <li>
          In Brazil, the tile with both sides equal is called a <em>carroça</em> (cart). In
          English it is the <em>double</em>.
        </li>
      </ul>
    </>
  ),
};
