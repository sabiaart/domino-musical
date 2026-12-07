// Jogos salvos (pedido do Pedro), guardados no navegador. Servem para as duas
// coisas: continuar depois uma partida em andamento e guardar uma mesa (já
// terminada ou não) com nome, para abrir de novo e tocar/solfejar a mesma
// cadeia. Cada item guarda o estado inteiro da partida contra o computador.

const CHAVE = 'domino.jogosSalvos';
const MAXIMO = 50;

function ler() {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE));
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

function gravar(lista) {
  localStorage.setItem(CHAVE, JSON.stringify(lista));
}

// Lista do mais recente para o mais antigo.
export function listarSalvos() {
  return ler().sort((a, b) => b.salvoEm - a.salvoEm);
}

// Nome sugerido: data e hora.
export function nomePadrao(agora = new Date()) {
  const dois = (n) => String(n).padStart(2, '0');
  return `Jogo de ${dois(agora.getDate())}/${dois(agora.getMonth() + 1)} às ${dois(
    agora.getHours(),
  )}h${dois(agora.getMinutes())}`;
}

// Guarda a partida e devolve o item salvo. Lança erro se o navegador não
// tiver espaço.
export function salvarJogo(estado, nome) {
  const item = {
    id: `${Date.now()}-${Math.floor(Math.random() * 1e6)}`,
    nome: (nome || '').trim() || nomePadrao(),
    salvoEm: Date.now(),
    estado: JSON.parse(JSON.stringify(estado)),
  };
  const lista = [item, ...ler()].slice(0, MAXIMO);
  gravar(lista);
  return item;
}

export function abrirSalvo(id) {
  return ler().find((s) => s.id === id) ?? null;
}

export function apagarSalvo(id) {
  gravar(ler().filter((s) => s.id !== id));
}
