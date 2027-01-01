import React, { useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cloud,
  Flame,
  HardDrive,
  Play,
  Sparkles,
  Target,
  XCircle
} from 'lucide-react';
import type { Course } from '../types';
import {
  computeStreakStats,
  getDailyAgronomyChallenge,
  getLearnerRank,
  getLocalDateKey,
  type LearningProgressState
} from '../utils/learningProgress';

interface DailyLearningHubProps {
  progress: LearningProgressState;
  courses: Course[];
  user: User | null;
  onResumeCourse: (course: Course, moduleIdx: number) => void;
  onOpenPensum: () => void;
  onSolveDailyChallenge: (dateKey: string, xpGain: number) => void;
  onChangeDailyGoal: (target: number) => void;
  onRequestSignIn: () => void;
}

const GOAL_OPTIONS = [2, 3, 5] as const;

export const DailyLearningHub: React.FC<DailyLearningHubProps> = ({
  progress,
  courses,
  user,
  onResumeCourse,
  onOpenPensum,
  onSolveDailyChallenge,
  onChangeDailyGoal,
  onRequestSignIn
}) => {
  const todayKey = useMemo(() => getLocalDateKey(), []);
  const streak = useMemo(
    () => computeStreakStats(progress.activeDays, progress.dailyActionsByDate, todayKey),
    [progress.activeDays, progress.dailyActionsByDate, todayKey]
  );
  const rank = useMemo(() => getLearnerRank(progress.totalXp), [progress.totalXp]);
  const challenge = useMemo(() => getDailyAgronomyChallenge(todayKey), [todayKey]);

  const alreadySolvedToday = progress.dailyChallengeSolvedDates.includes(todayKey);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const challengeRevealed = alreadySolvedToday || pickedOption !== null;

  const matchedLastCourse = useMemo(() => {
    if (!progress.lastPosition) return null;
    return (
      courses.find((c) => c.id === progress.lastPosition?.courseId) ||
      courses.find(
        (c) => c.name.toLowerCase() === progress.lastPosition?.courseName.toLowerCase()
      ) ||
      null
    );
  }, [courses, progress.lastPosition]);

  const firstStarterCourse = useMemo(() => {
    return (
      courses.find((c) => c.cycle === 1 && /biolog/i.test(c.name)) ||
      courses.find((c) => c.cycle === 1) ||
      courses[0] ||
      null
    );
  }, [courses]);

  const relatedChallengeCourse = useMemo(() => {
    return (
      courses.find(
        (c) => c.name.toLowerCase() === challenge.relatedCourseName.toLowerCase()
      ) || null
    );
  }, [courses, challenge.relatedCourseName]);

  const visitedUnitsTotal = useMemo(
    () =>
      Object.values(progress.visitedUnitsByCourse).reduce(
        (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
        0
      ),
    [progress.visitedUnitsByCourse]
  );

  const answeredChecksTotal = useMemo(
    () => Object.keys(progress.checkAnswers).length,
    [progress.checkAnswers]
  );

  const goalRatioPct = Math.min(
    100,
    Math.round((streak.todayActions / Math.max(1, progress.dailyGoalTarget)) * 100)
  );

  const handlePickChallengeOption = (optionIdx: number) => {
    if (challengeRevealed) return;
    setPickedOption(optionIdx);
    if (!alreadySolvedToday) {
      const xpGain = optionIdx === challenge.correctIndex ? 25 : 15;
      onSolveDailyChallenge(todayKey, xpGain);
    }
  };

  return (
    <section
      id="daily-learning-hub"
      className="daily-hub-shell"
      aria-label="Tu progreso diario y racha de estudio"
    >
      {/* Card 1: Streak & Daily Goal */}
      <article className="daily-hub-card daily-hub-streak-card">
        <div className="daily-hub-card-head">
          <div className="daily-streak-title-row">
            <span className={`daily-flame-badge ${streak.activeToday ? 'is-lit' : ''}`}>
              <Flame size={16} aria-hidden="true" />
              <strong>
                {streak.currentStreak}{' '}
                {streak.currentStreak === 1 ? 'día de racha' : 'días de racha'}
              </strong>
            </span>
            <span className={`daily-status-pill ${streak.activeToday ? 'is-active' : ''}`}>
              {streak.activeToday ? '¡Activo hoy!' : '¡Suma tu día hoy!'}
            </span>
          </div>
          <span className="daily-rank-pill">
            {rank.emoji} {rank.title} · <strong>{progress.totalXp} XP</strong>
          </span>
        </div>

        <div className="daily-week-strip" role="list" aria-label="Últimos 7 días de estudio">
          {streak.last7Days.map((day) => (
            <div
              key={day.dateKey}
              role="listitem"
              className={`daily-day-dot ${day.completed ? 'is-done' : ''} ${day.isToday ? 'is-today' : ''}`}
              title={`${day.dateKey}${day.completed ? ' · Estudiado' : ''}`}
            >
              <span>{day.dayLabel}</span>
            </div>
          ))}
        </div>

        <div className="daily-goal-box">
          <div className="daily-goal-row">
            <span className="daily-goal-label">
              <Target size={14} aria-hidden="true" />
              Meta de hoy:{' '}
              <strong>
                {Math.min(streak.todayActions, progress.dailyGoalTarget)} /{' '}
                {progress.dailyGoalTarget}
              </strong>{' '}
              actividades
            </span>
            <div className="daily-goal-pills" role="group" aria-label="Elegir meta diaria">
              {GOAL_OPTIONS.map((goal) => (
                <button
                  key={goal}
                  type="button"
                  className={`daily-goal-btn ${progress.dailyGoalTarget === goal ? 'is-selected' : ''}`}
                  onClick={() => onChangeDailyGoal(goal)}
                  aria-pressed={progress.dailyGoalTarget === goal}
                >
                  {goal}
                </button>
              ))}
            </div>
          </div>
          <div className="mastery-track" style={{ marginTop: '0.45rem' }}>
            <div className="mastery-fill" style={{ width: `${goalRatioPct}%` }} />
          </div>
        </div>

        <div className="daily-sync-row">
          {user ? (
            <span className="daily-sync-status is-cloud">
              <Cloud size={14} aria-hidden="true" />
              Progreso sincronizado en tu cuenta
            </span>
          ) : (
            <>
              <span className="daily-sync-status">
                <HardDrive size={14} aria-hidden="true" />
                Guardado en este dispositivo
              </span>
              <button
                type="button"
                className="daily-sync-link"
                onClick={onRequestSignIn}
              >
                Sincronizar en la nube
              </button>
            </>
          )}
        </div>
      </article>

      {/* Card 2: Resume Learning */}
      <article className="daily-hub-card daily-hub-resume-card">
        {progress.lastPosition && matchedLastCourse ? (
          <>
            <span className="daily-hub-kicker">
              <Play size={13} aria-hidden="true" />
              Continuar donde te quedaste
            </span>
            <h3 className="daily-resume-title">{progress.lastPosition.courseName}</h3>
            <p className="daily-resume-meta">
              {progress.lastPosition.cycle}.º Semestre ·{' '}
              <strong>
                Unidad {progress.lastPosition.moduleIdx + 1} de{' '}
                {progress.lastPosition.totalUnits}
              </strong>
            </p>
            <p className="daily-resume-unit">{progress.lastPosition.moduleTitle}</p>
            <div className="daily-stats-inline">
              <span>{visitedUnitsTotal} unidades</span>
              <span>·</span>
              <span>{answeredChecksTotal} ejercicios</span>
              <span>·</span>
              <span>{progress.passedCourseIds.length} cursos aprobados</span>
            </div>
            <div className="daily-hub-actions">
              <button
                id="resume-learning-btn"
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() =>
                  onResumeCourse(matchedLastCourse, progress.lastPosition?.moduleIdx || 0)
                }
              >
                Seguir aprendiendo
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onOpenPensum}
              >
                Ver cursos
              </button>
            </div>
          </>
        ) : (
          <>
            <span className="daily-hub-kicker">
              <Sparkles size={13} aria-hidden="true" />
              Ruta personalizada · Sin empezar de cero
            </span>
            <h3 className="daily-resume-title">Empieza hoy y guarda cada avance</h3>
            <p className="daily-resume-unit">
              Cada módulo, ejercicio y curso aprobado se guarda automáticamente para que
              retomes justo donde lo dejaste.
            </p>
            <div className="daily-stats-inline">
              <span>{progress.passedCourseIds.length} cursos aprobados</span>
              <span>·</span>
              <span>{answeredChecksTotal} ejercicios guardados</span>
            </div>
            <div className="daily-hub-actions">
              <button
                id="start-first-lesson-btn"
                type="button"
                className="btn btn-primary btn-sm"
                disabled={!firstStarterCourse}
                onClick={() => firstStarterCourse && onResumeCourse(firstStarterCourse, 0)}
              >
                Comenzar mi 1.ª lección
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onOpenPensum}
              >
                Ver los 60 cursos
              </button>
            </div>
          </>
        )}
      </article>

      {/* Card 3: Daily Agronomy Challenge */}
      <article className="daily-hub-card daily-hub-challenge-card">
        <div className="daily-challenge-head">
          <span className="daily-hub-kicker is-gold">
            <Award size={13} aria-hidden="true" />
            Reto Diario · +25 XP
          </span>
          <span className="area-tag">{challenge.category}</span>
        </div>

        <p className="daily-challenge-question">{challenge.question}</p>

        <div className="daily-challenge-options">
          {challenge.options.map((opt, idx) => {
            const isCorrect = idx === challenge.correctIndex;
            const isPicked = pickedOption === idx;
            let cls = 'daily-challenge-opt';
            if (challengeRevealed) {
              if (isCorrect) cls += ' is-correct';
              else if (isPicked) cls += ' is-wrong';
            }
            return (
              <button
                key={opt}
                type="button"
                className={cls}
                disabled={challengeRevealed}
                onClick={() => handlePickChallengeOption(idx)}
              >
                <span className="daily-opt-letter">{String.fromCharCode(65 + idx)}</span>
                <span className="daily-opt-text">{opt}</span>
                {challengeRevealed && isCorrect && <CheckCircle2 size={15} />}
                {challengeRevealed && isPicked && !isCorrect && <XCircle size={15} />}
              </button>
            );
          })}
        </div>

        {challengeRevealed && (
          <div className="daily-challenge-feedback" role="status">
            <strong>
              {alreadySolvedToday && pickedOption === null
                ? 'Reto diario completado (+25 XP)'
                : pickedOption === challenge.correctIndex
                  ? '¡Correcto! Sumaste +25 XP y tu racha de hoy'
                  : '¡Buen intento! Sumaste +15 XP por aprender hoy'}
            </strong>
            <p>{challenge.explanation}</p>
            {relatedChallengeCourse && (
              <button
                type="button"
                className="daily-sync-link"
                onClick={() => onResumeCourse(relatedChallengeCourse, 0)}
              >
                Explorar {challenge.relatedCourseName} →
              </button>
            )}
          </div>
        )}
      </article>
    </section>
  );
};
