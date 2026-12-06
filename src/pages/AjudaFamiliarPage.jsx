import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { GOLPES } from '../data/golpes';
import { useAccessibility } from '../context/AccessibilityContext';
import AvisarFamiliar from '../components/AvisarFamiliar';
import AnotarOcorrido from '../components/AnotarOcorrido';

export default function AjudaFamiliarPage() {
  const { id } = useParams();
  const golpe = useMemo(
    () => (id ? GOLPES.find((item) => item.id === id) || null : null),
    [id]
  );
  const { registerPageSpeechText } = useAccessibility();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [golpe]);

  useEffect(() => {
    document.title =
      'Avisar um Familiar e Anotar Dados | Caí em um golpe. E agora?';
    const text = [
      'Ferramentas práticas de apoio.',
      golpe ? `Situação selecionada: ${golpe.titulo}.` : '',
      'Nesta tela você pode gerar uma mensagem calma para avisar um familiar pelo WhatsApp ou copiar a mensagem, e também anotar as informações importantes do ocorrido. Suas anotações ficam salvas apenas neste aparelho e não são enviadas para a internet.',
    ]
      .filter(Boolean)
      .join(' ');
    return registerPageSpeechText(text);
  }, [golpe, registerPageSpeechText]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      <div className="flex flex-wrap gap-3">
        <Link
          to={golpe ? `/golpe/${golpe.id}` : '/'}
          className="btn-secondary inline-flex items-center justify-center rounded-xl px-5 py-3 text-base font-bold no-underline"
        >
          <span>← Voltar ao guia</span>
        </Link>
        <Link
          to="/"
          className="btn-secondary inline-flex items-center justify-center rounded-xl px-5 py-3 text-base font-bold no-underline"
        >
          <span>Ir para o início</span>
        </Link>
      </div>

      <section className="card-surface rounded-2xl p-5 sm:p-7">
        <AvisarFamiliar initialGolpeId={golpe?.id || ''} />
      </section>

      <section className="card-surface rounded-2xl p-5 sm:p-7">
        <AnotarOcorrido golpeId={golpe?.id || ''} />
      </section>
    </div>
  );
}
