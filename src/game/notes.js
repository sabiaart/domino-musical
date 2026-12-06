// Dominó musical: os valores internos 0–6 são as 7 notas musicais.
// Toda a lógica do jogo continua numérica; só a apresentação (e o som) muda.

export const NOTES = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si'];

// Cores por nota (arco-íris, inspirado nos boomwhackers).
export const NOTE_COLORS = [
  '#e0141e', // Dó — vermelho (mais intenso a pedido do Pedro; era #e5484d)
  '#f76b15', // Ré — laranja
  '#eab308', // Mi — amarelo
  '#46a758', // Fá — verde
  '#00a2c7', // Sol — ciano
  '#3e63dd', // Lá — azul
  '#8e4ec6', // Si — roxo
];

// Frequências da oitava central (C4–B4), em Hz.
export const NOTE_FREQS = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88];

// Extensão tocada: do Sol 1 ao Dó 5 na numeração do Pedro (Dó 3 = Dó central),
// que no código, com Dó 4 = Dó central, é do Sol 2 ao Dó 6. A oitava de cada nota é escolhida pelo
// modo de intervalos (abaixo).
export const RANGE_MIN_HZ = 98.0; // G2
export const RANGE_MAX_HZ = 1046.52; // C6

export function noteName(value) {
  return NOTES[value];
}

// --- Intervalos entre notas seguidas ----------------------------------------
//
// Cada nota soa numa altura ("posição" diatônica: valor 0–6 + 7 × oitava,
// Dó4 = 28). Entre duas notas seguidas o intervalo é contado como na música:
// mesma posição = 1ª (uníssono), vizinha = 2ª, … sete posições = 8ª.
// O modo escolhe quais intervalos valem, subindo ou descendo:
export const INTERVAL_MODES = {
  pequenos: [1, 2, 3, 4], // 1ª, 2ª, 3ª e 4ª
  grandes: [5, 6, 7, 8], // 5ª, 6ª, 7ª e 8ª
  misto: [1, 2, 3, 4, 5, 6, 7, 8],
};
export const DEFAULT_INTERVAL_MODE = 'misto';

const RANGE_MIN_POS = 4 + 7 * 2; // G2 (Sol 1 do Pedro)
const RANGE_MAX_POS = 0 + 7 * 6; // C6 (Dó 5 do Pedro)

export function posFreq(pos) {
  return NOTE_FREQS[pos % 7] * 2 ** (Math.floor(pos / 7) - 4);
}

// Armadura (pedido do Pedro): escala natural, de 1 a 7 sustenidos ou de 1 a
// 7 bemóis. As notas guardam o nome (o solfejo lê Dó, Ré, Mi…); só a altura
// sobe ou desce meio tom nas notas da armadura. Índices: 0 = Dó … 6 = Si.
const ORDEM_SUSTENIDOS = [3, 0, 4, 1, 5, 2, 6]; // Fá, Dó, Sol, Ré, Lá, Mi, Si
const ORDEM_BEMOIS = [6, 2, 5, 1, 4, 0, 3]; // Si, Mi, Lá, Ré, Sol, Dó, Fá
export const ARMADURAS = [
  { id: 'natural', label: 'Natural' },
  { id: 's1', label: '1♯' },
  { id: 's2', label: '2♯' },
  { id: 's3', label: '3♯' },
  { id: 's4', label: '4♯' },
  { id: 's5', label: '5♯' },
  { id: 's6', label: '6♯' },
  { id: 's7', label: '7♯' },
  { id: 'b1', label: '1♭' },
  { id: 'b2', label: '2♭' },
  { id: 'b3', label: '3♭' },
  { id: 'b4', label: '4♭' },
  { id: 'b5', label: '5♭' },
  { id: 'b6', label: '6♭' },
  { id: 'b7', label: '7♭' },
];
export const DEFAULT_ARMADURA = 'natural';

// Meios tons que a armadura soma à nota: +1 (sustenido), -1 (bemol) ou 0.
export function alteracao(value, armadura) {
  const n = Number(armadura?.slice(1)) || 0;
  if (armadura?.[0] === 's') return ORDEM_SUSTENIDOS.slice(0, n).includes(value) ? 1 : 0;
  if (armadura?.[0] === 'b') return ORDEM_BEMOIS.slice(0, n).includes(value) ? -1 : 0;
  return 0;
}

