import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

const STORAGE_KEY_PREFS = 'cai_em_um_golpe_acessibilidade_prefs_v1';
const STORAGE_KEY_SESSION_METRICS = 'cai_em_um_golpe_acessibilidade_sessao_v1';

export const FONT_LEVELS = [
  { key: 'padrao', percent: 100, label: 'Padrão (100%)' },
  { key: 'grande', percent: 118, label: 'Grande (118%)' },
  { key: 'muitoGrande', percent: 135, label: 'Muito grande (135%)' },
];

const DEFAULT_PREFS = {
  fontLevelIndex: 0, // 0 = 100%, 1 = 118%, 2 = 135%
  highContrast: false,
};

function readStoredPrefs() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PREFS);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw);
    const fontLevelIndex =
      typeof parsed.fontLevelIndex === 'number' &&
      parsed.fontLevelIndex >= 0 &&
      parsed.fontLevelIndex < FONT_LEVELS.length
        ? parsed.fontLevelIndex
        : 0;
    const highContrast = Boolean(parsed.highContrast);
    return { fontLevelIndex, highContrast };
  } catch {
    return DEFAULT_PREFS;
  }
}

function readStoredSessionUsage() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY_SESSION_METRICS);
    if (!raw) {
      return {
        recursosAtivados: [],
        eventos: [],
      };
    }
    const parsed = JSON.parse(raw);
    return {
      recursosAtivados: Array.isArray(parsed.recursosAtivados)
        ? parsed.recursosAtivados
        : [],
      eventos: Array.isArray(parsed.eventos) ? parsed.eventos : [],
    };
  } catch {
    return {
      recursosAtivados: [],
      eventos: [],
    };
  }
}

/**
 * Splits long text into natural sentence chunks so window.speechSynthesis
 * doesn't stall silently on long passages in Chromium-based browsers.
 */
function splitIntoSpeechChunks(rawText) {
  const normalized = rawText.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];

  const sentences = normalized.match(/[^.!?;\n]+[.!?;]?/g) || [normalized];
  const chunks = [];
  let buffer = '';

  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (!trimmed) continue;

    if ((buffer + ' ' + trimmed).trim().length <= 180) {
      buffer = buffer ? `${buffer} ${trimmed}` : trimmed;
    } else {
      if (buffer) chunks.push(buffer);
      buffer = trimmed;
    }
  }

  if (buffer) chunks.push(buffer);
  return chunks;
}

function pickPortugueseVoice(voices) {
  if (!voices || voices.length === 0) return null;
  const ptBr = voices.filter((v) =>
    v.lang?.toLowerCase().replace('_', '-').startsWith('pt-br')
  );
  if (ptBr.length > 0) {
    // Prefer Google or Microsoft natural Brazilian Portuguese voices when available
    return (
      ptBr.find((v) => /google|microsoft|maria|francisca|luciana/i.test(v.name)) ||
      ptBr[0]
    );
  }
  const anyPt = voices.find((v) => v.lang?.toLowerCase().startsWith('pt'));
  return anyPt || null;
}

const AccessibilityContext = createContext(null);

