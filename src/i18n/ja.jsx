// 日本語。pt.jsx と同じキー。牌の音名は Dó, Ré, Mi… のまま。

export default {
  titulo: 'ミュージカル・ドミノ',
  subtitulo: 'ソルフェージュ・ドミノ',
  notasHint: '牌には 7 つの音を使います：Dó、Ré、Mi、Fá、Sol、Lá、Si。',
  idioma: '言語',
  seuNome: 'あなたの名前',
  nomePlaceholder: '何と呼べばいいですか？',
  contraComputador: 'コンピューターと対戦',
  jogar: 'プレイ',
  multiplayer: 'オンライン対戦',
  multiHint: '2〜4 人 — ルームを作ってコードを共有しましょう。',
  entrarLobby: 'ロビーへ',
  digiteNome: '名前を入力して始めましょう。',
  historiaBtn: '📜 ゲームの歴史',
  praticarBtn: '🎼 練習のしかた',
  salvosBtn: '💾 保存したゲーム',
  visual: '見た目',
  visualColorido: 'カラフル',
  visualEscuro: 'ダーク',
  visualTitle: 'テーブルと牌の色',
  fechar: '閉じる',

  computador: 'コンピューター',
  voce: '（あなた）',
  empate: '手詰まり — 引き分け！',
  voceBateu: 'あがり！🎉',
  voceVenceuMenos: '手詰まり — 牌が少ないあなたの勝ち！🎉',
  bateu: (nome) => `${nome} があがりました。`,
  venceuMenos: (nome) => `手詰まり — 牌が少ない ${nome} の勝ち。`,
  semPecas: '牌なし',
  pecasNaMao: (n) => `手牌 ${n} 枚`,
  novoJogo: '新しいゲーム',
  aguardandoNovoJogo: 'ホストが新しいゲームを始めるのを待っています…',
  voltarMenu: 'メニューに戻る',
  pausado: (nome, s) => `⏸ 一時停止中 — ${nome} の再接続を待っています（${s} 秒）`,
  vezDe: (nome) => `${nome} の番…`,
  fimDeJogo: 'ゲーム終了',
  suaVez: 'あなたの番です！',
  pecas: (n) => `${n} 枚`,
  monte: (n) => `山：${n}`,
  desconectado: '（切断）',

  esquerda: '左',
  direita: '右',
  paraCima: '上へ',
  paraBaixo: '下へ',
  horizontal: '横',
  vertical: '縦',
  escolhaPosicao: '向きを選んでください',
  escolhaPonta: 'どちらの端かを選んでください',
  arrasteTitle: 'テーブルへドラッグするかダブルクリック',
  bati: 'あがり！🎉',
  arrasteHint: '牌をテーブルの端までドラッグするか、ダブルクリックで出します。',

  comprar: '引く',
  passar: 'パス',
  voltarJogada: '↶ 戻す',
  voltarJogadaTitle: '自分の最後の手（とコンピューターの応手）を取り消します',
  som: '🎚 サウンド',
  somTitle: '音程、アーティキュレーション、音色、速さ',
  ajustesSom: 'サウンド設定',
  silenciar: '音を消す',
  ativar: '音を出す',
  volume: '音量',
  salvar: '💾 保存',
  salvarTitle: 'あとで続けられるようにゲームを保存します（メニューの「保存したゲーム」に一覧）',
  sair: '終了',

  intervalos: '音程',
  intervalosAria: '音と音の間の音程',
  modoPequenos: '1〜4度',
  modoPequenosHint: '1度、2度、3度、4度の上行または下行',
  modoGrandes: '5〜8度',
  modoGrandesHint: '5度、6度、7度、8度の上行または下行',
  modoMisto: 'ミックス',
  modoMistoHint: '2つの音程グループを混ぜます',
  articulacao: 'アーティキュレーション',
  articulacaoAria: '音のアーティキュレーション',
  staccato: 'スタッカート',
  staccatoHint: '短く切った音',
  desligado: 'ノンレガート',
  desligadoHint: '少し間をあけた音',
  legato: 'レガート',
  legatoHint: '次の音へなめらかにつなげた音',
  repetidasAria: '同じ音の連続',
  notaRepetida: '反復音',
  notaRepetidaHint: '同じ音を毎回弾き直します',
  notaLigada: 'タイ',
  notaLigadaHint: '同じ音をつなげて、すべての拍のあいだ伸ばします',
  timbre: '音色',
  timbreTitle: '音を鳴らす楽器',
  timbreClarinete: 'クラリネット',
  timbreVioloncelo: 'チェロ',
  timbreHarpa: 'ケルティック・ハープ',
  timbreOrgao: 'パイプオルガン',
  timbrePiano: 'デジタルピアノ',
  timbreVoz: '声（ソルフェージュ）',
  timbreMulti: 'マルチ音色',
  escala: '音階',
  escalaTitle: 'ナチュラル、またはシャープかフラットのついた音階',
  natural: 'ナチュラル',
  velocidade: '速さ',
  velocidadeTitle: 'チェーンを再生するときの音と音の間隔',
  velocidadeAria: '音と音の間隔（秒）',

  pausar: '一時停止',
  pausarTitle: '一時停止（スペース）',
  continuar: '再開',
  continuarTitle: '再開（スペース）',
  tocarMesa: 'テーブルを再生',
  tocarMesaTitle: 'テーブル全体を再生（スペース）',
  parar: '停止',
  repetir: '最後の部分をもう一度',
  repetirTitle: '最後の部分をもう一度（R キー）',
  loopLigar: 'ループをオン',
  loopDesligar: 'ループをオフ',
  loopTitle: 'ループ：テーブル全体または再生した部分を止まらずに繰り返します',
  loopLigadoTitle: 'ループ中：その部分が自動でまた始まります（クリックでオフ）',
  girarEsq: 'テーブルを左に回す',
  girarEsqTitle: 'テーブルを左に 90° 回す',
  girarDir: 'テーブルを右に回す',
  girarDirTitle: 'テーブルを右に 90° 回す',
  zoomMenos: '縮小',
  zoomMais: '拡大',
  tocarAteFinal: 'ここから最後の端まで再生',
  tocarAteInicial: 'ここから最初の端まで再生',
  mesaVazia: 'テーブルは空です',
  pecaVirada: '裏向きの牌',
  peca: (a, b) => `牌 ${a}-${b}`,

  salvarPrompt: '保存するゲームの名前：',
  salvoOk: 'ゲームを保存しました。もう一度開くには、メニューの「保存したゲーム」を使ってください。',
  salvarErro: '保存できません：ブラウザーの空き容量がありません。',
  nomeSalvo: (data, hora) => `${data} ${hora} のゲーム`,
  salvosTitulo: '保存したゲーム',
  salvosVazio: (
    <>
      保存したゲームはまだありません。コンピューターとの対戦中に<strong>保存</strong>
      をタップすると、ゲームを保存してあとで続けられます。
    </>
  ),
  terminado: '終了',
  emAndamento: '進行中',
  pecasNaMesa: (n) => `テーブルに ${n} 枚`,
  abrir: '開く',
  continuarSalvo: '続ける',
  apagar: '削除',
  apagarConfirma: (nome) => `「${nome}」を削除しますか？元に戻せません。`,

  servidorAusente: (
    <>
      このサイトにはまだオンライン対戦サーバーが公開されていません。コンピューターと対戦するか、
      <code>npm run server</code> でローカルに起動してください。
    </>
  ),
  conectando: 'サーバーに接続中…',
  criarSala: 'ルームを作る',
  criarSalaHint: '友だちと共有するコードがもらえます。',
  entrarSala: 'ルームに入る',
  codigo: 'コード',
  entrar: '入る',
  voltarMenuSeta: '← メニューに戻る',
  salaEspera: '待合室',
  cliqueCopiar: 'クリックでコピー',
  copiado: 'コピーしました！✓',
  aguardandoJogadores: (n) => `プレイヤーを待っています…（${n}/4）`,
  aguardandoMais: 'ほかのプレイヤーを待っています…',
  iniciarPartida: 'ゲーム開始',
  aguardandoAnfitriao: 'ホストがゲームを始めるのを待っています…',
  sairSala: 'ルームを出る',

  praticarTitulo: 'ソルフェージュ・ドミノでの練習のしかた',
  praticarSubtitulo: 'ソルフェージュを練習するためのゲームとツール',
  praticarCorpo: (
    <>
      <ol>
        <li>
          <strong>音ありでも音なしでも遊べます。</strong>耳を鍛えるなら音をオンに。読譜を鍛えて
          ドミノを楽しむなら、🔊 をタップして音を消します。
        </li>
        <li>
          <strong>階名で歌う。</strong>ゲームが終わったら、テーブルの音を階名で歌いましょう。
        </li>
        <li>
          <strong>確かめる。</strong>音をオンにして <strong>▶</strong> でテーブルを再生し、
          自分の歌とゲームの演奏を比べます。
        </li>
        <li>
          <strong>難しいところを繰り返す。</strong><strong>◀◀</strong> で最後に選んだ部分を
          もう一度聞けます。牌の上の矢印を使えば、好きなところから再生できます。
        </li>
        <li>
          <strong>ループで止めずに繰り返す.</strong>
          <ul>
            <li><strong>∞</strong> を押してループをオンにします（金色になります）。</li>
            <li>テーブル全体なら <strong>▶</strong> を押します。</li>
            <li>牌から端までなら、その牌の矢印を押します。</li>
            <li>2 枚の牌の間だけなら、始まりの牌の矢印を押し、再生中に終わりの牌の矢印を押します。2 枚に金色の枠が付きます。</li>
            <li>その部分は 1 秒の無音のあと自動的に最初から繰り返されます。止めるには <strong>⏹</strong> を押すか、<strong>∞</strong> をオフにします。</li>
          </ul>
        </li>
        <li>
          <strong>音を調整する。</strong><strong>サウンド</strong>ボタンで、
          <strong>音程</strong>、<strong>アーティキュレーション</strong>、
          <strong>反復音</strong>か<strong>タイ</strong>、<strong>音色</strong>、
          <strong>音階</strong>、<strong>速さ</strong>を選びます。
        </li>
      </ol>

      <h3>ヒント</h3>
      <p>
        まずは<strong>ナチュラル</strong>の音階、<strong>1〜4度</strong>のモード、ゆっくりした
        速さで始めましょう。慣れたら<strong>5〜8度</strong>や<strong>ミックス</strong>に進み、
        音の間隔を短くします。<strong>声</strong>の音色は音名を歌うので、発音の確認に役立ちます。
      </p>
      <p>
        ナチュラルの音階が確実になったら、<strong>サウンド → 音階</strong>でシャープや
        フラットのついた音階に挑戦し、少しずつ記号の数を増やしましょう。
      </p>
      <p>
        <strong>タイ</strong>を選ぶと、同じ音の連続がひとつの音として鳴り、旋律の流れの単位、
        つまりフレーズが聞き取りやすくなります。
      </p>

      <h3>パソコンのキー</h3>
      <ul>
        <li>
          <strong>スペース：</strong>何も鳴っていないときはテーブル全体を端から端まで再生し、
          再生中は一時停止、一時停止中は止まったところから再開します。
        </li>
        <li>
          <strong>R：</strong>1 秒の無音のあと、最後に再生した部分を最初から繰り返します
          （<strong>◀◀</strong> ボタンと同じ）。
        </li>
      </ul>
    </>
  ),

  historiaTitulo: '小さな歴史',
  historiaCorpo: (
    <>
      <h3>ドミノ</h3>
      <p>
        ドミノに似た最も古い牌は<strong>中国</strong>から来ており、12 世紀ごろ、宋の時代の記録
        があります。サイコロの仲間で、それぞれの牌は 2 つのサイコロを同時に振った結果を表して
        いました。
      </p>
      <p>
        白い面と 0 から 6 までの 28 通りの組み合わせをもつ、今日のようなドミノは、18 世紀の
        <strong>イタリア</strong>、ヴェネツィアやナポリなどの町に現れました。そこからフランスや
        ヨーロッパ各地に広まり、ポルトガル人とともにブラジルへ伝わったとされます。今ではブラジル
        の北から南まで、広場やバー、家族の食卓で遊ばれています。
      </p>

      <h3>音の名前</h3>
      <p>
        音の名前は <strong>1025</strong> 年ごろ、イタリアの修道士
        <strong>グイード・ダレッツォ</strong>によって生まれました。歌い手に正しい音程を教える
        ため、彼は洗礼者聖ヨハネへの賛歌を使いました。その賛歌では、各行が前の行より 1 音高く
        始まります。各行の最初の音節が音の名前になりました：<em>Ut、Re、Mi、Fa、Sol、La</em>。
      </p>
      <p>
        <em>Si</em> はあとから加わり、賛歌の最後の言葉 <em>Sancte Ioannes</em>（聖ヨハネ）の
        頭文字から取られました。歌いにくい <em>Ut</em> は 17 世紀に <em>Do</em> に替えられ
        ました。音を名前で歌うことを<strong>ソルフェージュ</strong>と呼びます。
      </p>

      <h3>豆知識</h3>
      <ul>
        <li>
          伝統的なドミノには 7 つの値（0 から 6）があり、音階にも 7 つの音（Do から Si）が
          あります。だからゲームの 28 枚の牌はぴったり音に当てはまります。それぞれの数が音に
          なったのです。
        </li>
        <li>
          「ドミノ」という名前の由来のひとつは、ヴェネツィアのカーニバルで着られた黒いフード付き
          マントで、白い点のある黒い牌を思わせたからだといわれます。
        </li>
        <li>
          ブラジルでは、両側が同じ牌を <em>carroça</em>（荷車）と呼びます。英語では{' '}
          <em>double</em>（ダブル）です。
        </li>
      </ul>
    </>
  ),
};
