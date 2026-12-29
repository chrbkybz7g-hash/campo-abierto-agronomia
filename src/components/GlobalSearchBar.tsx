import React, { useMemo, useState } from 'react';
import { BookOpen, Compass, FileText, GraduationCap, Search, X } from 'lucide-react';
import type { Article, Course } from '../types';
import { DEEP_PROGRESSIVE_COURSES } from '../progressiveCourses';

interface GlobalSearchBarProps {
  courses: Course[];
  articles: Article[];
  onOpenCourse: (course: Course) => void;
  onOpenArticle: (article: Article) => void;
  onOpenTools: () => void;
}

interface SearchHit {
  id: string;
  kind: 'course' | 'module' | 'resource' | 'tool';
  title: string;
  meta: string;
  onSelect: () => void;
}

export const GlobalSearchBar: React.FC<GlobalSearchBarProps> = ({
  courses,
  articles,
  onOpenCourse,
  onOpenArticle,
  onOpenTools
}) => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const hits = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const results: SearchHit[] = [];

    // 1. Courses (60)
    for (const c of courses) {
      if (`${c.name} ${c.area} ${c.summary}`.toLowerCase().includes(q)) {
        results.push({
          id: `c-${c.id}`,
          kind: 'course',
          title: c.name,
          meta: `${c.cycle}.º Semestre · ${c.area}`,
          onSelect: () => onOpenCourse(c)
        });
      }
      if (results.length >= 4) break;
    }

    // 2. Deep modules (96)
    for (const [courseKey, deep] of Object.entries(DEEP_PROGRESSIVE_COURSES)) {
      const matchedCourse = courses.find((c) => c.name.toLowerCase() === courseKey.toLowerCase());
      for (const m of deep.modules) {
        if (`${m.title} ${m.subtitle}`.toLowerCase().includes(q)) {
          results.push({
            id: `m-${m.id}`,
            kind: 'module',
            title: m.title,
            meta: `Módulo · ${deep.courseName}`,
            onSelect: () => {
              if (matchedCourse) onOpenCourse(matchedCourse);
            }
          });
        }
        if (results.length >= 7) break;
      }
      if (results.length >= 7) break;
    }

    // 3. Presentations, PDFs & Guides
    for (const a of articles) {
      if (`${a.title} ${a.courseName || ''} ${a.area}`.toLowerCase().includes(q)) {
        results.push({
          id: `a-${a.id}`,
          kind: 'resource',
          title: a.title,
          meta: `${(a.resourceType || 'guia').toUpperCase()} · ${a.courseName || a.area}`,
          onSelect: () => onOpenArticle(a)
        });
      }
      if (results.length >= 10) break;
    }

    // 4. Guatemala Life Zones / Calculators
    if ('zonas de vida mapa guatemala riego npk bomba altitud'.includes(q) || q.includes('zona') || q.includes('riego') || q.includes('npk')) {
      results.push({
        id: 't-zonas',
        kind: 'tool',
        title: 'Calculadoras NPK, Riego y Mapa de Zonas de Vida GT',
        meta: 'Herramienta interactiva · Apps de Campo',
        onSelect: onOpenTools
      });
    }

    return results.slice(0, 8);
  }, [query, courses, articles, onOpenCourse, onOpenArticle, onOpenTools]);

  return (
    <div className="global-search-wrap" role="search" aria-label="Buscador académico de CampoAbierto">
      <div className="global-search-box">
        <Search size={17} className="global-search-icon" aria-hidden="true" />
        <input
          id="global-search-input"
          type="search"
          className="global-search-input"
          placeholder="Busca un tema, curso o herramienta (ej. pH, derivada, café, riego, CAD)..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setFocused(true);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 180)}
        />
        {query && (
          <button
            type="button"
            className="global-search-clear"
            aria-label="Limpiar búsqueda"
            onClick={() => setQuery('')}
          >
            <X size={15} />
          </button>
        )}
      </div>

      {focused && query.trim().length >= 2 && (
        <div className="global-search-results" role="listbox" aria-label="Resultados sugeridos">
          {hits.length === 0 ? (
            <div className="global-search-empty">
              No encontramos coincidencias exactas para &ldquo;{query}&rdquo;. Prueba con &ldquo;café&rdquo;, &ldquo;química&rdquo;, &ldquo;cálculo&rdquo; o &ldquo;riego&rdquo;.
            </div>
          ) : (
            hits.map((hit) => {
              const Icon =
                hit.kind === 'course'
                  ? GraduationCap
                  : hit.kind === 'module'
                    ? BookOpen
                    : hit.kind === 'tool'
                      ? Compass
                      : FileText;
              return (
                <button
                  key={hit.id}
                  type="button"
                  role="option"
                  className="global-search-hit"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    hit.onSelect();
                    setFocused(false);
                    setQuery('');
                  }}
                >
                  <Icon size={16} className="global-hit-icon" />
                  <div>
                    <strong>{hit.title}</strong>
                    <small>{hit.meta}</small>
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
