import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { IdiomaProvider } from './i18n/index.jsx';
import { aplicarAjustesDeAbertura } from './ui/sound.js';
import './styles/global.css';

// Toda vez que o jogo abre, a primeira partida começa com os mesmos ajustes de
// som (pedido do Pedro); mudanças valem até fechar a página.
aplicarAjustesDeAbertura();

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <IdiomaProvider>
      <App />
    </IdiomaProvider>
  </React.StrictMode>
);
