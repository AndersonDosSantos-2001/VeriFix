const JOURNEY_STORAGE_KEY = 'cai_em_um_golpe_journey_v1';
const CHECKLIST_STORAGE_KEY = 'cai_em_um_golpe_checklists_v1';

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignora falhas de armazenamento (ex.: modo privado restrito)
  }
}

/**
 * Registra o timestamp de início quando o usuário seleciona uma situação de golpe.
 */
export function startGuideSession(golpeId) {
  const now = Date.now();
  const data = readJson(JOURNEY_STORAGE_KEY, {});
  const entry = {
    golpeId,
    startedAt: new Date(now).toISOString(),
    startedAtMs: now,
    completedAt: null,
    completedAtMs: null,
    lastVisitedAt: new Date(now).toISOString(),
  };
  data[golpeId] = entry;
  data._lastActiveGolpeId = golpeId;
  writeJson(JOURNEY_STORAGE_KEY, data);
  return entry;
}

/**
 * Garante que exista um timestamp de início caso o usuário abra a URL diretamente.
 */
export function ensureGuideSession(golpeId) {
  const data = readJson(JOURNEY_STORAGE_KEY, {});
  const existing = data[golpeId];
  if (existing && typeof existing.startedAtMs === 'number') {
    existing.lastVisitedAt = new Date().toISOString();
    data[golpeId] = existing;
    data._lastActiveGolpeId = golpeId;
    writeJson(JOURNEY_STORAGE_KEY, data);
    return existing;
  }
  return startGuideSession(golpeId);
}

/**
 * Marca o momento em que o usuário concluiu 100% do checklist do guia.
 */
export function recordGuideCompletion(golpeId) {
  const data = readJson(JOURNEY_STORAGE_KEY, {});
  const existing = data[golpeId] || ensureGuideSession(golpeId);
  if (!existing.completedAtMs) {
    const now = Date.now();
    existing.completedAt = new Date(now).toISOString();
    existing.completedAtMs = now;
    data[golpeId] = existing;
    writeJson(JOURNEY_STORAGE_KEY, data);
  }
  return existing;
}

/**
 * Limpa a marcação de conclusão quando o usuário recomeça o checklist.
 */
export function clearGuideCompletion(golpeId) {
  const data = readJson(JOURNEY_STORAGE_KEY, {});
  if (data[golpeId]) {
    data[golpeId].completedAt = null;
    data[golpeId].completedAtMs = null;
    writeJson(JOURNEY_STORAGE_KEY, data);
  }
}

/**
 * Retorna o último tipo de golpe acessado pelo usuário na sessão/aparelho.
 */
export function getLastActiveGolpeId() {
  const data = readJson(JOURNEY_STORAGE_KEY, {});
  return typeof data._lastActiveGolpeId === 'string'
    ? data._lastActiveGolpeId
    : null;
}

/**
 * Calcula a diferença exata em segundos entre o início da navegação no guia e o momento atual (ex.: envio da avaliação).
 */
export function getNavigationElapsedSeconds(golpeId, fallbackStartMs = null) {
  const data = readJson(JOURNEY_STORAGE_KEY, {});
  const targetId = golpeId || data._lastActiveGolpeId;
  const entry = targetId ? data[targetId] : null;

  if (entry && typeof entry.startedAtMs === 'number') {
    return Math.max(0, Math.round((Date.now() - entry.startedAtMs) / 1000));
  }

  if (typeof fallbackStartMs === 'number') {
    return Math.max(0, Math.round((Date.now() - fallbackStartMs) / 1000));
  }

  return 0;
}

/**
 * Calcula o tempo decorrido (em segundos) desde o início da navegação no guia.
 */
export function getGuideJourneyMetrics(golpeId) {
  const data = readJson(JOURNEY_STORAGE_KEY, {});
  const entry = data[golpeId];
  if (!entry || typeof entry.startedAtMs !== 'number') {
    return {
      golpeId,
      startedAt: null,
      completedAt: null,
      elapsedSeconds: 0,
    };
  }
  const endMs = entry.completedAtMs || Date.now();
  const elapsedSeconds = Math.max(0, Math.round((endMs - entry.startedAtMs) / 1000));
  return {
    golpeId,
    startedAt: entry.startedAt,
    completedAt: entry.completedAt,
    elapsedSeconds,
  };
}

/**
 * Lê o progresso salvo do checklist de um tipo específico de golpe.
 */
export function loadChecklistProgress(golpeId) {
  const all = readJson(CHECKLIST_STORAGE_KEY, {});
  const saved = all[golpeId];
  return saved && typeof saved === 'object' ? saved : {};
}

/**
 * Salva o progresso do checklist de um tipo específico de golpe.
 */
export function saveChecklistProgress(golpeId, completedMap) {
  const all = readJson(CHECKLIST_STORAGE_KEY, {});
  all[golpeId] = completedMap;
  writeJson(CHECKLIST_STORAGE_KEY, all);
}

/**
 * Remove o progresso salvo do checklist de um tipo específico de golpe.
 */
export function resetChecklistProgress(golpeId) {
  const all = readJson(CHECKLIST_STORAGE_KEY, {});
  all[golpeId] = {};
  writeJson(CHECKLIST_STORAGE_KEY, all);
  clearGuideCompletion(golpeId);
}
