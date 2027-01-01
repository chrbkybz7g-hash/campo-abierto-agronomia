export interface LastLearningPosition {
  courseId: string;
  courseName: string;
  cycle: number;
  area: string;
  moduleIdx: number;
  moduleTitle: string;
  isDeepCourse: boolean;
  totalUnits: number;
  updatedAt: string;
}

export interface LearningProgressState {
  passedCourseIds: string[];
  checkAnswers: Record<string, number>;
  courseModulePositions: Record<string, number>;
  visitedUnitsByCourse: Record<string, number[]>;
  activeDays: string[];
  dailyActionsByDate: Record<string, number>;
  dailyGoalTarget: number;
  dailyChallengeSolvedDates: string[];
  totalXp: number;
  lastPosition: LastLearningPosition | null;
  updatedAt: string;
}

export interface StreakDayEntry {
  dateKey: string;
  dayLabel: string;
  isToday: boolean;
  completed: boolean;
}

export interface StreakStats {
  currentStreak: number;
  longestStreak: number;
  activeToday: boolean;
  todayActions: number;
  last7Days: StreakDayEntry[];
}

export interface LearnerRank {
  emoji: string;
  title: string;
  nextXp: number | null;
}

export interface DailyChallengeQuestion {
  id: string;
  dateKey: string;
  category: string;
  relatedCourseName: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const PROGRESS_STORAGE_KEY = 'campoabierto_learning_progress_v1';
export const LEGACY_CHECKS_STORAGE_KEY = 'agroestudiante_module_checks_v1';

const DAY_LABELS = ['D', 'L', 'M', 'X', 'J', 'V', 'S'] as const;
const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;

export function getLocalDateKey(d: Date = new Date()): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function shiftDateKey(dateKey: string, deltaDays: number): string {
  const dt = parseDateKey(dateKey);
  dt.setDate(dt.getDate() + deltaDays);
  return getLocalDateKey(dt);
}

export function createEmptyProgress(): LearningProgressState {
  return {
    passedCourseIds: [],
    checkAnswers: {},
    courseModulePositions: {},
    visitedUnitsByCourse: {},
    activeDays: [],
    dailyActionsByDate: {},
    dailyGoalTarget: 3,
    dailyChallengeSolvedDates: [],
    totalXp: 0,
    lastPosition: null,
    updatedAt: new Date(0).toISOString()
  };
}

function normalizeStringArray(value: unknown, maxLen: number, onlyDates = false): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of value) {
    if (typeof item !== 'string') continue;
    const s = item.trim();
    if (!s || s.length > 140) continue;
    if (onlyDates && !DATE_KEY_RE.test(s)) continue;
    if (!seen.has(s)) {
      seen.add(s);
      out.push(s);
    }
    if (out.length >= maxLen) break;
  }
  return onlyDates ? out.sort() : out;
}

function normalizeIntRecord(
  value: unknown,
  minVal: number,
  maxVal: number,
  maxKeys: number
): Record<string, number> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const out: Record<string, number> = {};
  let count = 0;
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (count >= maxKeys) break;
    if (typeof k !== 'string' || !k || k.length > 140) continue;
    if (typeof v !== 'number' || !Number.isFinite(v)) continue;
    out[k] = Math.max(minVal, Math.min(maxVal, Math.round(v)));
    count += 1;
  }
  return out;
}

function normalizeVisitedUnits(value: unknown): Record<string, number[]> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const out: Record<string, number[]> = {};
  let count = 0;
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (count >= 120) break;
    if (typeof k !== 'string' || !k || k.length > 140 || !Array.isArray(v)) continue;
    const cleanSet = new Set<number>();
    for (const idx of v) {
      if (typeof idx === 'number' && Number.isFinite(idx) && idx >= 0 && idx <= 50) {
        cleanSet.add(Math.round(idx));
      }
      if (cleanSet.size >= 50) break;
    }
    out[k] = Array.from(cleanSet).sort((a, b) => a - b);
    count += 1;
  }
  return out;
}

