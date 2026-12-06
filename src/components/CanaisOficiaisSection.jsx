import { Building2, ExternalLink } from 'lucide-react';
import { CANAIS_OFICIAIS } from '../data/golpes';

export default function CanaisOficiaisSection() {
  if (!CANAIS_OFICIAIS || CANAIS_OFICIAIS.length === 0) return null;

  return (
    <section
      className="card-surface mt-8 rounded-2xl p-5 sm:p-7"
      aria-labelledby="titulo-canais-oficiais"
    >
      <div className="flex items-start gap-3">
        <div className="icon-chip flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
          <Building2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <h2
            id="titulo-canais-oficiais"
            className="text-xl font-bold text-[var(--text-main)] sm:text-2xl"
          >
            Canais Oficiais Úteis
          </h2>
          <p className="mt-1 text-base leading-relaxed text-muted-theme">
            Links oficiais para registrar Boletim de Ocorrência, consultar seu
            CPF ou abrir reclamações. Todos os botões abaixo abrem em uma{' '}
            <strong>nova aba (site externo)</strong> para você não perder este
            guia.
          </p>
        </div>
      </div>

      <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {CANAIS_OFICIAIS.map((canal) => (
          <li
            key={canal.id}
            className="preview-box flex flex-col justify-between rounded-2xl p-4 sm:p-5"
          >
            <div>
              <h3 className="text-lg font-bold leading-snug text-[var(--text-main)]">
                {canal.nome}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-theme sm:text-base">
                {canal.descricao}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border-subtle)]">
              <a
                href={canal.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${canal.nome} — abrir site externo oficial em nova aba`}
                className="btn-secondary inline-flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-base font-bold no-underline"
              >
                <span className="text-left">Acessar site oficial</span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide">
                  <span>Nova aba</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-muted-theme">
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Link externo oficial ({canal.url.replace(/^https?:\/\//, '').replace(/\/$/, '')})</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
