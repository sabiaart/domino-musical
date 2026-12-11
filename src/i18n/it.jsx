// Italiano. Stesse chiavi di pt.jsx. I nomi delle note restano Dó, Ré, Mi… (gioco di solfeggio).

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

export default {
  titulo: 'Domino Musicale',
  subtitulo: 'Domino del Solfeggio',
  notasHint: 'Le tessere usano le 7 note: Dó, Ré, Mi, Fá, Sol, Lá, Si.',
  idioma: 'Lingua',
  seuNome: 'Il tuo nome',
  nomePlaceholder: 'Come vuoi essere chiamato?',
  contraComputador: 'Contro il computer',
  jogar: 'Gioca',
  multiplayer: 'Multigiocatore online',
  multiHint: 'Da 2 a 4 giocatori — crea una stanza e condividi il codice.',
  entrarLobby: 'Entra nella lobby',
  digiteNome: 'Scrivi il tuo nome per iniziare.',
  historiaBtn: '📜 Storia del gioco',
  praticarBtn: '🎼 Come esercitarsi',
  salvosBtn: '💾 Partite salvate',
  visual: 'Aspetto',
  visualColorido: 'Colorato',
  visualEscuro: 'Scuro',
  visualTitle: 'Colori del tavolo e delle tessere',
  fechar: 'Chiudi',

  computador: 'Computer',
  voce: ' (tu)',
  empate: 'Partita bloccata — pareggio!',
  voceBateu: 'Hai chiuso! 🎉',
  voceVenceuMenos: 'Partita bloccata — hai vinto con meno tessere! 🎉',
  bateu: (nome) => `${nome} ha chiuso.`,
  venceuMenos: (nome) => `Partita bloccata — ${nome} ha vinto con meno tessere.`,
  semPecas: 'nessuna tessera',
  pecasNaMao: (n) => `${plural(n, 'tessera', 'tessere')} in mano`,
  novoJogo: 'Nuova partita',
  aguardandoNovoJogo: "In attesa che l'ospite avvii una nuova partita…",
  voltarMenu: 'Torna al menu',
  pausado: (nome, s) => `⏸ Partita in pausa — in attesa che ${nome} si riconnetta (${s}s)`,
  vezDe: (nome) => `Turno di ${nome}…`,
  fimDeJogo: 'Fine partita',
  suaVez: 'Tocca a te!',
  pecas: (n) => plural(n, 'tessera', 'tessere'),
  monte: (n) => `Mazzo: ${n}`,
  desconectado: ' (disconnesso)',

  esquerda: 'Sinistra',
  direita: 'Destra',
  paraCima: 'In alto',
  paraBaixo: 'In basso',
  horizontal: 'Orizzontale',
  vertical: 'Verticale',
  escolhaPosicao: 'Scegli la posizione',
  escolhaPonta: "Scegli l'estremità",
  arrasteTitle: 'Trascina sul tavolo o fai doppio clic',
  bati: 'Ho chiuso! 🎉',
  arrasteHint: "Trascina la tessera a un'estremità del tavolo o fai doppio clic per giocare.",

  comprar: 'Pesca',
  passar: 'Passa',
  voltarJogada: '↶ Annulla',
  voltarJogadaTitle: "Annulla l'ultima mossa (e la risposta del computer)",
  som: '🎚 Suono',
  somTitle: 'Intervalli, articolazione, timbro e velocità',
  ajustesSom: 'Impostazioni del suono',
  silenciar: 'Silenzia le note',
  ativar: 'Attiva le note',
  volume: 'Volume',
  salvar: '💾 Salva',
  salvarTitle: 'Conserva la partita per continuarla dopo (in Partite salvate, nel menu)',
  sair: 'Esci',

  intervalos: 'Intervalli',
  intervalosAria: 'Intervalli tra le note',
  modoPequenos: '1ª–4ª',
  modoPequenosHint: 'Intervalli di 1ª, 2ª, 3ª e 4ª, ascendenti o discendenti',
  modoGrandes: '5ª–8ª',
  modoGrandesHint: 'Intervalli di 5ª, 6ª, 7ª e 8ª, ascendenti o discendenti',
  modoMisto: 'Misto',
  modoMistoHint: 'Mescola i due gruppi di intervalli',
  articulacao: 'Articolazione',
  articulacaoAria: 'Articolazione delle note',
  staccato: 'Staccato',
  staccatoHint: 'Note brevi e staccate',
  desligado: 'Non legato',
  desligadoHint: 'Note leggermente separate',
  legato: 'Legato',
  legatoHint: 'Note del tutto unite, che entrano nella successiva',
  repetidasAria: 'Note ripetute',
  notaRepetida: 'Nota ripetuta',
  notaRepetidaHint: 'La nota ripetuta suona di nuovo ogni volta',
  notaLigada: 'Nota legata',
  notaLigadaHint: 'La nota ripetuta continua a suonare, legata, per tutti i suoi tempi',
  timbre: 'Timbro',
  timbreTitle: 'Famiglia di strumenti delle note',
  timbreClarinete: 'Clarinetto',
  timbreVioloncelo: 'Violoncello',
  timbreHarpa: 'Arpa celtica',
  timbreOrgao: 'Organo a canne',
  timbrePiano: 'Pianoforte digitale',
  timbreVoz: 'Voce (solfeggio)',
  timbreMulti: 'Multitimbro',
  escala: 'Scala',
  escalaTitle: 'Scala naturale o con diesis o bemolle',
  natural: 'Naturale',
  velocidade: 'Velocità',
  velocidadeTitle: 'Tempo tra le note quando si suona la catena',
  velocidadeAria: 'Tempo tra le note, in secondi',

  pausar: 'Pausa',
  pausarTitle: 'Pausa (Spazio)',
  continuar: 'Riprendi',
  continuarTitle: 'Riprendi (Spazio)',
  tocarMesa: 'Suona il tavolo',
  tocarMesaTitle: 'Suona tutto il tavolo (Spazio)',
  parar: 'Ferma',
  repetir: "Ripeti l'ultimo passaggio",
  repetirTitle: "Ripeti l'ultimo passaggio (tasto R)",
  loopLigar: 'Attiva il loop',
  loopDesligar: 'Disattiva il loop',
  loopTitle: 'Loop: ripete senza fine tutto il tavolo o il passaggio suonato',
  loopLigadoTitle: 'Loop attivo: il passaggio ricomincia da solo (clic per disattivare)',
  girarEsq: 'Ruota il tavolo a sinistra',
  girarEsqTitle: 'Ruota il tavolo di 90° a sinistra',
  girarDir: 'Ruota il tavolo a destra',
  girarDirTitle: 'Ruota il tavolo di 90° a destra',
  zoomMenos: 'Riduci',
  zoomMais: 'Ingrandisci',
  tocarAteFinal: "Suona da qui fino all'ultima estremità",
  tocarAteInicial: 'Suona da qui fino alla prima estremità',
  mesaVazia: 'Il tavolo è vuoto',
  pecaVirada: 'Tessera coperta',
  peca: (a, b) => `Tessera ${a}-${b}`,

  salvarPrompt: 'Nome della partita salvata:',
  salvoOk: 'Partita salvata. Per riaprirla, usa "Partite salvate" nel menu.',
  salvarErro: 'Impossibile salvare: il browser ha finito lo spazio.',
  nomeSalvo: (data, hora) => `Partita del ${data} alle ${hora}`,
  salvosTitulo: 'Partite salvate',
  salvosVazio: (
    <>
      Nessuna partita salvata. Durante una partita contro il computer, tocca{' '}
      <strong>Salva</strong> per conservarla e continuarla dopo.
    </>
  ),
  terminado: 'Terminata',
  emAndamento: 'In corso',
  pecasNaMesa: (n) => `${plural(n, 'tessera', 'tessere')} sul tavolo`,
  abrir: 'Apri',
  continuarSalvo: 'Continua',
  apagar: 'Elimina',
  apagarConfirma: (nome) => `Eliminare "${nome}"? Non si può annullare.`,

  servidorAusente: (
    <>
      Il server multigiocatore non è ancora pubblicato su questo sito. Gioca contro il computer
      oppure avvia il gioco in locale con <code>npm run server</code>.
    </>
  ),
  conectando: 'Connessione al server…',
  criarSala: 'Crea stanza',
  criarSalaHint: 'Ricevi un codice da condividere con gli amici.',
  entrarSala: 'Entra in una stanza',
  codigo: 'CODICE',
  entrar: 'Entra',
  voltarMenuSeta: '← Torna al menu',
  salaEspera: "Sala d'attesa",
  cliqueCopiar: 'Clicca per copiare',
  copiado: 'Copiato! ✓',
  aguardandoJogadores: (n) => `in attesa di giocatori… (${n}/4)`,
  aguardandoMais: 'In attesa di altri giocatori…',
  iniciarPartida: 'Avvia la partita',
  aguardandoAnfitriao: "In attesa che l'ospite avvii la partita…",
  sairSala: 'Esci dalla stanza',

  praticarTitulo: 'Come esercitarsi con il Domino del Solfeggio',
  praticarSubtitulo: 'Un gioco e uno strumento per esercitarsi nel solfeggio',
  praticarCorpo: (
    <>
      <ol>
        <li>
          <strong>Gioca con o senza suono.</strong> Per allenare l'orecchio, lascia il suono
          attivo; per allenare la lettura e giocare a domino, tocca 🔊 per silenziare le note.
        </li>
        <li>
          <strong>Solfeggia.</strong> A partita finita, solfeggia le note del tavolo.
        </li>
        <li>
          <strong>Verifica.</strong> Con il suono attivo, suona il tavolo con <strong>▶</strong>.
          Confronta il tuo solfeggio con quello che suona il gioco.
        </li>
        <li>
          <strong>Ripeti i passaggi difficili.</strong> Usa <strong>◀◀</strong> per riascoltare
          l'ultimo passaggio selezionato. Usa le frecce sulle tessere per suonare da qualsiasi
          punto.
        </li>
        <li>
          <strong>Ripeti senza sosta con il loop.</strong>
          <ul>
            <li>Tocca <strong>∞</strong> per attivare il loop (diventa dorato).</li>
            <li>Per tutto il tavolo, tocca <strong>▶</strong>.</li>
            <li>Per suonare da una tessera fino all’estremità, tocca la freccia di quella tessera.</li>
            <li>Per suonare solo tra due tessere, tocca la freccia della tessera dove il passaggio comincia e, mentre suona, quella della tessera dove finisce. Le due ricevono un contorno dorato.</li>
            <li>Il passaggio ricomincia da solo dopo 1 secondo di silenzio. Per fermarlo, tocca <strong>⏹</strong> o disattiva <strong>∞</strong>.</li>
          </ul>
        </li>
        <li>
          <strong>Regola il suono.</strong> Nel pulsante <strong>Suono</strong>, scegli gli{' '}
          <strong>Intervalli</strong>, l'<strong>Articolazione</strong>,{' '}
          <strong>Nota ripetuta</strong> o <strong>Nota legata</strong>, il{' '}
          <strong>Timbro</strong>, la <strong>Scala</strong> e la <strong>Velocità</strong>.
        </li>
      </ol>

      <h3>Consigli</h3>
      <p>
        Inizia con la scala <strong>Naturale</strong>, in modalità <strong>1ª–4ª</strong> e a
        velocità più lenta; poi passa a <strong>5ª–8ª</strong> o <strong>Misto</strong> e accorcia
        il tempo tra le note. Il timbro <strong>Voce</strong> canta i nomi delle note e aiuta a
        controllare la pronuncia.
      </p>
      <p>
        Quando la scala naturale è sicura, prova le scale con diesis e bemolle in{' '}
        <strong>Suono → Scala</strong>, aumentando a poco a poco il numero di alterazioni.
      </p>
      <p>
        Con l'opzione <strong>Nota legata</strong>, le note ripetute suonano come una sola, ed è
        più facile percepire le unità del discorso melodico: le frasi.
      </p>

      <h3>Tasti del computer</h3>
      <ul>
        <li>
          <strong>Spazio:</strong> da fermo, suona tutto il tavolo da un'estremità all'altra;
          mentre suona, mette in pausa; in pausa, riprende da dove si era fermato.
        </li>
        <li>
          <strong>R:</strong> ripete dall'inizio l'ultimo passaggio suonato, dopo 1 secondo di
          silenzio (come il pulsante <strong>◀◀</strong>).
        </li>
      </ul>
    </>
  ),

  historiaTitulo: 'Un po’ di storia',
  historiaCorpo: (
    <>
      <h3>Il domino</h3>
      <p>
        Le tessere più antiche simili al domino vengono dalla <strong>Cina</strong>, dove sono
        documentate intorno al XII secolo, durante la dinastia Song. Erano parenti dei dadi: ogni
        tessera mostrava il risultato di due dadi lanciati insieme.
      </p>
      <p>
        Il domino come lo conosciamo oggi, con il bianco e le 28 combinazioni da 0 a 6, nacque in{' '}
        <strong>Italia</strong> nel XVIII secolo, in città come Venezia e Napoli. Da lì si diffuse
        in Francia e nel resto d'Europa e, a quanto pare, arrivò in Brasile con i portoghesi. Oggi
        si gioca nelle piazze, nei bar e intorno ai tavoli di famiglia in tutto il paese.
      </p>

      <h3>Le note musicali</h3>
      <p>
        I nomi delle note nacquero intorno all'anno <strong>1025</strong>, con il monaco italiano{' '}
        <strong>Guido d'Arezzo</strong>. Per insegnare ai cantori a intonare, usò un inno a San
        Giovanni Battista in cui ogni verso cominciava una nota più in alto del precedente. La
        prima sillaba di ogni verso diventò il nome di una nota: <em>Ut, Re, Mi, Fa, Sol, La</em>.
      </p>
      <p>
        Il <em>Si</em> arrivò dopo, dalle iniziali di <em>Sancte Ioannes</em> (San Giovanni), le
        ultime parole dell'inno. E l'<em>Ut</em>, difficile da cantare, fu sostituito dal{' '}
        <em>Do</em> nel XVII secolo. Cantare le note con i loro nomi è ciò che chiamiamo{' '}
        <strong>solfeggio</strong>.
      </p>

      <h3>Curiosità</h3>
      <ul>
        <li>
          Il domino tradizionale ha 7 valori (da 0 a 6), e la scala ha 7 note (da Do a Si). Per
          questo le 28 tessere si adattano perfettamente alle note: ogni numero è diventato una
          nota.
        </li>
        <li>
          Una spiegazione del nome "domino" è un mantello nero con cappuccio usato nel carnevale di
          Venezia, che ricordava le tessere nere con i puntini bianchi.
        </li>
        <li>
          In Brasile, la tessera con i due lati uguali si chiama <em>carroça</em> (carro). In
          italiano è il <em>doppio</em>.
        </li>
      </ul>
    </>
  ),
};
