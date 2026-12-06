import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-12 border-t-2 border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 h-6 w-6 shrink-0 text-brand-theme"
              aria-hidden="true"
            />
            <div className="space-y-1.5 text-sm text-muted-theme">
              <p className="font-bold text-[var(--text-main)]">
                Caí em um golpe. E agora? — Guia educativo de orientação rápida
              </p>
              <p>
                Este material tem caráter exclusivamente educativo e informativo,
                sem vínculo oficial com bancos, operadoras de cartão, aplicativos
                de mensagem ou órgãos policiais.
              </p>
              <p>
                Para sua segurança, este site nunca pede senhas, códigos de
                verificação, número de cartão ou pagamentos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