export function AccessibilityProvider({ children }) {
  const initialPrefs = useMemo(() => readStoredPrefs(), []);
  const [fontLevelIndex, setFontLevelIndex] = useState(
    initialPrefs.fontLevelIndex
  );
  const [highContrast, setHighContrast] = useState(initialPrefs.highContrast);
  const [sessionUsage, setSessionUsage] = useState(() =>
    readStoredSessionUsage()
  );
  const [announcement, setAnnouncement] = useState('');

  // Speech synthesis state
  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const [speechStatus, setSpeechStatus] = useState('idle'); // 'idle' | 'speaking' | 'paused'
  const [speechSourceId, setSpeechSourceId] = useState(null); // 'page' | stepId | null
  const voicesRef = useRef([]);
  const customPageTextRef = useRef(null);
  const activeRunIdRef = useRef(0);

  const currentFont = FONT_LEVELS[fontLevelIndex] || FONT_LEVELS[0];

  const trackFeatureActivation = useCallback((featureKey, detail = null) => {
    setSessionUsage((prev) => {
      const recursosAtivados = prev.recursosAtivados.includes(featureKey)
        ? prev.recursosAtivados
        : [...prev.recursosAtivados, featureKey];

      const eventos = [
        ...prev.eventos,
        {
          recurso: featureKey,
          detalhe: detail,
          timestamp: new Date().toISOString(),
        },
      ];

      const updated = { recursosAtivados, eventos };
      try {
        window.sessionStorage.setItem(
          STORAGE_KEY_SESSION_METRICS,
          JSON.stringify(updated)
        );
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  }, []);

  // Apply font size and high contrast to <html> and persist preferences
  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${currentFont.percent}%`;
    root.setAttribute('data-high-contrast', highContrast ? 'true' : 'false');
    root.setAttribute('data-font-level', currentFont.key);

    try {
      window.localStorage.setItem(
        STORAGE_KEY_PREFS,
        JSON.stringify({
          fontLevelIndex,
          highContrast,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [fontLevelIndex, highContrast, currentFont]);

  // If user already started the session with persisted accessibility preferences, record them
  useEffect(() => {
    if (initialPrefs.fontLevelIndex > 0) {
      trackFeatureActivation(
        'fonte_ampliada_persistida',
        FONT_LEVELS[initialPrefs.fontLevelIndex].key
      );
    }
    if (initialPrefs.highContrast) {
      trackFeatureActivation('alto_contraste_persistido', true);
    }
    // Run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load available speech synthesis voices
  useEffect(() => {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;

    const loadVoices = () => {
      voicesRef.current = synth.getVoices();
    };

    loadVoices();
    synth.addEventListener?.('voiceschanged', loadVoices);

    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices);
      synth.cancel();
    };
  }, [speechSupported]);

  const increaseFontSize = useCallback(() => {
    setFontLevelIndex((prev) => {
      const next = Math.min(prev + 1, FONT_LEVELS.length - 1);
      if (next !== prev) {
        const level = FONT_LEVELS[next];
        trackFeatureActivation('aumentar_letra', level.key);
        setAnnouncement(`Tamanho da letra alterado para ${level.label}.`);
      }
      return next;
    });
  }, [trackFeatureActivation]);

  const decreaseFontSize = useCallback(() => {
    setFontLevelIndex((prev) => {
      const next = Math.max(prev - 1, 0);
      if (next !== prev) {
        const level = FONT_LEVELS[next];
        trackFeatureActivation('diminuir_letra', level.key);
        setAnnouncement(`Tamanho da letra alterado para ${level.label}.`);
      }
      return next;
    });
  }, [trackFeatureActivation]);

  const toggleHighContrast = useCallback(() => {
    setHighContrast((prev) => {
      const next = !prev;
      trackFeatureActivation('alto_contraste', next);
      setAnnouncement(
        next ? 'Modo Alto Contraste ativado.' : 'Modo Alto Contraste desativado.'
      );
      return next;
    });
  }, [trackFeatureActivation]);

  const registerPageSpeechText = useCallback((textOrGetter) => {
    customPageTextRef.current = textOrGetter;
    return () => {
      if (customPageTextRef.current === textOrGetter) {
        customPageTextRef.current = null;
      }
    };
  }, []);

  const stopReading = useCallback(() => {
    activeRunIdRef.current += 1;
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeechStatus('idle');
    setSpeechSourceId(null);
    setAnnouncement('Leitura em voz alta interrompida.');
  }, [speechSupported]);

  const speakCustomText = useCallback(
    (
      rawText,
      {
        sourceId = 'page',
        featureKey = 'ouvir_pagina',
        startMessage = 'Iniciando leitura em português.',
        endMessage = 'Leitura concluída.',
      } = {}
    ) => {
      if (!speechSupported) {
        setAnnouncement(
          'Seu navegador não possui suporte para leitura em voz alta.'
        );
        return;
      }

      const synth = window.speechSynthesis;
      synth.cancel();

      const chunks = splitIntoSpeechChunks(rawText || '');
      if (chunks.length === 0) {
        setAnnouncement('Não há conteúdo disponível para leitura.');
        return;
      }

      trackFeatureActivation(featureKey, sourceId);

      const runId = activeRunIdRef.current + 1;
      activeRunIdRef.current = runId;

      const voices =
        voicesRef.current.length > 0 ? voicesRef.current : synth.getVoices();
      const ptVoice = pickPortugueseVoice(voices);

      setSpeechSourceId(sourceId);
      setSpeechStatus('speaking');
      setAnnouncement(startMessage);

      const speakChunk = (index) => {
        if (activeRunIdRef.current !== runId) return;

        if (index >= chunks.length) {
          setSpeechStatus('idle');
          setSpeechSourceId(null);
          setAnnouncement(endMessage);
          return;
        }

        const utterance = new window.SpeechSynthesisUtterance(chunks[index]);
        utterance.lang = 'pt-BR';
        utterance.rate = 0.94;
        utterance.pitch = 1;
        if (ptVoice) {
          utterance.voice = ptVoice;
        }

        utterance.onend = () => {
          if (activeRunIdRef.current === runId) {
            speakChunk(index + 1);
          }
        };

        utterance.onerror = (event) => {
          if (event.error === 'interrupted' || event.error === 'canceled') {
            return;
          }
          if (activeRunIdRef.current === runId) {
            setSpeechStatus('idle');
            setSpeechSourceId(null);
          }
        };

        synth.speak(utterance);
      };

      speakChunk(0);
    },
    [speechSupported, trackFeatureActivation]
  );

  const startReading = useCallback(() => {
    let textToRead = '';
    if (typeof customPageTextRef.current === 'function') {
      textToRead = customPageTextRef.current();
    } else if (typeof customPageTextRef.current === 'string') {
      textToRead = customPageTextRef.current;
    } else {
      const mainElement = document.getElementById('conteudo-principal');
      textToRead = mainElement?.innerText || document.body.innerText || '';
    }

    speakCustomText(textToRead, {
      sourceId: 'page',
      featureKey: 'ouvir_pagina',
      startMessage: 'Iniciando leitura da página em português.',
      endMessage: 'Leitura da página concluída.',
    });
  }, [speakCustomText]);

  const toggleStepReading = useCallback(
    (stepId, stepText) => {
      if (speechSourceId === stepId && speechStatus !== 'idle') {
        stopReading();
        return;
      }
      speakCustomText(stepText, {
        sourceId: stepId,
        featureKey: 'ouvir_passo',
        startMessage: 'Lendo este passo em português.',
        endMessage: 'Leitura do passo concluída.',
      });
    },
    [speechSourceId, speechStatus, stopReading, speakCustomText]
  );

  const togglePauseReading = useCallback(() => {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;

    if (speechStatus === 'speaking') {
      synth.pause();
      setSpeechStatus('paused');
      setAnnouncement('Leitura pausada.');
    } else if (speechStatus === 'paused') {
      synth.resume();
      setSpeechStatus('speaking');
      setAnnouncement('Leitura retomada.');
    }
  }, [speechSupported, speechStatus]);

  const getUsedAccessibilityFeatures = useCallback(() => {
    const raw = new Set(sessionUsage.recursosAtivados);
    const normalized = [];

    if (
      raw.has('aumentar_letra') ||
      raw.has('fonte_ampliada_persistida') ||
      fontLevelIndex > 0
    ) {
      normalized.push('fonte_maior');
    }

    if (raw.has('diminuir_letra')) {
      normalized.push('fonte_menor');
    }

    if (
      raw.has('alto_contraste') ||
      raw.has('alto_contraste_persistido') ||
      highContrast
    ) {
      normalized.push('alto_contraste');
    }

    if (raw.has('ouvir_pagina') || raw.has('ouvir_passo')) {
      normalized.push('leitura_voz');
    }

    return normalized;
  }, [sessionUsage.recursosAtivados, fontLevelIndex, highContrast]);

  const getAccessibilityMetrics = useCallback(() => {
    return {
      nivelFonteAtual: currentFont.key,
      percentualFonteAtual: currentFont.percent,
      altoContrasteAtivo: highContrast,
      usouAcessibilidade: getUsedAccessibilityFeatures(),
      recursosAtivadosNaSessao: [...sessionUsage.recursosAtivados],
      totalInteracoesAcessibilidade: sessionUsage.eventos.length,
      eventos: [...sessionUsage.eventos],
    };
  }, [currentFont, highContrast, getUsedAccessibilityFeatures, sessionUsage]);

  const value = useMemo(
    () => ({
      fontLevelIndex,
      fontLevel: currentFont,
      canIncreaseFont: fontLevelIndex < FONT_LEVELS.length - 1,
      canDecreaseFont: fontLevelIndex > 0,
      increaseFontSize,
      decreaseFontSize,
      highContrast,
      toggleHighContrast,
      speechSupported,
      speechStatus,
      speechSourceId,
      startReading,
      toggleStepReading,
      togglePauseReading,
      stopReading,
      registerPageSpeechText,
      sessionFeatures: sessionUsage.recursosAtivados,
      getUsedAccessibilityFeatures,
      getAccessibilityMetrics,
      announcement,
    }),
    [
      fontLevelIndex,
      currentFont,
      increaseFontSize,
      decreaseFontSize,
      highContrast,
      toggleHighContrast,
      speechSupported,
      speechStatus,
      speechSourceId,
      startReading,
      toggleStepReading,
      togglePauseReading,
      stopReading,
      registerPageSpeechText,
      sessionUsage.recursosAtivados,
      getUsedAccessibilityFeatures,
      getAccessibilityMetrics,
      announcement,
    ]
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error(
      'useAccessibility deve ser usado dentro de AccessibilityProvider.'
    );
  }
  return ctx;
}
