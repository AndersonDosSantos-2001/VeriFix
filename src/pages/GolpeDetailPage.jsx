import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Lightbulb,
  MessageSquareHeart,
  RotateCcw,
  ShieldAlert,
  Siren,
  Square,
  Users,
  Volume2,
} from 'lucide-react';
import { GOLPES } from '../data/golpes';
import ScamIcon from '../components/ScamIcon';
import AvisarFamiliar from '../components/AvisarFamiliar';
import AnotarOcorrido from '../components/AnotarOcorrido';
import CanaisOficiaisSection from '../components/CanaisOficiaisSection';
import SupportModal from '../components/SupportModal';
import { useAccessibility } from '../context/AccessibilityContext';
import {
  ensureGuideSession,
  loadChecklistProgress,
  recordGuideCompletion,
  resetChecklistProgress,
  saveChecklistProgress,
} from '../utils/journeyTracker';

export default function GolpeDetailPage() {
  const { id } = useParams();
  const golpe = useMemo(
    () => GOLPES.find((item) => item.id === id) || null,
    [id]
  );
  const {
    registerPageSpeechText,
    speechSupported,
    speechStatus,
    speechSourceId,
    toggleStepReading,
  } = useAccessibility();

  const [checkedSteps, setCheckedSteps] = useState(() =>
    golpe ? loadChecklistProgress(golpe.id) : {}
  );
  const [resetMessage, setResetMessage] = useState('');
  const [activeModal, setActiveModal] = useState(null); // 'avisar' | 'anotar' | null

  // Garante timestamp de início e carrega o progresso salvo em localStorage para este golpe
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (golpe) {
      ensureGuideSession(golpe.id);
      setCheckedSteps(loadChecklistProgress(golpe.id));
      setResetMessage('');
      setActiveModal(null);
    }
  }, [golpe]);

  // Registra o texto estruturado para o botão global "Ouvir esta página"
  useEffect(() => {
    if (!golpe) {
      document.title = 'Situação não encontrada | Caí em um golpe. E agora?';
      return registerPageSpeechText(
        'Situação não encontrada. Use o botão Voltar e escolher outro golpe para escolher uma das orientações disponíveis.'
      );
    }

    document.title = `${golpe.titulo} | Caí em um golpe. E agora?`;

    const speechSections = [
      `Guia para a situação: ${golpe.titulo}.`,
      `Ação Urgente, faça agora: ${golpe.resumoUrgente}`,
      'Cuidados críticos importantes: Primeiro, fale com o banco antes de fazer o Boletim de Ocorrência. Segundo, o MED não garante reembolso automático, ele é um pedido de análise entre os bancos.',
      `Aviso sobre este golpe: ${golpe.alertaImportante}`,
      `Agora vamos ao passo a passo em ordem. São ${golpe.etapas.length} passos.`,
      ...golpe.etapas.map((etapa, idx) => {
        const prefixoUrgente = etapa.urgente ? 'Faça primeiro. ' : '';
        return `Passo ${idx + 1}: ${prefixoUrgente}${etapa.titulo}. ${etapa.instrucaoSimples} Dica prática: ${etapa.dicaPratica}`;
      }),
    ];

    return registerPageSpeechText(speechSections.join(' '));
  }, [golpe, registerPageSpeechText]);

  const totalSteps = golpe ? golpe.etapas.length : 0;
  const completedCount = golpe
    ? golpe.etapas.filter((etapa) => Boolean(checkedSteps[etapa.id])).length
    : 0;
  const progressPercent =
    totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  const handleToggleStep = (stepId) => {
    if (!golpe) return;
    setResetMessage('');
    setCheckedSteps((prev) => {
      const next = { ...prev, [stepId]: !prev[stepId] };
      saveChecklistProgress(golpe.id, next);

      const nextDoneCount = golpe.etapas.filter((e) => Boolean(next[e.id])).length;
      if (nextDoneCount === golpe.etapas.length && golpe.etapas.length > 0) {
        recordGuideCompletion(golpe.id);
      }
      return next;
    });
  };

  const handleResetChecklist = () => {
    if (!golpe) return;
    resetChecklistProgress(golpe.id);
    setCheckedSteps({});
    setResetMessage('Checklist zerado. Você pode recomeçar com calma.');
  };

  if (!golpe) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="card-surface rounded-2xl p-6 text-center sm:p-8">
          <h1 className="text-2xl font-bold">
            Não encontramos essa orientação
          </h1>
          <p className="mt-3 text-base text-muted-theme">
            Volte para a tela inicial e escolha uma das 6 situações disponíveis.
          </p>
          <div className="mt-6">
            <Link
              to="/"
              className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-bold no-underline"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              <span>Voltar e escolher outro golpe</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Botão grande e visível de retorno */}
      <div className="mb-4">
        <Link
          to="/"
          className="btn-secondary inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-base font-bold no-underline sm:w-auto"
        >
          <span>← Voltar e escolher outro golpe</span>
        </Link>
      </div>

      {/* Ferramentas práticas de apoio no topo do guia */}
      <section
        className="card-surface mb-5 rounded-2xl p-4 sm:p-5"
        aria-label="Ferramentas rápidas de apoio"
      >
        <p className="text-sm font-bold uppercase tracking-wide text-brand-theme">
          Apoio rápido durante o atendimento
        </p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setActiveModal('avisar')}
            className="btn-whatsapp inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-4 py-3 text-base font-bold cursor-pointer"
          >
            <Users className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Avisar um Familiar</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('anotar')}
            className="btn-secondary inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-4 py-3 text-base font-bold cursor-pointer"
          >
            <ClipboardList className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Anotar Informações do Ocorrido</span>
          </button>
        </div>
      </section>

      {/* Cabeçalho com o nome da situação escolhida */}
      <section className="card-surface rounded-2xl p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="icon-chip flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl">
            <ScamIcon name={golpe.icone} className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-brand-theme">
              Guia de orientação passo a passo
            </p>
            <h1 className="mt-1 text-2xl font-bold leading-tight text-[var(--text-main)] sm:text-3xl">
              {golpe.titulo}
            </h1>
            <p className="mt-2 text-base leading-relaxed text-muted-theme">
              {golpe.descricaoCurta}
            </p>
          </div>
        </div>
      </section>

      {/* Card de destaque: Ação Urgente (Faça Agora) */}
      <section
        className="box-urgent mt-5 rounded-2xl p-5 sm:p-6"
        aria-labelledby="titulo-acao-urgente"
      >
        <div className="flex items-start gap-3">
          <Siren className="mt-0.5 h-7 w-7 shrink-0" aria-hidden="true" />
          <div>
            <h2
              id="titulo-acao-urgente"
              className="text-lg font-extrabold uppercase tracking-wide sm:text-xl"
            >
              Ação Urgente (Faça Agora)
            </h2>
            <p className="mt-2 text-base font-semibold leading-relaxed sm:text-lg">
              {golpe.resumoUrgente}
            </p>
          </div>
        </div>
      </section>

      {/* Barra de Progresso visual em tempo real */}
      <section
        className="card-surface mt-5 rounded-2xl p-5 sm:p-6"
        aria-labelledby="titulo-progresso"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <ClipboardCheck
              className="h-6 w-6 shrink-0 text-brand-theme"
              aria-hidden="true"
            />
            <h2
              id="titulo-progresso"
              className="text-lg font-bold text-[var(--text-main)]"
            >
              {completedCount} de {totalSteps} passos concluídos -{' '}
              {progressPercent}%
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetChecklist}
            disabled={completedCount === 0}
            className="btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Recomeçar checklist</span>
          </button>
        </div>

        <div
          className="progress-track mt-3.5 h-5 w-full overflow-hidden rounded-full"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progresso do guia: ${completedCount} de ${totalSteps} passos concluídos, ${progressPercent}%`}
        >
          <div
            className="progress-fill h-full rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {progressPercent === 100 && (
          <p className="mt-3 flex items-center gap-2 text-base font-bold text-brand-theme">
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>
              Muito bem! Você concluiu todos os passos deste guia. Se precisar,
              anote os dados ou peça ajuda a um familiar logo abaixo.
            </span>
          </p>
        )}

        {resetMessage && (
          <p className="mt-2.5 text-sm font-semibold text-muted-theme" role="status">
            {resetMessage}
          </p>
        )}
      </section>

      {/* Quadro de aviso fixo e fácil de ler reforçando os cuidados críticos */}
      <section
        className="box-alert mt-5 rounded-2xl p-5 sm:p-6"
        aria-labelledby="titulo-cuidados-criticos"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle
            className="mt-0.5 h-6 w-6 shrink-0"
            aria-hidden="true"
          />
          <div className="space-y-3">
            <h2
              id="titulo-cuidados-criticos"
              className="text-lg font-extrabold sm:text-xl"
            >
              Cuidados críticos — leia antes de agir
            </h2>

            <ul className="space-y-2.5 text-base leading-relaxed list-disc pl-5">
              <li>
                <strong>
                  Fale com o banco ANTES de fazer o Boletim de Ocorrência (B.O.):
                </strong>{' '}
                não espere o B.O. ficar pronto para ligar para o seu banco.
                Avisar o banco primeiro é o que pode ajudar a bloquear a conta
                ou o dinheiro rapidamente.
              </li>
              <li>
                <strong>O MED não garante reembolso automático:</strong> o
                Mecanismo Especial de Devolução do Pix é um pedido oficial de
                análise entre os bancos. O dinheiro só volta se o golpe for
                confirmado e ainda houver saldo na conta de quem recebeu.
              </li>
            </ul>

            <div className="border-t border-current/25 pt-3 text-base leading-relaxed">
              <p className="flex items-start gap-2">
                <ShieldAlert
                  className="mt-1 h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  <strong>Sobre este caso:</strong> {golpe.alertaImportante}
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lista de Etapas com Checklist Interativo */}
      <section className="mt-8" aria-labelledby="titulo-etapas">
        <div className="mb-4">
          <h2
            id="titulo-etapas"
            className="text-xl font-bold text-[var(--text-main)] sm:text-2xl"
          >
            Siga cada passo com calma
          </h2>
          <p className="mt-1 text-base text-muted-theme">
            Marque cada passo conforme for concluindo. Seu progresso fica salvo
            neste aparelho.
          </p>
        </div>

        <ol className="space-y-5">
          {golpe.etapas.map((etapa, index) => {
            const isDone = Boolean(checkedSteps[etapa.id]);
            const isThisStepPlaying =
              speechSourceId === etapa.id && speechStatus !== 'idle';

            const stepSpeechText = [
              `Passo ${index + 1}.`,
              etapa.urgente ? 'Faça primeiro.' : '',
              `${etapa.titulo}.`,
              etapa.instrucaoSimples,
              `Dica prática: ${etapa.dicaPratica}`,
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <li
                key={etapa.id}
                className={`card-surface rounded-2xl p-5 sm:p-6 ${
                  isDone ? 'step-done' : ''
                }`}
              >
                {/* Cabeçalho do Card: Número do passo, etiqueta FAÇA PRIMEIRO e botão Ouvir este passo */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="badge-step inline-flex items-center justify-center rounded-xl px-3.5 py-1.5 text-base font-extrabold">
                      Passo {index + 1}
                    </span>

                    {etapa.urgente && (
                      <span className="badge-urgent inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider">
                        <Siren className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>FAÇA PRIMEIRO</span>
                      </span>
                    )}

                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-theme">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Concluído</span>
                      </span>
                    )}
                  </div>

                  {/* Botão pequeno "Ouvir este passo" usando Web Speech API (pt-BR) */}
                  <button
                    type="button"
                    onClick={() => toggleStepReading(etapa.id, stepSpeechText)}
                    disabled={!speechSupported}
                    data-active={isThisStepPlaying ? 'true' : 'false'}
                    aria-label={
                      isThisStepPlaying
                        ? `Parar áudio do Passo ${index + 1}`
                        : `Ouvir este passo: Passo ${index + 1}`
                    }
                    className="btn-audio-step inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-sm font-bold cursor-pointer"
                  >
                    {isThisStepPlaying ? (
                      <>
                        <Square
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Parar áudio</span>
                      </>
                    ) : (
                      <>
                        <Volume2
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Ouvir este passo</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Título e instrução simples */}
                <h3
                  className={`mt-4 text-lg font-bold leading-snug text-[var(--text-main)] sm:text-xl ${
                    isDone ? 'line-through decoration-2 opacity-90' : ''
                  }`}
                >
                  {etapa.titulo}
                </h3>

                <p className="mt-2.5 text-base leading-relaxed text-[var(--text-main)]">
                  {etapa.instrucaoSimples}
                </p>

                {/* Dica prática */}
                <div className="box-tip mt-4 rounded-xl p-4">
                  <div className="flex items-start gap-2.5">
                    <Lightbulb
                      className="mt-0.5 h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed sm:text-base">
                      <strong>Dica prática:</strong> {etapa.dicaPratica}
                    </p>
                  </div>
                </div>

                {/* Checkbox grande e clicável: "Marcar como feito" */}
                <div className="mt-5">
                  <label
                    data-checked={isDone ? 'true' : 'false'}
                    className="step-checkbox-label inline-flex w-full cursor-pointer select-none items-center gap-3.5 rounded-xl px-4 py-3 font-bold sm:w-auto"
                  >
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() => handleToggleStep(etapa.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      data-checked={isDone ? 'true' : 'false'}
                      className="step-checkbox-box flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                    >
                      {isDone && <Check className="h-5 w-5 stroke-[3]" />}
                    </span>
                    <span className="text-base">
                      {isDone ? 'Feito (desmarcar)' : 'Marcar como feito'}
                    </span>
                  </label>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Ferramentas de apoio e avaliação na parte inferior do guia */}
      <section
        className="card-surface mt-10 rounded-2xl p-5 sm:p-7"
        aria-labelledby="titulo-proximos-passos"
      >
        <h2
          id="titulo-proximos-passos"
          className="text-xl font-bold text-[var(--text-main)]"
        >
          Ferramentas de apoio e próximos passos
        </h2>
        <p className="mt-1.5 text-base text-muted-theme">
          Avise alguém de confiança, organize os dados para falar com o banco ou
          nos ajude avaliando este guia.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setActiveModal('avisar')}
            className="btn-whatsapp inline-flex min-h-[56px] w-full items-center justify-center gap-3 rounded-xl px-5 py-4 text-center text-base font-bold cursor-pointer"
          >
            <Users className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span>Avisar um Familiar</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('anotar')}
            className="btn-primary inline-flex min-h-[56px] w-full items-center justify-center gap-3 rounded-xl px-5 py-4 text-center text-base font-bold cursor-pointer"
          >
            <ClipboardList className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span>Anotar Informações do Ocorrido</span>
          </button>
        </div>

        <div className="mt-4 border-t-2 border-[var(--border-subtle)] pt-4">
          <Link
            to={`/golpe/${golpe.id}/avaliacao`}
            className="btn-secondary inline-flex min-h-[56px] w-full items-center justify-center gap-3 rounded-xl px-5 py-4 text-center text-base font-bold no-underline"
          >
            <MessageSquareHeart
              className="h-6 w-6 shrink-0"
              aria-hidden="true"
            />
            <span>Avaliar este guia (Ajude nossa pesquisa)</span>
          </Link>
        </div>
      </section>

      {/* Seção de Canais Oficiais Úteis no rodapé do guia */}
      <CanaisOficiaisSection />

      {/* Modais acessíveis para as duas ferramentas */}
      <SupportModal
        isOpen={activeModal === 'avisar'}
        title="Avisar um Familiar"
        onClose={() => setActiveModal(null)}
      >
        <AvisarFamiliar initialGolpeId={golpe.id} />
      </SupportModal>

      <SupportModal
        isOpen={activeModal === 'anotar'}
        title="Anotar Informações do Ocorrido"
        onClose={() => setActiveModal(null)}
      >
        <AnotarOcorrido golpeId={golpe.id} />
      </SupportModal>
    </div>
  );
}
