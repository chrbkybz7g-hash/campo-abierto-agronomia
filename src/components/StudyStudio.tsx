import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  FileText,
  Flame,
  HelpCircle,
  Layers,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  XCircle
} from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  AGRONOMY_AREAS,
  type AgronomyArea,
  type Article,
  type Course,
  type FlashcardItem,
  type QuizQuestionItem,
  type StudyDeckRecord
} from '../types';
import {
  buildBundleForCourseOrArticle,
  evaluateTutorResponse,
  generateStudyBundleFromText
} from '../studyEngine';
import { AgronomyDiagram, pickDiagramId } from './AgronomyDiagram';

interface StudyStudioProps {
  user: User | null;
  courses: Course[];
  articles: Article[];
  publicDecks: StudyDeckRecord[];
  myDecks: StudyDeckRecord[];
  initialCourseName?: string;
  initialArea?: AgronomyArea;
  initialArticle?: Article | null;
  onClearInitialContext: () => void;
  onSaveDeck: (payload: {
    title: string;
    area: AgronomyArea;
    courseName: string;
    sourceTitle: string;
    cards: FlashcardItem[];
    masteredCount: number;
    quizBestScore: number;
    isPublic: boolean;
  }) => Promise<void>;
  onDeleteDeck: (id: string) => Promise<void>;
  onOpenArticle: (article: Article) => void;
  onRecordStudyActivity?: (xpGain: number) => void;
}

type StudyMode = 'flashcards' | 'quiz' | 'tutor' | 'generador';

