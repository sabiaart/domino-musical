// Français. Mêmes clés que pt.jsx. Les noms des notes restent Dó, Ré, Mi…

const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

export default {
  titulo: 'Domino musical',
  subtitulo: 'Domino du solfège',
  notasHint: 'Les dominos utilisent les 7 notes : Dó, Ré, Mi, Fá, Sol, Lá, Si.',
  idioma: 'Langue',
  seuNome: 'Votre nom',
  nomePlaceholder: 'Comment voulez-vous être appelé ?',
  contraComputador: "Contre l'ordinateur",
  jogar: 'Jouer',
  multiplayer: 'Multijoueur en ligne',
  multiHint: 'De 2 à 4 joueurs — créez une salle et partagez le code.',
  entrarLobby: 'Entrer dans le salon',
  digiteNome: 'Saisissez votre nom pour commencer.',
  historiaBtn: '📜 Histoire du jeu',
  praticarBtn: '🎼 Comment pratiquer',
  salvosBtn: '💾 Parties sauvegardées',
  visual: 'Apparence',
  visualColorido: 'Coloré',
  visualEscuro: 'Sombre',
  visualTitle: 'Couleurs de la table et des dominos',
  fechar: 'Fermer',

  computador: 'Ordinateur',
  voce: ' (vous)',
  empate: 'Jeu bloqué — égalité !',
  voceBateu: 'Vous avez fait domino ! 🎉',
  voceVenceuMenos: 'Jeu bloqué — vous gagnez avec moins de dominos ! 🎉',
  bateu: (nome) => `${nome} a fait domino.`,
  venceuMenos: (nome) => `Jeu bloqué — ${nome} gagne avec moins de dominos.`,
  semPecas: 'aucun domino',
  pecasNaMao: (n) => `${plural(n, 'domino', 'dominos')} en main`,
  novoJogo: 'Nouvelle partie',
  aguardandoNovoJogo: "En attente que l'hôte lance une nouvelle partie…",
  voltarMenu: 'Retour au menu',
  pausado: (nome, s) => `⏸ Partie en pause — en attente de la reconnexion de ${nome} (${s} s)`,
  vezDe: (nome) => `Au tour de ${nome}…`,
  fimDeJogo: 'Fin de partie',
  suaVez: 'À vous !',
  pecas: (n) => plural(n, 'domino', 'dominos'),
  monte: (n) => `Pioche : ${n}`,
  desconectado: ' (déconnecté)',

  esquerda: 'Gauche',
  direita: 'Droite',
  paraCima: 'Vers le haut',
  paraBaixo: 'Vers le bas',
  horizontal: 'Horizontal',
  vertical: 'Vertical',
  escolhaPosicao: 'Choisissez la position',
  escolhaPonta: "Choisissez l'extrémité",
  arrasteTitle: 'Faites glisser sur la table ou double-cliquez',
  bati: "J'ai fait domino ! 🎉",
  arrasteHint: "Faites glisser le domino jusqu'à une extrémité de la table ou double-cliquez pour jouer.",

  comprar: 'Piocher',
  passar: 'Passer',
  voltarJogada: '↶ Annuler',
  voltarJogadaTitle: "Annule votre dernier coup (et la réponse de l'ordinateur)",
  som: '🎚 Son',
  somTitle: 'Intervalles, articulation, timbre et vitesse',
  ajustesSom: 'Réglages du son',
  silenciar: 'Couper les notes',
  ativar: 'Activer les notes',
  volume: 'Volume',
  salvar: '💾 Sauvegarder',
  salvarTitle: 'Garde la partie pour la reprendre plus tard (liste dans Parties sauvegardées, au menu)',
  sair: 'Quitter',

  intervalos: 'Intervalles',
  intervalosAria: 'Intervalles entre les notes',
  modoPequenos: '1re–4te',
  modoPequenosHint: 'Intervalles d’unisson, de seconde, de tierce et de quarte, ascendants ou descendants',
  modoGrandes: '5te–8ve',
  modoGrandesHint: 'Intervalles de quinte, de sixte, de septième et d’octave, ascendants ou descendants',
  modoMisto: 'Mixte',
  modoMistoHint: 'Mélange les deux groupes d’intervalles',
  articulacao: 'Articulation',
  articulacaoAria: 'Articulation des notes',
  staccato: 'Staccato',
  staccatoHint: 'Notes courtes et détachées',
  desligado: 'Détaché',
  desligadoHint: 'Notes peu liées, avec une petite séparation',
  legato: 'Legato',
  legatoHint: 'Notes entièrement liées, enchaînées à la suivante',
  repetidasAria: 'Notes répétées',
  notaRepetida: 'Note répétée',
  notaRepetidaHint: 'La note répétée sonne à nouveau à chaque fois',
  notaLigada: 'Note liée',
  notaLigadaHint: 'La note répétée continue de sonner, liée, sur tous les temps',
  timbre: 'Timbre',
  timbreTitle: 'Famille d’instruments des notes',
  timbreClarinete: 'Clarinette',
  timbreVioloncelo: 'Violoncelle',
  timbreHarpa: 'Harpe celtique',
  timbreOrgao: 'Orgue à tuyaux',
  timbrePiano: 'Piano numérique',
  timbreVoz: 'Voix (solfège)',
  timbreMulti: 'Multitimbre',
  escala: 'Gamme',
  escalaTitle: 'Gamme naturelle ou avec dièses ou bémols',
  natural: 'Naturelle',
  velocidade: 'Vitesse',
  velocidadeTitle: 'Temps entre les notes quand la chaîne est jouée',
  velocidadeAria: 'Temps entre les notes, en secondes',

  pausar: 'Pause',
  pausarTitle: 'Pause (Espace)',
  continuar: 'Reprendre',
  continuarTitle: 'Reprendre (Espace)',
  tocarMesa: 'Jouer la table',
  tocarMesaTitle: 'Jouer toute la table (Espace)',
  parar: 'Arrêter',
  repetir: 'Répéter le dernier passage',
  repetirTitle: 'Répéter le dernier passage (touche R)',
  loopLigar: 'Activer la boucle',
  loopDesligar: 'Désactiver la boucle',
  loopTitle: 'Boucle : répéter sans fin toute la table ou le passage joué',
  loopLigadoTitle: 'Boucle activée : le passage recommence tout seul (cliquez pour désactiver)',
  girarEsq: 'Tourner la table vers la gauche',
  girarEsqTitle: 'Tourner la table de 90° vers la gauche',
  girarDir: 'Tourner la table vers la droite',
  girarDirTitle: 'Tourner la table de 90° vers la droite',
  zoomMenos: 'Dézoomer',
  zoomMais: 'Zoomer',
  tocarAteFinal: "Jouer d'ici jusqu'à l'extrémité finale",
  tocarAteInicial: "Jouer d'ici jusqu'à l'extrémité initiale",
  mesaVazia: 'La table est vide',
  pecaVirada: 'Domino retourné',
  peca: (a, b) => `Domino ${a}-${b}`,

  salvarPrompt: 'Nom de la partie sauvegardée :',
  salvoOk: 'Partie sauvegardée. Pour la rouvrir, utilisez « Parties sauvegardées » dans le menu.',
  salvarErro: "Impossible de sauvegarder : le navigateur n'a plus d'espace.",
  nomeSalvo: (data, hora) => `Partie du ${data} à ${hora}`,
  salvosTitulo: 'Parties sauvegardées',
  salvosVazio: (
    <>
      Aucune partie sauvegardée pour l’instant. Pendant une partie contre l’ordinateur,
      touchez <strong>Sauvegarder</strong> pour la garder et la reprendre plus tard.
    </>
  ),
  terminado: 'Terminée',
  emAndamento: 'En cours',
  pecasNaMesa: (n) => `${plural(n, 'domino', 'dominos')} sur la table`,
  abrir: 'Ouvrir',
  continuarSalvo: 'Reprendre',
  apagar: 'Supprimer',
  apagarConfirma: (nome) => `Supprimer « ${nome} » ? Impossible d’annuler.`,

  servidorAusente: (
    <>
      Le serveur multijoueur n’est pas encore publié sur ce site. Jouez contre l’ordinateur, ou
      lancez le jeu en local avec <code>npm run server</code>.
    </>
  ),
  conectando: 'Connexion au serveur…',
  criarSala: 'Créer une salle',
  criarSalaHint: 'Vous recevez un code à partager avec vos amis.',
  entrarSala: 'Rejoindre une salle',
  codigo: 'CODE',
  entrar: 'Entrer',
  voltarMenuSeta: '← Retour au menu',
  salaEspera: "Salle d'attente",
  cliqueCopiar: 'Cliquez pour copier',
  copiado: 'Copié ! ✓',
  aguardandoJogadores: (n) => `en attente de joueurs… (${n}/4)`,
  aguardandoMais: "En attente d'autres joueurs…",
  iniciarPartida: 'Lancer la partie',
  aguardandoAnfitriao: "En attente que l'hôte lance la partie…",
  sairSala: 'Quitter la salle',

  praticarTitulo: 'Comment pratiquer avec le Domino du solfège',
  praticarSubtitulo: 'Un jeu et un outil pour pratiquer le solfège',
  praticarCorpo: (
    <>
      <ol>
        <li>
          <strong>Jouez avec ou sans son.</strong> Pour entraîner l’oreille, laissez le son
          activé ; pour entraîner la lecture et jouer aux dominos, touchez 🔊 pour couper les
          notes.
        </li>
        <li>
          <strong>Solfiez.</strong> Une fois la partie jouée, solfiez les notes de la table.
        </li>
        <li>
          <strong>Vérifiez.</strong> Son activé, jouez la table avec <strong>▶</strong>.
          Comparez votre solfège avec ce que joue le jeu.
        </li>
        <li>
          <strong>Répétez les passages difficiles.</strong> Utilisez <strong>◀◀</strong> pour
          réentendre le dernier passage sélectionné. Utilisez les flèches sur les dominos pour
          jouer à partir de n’importe quel point.
        </li>
        <li>
          <strong>Répétez sans arrêt avec la boucle.</strong>
          <ul>
            <li>Touchez <strong>∞</strong> pour activer la boucle (il devient doré).</li>
            <li>Pour toute la table, touchez <strong>▶</strong>.</li>
            <li>Pour jouer d’un domino jusqu’au bout, touchez la flèche de ce domino.</li>
            <li>Pour jouer seulement entre deux dominos, touchez la flèche du domino où le passage commence puis, pendant qu’il joue, celle du domino où il finit. Les deux reçoivent un contour doré.</li>
            <li>Le passage recommence tout seul après 1 seconde de silence. Pour arrêter, touchez <strong>⏹</strong> ou désactivez <strong>∞</strong>.</li>
          </ul>
        </li>
        <li>
          <strong>Réglez le son.</strong> Dans le bouton <strong>Son</strong>, choisissez les{' '}
          <strong>Intervalles</strong>, l’<strong>Articulation</strong>,{' '}
          <strong>Note répétée</strong> ou <strong>Note liée</strong>, le{' '}
          <strong>Timbre</strong>, la <strong>Gamme</strong> et la <strong>Vitesse</strong>.
        </li>
      </ol>

      <h3>Conseils</h3>
      <p>
        Commencez par la gamme <strong>Naturelle</strong>, en mode <strong>1re–4te</strong> et à
        une vitesse plus lente ; passez ensuite à <strong>5te–8ve</strong> ou{' '}
        <strong>Mixte</strong> et réduisez le temps entre les notes. Le timbre{' '}
        <strong>Voix</strong> chante le nom des notes, ce qui aide à vérifier la prononciation.
      </p>
      <p>
        Quand la gamme naturelle est assurée, essayez les gammes avec dièses et avec bémols dans{' '}
        <strong>Son → Gamme</strong>, en augmentant peu à peu le nombre d’altérations.
      </p>
      <p>
        Avec l’option <strong>Note liée</strong>, les notes répétées sonnent comme une seule, et
        il devient plus facile de percevoir les unités du discours mélodique : les phrases.
      </p>

      <h3>Touches de l’ordinateur</h3>
      <ul>
        <li>
          <strong>Espace :</strong> quand rien ne joue, joue toute la table d’une extrémité à
          l’autre ; pendant la lecture, met en pause ; en pause, reprend là où elle s’était
          arrêtée.
        </li>
        <li>
          <strong>R :</strong> répète depuis le début le dernier passage joué, après 1 seconde
          de silence (comme le bouton <strong>◀◀</strong>).
        </li>
      </ul>
    </>
  ),

  historiaTitulo: 'Une brève histoire',
  historiaCorpo: (
    <>
      <h3>Le domino</h3>
      <p>
        Les plus anciennes pièces ressemblant aux dominos viennent de <strong>Chine</strong>, où
        on en trouve des traces vers le XIIᵉ siècle, sous la dynastie Song. Elles étaient
        cousines des dés : chaque pièce montrait le résultat de deux dés lancés ensemble.
      </p>
      <p>
        Le domino tel que nous le connaissons, avec le blanc et les 28 combinaisons de 0 à 6,
        apparaît dans l’<strong>Italie</strong> du XVIIIᵉ siècle, dans des villes comme Venise
        et Naples. De là, il s’est répandu en France et dans le reste de l’Europe et, semble-t-il,
        est arrivé au Brésil avec les Portugais. Aujourd’hui on y joue sur les places, dans les
        bars et autour des tables de famille, du nord au sud du pays.
      </p>

      <h3>Les notes de musique</h3>
      <p>
        Les noms des notes sont nés vers l’an <strong>1025</strong>, avec le moine italien{' '}
        <strong>Guido d’Arezzo</strong>. Pour apprendre aux chanteurs à chanter juste, il utilisa
        un hymne à saint Jean-Baptiste dont chaque vers commençait une note plus haut que le
        précédent. La première syllabe de chaque vers devint le nom d’une note :{' '}
        <em>Ut, Ré, Mi, Fa, Sol, La</em>.
      </p>
      <p>
        Le <em>Si</em> est venu plus tard, des initiales de <em>Sancte Ioannes</em> (saint Jean),
        les derniers mots de l’hymne. Et l’<em>Ut</em>, difficile à chanter, a été remplacé par{' '}
        <em>Do</em> au XVIIᵉ siècle. Chanter les notes par leur nom, c’est ce qu’on appelle le{' '}
        <strong>solfège</strong>.
      </p>

      <h3>Curiosités</h3>
      <ul>
        <li>
          Le domino traditionnel a 7 valeurs (de 0 à 6), et la gamme a 7 notes (de Do à Si).
          C’est pourquoi les 28 dominos du jeu correspondent parfaitement aux notes : chaque
          nombre est devenu une note.
        </li>
        <li>
          Une des explications du nom « domino » est une cape noire à capuchon portée au
          carnaval de Venise, qui rappelait les pièces noires à points blancs.
        </li>
        <li>
          Au Brésil, le domino aux deux côtés égaux s’appelle <em>carroça</em> (charrette). En
          français, c’est le <em>double</em>.
        </li>
      </ul>
    </>
  ),
};
