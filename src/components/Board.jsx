import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Tile from './Tile.jsx';
import { useT } from '../i18n/index.jsx';
import { placedNoteOrder } from '../game/board.js';
import {
  layoutChain,
  centralizar,
  zoneRect,
  oposta,
  unidadeParaLargura,
  setaParaVizinha,
} from '../ui/layoutChain.js';
import {
  playTileNotes,
  playChainNote,
  skipChainNote,
  getLigarRepetidas,
  planTile,
  resetMelody,
  getChainGap,
} from '../ui/sound.js';

const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

// Cadeia que passa da área visível (comum no celular): em vez de rolar, a mesa
// inteira encolhe junto até caber. As peças não mudam de lugar entre si; é só
// um zoom para longe. Devolve null quando a cadeia já cabe.
const ZOOM_FOLGA_PX = 6;
function zoomParaCaber(layout, offsetX, offsetY, largura, altura, sempre = false) {
  if (!layout.rects || layout.rects.length === 0 || largura <= 0 || altura <= 0) return null;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const r of layout.rects) {
    minX = Math.min(minX, r.x + offsetX);
    minY = Math.min(minY, r.y + offsetY);
    maxX = Math.max(maxX, r.x + r.w + offsetX);
    maxY = Math.max(maxY, r.y + r.h + offsetY);
  }
  if (!sempre && minX >= 0 && minY >= 0 && maxX <= largura && maxY <= altura) return null;
  const escala = Math.min(
    1,
    (largura - 2 * ZOOM_FOLGA_PX) / (maxX - minX),
    (altura - 2 * ZOOM_FOLGA_PX) / (maxY - minY),
  );
  return {
    escala,
    x: (largura - escala * (maxX - minX)) / 2 - escala * minX,
    y: (altura - escala * (maxY - minY)) / 2 - escala * minY,
  };
}

// Mesa girada (0, 90, 180 ou 270 graus, no sentido do relógio): a cadeia é
// montada numa área com largura e altura trocadas quando o giro é de 90 ou
// 270, e cada retângulo é girado para a tela. As letras continuam de pé.
export function girarRect(r, giro, larguraLayout, alturaLayout) {
  if (giro === 90) return { x: alturaLayout - (r.y + r.h), y: r.x, w: r.h, h: r.w };
  if (giro === 180) {
    return { x: larguraLayout - (r.x + r.w), y: alturaLayout - (r.y + r.h), w: r.w, h: r.h };
  }
  if (giro === 270) return { x: r.y, y: larguraLayout - (r.x + r.w), w: r.h, h: r.w };
  return r;
}

// Girada, a peça troca a ordem das metades quando a primeira metade iria
// parar embaixo ou à direita da outra no sentido contrário ao de antes.
function inverteMetades(giro, vertical) {
  if (giro === 180) return true;
  if (giro === 90) return vertical;
  if (giro === 270) return !vertical;
  return false;
}

// Faixa livre embaixo da mesa, onde aparecem as escolhas da jogada (ponta,
// posição): as peças nunca entram nela, então a escolha não tapa nenhuma.
const FAIXA_ESCOLHA_PX = 46;

// Zoom da mesa pelos botões − e + (pedido do Pedro). Ampliada, a mesa pode
// ser arrastada com o dedo ou o mouse.
const ZOOMS = [1, 1.25, 1.5, 1.85, 2.2, 2.6, 3.1, 3.7];

// Silêncio antes da repetição pela tecla R.
const SILENCIO_ANTES_DA_REPETICAO_MS = 1000;
// Silêncio antes de o loop (∞) recomeçar o trecho (pedido do Pedro; já foi 1 s e 2 s).
const SILENCIO_ANTES_DO_LOOP_MS = 3000;

// Zonas de encaixe nas duas pontas, encostadas no sentido em que cada uma
// cresce — inclusive quando a ponta está subindo ou descendo.
function endZones(layout, offsetX, offsetY, larguraVisivel) {
  const { rects, long, gap } = layout;
  if (!rects || rects.length === 0) return null;
  const size = long;
  const folga = Math.max(gap, 6);
  const mover = (z) => ({
    x: clamp(z.x + offsetX, 0, Math.max(0, larguraVisivel - size)),
    y: z.y + offsetY,
  });
  return {
    size,
    left: mover(zoneRect(rects[0], oposta(layout.dirPrimeira), size, folga)),
    right: mover(zoneRect(rects[rects.length - 1], layout.dirUltima, size, folga)),
  };
}

