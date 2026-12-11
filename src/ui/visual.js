// Visual da mesa (pedido do Pedro): "colorido" (o original: mesa verde, peças
// coloridas) ou "escuro" (mesa cinza, peças pretas, e a cor da nota passa para
// dentro do círculo; círculo, nome, bordas e divisória continuam iguais).
// Fica guardado no navegador e vale como atributo data-visual no <html>.

const CHAVE = 'domino.visual';
export const VISUAIS = ['colorido', 'escuro'];

export function getVisual() {
  try {
    const v = localStorage.getItem(CHAVE);
    return VISUAIS.includes(v) ? v : 'colorido';
  } catch {
    return 'colorido';
  }
}

export function aplicarVisual(v = getVisual()) {
  if (typeof document !== 'undefined') document.documentElement.dataset.visual = v;
}

export function setVisual(v) {
  const valor = VISUAIS.includes(v) ? v : 'colorido';
  try {
    localStorage.setItem(CHAVE, valor);
  } catch {
    // sem localStorage: vale só nesta visita
  }
  aplicarVisual(valor);
}
