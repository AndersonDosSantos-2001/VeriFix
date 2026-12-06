import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, RotateCcw, Users } from 'lucide-react';
import { GOLPES } from '../data/golpes';
import { copyTextToClipboard } from '../utils/clipboard';

const OUTRO_CENARIO_ID = 'outro-golpe';

function buildDefaultMessage({ nomeFamiliar, bancoEnvolvido, golpe }) {
  const nome = nomeFamiliar.trim();
  const banco = bancoEnvolvido.trim();

  const saudacao = nome
    ? `Oi ${nome}, preciso da sua ajuda agora:`
    : 'Oi, preciso da sua ajuda agora:';

  const detalhePadrao =
    golpe?.mensagemFamiliarPadrao ||
    'acho que caí em um golpe digital e preciso de ajuda para proteger minhas contas';

  const trechoBanco = banco ? ` Banco envolvido: ${banco}.` : '';

  return `${saudacao} ${detalhePadrao}.${trechoBanco} Estou seguindo um guia de orientação. Você pode me ligar ou vir me ajudar?`;
}

export default function AvisarFamiliar({ initialGolpeId = '' }) {
  const [selectedGolpeId, setSelectedGolpeId] = useState(
    initialGolpeId || GOLPES[0]?.id || OUTRO_CENARIO_ID
  );
  const [nomeFamiliar, setNomeFamiliar] = useState('');
  const [bancoEnvolvido, setBancoEnvolvido] = useState('');
  const [customMessage, setCustomMessage] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialGolpeId) {
      setSelectedGolpeId(initialGolpeId);
      setCustomMessage(null);
    }
  }, [initialGolpeId]);

  const selectedGolpe = useMemo(
    () => GOLPES.find((g) => g.id === selectedGolpeId) || null,
    [selectedGolpeId]
  );

  const mensagemPadrao = useMemo(
    () =>
      buildDefaultMessage({
        nomeFamiliar,
        bancoEnvolvido,
        golpe: selectedGolpe,
      }),
    [nomeFamiliar, bancoEnvolvido, selectedGolpe]
  );

  const mensagemFinal = customMessage !== null ? customMessage : mensagemPadrao;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    mensagemFinal
  )}`;

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(mensagemFinal);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 4000);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3">
        <div className="icon-chip flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
          <Users className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[var(--text-main)] sm:text-2xl">
            Avisar um Familiar
          </h2>
          <p className="mt-1 text-base leading-relaxed text-muted-theme">
            Chame alguém de confiança para ajudar você nas ligações e manter a
            calma. A mensagem já vem pronta de acordo com a situação escolhida.
          </p>
        </div>
      </div>

      {/* Campos rápidos */}
      <div className="space-y-4">
        <div>
          <label
            htmlFor="avisar-cenario"
            className="block text-base font-bold text-[var(--text-main)]"
          >
            O que aconteceu?
          </label>
          <select
            id="avisar-cenario"
            value={selectedGolpeId}
            onChange={(e) => {
              setSelectedGolpeId(e.target.value);
              setCustomMessage(null);
              setCopied(false);
            }}
            className="input-field mt-1.5 w-full rounded-xl px-4 py-3 text-base font-medium"
          >
            {GOLPES.map((golpe) => (
              <option key={golpe.id} value={golpe.id}>
                {golpe.titulo}
              </option>
            ))}
            <option value={OUTRO_CENARIO_ID}>Outro tipo de golpe digital</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="avisar-nome"
              className="block text-base font-bold text-[var(--text-main)]"
            >
              Nome do familiar (opcional)
            </label>
            <input
              id="avisar-nome"
              type="text"
              value={nomeFamiliar}
              onChange={(e) => {
                setNomeFamiliar(e.target.value);
                setCustomMessage(null);
                setCopied(false);
              }}
              placeholder="Ex.: Maria, Carlos, filha..."
              className="input-field mt-1.5 w-full rounded-xl px-4 py-3 text-base"
            />
          </div>

          <div>
            <label
              htmlFor="avisar-banco"
              className="block text-base font-bold text-[var(--text-main)]"
            >
              Banco envolvido (opcional)
            </label>
            <input
              id="avisar-banco"
              type="text"
              value={bancoEnvolvido}
              onChange={(e) => {
                setBancoEnvolvido(e.target.value);
                setCustomMessage(null);
                setCopied(false);
              }}
              placeholder="Ex.: Caixa, Banco do Brasil, Itaú..."
              className="input-field mt-1.5 w-full rounded-xl px-4 py-3 text-base"
            />
          </div>
        </div>
      </div>

      {/* Mensagem pronta (pré-preenchida com mensagemFamiliarPadrao e editável se desejar) */}
      <div className="preview-box rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="avisar-mensagem-texto"
            className="text-xs font-extrabold uppercase tracking-wider text-muted-theme"
          >
            Mensagem pronta para enviar (você pode ajustar se quiser):
          </label>
          {customMessage !== null && (
            <button
              type="button"
              onClick={() => {
                setCustomMessage(null);
                setCopied(false);
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-theme underline cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Restaurar mensagem padrão</span>
            </button>
          )}
        </div>
        <textarea
          id="avisar-mensagem-texto"
          rows={4}
          value={mensagemFinal}
          onChange={(e) => {
            setCustomMessage(e.target.value);
            setCopied(false);
          }}
          className="input-field mt-2.5 w-full rounded-xl px-4 py-3 text-base leading-relaxed"
        />
      </div>

      {/* Botões de ação */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-center text-base font-bold no-underline"
        >
          <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>Enviar pelo WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="btn-secondary inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-base font-bold cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Mensagem copiada!</span>
            </>
          ) : (
            <>
              <Copy className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Copiar mensagem</span>
            </>
          )}
        </button>
      </div>

      {copied && (
        <p
          role="status"
          aria-live="polite"
          className="text-base font-bold text-brand-theme"
        >
          ✓ Mensagem copiada! Agora você pode colar em qualquer aplicativo de
          mensagem ou SMS.
        </p>
      )}
    </div>
  );
}