// Frequência da posição com a armadura aplicada.
export function posFreqNaArmadura(pos, armadura) {
  return posFreq(pos) * 2 ** (alteracao(pos % 7, armadura) / 12);
}

// Posições da nota `value` dentro da extensão.
export function notePositions(value) {
  const out = [];
  for (let pos = RANGE_MIN_POS; pos <= RANGE_MAX_POS; pos++) {
    if (pos % 7 === value) out.push(pos);
  }
  return out;
}

export function intervalBetween(a, b) {
  return Math.abs(a - b) + 1;
}

// Escolhe a altura da próxima nota `value` depois de `prevPos` (null = sem
// nota anterior), respeitando o modo de intervalos. Como a nota tem duas ou
// três alturas possíveis na extensão, separadas por oitavas, quase sempre há
// uma em cada grupo (ex.: 3ª acima ou 6ª abaixo). Se nenhuma servir — perto
// das bordas da extensão —, fica a de intervalo mais próximo dos permitidos.
export function chooseNotePos(prevPos, value, mode = DEFAULT_INTERVAL_MODE, rng = Math.random) {
  const cands = notePositions(value);
  const pick = (list) => list[Math.floor(rng() * list.length)];
  if (prevPos === null || prevPos === undefined) return pick(cands);
  const allowed = INTERVAL_MODES[mode] ?? INTERVAL_MODES[DEFAULT_INTERVAL_MODE];
  const ok = cands.filter((p) => allowed.includes(intervalBetween(prevPos, p)));
  if (ok.length > 0) return pick(ok);
  const dist = (p) =>
    Math.min(...allowed.map((iv) => Math.abs(intervalBetween(prevPos, p) - iv)));
  const best = Math.min(...cands.map(dist));
  return pick(cands.filter((p) => dist(p) === best));
}

// Alturas das duas notas de uma peça, tocadas em seguida. A prioridade é o
// intervalo DENTRO da peça: ele sempre respeita o modo (cada nota tem duas ou
// três alturas, e alguma combinação sempre serve). Entre a peça anterior e
// esta, o modo também vale quando dá; se não der — perto das bordas da
// extensão —, a peça muda de oitava em relação à anterior para manter o
// próprio intervalo. Retorna [pos1, pos2].
//
// `ligar` (opção "Nota ligada", pedido do Pedro): a nota repetida precisa ter
// a MESMA altura para poder ficar ligada, em qualquer modo. Então a primeira
// nota repete a altura da última tocada quando é a mesma nota, e uma carroça
// toca duas vezes a mesma altura. Isso vale mesmo no 5ª–8ª e no misto, em que
// o uníssono não faria parte dos intervalos.
export function choosePairPos(
  prevPos,
  v1,
  v2,
  mode = DEFAULT_INTERVAL_MODE,
  rng = Math.random,
  ligar = false,
) {
  const allowed = INTERVAL_MODES[mode] ?? INTERVAL_MODES[DEFAULT_INTERVAL_MODE];
  const pick = (list) => list[Math.floor(rng() * list.length)];
  let pares = [];
  for (const p1 of notePositions(v1)) {
    for (const p2 of notePositions(v2)) pares.push([p1, p2]);
  }
  if (ligar) {
    if (v1 === v2) pares = pares.filter(([a, b]) => a === b);
    if (prevPos !== null && prevPos !== undefined && prevPos % 7 === v1) {
      const mesmaAltura = pares.filter(([a]) => a === prevPos);
      if (mesmaAltura.length > 0) pares = mesmaAltura;
    }
  }
  const dist = (iv) => Math.min(...allowed.map((a) => Math.abs(iv - a)));
  const melhorDentro = Math.min(...pares.map(([a, b]) => dist(intervalBetween(a, b))));
  const validos = pares.filter(([a, b]) => dist(intervalBetween(a, b)) === melhorDentro);
  if (prevPos === null || prevPos === undefined) return pick(validos);
  const ligados = validos.filter(([a]) => allowed.includes(intervalBetween(prevPos, a)));
  if (ligados.length > 0) return pick(ligados);
  // Sem ligação no modo: fica a de salto mais próximo dos permitidos.
  const melhorLigacao = Math.min(...validos.map(([a]) => dist(intervalBetween(prevPos, a))));
  return pick(validos.filter(([a]) => dist(intervalBetween(prevPos, a)) === melhorLigacao));
}

