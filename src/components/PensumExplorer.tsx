import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Atom,
  Award,
  BarChart3,
  BookOpen,
  Bug,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ClipboardCheck,
  Clock,
  Coffee,
  Compass,
  Cpu,
  Droplets,
  ExternalLink,
  Eye,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers,
  Leaf,
  Lightbulb,
  ListChecks,
  Lock,
  Maximize2,
  MessageCircleQuestion,
  PenSquare,
  Printer,
  PlayCircle,
  Presentation,
  RotateCcw,
  Search,
  Sparkles,
  Sprout,
  Tractor,
  Unlock,
  X,
  XCircle
} from 'lucide-react';
import {
  AGRONOMY_AREAS,
  type AgronomyArea,
  type Article,
  type Course,
  type CourseContentOverride,
  type Question,
  type QuizQuestionItem,
  type ResourceType
} from '../types';
import { getCourseVisual, type CourseIconKind } from '../courseVisuals';
import { AgronomyDiagram, pickDiagramId } from './AgronomyDiagram';
import { pickTopicImage } from '../utils/topicImages';
import { ModuleInteractiveMap } from './ConceptMapViewer';
import { PeriodicTableModal } from './PeriodicTableModal';
import { ChemistryLabModal } from './ChemistryLabStudio';
import {
  CourseInteractiveLabModal,
  detectCourseLabKind,
  getCourseLabButtonLabel
} from './CourseInteractiveLab';
import {
  DEEP_PROGRESSIVE_COURSES,
  type DeepProgressiveCourse,
  type ModulePracticeCheck,
  type ProgressiveModule
} from '../progressiveCourses';
import { COURSE_SYLLABUS } from '../../course-syllabus-data.js';
import { buildBundleForCourseOrArticle } from '../studyEngine';
import { pickReferencesForCourse } from '../data/scientificReferences';
import type { LastLearningPosition } from '../utils/learningProgress';

interface PensumExplorerProps {
  courses: Course[];
  articles: Article[];
  questions: Question[];
  loading: boolean;
  passedCourseIds: string[];
  courseOverrides?: Record<string, CourseContentOverride>;
  isAdmin?: boolean;
  onAdminEditCourse?: (course: Course) => void;
  onMarkCoursePassed: (course: Course, scorePct: number) => void;
  onStartResourceForCourse: (course: Course, resourceType?: ResourceType) => void;
  onAskAboutCourse: (course: Course) => void;
  onOpenArticle: (article: Article) => void;
  onOpenCourseForum: (courseName: string, area: AgronomyArea) => void;
  onStudyCourse: (course: Course) => void;
  initialSelectedCourse?: Course | null;
  initialModuleIdx?: number | null;
  onClearInitialCourse?: () => void;
  savedCheckAnswers?: Record<string, number>;
  courseModulePositions?: Record<string, number>;
  visitedUnitsByCourse?: Record<string, number[]>;
  lastPosition?: LastLearningPosition | null;
  onAnswerCheck?: (checkId: string, optionIdx: number) => void;
  onPositionChange?: (pos: LastLearningPosition) => void;
}

function CourseIcon({ kind, size = 15 }: { kind: CourseIconKind; size?: number }) {
  switch (kind) {
    case 'soil':
      return <Layers size={size} />;
    case 'bug':
      return <Bug size={size} />;
    case 'water':
      return <Droplets size={size} />;
    case 'coffee':
      return <Coffee size={size} />;
    case 'sprout':
      return <Sprout size={size} />;
    case 'tractor':
      return <Tractor size={size} />;
    case 'drone':
      return <Cpu size={size} />;
    case 'flask':
      return <FlaskConical size={size} />;
    case 'chart':
      return <BarChart3 size={size} />;
    case 'leaf':
    default:
      return <Leaf size={size} />;
  }
}

export function ResourceTypeBadge({ type }: { type?: ResourceType }) {
  const t = type || 'guia';
  const meta: Record<ResourceType, { label: string; icon: React.ReactNode }> = {
    guia: { label: 'Guía', icon: <BookOpen size={12} /> },
    video: { label: 'Video', icon: <PlayCircle size={12} /> },
    documento: { label: 'Documento', icon: <FileText size={12} /> },
    presentacion: { label: 'Presentación', icon: <Presentation size={12} /> },
    ejercicio: { label: 'Ejercicio', icon: <ClipboardCheck size={12} /> }
  };
  const item = meta[t];
  return (
    <span className={`res-type-badge res-type-${t}`}>
      {item.icon}
      {item.label}
    </span>
  );
}

type ClassroomTab = 'temas' | 'materiales' | 'prueba' | 'foro';

function rotateWithAnswer(correct: string, distractors: string[], correctIdx: number): string[] {
  const cleanDistractors = distractors.filter((d) => d && d !== correct).slice(0, 3);
  const fallbacks = [
    'Se aplica únicamente como referencia estética sin medición cuantitativa en campo.',
    'Depende exclusivamente de factores externos ajenos a las variables estudiadas en el módulo.',
    'Sustituye por completo la calibración técnica y el diagnóstico previo del cultivo.'
  ];
  while (cleanDistractors.length < 3) {
    cleanDistractors.push(fallbacks[cleanDistractors.length]);
  }
  const result = [...cleanDistractors];
  result.splice(correctIdx % 4, 0, correct);
  return result.slice(0, 4);
}

function getModulePracticeChecks(mod: ProgressiveModule): ModulePracticeCheck[] {
  const base = [...(mod.practiceChecks || [])];
  if (base.length >= 5) return base;

  const extra: ModulePracticeCheck[] = [];
  const otherDefs = (mod.keyTerms || []).map((k) => k.definition);

  // 1. Key term question(s)
  (mod.keyTerms || []).forEach((kt, idx) => {
    if (base.length + extra.length >= 5 || idx > 1) return;
    const correctIdx = (mod.number + idx) % 4;
    extra.push({
      id: `${mod.id}-ext-kt-${idx}`,
      question: `Según lo estudiado en "${mod.title}", ¿qué define con precisión el término «${kt.term}»?`,
      options: rotateWithAnswer(
        kt.definition,
        otherDefs.filter((_, i) => i !== idx),
        correctIdx
      ),
      correctIndex: correctIdx,
      explanation: `En este módulo se define «${kt.term}» como: ${kt.definition}`
    });
  });

  // 2. Formula question if available
  if (base.length + extra.length < 5 && (mod.formulas || []).length > 0) {
    const f = mod.formulas[0];
    const correctText = `${f.label}: ${f.note}`;
    const formulaDistractors = [
      ...mod.formulas.slice(1).map((item) => `${item.label}: ${item.note}`),
      ...otherDefs
    ];
    const correctIdx = (mod.number + 2) % 4;
    extra.push({
      id: `${mod.id}-ext-fm-0`,
      question: `En este módulo, ¿para qué se utiliza la expresión o relación «${f.expression}»?`,
      options: rotateWithAnswer(correctText, formulaDistractors, correctIdx),
      correctIndex: correctIdx,
      explanation: `${f.label} (${f.expression}): ${f.note}`
    });
  }

  // 3. Common mistake correction question
  if (base.length + extra.length < 5 && (mod.commonMistakes || []).length > 0) {
    const m = mod.commonMistakes[0];
    const distractors = [
      m.mistake,
      ...mod.commonMistakes.slice(1).map((item) => item.mistake),
      ...otherDefs
    ];
    const correctIdx = (mod.number + 3) % 4;
    extra.push({
      id: `${mod.id}-ext-mk-0`,
      question: `Al analizar el error frecuente "${m.mistake}", ¿cuál es el criterio técnico correcto visto en el módulo?`,
      options: rotateWithAnswer(m.correction, distractors, correctIdx),
      correctIndex: correctIdx,
      explanation: `Corrección técnica: ${m.correction}`
    });
  }

  // 4. Agronomy connection / objective question if still < 5
  if (base.length + extra.length < 5 && mod.agronomyConnection) {
    const correctIdx = (mod.number + 1) % 4;
    extra.push({
      id: `${mod.id}-ext-ag-0`,
      question: `¿Cuál es la aplicación agronómica directa de los conceptos desarrollados en "${mod.title}"?`,
      options: rotateWithAnswer(
        mod.agronomyConnection,
        [...otherDefs, ...(mod.objectives || []).slice(1)],
        correctIdx
      ),
      correctIndex: correctIdx,
      explanation: mod.agronomyConnection
    });
  }

  return [...base, ...extra].slice(0, 5);
}

