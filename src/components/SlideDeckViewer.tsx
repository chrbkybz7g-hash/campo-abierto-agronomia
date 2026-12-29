import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Layers,
  Maximize2,
  Minimize2,
  Sparkles
} from 'lucide-react';
import type { Article } from '../types';
import { getCourseVisual } from '../courseVisuals';
import { AgronomyDiagram, pickDiagramId } from './AgronomyDiagram';
import { pickTopicImage } from '../utils/topicImages';

interface SlideDeckViewerProps {
  article: Article;
  downloadHref?: string | null;
}

interface ParsedSlide {
  kind: 'cover' | 'content' | 'closing';
  title: string;
  subtitle?: string;
  bullets?: string[];
  slideIndex: number;
}

function parseSlides(article: Article): ParsedSlide[] {
  const cleanTitle = article.title.replace(/^Presentación(\s+de\s+clase)?:\s*/i, '').trim();
  const slides: ParsedSlide[] = [
    {
      kind: 'cover',
      title: cleanTitle,
      subtitle: article.summary,
      slideIndex: 1
    }
  ];

  const blocks = article.body
    .trim()
    .split(/(?=DIAPOSITIVA\s+\d+\s*[—–-])/i)
    .map((b) => b.trim())
    .filter(Boolean);

  blocks.forEach((block) => {
    const lines = block
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const first = lines[0];
    const match = first.match(/^DIAPOSITIVA\s+\d+\s*[—–-]\s*(.+)$/i);
    const title = match ? match[1].trim() : first;
    const bullets = lines
      .slice(1)
      .map((l) => l.replace(/^[•\-*]\s*/, '').trim())
      .filter(Boolean);

    slides.push({
      kind: 'content',
      title,
      bullets: bullets.length > 0 ? bullets : [title],
      slideIndex: slides.length + 1
    });
  });

  slides.push({
    kind: 'closing',
    title: 'Lleva esta clase a la práctica en campo',
    bullets: [
      'Practica los cálculos relacionados en la pestaña Apps.',
      'Resuelve los ejercicios con solución paso a paso en el aula del curso.',
      'Comparte tus dudas o resultados de finca en los Foros de Agronomía.'
    ],
    slideIndex: slides.length + 1
  });

  return slides;
}

function extractShortConcept(bullet: string): { label: string; detail: string } {
  const colonIdx = bullet.indexOf(':');
  if (colonIdx > 3 && colonIdx < 48) {
    return {
      label: bullet.slice(0, colonIdx).trim(),
      detail: bullet.slice(colonIdx + 1).trim()
    };
  }
  const words = bullet.split(/\s+/);
  return {
    label: words.slice(0, 4).join(' '),
    detail: bullet
  };
}

