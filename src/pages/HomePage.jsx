import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, MessageSquareHeart, PhoneCall } from 'lucide-react';
import { GOLPES } from '../data/golpes';
import ScamIcon from '../components/ScamIcon';
import { useAccessibility } from '../context/AccessibilityContext';
import { startGuideSession } from '../utils/journeyTracker';

export default function HomePage() {
  const { registerPageSpeechText } = useAccessibility();

  useEffect(() => {
    document.title = 'Caí em um golpe. E agora?';

    const speechText = [
      'Caí em um golpe. E agora?',
      'Respire fundo. Vamos resolver um passo de cada vez.',
      'Você não está sozinho e não precisa ter vergonha. Escolha a situação que mais se parece com o que aconteceu para ver as orientações em ordem simples.',
      'Lembrete importante: se houve dinheiro, Pix ou cartão envolvido, ligue para o seu banco antes mesmo de fazer o Boletim de Ocorrência.',
      'As 6 situações disponíveis nesta tela são:',
      ...GOLPES.map(
        (golpe, idx) =>
          `Opção ${idx + 1}: ${golpe.titulo}. ${golpe.descricaoCurta}`
      ),
    ].join(' ');

    return registerPageSpeechText(speechText);
  }, [registerPageSpeechText]);

  return (
    <div>
      {/* Cabeçalho acolhedor */}
      <section className="hero-surface">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-11">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-3.5 py-1.5 text-sm font-semibold">
            <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Caí em um golpe. E agora?</span>
          </div>

          <h1 className="mt-4 text-2xl font-bold leading-tight sm:text-4xl">
            Respire fundo. Vamos resolver um passo de cada vez.
          </h1>

          <p className="mt-3 max-w-3xl text-base leading-relaxed opacity-95 sm:text-lg">
            Você não precisa ter vergonha e não está sozinho. Escolha abaixo o
            que aconteceu para ver orientações claras, diretas e sem palavras
            difíceis.
          </p>

          <div className="mt-5 flex items-start gap-3 rounded-2xl border-2 border-white/35 bg-white/10 p-4 text-sm sm:text-base">
            <PhoneCall
              className="mt-0.5 h-5 w-5 shrink-0"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <strong>Dica rápida antes de começar:</strong> se houve Pix,
              cartão ou senha de banco envolvidos,{' '}
              <strong>ligue para o seu banco primeiro</strong> — não espere
              fazer o Boletim de Ocorrência antes de avisar o banco.
            </p>
          </div>
        </div>
      </section>

      {/* Lista dos 6 cartões de golpe */}
      <section
        className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 sm:pt-10"
        aria-labelledby="titulo-situacoes"
      >
        <div className="mb-6">
          <h2
            id="titulo-situacoes"
            className="text-xl font-bold text-[var(--text-main)] sm:text-2xl"
          >
            Qual situação aconteceu com você?
          </h2>
          <p className="mt-1.5 text-base text-muted-theme">
            Toque ou clique no cartão que melhor descreve o problema para abrir o
            passo a passo completo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {GOLPES.map((golpe, index) => (
            <Link
              key={golpe.id}
              to={`/golpe/${golpe.id}`}
              onClick={() => startGuideSession(golpe.id)}
              className="card-surface card-interactive group flex flex-col justify-between rounded-2xl p-5 sm:p-6 no-underline"
            >
              <div>
                <div className="flex items-start gap-4">
                  <div className="icon-chip flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl">
                    <ScamIcon name={golpe.icone} className="h-7 w-7" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-theme">
                      Situação {index + 1} de {GOLPES.length}
                    </span>
                    <h3 className="mt-1 text-lg font-bold leading-snug text-[var(--text-main)] sm:text-xl">
                      {golpe.titulo}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-base leading-relaxed text-muted-theme">
                  {golpe.descricaoCurta}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[var(--border-subtle)]">
                <span className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-base font-bold">
                  <span>Ver o que fazer agora</span>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 card-surface flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h3 className="text-lg font-bold text-[var(--text-main)]">
              Já consultou o guia? Ajude nossa pesquisa
            </h3>
            <p className="mt-1 text-sm text-muted-theme sm:text-base">
              Sua avaliação rápida e anônima ajuda a melhorar este serviço
              educativo para mais pessoas.
            </p>
          </div>
          <Link
            to="/avaliacao"
            className="btn-secondary inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-bold no-underline sm:w-auto"
          >
            <MessageSquareHeart
              className="h-5 w-5 shrink-0"
              aria-hidden="true"
            />
            <span>Avaliar o Guia</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