function isModuleCompleted(mod: ProgressiveModule, answers: Record<string, number>): boolean {
  const checks = getModulePracticeChecks(mod);
  if (!checks.length) return false;
  return checks.every((chk) => answers[chk.id] === chk.correctIndex);
}

export const PensumExplorer: React.FC<PensumExplorerProps> = ({
  courses,
  articles,
  questions,
  loading,
  passedCourseIds,
  courseOverrides = {},
  isAdmin = false,
  onAdminEditCourse,
  onMarkCoursePassed,
  onStartResourceForCourse,
  onAskAboutCourse,
  onOpenArticle,
  onOpenCourseForum,
  onStudyCourse,
  initialSelectedCourse,
  initialModuleIdx,
  onClearInitialCourse,
  savedCheckAnswers,
  courseModulePositions,
  visitedUnitsByCourse,
  lastPosition,
  onAnswerCheck,
  onPositionChange
}) => {
  const [search, setSearch] = useState('');
  const [selectedCycle, setSelectedCycle] = useState<number>(0);
  const [selectedArea, setSelectedArea] = useState<string>('Todas');
  const [previewAllSemesters, setPreviewAllSemesters] = useState(false);
  const [lockedNotice, setLockedNotice] = useState<string>('');

  // Full-Page Course Workspace state (NO cramped popup modal!)
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);

  useEffect(() => {
    if (initialSelectedCourse) {
      const targetIdx =
        typeof initialModuleIdx === 'number'
          ? Math.max(0, initialModuleIdx)
          : Math.max(0, courseModulePositions?.[initialSelectedCourse.id] ?? 0);
      setPreviewAllSemesters(true);
      setActiveCourse(initialSelectedCourse);
      setClassroomTab('temas');
      setActiveModuleIdx(targetIdx);
      setActiveSyllabusIdx(targetIdx);
      onClearInitialCourse?.();
    }
  }, [initialSelectedCourse, initialModuleIdx, courseModulePositions, onClearInitialCourse]);
  const [classroomTab, setClassroomTab] = useState<ClassroomTab>('temas');
  const [materialSubFilter, setMaterialSubFilter] = useState<'todos' | ResourceType>('todos');

  // Progressive module state
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const [activeSyllabusIdx, setActiveSyllabusIdx] = useState(0);
  const [mobileSyllabusOpen, setMobileSyllabusOpen] = useState(false);
  const [checkAnswers, setCheckAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = window.localStorage.getItem('agroestudiante_module_checks_v1');
      const localParsed = saved ? (JSON.parse(saved) as Record<string, number>) : {};
      return savedCheckAnswers ? { ...savedCheckAnswers, ...localParsed } : localParsed;
    } catch {
      return savedCheckAnswers ? { ...savedCheckAnswers } : {};
    }
  });

  useEffect(() => {
    if (!savedCheckAnswers) return;
    setCheckAnswers((prev) => {
      let changed = false;
      const merged = { ...prev };
      for (const [k, v] of Object.entries(savedCheckAnswers)) {
        if (merged[k] === undefined) {
          merged[k] = v;
          changed = true;
        }
      }
      return changed ? merged : prev;
    });
  }, [savedCheckAnswers]);

  useEffect(() => {
    try {
      window.localStorage.setItem('agroestudiante_module_checks_v1', JSON.stringify(checkAnswers));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [checkAnswers]);

  // Inline Course Approval Short Exam state (optional tab)
  const [examIdx, setExamIdx] = useState(0);
  const [examSelected, setExamSelected] = useState<number | null>(null);
  const [examCorrect, setExamCorrect] = useState(0);
  const [examFinished, setExamFinished] = useState(false);

  const passedSet = useMemo(() => new Set(passedCourseIds), [passedCourseIds]);

  // Smoothly scroll to top whenever opening a course or switching modules/units
  useEffect(() => {
    if (activeCourse) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeCourse, activeModuleIdx, activeSyllabusIdx, classroomTab]);

  // Progressive semester unlocking: Semestre 1 is always unlocked.
  // Semestre N unlocks when all courses of Semestre N-1 are approved.
  const highestUnlockedSemester = useMemo(() => {
    let unlocked = 1;
    for (let sem = 1; sem < 10; sem += 1) {
      const semCourses = courses.filter((c) => c.cycle === sem);
      if (semCourses.length === 0) break;
      const allPassed = semCourses.every((c) => passedSet.has(c.id));
      if (allPassed) {
        unlocked = sem + 1;
      } else {
        break;
      }
    }
    return unlocked;
  }, [courses, passedSet]);

  const currentSemCourses = useMemo(
    () => courses.filter((c) => c.cycle === highestUnlockedSemester),
    [courses, highestUnlockedSemester]
  );

  const currentSemPassedCount = useMemo(
    () => currentSemCourses.filter((c) => passedSet.has(c.id)).length,
    [currentSemCourses, passedSet]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses
      .filter((c) => (selectedCycle === 0 ? true : c.cycle === selectedCycle))
      .filter((c) => (selectedArea === 'Todas' ? true : c.area === selectedArea))
      .filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.summary.toLowerCase().includes(q) ||
          c.area.toLowerCase().includes(q)
      )
      .sort((a, b) => a.cycle - b.cycle || a.order - b.order);
  }, [courses, search, selectedCycle, selectedArea]);

  const groupedByCycle = useMemo(() => {
    const map = new Map<number, Course[]>();
    for (const c of filtered) {
      const list = map.get(c.cycle) || [];
      list.push(c);
      map.set(c.cycle, list);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [filtered]);

  const countResourcesForCourse = (course: Course) => {
    return articles.filter(
      (a) => a.courseName?.toLowerCase() === course.name.toLowerCase()
    ).length;
  };

  const countForumForCourse = (course: Course) => {
    return questions.filter(
      (q) =>
        q.courseName?.toLowerCase() === course.name.toLowerCase() ||
        q.area === course.area
    ).length;
  };

  const courseArticles = useMemo(() => {
    if (!activeCourse) return [];
    return articles.filter(
      (a) => a.courseName?.toLowerCase() === activeCourse.name.toLowerCase()
    );
  }, [activeCourse, articles]);

  const visibleMaterials = useMemo(() => {
    if (materialSubFilter === 'todos') return courseArticles;
    return courseArticles.filter((a) => (a.resourceType || 'guia') === materialSubFilter);
  }, [courseArticles, materialSubFilter]);

  const courseQuestions = useMemo(() => {
    if (!activeCourse) return [];
    const exact = questions.filter(
      (q) => q.courseName?.toLowerCase() === activeCourse.name.toLowerCase()
    );
    if (exact.length > 0) return exact;
    return questions.filter((q) => q.area === activeCourse.area);
  }, [activeCourse, questions]);

  const deepCourse = useMemo<DeepProgressiveCourse | null>(() => {
    if (!activeCourse) return null;
    const key = activeCourse.name.toLowerCase();
    const base = DEEP_PROGRESSIVE_COURSES[key] || null;
    const override = courseOverrides[key];
    if (!override) return base;

    let modules = base?.modules || [];
    if (override.modulesJson) {
      try {
        const parsed = JSON.parse(override.modulesJson);
        if (Array.isArray(parsed) && parsed.length > 0) {
          modules = parsed;
        }
      } catch {
        // fallback to base modules
      }
    }
    if (!base && modules.length === 0) return null;
    return {
      courseName: override.courseName || base?.courseName || activeCourse.name,
      tagline: override.tagline || base?.tagline || activeCourse.summary,
      estimatedHours: override.estimatedHours || base?.estimatedHours || '12–16 h',
      modules,
      approvalExam: base?.approvalExam || []
    };
  }, [activeCourse, courseOverrides]);

  const syllabusTopics = useMemo(() => {
    if (!activeCourse) return [];
    return (
      (COURSE_SYLLABUS as Record<
        string,
        { title: string; summary: string; keyFormula: string; application: string }[]
      >)[activeCourse.name] || []
    );
  }, [activeCourse]);

  const courseExamQuestions: QuizQuestionItem[] = useMemo(() => {
    if (!activeCourse) return [];
    if (deepCourse) return deepCourse.approvalExam;
    const bundle = buildBundleForCourseOrArticle(
      activeCourse.area,
      activeCourse.name,
      null,
      courseArticles
    );
    return bundle.quiz.slice(0, 6);
  }, [activeCourse, deepCourse, courseArticles]);

  const openCourseClassroom = (course: Course) => {
    const isUnlocked = previewAllSemesters || course.cycle <= highestUnlockedSemester;
    if (!isUnlocked) {
      setLockedNotice(
        `El ${course.cycle}.º Semestre está bloqueado. Aprueba los 6 cursos del ${course.cycle - 1}.º Semestre con su Prueba Corta (≥ 70%) para desbloquear "${course.name}".`
      );
      return;
    }
    const savedIdx = Math.max(0, courseModulePositions?.[course.id] ?? 0);
    setLockedNotice('');
    setActiveCourse(course);
    setClassroomTab('temas');
    setMaterialSubFilter('todos');
    setActiveModuleIdx(savedIdx);
    setActiveSyllabusIdx(savedIdx);
    setMobileSyllabusOpen(false);
    setExamIdx(0);
    setExamSelected(null);
    setExamCorrect(0);
    setExamFinished(false);
  };

  useEffect(() => {
    if (!activeCourse || !onPositionChange) return;
    const isDeep = Boolean(deepCourse);
    const totalUnits = isDeep
      ? Math.max(1, deepCourse?.modules.length || 1)
      : Math.max(1, syllabusTopics.length || 1);
    const rawIdx = isDeep ? activeModuleIdx : activeSyllabusIdx;
    const safeIdx = Math.max(0, Math.min(totalUnits - 1, rawIdx));
    const moduleTitle = isDeep
      ? deepCourse?.modules[safeIdx]?.title || `Módulo ${safeIdx + 1}`
      : syllabusTopics[safeIdx]?.title || `Unidad ${safeIdx + 1}`;
    onPositionChange({
      courseId: activeCourse.id,
      courseName: activeCourse.name,
      cycle: activeCourse.cycle,
      area: activeCourse.area,
      moduleIdx: safeIdx,
      moduleTitle,
      isDeepCourse: isDeep,
      totalUnits,
      updatedAt: new Date().toISOString()
    });
  }, [activeCourse, activeModuleIdx, activeSyllabusIdx, deepCourse, syllabusTopics, onPositionChange]);

  const resetCourseExam = () => {
    setExamIdx(0);
    setExamSelected(null);
    setExamCorrect(0);
    setExamFinished(false);
  };

  const handleAnswerExam = (idx: number) => {
    const q = courseExamQuestions[examIdx];
    if (examSelected !== null || !q) return;
    setExamSelected(idx);
    if (idx === q.correctIndex) {
      setExamCorrect((c) => c + 1);
    }
  };

  const handleNextExamQuestion = () => {
    if (examIdx + 1 >= courseExamQuestions.length) {
      const total = Math.max(1, courseExamQuestions.length);
      const pct = Math.round((examCorrect / total) * 100);
      setExamFinished(true);
      if (activeCourse && pct >= 70) {
        onMarkCoursePassed(activeCourse, pct);
      }
    } else {
      setExamIdx((i) => i + 1);
      setExamSelected(null);
    }
  };

  const [periodicTableOpen, setPeriodicTableOpen] = useState(false);
  const [chemLabOpen, setChemLabOpen] = useState(false);
  const [courseLabOpen, setCourseLabOpen] = useState(false);
  const [moduleFocusMode, setModuleFocusMode] = useState(false);

  // =========================================================================
  // FULL-PAGE COURSE WORKSPACE (replaces cramped modal completely!)
  // =========================================================================
  if (activeCourse) {
    const isChemistryCourse = /quimica|química|bioquimica|bioquímica/i.test(activeCourse.name);
    const courseLabKind = isChemistryCourse ? null : detectCourseLabKind(activeCourse.name);
    const baseVisual = getCourseVisual(activeCourse);
    const activeOverride = courseOverrides[activeCourse.name.toLowerCase()];
    const activeVisual = activeOverride?.coverImage
      ? { ...baseVisual, image: activeOverride.coverImage }
      : baseVisual;
    const activeDeepModule = deepCourse ? deepCourse.modules[activeModuleIdx] : null;
    const completedDeepModulesCount = deepCourse
      ? deepCourse.modules.filter((m) => isModuleCompleted(m, checkAnswers)).length
      : 0;
    const totalUnits = deepCourse ? deepCourse.modules.length : Math.max(1, syllabusTopics.length);
    const progressPct = deepCourse
      ? Math.round((completedDeepModulesCount / Math.max(1, deepCourse.modules.length)) * 100)
      : passedSet.has(activeCourse.id)
        ? 100
        : Math.round(((activeSyllabusIdx + 1) / totalUnits) * 100);

    return (
      <section className="course-workspace" aria-labelledby="workspace-course-title">
        {/* Sticky Top Sub-Header Bar */}
        <div className="workspace-topbar">
          <div className="workspace-topbar-left">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setActiveCourse(null);
                setModuleFocusMode(false);
                window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
              }}
            >
              <ArrowLeft size={15} />
              Plan de Estudios
            </button>
            <div className="workspace-crumb">
              <span className="workspace-crumb-sem">{activeCourse.cycle}.º Semestre</span>
              <span className="workspace-crumb-sep">/</span>
              <strong className="workspace-crumb-name">{activeCourse.name}</strong>
            </div>
            {isChemistryCourse && (
              <>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setPeriodicTableOpen(true)}
                >
                  <Atom size={14} />
                  Tabla Periódica
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setChemLabOpen(true)}
                >
                  <FlaskConical size={14} />
                  Laboratorio Interactivo
                </button>
              </>
            )}
            {courseLabKind && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setCourseLabOpen(true)}
              >
                <Sparkles size={14} />
                {getCourseLabButtonLabel(courseLabKind)}
              </button>
            )}
            <button
              type="button"
              className="btn btn-secondary btn-sm no-print"
              onClick={() => window.print()}
              title="Imprimir o guardar este módulo como PDF"
            >
              <Printer size={14} />
              Imprimir ficha
            </button>
            {isAdmin && onAdminEditCourse && (
              <button
                type="button"
                className="btn btn-accent btn-sm"
                onClick={() => onAdminEditCourse(activeCourse)}
              >
                <PenSquare size={14} />
                Editar curso
              </button>
            )}
          </div>

          <div className="workspace-topbar-progress">
            <div className="workspace-progress-meta">
              <span>
                {deepCourse
                  ? `${completedDeepModulesCount}/${deepCourse.modules.length} módulos dominados`
                  : passedSet.has(activeCourse.id)
                    ? 'Curso aprobado'
                    : `Tema ${activeSyllabusIdx + 1} de ${syllabusTopics.length || 4}`}
              </span>
              <strong>{progressPct}%</strong>
            </div>
            <div className="workspace-progress-track">
              <div className="workspace-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </div>

        {/* Full-Width Course Hero Header */}
        <div className="workspace-hero">
          <img
            src={activeVisual.image}
            alt=""
            aria-hidden="true"
            style={{ objectPosition: activeVisual.position }}
          />
          <span className="course-banner-overlay" style={{ background: activeVisual.overlay }} />
          <div className="workspace-hero-inner">
            <div className="workspace-hero-badges">
              <span className="cycle-num">{activeCourse.cycle}.º Semestre</span>
              <span className="course-motif-pill">{activeVisual.motif}</span>
              {deepCourse && (
                <span className="course-code-pill">
                  <Clock size={11} /> {deepCourse.estimatedHours}
                </span>
              )}
              {passedSet.has(activeCourse.id) && (
                <span className="course-approved-pill">
                  <CheckCircle2 size={12} /> Aprobado
                </span>
              )}
            </div>
            <h1 id="workspace-course-title">{activeCourse.name}</h1>
            <p className="workspace-hero-desc">
              {deepCourse ? deepCourse.tagline : activeCourse.summary}
            </p>
          </div>
        </div>

        {/* Clean Underline Workspace Navigation Tabs */}
        <div className="workspace-tabs" role="tablist" aria-label="Secciones del curso">
          <button
            type="button"
            role="tab"
            aria-selected={classroomTab === 'temas'}
            className={`workspace-tab ${classroomTab === 'temas' ? 'active' : ''}`}
            onClick={() => setClassroomTab('temas')}
          >
            <BookOpen size={15} />
            {deepCourse ? `Módulos (${deepCourse.modules.length})` : `Temario (${syllabusTopics.length})`}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={classroomTab === 'materiales'}
            className={`workspace-tab ${classroomTab === 'materiales' ? 'active' : ''}`}
            onClick={() => setClassroomTab('materiales')}
          >
            <FileText size={15} />
            Archivos y Videos ({courseArticles.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={classroomTab === 'prueba'}
            className={`workspace-tab ${classroomTab === 'prueba' ? 'active' : ''}`}
            onClick={() => {
              setClassroomTab('prueba');
              resetCourseExam();
            }}
          >
            <Award size={15} />
            Prueba Corta {passedSet.has(activeCourse.id) ? '✓' : ''}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={classroomTab === 'foro'}
            className={`workspace-tab ${classroomTab === 'foro' ? 'active' : ''}`}
            onClick={() => setClassroomTab('foro')}
          >
            <MessageCircleQuestion size={15} />
            Foro ({courseQuestions.length})
          </button>
        </div>

        {/* ================================================================= */}
        {/* TAB 1: FULL-PAGE 2-COLUMN LESSON WORKSPACE                        */}
        {/* ================================================================= */}
        {classroomTab === 'temas' && deepCourse && activeDeepModule && (
          <div className="workspace-split">
            {/* Mobile Collapsible Module Index */}
            <div className="workspace-mobile-drawer">
              <button
                type="button"
                className="workspace-mobile-toggle"
                onClick={() => setMobileSyllabusOpen((o) => !o)}
              >
                <span>
                  <strong>
                    Módulo {activeDeepModule.number} de {deepCourse.modules.length}:
                  </strong>{' '}
                  {activeDeepModule.title}
                </span>
                {mobileSyllabusOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {mobileSyllabusOpen && (
                <div className="workspace-mobile-list">
                  {deepCourse.modules.map((mod, idx) => {
                    const done = isModuleCompleted(mod, checkAnswers);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        className={`syllabus-item ${activeModuleIdx === idx ? 'active' : ''} ${done ? 'done' : ''}`}
                        onClick={() => {
                          setActiveModuleIdx(idx);
                          setMobileSyllabusOpen(false);
                        }}
                      >
                        <span className="syllabus-num">
                          {done ? <CheckCircle2 size={14} /> : mod.number}
                        </span>
                        <span className="syllabus-item-text">
                          <small>
                            {mod.level} · {mod.readingTime}
                          </small>
                          <strong>{mod.title}</strong>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Desktop Sticky Left Syllabus Sidebar */}
            <aside className="workspace-sidebar" aria-label="Índice de módulos">
              <div className="sidebar-head">
                <span>Ruta Progresiva</span>
                <strong>
                  {completedDeepModulesCount}/{deepCourse.modules.length} listos
                </strong>
              </div>
              <nav className="syllabus-list">
                {deepCourse.modules.map((mod, idx) => {
                  const modChecks = getModulePracticeChecks(mod);
                  const done = isModuleCompleted(mod, checkAnswers);
                  const answeredCount = modChecks.filter(
                    (c) => checkAnswers[c.id] === c.correctIndex
                  ).length;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      className={`syllabus-item ${activeModuleIdx === idx ? 'active' : ''} ${done ? 'done' : ''}`}
                      onClick={() => setActiveModuleIdx(idx)}
                    >
                      <span
                        className="syllabus-num"
                        style={
                          activeModuleIdx === idx && !done
                            ? { background: mod.accentHue, color: '#fff' }
                            : undefined
                        }
                      >
                        {done ? <CheckCircle2 size={14} /> : mod.number}
                      </span>
                      <span className="syllabus-item-text">
                        <small>
                          {mod.level} · {mod.readingTime}
                          {answeredCount > 0 && !done ? ` · ${answeredCount}/${modChecks.length}` : ''}
                        </small>
                        <strong>{mod.title}</strong>
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div className="sidebar-cta-box">
                <p>¿Completaste los módulos? Comprueba tu dominio para aprobar el curso.</p>
                <button
                  type="button"
                  className="btn btn-accent btn-sm"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setClassroomTab('prueba');
                    resetCourseExam();
                  }}
                >
                  <Award size={14} />
                  Hacer Prueba Corta
                </button>
              </div>
            </aside>

            {/* Spacious Full-Page Editorial Lesson Canvas */}
            <article className={`lesson-canvas ${moduleFocusMode ? 'lesson-canvas-fullscreen' : ''}`}>
              {moduleFocusMode && (
                <div className="module-focus-topbar">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setModuleFocusMode(false)}
                  >
                    <X size={15} />
                    Salir de pantalla completa (ver módulos)
                  </button>
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--bg-forest)' }}>
                    {activeCourse.name} · Módulo {activeDeepModule.number} de {deepCourse.modules.length}
                  </span>
                </div>
              )}
              {/* Module Header Banner with distinct per-module accent */}
              <header
                className="lesson-header"
                style={{
                  borderLeftColor: activeDeepModule.accentHue,
                  background: `linear-gradient(135deg, ${activeDeepModule.accentHue}14 0%, #fffdf8 70%)`
                }}
              >
                <div className="lesson-header-meta">
                  <span
                    className="tema-num-badge"
                    style={{ background: activeDeepModule.accentHue }}
                  >
                    Módulo {activeDeepModule.number} de {deepCourse.modules.length} ·{' '}
                    {activeDeepModule.level}
                  </span>
                  <span className="lesson-time-pill">
                    <Clock size={13} /> Lectura y práctica: {activeDeepModule.readingTime}
                  </span>
                  {isModuleCompleted(activeDeepModule, checkAnswers) && (
                    <span className="course-approved-pill">
                      <CheckCircle2 size={12} /> Módulo completado
                    </span>
                  )}
                  {!moduleFocusMode && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ marginLeft: 'auto' }}
                      onClick={() => setModuleFocusMode(true)}
                    >
                      <Maximize2 size={13} />
                      Pantalla completa del módulo
                    </button>
                  )}
                </div>
                <h2>{activeDeepModule.title}</h2>
                <p className="lesson-subtitle">{activeDeepModule.subtitle}</p>
              </header>

              {(() => {
                const modPhoto = pickTopicImage(
                  `${activeCourse?.name || ''} ${activeDeepModule.title} ${activeDeepModule.subtitle} ${activeDeepModule.fieldHook}`,
                  activeModuleIdx
                );
                return (
                  <figure className="module-topic-visual-card">
                    <img src={modPhoto.src} alt={`${activeDeepModule.title} — ${modPhoto.caption}`} loading="lazy" />
                    <figcaption>
                      <span className="module-visual-badge">Guía Visual · Módulo {activeModuleIdx + 1}</span>
                      <strong>{modPhoto.caption}</strong>
                    </figcaption>
                  </figure>
                );
              })()}

              {/* 1. Learning Objectives + Guatemalan Field Hook */}
              <div className="lesson-intro-grid">
                <div className="lesson-objectives-card">
                  <h3>
                    <Compass size={16} /> Qué lograrás en este módulo
                  </h3>
                  <ul>
                    {activeDeepModule.objectives.map((obj, idx) => (
                      <li key={idx}>{obj}</li>
                    ))}
                  </ul>
                </div>

                <div className="lesson-hook-card">
                  <h3>
                    <Sprout size={16} /> Contexto real en la agronomía
                  </h3>
                  <p>{activeDeepModule.fieldHook}</p>
                </div>
              </div>

              {/* 2. Key Terms / Fundamental Concepts from Scratch */}
              <section className="lesson-block">
                <h3 className="lesson-section-title">
                  <Lightbulb size={18} /> Conceptos fundamentales que debes dominar primero
                </h3>
                <div className="key-terms-grid">
                  {activeDeepModule.keyTerms.map((item, idx) => (
                    <div key={idx} className="key-term-card">
                      <strong>{item.term}</strong>
                      <p>{item.definition}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 3. Structured University Conceptual Development */}
              <section className="lesson-block lesson-prose">
                {activeDeepModule.sections.map((sec, sIdx) => (
                  <div key={sIdx} className="concept-subsection">
                    <h3>{sec.heading}</h3>
                    {sec.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                    {sec.highlight && (
                      <div className="lesson-callout">
                        <Sparkles size={16} />
                        <span>{sec.highlight}</span>
                      </div>
                    )}
                  </div>
                ))}
              </section>

              {/* 4. Topic-Matched Scientific Visual Diagram (zero repetition across modules) */}
              {(() => {
                const modDiagramMap: Record<string, ReturnType<typeof pickDiagramId>> = {
                  'alg-m7': 'algebra_formulas',
                  'alg-m8': 'chemistry_ph_solutions',
                  'bio-m4': 'plant_cell_osmosis',
                  'dhp-m4': 'human_dev_leadership',
                  'cad-m2': 'cad_coordinates_parcel',
                  'pa1-m2': 'soil_profile',
                  'pa1-m6': 'irrigation_balance',
                  'qi-m6': 'chemistry_ph_solutions',
                  'ana-m3': 'plant_vascular_tissues',
                  'ana-m5': 'monocot_dicot_anatomy',
                  'calc1-m2': 'calculus_limits_continuity',
                  'calc1-m7': 'calculus_curves',
                  'com-m2': 'scientific_imryd_flow',
                  'com-m6': 'statistics_distribution',
                  'ent-m2': 'insect_morphology_mouthparts',
                  'ent-m4': 'insect_metamorphosis_cycles',
                  'ent-m8': 'ipm_pyramid',
                  'pa2-m4': 'crop_canopy_pruning_yield',
                  'pa2-m6': 'leaf_deficiencies',
                  'qo-m3': 'organic_functional_groups',
                  'qo-m6': 'organic_polarity_biomolecules'
                };
                const specificDiagram = modDiagramMap[activeDeepModule.id];
                if (!specificDiagram) return null;
                return (
                  <section className="lesson-block">
                    <AgronomyDiagram diagramId={specificDiagram} />
                  </section>
                );
              })()}

              {/* 5. Structured Reference / Summary Table */}
              <section className="lesson-block">
                <h3 className="lesson-section-title">
                  <Layers size={18} /> {activeDeepModule.referenceTable.title}
                </h3>
                <div className="lesson-table-wrap">
                  <table className="lesson-table">
                    <thead>
                      <tr>
                        {activeDeepModule.referenceTable.headers.map((h, i) => (
                          <th key={i}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {activeDeepModule.referenceTable.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 6. Key Formulas & Principles */}
              <section className="lesson-block">
                <h3 className="lesson-section-title">
                  <GraduationCap size={18} /> Fórmulas, leyes y reglas clave del módulo
                </h3>
                <div className="formula-cards-grid">
                  {activeDeepModule.formulas.map((f, idx) => (
                    <div key={idx} className="formula-card">
                      <span className="formula-card-label">{f.label}</span>
                      <code className="formula-card-expr">{f.expression}</code>
                      <p className="formula-card-note">{f.note}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 7. Tiered Step-by-Step Worked Examples */}
              <section className="lesson-block">
                <h3 className="lesson-section-title">
                  <ClipboardCheck size={18} /> Ejemplos resueltos paso a paso (de básico a campo)
                </h3>
                <div className="examples-stack">
                  {activeDeepModule.workedExamples.map((ex, idx) => (
                    <div key={idx} className="prog-example-box">
                      <div className="example-head">
                        <span className={`example-level-pill level-${idx}`}>
                          Ejemplo {idx + 1} · {ex.level}
                        </span>
                      </div>
                      <p className="prog-example-problem">{ex.problem}</p>
                      <ol>
                        {ex.steps.map((st, sIdx) => (
                          <li key={sIdx}>{st}</li>
                        ))}
                      </ol>
                      <div className="prog-example-answer">
                        Resultado final: <strong>{ex.answer}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 8. Common Mistakes Callout */}
              <section className="lesson-block">
                <div className="mistakes-box">
                  <h3>
                    <AlertTriangle size={17} /> Errores comunes en exámenes y cómo evitarlos
                  </h3>
                  <div className="mistakes-list">
                    {activeDeepModule.commonMistakes.map((m, idx) => (
                      <div key={idx} className="mistake-row">
                        <p className="mistake-wrong">
                          <strong>Error frecuente:</strong> {m.mistake}
                        </p>
                        <p className="mistake-right">
                          <strong>Forma correcta:</strong> {m.correction}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 9. Agronomy Connection + Mastery Checklist */}
              <div className="lesson-recap-grid">
                <div className="prog-agro-box" style={{ margin: 0 }}>
                  <strong>Puente hacia los siguientes cursos de la carrera:</strong>
                  <p style={{ marginTop: '0.35rem' }}>{activeDeepModule.agronomyConnection}</p>
                </div>

                <div className="mastery-checklist-box">
                  <h3>
                    <ListChecks size={17} /> Checklist de dominio del Módulo{' '}
                    {activeDeepModule.number}
                  </h3>
                  <ul>
                    {activeDeepModule.masteryChecklist.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={14} /> <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 9b. Interactive Concept & Mind Map for this Module */}
              <ModuleInteractiveMap
                module={activeDeepModule}
                courseName={activeCourse.name}
                area={activeCourse.area}
              />

              {/* 10. Interactive Module Comprehension Checks (5 per module) */}
              {(() => {
                const moduleChecks = getModulePracticeChecks(activeDeepModule);
                return (
              <section className="lesson-block">
                <div className="prog-check-box">
                  <div className="check-header">
                    <h3>
                      Comprobación práctica del Módulo {activeDeepModule.number} (
                      {
                        moduleChecks.filter(
                          (c) => checkAnswers[c.id] === c.correctIndex
                        ).length
                      }
                      /{moduleChecks.length} correctas)
                    </h3>
                    <p>
                      Responde estas cinco preguntas rápidas basadas en el contenido visto en el módulo para marcarlo como dominado.
                    </p>
                  </div>

                  <div className="checks-stack">
                    {moduleChecks.map((chk, cIdx) => {
                      const picked = checkAnswers[chk.id];
                      const answered = picked !== undefined;
                      return (
                        <div key={chk.id} className="single-check-card">
                          <p className="single-check-q">
                            <span>Pregunta {cIdx + 1}:</span> {chk.question}
                          </p>
                          <div className="quiz-options-list">
                            {chk.options.map((opt, oIdx) => {
                              const isCorrect = oIdx === chk.correctIndex;
                              let cls = '';
                              if (answered) {
                                if (isCorrect) cls = 'opt-correct';
                                else if (picked === oIdx) cls = 'opt-wrong';
                              }
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  className={`quiz-option-btn ${cls}`}
                                  onClick={() => {
                                    setCheckAnswers((prev) => ({
                                      ...prev,
                                      [chk.id]: oIdx
                                    }));
                                    onAnswerCheck?.(chk.id, oIdx);
                                  }}
                                >
                                  <span className="quiz-opt-letter">
                                    {String.fromCharCode(65 + oIdx)}
                                  </span>
                                  <span style={{ flex: 1, textAlign: 'left' }}>{opt}</span>
                                  {answered && isCorrect && <CheckCircle2 size={17} />}
                                  {answered && picked === oIdx && !isCorrect && (
                                    <XCircle size={17} />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                          {answered && (
                            <div className="quiz-explanation-box" style={{ marginTop: '0.65rem' }}>
                              <strong>
                                {picked === chk.correctIndex
                                  ? '¡Excelente! Respuesta correcta.'
                                  : 'Revisa la explicación:'}
                              </strong>
                              <p style={{ marginTop: '0.2rem' }}>{chk.explanation}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>
                );
              })()}

              {/* 9. Verified Scientific Literature (Europe PMC Open Access) */}
              <section className="lesson-block sci-refs-card" aria-label="Literatura científica verificada">
                <h3 className="lesson-section-title">
                  <BookOpen size={18} /> Literatura Científica Verificada (Europe PMC · Acceso Abierto)
                </h3>
                <div className="sci-refs-list">
                  {pickReferencesForCourse(activeCourse.name, activeCourse.area).map((refItem) => (
                    <div key={refItem.id} className="sci-ref-item">
                      <span className="gt-zone-kicker">{refItem.topicTag}</span>
                      <p>{refItem.apaCitation}</p>
                      <div className="sci-ref-links no-print">
                        <a href={refItem.europePmcUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={13} /> Leer en Europe PMC
                        </a>
                        <a href={refItem.doiUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={13} /> Ver DOI
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Bottom Module Navigation Bar */}
              <footer className="lesson-footer-nav">
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={activeModuleIdx === 0}
                  onClick={() => setActiveModuleIdx((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={16} />
                  Módulo anterior
                </button>

                {activeModuleIdx < deepCourse.modules.length - 1 ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() =>
                      setActiveModuleIdx((i) =>
                        Math.min(deepCourse.modules.length - 1, i + 1)
                      )
                    }
                  >
                    Siguiente: Módulo {activeModuleIdx + 2}
                    <ChevronRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-accent"
                    onClick={() => {
                      setClassroomTab('prueba');
                      resetCourseExam();
                    }}
                  >
                    <Award size={16} />
                    Ir a la Prueba Corta de Aprobación
                  </button>
                )}
              </footer>
            </article>
          </div>
        )}

        {/* TAB 1 (Standard 4-topic Courses): Full-Page Split Syllabus Workspace */}
        {classroomTab === 'temas' && !deepCourse && (
          <div className="workspace-split">
            {syllabusTopics.length > 0 && (
              <div className="workspace-mobile-drawer">
                <button
                  type="button"
                  className="workspace-mobile-toggle"
                  onClick={() => setMobileSyllabusOpen((o) => !o)}
                >
                  <span>
                    <strong>
                      Unidad {activeSyllabusIdx + 1} de {syllabusTopics.length}:
                    </strong>{' '}
                    {syllabusTopics[activeSyllabusIdx]?.title}
                  </span>
                  {mobileSyllabusOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {mobileSyllabusOpen && (
                  <div className="workspace-mobile-list">
                    {syllabusTopics.map((topic, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={`syllabus-item ${activeSyllabusIdx === idx ? 'active' : ''}`}
                        onClick={() => {
                          setActiveSyllabusIdx(idx);
                          setMobileSyllabusOpen(false);
                        }}
                      >
                        <span className="syllabus-num">{idx + 1}</span>
                        <span className="syllabus-item-text">
                          <small>Unidad {idx + 1}</small>
                          <strong>{topic.title}</strong>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
            <aside className="workspace-sidebar" aria-label="Temario del curso">
              <div className="sidebar-head">
                <span>Temario Oficial</span>
                <strong>{syllabusTopics.length} unidades</strong>
              </div>
              <nav className="syllabus-list">
                {syllabusTopics.map((topic, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`syllabus-item ${activeSyllabusIdx === idx ? 'active' : ''}`}
                    onClick={() => setActiveSyllabusIdx(idx)}
                  >
                    <span className="syllabus-num">{idx + 1}</span>
                    <span className="syllabus-item-text">
                      <small>Unidad {idx + 1}</small>
                      <strong>{topic.title}</strong>
                    </span>
                  </button>
                ))}
              </nav>
              <div className="sidebar-cta-box">
                <p>Descarga documentos del curso o evalúate en la Prueba Corta.</p>
                <button
                  type="button"
                  className="btn btn-accent btn-sm"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setClassroomTab('prueba');
                    resetCourseExam();
                  }}
                >
                  <Award size={14} />
                  Hacer Prueba Corta
                </button>
              </div>
            </aside>

            <article className="lesson-canvas">
              {syllabusTopics[activeSyllabusIdx] && (
                <>
                  <header className="lesson-header">
                    <div className="lesson-header-meta">
                      <span className="tema-num-badge">
                        Unidad {activeSyllabusIdx + 1} de {syllabusTopics.length}
                      </span>
                      <span className="lesson-time-pill">{activeCourse.area}</span>
                    </div>
                    <h2>{syllabusTopics[activeSyllabusIdx].title}</h2>
                    <p className="lesson-subtitle">
                      {syllabusTopics[activeSyllabusIdx].summary}
                    </p>
                  </header>

                  <section className="lesson-block">
                    <AgronomyDiagram
                      diagramId={pickDiagramId(activeCourse.name, activeCourse.area)}
                    />
                  </section>

                  <section className="lesson-block">
                    <div className="formula-card">
                      <span className="formula-card-label">Concepto / Fórmula Fundamental</span>
                      <code className="formula-card-expr">
                        {syllabusTopics[activeSyllabusIdx].keyFormula}
                      </code>
                    </div>
                  </section>

                  <section className="lesson-block">
                    <div className="prog-agro-box" style={{ margin: 0 }}>
                      <strong>Aplicación práctica en agronomía:</strong>
                      <p style={{ marginTop: '0.35rem' }}>
                        {syllabusTopics[activeSyllabusIdx].application}
                      </p>
                    </div>
                  </section>
                </>
              )}

              <section className="lesson-block">
                <h3 className="lesson-section-title">Vista general de todas las unidades</h3>
                <div className="tema-list">
                  {syllabusTopics.map((topic, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`tema-block tema-block-clickable ${activeSyllabusIdx === idx ? 'active' : ''}`}
                      onClick={() => setActiveSyllabusIdx(idx)}
                    >
                      <div className="tema-head">
                        <span className="tema-num-badge">Unidad {idx + 1}</span>
                        <div>
                          <h4>{topic.title}</h4>
                          <p>{topic.summary}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              <footer className="lesson-footer-nav">
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={activeSyllabusIdx === 0}
                  onClick={() => setActiveSyllabusIdx((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={16} />
                  Unidad anterior
                </button>
                {activeSyllabusIdx < syllabusTopics.length - 1 ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() =>
                      setActiveSyllabusIdx((i) => Math.min(syllabusTopics.length - 1, i + 1))
                    }
                  >
                    Siguiente unidad
                    <ChevronRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-accent"
                    onClick={() => setClassroomTab('materiales')}
                  >
                    <FileText size={16} />
                    Ver archivos y videos ({courseArticles.length})
                  </button>
                )}
              </footer>
            </article>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: COURSE FILES, PRESENTATIONS, VIDEOS & EXERCISES            */}
        {/* ================================================================= */}
        {classroomTab === 'materiales' && (
          <div className="workspace-panel">
            <div className="workspace-panel-head">
              <div>
                <h2>Biblioteca de {activeCourse.name}</h2>
                <p>
                  Presentaciones descargables en PowerPoint (.pptx), libros y formularios PDF,
                  clases en video y ejercicios resueltos exclusivos de este curso.
                </p>
              </div>
              <div className="classroom-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onStartResourceForCourse(activeCourse, 'documento')}
                >
                  <FileText size={14} />
                  Subir PDF / diapositivas
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onStartResourceForCourse(activeCourse, 'video')}
                >
                  <PlayCircle size={14} />
                  Subir video
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onStartResourceForCourse(activeCourse, 'ejercicio')}
                >
                  <ClipboardCheck size={14} />
                  Crear ejercicio
                </button>
              </div>
            </div>

            <div className="chip-row" style={{ marginBottom: '1.25rem' }}>
              {(
                [
                  ['todos', `Todos (${courseArticles.length})`],
                  ['presentacion', 'Presentaciones'],
                  ['documento', 'Documentos / PDFs'],
                  ['video', 'Videos'],
                  ['ejercicio', 'Ejercicios'],
                  ['guia', 'Guías']
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`filter-chip ${materialSubFilter === key ? 'active' : ''}`}
                  onClick={() => setMaterialSubFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            {visibleMaterials.length === 0 ? (
              <div className="empty-state">
                Todavía no hay recursos de este formato en <strong>{activeCourse.name}</strong>.
                <div style={{ marginTop: '0.8rem' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      const pref = materialSubFilter === 'todos' ? 'documento' : materialSubFilter;
                      onStartResourceForCourse(activeCourse, pref);
                    }}
                  >
                    <PenSquare size={14} />
                    Subir el primer material aquí
                  </button>
                </div>
              </div>
            ) : (
              <div className="workspace-materials-grid">
                {visibleMaterials.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    className="workspace-material-card"
                    onClick={() => onOpenArticle(art)}
                  >
                    <div className="card-meta-row">
                      <ResourceTypeBadge type={art.resourceType} />
                      {art.difficulty && <span className="cycle-tag">{art.difficulty}</span>}
                    </div>
                    <h4>{art.title}</h4>
                    <p>{art.summary}</p>
                    <span className="material-open-link">
                      {art.resourceType === 'presentacion'
                        ? 'Abrir presentación en pantalla completa →'
                        : art.resourceType === 'video'
                          ? 'Ver clase en video →'
                          : art.resourceUrl?.toLowerCase().endsWith('.pdf')
                            ? 'Leer o descargar PDF →'
                            : 'Abrir material completo →'}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: OPTIONAL COURSE APPROVAL SHORT EXAM                        */}
        {/* ================================================================= */}
        {classroomTab === 'prueba' && (
          <div className="workspace-panel workspace-exam-panel">
            {examFinished ? (
              (() => {
                const total = Math.max(1, courseExamQuestions.length);
                const pct = Math.round((examCorrect / total) * 100);
                const passed = pct >= 70;
                return (
                  <div style={{ textAlign: 'center', padding: '1.8rem 1rem' }}>
                    <Award
                      size={52}
                      color={passed ? '#1f6b3e' : 'var(--accent-terracotta)'}
                      style={{ marginBottom: '0.7rem' }}
                    />
                    <h2>
                      {passed ? '¡Curso Aprobado!' : 'Sigue repasando'} — {examCorrect} / {total}{' '}
                      ({pct}%)
                    </h2>
                    <p
                      style={{
                        color: 'var(--ink-secondary)',
                        margin: '0.6rem auto 1.4rem',
                        maxWidth: '54ch',
                        lineHeight: 1.65
                      }}
                    >
                      {passed
                        ? `Aprobaste ${activeCourse.name}. Este curso ya suma para desbloquear el ${activeCourse.cycle + 1}.º Semestre.`
                        : 'Necesitas al menos 70% para aprobar este curso. Repasa los módulos en pantalla completa e inténtalo de nuevo.'}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.7rem', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setClassroomTab('temas')}
                      >
                        Volver a los módulos
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={resetCourseExam}
                      >
                        <RotateCcw size={15} />
                        Repetir prueba corta
                      </button>
                    </div>
                  </div>
                );
              })()
            ) : courseExamQuestions[examIdx] ? (
              <>
                <div className="card-meta-row" style={{ marginBottom: '0.9rem' }}>
                  <span className="area-tag">Prueba Corta · {activeCourse.name}</span>
                  <span className="cycle-tag">
                    Pregunta {examIdx + 1} de {courseExamQuestions.length} · Nota mínima de
                    aprobación: 70%
                  </span>
                </div>
                <div className="workspace-progress-track" style={{ marginBottom: '1.25rem' }}>
                  <div
                    className="workspace-progress-fill"
                    style={{
                      width: `${Math.round(((examIdx + 1) / courseExamQuestions.length) * 100)}%`
                    }}
                  />
                </div>
                <h2 style={{ fontSize: '1.28rem', marginBottom: '1.1rem', lineHeight: 1.4 }}>
                  {courseExamQuestions[examIdx].question}
                </h2>
                <div className="quiz-options-list">
                  {courseExamQuestions[examIdx].options.map((opt, idx) => {
                    const isSelected = examSelected === idx;
                    const isCorrect = idx === courseExamQuestions[examIdx].correctIndex;
                    let cls = '';
                    if (examSelected !== null) {
                      if (isCorrect) cls = 'opt-correct';
                      else if (isSelected) cls = 'opt-wrong';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`quiz-option-btn ${cls}`}
                        disabled={examSelected !== null}
                        onClick={() => handleAnswerExam(idx)}
                      >
                        <span className="quiz-opt-letter">{String.fromCharCode(65 + idx)}</span>
                        <span style={{ flex: 1, textAlign: 'left' }}>{opt}</span>
                        {examSelected !== null && isCorrect && <CheckCircle2 size={18} />}
                        {examSelected !== null && isSelected && !isCorrect && (
                          <XCircle size={18} />
                        )}
                      </button>
                    );
                  })}
                </div>
                {examSelected !== null && (
                  <div className="quiz-explanation-box" style={{ marginTop: '1rem' }}>
                    <strong>
                      {examSelected === courseExamQuestions[examIdx].correctIndex
                        ? '¡Correcto!'
                        : 'Explicación detallada:'}
                    </strong>
                    <p style={{ marginTop: '0.25rem' }}>
                      {courseExamQuestions[examIdx].explanation}
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ marginTop: '0.85rem' }}
                      onClick={handleNextExamQuestion}
                    >
                      {examIdx + 1 >= courseExamQuestions.length
                        ? 'Ver resultado final'
                        : 'Siguiente pregunta →'}
                    </button>
                  </div>
                )}
                <div className="exam-footer-extra">
                  <span>¿Quieres crear tus propias preguntas de práctica con apuntes?</span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      const c = activeCourse;
                      setActiveCourse(null);
                      onStudyCourse(c);
                    }}
                  >
                    Abrir sección de Pruebas Cortas
                  </button>
                </div>
              </>
            ) : (
              <div className="empty-state">No hay preguntas disponibles aún para este curso.</div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 4: COURSE FORUM                                               */}
        {/* ================================================================= */}
        {classroomTab === 'foro' && (
          <div className="workspace-panel">
            <div className="workspace-panel-head">
              <div>
                <h2>Foro de Dudas · {activeCourse.name}</h2>
                <p>Comparte dudas de ejercicios, laboratorios o casos de campo con la comunidad.</p>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  const c = activeCourse;
                  setActiveCourse(null);
                  onAskAboutCourse(c);
                }}
              >
                <MessageCircleQuestion size={14} />
                Hacer una pregunta sobre {activeCourse.name}
              </button>
            </div>

            {courseQuestions.length === 0 ? (
              <div className="empty-state">
                Aún no hay preguntas en el foro para esta materia. ¡Abre la primera discusión!
              </div>
            ) : (
              <div className="workspace-materials-grid">
                {courseQuestions.slice(0, 6).map((q) => (
                  <div key={q.id} className="workspace-material-card" style={{ cursor: 'default' }}>
                    <div className="card-meta-row">
                      <span className="area-tag">{q.courseName || q.area}</span>
                      <span className="cycle-tag">{q.authorName}</span>
                    </div>
                    <h4>{q.topic}</h4>
                    <p>{q.details.slice(0, 160)}...</p>
                  </div>
                ))}
              </div>
            )}

            {courseQuestions.length > 0 && (
              <div style={{ marginTop: '1.1rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    const c = activeCourse;
                    setActiveCourse(null);
                    onOpenCourseForum(c.name, c.area);
                  }}
                >
                  Ver foro completo y responder
                </button>
              </div>
            )}
          </div>
        )}
        <PeriodicTableModal
          open={periodicTableOpen}
          onClose={() => setPeriodicTableOpen(false)}
        />
        <ChemistryLabModal
          open={chemLabOpen}
          onClose={() => setChemLabOpen(false)}
          courseName={activeCourse.name}
        />
        {courseLabKind && (
          <CourseInteractiveLabModal
            open={courseLabOpen}
            onClose={() => setCourseLabOpen(false)}
            kind={courseLabKind}
            courseName={activeCourse.name}
          />
        )}
      </section>
    );
  }

  // =========================================================================
  // DEFAULT VIEW: 60-COURSE CURRICULUM CATALOG (10 SEMESTERS)
  // =========================================================================
  return (
    <section aria-labelledby="pensum-heading">
      <div className="section-head">
        <div>
          <h2 id="pensum-heading">Plan de Estudios de Ingeniería en Agronomía</h2>
          <p className="section-desc">
            Avanza paso a paso por semestres: abre cada curso en pantalla completa, estudia los
            módulos desde cero con ejemplos resueltos y aprueba su Prueba Corta para desbloquear el
            siguiente semestre.
          </p>
        </div>
        <button
          type="button"
          className={`btn btn-sm ${previewAllSemesters ? 'btn-accent' : 'btn-secondary'}`}
          onClick={() => {
            setPreviewAllSemesters((prev) => !prev);
            setLockedNotice('');
          }}
        >
          {previewAllSemesters ? <Unlock size={14} /> : <Eye size={14} />}
          {previewAllSemesters ? 'Desbloqueo libre activo' : 'Vista previa de semestres'}
        </button>
      </div>

      {/* Resume Last Course Strip */}
      {lastPosition && (() => {
        const resumeMatch =
          courses.find((c) => c.id === lastPosition.courseId) ||
          courses.find((c) => c.name.toLowerCase() === lastPosition.courseName.toLowerCase());
        if (!resumeMatch) return null;
        return (
          <div className="catalog-resume-strip">
            <div className="catalog-resume-copy">
              <span className="catalog-resume-label">Último estudio guardado</span>
              <strong>
                {lastPosition.courseName} · Unidad {lastPosition.moduleIdx + 1}/
                {lastPosition.totalUnits}
              </strong>
              <span className="catalog-resume-unit">{lastPosition.moduleTitle}</span>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                setPreviewAllSemesters((prev) => prev || resumeMatch.cycle > highestUnlockedSemester);
                setLockedNotice('');
                setActiveCourse(resumeMatch);
                setClassroomTab('temas');
                setMaterialSubFilter('todos');
                setActiveModuleIdx(lastPosition.moduleIdx);
                setActiveSyllabusIdx(lastPosition.moduleIdx);
                setMobileSyllabusOpen(false);
                setExamIdx(0);
                setExamSelected(null);
                setExamCorrect(0);
                setExamFinished(false);
              }}
            >
              Seguir aprendiendo →
            </button>
          </div>
        );
      })()}

      {/* Semester Progression Banner */}
      <div className="semester-progress-banner">
        <div className="sem-prog-info">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className="cycle-num">{highestUnlockedSemester}.º Semestre Activo</span>
            <strong>
              {currentSemPassedCount} de {currentSemCourses.length || 6} cursos aprobados
            </strong>
          </div>
          <p>
            {highestUnlockedSemester < 10
              ? `Aprueba los 6 cursos del ${highestUnlockedSemester}.º Semestre (≥ 70% en su Prueba Corta) para desbloquear el ${highestUnlockedSemester + 1}.º Semestre.`
              : '¡Felicidades! Has desbloqueado los 10 semestres completos de la carrera.'}
          </p>
        </div>
        <div className="sem-prog-bar-wrap">
          <div className="mastery-track" style={{ marginTop: 0 }}>
            <div
              className="mastery-fill"
              style={{
                width: `${Math.round(
                  (currentSemPassedCount / Math.max(1, currentSemCourses.length || 6)) * 100
                )}%`
              }}
            />
          </div>
          <span className="sem-prog-pct">
            Total carrera: {passedCourseIds.length} / {courses.length || 60} aprobados
          </span>
        </div>
      </div>

      {lockedNotice && (
        <div className="alert-banner" role="status">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Lock size={16} />
            {lockedNotice}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setLockedNotice('')}
          >
            Entendido
          </button>
        </div>
      )}

      <div className="filter-bar">
        <div className="search-box">
          <Search size={16} />
          <input
            id="pensum-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar curso o tema..."
            aria-label="Buscar curso en el plan de estudios"
          />
        </div>

        <select
          id="pensum-cycle-select"
          className="field-select"
          style={{ width: 'auto', minWidth: 175 }}
          value={selectedCycle}
          onChange={(e) => setSelectedCycle(Number(e.target.value))}
          aria-label="Filtrar por semestre"
        >
          <option value={0}>Todos los semestres (1–10)</option>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
            <option key={num} value={num}>
              {num}.º Semestre
            </option>
          ))}
        </select>
      </div>

      <div className="chip-row" style={{ marginBottom: '1.5rem' }}>
        {['Todas', ...AGRONOMY_AREAS].map((area) => (
          <button
            key={area}
            type="button"
            className={`filter-chip ${selectedArea === area ? 'active' : ''}`}
            onClick={() => setSelectedArea(area)}
          >
            {area}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="empty-state">Cargando los 60 cursos del plan de estudios...</div>
      ) : groupedByCycle.length === 0 ? (
        <div className="empty-state">
          No se encontraron cursos con ese filtro. Prueba limpiando la búsqueda.
        </div>
      ) : (
        groupedByCycle.map(([cycle, list]) => {
          const isSemesterUnlocked = previewAllSemesters || cycle <= highestUnlockedSemester;
          const semPassedCount = list.filter((c) => passedSet.has(c.id)).length;
          return (
            <div key={cycle} className="cycle-group">
              <div className="cycle-heading">
                <span className="cycle-num">{cycle}.º Semestre</span>
                <span className="cycle-count-pill">
                  {semPassedCount}/{list.length} aprobados
                </span>
                {!isSemesterUnlocked && (
                  <span className="semester-locked-pill">
                    <Lock size={12} />
                    Bloqueado · Aprueba el {cycle - 1}.º Semestre
                  </span>
                )}
              </div>
              <div className="courses-grid">
                {list.map((course) => {
                  const baseVisual = getCourseVisual(course);
                  const override = courseOverrides[course.name.toLowerCase()];
                  const visual = override?.coverImage
                    ? { ...baseVisual, image: override.coverImage }
                    : baseVisual;
                  const resCount = countResourcesForCourse(course);
                  const forumCount = countForumForCourse(course);
                  const isPassed = passedSet.has(course.id);
                  const deepEntry = DEEP_PROGRESSIVE_COURSES[course.name.toLowerCase()];
                  return (
                    <button
                      key={course.id}
                      type="button"
                      className={`course-card course-card-visual ${!isSemesterUnlocked ? 'course-card-locked' : ''}`}
                      onClick={() => openCourseClassroom(course)}
                    >
                      <div className="course-card-banner course-cover-tall">
                        <img
                          src={visual.image}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          style={{ objectPosition: visual.position }}
                        />
                        <span
                          className="course-banner-overlay"
                          style={{ background: visual.overlay }}
                        />
                        <div className="course-banner-top">
                          <span className="course-icon-badge" aria-hidden="true">
                            {isSemesterUnlocked ? (
                              <CourseIcon kind={visual.icon} size={15} />
                            ) : (
                              <Lock size={14} />
                            )}
                          </span>
                          {isPassed ? (
                            <span className="course-approved-pill">
                              <CheckCircle2 size={11} /> Aprobado
                            </span>
                          ) : deepEntry && isSemesterUnlocked ? (
                            <span className="course-code-pill">
                              {deepEntry.modules.length} módulos completos
                            </span>
                          ) : (
                            <span className="course-motif-pill">{visual.motif}</span>
                          )}
                        </div>
                        <div className="course-cover-title-wrap">
                          <span
                            className="course-banner-area"
                            style={{ color: visual.accentColor }}
                          >
                            {course.area}
                          </span>
                          <h4 className="course-cover-title">{course.name}</h4>
                        </div>
                      </div>
                      <div className="course-card-body">
                        <p>{course.summary}</p>
                        {(() => {
                          const completedMods = deepEntry
                            ? deepEntry.modules.filter((m) => isModuleCompleted(m, checkAnswers)).length
                            : 0;
                          const visitedCount = visitedUnitsByCourse?.[course.id]?.length || 0;
                          const savedPos = courseModulePositions?.[course.id];
                          if (!isPassed && completedMods === 0 && visitedCount === 0 && savedPos === undefined) {
                            return null;
                          }
                          const totalMods = deepEntry ? deepEntry.modules.length : 4;
                          const pct = isPassed
                            ? 100
                            : deepEntry && completedMods > 0
                              ? Math.round((completedMods / Math.max(1, totalMods)) * 100)
                              : Math.min(95, Math.max(12, Math.round((Math.max(1, visitedCount) / Math.max(1, totalMods)) * 100)));
                          const label = isPassed
                            ? 'Aprobado · 100%'
                            : deepEntry && completedMods > 0
                              ? `${completedMods}/${totalMods} módulos dominados`
                              : `En curso · Unidad ${(savedPos ?? 0) + 1}`;
                          return (
                            <div className="course-card-progress">
                              <div className="course-card-progress-meta">
                                <span>{label}</span>
                                <span>{pct}%</span>
                              </div>
                              <div className="course-card-progress-track">
                                <div
                                  className="course-card-progress-fill"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })()}
                        <div className="course-card-counts">
                          <span>
                            <BookOpen size={12} /> {resCount}{' '}
                            {resCount === 1 ? 'material' : 'materiales'}
                          </span>
                          <span>
                            {isSemesterUnlocked ? (
                              <>
                                <MessageCircleQuestion size={12} /> {forumCount} foro
                              </>
                            ) : (
                              <>
                                <Lock size={12} /> Bloqueado
                              </>
                            )}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })
      )}
    </section>
  );
};
