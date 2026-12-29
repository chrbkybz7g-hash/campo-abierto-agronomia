import React, { useEffect, useState } from 'react';
import { CheckCircle2, Edit3, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  AGRONOMY_AREAS,
  RESOURCE_TYPES,
  type AgronomyArea,
  type Article,
  type Course,
  type DifficultyLevel,
  type ResourceType
} from '../types';
import { ResourceTypeBadge } from './PensumExplorer';

interface PublishStudioProps {
  user: User | null;
  courses: Course[];
  myArticles: Article[];
  prefillCourse: Course | null;
  prefillResourceType: ResourceType | null;
  onClearPrefill: () => void;
  onSaveArticle: (
    payload: {
      resourceType: ResourceType;
      title: string;
      summary: string;
      body: string;
      solutionSteps: string;
      difficulty: DifficultyLevel;
      resourceUrl: string;
      area: AgronomyArea;
      cycle: number;
      courseName: string;
      instagramUrl: string;
      published: boolean;
    },
    editingId?: string
  ) => Promise<void>;
  onDeleteArticle: (id: string) => Promise<void>;
  onTogglePublish: (article: Article) => Promise<void>;
}

export const PublishStudio: React.FC<PublishStudioProps> = ({
  user,
  courses,
  myArticles,
  prefillCourse,
  prefillResourceType,
  onClearPrefill,
  onSaveArticle,
  onDeleteArticle,
  onTogglePublish
}) => {
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [resourceType, setResourceType] = useState<ResourceType>('guia');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Básico');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [body, setBody] = useState('');
  const [solutionSteps, setSolutionSteps] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');
  const [area, setArea] = useState<AgronomyArea>('Suelos y Nutrición');
  const [cycle, setCycle] = useState<number>(0);
  const [courseName, setCourseName] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [published, setPublished] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (prefillCourse || prefillResourceType) {
      setEditingId(undefined);
      if (prefillResourceType) {
        setResourceType(prefillResourceType);
      }
      if (prefillCourse) {
        setArea(prefillCourse.area);
        setCycle(prefillCourse.cycle);
        setCourseName(prefillCourse.name);
        const typeLabel =
          RESOURCE_TYPES.find((r) => r.id === (prefillResourceType || 'guia'))?.label || 'Guía';
        setTitle(`${typeLabel}: ${prefillCourse.name}`);
      }
      onClearPrefill();
    }
  }, [prefillCourse, prefillResourceType, onClearPrefill]);

  const resetForm = () => {
    setEditingId(undefined);
    setResourceType('guia');
    setDifficulty('Básico');
    setTitle('');
    setSummary('');
    setBody('');
    setSolutionSteps('');
    setResourceUrl('');
    setArea('Suelos y Nutrición');
    setCycle(0);
    setCourseName('');
    setInstagramUrl('');
    setPublished(true);
    setFormError('');
  };

  const loadForEdit = (art: Article) => {
    setEditingId(art.id);
    setResourceType(art.resourceType || 'guia');
    setDifficulty(art.difficulty || '');
    setTitle(art.title);
    setSummary(art.summary);
    setBody(art.body);
    setSolutionSteps(art.solutionSteps || '');
    setResourceUrl(art.resourceUrl || '');
    setArea(art.area);
    setCycle(art.cycle);
    setCourseName(art.courseName || '');
    setInstagramUrl(art.instagramUrl || '');
    setPublished(art.published);
    setFormError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanIg = instagramUrl.trim();
    if (cleanIg && !/^https:\/\/(www\.)?instagram\.com\//i.test(cleanIg)) {
      setFormError('El enlace de Instagram debe comenzar con https://instagram.com/ o dejarse vacío.');
      return;
    }

    const cleanResUrl = resourceUrl.trim();
    if (cleanResUrl && !/^https:\/\/\S{4,}$/i.test(cleanResUrl)) {
      setFormError('El enlace del recurso (video, PDF o presentación) debe comenzar con https://');
      return;
    }

    if (!title.trim() || !summary.trim() || !body.trim()) {
      setFormError('Completa el título, resumen y contenido o planteamiento.');
      return;
    }

    setSaving(true);
    try {
      await onSaveArticle(
        {
          resourceType,
          title: title.trim().slice(0, 140),
          summary: summary.trim().slice(0, 320),
          body: body.trim().slice(0, 8000),
          solutionSteps: solutionSteps.trim().slice(0, 4000),
          difficulty,
          resourceUrl: cleanResUrl.slice(0, 500),
          area,
          cycle: Number(cycle) || 0,
          courseName: courseName.trim().slice(0, 140),
          instagramUrl: cleanIg.slice(0, 260),
          published
        },
        editingId
      );
      resetForm();
    } finally {
      setSaving(false);
    }
  };

  const urlLabelByType: Record<ResourceType, { label: string; placeholder: string }> = {
    video: {
      label: 'Enlace del video (YouTube o Reel de Instagram)',
      placeholder: 'https://www.youtube.com/watch?v=... o https://youtu.be/...'
    },
    documento: {
      label: 'Enlace al documento o PDF (Google Drive, PDF público, etc.)',
      placeholder: 'https://drive.google.com/file/d/...'
    },
    presentacion: {
      label: 'Enlace a la presentación (Google Slides, Canva o PDF)',
      placeholder: 'https://docs.google.com/presentation/d/...'
    },
    ejercicio: {
      label: 'Enlace complementario opcional (hoja de datos o video explicativo)',
      placeholder: 'https://...'
    },
    guia: {
      label: 'Enlace complementario opcional (referencia o archivo descargable)',
      placeholder: 'https://...'
    }
  };

  return (
    <section aria-labelledby="studio-heading">
      <div className="section-head">
        <div>
          <h2 id="studio-heading">Publicar Nuevo Material Educativo</h2>
          <p className="section-desc">
            Sube videos, documentos, presentaciones, guías o ejercicios con planteamiento de
            problemas y vincúlalos directamente a cualquiera de los 60 cursos de agronomía.
          </p>
        </div>
        {editingId && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={resetForm}>
            <Plus size={14} />
            Crear recurso nuevo
          </button>
        )}
      </div>

      <div className="studio-layout">
        <form className="surface-card" onSubmit={handleSubmit}>
          <h3>{editingId ? 'Editando recurso educativo' : 'Nuevo recurso de aprendizaje'}</h3>

          {formError && (
            <div className="alert-banner" style={{ marginTop: '0.85rem', marginBottom: 0 }}>
              {formError}
            </div>
          )}

          <div className="form-grid">
            <div className="field-group field-full">
              <label>Formato del material educativo *</label>
              <div className="chip-row" style={{ marginTop: '0.2rem' }}>
                {RESOURCE_TYPES.map((rt) => (
                  <button
                    key={rt.id}
                    type="button"
                    className={`filter-chip ${resourceType === rt.id ? 'active' : ''}`}
                    onClick={() => setResourceType(rt.id)}
                  >
                    {rt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field-group field-full">
              <label htmlFor="pub-title">Título del recurso *</label>
              <input
                id="pub-title"
                type="text"
                required
                maxLength={140}
                className="field-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  resourceType === 'ejercicio'
                    ? 'Ej. Planteamiento de problema: Cálculo de dosis NPK en café'
                    : 'Ej. Video clase: Diagnóstico visual de deficiencias en campo'
                }
              />
            </div>

            <div className="field-group">
              <label htmlFor="pub-area">Área temática *</label>
              <select
                id="pub-area"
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
              <label htmlFor="pub-difficulty">Nivel de estudio</label>
              <select
                id="pub-difficulty"
                className="field-select"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
              >
                <option value="Básico">Básico</option>
                <option value="Intermedio">Intermedio</option>
                <option value="Avanzado">Avanzado</option>
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="pub-cycle">Semestre relacionado</label>
              <select
                id="pub-cycle"
                className="field-select"
                value={cycle}
                onChange={(e) => setCycle(Number(e.target.value))}
              >
                <option value={0}>Tema general de agronomía</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((c) => (
                  <option key={c} value={c}>
                    {c}.º Semestre
                  </option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="pub-course">Curso relacionado</label>
              <input
                id="pub-course"
                list="agro-courses-datalist"
                maxLength={140}
                className="field-input"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                placeholder="Ej. Álgebra Superior, Biología General..."
              />
              <datalist id="agro-courses-datalist">
                {courses.map((c) => (
                  <option key={c.id} value={c.name} />
                ))}
              </datalist>
            </div>

            <div className="field-group field-full">
              <label htmlFor="pub-summary">Resumen corto para tarjetas *</label>
              <input
                id="pub-summary"
                type="text"
                required
                maxLength={320}
                className="field-input"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Resume en 1 o 2 frases qué aprenderá quien abra este material"
              />
            </div>

            <div className="field-group field-full">
              <label htmlFor="pub-res-url">{urlLabelByType[resourceType].label}</label>
              <input
                id="pub-res-url"
                type="url"
                maxLength={500}
                className="field-input"
                value={resourceUrl}
                onChange={(e) => setResourceUrl(e.target.value)}
                placeholder={urlLabelByType[resourceType].placeholder}
              />
            </div>

            {resourceType !== 'video' && (
              <div className="field-group field-full">
                <label htmlFor="pub-ig">Enlace a Reel o publicación de Instagram (opcional)</label>
                <input
                  id="pub-ig"
                  type="url"
                  maxLength={260}
                  className="field-input"
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  placeholder="https://www.instagram.com/p/..."
                />
              </div>
            )}

            <div className="field-group field-full">
              <label htmlFor="pub-body">
                {resourceType === 'ejercicio'
                  ? 'Planteamiento del problema y datos de campo *'
                  : resourceType === 'presentacion'
                    ? 'Resumen de diapositivas / puntos clave *'
                    : 'Contenido educativo completo *'}
              </label>
              <textarea
                id="pub-body"
                required
                maxLength={8000}
                className="field-textarea"
                style={{ minHeight: 190 }}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={
                  resourceType === 'ejercicio'
                    ? 'Escribe el caso agronómico, datos de área, suelo, cultivo y preguntas a resolver...'
                    : 'Escribe los conceptos clave, pasos prácticos o resumen de la clase...'
                }
              />
            </div>

            {resourceType === 'ejercicio' && (
              <div className="field-group field-full">
                <label htmlFor="pub-solution">
                  Solución paso a paso (el estudiante la despliega cuando quiera comprobar)
                </label>
                <textarea
                  id="pub-solution"
                  maxLength={4000}
                  className="field-textarea"
                  style={{ minHeight: 150 }}
                  value={solutionSteps}
                  onChange={(e) => setSolutionSteps(e.target.value)}
                  placeholder="Paso 1: Convertir manzanas a hectáreas... Paso 2: Calcular kg de fertilizante..."
                />
              </div>
            )}

            <div className="field-group field-full">
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer'
                }}
              >
                <input
                  id="pub-published"
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                />
                Publicar inmediatamente en la biblioteca y en el aula del curso
              </label>
            </div>

            <div className="field-full" style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button
                id="pub-submit-btn"
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                <CheckCircle2 size={16} />
                {saving
                  ? 'Guardando...'
                  : editingId
                    ? 'Guardar cambios'
                    : published
                      ? 'Publicar recurso'
                      : 'Guardar borrador'}
              </button>
              {editingId && (
                <button type="button" className="btn btn-ghost" onClick={resetForm}>
                  Cancelar edición
                </button>
              )}
            </div>
          </div>
        </form>

        <div className="surface-card">
          <h3>Mis recursos y borradores</h3>
          {!user ? (
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginTop: '0.5rem' }}>
              Puedes redactar cualquier video, documento, presentación o ejercicio ahora mismo; al
              pulsar &ldquo;Publicar recurso&rdquo; te pediremos iniciar sesión con Google para
              guardarlo bajo tu autoría.
            </p>
          ) : myArticles.length === 0 ? (
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginTop: '0.5rem' }}>
              Aún no has creado recursos propios con tu cuenta. Usa el formulario para publicar tu
              primer material de agronomía.
            </p>
          ) : (
            <div style={{ display: 'grid', gap: '0.75rem', marginTop: '0.9rem' }}>
              {myArticles.map((art) => (
                <div
                  key={art.id}
                  style={{
                    border: '1px solid var(--border-soft)',
                    borderRadius: 12,
                    padding: '0.9rem',
                    background: 'var(--bg-canvas)'
                  }}
                >
                  <div className="card-meta-row" style={{ marginBottom: '0.35rem' }}>
                    <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', flexWrap: 'wrap' }}>
                      <ResourceTypeBadge type={art.resourceType} />
                      <span className={`status-badge ${art.published ? 'status-pub' : 'status-draft'}`}>
                        {art.published ? 'Publicado' : 'Borrador'}
                      </span>
                    </div>
                    <span className="cycle-tag">{art.courseName || art.area}</span>
                  </div>
                  <strong style={{ display: 'block', fontSize: '0.95rem', marginBottom: '0.3rem' }}>
                    {art.title}
                  </strong>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.55rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => loadForEdit(art)}
                    >
                      <Edit3 size={13} />
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onTogglePublish(art)}
                    >
                      {art.published ? <EyeOff size={13} /> : <Eye size={13} />}
                      {art.published ? 'Pasar a borrador' : 'Publicar'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => onDeleteArticle(art.id)}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
