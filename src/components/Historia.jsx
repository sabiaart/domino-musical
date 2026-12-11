import Painel from './Painel.jsx';
import { useT } from '../i18n/index.jsx';

// Breve história do dominó e das notas musicais, aberta pelo botão
// "História do jogo" no menu (pedido do Pedro). O texto fica nos arquivos de
// idioma (src/i18n).
export default function Historia({ onClose }) {
  const t = useT();
  return (
    <Painel id="historia-titulo" titulo={t('historiaTitulo')} onClose={onClose}>
      {t('historiaCorpo')}
    </Painel>
  );
}
