import {
  Contrast,
  Minus,
  Pause,
  Play,
  Plus,
  Square,
  Volume2,
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

export default function AccessibilityBar() {
  const {
    fontLevel,
    canDecreaseFont,
    canIncreaseFont,
    decreaseFontSize,
    increaseFontSize,
    highContrast,
    toggleHighContrast,
    speechSupported,
    speechStatus,
    startReading,
    togglePauseReading,
    stopReading,
  } = useAccessibility();

  const isReading = speechStatus === 'speaking';
  const isPaused = speechStatus === 'paused';
  const isSpeechActive = isReading || isPaused;

  return (
    <header
      className="a11y-bar sticky top-0 z-50 w-full"
      aria-label="Barra de acessibilidade"
    >
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:px-4 focus:py-3 focus:font-bold btn-primary"
      >
        Ir direto para o conteúdo principal
      </a>

      <div className="mx-auto max-w-5xl px-3 py-2.5 sm:px-6">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide opacity-90">
              Acessibilidade · Letra: {fontLevel.label}
            </span>
          </div>

          <div
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center"
            role="toolbar"
            aria-label="Ferramentas de acessibilidade"
          >
            {/* Diminuir letra (A-) */}
            <button
              type="button"
              onClick={decreaseFontSize}
              disabled={!canDecreaseFont}
              aria-label="Diminuir letra (A-)"
              className="a11y-bar-btn inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold cursor-pointer sm:flex-1 sm:min-w-[165px]"
            >
              <Minus className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Diminuir letra (A-)</span>
            </button>

            {/* Aumentar letra (A+) */}
            <button
              type="button"
              onClick={increaseFontSize}
              disabled={!canIncreaseFont}
              aria-label="Aumentar letra (A+)"
              className="a11y-bar-btn inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold cursor-pointer sm:flex-1 sm:min-w-[165px]"
            >
              <Plus className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Aumentar letra (A+)</span>
            </button>

            {/* Alto Contraste */}
            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              data-active={highContrast ? 'true' : 'false'}
              className="a11y-bar-btn inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold cursor-pointer sm:flex-1 sm:min-w-[160px]"
            >
              <Contrast className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                {highContrast ? 'Alto Contraste: Ligado' : 'Alto Contraste'}
              </span>
            </button>

            {/* Ouvir esta página / Pausar / Parar */}
            {!isSpeechActive ? (
              <button
                type="button"
                onClick={startReading}
                disabled={!speechSupported}
                title={
                  speechSupported
                    ? 'Ouvir o conteúdo principal desta página em português'
                    : 'Leitura em voz alta indisponível neste navegador'
                }
                className="a11y-bar-btn inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold cursor-pointer sm:flex-1 sm:min-w-[175px]"
              >
                <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Ouvir esta página</span>
              </button>
            ) : (
              <div className="col-span-2 flex gap-2 sm:flex-1 sm:min-w-[230px]">
                <button
                  type="button"
                  onClick={togglePauseReading}
                  data-active="true"
                  className="a11y-bar-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold cursor-pointer"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>Continuar leitura</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>Pausar leitura</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={stopReading}
                  aria-label="Parar leitura em voz alta"
                  className="a11y-bar-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-bold cursor-pointer"
                >
                  <Square className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Parar</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
