// Deutsch. Dieselben Schlüssel wie pt.jsx. Die Notennamen bleiben Dó, Ré, Mi…

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

export default {
  titulo: 'Musikalisches Domino',
  subtitulo: 'Solfège-Domino',
  notasHint: 'Die Steine verwenden die 7 Noten: Dó, Ré, Mi, Fá, Sol, Lá, Si.',
  idioma: 'Sprache',
  seuNome: 'Dein Name',
  nomePlaceholder: 'Wie möchtest du heißen?',
  contraComputador: 'Gegen den Computer',
  jogar: 'Spielen',
  multiplayer: 'Online-Mehrspieler',
  multiHint: '2 bis 4 Spieler — erstelle einen Raum und teile den Code.',
  entrarLobby: 'Zur Lobby',
  digiteNome: 'Gib deinen Namen ein, um zu beginnen.',
  historiaBtn: '📜 Geschichte des Spiels',
  praticarBtn: '🎼 So übst du',
  salvosBtn: '💾 Gespeicherte Spiele',
  visual: 'Aussehen',
  visualColorido: 'Bunt',
  visualEscuro: 'Dunkel',
  visualTitle: 'Farben von Tisch und Steinen',
  fechar: 'Schließen',

  computador: 'Computer',
  voce: ' (du)',
  empate: 'Blockiertes Spiel — unentschieden!',
  voceBateu: 'Du bist fertig! 🎉',
  voceVenceuMenos: 'Blockiertes Spiel — du gewinnst mit weniger Steinen! 🎉',
  bateu: (nome) => `${nome} ist fertig.`,
  venceuMenos: (nome) => `Blockiertes Spiel — ${nome} gewinnt mit weniger Steinen.`,
  semPecas: 'keine Steine',
  pecasNaMao: (n) => `${plural(n, 'Stein', 'Steine')} auf der Hand`,
  novoJogo: 'Neues Spiel',
  aguardandoNovoJogo: 'Warte darauf, dass der Gastgeber ein neues Spiel startet…',
  voltarMenu: 'Zurück zum Menü',
  pausado: (nome, s) => `⏸ Spiel pausiert — warte, bis ${nome} sich wieder verbindet (${s} s)`,
  vezDe: (nome) => `${nome} ist dran…`,
  fimDeJogo: 'Spielende',
  suaVez: 'Du bist dran!',
  pecas: (n) => plural(n, 'Stein', 'Steine'),
  monte: (n) => `Talon: ${n}`,
  desconectado: ' (getrennt)',

  esquerda: 'Links',
  direita: 'Rechts',
  paraCima: 'Nach oben',
  paraBaixo: 'Nach unten',
  horizontal: 'Waagerecht',
  vertical: 'Senkrecht',
  escolhaPosicao: 'Wähle die Lage',
  escolhaPonta: 'Wähle das Ende',
  arrasteTitle: 'Auf den Tisch ziehen oder doppelklicken',
  bati: 'Fertig! 🎉',
  arrasteHint: 'Ziehe den Stein an ein Ende des Tisches oder doppelklicke, um zu spielen.',

  comprar: 'Ziehen',
  passar: 'Passen',
  voltarJogada: '↶ Zurück',
  voltarJogadaTitle: 'Macht deinen letzten Zug rückgängig (und die Antwort des Computers)',
  som: '🎚 Klang',
  somTitle: 'Intervalle, Artikulation, Klangfarbe und Tempo',
  ajustesSom: 'Klangeinstellungen',
  silenciar: 'Noten stumm schalten',
  ativar: 'Noten einschalten',
  volume: 'Lautstärke',
  salvar: '💾 Speichern',
  salvarTitle: 'Speichert das Spiel, um später weiterzuspielen (Liste unter Gespeicherte Spiele im Menü)',
  sair: 'Beenden',

  intervalos: 'Intervalle',
  intervalosAria: 'Intervalle zwischen den Noten',
  modoPequenos: 'Prime–Quarte',
  modoPequenosHint: 'Prime, Sekunde, Terz und Quarte, aufwärts oder abwärts',
  modoGrandes: 'Quinte–Oktave',
  modoGrandesHint: 'Quinte, Sexte, Septime und Oktave, aufwärts oder abwärts',
  modoMisto: 'Gemischt',
  modoMistoHint: 'Mischt beide Intervallgruppen',
  articulacao: 'Artikulation',
  articulacaoAria: 'Artikulation der Noten',
  staccato: 'Staccato',
  staccatoHint: 'Kurze, abgesetzte Noten',
  desligado: 'Non legato',
  desligadoHint: 'Wenig gebundene Noten, mit einer kleinen Trennung',
  legato: 'Legato',
  legatoHint: 'Ganz gebundene Noten, die in die nächste übergehen',
  repetidasAria: 'Wiederholte Noten',
  notaRepetida: 'Wiederholte Note',
  notaRepetidaHint: 'Die wiederholte Note erklingt jedes Mal neu',
  notaLigada: 'Gebundene Note',
  notaLigadaHint: 'Die wiederholte Note klingt gebunden über alle Schläge weiter',
  timbre: 'Klangfarbe',
  timbreTitle: 'Instrumentenfamilie der Noten',
  timbreClarinete: 'Klarinette',
  timbreVioloncelo: 'Violoncello',
  timbreHarpa: 'Keltische Harfe',
  timbreOrgao: 'Pfeifenorgel',
  timbrePiano: 'Digitalpiano',
  timbreVoz: 'Stimme (Solmisation)',
  timbreMulti: 'Multitimbre',
  escala: 'Tonleiter',
  escalaTitle: 'Tonleiter ohne Vorzeichen oder mit Kreuzen oder Bs',
  natural: 'Ohne Vorzeichen',
  velocidade: 'Tempo',
  velocidadeTitle: 'Zeit zwischen den Noten beim Abspielen der Kette',
  velocidadeAria: 'Zeit zwischen den Noten, in Sekunden',

  pausar: 'Pause',
  pausarTitle: 'Pause (Leertaste)',
  continuar: 'Fortsetzen',
  continuarTitle: 'Fortsetzen (Leertaste)',
  tocarMesa: 'Tisch abspielen',
  tocarMesaTitle: 'Den ganzen Tisch abspielen (Leertaste)',
  parar: 'Stopp',
  repetir: 'Letzten Abschnitt wiederholen',
  repetirTitle: 'Letzten Abschnitt wiederholen (Taste R)',
  loopLigar: 'Schleife einschalten',
  loopDesligar: 'Schleife ausschalten',
  loopTitle: 'Schleife: den ganzen Tisch oder den gespielten Abschnitt endlos wiederholen',
  loopLigadoTitle: 'Schleife an: der Abschnitt beginnt von selbst neu (klicken zum Ausschalten)',
  girarEsq: 'Tisch nach links drehen',
  girarEsqTitle: 'Tisch um 90° nach links drehen',
  girarDir: 'Tisch nach rechts drehen',
  girarDirTitle: 'Tisch um 90° nach rechts drehen',
  zoomMenos: 'Verkleinern',
  zoomMais: 'Vergrößern',
  tocarAteFinal: 'Von hier bis zum letzten Ende abspielen',
  tocarAteInicial: 'Von hier bis zum ersten Ende abspielen',
  mesaVazia: 'Der Tisch ist leer',
  pecaVirada: 'Verdeckter Stein',
  peca: (a, b) => `Stein ${a}-${b}`,

  salvarPrompt: 'Name des gespeicherten Spiels:',
  salvoOk: 'Spiel gespeichert. Zum erneuten Öffnen nutze „Gespeicherte Spiele“ im Menü.',
  salvarErro: 'Speichern nicht möglich: Der Browser hat keinen Platz mehr.',
  nomeSalvo: (data, hora) => `Spiel vom ${data} um ${hora}`,
  salvosTitulo: 'Gespeicherte Spiele',
  salvosVazio: (
    <>
      Noch keine gespeicherten Spiele. Tippe während eines Spiels gegen den Computer auf{' '}
      <strong>Speichern</strong>, um es aufzubewahren und später weiterzuspielen.
    </>
  ),
  terminado: 'Beendet',
  emAndamento: 'Läuft',
  pecasNaMesa: (n) => `${plural(n, 'Stein', 'Steine')} auf dem Tisch`,
  abrir: 'Öffnen',
  continuarSalvo: 'Weiterspielen',
  apagar: 'Löschen',
  apagarConfirma: (nome) => `„${nome}“ löschen? Das lässt sich nicht rückgängig machen.`,

  servidorAusente: (
    <>
      Der Mehrspieler-Server ist auf dieser Seite noch nicht veröffentlicht. Spiele gegen den
      Computer oder starte das Spiel lokal mit <code>npm run server</code>.
    </>
  ),
  conectando: 'Verbinde mit dem Server…',
  criarSala: 'Raum erstellen',
  criarSalaHint: 'Du bekommst einen Code, den du mit Freunden teilen kannst.',
  entrarSala: 'Einem Raum beitreten',
  codigo: 'CODE',
  entrar: 'Beitreten',
  voltarMenuSeta: '← Zurück zum Menü',
  salaEspera: 'Warteraum',
  cliqueCopiar: 'Zum Kopieren klicken',
  copiado: 'Kopiert! ✓',
  aguardandoJogadores: (n) => `warte auf Spieler… (${n}/4)`,
  aguardandoMais: 'Warte auf weitere Spieler…',
  iniciarPartida: 'Spiel starten',
  aguardandoAnfitriao: 'Warte darauf, dass der Gastgeber das Spiel startet…',
  sairSala: 'Raum verlassen',

  praticarTitulo: 'So übst du mit dem Solfège-Domino',
  praticarSubtitulo: 'Ein Spiel und ein Werkzeug zum Üben der Solmisation',
  praticarCorpo: (
    <>
      <ol>
        <li>
          <strong>Spiele mit oder ohne Klang.</strong> Um das Gehör zu trainieren, lass den Klang
          an; um das Lesen zu trainieren und Domino zu spielen, tippe auf 🔊, um die Noten stumm
          zu schalten.
        </li>
        <li>
          <strong>Singe.</strong> Wenn das Spiel gespielt ist, singe die Noten auf dem Tisch mit
          ihren Silben.
        </li>
        <li>
          <strong>Prüfe.</strong> Spiele mit eingeschaltetem Klang den Tisch mit{' '}
          <strong>▶</strong> ab. Vergleiche deinen Gesang mit dem, was das Spiel spielt.
        </li>
        <li>
          <strong>Wiederhole schwierige Abschnitte.</strong> Mit <strong>◀◀</strong> hörst du
          den zuletzt gewählten Abschnitt noch einmal. Mit den Pfeilen auf den Steinen spielst
          du ab jeder beliebigen Stelle.
        </li>
        <li>
          <strong>Ohne Ende wiederholen mit der Schleife.</strong>
          <ul>
            <li>Tippe auf <strong>∞</strong>, um die Schleife einzuschalten (sie wird golden).</li>
            <li>Für den ganzen Tisch tippe auf <strong>▶</strong>.</li>
            <li>Um von einem Stein bis zum Ende zu spielen, tippe auf den Pfeil dieses Steins.</li>
            <li>Um nur zwischen zwei Steinen zu spielen, tippe auf den Pfeil des Steins, an dem der Abschnitt beginnt, und während er spielt auf den Pfeil des Steins, an dem er endet. Beide bekommen einen goldenen Rahmen.</li>
            <li>Der Abschnitt beginnt nach 1 Sekunde Stille von selbst wieder. Zum Anhalten tippe auf <strong>⏹</strong> oder schalte <strong>∞</strong> aus.</li>
          </ul>
        </li>
        <li>
          <strong>Stelle den Klang ein.</strong> Wähle unter <strong>Klang</strong> die{' '}
          <strong>Intervalle</strong>, die <strong>Artikulation</strong>,{' '}
          <strong>Wiederholte Note</strong> oder <strong>Gebundene Note</strong>, die{' '}
          <strong>Klangfarbe</strong>, die <strong>Tonleiter</strong> und das{' '}
          <strong>Tempo</strong>.
        </li>
      </ol>

      <h3>Tipps</h3>
      <p>
        Beginne mit der Tonleiter <strong>Ohne Vorzeichen</strong>, im Modus{' '}
        <strong>Prime–Quarte</strong> und mit langsamem Tempo; wechsle dann zu{' '}
        <strong>Quinte–Oktave</strong> oder <strong>Gemischt</strong> und verkürze die Zeit
        zwischen den Noten. Die Klangfarbe <strong>Stimme</strong> singt die Notennamen, das
        hilft, die Aussprache zu prüfen.
      </p>
      <p>
        Wenn die Tonleiter ohne Vorzeichen sicher sitzt, probiere die Tonleitern mit Kreuzen und
        mit Bs unter <strong>Klang → Tonleiter</strong> und erhöhe nach und nach die Zahl der
        Vorzeichen.
      </p>
      <p>
        Mit der Option <strong>Gebundene Note</strong> klingen wiederholte Noten wie eine
        einzige, und die Einheiten des melodischen Verlaufs, die Phrasen, sind leichter zu
        erkennen.
      </p>

      <h3>Tasten am Computer</h3>
      <ul>
        <li>
          <strong>Leertaste:</strong> wenn nichts läuft, spielt sie den ganzen Tisch von einem
          Ende zum anderen; beim Abspielen pausiert sie; in der Pause geht es dort weiter, wo es
          aufgehört hat.
        </li>
        <li>
          <strong>R:</strong> wiederholt den zuletzt gespielten Abschnitt von vorn, nach 1
          Sekunde Stille (wie die Schaltfläche <strong>◀◀</strong>).
        </li>
      </ul>
    </>
  ),

  historiaTitulo: 'Eine kurze Geschichte',
  historiaCorpo: (
    <>
      <h3>Das Domino</h3>
      <p>
        Die ältesten dominoähnlichen Steine stammen aus <strong>China</strong>, wo sie um das 12.
        Jahrhundert, zur Zeit der Song-Dynastie, belegt sind. Sie waren mit den Würfeln verwandt:
        Jeder Stein zeigte das Ergebnis zweier zusammen geworfener Würfel.
      </p>
      <p>
        Das Domino, wie wir es heute kennen, mit dem leeren Feld und den 28 Kombinationen von 0
        bis 6, erscheint im <strong>Italien</strong> des 18. Jahrhunderts, in Städten wie Venedig
        und Neapel. Von dort verbreitete es sich nach Frankreich und ins übrige Europa und kam
        allem Anschein nach mit den Portugiesen nach Brasilien. Heute wird es dort auf Plätzen,
        in Bars und an Familientischen im ganzen Land gespielt.
      </p>

      <h3>Die Noten</h3>
      <p>
        Die Namen der Noten entstanden um das Jahr <strong>1025</strong> mit dem italienischen
        Mönch <strong>Guido von Arezzo</strong>. Um Sängern das saubere Singen beizubringen,
        nutzte er einen Hymnus an Johannes den Täufer, in dem jeder Vers einen Ton höher begann
        als der vorige. Die erste Silbe jedes Verses wurde zum Namen eines Tons:{' '}
        <em>Ut, Re, Mi, Fa, Sol, La</em>.
      </p>
      <p>
        Das <em>Si</em> kam später, aus den Anfangsbuchstaben von <em>Sancte Ioannes</em>{' '}
        (heiliger Johannes), den letzten Worten des Hymnus. Und das schwer zu singende{' '}
        <em>Ut</em> wurde im 17. Jahrhundert durch <em>Do</em> ersetzt. Die Noten mit ihren
        Namen zu singen nennt man <strong>Solmisation</strong> (Solfège).
      </p>

      <h3>Wissenswertes</h3>
      <ul>
        <li>
          Das traditionelle Domino hat 7 Werte (0 bis 6), und die Tonleiter hat 7 Töne (Do bis
          Si). Deshalb passen die 28 Steine genau zu den Noten: Jede Zahl wurde zu einer Note.
        </li>
        <li>
          Eine Erklärung für den Namen „Domino“ ist ein schwarzer Kapuzenumhang aus dem Karneval
          von Venedig, der an die schwarzen Steine mit weißen Punkten erinnerte.
        </li>
        <li>
          In Brasilien heißt der Stein mit zwei gleichen Seiten <em>carroça</em> (Karren). Auf
          Deutsch ist es der <em>Pasch</em>.
        </li>
      </ul>
    </>
  ),
};
