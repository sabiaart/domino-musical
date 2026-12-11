// Español. Mismas claves que pt.jsx. Los nombres de las notas siguen Dó, Ré, Mi…

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

export default {
  titulo: 'Dominó Musical',
  subtitulo: 'Dominó de Solfeo',
  notasHint: 'Las fichas usan las 7 notas: Dó, Ré, Mi, Fá, Sol, Lá, Si.',
  idioma: 'Idioma',
  seuNome: 'Tu nombre',
  nomePlaceholder: '¿Cómo quieres que te llamen?',
  contraComputador: 'Contra la computadora',
  jogar: 'Jugar',
  multiplayer: 'Multijugador en línea',
  multiHint: 'De 2 a 4 jugadores — crea una sala y comparte el código.',
  entrarLobby: 'Entrar al lobby',
  digiteNome: 'Escribe tu nombre para empezar.',
  historiaBtn: '📜 Historia del juego',
  praticarBtn: '🎼 Cómo practicar',
  salvosBtn: '💾 Partidas guardadas',
  visual: 'Aspecto',
  visualColorido: 'Colorido',
  visualEscuro: 'Oscuro',
  visualTitle: 'Colores de la mesa y de las fichas',
  fechar: 'Cerrar',

  computador: 'Computadora',
  voce: ' (tú)',
  empate: 'Juego cerrado — ¡empate!',
  voceBateu: '¡Dominaste! 🎉',
  voceVenceuMenos: 'Juego cerrado — ¡ganaste con menos fichas! 🎉',
  bateu: (nome) => `${nome} dominó.`,
  venceuMenos: (nome) => `Juego cerrado — ${nome} ganó con menos fichas.`,
  semPecas: 'sin fichas',
  pecasNaMao: (n) => `${plural(n, 'ficha', 'fichas')} en la mano`,
  novoJogo: 'Nuevo juego',
  aguardandoNovoJogo: 'Esperando a que el anfitrión inicie un nuevo juego…',
  voltarMenu: 'Volver al menú',
  pausado: (nome, s) => `⏸ Juego en pausa — esperando que ${nome} se reconecte (${s}s)`,
  vezDe: (nome) => `Turno de ${nome}…`,
  fimDeJogo: 'Fin del juego',
  suaVez: '¡Tu turno!',
  pecas: (n) => plural(n, 'ficha', 'fichas'),
  monte: (n) => `Pozo: ${n}`,
  desconectado: ' (desconectado)',

  esquerda: 'Izquierda',
  direita: 'Derecha',
  paraCima: 'Hacia arriba',
  paraBaixo: 'Hacia abajo',
  horizontal: 'Horizontal',
  vertical: 'Vertical',
  escolhaPosicao: 'Elige la posición',
  escolhaPonta: 'Elige el extremo',
  arrasteTitle: 'Arrastra a la mesa o haz doble clic',
  bati: '¡Dominé! 🎉',
  arrasteHint: 'Arrastra la ficha a un extremo de la mesa o haz doble clic para jugar.',

  comprar: 'Robar',
  passar: 'Pasar',
  voltarJogada: '↶ Deshacer',
  voltarJogadaTitle: 'Deshace tu última jugada (y la respuesta de la computadora)',
  som: '🎚 Sonido',
  somTitle: 'Intervalos, articulación, timbre y velocidad',
  ajustesSom: 'Ajustes de sonido',
  silenciar: 'Silenciar notas',
  ativar: 'Activar notas',
  volume: 'Volumen',
  salvar: '💾 Guardar',
  salvarTitle: 'Guarda el juego para seguir después (lista en Partidas guardadas, en el menú)',
  sair: 'Salir',

  intervalos: 'Intervalos',
  intervalosAria: 'Intervalos entre las notas',
  modoPequenos: '1ª–4ª',
  modoPequenosHint: 'Intervalos de 1ª, 2ª, 3ª y 4ª, subiendo o bajando',
  modoGrandes: '5ª–8ª',
  modoGrandesHint: 'Intervalos de 5ª, 6ª, 7ª y 8ª, subiendo o bajando',
  modoMisto: 'Mixto',
  modoMistoHint: 'Mezcla los dos grupos de intervalos',
  articulacao: 'Articulación',
  articulacaoAria: 'Articulación de las notas',
  staccato: 'Staccato',
  staccatoHint: 'Notas cortas y destacadas',
  desligado: 'Non legato',
  desligadoHint: 'Notas poco ligadas, con una pequeña separación',
  legato: 'Legato',
  legatoHint: 'Notas totalmente ligadas, unidas a la siguiente',
  repetidasAria: 'Notas repetidas',
  notaRepetida: 'Nota repetida',
  notaRepetidaHint: 'La nota repetida suena de nuevo cada vez',
  notaLigada: 'Nota ligada',
  notaLigadaHint: 'La nota repetida sigue sonando, ligada, durante todos los tiempos',
  timbre: 'Timbre',
  timbreTitle: 'Familia de instrumentos de las notas',
  timbreClarinete: 'Clarinete',
  timbreVioloncelo: 'Violonchelo',
  timbreHarpa: 'Arpa celta',
  timbreOrgao: 'Órgano de tubos',
  timbrePiano: 'Piano digital',
  timbreVoz: 'Voz (solfeo)',
  timbreMulti: 'Multitimbre',
  escala: 'Escala',
  escalaTitle: 'Escala natural o con sostenidos o bemoles',
  natural: 'Natural',
  velocidade: 'Velocidad',
  velocidadeTitle: 'Tiempo entre las notas al tocar la cadena',
  velocidadeAria: 'Tiempo entre las notas, en segundos',

  pausar: 'Pausar',
  pausarTitle: 'Pausar (Espacio)',
  continuar: 'Continuar',
  continuarTitle: 'Continuar (Espacio)',
  tocarMesa: 'Tocar la mesa',
  tocarMesaTitle: 'Tocar toda la mesa (Espacio)',
  parar: 'Detener',
  repetir: 'Repetir el último fragmento',
  repetirTitle: 'Repetir el último fragmento (tecla R)',
  loopLigar: 'Activar el bucle',
  loopDesligar: 'Desactivar el bucle',
  loopTitle: 'Bucle: repetir sin parar toda la mesa o el fragmento tocado',
  loopLigadoTitle: 'Bucle activado: el fragmento vuelve a empezar solo (clic para desactivar)',
  girarEsq: 'Girar la mesa a la izquierda',
  girarEsqTitle: 'Girar la mesa 90° a la izquierda',
  girarDir: 'Girar la mesa a la derecha',
  girarDirTitle: 'Girar la mesa 90° a la derecha',
  zoomMenos: 'Alejar',
  zoomMais: 'Acercar',
  tocarAteFinal: 'Tocar desde aquí hasta el extremo final',
  tocarAteInicial: 'Tocar desde aquí hasta el extremo inicial',
  mesaVazia: 'La mesa está vacía',
  pecaVirada: 'Ficha boca abajo',
  peca: (a, b) => `Ficha ${a}-${b}`,

  salvarPrompt: 'Nombre de la partida guardada:',
  salvoOk: 'Partida guardada. Para abrirla de nuevo, usa "Partidas guardadas" en el menú.',
  salvarErro: 'No se pudo guardar: el navegador no tiene espacio.',
  nomeSalvo: (data, hora) => `Partida del ${data} a las ${hora}`,
  salvosTitulo: 'Partidas guardadas',
  salvosVazio: (
    <>
      Todavía no hay partidas guardadas. Durante un juego contra la computadora, toca{' '}
      <strong>Guardar</strong> para guardarlo y seguir después.
    </>
  ),
  terminado: 'Terminada',
  emAndamento: 'En curso',
  pecasNaMesa: (n) => `${plural(n, 'ficha', 'fichas')} en la mesa`,
  abrir: 'Abrir',
  continuarSalvo: 'Continuar',
  apagar: 'Borrar',
  apagarConfirma: (nome) => `¿Borrar "${nome}"? No se puede deshacer.`,

  servidorAusente: (
    <>
      El servidor multijugador todavía no está publicado en este sitio. Juega contra la
      computadora, o ejecuta el juego localmente con <code>npm run server</code>.
    </>
  ),
  conectando: 'Conectando al servidor…',
  criarSala: 'Crear sala',
  criarSalaHint: 'Recibes un código para compartir con tus amigos.',
  entrarSala: 'Entrar en una sala',
  codigo: 'CÓDIGO',
  entrar: 'Entrar',
  voltarMenuSeta: '← Volver al menú',
  salaEspera: 'Sala de espera',
  cliqueCopiar: 'Haz clic para copiar',
  copiado: '¡Copiado! ✓',
  aguardandoJogadores: (n) => `esperando jugadores… (${n}/4)`,
  aguardandoMais: 'Esperando más jugadores…',
  iniciarPartida: 'Iniciar partida',
  aguardandoAnfitriao: 'Esperando a que el anfitrión inicie la partida…',
  sairSala: 'Salir de la sala',

  praticarTitulo: 'Cómo practicar con el Dominó de Solfeo',
  praticarSubtitulo: 'Un juego y una herramienta para practicar el solfeo',
  praticarCorpo: (
    <>
      <ol>
        <li>
          <strong>Juega con o sin sonido.</strong> Para entrenar el oído, deja el sonido
          activado; para entrenar la lectura y jugar al dominó, toca 🔊 para silenciar las
          notas.
        </li>
        <li>
          <strong>Solfea.</strong> Con el juego terminado, solfea las notas de la mesa.
        </li>
        <li>
          <strong>Comprueba.</strong> Con el sonido activado, toca la mesa con el{' '}
          <strong>▶</strong>. Compara tu solfeo con lo que toca el juego.
        </li>
        <li>
          <strong>Repite los fragmentos difíciles.</strong> Usa el <strong>◀◀</strong> para
          escuchar de nuevo el último fragmento seleccionado. Usa las flechas sobre las fichas
          para tocar desde cualquier punto.
        </li>
        <li>
          <strong>Repite sin parar con el loop.</strong>
          <ul>
            <li>Toca el <strong>∞</strong> para activar el loop (se vuelve dorado).</li>
            <li>Para la mesa entera, toca el <strong>▶</strong>.</li>
            <li>Para tocar de una ficha hasta el extremo, toca la flecha de esa ficha.</li>
            <li>Para tocar solo entre dos fichas, toca la flecha de la ficha donde empieza el fragmento y, mientras suena, la de la ficha donde termina. Las dos quedan con un contorno dorado.</li>
            <li>El fragmento vuelve a empezar solo tras 1 segundo de silencio. Para parar, toca el <strong>⏹</strong> o desactiva el <strong>∞</strong>.</li>
          </ul>
        </li>
        <li>
          <strong>Ajusta el sonido.</strong> En el botón <strong>Sonido</strong>, elige los{' '}
          <strong>Intervalos</strong>, la <strong>Articulación</strong>,{' '}
          <strong>Nota repetida</strong> o <strong>Nota ligada</strong>, el{' '}
          <strong>Timbre</strong>, la <strong>Escala</strong> y la <strong>Velocidad</strong>.
        </li>
      </ol>

      <h3>Consejos</h3>
      <p>
        Empieza con la escala <strong>Natural</strong>, en el modo <strong>1ª–4ª</strong> y a
        una velocidad más lenta; después pasa a <strong>5ª–8ª</strong> o{' '}
        <strong>Mixto</strong> y reduce el tiempo entre las notas. El timbre{' '}
        <strong>Voz</strong> canta el nombre de las notas, lo que ayuda a comprobar la
        pronunciación.
      </p>
      <p>
        Cuando la escala natural esté segura, prueba las escalas con sostenidos y con bemoles
        en <strong>Sonido → Escala</strong>, aumentando poco a poco el número de alteraciones.
      </p>
      <p>
        Con la opción <strong>Nota ligada</strong>, las notas repetidas suenan como una sola, y
        es más fácil percibir las unidades del discurso melódico: las frases.
      </p>

      <h3>Teclas en la computadora</h3>
      <ul>
        <li>
          <strong>Espacio:</strong> si no suena nada, toca toda la mesa de un extremo al otro;
          mientras suena, pausa; en pausa, continúa donde se detuvo.
        </li>
        <li>
          <strong>R:</strong> repite desde el principio el último fragmento tocado, tras 1
          segundo de silencio (lo mismo que el botón <strong>◀◀</strong>).
        </li>
      </ul>
    </>
  ),

  historiaTitulo: 'Una breve historia',
  historiaCorpo: (
    <>
      <h3>El dominó</h3>
      <p>
        Las piezas más antiguas parecidas al dominó vienen de <strong>China</strong>, donde hay
        registros de ellas hacia el siglo XII, en la época de la dinastía Song. Eran parientes
        de los dados: cada pieza mostraba el resultado de dos dados lanzados a la vez.
      </p>
      <p>
        El dominó tal como lo conocemos hoy, con la ficha blanca y las 28 combinaciones del 0
        al 6, aparece en la <strong>Italia</strong> del siglo XVIII, en ciudades como Venecia y
        Nápoles. De allí se extendió por Francia y el resto de Europa y, según parece, llegó a
        Brasil con los portugueses. Hoy se juega en plazas, bares y mesas familiares de norte a
        sur del país.
      </p>

      <h3>Las notas musicales</h3>
      <p>
        Los nombres de las notas nacieron hacia el año <strong>1025</strong>, con el monje
        italiano <strong>Guido d'Arezzo</strong>. Para enseñar a los cantores a afinar, usó un
        himno a San Juan Bautista en el que cada verso empezaba una nota más arriba que el
        anterior. La primera sílaba de cada verso se convirtió en el nombre de la nota:{' '}
        <em>Ut, Re, Mi, Fa, Sol, La</em>.
      </p>
      <p>
        El <em>Si</em> llegó después, de las iniciales de <em>Sancte Ioannes</em> (San Juan),
        las últimas palabras del himno. Y el <em>Ut</em>, difícil de cantar, se cambió por{' '}
        <em>Do</em> en el siglo XVII. Cantar las notas por su nombre es lo que llamamos{' '}
        <strong>solfeo</strong>.
      </p>

      <h3>Curiosidades</h3>
      <ul>
        <li>
          El dominó tradicional tiene 7 valores (del 0 al 6), y la escala tiene 7 notas (de Do
          a Si). Por eso las 28 fichas del juego encajan justo con las notas: cada número se
          convirtió en una nota.
        </li>
        <li>
          Una de las explicaciones del nombre "dominó" es una capa con capucha negra usada en
          el carnaval de Venecia, que recordaba las fichas negras con puntos blancos.
        </li>
        <li>
          En Brasil, la ficha con los dos lados iguales se llama <em>carroça</em> (carreta). En
          español es el <em>doble</em> o la <em>mula</em>.
        </li>
      </ul>
    </>
  ),
};
