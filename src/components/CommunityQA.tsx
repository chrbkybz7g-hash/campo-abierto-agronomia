import React, { useEffect, useMemo, useState } from 'react';
import { Instagram, MessageSquarePlus, Send, Trash2 } from 'lucide-react';
import type { User } from 'firebase/auth';
import { AGRONOMY_AREAS, type AgronomyArea, type Answer, type Course, type Question } from '../types';

interface CommunityQAProps {
  user: User | null;
  courses: Course[];
  questions: Question[];
  answers: Answer[];
  initialArea?: AgronomyArea;
  initialCourseName?: string;
  initialTopicHint?: string;
  onCreateQuestion: (payload: {
    topic: string;
    details: string;
    area: AgronomyArea;
    courseName: string;
    crop: string;
    instagramHandle: string;
  }) => Promise<void>;
  onDeleteQuestion: (id: string) => Promise<void>;
  onCreateAnswer: (questionId: string, body: string) => Promise<void>;
  onDeleteAnswer: (id: string) => Promise<void>;
}

export const CommunityQA: React.FC<CommunityQAProps> = ({
  user,
  courses,
  questions,
  answers,
  initialArea,
  initialCourseName,
  initialTopicHint,
  onCreateQuestion,
  onDeleteQuestion,
  onCreateAnswer,
  onDeleteAnswer
}) => {
  const [topic, setTopic] = useState(initialTopicHint || '');
  const [area, setArea] = useState<AgronomyArea>(initialArea || 'Suelos y Nutrición');
  const [courseName, setCourseName] = useState(initialCourseName || '');
  const [crop, setCrop] = useState('');
  const [instagramHandle, setInstagramHandle] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [areaFilter, setAreaFilter] = useState<string>('Todas');
  const [courseFilter, setCourseFilter] = useState<string>('');

  useEffect(() => {
    if (initialArea) setArea(initialArea);
    if (initialCourseName !== undefined) {
      setCourseName(initialCourseName);
      setCourseFilter(initialCourseName);
    }
    if (initialTopicHint !== undefined) setTopic(initialTopicHint);
  }, [initialArea, initialCourseName, initialTopicHint]);

  const answersByQuestion = useMemo(() => {
    const map = new Map<string, Answer[]>();
    for (const ans of answers) {
      const list = map.get(ans.questionId) || [];
      list.push(ans);
      map.set(ans.questionId, list);
    }
    for (const list of map.values()) {
      list.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    }
    return map;
  }, [answers]);

  const visibleQuestions = useMemo(() => {
    const cf = courseFilter.trim().toLowerCase();
    return questions
      .filter((q) => (areaFilter === 'Todas' ? true : q.area === areaFilter))
      .filter((q) => (!cf ? true : (q.courseName || '').toLowerCase().includes(cf)))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [questions, areaFilter, courseFilter]);

  const handleSubmitQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || !details.trim()) return;
    setSubmitting(true);
    try {
      await onCreateQuestion({
        topic: topic.trim().slice(0, 140),
        details: details.trim().slice(0, 1500),
        area,
        courseName: courseName.trim().slice(0, 140),
        crop: crop.trim().slice(0, 80),
        instagramHandle: instagramHandle.trim().replace(/^@+/, '@').slice(0, 60)
      });
      setTopic('');
      setCrop('');
      setDetails('');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReplySubmit = async (e: React.FormEvent, questionId: string) => {
    e.preventDefault();
    const text = (replyDrafts[questionId] || '').trim();
    if (!text) return;
    await onCreateAnswer(questionId, text.slice(0, 2000));
    setReplyDrafts((prev) => ({ ...prev, [questionId]: '' }));
  };

  return (
    <section aria-labelledby="qa-heading">
      <div className="section-head">
        <div>
          <h2 id="qa-heading">Foros de Agronomía y Consultas</h2>
          <p className="section-desc">
            Debate sobre materias del pensum, resuelve ejercicios en grupo o deja tu duda desde
            Instagram para aprender junto a otros estudiantes y agricultores.
          </p>
        </div>
      </div>

      <div className="qa-layout">
        <form className="surface-card" onSubmit={handleSubmitQuestion}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <MessageSquarePlus size={19} />
            Abrir tema en el foro
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', marginTop: '0.2rem' }}>
            Asocia tu pregunta a un curso o cultivo; al enviarla podrás identificarte con Google en
            un clic.
          </p>

          <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
            <div className="field-group">
              <label htmlFor="qa-topic">Título de la duda o tema de debate *</label>
              <input
                id="qa-topic"
                type="text"
                required
                maxLength={140}
                className="field-input"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Ej. ¿Cómo interpretar la CIC en un análisis de suelo?"
              />
            </div>

            <div className="field-group">
              <label htmlFor="qa-area">Área temática</label>
              <select
                id="qa-area"
                className="field-select"
                value={area}
                onChange={(e) => setArea(e.target.value as AgronomyArea)}
              >
                {AGRONOMY_AREAS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="qa-course">Curso relacionado (opcional)</label>
              <input
                id="qa-course"
                list="qa-courses-list"
                maxLength={140}
                className="field-input"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                placeholder="Ej. Edafología II, Sistemas de Riego..."
              />
              <datalist id="qa-courses-list">
                {courses.map((c) => (
                  <option key={c.id} value={c.name} />
                ))}
              </datalist>
            </div>

            <div className="field-group">
              <label htmlFor="qa-crop">Cultivo específico (opcional)</label>
              <input
                id="qa-crop"
                type="text"
                maxLength={80}
                className="field-input"
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                placeholder="Ej. Café, Tomate, Maíz, Cardamomo..."
              />
            </div>

            <div className="field-group">
              <label htmlFor="qa-ig">Tu usuario de Instagram (opcional)</label>
              <input
                id="qa-ig"
                type="text"
                maxLength={60}
                className="field-input"
                value={instagramHandle}
                onChange={(e) => setInstagramHandle(e.target.value)}
                placeholder="@tu_usuario"
              />
            </div>

            <div className="field-group">
              <label htmlFor="qa-details">Plantea tu consulta o problema *</label>
              <textarea
                id="qa-details"
                required
                maxLength={1500}
                className="field-textarea"
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Cuéntanos tus datos, síntomas en el cultivo o el paso donde tienes duda..."
              />
            </div>

            <button
              id="qa-submit-btn"
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              <Send size={15} />
              {submitting ? 'Publicando tema...' : 'Publicar en el foro'}
            </button>
          </div>
        </form>

        <div>
          <div className="filter-bar" style={{ marginBottom: '0.75rem' }}>
            <input
              type="search"
              className="field-input"
              style={{ maxWidth: 320 }}
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              placeholder="Filtrar foro por curso (ej. Edafología...)"
              aria-label="Filtrar foro por curso"
            />
            {courseFilter && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setCourseFilter('')}
              >
                Ver todos los cursos
              </button>
            )}
          </div>

          <div className="chip-row" style={{ marginBottom: '1rem' }}>
            {['Todas', ...AGRONOMY_AREAS].map((a) => (
              <button
                key={a}
                type="button"
                className={`filter-chip ${areaFilter === a ? 'active' : ''}`}
                onClick={() => setAreaFilter(a)}
              >
                {a}
              </button>
            ))}
          </div>

          {visibleQuestions.length === 0 ? (
            <div className="empty-state">
              Todavía no hay debates en este filtro. ¡Abre el primer tema desde el formulario!
            </div>
          ) : (
            visibleQuestions.map((q) => {
              const qAnswers = answersByQuestion.get(q.id) || [];
              return (
                <article key={q.id} className="question-card">
                  <div className="card-meta-row">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
                      <span className="area-tag">{q.area}</span>
                      {q.courseName && <span className="cycle-tag">· {q.courseName}</span>}
                      {q.crop && <span className="cycle-tag">· {q.crop}</span>}
                      {q.instagramHandle && (
                        <span
                          className="cycle-tag"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                        >
                          <Instagram size={12} />
                          {q.instagramHandle}
                        </span>
                      )}
                    </div>
                    {user?.uid === q.ownerId && (
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        aria-label="Eliminar mi tema"
                        onClick={() => onDeleteQuestion(q.id)}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>

                  <h3>{q.topic}</h3>
                  <p style={{ fontSize: '0.91rem', color: 'var(--ink-secondary)', whiteSpace: 'pre-line' }}>
                    {q.details}
                  </p>
                  <div style={{ fontSize: '0.77rem', color: 'var(--ink-muted)', marginTop: '0.55rem' }}>
                    Publicado por <strong>{q.authorName}</strong> ·{' '}
                    {new Date(q.createdAt).toLocaleDateString('es-GT', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </div>

                  <div className="answers-list">
                    <strong style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                      Aportes y respuestas ({qAnswers.length})
                    </strong>
                    {qAnswers.map((ans) => (
                      <div key={ans.id} className="answer-item">
                        <div className="answer-meta">
                          <span>
                            <strong>{ans.authorName}</strong> ·{' '}
                            {new Date(ans.createdAt).toLocaleDateString('es-GT', {
                              day: 'numeric',
                              month: 'short'
                            })}
                          </span>
                          {user?.uid === ans.ownerId && (
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              style={{ padding: '0.15rem 0.4rem' }}
                              aria-label="Eliminar respuesta"
                              onClick={() => onDeleteAnswer(ans.id)}
                            >
                              <Trash2 size={12} />
                            </button>
                          )}
                        </div>
                        <p style={{ whiteSpace: 'pre-line' }}>{ans.body}</p>
                      </div>
                    ))}

                    <form
                      className="reply-form"
                      onSubmit={(e) => handleReplySubmit(e, q.id)}
                    >
                      <input
                        type="text"
                        maxLength={2000}
                        className="field-input"
                        style={{ padding: '0.48rem 0.72rem', fontSize: '0.86rem' }}
                        value={replyDrafts[q.id] || ''}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                        placeholder="Aporta una explicación, fórmula o consejo de campo..."
                      />
                      <button type="submit" className="btn btn-secondary btn-sm">
                        Responder
                      </button>
                    </form>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
