import Painel from './Painel.jsx';
import { useT } from '../i18n/index.jsx';

// "Como praticar": passos para treinar o solfejo com o jogo, aberto pelo
// botão do menu (texto combinado com o Pedro; fica nos arquivos de idioma).
export default function Praticar({ onClose }) {
  const t = useT();
  return (
    <Painel
      id="praticar-titulo"
      titulo={t('praticarTitulo')}
      subtitulo={t('praticarSubtitulo')}
      onClose={onClose}
    >
      {t('praticarCorpo')}
    </Painel>
  );
}