// Mesa: a cadeia anda em quatro direções (segue reto ou vira para cima/baixo
// por sorteio) e fica centralizada na área visível. As posições são absolutas
// e animadas por transição CSS.
export default function Board({
  board,
  seed = 0,
  dropSides = null,
  hoveredSide = null,
  onAreaChange,
  giro = 0,
  onGirar,
}) {
  const t = useT();
  const areaRef = useRef(null);
  const [nivelZoom, setNivelZoom] = useState(0);
  const [arrasto, setArrasto] = useState({ x: 0, y: 0 });
  const ampliacao = ZOOMS[nivelZoom];
  const mudarZoom = (passoZoom) => {
    const novo = Math.min(ZOOMS.length - 1, Math.max(0, nivelZoom + passoZoom));
    setNivelZoom(novo);
    if (novo === 0) setArrasto({ x: 0, y: 0 });
  };
  const arrastarMesa = (e) => {
    if (ampliacao === 1 || e.target.closest('button')) return;
    const el = areaRef.current;
    const x0 = e.clientX - arrasto.x;
    const y0 = e.clientY - arrasto.y;
    const maxX = (el.clientWidth * (ampliacao - 1)) / 2;
    const maxY = (el.clientHeight * (ampliacao - 1)) / 2;
    const mover = (ev) =>
      setArrasto({ x: clamp(ev.clientX - x0, -maxX, maxX), y: clamp(ev.clientY - y0, -maxY, maxY) });
    const soltar = () => {
      window.removeEventListener('pointermove', mover);
      window.removeEventListener('pointerup', soltar);
      window.removeEventListener('pointercancel', soltar);
    };
    window.addEventListener('pointermove', mover);
    window.addEventListener('pointerup', soltar);
    window.addEventListener('pointercancel', soltar);
  };
  // Partida nova: mesa sem ampliação.
  useEffect(() => {
    setNivelZoom(0);
    setArrasto({ x: 0, y: 0 });
  }, [seed]);
  const [area, setArea] = useState({ largura: 0, altura: 0 });

  // Faixa livre no lado direito da mesa, da largura da coluna de botões: as
  // peças não entram nela, então os botões nunca cobrem peça nenhuma (pedido
  // do Pedro). Medida na tela, porque o tamanho dos botões muda no celular.
  // (topo fica 0; já foi uma faixa no alto, quando os botões ficavam em fila.)
  const [topo, setTopo] = useState(0);
  const medir = () => {
    const el = areaRef.current;
    if (!el) return;
    const cs = getComputedStyle(el);
    const largura = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const alturaUtil = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const fimDireito =
      el.getBoundingClientRect().right - el.clientLeft - parseFloat(cs.paddingRight);
    const botoes = el.parentElement?.querySelector('.mesa-botoes');
    const faixaDireita = botoes
      ? clamp(fimDireito - botoes.getBoundingClientRect().left + 4, 0, 80)
      : 0;
    setTopo(0);
    setArea({
      largura: Math.max(0, largura - faixaDireita),
      altura: Math.max(0, alturaUtil - FAIXA_ESCOLHA_PX),
    });
  };
  const medirRef = useRef(medir);
  medirRef.current = medir;
  useLayoutEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => medirRef.current());
    observer.observe(el);
    medirRef.current();
    return () => observer.disconnect();
  }, []);
  // Os botões só aparecem com peça na mesa: mede de novo quando surgem.
  const temPecas = board.length > 0;
  useLayoutEffect(() => {
    medirRef.current();
  }, [temPecas]);

  // A cadeia é sempre montada na mesa sem giro; girar só gira o desenho pronto
  // (e centraliza, encolhendo se preciso). Remontar a cadeia na área de lado,
  // com outro formato, às vezes a partia (pedido do Pedro).
  const deLado = giro === 90 || giro === 270;
  const areaLayout = area;
  useEffect(() => {
    onAreaChange?.(areaLayout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [areaLayout.largura, areaLayout.altura, onAreaChange]);

  // Toca as notas da peça recém-colocada (uma por vez; entradas em lote,
  // como reconexão no multiplayer, ficam mudas).
  const prevIdsRef = useRef(null);
  useEffect(() => {
    const prev = prevIdsRef.current;
    const ids = new Set(board.map((p) => p.tile.id));
    prevIdsRef.current = ids;

    // Jogada desfeita: nada soa, e a cadeia que estava tocando para.
    if (prev && ids.size < prev.size) {
      pararCadeia();
      return;
    }

    // Início de jogo: a mesa recomeça com a peça inicial, que também soa.
    if (board.length === 1 && (prev === null || prev.size !== 1)) {
      playTileNotes(board[0].left, board[0].right);
      return;
    }
    if (prev === null) return; // entrou numa partida já em andamento
    const novas = board.map((p, i) => (prev.has(p.tile.id) ? -1 : i)).filter((i) => i >= 0);
    if (novas.length !== 1) return;
    playTileNotes(...placedNoteOrder(board, novas[0]));
  }, [board]);

  // Botões de seta numa peça: tocam dela até uma das pontas da cadeia, nota
  // por nota, destacando a peça que está soando. Cada seta aponta para a peça
  // vizinha naquele sentido, como ela aparece na tela.
  // A sequência anda uma nota por vez num timer, então pausar é só segurar o
  // timer e lembrar onde parou.
  const [tocando, setTocando] = useState(null); // id da peça soando
  const [player, setPlayer] = useState(null); // null | 'tocando' | 'pausado'
  const seqRef = useRef(null); // { notas, donos, idx, timer }
  // Loop (pedido do Pedro): ligado, o trecho que estiver tocando (a mesa
  // inteira ou de uma peça até a ponta) recomeça sozinho ao terminar, depois
  // de 1 s de silêncio, até apertar o ⏹ ou desligar o loop.
  const [emLoop, setEmLoop] = useState(false);
  const emLoopRef = useRef(false);
  emLoopRef.current = emLoop;

  // Trecho entre duas peças (pedido do Pedro): com o ∞ ligado, a seta de uma
  // peça marca o começo e a seta de outra peça, mais adiante no mesmo sentido,
  // marca o fim; o loop repete só esse trecho. As duas peças ficam marcadas.
  const [marcas, setMarcas] = useState(null); // { inicio, fim } ids das peças

  const pararCadeia = () => {
    if (seqRef.current) clearTimeout(seqRef.current.timer);
    seqRef.current = null;
    setTocando(null);
    setPlayer(null);
    setMarcas(null);
  };
  useEffect(() => pararCadeia, []);

  const passo = () => {
    const seq = seqRef.current;
    if (!seq) return;
    if (seq.idx >= seq.notas.length) {
      if (emLoopRef.current && seq.notas.length > 0) {
        seq.idx = 0;
        seq.planos = [];
        resetMelody();
        setTocando(null);
        seq.timer = setTimeout(passo, SILENCIO_ANTES_DO_LOOP_MS);
        return;
      }
      pararCadeia();
      return;
    }
    // As notas vêm em pares, uma peça por vez: na primeira de cada peça,
    // escolhe as alturas das duas juntas (o modo de intervalos pode ter
    // mudado desde a peça anterior).
    // Alturas de cada peça, guardadas: com as notas ligadas é preciso saber as
    // das peças seguintes antes de tocá-las.
    const alturaDe = (j) => {
      const p = Math.floor(j / 2);
      for (let q = seq.planos.length; q <= p; q++) {
        const anterior = q === 0 ? undefined : seq.planos[q - 1][1];
        seq.planos.push(planTile(seq.notas[2 * q], seq.notas[2 * q + 1], anterior));
      }
      return seq.planos[p][j % 2];
    };
    const i = seq.idx;
    const nota = seq.notas[i];
    const pos = alturaDe(i);
    const papel = i % 2 === 0 ? 'inicio' : 'fim';
    const ligar = getLigarRepetidas();
    if (ligar && i > 0 && nota === seq.notas[i - 1] && pos === alturaDe(i - 1)) {
      // Continuação de uma nota ligada: a anterior ainda está soando.
      skipChainNote(nota, pos, papel);
    } else {
      let tempos = 1;
      while (
        ligar &&
        i + tempos < seq.notas.length &&
        seq.notas[i + tempos] === nota &&
        alturaDe(i + tempos) === pos
      ) {
        tempos += 1;
      }
      playChainNote(nota, pos, papel, tempos);
    }
    setTocando(seq.donos[seq.idx]);
    seq.idx += 1;
    seq.timer = setTimeout(passo, getChainGap() * 1000);
  };

  const pausar = () => {
    const seq = seqRef.current;
    if (!seq) return;
    clearTimeout(seq.timer);
    setPlayer('pausado');
  };

  const continuar = () => {
    if (!seqRef.current) return;
    setPlayer('tocando');
    passo();
  };

  // Guarda a peça (não a posição): jogadas na ponta inicial deslocam as posições.
  const ultimoTrechoRef = useRef(null); // { id, sentido, fimId } do último tocado
  // `espera`: silêncio antes da primeira nota, em ms. Ele vale como parte da
  // sequência, então pausar ou parar durante ele funciona como numa nota.
  // `fim`: posição da última peça do trecho (sem ela, vai até a ponta).
  const tocarDesde = (inicio, sentido, espera = 0, fim = null) => {
    const fimId = fim === null ? null : board[fim]?.tile.id ?? null;
    ultimoTrechoRef.current = { id: board[inicio]?.tile.id, sentido, fimId };
    pararCadeia();
    setMarcas({ inicio: board[inicio]?.tile.id, fim: fimId });
    const notas = [];
    const donos = [];
    const pecas =
      sentido === 'fim'
        ? board.slice(inicio, fim === null ? undefined : fim + 1)
        : board.slice(fim === null ? 0 : fim, inicio + 1).reverse();
    pecas.forEach((p) => {
      const nsPeca = sentido === 'fim' ? [p.left, p.right] : [p.right, p.left];
      nsPeca.forEach((n) => {
        notas.push(n);
        donos.push(p.tile.id);
      });
    });
    seqRef.current = { notas, donos, idx: 0, timer: null, planos: [] };
    resetMelody();
    setPlayer('tocando');
    if (espera > 0) seqRef.current.timer = setTimeout(passo, espera);
    else passo();
  };

  // Teclado. Espaço: pausa ou continua a cadeia; parada, toca a mesa inteira
  // desde a primeira ponta. R: repete do começo o último trecho tocado, depois
  // de um silêncio. O ref guarda a versão mais recente das funções.
  const tecladoRef = useRef(null);
  tecladoRef.current = (tecla) => {
    if (tecla === 'Space') {
      if (player === 'tocando') pausar();
      else if (player === 'pausado') continuar();
      else if (board.length > 0) tocarDesde(0, 'fim');
      return;
    }
    const trecho = ultimoTrechoRef.current;
    const inicio = trecho ? board.findIndex((p) => p.tile.id === trecho.id) : -1;
    const fim = trecho?.fimId ? board.findIndex((p) => p.tile.id === trecho.fimId) : -1;
    if (inicio >= 0) {
      tocarDesde(inicio, trecho.sentido, SILENCIO_ANTES_DA_REPETICAO_MS, fim >= 0 ? fim : null);
    }
  };

  // Seta de uma peça. Com o ∞ ligado e um trecho tocando ou pausado sem fim
  // marcado, a seta de uma peça mais adiante no sentido do trecho marca o fim:
  // o loop passa a repetir só do começo até ela. Fora disso, toca dela até a ponta.
  const aoTocarSeta = (i, sentido) => {
    const trecho = ultimoTrechoRef.current;
    if (emLoop && player && trecho && !trecho.fimId) {
      const inicio = board.findIndex((p) => p.tile.id === trecho.id);
      const adiante = trecho.sentido === 'fim' ? i > inicio : i < inicio;
      if (inicio >= 0 && adiante) {
        tocarDesde(inicio, trecho.sentido, 0, i);
        return;
      }
    }
    tocarDesde(i, sentido);
  };
  useEffect(() => {
    const aoTeclar = (e) => {
      if ((e.code !== 'Space' && e.code !== 'KeyR') || e.repeat) return;
      // Ctrl+R e afins são do navegador (recarregar a página).
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      // Digitando um nome ou mexendo numa lista, a tecla é do campo. As barras
      // (velocidade, volume) não contam: depois de arrastá-las elas ficam
      // selecionadas, e o Espaço e o R têm de continuar funcionando.
      const campo = e.target.closest?.('input, textarea, select, [contenteditable]');
      if (campo && !(campo.tagName === 'INPUT' && campo.type === 'range')) return;
      // Sem isto o espaço "clica" no último botão usado ou rola a página.
      e.preventDefault();
      tecladoRef.current(e.code);
    };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, []);

  const pronto = area.largura > 0;
  const unit = unidadeParaLargura(area.largura);
  const layout = pronto
    ? layoutChain(board, areaLayout.largura, unit, seed, areaLayout.altura)
    : { cells: [], rects: [], larguraCadeia: 0, alturaCadeia: 0, minX: 0, minY: 0, long: unit * 2 };
  const centro = centralizar(layout, areaLayout.largura, areaLayout.altura);
  // Na tela: retângulos já deslocados e girados.
  const girar = (r) =>
    girarRect(
      { x: r.x + centro.offsetX, y: r.y + centro.offsetY, w: r.w, h: r.h },
      giro,
      areaLayout.largura,
      areaLayout.altura,
    );
  const rectsTela = (layout.rects ?? []).map(girar);
  const layoutTela = { ...layout, rects: rectsTela };
  const offsetX = giro ? 0 : centro.offsetX;
  const offsetY = giro ? 0 : centro.offsetY;
  const height = giro ? area.altura : centro.height;
  let zones =
    pronto && dropSides ? endZones(layout, centro.offsetX, centro.offsetY, areaLayout.largura) : null;
  if (zones && giro) {
    const z = (p) =>
      girarRect({ x: p.x, y: p.y, w: zones.size, h: zones.size }, giro, areaLayout.largura, areaLayout.altura);
    zones = { size: zones.size, left: z(zones.left), right: z(zones.right) };
  }
  const zoom = giro
    ? zoomParaCaber(layoutTela, 0, 0, area.largura, area.altura, true)
    : zoomParaCaber(layout, offsetX, offsetY, area.largura, area.altura);

  return (
    <div className="board-area">
      {/* Botões da mesa numa coluna só, no lado direito, à mesma distância uns
          dos outros (pedido do Pedro): tocar/pausar, parar, repetir, girar e
          zoom. Parado, o play toca a mesa inteira desde a primeira ponta (como
          o Espaço). */}
      {board.length > 0 && (
      <div className="chain-transport mesa-botoes">
        <div className="grupo" role="group" aria-label="Reprodução da cadeia">
          {player === 'tocando' ? (
            <button type="button" onClick={pausar} aria-label={t('pausar')} title={t('pausarTitle')}>
              ⏸
            </button>
          ) : player === 'pausado' ? (
            <button type="button" onClick={continuar} aria-label={t('continuar')} title={t('continuarTitle')}>
              ▶
            </button>
          ) : (
            <button
              type="button"
              onClick={() => tocarDesde(0, 'fim')}
              aria-label={t('tocarMesa')}
              title={t('tocarMesaTitle')}
            >
              ▶
            </button>
          )}
          <button
            type="button"
            onClick={pararCadeia}
            disabled={!player}
            aria-label={t('parar')}
            title={t('parar')}
          >
            ⏹
          </button>
          {/* Repetir, como a tecla R. */}
          <button
            type="button"
            className="repetir"
            onClick={() => tecladoRef.current('KeyR')}
            aria-label={t('repetir')}
            title={t('repetirTitle')}
          >
            ◀◀
          </button>
          {/* Loop infinito (símbolo ∞, fácil de achar): repete sem parar o trecho que estiver tocando. */}
          <button
            type="button"
            className={`loop ${emLoop ? 'ligado' : ''}`}
            onClick={() => setEmLoop((v) => !v)}
            aria-pressed={emLoop}
            aria-label={emLoop ? t('loopDesligar') : t('loopLigar')}
            title={emLoop ? t('loopLigadoTitle') : t('loopTitle')}
          >
            ∞
          </button>
        </div>
      {onGirar && (
        <div className="grupo giro" role="group" aria-label="Girar a mesa">
          <button
            type="button"
            onClick={() => onGirar(-90)}
            aria-label={t('girarEsq')}
            title={t('girarEsqTitle')}
          >
            ⟲
          </button>
          <button
            type="button"
            onClick={() => onGirar(90)}
            aria-label={t('girarDir')}
            title={t('girarDirTitle')}
          >
            ⟳
          </button>
        </div>
      )}
        <div className="grupo zoom-mesa" role="group" aria-label="Zoom da mesa">
          <button type="button" onClick={() => mudarZoom(-1)} disabled={nivelZoom === 0} aria-label={t('zoomMenos')} title={t('zoomMenos')}>
            −
          </button>
          <button type="button" onClick={() => mudarZoom(1)} disabled={nivelZoom === ZOOMS.length - 1} aria-label={t('zoomMais')} title={t('zoomMais')}>
            +
          </button>
        </div>
      </div>
      )}
      {/* Escolhas da jogada (ponta, posição): embaixo da mesa, no meio, numa
          faixa onde as peças não entram (a mão as coloca aqui). */}
      <div id="escolha-jogada" className="escolha-jogada" />
      <div
        className={`board-scroll ${ampliacao > 1 ? 'ampliada' : ''}`}
        ref={areaRef}
        onPointerDown={arrastarMesa}
      >
        <div
          className="board-lente"
          style={
            ampliacao > 1
              ? { transform: `translate(${arrasto.x}px, ${arrasto.y}px) scale(${ampliacao})` }
              : undefined
          }
        >
        <div
          className="board"
          style={
            zoom
              ? {
                  top: `${topo}px`,
                  height: `${area.altura}px`,
                  transform: `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.escala})`,
                }
              : { top: `${topo}px`, height: `${Math.max(height, unit * 2.4)}px` }
          }
        >
          {board.length === 0 && <p className="board-empty">{t('mesaVazia')}</p>}
          {layout.cells.map((cell, i) => {
            const r = rectsTela[i];
            const troca = cell.flipped !== inverteMetades(giro, cell.vertical);
            return (
            <div
              key={cell.id}
              className={`board-cell ${tocando === cell.id ? 'playing' : ''} ${
                emLoop && marcas && (marcas.inicio === cell.id || marcas.fim === cell.id) ? 'marca-trecho' : ''
              }`}
              style={{ transform: `translate(${r.x}px, ${r.y}px)` }}
            >
              <Tile
                a={troca ? cell.right : cell.left}
                b={troca ? cell.left : cell.right}
                vertical={deLado ? !cell.vertical : cell.vertical}
                unit={unit}
              />
              <div
                className="chain-play"
                style={{ '--play-size': `${Math.round(Math.min(24, unit * 1.1))}px` }}
              >
                {[
                  ['inicio', setaParaVizinha(rectsTela, i, -1)],
                  // Peça sozinha na mesa: um botão só, que toca ela mesma.
                  ['fim', setaParaVizinha(rectsTela, i, 1) ?? (board.length === 1 ? '▶' : null)],
                ]
                  .filter(([, icone]) => icone)
                  .map(([sentido, icone]) => (
                    <button
                      key={sentido}
                      type="button"
                      aria-label={sentido === 'fim' ? t('tocarAteFinal') : t('tocarAteInicial')}
                      title={sentido === 'fim' ? t('tocarAteFinal') : t('tocarAteInicial')}
                      onClick={() => aoTocarSeta(i, sentido)}
                    >
                      {icone}
                    </button>
                  ))}
              </div>
            </div>
            );
          })}
          {zones &&
            ['left', 'right']
              .filter((side) => dropSides.includes(side))
              .map((side) => (
                <div
                  key={side}
                  className={`drop-zone ${hoveredSide === side ? 'over' : ''}`}
                  data-drop-side={side}
                  style={{
                    transform: `translate(${zones[side].x}px, ${zones[side].y}px)`,
                    width: `${zones.size}px`,
                    height: `${zones.size}px`,
                  }}
                >
                  {side === 'left' ? '◀' : '▶'}
                </div>
              ))}
        </div>
        </div>
      </div>
    </div>
  );
}
