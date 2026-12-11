// Idiomas da tela (pedido do Pedro): português, inglês, espanhol, francês,
// alemão, italiano, mandarim, japonês, russo e árabe (o árabe da direita para a
// esquerda, só nos textos: a mesa não vira). Os nomes das notas nas peças continuam Dó, Ré,
// Mi… em todos os idiomas (é um jogo de solfejo; escolha do Pedro), e a Voz
// continua cantando as sílabas. Só os textos mudam.
//
// Cada idioma é um arquivo com as mesmas chaves do português (pt.jsx). Uma
// chave pode ser texto ou função (para plurais e nomes no meio da frase).
// Chave que faltar num idioma cai no português.

import { createContext, useContext, useMemo, useState } from 'react';
import pt from './pt.jsx';
import en from './en.jsx';
import es from './es.jsx';
import fr from './fr.jsx';
import de from './de.jsx';
import zh from './zh.jsx';
import ja from './ja.jsx';
import ru from './ru.jsx';
import it from './it.jsx';
import ar from './ar.jsx';

export const IDIOMAS = [
  { id: 'pt', nome: 'Português', locale: 'pt-BR', textos: pt },
  { id: 'en', nome: 'English', locale: 'en', textos: en },
  { id: 'es', nome: 'Español', locale: 'es', textos: es },
  { id: 'fr', nome: 'Français', locale: 'fr', textos: fr },
  { id: 'de', nome: 'Deutsch', locale: 'de', textos: de },
  { id: 'it', nome: 'Italiano', locale: 'it', textos: it },
  { id: 'zh', nome: '中文', locale: 'zh-CN', textos: zh },
  { id: 'ja', nome: '日本語', locale: 'ja', textos: ja },
  { id: 'ru', nome: 'Русский', locale: 'ru', textos: ru },
  { id: 'ar', nome: 'العربية', locale: 'ar', textos: ar },
];

const CHAVE = 'domino.idioma';

function idiomaValido(id) {
  return IDIOMAS.some((i) => i.id === id) ? id : null;
}

// Idioma guardado; sem escolha guardada, o do navegador (português se não for
// um dos idiomas da lista).
export function idiomaInicial() {
  try {
    const salvo = idiomaValido(localStorage.getItem(CHAVE));
    if (salvo) return salvo;
  } catch {
    // sem localStorage: segue para o navegador
  }
  const nav = (typeof navigator !== 'undefined' && navigator.language) || 'pt';
  return idiomaValido(nav.slice(0, 2).toLowerCase()) ?? 'pt';
}

// Monta a função de tradução de um idioma: t('chave', ...args).
export function criarT(id) {
  const idioma = IDIOMAS.find((i) => i.id === id) ?? IDIOMAS[0];
  const t = (chave, ...args) => {
    const valor = chave in idioma.textos ? idioma.textos[chave] : pt[chave];
    if (typeof valor === 'function') return valor(...args);
    return valor ?? chave;
  };
  t.idioma = idioma.id;
  t.locale = idioma.locale;
  // Número com a vírgula ou o ponto de cada idioma (velocidade: "0,9 s").
  t.numero = (n) => Number(n).toLocaleString(idioma.locale, { maximumFractionDigits: 2 });
  // "Computador" é o nome guardado na partida; na tela aparece traduzido.
  t.nome = (nome) => (nome === 'Computador' ? t('computador') : nome);
  return t;
}

const IdiomaContext = createContext({ t: criarT('pt'), idioma: 'pt', setIdioma: () => {} });

export function IdiomaProvider({ children }) {
  const [idioma, setIdiomaState] = useState(idiomaInicial);
  const valor = useMemo(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = IDIOMAS.find((i) => i.id === idioma)?.locale ?? 'pt-BR';
    }
    return {
      idioma,
      t: criarT(idioma),
      setIdioma: (novo) => {
        const id = idiomaValido(novo) ?? 'pt';
        try {
          localStorage.setItem(CHAVE, id);
        } catch {
          // sem localStorage: vale só nesta visita
        }
        setIdiomaState(id);
      },
    };
  }, [idioma]);
  return <IdiomaContext.Provider value={valor}>{children}</IdiomaContext.Provider>;
}

export function useIdioma() {
  return useContext(IdiomaContext);
}

export function useT() {
  return useContext(IdiomaContext).t;
}