function normalizeLastPosition(value: unknown): LastLearningPosition | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const raw = value as Record<string, unknown>;
  if (typeof raw.courseId !== 'string' || typeof raw.courseName !== 'string') return null;
  const courseId = raw.courseId.trim().slice(0, 140);
  const courseName = raw.courseName.trim().slice(0, 140);
  if (!courseId || !courseName) return null;
  return {
    courseId,
    courseName,
    cycle:
      typeof raw.cycle === 'number' && Number.isFinite(raw.cycle)
        ? Math.max(1, Math.min(10, Math.round(raw.cycle)))
        : 1,
    area: typeof raw.area === 'string' ? raw.area.trim().slice(0, 80) : 'Ciencias Básicas',
    moduleIdx:
      typeof raw.moduleIdx === 'number' && Number.isFinite(raw.moduleIdx)
        ? Math.max(0, Math.min(50, Math.round(raw.moduleIdx)))
        : 0,
    moduleTitle:
      typeof raw.moduleTitle === 'string' && raw.moduleTitle.trim()
        ? raw.moduleTitle.trim().slice(0, 180)
        : 'Unidad 1',
    isDeepCourse: Boolean(raw.isDeepCourse),
    totalUnits:
      typeof raw.totalUnits === 'number' && Number.isFinite(raw.totalUnits)
        ? Math.max(1, Math.min(50, Math.round(raw.totalUnits)))
        : 1,
    updatedAt:
      typeof raw.updatedAt === 'string' && raw.updatedAt.trim()
        ? raw.updatedAt.trim().slice(0, 40)
        : new Date().toISOString()
  };
}

export function loadLearningProgress(): LearningProgressState {
  const base = createEmptyProgress();
  try {
    const rawMain = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (rawMain) {
      const parsed = JSON.parse(rawMain) as Partial<LearningProgressState>;
      base.passedCourseIds = normalizeStringArray(parsed.passedCourseIds, 100);
      base.checkAnswers = normalizeIntRecord(parsed.checkAnswers, 0, 10, 1500);
      base.courseModulePositions = normalizeIntRecord(parsed.courseModulePositions, 0, 50, 120);
      base.visitedUnitsByCourse = normalizeVisitedUnits(parsed.visitedUnitsByCourse);
      base.activeDays = normalizeStringArray(parsed.activeDays, 400, true);
      base.dailyActionsByDate = normalizeIntRecord(parsed.dailyActionsByDate, 0, 500, 400);
      base.dailyGoalTarget =
        typeof parsed.dailyGoalTarget === 'number' && Number.isFinite(parsed.dailyGoalTarget)
          ? Math.max(1, Math.min(15, Math.round(parsed.dailyGoalTarget)))
          : 3;
      base.dailyChallengeSolvedDates = normalizeStringArray(
        parsed.dailyChallengeSolvedDates,
        400,
        true
      );
      base.totalXp =
        typeof parsed.totalXp === 'number' && Number.isFinite(parsed.totalXp)
          ? Math.max(0, Math.min(1_000_000, Math.round(parsed.totalXp)))
          : 0;
      base.lastPosition = normalizeLastPosition(parsed.lastPosition);
      base.updatedAt =
        typeof parsed.updatedAt === 'string' && parsed.updatedAt
          ? parsed.updatedAt
          : base.updatedAt;
    }

    // Migrate legacy module check answers seamlessly
    const rawLegacy = window.localStorage.getItem(LEGACY_CHECKS_STORAGE_KEY);
    if (rawLegacy) {
      const legacy = normalizeIntRecord(JSON.parse(rawLegacy), 0, 10, 1500);
      base.checkAnswers = { ...legacy, ...base.checkAnswers };
    }
  } catch {
    // Ignore storage read errors in restricted browsing contexts
  }
  return base;
}

