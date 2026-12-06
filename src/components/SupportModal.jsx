import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function SupportModal({ isOpen, title, onClose, children }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl shadow-2xl">
        {/* Topo fixo do modal com botão Fechar grande */}
        <div className="flex items-center justify-between gap-3 border-b-2 border-[var(--border-subtle)] px-4 py-3.5 sm:px-6">
          <span className="text-sm font-extrabold uppercase tracking-wide text-brand-theme">
            {title}
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Fechar janela ${title}`}
            className="btn-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold cursor-pointer"
          >
            <X className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Fechar</span>
          </button>
        </div>

        {/* Corpo rolável */}
        <div className="overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
          {children}
        </div>

        {/* Rodapé fixo do modal */}
        <div className="border-t-2 border-[var(--border-subtle)] px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary inline-flex w-full items-center justify-center rounded-xl px-5 py-3 text-base font-bold cursor-pointer"
          >
            Fechar e voltar ao guia
          </button>
        </div>
      </div>
    </div>
  );
}