export const StudyStudio: React.FC<StudyStudioProps> = ({
  user,
  courses,
  articles,
  publicDecks,
  myDecks,
  initialCourseName,
  initialArea,
  initialArticle,
  onClearInitialContext,
  onSaveDeck,
  onDeleteDeck,
  onOpenArticle,
  onRecordStudyActivity
}) => {
  const [mode, setMode] = useState<StudyMode>('quiz');
  const [selectedArea, setSelectedArea] = useState<AgronomyArea>(initialArea || 'Ciencias Básicas');
  const [selectedCourseName, setSelectedCourseName] = useState<string>(initialCourseName || 'Álgebra Superior');
  const [selectedArticleId, setSelectedArticleId] = useState<string>(initialArticle?.id || '');
  const [deckTitle, setDeckTitle] = useState<string>('Pruebas Cortas: Álgebra Superior');
  const [deckSourceTitle, setDeckSourceTitle] = useState<string>('');

  // Active study bundle
  const [cards, setCards] = useState<FlashcardItem[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestionItem[]>([]);
  const [summaryPoints, setSummaryPoints] = useState<string[]>([]);
  const [formulas, setFormulas] = useState<string[]>([]);

  // Spaced-repetition flashcard state
  const [queue, setQueue] = useState<FlashcardItem[]>([]);
  const [masteredIds, setMasteredIds] = useState<Set<string>>(new Set());
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [streak, setStreak] = useState(0);

  // Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [missedQuizIds, setMissedQuizIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem('campoabierto_missed_quiz_v1');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [quizFinished, setQuizFinished] = useState(false);
  const [bestQuizScore, setBestQuizScore] = useState<number>(() => {
    try {
      return Number(window.localStorage.getItem('campoabierto_best_quiz_v1') || '0');
    } catch {
      return 0;
    }
  });

  React.useEffect(() => {
    try {
      window.localStorage.setItem('campoabierto_missed_quiz_v1', JSON.stringify(missedQuizIds));
    } catch {
      // ignore storage errors
    }
  }, [missedQuizIds]);

  React.useEffect(() => {
    try {
      window.localStorage.setItem('campoabierto_best_quiz_v1', String(bestQuizScore));
    } catch {
      // ignore storage errors
    }
  }, [bestQuizScore]);

  // Socratic tutor state
  const [tutorIdx, setTutorIdx] = useState(0);
  const [tutorInput, setTutorInput] = useState('');
  const [tutorShowHint, setTutorShowHint] = useState(false);
  const [tutorFeedback, setTutorFeedback] = useState<ReturnType<typeof evaluateTutorResponse> | null>(null);

  // Generator & custom card state
  const [notesTitle, setNotesTitle] = useState('');
  const [notesText, setNotesText] = useState('');
  const [isPublicDeck, setIsPublicDeck] = useState(true);
  const [savingDeck, setSavingDeck] = useState(false);
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');

  const applyBundle = (
    bundle: ReturnType<typeof buildBundleForCourseOrArticle>,
    title: string,
    sourceTitle: string
  ) => {
    setCards(bundle.cards);
    setQueue(bundle.cards);
    setMasteredIds(new Set());
    setFlipped(false);
    setShowHint(false);
    setQuizQuestions(bundle.quiz);
    setQuizIdx(0);
    setSelectedOption(null);
    setQuizCorrect(0);
    setMissedQuizIds([]);
    setQuizFinished(false);
    setSummaryPoints(bundle.summaryPoints);
    setFormulas(bundle.formulas);
    setTutorIdx(0);
    setTutorInput('');
    setTutorFeedback(null);
    setTutorShowHint(false);
    setDeckTitle(title);
    setDeckSourceTitle(sourceTitle);
  };

  // Load initial context if user jumped here from a course or document
  useEffect(() => {
    if (initialArticle) {
      setSelectedArea(initialArticle.area);
      setSelectedCourseName(initialArticle.courseName || '');
      setSelectedArticleId(initialArticle.id);
      const bundle = buildBundleForCourseOrArticle(
        initialArticle.area,
        initialArticle.courseName,
        initialArticle
      );
      applyBundle(bundle, `Pruebas: ${initialArticle.title.slice(0, 90)}`, initialArticle.title);
      setMode('quiz');
      onClearInitialContext();
      return;
    }

    if (initialCourseName) {
      const area = initialArea || 'Ciencias Básicas';
      setSelectedArea(area);
      setSelectedCourseName(initialCourseName);
      setSelectedArticleId('');
      const related = articles.filter(
        (a) => a.courseName?.toLowerCase() === initialCourseName.toLowerCase()
      );
      const bundle = buildBundleForCourseOrArticle(area, initialCourseName, null, related);
      applyBundle(bundle, `Pruebas Cortas: ${initialCourseName}`, `${related.length} materiales del curso`);
      setMode('quiz');
      onClearInitialContext();
    }
  }, [initialArticle, initialCourseName, initialArea, articles, onClearInitialContext]);

  // Initial default deck on mount
  useEffect(() => {
    if (cards.length === 0) {
      const bundle = buildBundleForCourseOrArticle(selectedArea, selectedCourseName || undefined);
      applyBundle(bundle, `Mazo: ${selectedCourseName || selectedArea}`, selectedArea);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keyboard spacebar flip in flashcards mode
  useEffect(() => {
    if (mode !== 'flashcards') return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode]);

  const handleLoadFromSelector = (area: AgronomyArea, courseName: string, articleId: string) => {
    setSelectedArea(area);
    setSelectedCourseName(courseName);
    setSelectedArticleId(articleId);

    const art = articleId ? articles.find((a) => a.id === articleId) || null : null;
    const related = courseName
      ? articles.filter((a) => a.courseName?.toLowerCase() === courseName.toLowerCase())
      : articles.filter((a) => a.area === area).slice(0, 3);

    const bundle = buildBundleForCourseOrArticle(area, courseName || undefined, art, related);
    const title = art
      ? `Estudio: ${art.title.slice(0, 88)}`
      : courseName
        ? `Mazo del curso: ${courseName}`
        : `Mazo de ${area}`;
    const source = art ? art.title : courseName || area;
    applyBundle(bundle, title, source);
  };

  // Spaced-repetition rating handler (Flashka core loop!)
  const rateCurrentCard = (rating: 'again' | 'hard' | 'good' | 'mastered') => {
    if (queue.length === 0) return;
    const [currentCard, ...rest] = queue;
    setFlipped(false);
    setShowHint(false);

    if (rating === 'again') {
      setStreak(0);
      const insertAt = Math.min(2, rest.length);
      const nextQueue = [...rest];
      nextQueue.splice(insertAt, 0, currentCard);
      setQueue(nextQueue);
      return;
    }

    if (rating === 'hard') {
      const insertAt = Math.min(4, rest.length);
      const nextQueue = [...rest];
      nextQueue.splice(insertAt, 0, currentCard);
      setQueue(nextQueue);
      return;
    }

    if (rating === 'good') {
      setStreak((s) => s + 1);
      setQueue([...rest, currentCard]);
      return;
    }

    // Mastered
    setStreak((s) => s + 1);
    onRecordStudyActivity?.(15);
    setMasteredIds((prev) => {
      const next = new Set(prev);
      next.add(currentCard.id);
      return next;
    });
    setQueue(rest);
  };

  const resetFlashcards = () => {
    setQueue(cards);
    setMasteredIds(new Set());
    setFlipped(false);
    setShowHint(false);
  };

  // Quiz handlers
  const activeQuizQ = quizQuestions[quizIdx];
  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null || !activeQuizQ) return;
    setSelectedOption(idx);
    if (idx === activeQuizQ.correctIndex) {
      setQuizCorrect((c) => c + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
      setMissedQuizIds((prev) => [...prev, activeQuizQ.id]);
    }
  };

  const handleNextQuiz = () => {
    if (quizIdx + 1 >= quizQuestions.length) {
      const pct = Math.round((quizCorrect / Math.max(1, quizQuestions.length)) * 100);
      setBestQuizScore((prev) => Math.max(prev, pct));
      setQuizFinished(true);
      onRecordStudyActivity?.(35);
    } else {
      setQuizIdx((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const retryMissedQuiz = () => {
    const missed = quizQuestions.filter((q) => missedQuizIds.includes(q.id));
    if (missed.length === 0) return;
    setQuizQuestions(missed);
    setQuizIdx(0);
    setSelectedOption(null);
    setQuizCorrect(0);
    setMissedQuizIds([]);
    setQuizFinished(false);
  };

  const restartFullQuiz = () => {
    setQuizIdx(0);
    setSelectedOption(null);
    setQuizCorrect(0);
    setMissedQuizIds([]);
    setQuizFinished(false);
  };

  // Generator from pasted notes
  const handleGenerateFromNotes = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notesText.trim()) return;
    const cleanTitle = notesTitle.trim() || `Apuntes de ${selectedCourseName || selectedArea}`;
    const bundle = generateStudyBundleFromText(
      cleanTitle,
      notesText,
      selectedArea,
      selectedCourseName || undefined
    );
    applyBundle(bundle, cleanTitle, 'Generado desde apuntes propios');
    setMode('flashcards');
  };

  const handleAddManualCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;
    const added: FlashcardItem = {
      id: `custom-${Date.now()}`,
      front: newFront.trim().slice(0, 220),
      back: newBack.trim().slice(0, 360),
      tag: selectedCourseName || selectedArea
    };
    const nextCards = [added, ...cards].slice(0, 40);
    setCards(nextCards);
    setQueue([added, ...queue]);
    setNewFront('');
    setNewBack('');
  };

  const handleSaveCurrentDeck = async () => {
    if (cards.length === 0) return;
    setSavingDeck(true);
    try {
      await onSaveDeck({
        title: (deckTitle || `Mazo de ${selectedArea}`).slice(0, 140),
        area: selectedArea,
        courseName: selectedCourseName.slice(0, 140),
        sourceTitle: deckSourceTitle.slice(0, 160),
        cards: cards.slice(0, 40),
        masteredCount: Math.min(masteredIds.size, cards.length),
        quizBestScore: bestQuizScore,
        isPublic: isPublicDeck
      });
    } finally {
      setSavingDeck(false);
    }
  };

  const loadSavedDeck = (deck: StudyDeckRecord) => {
    try {
      const parsed = JSON.parse(deck.cardsJson) as FlashcardItem[];
      if (!Array.isArray(parsed) || parsed.length === 0) return;
      const combinedText = parsed.map((c) => `${c.front}: ${c.back}`).join('\n');
      const generated = generateStudyBundleFromText(deck.title, combinedText, deck.area, deck.courseName);
      setSelectedArea(deck.area);
      setSelectedCourseName(deck.courseName || '');
      applyBundle(
        {
          cards: parsed,
          quiz: generated.quiz,
          summaryPoints: parsed.slice(0, 5).map((c) => c.back),
          formulas: generated.formulas
        },
        deck.title,
        deck.sourceTitle || `Mazo de ${deck.authorName}`
      );
      setMode('flashcards');
    } catch {
      // Ignore malformed deck JSON
    }
  };

  const courseDocuments = useMemo(() => {
    return articles.filter((a) => {
      if (selectedCourseName) {
        return a.courseName?.toLowerCase() === selectedCourseName.toLowerCase();
      }
      return a.area === selectedArea;
    });
  }, [articles, selectedArea, selectedCourseName]);

  const savedDecksCombined = useMemo(() => {
    const map = new Map<string, StudyDeckRecord>();
    for (const d of myDecks) map.set(d.id, d);
    for (const d of publicDecks) {
      if (!map.has(d.id)) map.set(d.id, d);
    }
    return Array.from(map.values()).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [myDecks, publicDecks]);

  const masteryPct = cards.length > 0 ? Math.round((masteredIds.size / cards.length) * 100) : 0;
  const activeCard = queue[0];
  const tutorCard = cards[tutorIdx % Math.max(1, cards.length)];

  return (
    <section aria-labelledby="study-heading">
      <div className="section-head">
        <div>
          <h2 id="study-heading">Pruebas Cortas y Repaso Guiado</h2>
          <p className="section-desc">
            Practica de forma opcional con pruebas cortas, preguntas rápidas y tutor de explicación
            generadas desde los documentos reales de cada curso o desde tus propios apuntes.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="streak-pill">
            <Flame size={15} />
            Racha: {streak}
          </span>
          <button
            type="button"
            className="btn btn-accent btn-sm"
            disabled={savingDeck || cards.length === 0}
            onClick={handleSaveCurrentDeck}
          >
            <Save size={14} />
            {savingDeck ? 'Guardando...' : 'Guardar práctica'}
          </button>
        </div>
      </div>

      {/* Source Context Bar: Pick Area, Course, or Real Document */}
      <div className="surface-card" style={{ marginBottom: '1.25rem' }}>
        <div className="study-source-grid">
          <div className="field-group">
            <label htmlFor="study-area-sel">1. Área de Agronomía</label>
            <select
              id="study-area-sel"
              className="field-select"
              value={selectedArea}
              onChange={(e) => handleLoadFromSelector(e.target.value as AgronomyArea, '', '')}
            >
              {AGRONOMY_AREAS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="study-course-sel">2. Curso (opcional)</label>
            <select
              id="study-course-sel"
              className="field-select"
              value={selectedCourseName}
              onChange={(e) => handleLoadFromSelector(selectedArea, e.target.value, '')}
            >
              <option value="">Todos los cursos del área</option>
              {courses
                .filter((c) => c.area === selectedArea)
                .sort((a, b) => a.cycle - b.cycle || a.order - b.order)
                .map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.cycle}.º Semestre · {c.name}
                  </option>
                ))}
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="study-doc-sel">3. Documento real del curso ({courseDocuments.length})</label>
            <select
              id="study-doc-sel"
              className="field-select"
              value={selectedArticleId}
              onChange={(e) => handleLoadFromSelector(selectedArea, selectedCourseName, e.target.value)}
            >
              <option value="">Práctica integral del curso</option>
              {courseDocuments.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Real Documents Quick Shelf for this course/area */}
        {courseDocuments.length > 0 && (
          <div className="real-docs-shelf">
            <span className="shelf-label">
              <FileText size={14} /> Documentos reales relacionados:
            </span>
            <div className="shelf-pills">
              {courseDocuments.slice(0, 5).map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  className="doc-quick-pill"
                  onClick={() => onOpenArticle(doc)}
                >
                  <BookOpen size={12} />
                  {doc.title.slice(0, 52)}
                  {doc.title.length > 52 ? '…' : ''}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Progress, Badges & Mistake Review Strip */}
      <div className="study-progress-strip" aria-label="Resumen de progreso y logros">
        <div className="study-stat-pill">
          <small>Tarjetas dominadas</small>
          <strong>{masteredIds.size} / {cards.length}</strong>
        </div>
        <div className="study-stat-pill">
          <small>Mejor puntaje</small>
          <strong>{bestQuizScore}%</strong>
        </div>
        <div className="study-stat-pill">
          <small>Pendientes de repaso</small>
          <strong>{missedQuizIds.length}</strong>
        </div>
        <div className="study-badges-row">
          <span className={`study-badge ${cards.length > 0 ? 'is-earned' : ''}`}>🌱 Semilla Curiosa</span>
          <span className={`study-badge ${bestQuizScore >= 80 ? 'is-earned' : ''}`}>🏆 Dominio Técnico</span>
          <span className={`study-badge ${bestQuizScore === 100 && missedQuizIds.length === 0 ? 'is-earned' : ''}`}>✨ Cero Errores</span>
        </div>
        {missedQuizIds.length > 0 && quizQuestions.some((q) => missedQuizIds.includes(q.id)) && (
          <button
            type="button"
            className="btn btn-accent btn-sm"
            onClick={() => {
              const onlyMissed = quizQuestions.filter((q) => missedQuizIds.includes(q.id));
              if (onlyMissed.length > 0) {
                setQuizQuestions(onlyMissed);
                setQuizIdx(0);
                setSelectedOption(null);
                setQuizCorrect(0);
                setQuizFinished(false);
                setMode('quiz');
              }
            }}
          >
            Repasar errores ({quizQuestions.filter((q) => missedQuizIds.includes(q.id)).length})
          </button>
        )}
      </div>

      {/* 4 Practice Modes (Pruebas Cortas first!) */}
      <div className="chip-row" style={{ marginBottom: '1.25rem' }}>
        <button
          id="study-mode-quiz"
          type="button"
          className={`filter-chip ${mode === 'quiz' ? 'active' : ''}`}
          onClick={() => setMode('quiz')}
        >
          <Award size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
          Pruebas Cortas ({quizQuestions.length})
        </button>
        <button
          id="study-mode-flashcards"
          type="button"
          className={`filter-chip ${mode === 'flashcards' ? 'active' : ''}`}
          onClick={() => setMode('flashcards')}
        >
          <Layers size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
          Preguntas de Repaso ({cards.length})
        </button>
        <button
          id="study-mode-tutor"
          type="button"
          className={`filter-chip ${mode === 'tutor' ? 'active' : ''}`}
          onClick={() => setMode('tutor')}
        >
          <Brain size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
          Tutor de Explicación
        </button>
        <button
          id="study-mode-generador"
          type="button"
          className={`filter-chip ${mode === 'generador' ? 'active' : ''}`}
          onClick={() => setMode('generador')}
        >
          <Sparkles size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
          Crear desde Apuntes / Resumen
        </button>
      </div>

      {/* MODE 1: 3D FLASHCARDS WITH SPACED REPETITION */}
      {mode === 'flashcards' && (
        <div className="study-main-grid">
          <div>
            <div className="mastery-bar-wrap">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700 }}>
                <span>{deckTitle}</span>
                <span>
                  Dominadas: {masteredIds.size}/{cards.length} ({masteryPct}%)
                </span>
              </div>
              <div className="mastery-track">
                <div className="mastery-fill" style={{ width: `${masteryPct}%` }} />
              </div>
            </div>

            {!activeCard ? (
              <div className="surface-card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
                <Award size={42} color="var(--accent-terracotta)" style={{ marginBottom: '0.6rem' }} />
                <h3>¡Dominaste el 100% de este mazo!</h3>
                <p style={{ color: 'var(--ink-secondary)', margin: '0.5rem auto 1.25rem', maxWidth: '48ch' }}>
                  Completaste todas las tarjetas de <strong>{deckTitle}</strong>. Ahora pon a prueba
                  tu conocimiento en el Quiz Interactivo o guarda el mazo en tu cuenta.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-primary" onClick={() => setMode('quiz')}>
                    <Award size={15} />
                    Hacer Quiz ahora
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={resetFlashcards}>
                    <RotateCcw size={15} />
                    Repasar otra vez
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div
                  className={`flashcard-3d ${flipped ? 'is-flipped' : ''}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => setFlipped((f) => !f)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') setFlipped((f) => !f);
                  }}
                >
                  <div className="flashcard-inner">
                    <div className="flashcard-face flashcard-front">
                      <div className="flashcard-face-top">
                        <span className="area-tag">{activeCard.tag || selectedArea}</span>
                        <span className="cycle-tag">Pendientes: {queue.length}</span>
                      </div>
                      <p className="flashcard-question">{activeCard.front}</p>
                      {showHint && activeCard.hint && (
                        <div className="flashcard-hint-box">Pista: {activeCard.hint}</div>
                      )}
                      <span className="flashcard-flip-tip">
                        Toca la tarjeta o pulsa Espacio para ver la respuesta
                      </span>
                    </div>

                    <div className="flashcard-face flashcard-back">
                      <div className="flashcard-face-top">
                        <span className="course-code-pill">Respuesta técnica</span>
                        <span className="cycle-tag" style={{ color: '#c9d5cb' }}>
                          {activeCard.tag || selectedArea}
                        </span>
                      </div>
                      <p className="flashcard-answer">{activeCard.back}</p>
                      <span className="flashcard-flip-tip" style={{ color: '#e8c676' }}>
                        Califica abajo qué tan bien la recordaste (Repetición espaciada)
                      </span>
                    </div>
                  </div>
                </div>

                {!flipped ? (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {activeCard.hint ? (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setShowHint((h) => !h)}
                      >
                        <HelpCircle size={14} />
                        {showHint ? 'Ocultar pista' : 'Ver pista'}
                      </button>
                    ) : <span />}
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setFlipped(true)}
                    >
                      Mostrar respuesta
                    </button>
                  </div>
                ) : (
                  <div className="sr-rating-bar">
                    <button
                      type="button"
                      className="sr-btn sr-again"
                      onClick={() => rateCurrentCard('again')}
                    >
                      <strong>Otra vez</strong>
                      <span>En 2 tarjetas</span>
                    </button>
                    <button
                      type="button"
                      className="sr-btn sr-hard"
                      onClick={() => rateCurrentCard('hard')}
                    >
                      <strong>Difícil</strong>
                      <span>Pronto</span>
                    </button>
                    <button
                      type="button"
                      className="sr-btn sr-good"
                      onClick={() => rateCurrentCard('good')}
                    >
                      <strong>Bien</strong>
                      <span>Al final</span>
                    </button>
                    <button
                      type="button"
                      className="sr-btn sr-master"
                      onClick={() => rateCurrentCard('mastered')}
                    >
                      <strong>¡Dominada!</strong>
                      <span>Completada</span>
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Right sidebar: Quick add custom card + Formulas summary */}
          <div style={{ display: 'grid', gap: '1rem' }}>
            <form className="surface-card" onSubmit={handleAddManualCard}>
              <h3 style={{ fontSize: '1.08rem', marginBottom: '0.55rem' }}>
                <Plus size={16} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Añadir tarjeta al mazo
              </h3>
              <div className="form-grid" style={{ gridTemplateColumns: '1fr', marginTop: '0.5rem' }}>
                <input
                  type="text"
                  maxLength={220}
                  className="field-input"
                  value={newFront}
                  onChange={(e) => setNewFront(e.target.value)}
                  placeholder="Pregunta o concepto (frente)"
                />
                <textarea
                  maxLength={360}
                  className="field-textarea"
                  style={{ minHeight: 74 }}
                  value={newBack}
                  onChange={(e) => setNewBack(e.target.value)}
                  placeholder="Respuesta o fórmula clave (reverso)"
                />
                <button type="submit" className="btn btn-secondary btn-sm">
                  Agregar tarjeta
                </button>
              </div>
            </form>

            {formulas.length > 0 && (
              <div className="surface-card">
                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.55rem' }}>
                  Fórmulas y datos clave
                </h3>
                <ul className="compact-study-list">
                  {formulas.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 2: INTERACTIVE QUIZ WITH EXPLANATIONS */}
      {mode === 'quiz' && (
        <div className="study-main-grid">
          <div className="surface-card">
            {quizFinished ? (
              <div style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
                <Award size={44} color="var(--accent-terracotta)" style={{ marginBottom: '0.5rem' }} />
                <h3>
                  Resultado del examen: {quizCorrect} / {quizQuestions.length} (
                  {Math.round((quizCorrect / Math.max(1, quizQuestions.length)) * 100)}%)
                </h3>
                <p style={{ color: 'var(--ink-secondary)', margin: '0.5rem 0 1.25rem' }}>
                  {quizCorrect === quizQuestions.length
                    ? '¡Excelente dominio agronómico! Respondiste todas correctamente.'
                    : 'Revisa las preguntas falladas para afianzar los conceptos antes de tu parcial.'}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                  {missedQuizIds.length > 0 && (
                    <button type="button" className="btn btn-accent" onClick={retryMissedQuiz}>
                      Repasar solo las falladas ({missedQuizIds.length})
                    </button>
                  )}
                  <button type="button" className="btn btn-primary" onClick={restartFullQuiz}>
                    <RotateCcw size={15} />
                    Repetir examen
                  </button>
                </div>
              </div>
            ) : activeQuizQ ? (
              <>
                <div className="card-meta-row" style={{ marginBottom: '0.75rem' }}>
                  <span className="area-tag">{activeQuizQ.courseName || selectedArea}</span>
                  <span className="cycle-tag">
                    Pregunta {quizIdx + 1} de {quizQuestions.length} · Aciertos: {quizCorrect}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.22rem', marginBottom: '1rem', lineHeight: 1.35 }}>
                  {activeQuizQ.question}
                </h3>

                <div className="quiz-options-list">
                  {activeQuizQ.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === activeQuizQ.correctIndex;
                    let stateClass = '';
                    if (selectedOption !== null) {
                      if (isCorrect) stateClass = 'opt-correct';
                      else if (isSelected) stateClass = 'opt-wrong';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`quiz-option-btn ${stateClass}`}
                        disabled={selectedOption !== null}
                        onClick={() => handleSelectOption(idx)}
                      >
                        <span className="quiz-opt-letter">{String.fromCharCode(65 + idx)}</span>
                        <span style={{ flex: 1, textAlign: 'left' }}>{opt}</span>
                        {selectedOption !== null && isCorrect && <CheckCircle2 size={18} />}
                        {selectedOption !== null && isSelected && !isCorrect && <XCircle size={18} />}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="quiz-explanation-box">
                    <strong>
                      {selectedOption === activeQuizQ.correctIndex
                        ? '¡Correcto!'
                        : 'Explicación técnica:'}
                    </strong>
                    <p style={{ marginTop: '0.25rem' }}>{activeQuizQ.explanation}</p>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ marginTop: '0.85rem' }}
                      onClick={handleNextQuiz}
                    >
                      {quizIdx + 1 >= quizQuestions.length ? 'Ver resultado final' : 'Siguiente pregunta'}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="empty-state">Selecciona un curso o genera un mazo para iniciar el quiz.</div>
            )}
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            <AgronomyDiagram
              diagramId={pickDiagramId(selectedCourseName || selectedArea, selectedArea)}
              compact
            />
            <div className="surface-card">
              <h3 style={{ fontSize: '1.04rem', marginBottom: '0.55rem' }}>
                Progreso del parcial
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', marginBottom: '0.6rem' }}>
                Aciertos actuales: <strong>{quizCorrect}</strong> de {quizQuestions.length} · Mejor puntaje:{' '}
                <strong>{bestQuizScore}%</strong>
              </p>
              {formulas.length > 0 && (
                <ul className="compact-study-list">
                  {formulas.slice(0, 4).map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: SOCRATIC GUIDED TUTOR */}
      {mode === 'tutor' && tutorCard && (
        <div className="study-main-grid">
          <div className="surface-card">
            <div className="card-meta-row" style={{ marginBottom: '0.65rem' }}>
              <span className="area-tag">Tutor de Repaso Activo · {tutorCard.tag || selectedArea}</span>
              <span className="cycle-tag">
                Pregunta {(tutorIdx % cards.length) + 1} de {cards.length}
              </span>
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.6rem' }}>{tutorCard.front}</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginBottom: '0.9rem' }}>
              Explícalo con tus propias palabras como si estuvieras en campo o en un examen oral; el
              tutor verificará los conceptos técnicos clave.
            </p>

            {tutorShowHint && tutorCard.hint && (
              <div className="flashcard-hint-box" style={{ marginBottom: '0.85rem' }}>
                Pista del tutor: {tutorCard.hint}
              </div>
            )}

            <textarea
              className="field-textarea"
              style={{ minHeight: 115 }}
              value={tutorInput}
              onChange={(e) => setTutorInput(e.target.value)}
              placeholder="Escribe aquí tu respuesta técnica..."
            />

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '0.8rem' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={!tutorInput.trim()}
                onClick={() => setTutorFeedback(evaluateTutorResponse(tutorInput, tutorCard.back))}
              >
                <Brain size={15} />
                Evaluar mi respuesta
              </button>
              {tutorCard.hint && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setTutorShowHint((h) => !h)}
                >
                  <HelpCircle size={14} />
                  {tutorShowHint ? 'Ocultar pista' : 'Pedir pista'}
                </button>
              )}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setTutorIdx((i) => (i + 1) % cards.length);
                  setTutorInput('');
                  setTutorFeedback(null);
                  setTutorShowHint(false);
                }}
              >
                Siguiente pregunta →
              </button>
            </div>

            {tutorFeedback && (
              <div className="quiz-explanation-box" style={{ marginTop: '1rem' }}>
                <strong>
                  {tutorFeedback.verdict === 'excelente'
                    ? `¡Excelente explicación! (${tutorFeedback.scorePct}% de conceptos clave)`
                    : tutorFeedback.verdict === 'parcial'
                      ? `Buen avance (${tutorFeedback.scorePct}%). Completa los términos faltantes:`
                      : 'Repasemos juntos la respuesta completa:'}
                </strong>
                {tutorFeedback.matchedTerms.length > 0 && (
                  <p style={{ fontSize: '0.84rem', marginTop: '0.35rem', color: '#1b5e38' }}>
                    Conceptos acertados: {tutorFeedback.matchedTerms.join(', ')}
                  </p>
                )}
                {tutorFeedback.missingTerms.length > 0 && (
                  <p style={{ fontSize: '0.84rem', marginTop: '0.2rem', color: '#8c3b19' }}>
                    Conviene incluir: {tutorFeedback.missingTerms.join(', ')}
                  </p>
                )}
                <div style={{ marginTop: '0.65rem', paddingTop: '0.65rem', borderTop: '1px solid var(--border-soft)' }}>
                  <strong>Respuesta modelo:</strong>
                  <p style={{ marginTop: '0.2rem' }}>{tutorCard.back}</p>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            <AgronomyDiagram
              diagramId={pickDiagramId(selectedCourseName || selectedArea, selectedArea)}
              compact
            />
            <div className="surface-card">
              <h3 style={{ fontSize: '1.04rem', marginBottom: '0.5rem' }}>
                Guía para tu examen oral
              </h3>
              <ul className="compact-study-list">
                <li>Define primero el concepto agronómico con precisión.</li>
                <li>Indica valores, rangos o unidades reales (pH, %, mm, kg/ha).</li>
                <li>Cierra con una decisión práctica en campo o manejo del cultivo.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* MODE 4: NOTES-TO-QUESTIONS GENERATOR + SUMMARY */}
      {mode === 'generador' && (
        <div className="studio-layout">
          <form className="surface-card" onSubmit={handleGenerateFromNotes}>
            <h3>
              <Sparkles size={18} style={{ verticalAlign: '-3px', marginRight: 6 }} />
              Crear Pruebas Cortas y Resumen desde tus apuntes
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: '0.25rem' }}>
              Pega texto de tus documentos PDF, diapositivas de clase o notas de campo y obtén al
              instante preguntas de repaso, pruebas cortas y resumen de fórmulas.
            </p>
            <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
              <div className="field-group">
                <label htmlFor="gen-title">Nombre de tu práctica</label>
                <input
                  id="gen-title"
                  type="text"
                  maxLength={140}
                  className="field-input"
                  value={notesTitle}
                  onChange={(e) => setNotesTitle(e.target.value)}
                  placeholder="Ej. Parcial 1 — Álgebra Superior (Matrices y Cuadráticas)"
                />
              </div>
              <div className="field-group">
                <label htmlFor="gen-text">Pega aquí tus apuntes o extractos del documento *</label>
                <textarea
                  id="gen-text"
                  required
                  className="field-textarea"
                  style={{ minHeight: 200 }}
                  value={notesText}
                  onChange={(e) => setNotesText(e.target.value)}
                  placeholder={'Ejemplo:\nFórmula cuadrática: x = (−b ± √(b² − 4ac)) / (2a) resuelve ax² + bx + c = 0.\nDeterminante 2×2: det(A) = a·d − b·c indica si la matriz tiene inversa.'}
                />
              </div>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
                <input
                  type="checkbox"
                  checked={isPublicDeck}
                  onChange={(e) => setIsPublicDeck(e.target.checked)}
                />
                Compartir esta práctica públicamente cuando la guarde
              </label>
              <button type="submit" className="btn btn-primary">
                <Sparkles size={15} />
                Crear Pruebas Cortas y Resumen ahora
              </button>
            </div>
          </form>

          <div className="surface-card">
            <h3>Resumen de estudio activo</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
              {deckTitle}
            </p>
            <ul className="compact-study-list" style={{ marginTop: '0.8rem' }}>
              {summaryPoints.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Saved & Community Decks Shelf */}
      <div style={{ marginTop: '2rem' }}>
        <h3 style={{ marginBottom: '0.75rem' }}>
          Mazos guardados y compartidos ({savedDecksCombined.length})
        </h3>
        {savedDecksCombined.length === 0 ? (
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
            Todavía no hay mazos guardados. Pulsa <strong>«Guardar este mazo»</strong> arriba para
            conservar tu progreso y tus tarjetas personalizadas en tu cuenta.
          </p>
        ) : (
          <div className="courses-grid">
            {savedDecksCombined.map((deck) => (
              <div key={deck.id} className="surface-card" style={{ padding: '1rem 1.1rem' }}>
                <div className="card-meta-row" style={{ marginBottom: '0.35rem' }}>
                  <span className="area-tag">{deck.area}</span>
                  <span className="cycle-tag">
                    {deck.cardCount} tarjetas · Quiz {deck.quizBestScore}%
                  </span>
                </div>
                <strong style={{ display: 'block', fontSize: '0.96rem', marginBottom: '0.25rem' }}>
                  {deck.title}
                </strong>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', display: 'block', marginBottom: '0.7rem' }}>
                  Por {deck.authorName} {deck.courseName ? `· ${deck.courseName}` : ''}
                </span>
                <div style={{ display: 'flex', gap: '0.45rem', justifyContent: 'space-between' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => loadSavedDeck(deck)}
                  >
                    Estudiar mazo
                  </button>
                  {user?.uid === deck.ownerId && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      aria-label="Eliminar mazo"
                      onClick={() => onDeleteDeck(deck.id)}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