export function saveLearningProgress(state: LearningProgressState): void {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
    window.localStorage.setItem(LEGACY_CHECKS_STORAGE_KEY, JSON.stringify(state.checkAnswers));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

export function recordDailyActivity(
  state: LearningProgressState,
  xpGain = 0,
  dateKey: string = getLocalDateKey()
): LearningProgressState {
  const activeSet = new Set(state.activeDays);
  activeSet.add(dateKey);
  const nextActiveDays = Array.from(activeSet).sort().slice(-400);
  const nextActions = {
    ...state.dailyActionsByDate,
    [dateKey]: Math.min(500, (state.dailyActionsByDate[dateKey] || 0) + 1)
  };
  return {
    ...state,
    activeDays: nextActiveDays,
    dailyActionsByDate: nextActions,
    totalXp: Math.min(1_000_000, Math.max(0, state.totalXp + Math.round(xpGain))),
    updatedAt: new Date().toISOString()
  };
}

export function mergeLearningProgress(
  local: LearningProgressState,
  remote?: Partial<LearningProgressState> | null
): LearningProgressState {
  if (!remote || typeof remote !== 'object') return local;

  const passedSet = new Set([
    ...local.passedCourseIds,
    ...normalizeStringArray(remote.passedCourseIds, 100)
  ]);

  const activeSet = new Set([
    ...local.activeDays,
    ...normalizeStringArray(remote.activeDays, 400, true)
  ]);

  const solvedSet = new Set([
    ...local.dailyChallengeSolvedDates,
    ...normalizeStringArray(remote.dailyChallengeSolvedDates, 400, true)
  ]);

  const remoteChecks = normalizeIntRecord(remote.checkAnswers, 0, 10, 1500);
  const remotePositions = normalizeIntRecord(remote.courseModulePositions, 0, 50, 120);
  const remoteVisited = normalizeVisitedUnits(remote.visitedUnitsByCourse);
  const remoteActions = normalizeIntRecord(remote.dailyActionsByDate, 0, 500, 400);

  const mergedPositions: Record<string, number> = { ...remotePositions };
  for (const [k, v] of Object.entries(local.courseModulePositions)) {
    mergedPositions[k] = Math.max(mergedPositions[k] ?? 0, v);
  }

  const mergedVisited: Record<string, number[]> = {};
  const allVisitedKeys = new Set([
    ...Object.keys(local.visitedUnitsByCourse),
    ...Object.keys(remoteVisited)
  ]);
  for (const key of allVisitedKeys) {
    const union = new Set([
      ...(local.visitedUnitsByCourse[key] || []),
      ...(remoteVisited[key] || [])
    ]);
    mergedVisited[key] = Array.from(union).sort((a, b) => a - b).slice(0, 50);
  }

  const mergedActions: Record<string, number> = { ...remoteActions };
  for (const [dateKey, count] of Object.entries(local.dailyActionsByDate)) {
    if (DATE_KEY_RE.test(dateKey)) {
      mergedActions[dateKey] = Math.max(mergedActions[dateKey] || 0, count);
    }
  }

  const remotePos = normalizeLastPosition(remote.lastPosition);
  let lastPosition = local.lastPosition;
  if (remotePos && !lastPosition) {
    lastPosition = remotePos;
  } else if (remotePos && lastPosition) {
    lastPosition =
      remotePos.updatedAt.localeCompare(lastPosition.updatedAt) > 0
        ? remotePos
        : lastPosition;
  }

  const remoteUpdated = typeof remote.updatedAt === 'string' ? remote.updatedAt : '';
  const updatedAt =
    remoteUpdated.localeCompare(local.updatedAt) > 0 ? remoteUpdated : local.updatedAt;

  return {
    passedCourseIds: Array.from(passedSet).slice(0, 100),
    checkAnswers: { ...remoteChecks, ...local.checkAnswers },
    courseModulePositions: mergedPositions,
    visitedUnitsByCourse: mergedVisited,
    activeDays: Array.from(activeSet).sort().slice(-400),
    dailyActionsByDate: mergedActions,
    dailyGoalTarget:
      typeof remote.dailyGoalTarget === 'number' &&
      remoteUpdated.localeCompare(local.updatedAt) > 0
        ? Math.max(1, Math.min(15, Math.round(remote.dailyGoalTarget)))
        : local.dailyGoalTarget,
    dailyChallengeSolvedDates: Array.from(solvedSet).sort().slice(-400),
    totalXp: Math.max(
      local.totalXp,
      typeof remote.totalXp === 'number' && Number.isFinite(remote.totalXp)
        ? Math.round(remote.totalXp)
        : 0
    ),
    lastPosition,
    updatedAt
  };
}

export function computeStreakStats(
  activeDays: string[],
  dailyActionsByDate: Record<string, number> = {},
  todayKey: string = getLocalDateKey()
): StreakStats {
  const validSet = new Set(activeDays.filter((d) => DATE_KEY_RE.test(d)));
  const activeToday = validSet.has(todayKey);
  const yesterdayKey = shiftDateKey(todayKey, -1);

  let currentStreak = 0;
  let cursor = activeToday ? todayKey : validSet.has(yesterdayKey) ? yesterdayKey : '';
  while (cursor && validSet.has(cursor)) {
    currentStreak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  // Longest streak across all recorded active days
  const sorted = Array.from(validSet).sort();
  let longestStreak = 0;
  let run = 0;
  let prev = '';
  for (const key of sorted) {
    if (prev && shiftDateKey(prev, 1) === key) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prev = key;
  }

  // Last 7 days ending today
  const last7Days: StreakDayEntry[] = [];
  for (let offset = -6; offset <= 0; offset += 1) {
    const dk = shiftDateKey(todayKey, offset);
    const dt = parseDateKey(dk);
    last7Days.push({
      dateKey: dk,
      dayLabel: DAY_LABELS[dt.getDay()],
      isToday: offset === 0,
      completed: validSet.has(dk)
    });
  }

  return {
    currentStreak,
    longestStreak,
    activeToday,
    todayActions: dailyActionsByDate[todayKey] || 0,
    last7Days
  };
}

export function getLearnerRank(totalXp: number): LearnerRank {
  if (totalXp >= 700) {
    return { emoji: '🏆', title: 'Maestro de Campo', nextXp: null };
  }
  if (totalXp >= 300) {
    return { emoji: '🌳', title: 'Agrónomo en Camino', nextXp: 700 };
  }
  if (totalXp >= 100) {
    return { emoji: '🌿', title: 'Brote Técnico', nextXp: 300 };
  }
  return { emoji: '🌱', title: 'Semilla Curiosa', nextXp: 100 };
}

interface DailyChallengeSeed {
  id: string;
  category: string;
  relatedCourseName: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

const DAILY_CHALLENGE_POOL: DailyChallengeSeed[] = [
  {
    id: 'dc-soil-ph',
    category: 'Suelos y Nutrición',
    relatedCourseName: 'Prácticas Agronómicas I',
    question:
      'En un suelo ácido del altiplano guatemalteco (pH 4.8), ¿qué nutriente suele fijarse y volverse menos disponible para el maíz?',
    options: [
      'Fósforo (P), por precipitación con aluminio y hierro',
      'Sodio (Na), por exceso de carbonatos',
      'Cloro (Cl), por volatilización directa',
      'Oxígeno atmosférico (O₂), por salinidad'
    ],
    correctIndex: 0,
    explanation:
      'En suelos muy ácidos (pH < 5.5), los iones de Al³⁺ y Fe³⁺ fijan el fósforo disponible; el encalado agrícola eleva el pH y mejora su aprovechamiento.'
  },
  {
    id: 'dc-osmosis',
    category: 'Biología Celular',
    relatedCourseName: 'Biología General',
    question:
      '¿Qué ocurre en una célula vegetal cuando se riega el suelo con agua muy salina (medio hipertónico)?',
    options: [
      'Se hincha hasta estallar por exceso de turgencia',
      'Pierde agua por ósmosis y sufre plasmólisis',
      'Aumenta la síntesis de clorofila al instante',
      'Detiene la difusión de CO₂ sin perder volumen'
    ],
    correctIndex: 1,
    explanation:
      'En un medio hipertónico, el potencial hídrico externo es menor que el interno; el agua sale de la vacuola y la membrana plasmática se separa de la pared celular (plasmólisis).'
  },
  {
    id: 'dc-irrigation-etc',
    category: 'Agua y Riego',
    relatedCourseName: 'Prácticas Agronómicas II',
    question:
      'Si la evapotranspiración de referencia (ETo) en Zacapa es 6.0 mm/día y el cultivo tiene Kc = 0.85, ¿cuál es su requerimiento diario ETc?',
    options: [
      '3.4 mm/día',
      '7.06 mm/día',
      '5.1 mm/día',
      '6.85 mm/día'
    ],
    correctIndex: 2,
    explanation:
      'Se calcula con ETc = ETo × Kc = 6.0 × 0.85 = 5.1 mm/día (equivale a 5.1 litros de agua por cada metro cuadrado al día).'
  },
  {
    id: 'dc-cad-area',
    category: 'Topografía y CAD',
    relatedCourseName: 'Dibujo Técnico y CAD',
    question:
      'En Guatemala, una parcela rectangular mide 100 m × 70 m (7,000 m²). ¿A cuánto equivale aproximadamente en manzanas (mz)?',
    options: [
      '0.10 manzanas',
      '2.50 manzanas',
      '5.00 manzanas',
      '1.00 manzana (≈ 6,988 m²)'
    ],
    correctIndex: 3,
    explanation:
      'En Guatemala, 1 manzana equivale a 10,000 varas² ≈ 6,988.96 m² (~0.70 ha); por eso 7,000 m² representan prácticamente 1 manzana.'
  },
  {
    id: 'dc-ipm-threshold',
    category: 'Entomología y MIP',
    relatedCourseName: 'Entomología General',
    question:
      'En un muestreo de 5 estaciones en «W» en maíz, ¿cuándo se justifica intervenir contra el gusano cogollero (Spodoptera frugiperda)?',
    options: [
      'Cuando se supera el umbral económico de daño (p. ej. ≥ 20% de plantas con daño fresco)',
      'Apenas se observa una sola polilla en la parcela vecina',
      'Siempre cada 3 días de forma preventiva',
      'Únicamente cuando ya se perdió el 90% de la mazorca'
    ],
    correctIndex: 0,
    explanation:
      'El Manejo Integrado de Plagas (MIP) basa la decisión en el muestreo real y el umbral económico, evitando aplicaciones innecesarias y protegiendo enemigos naturales.'
  },
  {
    id: 'dc-organic-group',
    category: 'Química Orgánica',
    relatedCourseName: 'Química Orgánica',
    question:
      '¿Qué grupo funcional identifica a los ácidos carboxílicos orgánicos (como el ácido fórmico o el ácido cítrico)?',
    options: [
      'Grupo hidroxilo aislado (-OH)',
      'Grupo carboxilo (-COOH)',
      'Grupo éter (-O-)',
      'Triple enlace carbono-carbono (-C≡C-)'
    ],
    correctIndex: 1,
    explanation:
      'El grupo carboxilo (-COOH) combina un carbonilo (C=O) y un hidroxilo (-OH) en el mismo carbono, otorgando acidez característica.'
  },
  {
    id: 'dc-holdridge',
    category: 'Ecosistemas de Guatemala',
    relatedCourseName: 'Ecología General',
    question:
      'Según las Zonas de Vida de Holdridge en Guatemala, ¿qué región destaca por alta biodiversidad tropical y bosques muy húmedos bajos?',
    options: [
      'El valle semiárido de Zacapa',
      'La cumbre subalpina de Totonicapán',
      'Las tierras bajas de Petén y la Franja Transversal del Norte',
      'El bosque seco del corredor de El Progreso'
    ],
    correctIndex: 2,
    explanation:
      'Petén y la Franja Transversal presentan temperaturas cálidas y precipitaciones elevadas que sostienen bosques húmedos y muy húmedos tropicales.'
  },
  {
    id: 'dc-breakeven',
    category: 'Agronegocios',
    relatedCourseName: 'Desarrollo Humano',
    question:
      'Si los costos fijos de un lote de hortalizas son Q12,000, el precio por caja es Q100 y el costo variable es Q60, ¿cuántas cajas cubren el punto de equilibrio?',
    options: [
      '120 cajas',
      '200 cajas',
      '600 cajas',
      '300 cajas'
    ],
    correctIndex: 3,
    explanation:
      'Punto de equilibrio = Costos Fijos / (Precio − Costo Variable) = 12,000 / (100 − 60) = 12,000 / 40 = 300 cajas.'
  },
  {
    id: 'dc-vascular',
    category: 'Anatomía Vegetal',
    relatedCourseName: 'Anatomía y Morfología Vegetal',
    question:
      '¿Qué tejido vascular transporta principalmente agua y sales minerales desde la raíz hacia las hojas?',
    options: [
      'Xilema',
      'Floema',
      'Parénquima medular',
      'Epidermis cutinizada'
    ],
    correctIndex: 0,
    explanation:
      'El xilema conduce la savia bruta (agua y minerales) de forma ascendente gracias a la tensión por transpiración y la cohesión del agua.'
  },
  {
    id: 'dc-coffee-shade',
    category: 'Caficultura y Sombra',
    relatedCourseName: 'Prácticas Agronómicas I',
    question:
      '¿Cuál es una ventaja agronómica directa de cultivar café (Coffea arabica) bajo sombra regulada en Guatemala?',
    options: [
      'Impide totalmente el reciclaje de hojarasca en el suelo',
      'Reduce el estrés térmico, aporta materia orgánica y conserva la humedad del suelo',
      'Elimina la necesidad de podas sanitarias en el cafetal',
      'Hace innecesaria la fertilización durante 20 años'
    ],
    correctIndex: 1,
    explanation:
      'La sombra regulada amortigua picos de temperatura, mejora el microclima para una maduración lenta de calidad y aporta hojarasca al suelo.'
  },
  {
    id: 'dc-maize-nitrogen',
    category: 'Nutrición Vegetal',
    relatedCourseName: 'Química Inorgánica',
    question:
      '¿Qué síntoma visual clásico indica deficiencia de nitrógeno (N) en una planta de maíz?',
    options: [
      'Hojas jóvenes con manchas negras concéntricas únicamente',
      'Raíces completamente verdes y brillantes',
      'Clorosis (amarillamiento) en forma de «V» comenzando en las hojas más viejas',
      'Enrollamiento en las puntas de las mazorcas secas'
    ],
    correctIndex: 2,
    explanation:
      'Como el nitrógeno es un elemento móvil dentro de la planta, ante escasez se trasloca hacia los brotes nuevos, dejando un amarillamiento en «V» en hojas basales.'
  },
  {
    id: 'dc-imryd',
    category: 'Comunicación Científica',
    relatedCourseName: 'Comunicación Científica',
    question:
      'En un artículo científico con estructura IMRyD, ¿en qué sección se comparan los hallazgos con estudios previos sin repetir tablas completas?',
    options: [
      'Resumen (Abstract)',
      'Materiales y Métodos',
      'Bibliografía',
      'Discusión'
    ],
    correctIndex: 3,
    explanation:
      'La sección de Discusión interpreta el significado de los resultados, explica mecanismos y los contrasta con la literatura científica existente.'
  },
  {
    id: 'dc-quadratic-opt',
    category: 'Cálculo y Optimización',
    relatedCourseName: 'Cálculo I',
    question:
      'Si el rendimiento de un cultivo sigue Y(x) = −2x² + 16x + 20 (x en qq/ha de fertilizante), ¿qué dosis maximiza el rendimiento?',
    options: [
      'x = 4 qq/ha (donde Y′(x) = −4x + 16 = 0)',
      'x = 8 qq/ha',
      'x = 2 qq/ha',
      'x = 16 qq/ha'
    ],
    correctIndex: 0,
    explanation:
      'Al derivar e igualar a cero: Y′(x) = −4x + 16 = 0 ⇒ x = 4 qq/ha. Como Y″(x) = −4 < 0, se confirma un rendimiento máximo en x = 4.'
  },
  {
    id: 'dc-photosynthesis',
    category: 'Bioquímica Vegetal',
    relatedCourseName: 'Biología General',
    question:
      '¿Qué gas absorben principalmente las plantas a través de los estomas para fijar carbono durante la fotosíntesis?',
    options: [
      'Nitrógeno molecular (N₂)',
      'Dióxido de carbono (CO₂)',
      'Argón (Ar)',
      'Metano (CH₄)'
    ],
    correctIndex: 1,
    explanation:
      'El CO₂ ingresa por los estomas y es fijado por la enzima RuBisCO en el ciclo de Calvin dentro de los cloroplastos para producir carbohidratos.'
  }
];

export function getDailyAgronomyChallenge(
  dateKey: string = getLocalDateKey()
): DailyChallengeQuestion {
  const dt = parseDateKey(dateKey);
  const startOfYear = new Date(dt.getFullYear(), 0, 0);
  const diffDays = Math.floor((dt.getTime() - startOfYear.getTime()) / 86_400_000);
  const idx = Math.abs(dt.getFullYear() * 31 + diffDays) % DAILY_CHALLENGE_POOL.length;
  const seed = DAILY_CHALLENGE_POOL[idx];
  return {
    ...seed,
    dateKey
  };
}
