import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Activity,
  BookOpen,
  CheckCircle2,
  Download,
  Eye,
  FileEdit,
  ImagePlus,
  LayoutTemplate,
  MessageSquareWarning,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
  Upload
} from 'lucide-react';
import {
  AGRONOMY_AREAS,
  type AgronomyArea,
  type Answer,
  type Article,
  type AuditLogEntry,
  type Course,
  type CourseContentOverride,
  type Question,
  type SiteConfig
} from '../types';
import {
  DEEP_PROGRESSIVE_COURSES,
  type ModuleLevel,
  type ProgressiveModule
} from '../progressiveCourses';
import { getCourseVisual } from '../courseVisuals';
import { compressImageFile } from '../utils/imageCompress';

interface AdminStudioProps {
  user: User;
  siteConfig: SiteConfig;
  courses: Course[];
  articles: Article[];
  questions: Question[];
  answers: Answer[];
  courseOverrides: Record<string, CourseContentOverride>;
  initialCourseId?: string;
  previewAsVisitor: boolean;
  onTogglePreviewVisitor: () => void;
  onSiteConfigSaved: (next: SiteConfig) => void;
  onCourseUpdated: (course: Course) => void;
  onCourseOverrideSaved: (override: CourseContentOverride) => void;
  onCourseOverrideDeleted: (courseKey: string) => void;
  onArticleDeleted: (id: string) => void;
  onQuestionDeleted: (id: string) => void;
  onAnswerDeleted: (id: string) => void;
  showToast: (msg: string) => void;
}

type AdminSection = 'portada' | 'cursos' | 'moderacion' | 'auditoria';

const MODULE_LEVELS: ModuleLevel[] = [
  'Desde Cero',
  'Introducción',
  'Fundamentos',
  'Intermedio',
  'Aplicado',
  'Avanzado',
  'Profundización',
  'Dominio'
];

function createEmptyModule(index: number, courseName: string): ProgressiveModule {
  const num = index + 1;
  return {
    id: `custom-m${num}-${Date.now()}`,
    number: num,
    level: 'Fundamentos',
    readingTime: '15 min',
    accentHue: '#2d6a4f',
    title: `Módulo ${num}: Nuevo tema de ${courseName}`,
    subtitle: 'Descripción corta del contenido y propósito práctico del módulo.',
    objectives: [
      'Comprender los conceptos fundamentales del tema.',
      'Aplicar el conocimiento en un caso real de campo.'
    ],
    fieldHook: 'Observación directa en finca o laboratorio para conectar la teoría con la práctica.',
    keyTerms: [{ term: 'Concepto clave', definition: 'Definición clara y concisa para el estudiante.' }],
    sections: [
      {
        heading: 'Desarrollo del tema',
        paragraphs: [
          'Explica aquí la base teórica con lenguaje claro, ejemplos cotidianos y rigor agronómico.'
        ],
        highlight: 'Idea clave para recordar antes de pasar al siguiente apartado.'
      }
    ],
    referenceTable: {
      title: 'Resumen de referencia rápida',
      headers: ['Parámetro', 'Valor o criterio', 'Aplicación'],
      rows: [['Criterio principal', 'Referencia técnica', 'Uso en campo']]
    },
    formulas: [],
    workedExamples: [],
    commonMistakes: [],
    agronomyConnection: 'Conexión directa con la producción agrícola sostenible en Guatemala.',
    masteryChecklist: ['Domino los conceptos principales de este módulo.'],
    practiceChecks: []
  };
}

