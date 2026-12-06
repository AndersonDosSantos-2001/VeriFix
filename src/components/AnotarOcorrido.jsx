import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ClipboardList,
  Copy,
  Lock,
  MessageCircle,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { GOLPES } from '../data/golpes';
import { copyTextToClipboard } from '../utils/clipboard';

const NOTES_STORAGE_KEY = 'cai_em_um_golpe_registro_ocorrido_v1';

const EMPTY_FORM = {
  dataHora: '',
  valorEnvolvido: '',
  bancoOuApp: '',
  contatoGolpista: '',
  protocoloBanco: '',
  numeroBo: '',
  observacoes: '',
};

function loadSavedNotes(storageSlot) {
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    if (!raw) return EMPTY_FORM;
    const all = JSON.parse(raw);
    return { ...EMPTY_FORM, ...(all[storageSlot] || {}) };
  } catch {
    return EMPTY_FORM;
  }
}

function persistNotes(storageSlot, data) {
  try {
    const raw = window.localStorage.getItem(NOTES_STORAGE_KEY);
    const all = raw ? JSON.parse(raw) : {};
    all[storageSlot] = data;
    window.localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignora falha de armazenamento
  }
}

export default function AnotarOcorrido({ golpeId = '' }) {
  const storageSlot = golpeId || 'geral';
  const golpe = useMemo(
    () => (golpeId ? GOLPES.find((item) => item.id === golpeId) || null : null),
    [golpeId]
  );

  const [form, setForm] = useState(() => loadSavedNotes(storageSlot));
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    setForm(loadSavedNotes(storageSlot));
    setCopiedSummary(false);
    setConfirmClear(false);
  }, [storageSlot]);

  const hasAnyContent = Object.values(form).some((v) => v.trim().length > 0);

  const handleChange = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      persistNotes(storageSlot, next);
      return next;
    });
    setCopiedSummary(false);
    setConfirmClear(false);
    setSavedFeedback(true);
  };

  const resumoOrganizado = useMemo(() => {
    const lines = [
      '=== RESUMO DO OCORRIDO (PARA BANCO / DELEGACIA / FAMILIAR) ===',
      `Tipo de situação: ${golpe ? golpe.titulo : 'Golpe digital'}`,
      `Data e hora aproximada do golpe: ${
        form.dataHora.trim() || 'Não informado'
      }`,
      `Valor envolvido (R$): ${form.valorEnvolvido.trim() || 'Não informado'}`,
      `Banco ou aplicativo utilizado: ${
        form.bancoOuApp.trim() || 'Não informado'
      }`,
      `Chave Pix, telefone ou perfil do golpista: ${
        form.contatoGolpista.trim() || 'Não informado'
      }`,
      `Número de protocolo do banco: ${
        form.protocoloBanco.trim() || 'Ainda não registrado'
      }`,
      `Número do Boletim de Ocorrência (B.O.): ${
        form.numeroBo.trim() || 'Ainda não registrado'
      }`,
    ];

    if (form.observacoes.trim()) {
      lines.push(`Observações livres: ${form.observacoes.trim()}`);
    }

    return lines.join('\n');
  }, [form, golpe]);

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    resumoOrganizado
  )}`;

  const handleCopySummary = async () => {
    const ok = await copyTextToClipboard(resumoOrganizado);
    if (ok) {
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 4000);
    }
  };

  const handleConfirmClear = () => {
    setForm(EMPTY_FORM);
    persistNotes(storageSlot, EMPTY_FORM);
    setConfirmClear(false);
    setCopiedSummary(false);
    setSavedFeedback(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3">
        <div className="icon-chip flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
          <ClipboardList className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[var(--text-main)] sm:text-2xl">
            Anotar Informações do Ocorrido
          </h2>
          {golpe && (
            <p className="mt-0.5 text-sm font-bold text-brand-theme">
              Situação: {golpe.titulo}
            </p>
          )}
        </div>
      </div>

      {/* Aviso amigável de privacidade */}
      <div className="box-tip rounded-2xl p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div className="space-y-1 text-sm sm:text-base leading-relaxed">
            <p className="font-bold">
              Suas anotações ficam salvas apenas neste aparelho e não são
              enviadas para a internet.
            </p>
            <p>
              Para sua proteção, não escreva senhas de banco, códigos de SMS ou
              número completo de cartão.
            </p>
          </div>
        </div>
      </div>

      {/* Indicador discreto de salvamento automático */}
      {savedFeedback && (
        <p
          role="status"
          aria-live="polite"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-theme"
        >
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Alterações salvas automaticamente neste aparelho.</span>
        </p>
      )}

      {/* Campos simples com rótulos grandes */}
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="anotar-data-hora"
              className="block text-base font-bold text-[var(--text-main)]"
            >
              Data e hora aproximada do golpe
            </label>
            <input
              id="anotar-data-hora"
              type="text"
              value={form.dataHora}
              onChange={(e) => handleChange('dataHora', e.target.value)}
              placeholder="Ex.: Hoje, por volta das 14h30"
              className="input-field mt-1.5 w-full rounded-xl px-4 py-3 text-base"
            />
          </div>

          <div>
            <label
              htmlFor="anotar-valor"
              className="block text-base font-bold text-[var(--text-main)]"
            >
              Valor envolvido (R$)
            </label>
            <input
              id="anotar-valor"
              type="text"
              inputMode="decimal"
              value={form.valorEnvolvido}
              onChange={(e) => handleChange('valorEnvolvido', e.target.value)}
              placeholder="Ex.: R$ 450,00"
              className="input-field mt-1.5 w-full rounded-xl px-4 py-3 text-base"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="anotar-banco"
              className="block text-base font-bold text-[var(--text-main)]"
            >
              Banco ou aplicativo utilizado
            </label>
            <input
              id="anotar-banco"
              type="text"
              value={form.bancoOuApp}
              onChange={(e) => handleChange('bancoOuApp', e.target.value)}
              placeholder="Ex.: Caixa, Banco do Brasil, WhatsApp..."
              className="input-field mt-1.5 w-full rounded-xl px-4 py-3 text-base"
            />
          </div>

          <div>
            <label
              htmlFor="anotar-golpista"
              className="block text-base font-bold text-[var(--text-main)]"
            >
              Chave Pix, telefone ou perfil do golpista
            </label>
            <input
              id="anotar-golpista"
              type="text"
              value={form.contatoGolpista}
              onChange={(e) => handleChange('contatoGolpista', e.target.value)}
              placeholder="Ex.: (81) 99999-0000, CPF ou nome no comprovante"
              className="input-field mt-1.5 w-full rounded-xl px-4 py-3 text-base"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="anotar-protocolo"
              className="block text-base font-bold text-[var(--text-main)]"
            >
              Número de protocolo do banco
            </label>
            <input
              id="anotar-protocolo"
              type="text"
              value={form.protocoloBanco}
              onChange={(e) => handleChange('protocoloBanco', e.target.value)}
              placeholder="Número informado pelo atendente do banco"
              className="input-field mt-1.5 w-full rounded-xl px-4 py-3 text-base"
            />
          </div>

          <div>
            <label
              htmlFor="anotar-bo"
              className="block text-base font-bold text-[var(--text-main)]"
            >
              Número do Boletim de Ocorrência (se já tiver feito)
            </label>
            <input
              id="anotar-bo"
              type="text"
              value={form.numeroBo}
              onChange={(e) => handleChange('numeroBo', e.target.value)}
              placeholder="Ex.: B.O. nº 12345/2026"
              className="input-field mt-1.5 w-full rounded-xl px-4 py-3 text-base"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="anotar-obs"
            className="block text-base font-bold text-[var(--text-main)]"
          >
            Observações livres
          </label>
          <textarea
            id="anotar-obs"
            rows={3}
            value={form.observacoes}
            onChange={(e) => handleChange('observacoes', e.target.value)}
            placeholder="Anote detalhes importantes: nome do atendente, o que foi dito na ligação ou endereço do site falso..."
            className="input-field mt-1.5 w-full rounded-xl px-4 py-3 text-base"
          />
        </div>
      </form>

      {/* Confirmação simples antes de apagar */}
      {confirmClear && (
        <div
          role="alert"
          className="box-alert rounded-2xl p-4 sm:p-5 space-y-3"
        >
          <p className="text-base font-bold">
            Tem certeza que deseja apagar todas as anotações desta tela?
          </p>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={handleConfirmClear}
              className="btn-primary inline-flex items-center justify-center rounded-xl px-5 py-3 text-base font-bold cursor-pointer"
            >
              Sim, apagar anotações
            </button>
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className="btn-secondary inline-flex items-center justify-center rounded-xl px-5 py-3 text-base font-bold cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* 3 botões claros */}
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={handleCopySummary}
          className="btn-primary inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-base font-bold cursor-pointer"
        >
          {copiedSummary ? (
            <>
              <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Resumo copiado!</span>
            </>
          ) : (
            <>
              <Copy className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Copiar resumo organizado</span>
            </>
          )}
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-center text-base font-bold no-underline"
        >
          <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>Enviar resumo para meu WhatsApp / Familiar</span>
        </a>

        <button
          type="button"
          onClick={() => setConfirmClear(true)}
          disabled={!hasAnyContent}
          className="btn-danger-outline inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-base font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Trash2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Limpar anotações</span>
        </button>
      </div>

      {copiedSummary && (
        <p
          role="status"
          aria-live="polite"
          className="text-base font-bold text-brand-theme"
        >
          ✓ Resumo organizado copiado! Você já pode colar no atendimento do
          banco ou na delegacia online.
        </p>
      )}
    </div>
  );
}