export const SlideDeckViewer: React.FC<SlideDeckViewerProps> = ({ article, downloadHref }) => {
  const slides = useMemo(() => parseSlides(article), [article]);
  const [current, setCurrent] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const visual = useMemo(
    () =>
      getCourseVisual({
        name: article.courseName || article.title,
        area: article.area,
        cycle: article.cycle
      }),
    [article]
  );

  useEffect(() => {
    setCurrent(0);
  }, [article.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setCurrent((c) => Math.min(slides.length - 1, c + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrent((c) => Math.max(0, c - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [slides.length]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!stageRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await stageRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback ignored if fullscreen API blocked
    }
  };

  const slide = slides[current] || slides[0];
  const slideDiagramId = useMemo(
    () => pickDiagramId(`${slide.title} ${article.courseName || ''}`, article.area),
    [slide.title, article.courseName, article.area]
  );
  const showTechnicalDiagramOnSlide = slide.kind === 'content' && current === 1;

  return (
    <div className="slide-deck-shell" ref={stageRef}>
      <div className="slide-stage">
        {slide.kind === 'cover' && (
          <div className="slide-frame slide-frame-cover">
            <div className="slide-cover-left">
              <span className="slide-kicker">CAMPOABIERTO · AULA DE AGRONOMÍA TÉCNICA</span>
              <span className="slide-course-pill">
                {article.cycle > 0 ? `${article.cycle}.º Semestre · ` : ''}
                {article.courseName || article.area}
              </span>
              <h3>{slide.title}</h3>
              {slide.subtitle && <p className="slide-cover-sub">{slide.subtitle}</p>}
              <span className="slide-cover-foot">
                {article.area} · {slides.length} diapositivas profesionales
              </span>
            </div>
            <div className="slide-cover-media">
              <img src={visual.image} alt="" aria-hidden="true" />
            </div>
          </div>
        )}

        {slide.kind === 'content' && (
          <div className="slide-frame slide-frame-content">
            <div className="slide-topbar">
              <div>
                <span className="slide-mini-kicker">
                  {article.courseName || article.area} · Diapositiva {slide.slideIndex}
                </span>
                <h4>{slide.title}</h4>
              </div>
              <span className="slide-counter-badge">
                {slide.slideIndex} / {slides.length}
              </span>
            </div>
            <div className="slide-content-grid">
              <ul className="slide-bullets">
                {(slide.bullets || []).map((item, idx) => (
                  <li key={idx}>
                    <span className="slide-bullet-num">{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <aside className="slide-visual-panel" aria-label="Esquema visual de la diapositiva">
                {(() => {
                  const topicPhoto = pickTopicImage(
                    `${article.courseName || article.area} ${slide.title} ${(slide.bullets || []).slice(0, 2).join(' ')}`,
                    slide.slideIndex
                  );
                  return (
                    <figure className="slide-topic-photo-card">
                      <img src={topicPhoto.src} alt={topicPhoto.caption} />
                      <figcaption>{topicPhoto.caption}</figcaption>
                    </figure>
                  );
                })()}
                {showTechnicalDiagramOnSlide ? (
                  <div className="slide-diagram-fit">
                    <AgronomyDiagram diagramId={slideDiagramId} compact />
                  </div>
                ) : (
                  <div className="slide-synoptic-box">
                    <div className="slide-synoptic-head">
                      <Layers size={15} />
                      <span>Mapa de Síntesis · {slide.title.slice(0, 42)}</span>
                    </div>
                    <div className="slide-synoptic-nodes">
                      {(slide.bullets || []).slice(0, 4).map((b, idx) => {
                        const { label, detail } = extractShortConcept(b);
                        return (
                          <div key={idx} className="slide-synoptic-node">
                            <span className="slide-node-badge">{idx + 1}</span>
                            <div>
                              <strong>{label}</strong>
                              <small>{detail.slice(0, 95)}{detail.length > 95 ? '…' : ''}</small>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="slide-synoptic-foot">
                      <Sparkles size={13} />
                      <span>CampoAbierto · {article.area}</span>
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        )}

        {slide.kind === 'closing' && (
          <div className="slide-frame slide-frame-closing">
            <span className="slide-kicker">RESUMEN Y PRÁCTICA EN CAMPO</span>
            <h3>{slide.title}</h3>
            <ul className="slide-closing-list">
              {(slide.bullets || []).map((item, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={18} style={{ flexShrink: 0, color: '#e8c676' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <span className="slide-cover-foot">CampoAbierto · Agronomía Técnica y Práctica</span>
          </div>
        )}
      </div>

      <div className="slide-controls-bar">
        <div className="slide-nav-group">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={current === 0}
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          >
            <ChevronLeft size={15} />
            Anterior
          </button>
          <span className="slide-step-label">
            Diapositiva <strong>{current + 1}</strong> de {slides.length}
          </span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={current === slides.length - 1}
            onClick={() => setCurrent((c) => Math.min(slides.length - 1, c + 1))}
          >
            Siguiente
            <ChevronRight size={15} />
          </button>
        </div>

        <div className="slide-nav-group">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={toggleFullscreen}
            title="Pantalla completa"
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            {isFullscreen ? 'Salir' : 'Pantalla completa'}
          </button>
          {downloadHref && (
            <a
              href={downloadHref}
              download
              className="btn btn-accent btn-sm"
            >
              <Download size={14} />
              Descargar PowerPoint (.pptx)
            </a>
          )}
        </div>
      </div>

      <div className="slide-dots-row" aria-label="Ir a diapositiva">
        {slides.map((s, idx) => (
          <button
            key={idx}
            type="button"
            className={`slide-thumb-btn ${idx === current ? 'active' : ''}`}
            onClick={() => setCurrent(idx)}
          >
            <span className="slide-thumb-num">{idx + 1}</span>
            <span className="slide-thumb-title">{s.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