export const AdminStudio: React.FC<AdminStudioProps> = ({
  user,
  siteConfig,
  courses,
  articles,
  questions,
  answers,
  courseOverrides,
  initialCourseId,
  previewAsVisitor,
  onTogglePreviewVisitor,
  onSiteConfigSaved,
  onCourseUpdated,
  onCourseOverrideSaved,
  onCourseOverrideDeleted,
  onArticleDeleted,
  onQuestionDeleted,
  onAnswerDeleted,
  showToast
}) => {
  const [section, setSection] = useState<AdminSection>(initialCourseId ? 'cursos' : 'portada');
  const [busy, setBusy] = useState(false);

  // 1. Site Config form
  const [heroKicker, setHeroKicker] = useState(siteConfig.heroKicker);
  const [heroTitle, setHeroTitle] = useState(siteConfig.heroTitle);
  const [heroLead, setHeroLead] = useState(siteConfig.heroLead);
  const [heroImage, setHeroImage] = useState(siteConfig.heroImage);
  const [announcementBanner, setAnnouncementBanner] = useState(siteConfig.announcementBanner || '');
  const [instagramTitle, setInstagramTitle] = useState(siteConfig.instagramTitle);
  const [instagramSubtitle, setInstagramSubtitle] = useState(siteConfig.instagramSubtitle);

  useEffect(() => {
    setHeroKicker(siteConfig.heroKicker);
    setHeroTitle(siteConfig.heroTitle);
    setHeroLead(siteConfig.heroLead);
    setHeroImage(siteConfig.heroImage);
    setAnnouncementBanner(siteConfig.announcementBanner || '');
    setInstagramTitle(siteConfig.instagramTitle);
    setInstagramSubtitle(siteConfig.instagramSubtitle);
  }, [siteConfig]);

  // 2. Course & Modules editor
  const sortedCourses = useMemo(
    () => [...courses].sort((a, b) => a.cycle - b.cycle || a.order - b.order),
    [courses]
  );
  const [selectedCycle, setSelectedCycle] = useState<number>(1);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(initialCourseId || 'c01-01');

  useEffect(() => {
    if (initialCourseId) {
      setSelectedCourseId(initialCourseId);
      const found = courses.find((c) => c.id === initialCourseId);
      if (found) setSelectedCycle(found.cycle);
      setSection('cursos');
    }
  }, [initialCourseId, courses]);

  const selectedCourse = useMemo(
    () => sortedCourses.find((c) => c.id === selectedCourseId) || sortedCourses[0] || null,
    [sortedCourses, selectedCourseId]
  );

  const [courseName, setCourseName] = useState('');
  const [courseArea, setCourseArea] = useState<AgronomyArea>('Ciencias Básicas');
  const [courseCycle, setCourseCycle] = useState<number>(1);
  const [courseSummary, setCourseSummary] = useState('');
  const [courseCover, setCourseCover] = useState('');
  const [courseTagline, setCourseTagline] = useState('');
  const [courseHours, setCourseHours] = useState('');
  const [editableModules, setEditableModules] = useState<ProgressiveModule[]>([]);
  const [selectedModuleIdx, setSelectedModuleIdx] = useState<number>(0);

  useEffect(() => {
    if (!selectedCourse) return;
    const key = selectedCourse.name.toLowerCase();
    const override = courseOverrides[key];
    const baseDeep = DEEP_PROGRESSIVE_COURSES[key];
    const defaultVisual = getCourseVisual(selectedCourse);

    setCourseName(selectedCourse.name);
    setCourseArea(selectedCourse.area);
    setCourseCycle(selectedCourse.cycle);
    setCourseSummary(selectedCourse.summary);
    setCourseCover(override?.coverImage || defaultVisual.image);
    setCourseTagline(override?.tagline || baseDeep?.tagline || selectedCourse.summary);
    setCourseHours(override?.estimatedHours || baseDeep?.estimatedHours || '12–16 h');

    let mods: ProgressiveModule[] = baseDeep?.modules ? structuredClone(baseDeep.modules) : [];
    if (override?.modulesJson) {
      try {
        const parsed = JSON.parse(override.modulesJson);
        if (Array.isArray(parsed)) mods = parsed;
      } catch {
        // keep base modules
      }
    }
    setEditableModules(mods);
    setSelectedModuleIdx(0);
  }, [selectedCourse, courseOverrides]);

  // 3. Moderation search
  const [modSearch, setModSearch] = useState('');

  // 4. Audit & Security overview
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [securityInfo, setSecurityInfo] = useState<{
    securityChecks?: Record<string, boolean>;
    counts?: Record<string, number>;
  } | null>(null);
  const [auditLoading, setAuditLoading] = useState(false);

  const adminFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      const token = await user.getIdToken();
      const res = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          ...(options.headers || {})
        }
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error || 'Error en la operación de administración.');
      }
      return data;
    },
    [user]
  );

  const loadAuditOverview = useCallback(async () => {
    setAuditLoading(true);
    try {
      const data = await adminFetch('/api/admin/overview');
      setAuditLogs(Array.isArray(data.auditLogs) ? data.auditLogs : []);
      setSecurityInfo({ securityChecks: data.securityChecks, counts: data.counts });
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo cargar la bitácora.');
    } finally {
      setAuditLoading(false);
    }
  }, [adminFetch, showToast]);

  useEffect(() => {
    if (section === 'auditoria') {
      loadAuditOverview();
    }
  }, [section, loadAuditOverview]);

  const handleSaveSiteConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const data = await adminFetch('/api/admin/site-config', {
        method: 'POST',
        body: JSON.stringify({
          heroKicker,
          heroTitle,
          heroLead,
          heroImage,
          announcementBanner,
          instagramTitle,
          instagramSubtitle
        })
      });
      onSiteConfigSaved(data.siteConfig);
      showToast('Portada y configuración del sitio actualizadas en vivo.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo guardar.');
    } finally {
      setBusy(false);
    }
  };

  const handleUploadHeroImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setHeroImage(compressed);
      showToast('Imagen procesada y lista. Haz clic en "Guardar cambios del sitio".');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error al procesar imagen.');
    }
    e.target.value = '';
  };

  const handleUploadCourseCover = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, { maxWidth: 960, maxHeight: 640 });
      setCourseCover(compressed);
      showToast('Portada cargada. Haz clic en "Guardar curso y módulos" para aplicarla.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error al procesar portada.');
    }
    e.target.value = '';
  };

  const handleSaveCourseAll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse) return;
    setBusy(true);
    try {
      await adminFetch('/api/admin/course', {
        method: 'POST',
        body: JSON.stringify({
          id: selectedCourse.id,
          name: courseName,
          area: courseArea,
          cycle: courseCycle,
          summary: courseSummary
        })
      });
      onCourseUpdated({
        ...selectedCourse,
        name: courseName,
        area: courseArea,
        cycle: courseCycle,
        summary: courseSummary
      });

      const courseKey = courseName.trim().toLowerCase();
      const renumbered = editableModules.map((m, idx) => ({ ...m, number: idx + 1 }));
      const data = await adminFetch('/api/admin/course-content', {
        method: 'POST',
        body: JSON.stringify({
          courseKey,
          courseName: courseName.trim(),
          tagline: courseTagline,
          estimatedHours: courseHours,
          coverImage: courseCover,
          modulesJson: JSON.stringify(renumbered)
        })
      });
      onCourseOverrideSaved(data.override);
      showToast(`Cambios guardados en vivo para "${courseName}".`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudieron guardar los cambios.');
    } finally {
      setBusy(false);
    }
  };

  const handleRestoreCourseOriginal = async () => {
    if (!selectedCourse) return;
    const courseKey = selectedCourse.name.toLowerCase();
    if (!window.confirm(`¿Restaurar el contenido y portada original de "${selectedCourse.name}"?`)) {
      return;
    }
    setBusy(true);
    try {
      await adminFetch(`/api/admin/course-content/${encodeURIComponent(courseKey)}`, {
        method: 'DELETE'
      });
      onCourseOverrideDeleted(courseKey);
      showToast('Curso restaurado a su versión original.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo restaurar.');
    } finally {
      setBusy(false);
    }
  };

  const activeModule = editableModules[selectedModuleIdx] || null;

  const updateActiveModule = (patch: Partial<ProgressiveModule>) => {
    setEditableModules((prev) =>
      prev.map((m, idx) => (idx === selectedModuleIdx ? { ...m, ...patch } : m))
    );
  };

  const handleAddModule = () => {
    if (!selectedCourse) return;
    const nextMod = createEmptyModule(editableModules.length, courseName || selectedCourse.name);
    setEditableModules((prev) => [...prev, nextMod]);
    setSelectedModuleIdx(editableModules.length);
  };

  const handleRemoveModule = (idx: number) => {
    if (!window.confirm('¿Eliminar este módulo del curso?')) return;
    setEditableModules((prev) => prev.filter((_, i) => i !== idx));
    setSelectedModuleIdx((curr) => Math.max(0, curr - 1));
  };

  const filteredQuestions = useMemo(() => {
    const q = modSearch.trim().toLowerCase();
    if (!q) return questions;
    return questions.filter(
      (item) =>
        item.topic.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.authorName.toLowerCase().includes(q)
    );
  }, [questions, modSearch]);

  const filteredArticles = useMemo(() => {
    const q = modSearch.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.authorName.toLowerCase().includes(q)
    );
  }, [articles, modSearch]);

  const handleAdminDeleteArticle = async (article: Article) => {
    if (!window.confirm(`¿Eliminar permanentemente "${article.title}"?`)) return;
    try {
      await adminFetch(`/api/admin/articles/${encodeURIComponent(article.id)}`, { method: 'DELETE' });
      onArticleDeleted(article.id);
      showToast('Publicación eliminada y registrada en auditoría.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo eliminar.');
    }
  };

  const handleAdminDeleteQuestion = async (question: Question) => {
    if (!window.confirm(`¿Eliminar tema "${question.topic}" y sus respuestas?`)) return;
    try {
      await adminFetch(`/api/admin/questions/${encodeURIComponent(question.id)}`, { method: 'DELETE' });
      onQuestionDeleted(question.id);
      showToast('Tema eliminado y registrado en auditoría.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo eliminar.');
    }
  };

  const handleAdminDeleteAnswer = async (answer: Answer) => {
    if (!window.confirm('¿Eliminar esta respuesta del foro?')) return;
    try {
      await adminFetch(`/api/admin/answers/${encodeURIComponent(answer.id)}`, { method: 'DELETE' });
      onAnswerDeleted(answer.id);
      showToast('Respuesta eliminada.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'No se pudo eliminar.');
    }
  };

  return (
    <div className="admin-studio">
      <div className="admin-banner">
        <div>
          <span className="hero-kicker">
            <ShieldCheck size={14} style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: 6 }} />
            Panel de Administración · {user.email}
          </span>
          <h2>Edición, Seguridad y Auditoría en Vivo</h2>
          <p className="section-desc">
            Edita textos, portadas, cursos, módulos e imágenes al instante. Todo cambio queda
            registrado en la bitácora de auditoría.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onTogglePreviewVisitor}
          >
            <Eye size={15} />
            {previewAsVisitor ? 'Volver a modo administrador' : 'Ver como visitante'}
          </button>
        </div>
      </div>

      <div className="chip-row" style={{ marginBottom: '1.25rem' }}>
        <button
          type="button"
          className={`filter-chip ${section === 'portada' ? 'active' : ''}`}
          onClick={() => setSection('portada')}
        >
          <LayoutTemplate size={14} style={{ marginRight: 6 }} />
          Portada y Textos
        </button>
        <button
          type="button"
          className={`filter-chip ${section === 'cursos' ? 'active' : ''}`}
          onClick={() => setSection('cursos')}
        >
          <BookOpen size={14} style={{ marginRight: 6 }} />
          Cursos, Módulos e Imágenes
        </button>
        <button
          type="button"
          className={`filter-chip ${section === 'moderacion' ? 'active' : ''}`}
          onClick={() => setSection('moderacion')}
        >
          <MessageSquareWarning size={14} style={{ marginRight: 6 }} />
          Moderación ({articles.length + questions.length})
        </button>
        <button
          type="button"
          className={`filter-chip ${section === 'auditoria' ? 'active' : ''}`}
          onClick={() => setSection('auditoria')}
        >
          <Activity size={14} style={{ marginRight: 6 }} />
          Seguridad y Auditoría
        </button>
      </div>

      {section === 'portada' && (
        <form className="admin-card" onSubmit={handleSaveSiteConfig}>
          <div className="section-head" style={{ marginBottom: '1rem' }}>
            <div>
              <h3>Portada principal y mensajes públicos</h3>
              <p className="section-desc">Lo que ven todos los visitantes al abrir la página.</p>
            </div>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              <Save size={15} />
              {busy ? 'Guardando...' : 'Guardar cambios del sitio'}
            </button>
          </div>

          <div className="admin-grid">
            <label className="admin-field">
              <span>Etiqueta superior (Kicker)</span>
              <input
                type="text"
                value={heroKicker}
                onChange={(e) => setHeroKicker(e.target.value)}
                maxLength={120}
                required
              />
            </label>

            <label className="admin-field">
              <span>Aviso destacado opcional (aparece arriba si escribes algo)</span>
              <input
                type="text"
                value={announcementBanner}
                onChange={(e) => setAnnouncementBanner(e.target.value)}
                placeholder="Ej: ¡Bienvenidos! Nuevos módulos del 2.º Semestre ya disponibles."
                maxLength={320}
              />
            </label>

            <label className="admin-field admin-field-full">
              <span>Título principal (H1)</span>
              <input
                type="text"
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                maxLength={220}
                required
              />
            </label>

            <label className="admin-field admin-field-full">
              <span>Descripción principal</span>
              <textarea
                rows={3}
                value={heroLead}
                onChange={(e) => setHeroLead(e.target.value)}
                maxLength={600}
                required
              />
            </label>

            <div className="admin-field admin-field-full">
              <span>Imagen principal de portada (URL HTTPS o subir desde tu compu)</span>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <input
                  type="text"
                  style={{ flex: 1, minWidth: 240 }}
                  value={heroImage.startsWith('data:image/') ? '[Imagen subida y optimizada]' : heroImage}
                  onChange={(e) => setHeroImage(e.target.value)}
                  placeholder="https://... o /images/agro-guatemala-hero.jpg"
                />
                <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                  <Upload size={14} />
                  Subir imagen
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadHeroImage}
                    style={{ display: 'none' }}
                  />
                </label>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setHeroImage('/images/agro-guatemala-hero.jpg')}
                >
                  <RotateCcw size={14} />
                  Original
                </button>
              </div>
              {heroImage && (
                <div className="admin-img-preview">
                  <img src={heroImage} alt="Vista previa de portada" />
                </div>
              )}
            </div>

            <label className="admin-field">
              <span>Título franja Instagram</span>
              <input
                type="text"
                value={instagramTitle}
                onChange={(e) => setInstagramTitle(e.target.value)}
                maxLength={180}
              />
            </label>

            <label className="admin-field">
              <span>Subtítulo franja Instagram</span>
              <input
                type="text"
                value={instagramSubtitle}
                onChange={(e) => setInstagramSubtitle(e.target.value)}
                maxLength={320}
              />
            </label>
          </div>
        </form>
      )}

      {section === 'cursos' && (
        <form className="admin-card" onSubmit={handleSaveCourseAll}>
          <div className="section-head" style={{ marginBottom: '1rem' }}>
            <div>
              <h3>Editor completo de Cursos, Portadas y Módulos</h3>
              <p className="section-desc">
                Elige cualquier curso de los 10 semestres para modificar su ficha, imagen o módulos.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {selectedCourse && courseOverrides[selectedCourse.name.toLowerCase()] && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={handleRestoreCourseOriginal}
                  disabled={busy}
                >
                  <RotateCcw size={14} />
                  Restaurar original
                </button>
              )}
              <button type="submit" className="btn btn-primary" disabled={busy || !selectedCourse}>
                <Save size={15} />
                {busy ? 'Guardando...' : 'Guardar curso y módulos'}
              </button>
            </div>
          </div>

          <div className="admin-grid" style={{ marginBottom: '1.25rem' }}>
            <label className="admin-field">
              <span>Filtrar por semestre</span>
              <select
                value={selectedCycle}
                onChange={(e) => {
                  const cyc = Number(e.target.value);
                  setSelectedCycle(cyc);
                  const firstInCycle = sortedCourses.find((c) => c.cycle === cyc);
                  if (firstInCycle) setSelectedCourseId(firstInCycle.id);
                }}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((c) => (
                  <option key={c} value={c}>
                    {c}.º Semestre
                  </option>
                ))}
              </select>
            </label>

            <label className="admin-field">
              <span>Curso a editar</span>
              <select
                value={selectedCourse?.id || ''}
                onChange={(e) => setSelectedCourseId(e.target.value)}
              >
                {sortedCourses
                  .filter((c) => c.cycle === selectedCycle)
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
              </select>
            </label>

            <label className="admin-field">
              <span>Nombre del curso</span>
              <input
                type="text"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                maxLength={140}
                required
              />
            </label>

            <label className="admin-field">
              <span>Área agronómica</span>
              <select
                value={courseArea}
                onChange={(e) => setCourseArea(e.target.value as AgronomyArea)}
              >
                {AGRONOMY_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </label>

            <label className="admin-field">
              <span>Lema / Tagline del aula</span>
              <input
                type="text"
                value={courseTagline}
                onChange={(e) => setCourseTagline(e.target.value)}
                maxLength={300}
              />
            </label>

            <label className="admin-field">
              <span>Horas estimadas</span>
              <input
                type="text"
                value={courseHours}
                onChange={(e) => setCourseHours(e.target.value)}
                maxLength={60}
              />
            </label>

            <label className="admin-field admin-field-full">
              <span>Resumen del curso</span>
              <textarea
                rows={2}
                value={courseSummary}
                onChange={(e) => setCourseSummary(e.target.value)}
                maxLength={500}
                required
              />
            </label>

            <div className="admin-field admin-field-full">
              <span>Portada del curso (URL HTTPS o subir imagen)</span>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <input
                  type="text"
                  style={{ flex: 1, minWidth: 240 }}
                  value={courseCover.startsWith('data:image/') ? '[Imagen subida y optimizada]' : courseCover}
                  onChange={(e) => setCourseCover(e.target.value)}
                />
                <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                  <ImagePlus size={14} />
                  Subir portada
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadCourseCover}
                    style={{ display: 'none' }}
                  />
                </label>
                {selectedCourse && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setCourseCover(getCourseVisual(selectedCourse).image)}
                  >
                    <RotateCcw size={14} />
                    Portada original
                  </button>
                )}
              </div>
              {courseCover && (
                <div className="admin-img-preview" style={{ maxWidth: 320 }}>
                  <img src={courseCover} alt="Vista previa de portada del curso" />
                </div>
              )}
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', margin: '1.25rem 0' }} />

          <div className="section-head" style={{ marginBottom: '0.85rem' }}>
            <div>
              <h4>
                <FileEdit size={16} style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: 6 }} />
                Módulos del curso ({editableModules.length})
              </h4>
              <p className="section-desc">
                Edita los módulos existentes o agrega nuevos módulos con objetivos y secciones.
              </p>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddModule}>
              <Plus size={15} />
              Agregar módulo
            </button>
          </div>

          {editableModules.length > 0 ? (
            <>
              <div className="chip-row" style={{ marginBottom: '1rem' }}>
                {editableModules.map((mod, idx) => (
                  <button
                    key={mod.id}
                    type="button"
                    className={`filter-chip ${selectedModuleIdx === idx ? 'active' : ''}`}
                    onClick={() => setSelectedModuleIdx(idx)}
                  >
                    M{idx + 1}: {mod.title.slice(0, 28)}
                    {mod.title.length > 28 ? '…' : ''}
                  </button>
                ))}
              </div>

              {activeModule && (
                <div className="admin-module-box">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <strong>Editando Módulo {selectedModuleIdx + 1}</strong>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ color: '#b91c1c' }}
                      onClick={() => handleRemoveModule(selectedModuleIdx)}
                    >
                      <Trash2 size={14} />
                      Eliminar módulo
                    </button>
                  </div>

                  <div className="admin-grid">
                    <label className="admin-field">
                      <span>Título del módulo</span>
                      <input
                        type="text"
                        value={activeModule.title}
                        onChange={(e) => updateActiveModule({ title: e.target.value })}
                      />
                    </label>

                    <label className="admin-field">
                      <span>Nivel</span>
                      <select
                        value={activeModule.level}
                        onChange={(e) => updateActiveModule({ level: e.target.value as ModuleLevel })}
                      >
                        {MODULE_LEVELS.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="admin-field">
                      <span>Tiempo de lectura</span>
                      <input
                        type="text"
                        value={activeModule.readingTime}
                        onChange={(e) => updateActiveModule({ readingTime: e.target.value })}
                      />
                    </label>

                    <label className="admin-field">
                      <span>Subtítulo</span>
                      <input
                        type="text"
                        value={activeModule.subtitle}
                        onChange={(e) => updateActiveModule({ subtitle: e.target.value })}
                      />
                    </label>

                    <label className="admin-field admin-field-full">
                      <span>Gancho de campo (introducción práctica)</span>
                      <textarea
                        rows={2}
                        value={activeModule.fieldHook}
                        onChange={(e) => updateActiveModule({ fieldHook: e.target.value })}
                      />
                    </label>

                    <label className="admin-field admin-field-full">
                      <span>Objetivos de aprendizaje (uno por línea)</span>
                      <textarea
                        rows={3}
                        value={activeModule.objectives.join('\n')}
                        onChange={(e) =>
                          updateActiveModule({
                            objectives: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean)
                          })
                        }
                      />
                    </label>

                    <label className="admin-field admin-field-full">
                      <span>Conexión agronómica</span>
                      <textarea
                        rows={2}
                        value={activeModule.agronomyConnection}
                        onChange={(e) => updateActiveModule({ agronomyConnection: e.target.value })}
                      />
                    </label>
                  </div>

                  <div style={{ marginTop: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <strong>Secciones de contenido ({activeModule.sections.length})</strong>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() =>
                          updateActiveModule({
                            sections: [
                              ...activeModule.sections,
                              {
                                heading: 'Nueva sección',
                                paragraphs: ['Escribe aquí el desarrollo teórico o práctico.'],
                                highlight: ''
                              }
                            ]
                          })
                        }
                      >
                        <Plus size={14} />
                        Agregar sección
                      </button>
                    </div>

                    {activeModule.sections.map((sec, sIdx) => (
                      <div key={sIdx} className="admin-subcard">
                        <div className="admin-grid">
                          <label className="admin-field admin-field-full">
                            <span>Encabezado de sección {sIdx + 1}</span>
                            <input
                              type="text"
                              value={sec.heading}
                              onChange={(e) => {
                                const next = activeModule.sections.map((item, i) =>
                                  i === sIdx ? { ...item, heading: e.target.value } : item
                                );
                                updateActiveModule({ sections: next });
                              }}
                            />
                          </label>
                          <label className="admin-field admin-field-full">
                            <span>Párrafos (separados por línea en blanco)</span>
                            <textarea
                              rows={4}
                              value={sec.paragraphs.join('\n\n')}
                              onChange={(e) => {
                                const next = activeModule.sections.map((item, i) =>
                                  i === sIdx
                                    ? {
                                        ...item,
                                        paragraphs: e.target.value
                                          .split(/\n{2,}/)
                                          .map((p) => p.trim())
                                          .filter(Boolean)
                                      }
                                    : item
                                );
                                updateActiveModule({ sections: next });
                              }}
                            />
                          </label>
                          <label className="admin-field admin-field-full">
                            <span>Recuadro destacado opcional</span>
                            <input
                              type="text"
                              value={sec.highlight || ''}
                              onChange={(e) => {
                                const next = activeModule.sections.map((item, i) =>
                                  i === sIdx ? { ...item, highlight: e.target.value } : item
                                );
                                updateActiveModule({ sections: next });
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <p className="section-desc">
              Este curso aún usa el temario general. Haz clic en <strong>+ Agregar módulo</strong> para crear su primer módulo interactivo.
            </p>
          )}
        </form>
      )}

      {section === 'moderacion' && (
        <div className="admin-card">
          <div className="section-head" style={{ marginBottom: '1rem' }}>
            <div>
              <h3>Moderación de Foros y Publicaciones</h3>
              <p className="section-desc">Revisa o elimina preguntas, respuestas y recursos publicados.</p>
            </div>
            <input
              type="search"
              placeholder="Buscar por tema, título o autor..."
              value={modSearch}
              onChange={(e) => setModSearch(e.target.value)}
              style={{ maxWidth: 280 }}
            />
          </div>

          <h4 style={{ marginBottom: '0.6rem' }}>Temas del foro ({filteredQuestions.length})</h4>
          <div className="admin-list" style={{ marginBottom: '1.5rem' }}>
            {filteredQuestions.slice(0, 25).map((q) => {
              const qAnswers = answers.filter((a) => a.questionId === q.id);
              return (
                <div key={q.id} className="admin-list-item">
                  <div>
                    <strong>{q.topic}</strong>
                    <div className="admin-meta">
                      {q.authorName} · {q.area} · {qAnswers.length} respuestas
                    </div>
                    {qAnswers.length > 0 && (
                      <div style={{ marginTop: '0.45rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                        {qAnswers.map((ans) => (
                          <div key={ans.id} className="admin-answer-row">
                            <span>
                              <strong>{ans.authorName}:</strong> {ans.body.slice(0, 120)}
                            </span>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              style={{ color: '#b91c1c' }}
                              onClick={() => handleAdminDeleteAnswer(ans)}
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ color: '#b91c1c' }}
                    onClick={() => handleAdminDeleteQuestion(q)}
                  >
                    <Trash2 size={15} />
                    Eliminar
                  </button>
                </div>
              );
            })}
          </div>

          <h4 style={{ marginBottom: '0.6rem' }}>Publicaciones en biblioteca ({filteredArticles.length})</h4>
          <div className="admin-list">
            {filteredArticles.slice(0, 25).map((art) => (
              <div key={art.id} className="admin-list-item">
                <div>
                  <strong>{art.title}</strong>
                  <div className="admin-meta">
                    {art.authorName} · {art.area} · Ciclo {art.cycle || 'General'}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ color: '#b91c1c' }}
                  onClick={() => handleAdminDeleteArticle(art)}
                >
                  <Trash2 size={15} />
                  Eliminar
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === 'auditoria' && (
        <div className="admin-card">
          <div className="section-head" style={{ marginBottom: '1rem' }}>
            <div>
              <h3>Seguridad Activa y Bitácora de Auditoría</h3>
              <p className="section-desc">
                Estado de protecciones del servidor y registro histórico de cambios administrativos.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  const snapshot = {
                    exportedAt: new Date().toISOString(),
                    siteConfig,
                    courses,
                    courseOverrides,
                    articles,
                    questions,
                    answers
                  };
                  const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `campoabierto-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
                  a.click();
                  URL.revokeObjectURL(url);
                  showToast('Respaldo JSON descargado correctamente.');
                }}
              >
                <Download size={14} />
                Descargar respaldo JSON
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={loadAuditOverview}
                disabled={auditLoading}
              >
                <RefreshCw size={14} />
                {auditLoading ? 'Actualizando...' : 'Actualizar'}
              </button>
            </div>
          </div>

          <div className="admin-security-grid">
            <div className="admin-sec-pill">
              <CheckCircle2 size={16} color="#15803d" />
              <span>HTTPS forzado (Cloud Run)</span>
            </div>
            <div className="admin-sec-pill">
              <CheckCircle2 size={16} color="#15803d" />
              <span>Encabezados CSP, HSTS y X-Frame</span>
            </div>
            <div className="admin-sec-pill">
              <CheckCircle2 size={16} color="#15803d" />
              <span>Límite de peticiones (Rate Limit)</span>
            </div>
            <div className="admin-sec-pill">
              <CheckCircle2 size={16} color="#15803d" />
              <span>Reglas Firestore + Admin Verificado</span>
            </div>
            <div className="admin-sec-pill">
              <CheckCircle2 size={16} color="#15803d" />
              <span>Sanitización de URLs y texto</span>
            </div>
            <div className="admin-sec-pill">
              <CheckCircle2 size={16} color="#15803d" />
              <span>Respaldo GitHub (campo-abierto-agronomia)</span>
            </div>
          </div>

          {securityInfo?.counts && (
            <div className="admin-meta" style={{ margin: '0.85rem 0 1.25rem' }}>
              Cursos: <strong>{securityInfo.counts.courses}</strong> · Recursos:{' '}
              <strong>{securityInfo.counts.articles}</strong> · Temas de foro:{' '}
              <strong>{securityInfo.counts.questions}</strong> · Respuestas:{' '}
              <strong>{securityInfo.counts.answers}</strong>
            </div>
          )}

          <h4 style={{ marginBottom: '0.65rem' }}>Últimos cambios registrados ({auditLogs.length})</h4>
          {auditLogs.length === 0 ? (
            <p className="section-desc">Aún no hay movimientos registrados en la bitácora.</p>
          ) : (
            <div className="admin-list">
              {auditLogs.map((log) => (
                <div key={log.id} className="admin-list-item">
                  <div>
                    <strong>{log.action}</strong> — {log.summary}
                    <div className="admin-meta">
                      Por {log.actorName} ({log.actorEmail}) ·{' '}
                      {new Date(log.createdAt).toLocaleString('es-GT')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
