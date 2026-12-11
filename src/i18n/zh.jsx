// 中文（简体）。与 pt.jsx 相同的键。骨牌上的音名保持 Dó, Ré, Mi…

export default {
  titulo: '音乐多米诺',
  subtitulo: '视唱多米诺',
  notasHint: '骨牌使用 7 个音：Dó、Ré、Mi、Fá、Sol、Lá、Si。',
  idioma: '语言',
  seuNome: '你的名字',
  nomePlaceholder: '想让大家怎么称呼你？',
  contraComputador: '对战电脑',
  jogar: '开始游戏',
  multiplayer: '在线多人',
  multiHint: '2 至 4 名玩家——创建房间并分享房间码。',
  entrarLobby: '进入大厅',
  digiteNome: '输入你的名字即可开始。',
  historiaBtn: '📜 游戏历史',
  praticarBtn: '🎼 练习方法',
  salvosBtn: '💾 已保存的游戏',
  visual: '外观',
  visualColorido: '彩色',
  visualEscuro: '深色',
  visualTitle: '桌面和骨牌的颜色',
  fechar: '关闭',

  computador: '电脑',
  voce: '（你）',
  empate: '死局——平局！',
  voceBateu: '你出完了！🎉',
  voceVenceuMenos: '死局——你以更少的牌获胜！🎉',
  bateu: (nome) => `${nome} 出完了。`,
  venceuMenos: (nome) => `死局——${nome} 以更少的牌获胜。`,
  semPecas: '没有牌',
  pecasNaMao: (n) => `手中 ${n} 张牌`,
  novoJogo: '新游戏',
  aguardandoNovoJogo: '等待房主开始新游戏…',
  voltarMenu: '返回菜单',
  pausado: (nome, s) => `⏸ 游戏暂停——等待 ${nome} 重新连接（${s} 秒）`,
  vezDe: (nome) => `轮到 ${nome}…`,
  fimDeJogo: '游戏结束',
  suaVez: '轮到你了！',
  pecas: (n) => `${n} 张牌`,
  monte: (n) => `牌堆：${n}`,
  desconectado: '（已断开）',

  esquerda: '左',
  direita: '右',
  paraCima: '向上',
  paraBaixo: '向下',
  horizontal: '横放',
  vertical: '竖放',
  escolhaPosicao: '选择摆放方向',
  escolhaPonta: '选择接哪一端',
  arrasteTitle: '拖到桌面上或双击',
  bati: '我出完了！🎉',
  arrasteHint: '把骨牌拖到桌面的一端，或双击出牌。',

  comprar: '摸牌',
  passar: '过',
  voltarJogada: '↶ 悔棋',
  voltarJogadaTitle: '撤销你的上一步（以及电脑的应对）',
  som: '🎚 声音',
  somTitle: '音程、奏法、音色和速度',
  ajustesSom: '声音设置',
  silenciar: '静音',
  ativar: '打开声音',
  volume: '音量',
  salvar: '💾 保存',
  salvarTitle: '保存游戏以便稍后继续（在菜单的“已保存的游戏”中）',
  sair: '退出',

  intervalos: '音程',
  intervalosAria: '音与音之间的音程',
  modoPequenos: '一至四度',
  modoPequenosHint: '一度、二度、三度和四度，上行或下行',
  modoGrandes: '五至八度',
  modoGrandesHint: '五度、六度、七度和八度，上行或下行',
  modoMisto: '混合',
  modoMistoHint: '混合两组音程',
  articulacao: '奏法',
  articulacaoAria: '音符的奏法',
  staccato: '断奏',
  staccatoHint: '短促、断开的音',
  desligado: '非连奏',
  desligadoHint: '稍有间隔、不完全相连的音',
  legato: '连奏',
  legatoHint: '完全相连、连接下一个音',
  repetidasAria: '重复的音',
  notaRepetida: '重复音',
  notaRepetidaHint: '重复的音每次都重新发声',
  notaLigada: '连音',
  notaLigadaHint: '重复的音连在一起，持续所有拍子',
  timbre: '音色',
  timbreTitle: '音符所用的乐器',
  timbreClarinete: '单簧管',
  timbreVioloncelo: '大提琴',
  timbreHarpa: '凯尔特竖琴',
  timbreOrgao: '管风琴',
  timbrePiano: '数码钢琴',
  timbreVoz: '人声（视唱）',
  timbreMulti: '多音色',
  escala: '音阶',
  escalaTitle: '自然音阶，或带升号、降号的音阶',
  natural: '自然',
  velocidade: '速度',
  velocidadeTitle: '演奏牌链时音与音之间的时间',
  velocidadeAria: '音与音之间的时间（秒）',

  pausar: '暂停',
  pausarTitle: '暂停（空格键）',
  continuar: '继续',
  continuarTitle: '继续（空格键）',
  tocarMesa: '演奏桌面',
  tocarMesaTitle: '演奏整个桌面（空格键）',
  parar: '停止',
  repetir: '重复上一段',
  repetirTitle: '重复上一段（R 键）',
  loopLigar: '开启循环',
  loopDesligar: '关闭循环',
  loopTitle: '循环：不停重复整个桌面或刚演奏的片段',
  loopLigadoTitle: '循环已开启：片段会自动重新开始（点击关闭）',
  girarEsq: '向左旋转桌面',
  girarEsqTitle: '将桌面向左旋转 90°',
  girarDir: '向右旋转桌面',
  girarDirTitle: '将桌面向右旋转 90°',
  zoomMenos: '缩小',
  zoomMais: '放大',
  tocarAteFinal: '从这里演奏到末端',
  tocarAteInicial: '从这里演奏到起始端',
  mesaVazia: '桌面是空的',
  pecaVirada: '背面朝上的牌',
  peca: (a, b) => `骨牌 ${a}-${b}`,

  salvarPrompt: '保存游戏的名称：',
  salvoOk: '游戏已保存。要再次打开，请使用菜单中的“已保存的游戏”。',
  salvarErro: '无法保存：浏览器空间不足。',
  nomeSalvo: (data, hora) => `${data} ${hora} 的游戏`,
  salvosTitulo: '已保存的游戏',
  salvosVazio: (
    <>
      还没有保存的游戏。在与电脑对战时，点击<strong>保存</strong>即可保存游戏，稍后继续。
    </>
  ),
  terminado: '已结束',
  emAndamento: '进行中',
  pecasNaMesa: (n) => `桌上 ${n} 张牌`,
  abrir: '打开',
  continuarSalvo: '继续',
  apagar: '删除',
  apagarConfirma: (nome) => `删除“${nome}”？此操作无法撤销。`,

  servidorAusente: (
    <>
      本网站尚未发布多人游戏服务器。请与电脑对战，或用 <code>npm run server</code>{' '}
      在本地运行游戏。
    </>
  ),
  conectando: '正在连接服务器…',
  criarSala: '创建房间',
  criarSalaHint: '你会得到一个房间码，可以分享给朋友。',
  entrarSala: '加入房间',
  codigo: '房间码',
  entrar: '加入',
  voltarMenuSeta: '← 返回菜单',
  salaEspera: '等候室',
  cliqueCopiar: '点击复制',
  copiado: '已复制！✓',
  aguardandoJogadores: (n) => `等待玩家…（${n}/4）`,
  aguardandoMais: '等待更多玩家…',
  iniciarPartida: '开始游戏',
  aguardandoAnfitriao: '等待房主开始游戏…',
  sairSala: '离开房间',

  praticarTitulo: '如何用视唱多米诺练习',
  praticarSubtitulo: '一个练习视唱的游戏和工具',
  praticarCorpo: (
    <>
      <ol>
        <li>
          <strong>有声或无声地玩。</strong>想练耳朵，就打开声音；想练读谱并玩多米诺，点
          🔊 把音符静音。
        </li>
        <li>
          <strong>视唱。</strong>游戏结束后，把桌上的音符唱出来。
        </li>
        <li>
          <strong>核对。</strong>打开声音，用 <strong>▶</strong> 演奏桌面。把你的视唱和游戏
          演奏的进行比较。
        </li>
        <li>
          <strong>重复难的片段。</strong>用 <strong>◀◀</strong> 再听一遍最后选中的片段。用骨牌
          上的箭头可以从任意位置开始演奏。
        </li>
        <li>
          <strong>用循环不停地重复.</strong>
          <ul>
            <li>点击 <strong>∞</strong> 打开循环（按钮变成金色）。</li>
            <li>要播放整张桌面，点击 <strong>▶</strong>。</li>
            <li>要从某张骨牌播放到末端，点击这张骨牌上的箭头。</li>
            <li>只播放两张骨牌之间：先点这段开始那张骨牌的箭头，播放时再点这段结束那张骨牌的箭头。这两张骨牌会出现金色边框。</li>
            <li>这一段会在 1 秒静音后自动重新开始。要停止，点击 <strong>⏹</strong> 或关闭 <strong>∞</strong>。</li>
          </ul>
        </li>
        <li>
          <strong>调整声音。</strong>在<strong>声音</strong>按钮里，选择<strong>音程</strong>、
          <strong>奏法</strong>、<strong>重复音</strong>或<strong>连音</strong>、
          <strong>音色</strong>、<strong>音阶</strong>和<strong>速度</strong>。
        </li>
      </ol>

      <h3>小提示</h3>
      <p>
        先从<strong>自然</strong>音阶开始，用<strong>一至四度</strong>模式和较慢的速度；然后换
        到<strong>五至八度</strong>或<strong>混合</strong>，并缩短音与音之间的时间。
        <strong>人声</strong>音色会唱出音名，有助于核对发音。
      </p>
      <p>
        自然音阶熟练后，在<strong>声音 → 音阶</strong>中试试带升号和降号的音阶，逐步增加
        变音记号的数量。
      </p>
      <p>
        选择<strong>连音</strong>时，重复的音会像一个音一样连在一起，更容易听出旋律进行中的
        单位——乐句。
      </p>

      <h3>电脑键盘</h3>
      <ul>
        <li>
          <strong>空格键：</strong>没有在演奏时，从一端到另一端演奏整个桌面；演奏中按下则暂停；
          暂停时按下则从停下的地方继续。
        </li>
        <li>
          <strong>R：</strong>静默 1 秒后，从头重复最后演奏的片段（与 <strong>◀◀</strong>{' '}
          按钮相同）。
        </li>
      </ul>
    </>
  ),

  historiaTitulo: '简史',
  historiaCorpo: (
    <>
      <h3>多米诺骨牌</h3>
      <p>
        最古老的类似多米诺的骨牌来自<strong>中国</strong>，约在十二世纪的宋代就有记载。它们
        与骰子是亲戚：每张牌表示同时掷出两颗骰子的结果。
      </p>
      <p>
        今天我们熟悉的多米诺——有空白面、从 0 到 6 共 28 种组合——出现在十八世纪的
        <strong>意大利</strong>，如威尼斯和那不勒斯等城市。它从那里传到法国和欧洲其他地方，
        并且很可能随葡萄牙人传入巴西。如今在巴西从北到南，人们在广场、酒吧和家里的餐桌上
        玩多米诺。
      </p>

      <h3>音名</h3>
      <p>
        音名诞生于大约 <strong>1025</strong> 年，出自意大利修士<strong>圭多·达雷佐</strong>。
        为了教歌手唱准音，他使用了一首献给施洗者圣约翰的赞美诗，诗中每一句都比前一句高一个
        音。每句的第一个音节成了音名：<em>Ut、Re、Mi、Fa、Sol、La</em>。
      </p>
      <p>
        <em>Si</em> 是后来加上的，取自赞美诗最后的词 <em>Sancte Ioannes</em>（圣约翰）的
        首字母。难唱的 <em>Ut</em> 在十七世纪被换成了 <em>Do</em>。用音名唱出音符，就是我们
        所说的<strong>视唱</strong>。
      </p>

      <h3>趣闻</h3>
      <ul>
        <li>
          传统多米诺有 7 个数值（0 到 6），音阶也有 7 个音（Do 到 Si）。所以游戏的 28 张牌
          正好对应音符：每个数字都变成了一个音。
        </li>
        <li>
          “多米诺”这个名字的一种解释，来自威尼斯狂欢节上穿的黑色连帽斗篷，它让人联想到
          带白点的黑色骨牌。
        </li>
        <li>
          在巴西，两边相同的牌叫作 <em>carroça</em>（马车）。中文里叫“对子牌”，英文叫{' '}
          <em>double</em>。
        </li>
      </ul>
    </>
  ),
};
