import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { GOLPES } from '../data/golpes';
import { useAccessibility } from '../context/AccessibilityContext';
import AvaliarGuiaForm from '../components/AvaliarGuiaForm';

export default function AvaliacaoPage() {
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
    document.title = 'Avaliar o Guia | Caí em um golpe. E agora?';
    return registerPageSpeechText(
      'Avaliar o Guia. Suas respostas são anônimas e ajudam nossa pesquisa a melhorar este guia para pessoas que passaram por golpes digitais. Você vai responder sobre o cenário consultado, seu perfil, nota de clareza de 1 a 5, nota de utilidade de 1 a 5, se conseguiu usar o site sozinho, duas perguntas rápidas sobre os cuidados importantes e um espaço opcional para sugestões.'
    );
  }, [registerPageSpeechText]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-5 flex flex-wrap gap-3">
        {golpe && (
          <Link
            to={`/golpe/${golpe.id}`}
            className="btn-secondary inline-flex items-center justify-center rounded-xl px-5 py-3 text-base font-bold no-underline"
          >
            <span>← Voltar ao guia</span>
          </Link>
        )}
        <Link
          to="/"
          className="btn-secondary inline-flex items-center justify-center rounded-xl px-5 py-3 text-base font-bold no-underline"
        >
          <span>← Voltar ao início</span>
        </Link>
      </div>

      <section className="card-surface rounded-2xl p-5 sm:p-7">
        <AvaliarGuiaForm initialGolpeId={golpe?.id || ''} />
      </section>
    </div>
  );
}
