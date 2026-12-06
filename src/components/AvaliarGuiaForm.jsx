import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Loader2,
  RefreshCw,
  Send,
} from 'lucide-react';
import { GOLPES } from '../data/golpes';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { useAccessibility } from '../context/AccessibilityContext';
import {
  getLastActiveGolpeId,
  getNavigationElapsedSeconds,
} from '../utils/journeyTracker';

const BACKUP_STORAGE_KEY = 'cai_em_um_golpe_avaliacoes_backup_v1';

const PERFIL_OPTIONS = [
  'Sofri um golpe',
  'Sou familiar/cuidador',
  'Estou testando o site',
];

const SCALE_VALUES = [1, 2, 3, 4, 5];

const SEM_CENARIO_VALUE = 'nenhum-especifico';

function saveLocalBackup(payload, reason) {
  try {
    const raw = window.localStorage.getItem(BACKUP_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const entry = {
      idLocal: `local_${Date.now()}`,
      salvoEm: new Date().toISOString(),
      sincronizado: false,
      motivo: reason,
      payload,
    };
    list.push(entry);
    window.localStorage.setItem(BACKUP_STORAGE_KEY, JSON.stringify(list));
    return entry;
  } catch {
    return null;
  }
}

export default function AvaliarGuiaForm({ initialGolpeId = '' }) {
  const { getUsedAccessibilityFeatures } = useAccessibility();
  const mountedAtRef = useRef(Date.now());

  const resolvedInitialId = useMemo(() => {
    if (initialGolpeId && GOLPES.some((g) => g.id === initialGolpeId)) {
      return initialGolpeId;
    }
    const lastId = getLastActiveGolpeId();
    if (lastId && GOLPES.some((g) => g.id === lastId)) {
      return lastId;
    }
    return '';
  }, [initialGolpeId]);

  const [selectedGolpeId, setSelectedGolpeId] = useState(
    resolvedInitialId || SEM_CENARIO_VALUE
  );
  const [perfilUsuario, setPerfilUsuario] = useState('');
  const [clarezaNota, setClarezaNota] = useState(null);
  const [utilidadeNota, setUtilidadeNota] = useState(null);
  const [usouSemAjuda, setUsouSemAjuda] = useState(null);
  const [entendeuNaoEsperarBo, setEntendeuNaoEsperarBo] = useState(null);
  const [entendeuMedNaoGarante, setEntendeuMedNaoGarante] = useState(null);
  const [dificuldadeOuSugestao, setDificuldadeOuSugestao] = useState('');

  const [validationError, setValidationError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null); // { type: 'success' | 'backup', message: string, payload: object }

  useEffect(() => {
    if (resolvedInitialId) {
      setSelectedGolpeId(resolvedInitialId);
    }
  }, [resolvedInitialId]);

  const cenarioEscolhidoLabel = useMemo(() => {
    if (selectedGolpeId === SEM_CENARIO_VALUE) {
      return 'Não escolhi um golpe específico';
    }
    const found = GOLPES.find((g) => g.id === selectedGolpeId);
    return found ? found.titulo : 'Não escolhi um golpe específico';
  }, [selectedGolpeId]);

  const buildPayload = () => {
    const activeIdForTimer =
      selectedGolpeId !== SEM_CENARIO_VALUE ? selectedGolpeId : null;

    return {
      cenario_escolhido: cenarioEscolhidoLabel,
      perfil_usuario: perfilUsuario,
      clareza_nota: clarezaNota,
      utilidade_nota: utilidadeNota,
      usou_sem_ajuda: usouSemAjuda,
      entendeu_nao_esperar_bo: entendeuNaoEsperarBo,
      entendeu_med_nao_garante: entendeuMedNaoGarante,
      dificuldade_ou_sugestao: dificuldadeOuSugestao.trim() || null,
      usou_acessibilidade: getUsedAccessibilityFeatures(),
      tempo_navegacao_segundos: getNavigationElapsedSeconds(
        activeIdForTimer,
        mountedAtRef.current
      ),
    };
  };

  const sendToSupabase = async (payload) => {
    setIsSubmitting(true);
    setValidationError('');

    if (!isSupabaseConfigured || !supabase) {
      saveLocalBackup(payload, 'supabase_nao_configurado');
      setSubmitResult({
        type: 'backup',
        canRetry: false,
        payload,
        message:
          'Obrigado por responder! O envio online ainda não está configurado neste ambiente, mas salvamos sua avaliação com segurança neste aparelho para não perder nenhuma resposta.',
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const { error } = await supabase.from('avaliacoes_mvp').insert([payload]);

      if (error) {
        throw error;
      }

      setSubmitResult({
        type: 'success',
        canRetry: false,
        payload,
        message:
          'Sua avaliação foi enviada com sucesso! Muito obrigado por ajudar nossa pesquisa a tornar este guia ainda mais claro e acolhedor.',
      });
    } catch (err) {
      saveLocalBackup(payload, err?.message || 'erro_envio_supabase');
      setSubmitResult({
        type: 'backup',
        canRetry: true,
        payload,
        message:
          'Não conseguimos enviar pela internet neste momento, mas fique tranquilo: salvamos um backup da sua resposta neste aparelho para que nada se perca.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !perfilUsuario ||
      clarezaNota === null ||
      utilidadeNota === null ||
      usouSemAjuda === null ||
      entendeuNaoEsperarBo === null ||
      entendeuMedNaoGarante === null
    ) {
      setValidationError(
        'Por favor, responda todas as perguntas marcadas acima antes de enviar. É rapidinho!'
      );
      return;
    }

    const payload = buildPayload();
    await sendToSupabase(payload);
  };

  if (submitResult) {
    const isSuccess = submitResult.type === 'success';

    return (
      <div className="space-y-5 py-4 text-center">
        {isSuccess ? (
          <CheckCircle2
            className="mx-auto h-16 w-16 text-brand-theme"
            aria-hidden="true"
          />
        ) : (
          <Database
            className="mx-auto h-16 w-16 text-brand-theme"
            aria-hidden="true"
          />
        )}

        <h1 className="text-2xl font-bold text-[var(--text-main)] sm:text-3xl">
          {isSuccess
            ? 'Muito obrigado pela sua ajuda!'
            : 'Resposta salva com segurança neste aparelho!'}
        </h1>

        <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-theme sm:text-lg">
          {submitResult.message}
        </p>

        <div className="pt-3 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {submitResult.canRetry && (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => sendToSupabase(submitResult.payload)}
              className="btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-bold cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2
                    className="h-5 w-5 animate-spin shrink-0"
                    aria-hidden="true"
                  />
                  <span>Tentando enviar...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Tentar enviar novamente</span>
                </>
              )}
            </button>
          )}

          <Link
            to="/"
            className="btn-primary inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-base font-bold no-underline"
          >
            <span>Voltar ao início</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-[var(--text-main)] sm:text-3xl">
        Avaliar o Guia
      </h1>
      <p className="mt-2 text-base leading-relaxed text-muted-theme">
        Suas respostas são anônimas e ajudam nossa pesquisa a melhorar este guia
        para pessoas que passaram por golpes digitais. Leva menos de 1 minuto.
      </p>

      <form className="mt-7 space-y-7" onSubmit={handleSubmit} noValidate>
        {/* 1. Cenário escolhido */}
        <div>
          <label
            htmlFor="avaliacao-cenario"
            className="block text-lg font-bold text-[var(--text-main)]"
          >
            1. Qual guia você consultou?
          </label>
          <p className="mt-1 text-sm text-muted-theme">
            {resolvedInitialId
              ? 'Já preenchemos automaticamente com o último golpe que você abriu.'
              : 'Escolha abaixo qual situação você leu no guia.'}
          </p>
          <select
            id="avaliacao-cenario"
            value={selectedGolpeId}
            onChange={(e) => setSelectedGolpeId(e.target.value)}
            className="input-field mt-2 w-full rounded-xl px-4 py-3 text-base font-medium"
          >
            {GOLPES.map((golpe) => (
              <option key={golpe.id} value={golpe.id}>
                {golpe.titulo}
              </option>
            ))}
            <option value={SEM_CENARIO_VALUE}>
              Não escolhi um golpe específico
            </option>
          </select>
        </div>

        {/* 2. Perfil do usuário */}
        <fieldset className="space-y-3">
          <legend className="text-lg font-bold text-[var(--text-main)]">
            2. Qual é a sua situação hoje?
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {PERFIL_OPTIONS.map((option) => {
              const selected = perfilUsuario === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setPerfilUsuario(option);
                    setValidationError('');
                  }}
                  aria-pressed={selected}
                  className={`${
                    selected ? 'btn-primary' : 'btn-secondary'
                  } inline-flex min-h-[54px] w-full items-center justify-center rounded-xl px-4 py-3 text-center text-base font-bold cursor-pointer`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 3. Clareza (1 a 5) */}
        <fieldset className="space-y-3">
          <legend className="text-lg font-bold text-[var(--text-main)]">
            3. As orientações foram fáceis de entender?
          </legend>
          <p className="text-sm text-muted-theme">
            Toque em uma nota de <strong>1</strong> (muito difícil) até{' '}
            <strong>5</strong> (muito fácil).
          </p>
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {SCALE_VALUES.map((nota) => {
              const selected = clarezaNota === nota;
              return (
                <button
                  key={nota}
                  type="button"
                  onClick={() => {
                    setClarezaNota(nota);
                    setValidationError('');
                  }}
                  aria-pressed={selected}
                  aria-label={`Nota ${nota} de 5 para clareza`}
                  className={`${
                    selected ? 'btn-primary' : 'btn-secondary'
                  } inline-flex min-h-[58px] flex-col items-center justify-center rounded-xl px-2 py-3 text-xl font-extrabold cursor-pointer sm:text-2xl`}
                >
                  <span>{nota}</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-between text-xs font-semibold text-muted-theme sm:text-sm">
            <span>1 · Muito difícil</span>
            <span>5 · Muito fácil</span>
          </div>
        </fieldset>

        {/* 4. Utilidade (1 a 5) */}
        <fieldset className="space-y-3">
          <legend className="text-lg font-bold text-[var(--text-main)]">
            4. Este guia ajudou a saber o que fazer?
          </legend>
          <p className="text-sm text-muted-theme">
            Toque em uma nota de <strong>1</strong> (ajudou pouco) até{' '}
            <strong>5</strong> (ajudou muito).
          </p>
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {SCALE_VALUES.map((nota) => {
              const selected = utilidadeNota === nota;
              return (
                <button
                  key={nota}
                  type="button"
                  onClick={() => {
                    setUtilidadeNota(nota);
                    setValidationError('');
                  }}
                  aria-pressed={selected}
                  aria-label={`Nota ${nota} de 5 para utilidade`}
                  className={`${
                    selected ? 'btn-primary' : 'btn-secondary'
                  } inline-flex min-h-[58px] flex-col items-center justify-center rounded-xl px-2 py-3 text-xl font-extrabold cursor-pointer sm:text-2xl`}
                >
                  <span>{nota}</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-between text-xs font-semibold text-muted-theme sm:text-sm">
            <span>1 · Ajudou pouco</span>
            <span>5 · Ajudou muito</span>
          </div>
        </fieldset>

        {/* 5. Autonomia */}
        <fieldset className="space-y-3">
          <legend className="text-lg font-bold text-[var(--text-main)]">
            5. Você conseguiu usar o site sozinho, sem precisar de ajuda?
          </legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setUsouSemAjuda(true);
                setValidationError('');
              }}
              aria-pressed={usouSemAjuda === true}
              className={`${
                usouSemAjuda === true ? 'btn-primary' : 'btn-secondary'
              } inline-flex min-h-[54px] w-full items-center justify-center rounded-xl px-5 py-3 text-base font-bold cursor-pointer`}
            >
              Sim, consegui sozinho
            </button>
            <button
              type="button"
              onClick={() => {
                setUsouSemAjuda(false);
                setValidationError('');
              }}
              aria-pressed={usouSemAjuda === false}
              className={`${
                usouSemAjuda === false ? 'btn-primary' : 'btn-secondary'
              } inline-flex min-h-[54px] w-full items-center justify-center rounded-xl px-5 py-3 text-base font-bold cursor-pointer`}
            >
              Não, precisei de ajuda
            </button>
          </div>
        </fieldset>

        {/* Checagem rápida de compreensão */}
        <div className="preview-box space-y-6 rounded-2xl p-4 sm:p-6">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-wide text-brand-theme">
              Checagem rápida de compreensão
            </p>
            <p className="mt-1 text-base text-muted-theme">
              Não é uma prova — queremos saber se o nosso texto conseguiu
              explicar bem esses dois pontos importantes.
            </p>
          </div>

          {/* 6. Entendeu que NÃO deve esperar o B.O. */}
          <fieldset className="space-y-3">
            <legend className="text-lg font-bold text-[var(--text-main)]">
              6. Segundo o guia, você precisa esperar fazer o Boletim de
              Ocorrência antes de avisar o banco?
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setEntendeuNaoEsperarBo(true);
                  setValidationError('');
                }}
                aria-pressed={entendeuNaoEsperarBo === true}
                className={`${
                  entendeuNaoEsperarBo === true
                    ? 'btn-primary'
                    : 'btn-secondary'
                } inline-flex min-h-[54px] w-full items-center justify-center rounded-xl px-4 py-3 text-center text-base font-bold cursor-pointer`}
              >
                Não, devo avisar o banco primeiro
              </button>
              <button
                type="button"
                onClick={() => {
                  setEntendeuNaoEsperarBo(false);
                  setValidationError('');
                }}
                aria-pressed={entendeuNaoEsperarBo === false}
                className={`${
                  entendeuNaoEsperarBo === false
                    ? 'btn-primary'
                    : 'btn-secondary'
                } inline-flex min-h-[54px] w-full items-center justify-center rounded-xl px-4 py-3 text-center text-base font-bold cursor-pointer`}
              >
                Sim
              </button>
            </div>
          </fieldset>

          {/* 7. Entendeu que o MED NÃO garante devolução */}
          <fieldset className="space-y-3">
            <legend className="text-lg font-bold text-[var(--text-main)]">
              7. Segundo o guia, pedir o MED garante que o dinheiro será
              devolvido?
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  setEntendeuMedNaoGarante(true);
                  setValidationError('');
                }}
                aria-pressed={entendeuMedNaoGarante === true}
                className={`${
                  entendeuMedNaoGarante === true
                    ? 'btn-primary'
                    : 'btn-secondary'
                } inline-flex min-h-[54px] w-full items-center justify-center rounded-xl px-4 py-3 text-center text-base font-bold cursor-pointer`}
              >
                Não garante
              </button>
              <button
                type="button"
                onClick={() => {
                  setEntendeuMedNaoGarante(false);
                  setValidationError('');
                }}
                aria-pressed={entendeuMedNaoGarante === false}
                className={`${
                  entendeuMedNaoGarante === false
                    ? 'btn-primary'
                    : 'btn-secondary'
                } inline-flex min-h-[54px] w-full items-center justify-center rounded-xl px-4 py-3 text-center text-base font-bold cursor-pointer`}
              >
                Sim, garante
              </button>
            </div>
          </fieldset>
        </div>

        {/* 8. Dificuldade ou sugestão (opcional) */}
        <div>
          <label
            htmlFor="avaliacao-sugestao"
            className="block text-lg font-bold text-[var(--text-main)]"
          >
            8. Teve alguma dificuldade ou sugestão de melhoria? (opcional)
          </label>
          <textarea
            id="avaliacao-sugestao"
            rows={3}
            value={dificuldadeOuSugestao}
            onChange={(e) => setDificuldadeOuSugestao(e.target.value)}
            placeholder="Se quiser, conte aqui o que achou confuso ou o que podemos melhorar..."
            className="input-field mt-2 w-full rounded-xl px-4 py-3 text-base"
          />
        </div>

        {/* Mensagem de validação */}
        {validationError && (
          <div
            role="alert"
            className="box-urgent flex items-start gap-3 rounded-xl p-4 text-base font-bold"
          >
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0"
              aria-hidden="true"
            />
            <span>{validationError}</span>
          </div>
        )}

        {/* Botão de envio com estado de carregamento */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl px-6 py-4 text-lg font-bold cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2
                  className="h-5 w-5 animate-spin shrink-0"
                  aria-hidden="true"
                />
                <span>Enviando avaliação...</span>
              </>
            ) : (
              <>
                <Send className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Enviar avaliação</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
