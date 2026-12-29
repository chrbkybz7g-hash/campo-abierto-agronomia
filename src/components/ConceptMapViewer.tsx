import React, { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff, GitBranch, Network, RotateCcw, Sparkles } from 'lucide-react';
import type { ProgressiveModule } from '../progressiveCourses';

interface ModuleInteractiveMapProps {
  module: ProgressiveModule;
  courseName: string;
  area: string;
}

interface MapNode {
  id: string;
  category: string;
  title: string;
  detail: string;
  color: { bg: string; border: string; pill: string };
}

const NODE_PALETTE = [
  { bg: '#ecfdf5', border: '#10b981', pill: '#065f46' },
  { bg: '#eff6ff', border: '#3b82f6', pill: '#1e40af' },
  { bg: '#fefce8', border: '#eab308', pill: '#854d0e' },
  { bg: '#fdf2f8', border: '#ec4899', pill: '#9d174d' },
  { bg: '#f5f3ff', border: '#8b5cf6', pill: '#5b21b6' },
  { bg: '#fff7ed', border: '#f97316', pill: '#9a3412' }
];

function buildNodesFromModule(mod: ProgressiveModule): MapNode[] {
  const nodes: MapNode[] = [];

  (mod.sections || []).slice(0, 3).forEach((sec, idx) => {
    const firstPara = sec.paragraphs?.[0] || sec.highlight || '';
    const summary = firstPara.split(/(?<=[.!?])\s+/)[0] || firstPara;
    nodes.push({
      id: `${mod.id}-sec-${idx}`,
      category: 'Eje temático',
      title: sec.heading.replace(/^\d+[a-z]?\.\s*/i, '').slice(0, 64),
      detail: summary.length > 140 ? `${summary.slice(0, 137)}…` : summary,
      color: NODE_PALETTE[nodes.length % NODE_PALETTE.length]
    });
  });

  (mod.keyTerms || []).slice(0, 2).forEach((kt, idx) => {
    nodes.push({
      id: `${mod.id}-kt-${idx}`,
      category: 'Concepto clave',
      title: kt.term,
      detail: kt.definition,
      color: NODE_PALETTE[nodes.length % NODE_PALETTE.length]
    });
  });

  if (mod.agronomyConnection) {
    nodes.push({
      id: `${mod.id}-agro`,
      category: 'Aplicación en Guatemala',
      title: 'Conexión práctica en campo',
      detail: mod.agronomyConnection,
      color: NODE_PALETTE[nodes.length % NODE_PALETTE.length]
    });
  }

  return nodes.slice(0, 6);
}

export const ModuleInteractiveMap: React.FC<ModuleInteractiveMapProps> = ({
  module,
  courseName,
  area
}) => {
  const [mode, setMode] = useState<'conceptual' | 'mental'>('conceptual');
  const [studyGameMode, setStudyGameMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const nodes = useMemo(() => buildNodesFromModule(module), [module]);

  useEffect(() => {
    setRevealedIds({});
  }, [module.id]);

  if (nodes.length === 0) return null;

  const toggleNode = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAll = () => {
    const all: Record<string, boolean> = {};
    nodes.forEach((n) => {
      all[n.id] = true;
    });
    setRevealedIds(all);
  };

  return (
    <section className="concept-map-card" aria-label="Mapa conceptual y mental interactivo del módulo">
      <div className="concept-map-header">
        <div>
          <span className="concept-map-kicker">
            <Sparkles size={13} />
            Mapa Interactivo del Módulo {module.number} · {courseName}
          </span>
          <h4>Explora o juega repasando las conexiones del tema</h4>
        </div>
        <div className="concept-map-toggle" role="group" aria-label="Controles del mapa interactivo">
          <button
            type="button"
            className={`btn btn-sm ${mode === 'conceptual' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setMode('conceptual')}
          >
            <GitBranch size={14} />
            Mapa Conceptual
          </button>
          <button
            type="button"
            className={`btn btn-sm ${mode === 'mental' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setMode('mental')}
          >
            <Network size={14} />
            Mapa Mental
          </button>
          <button
            type="button"
            className={`btn btn-sm ${studyGameMode ? 'btn-accent' : 'btn-secondary'}`}
            onClick={() => {
              setStudyGameMode((prev) => !prev);
              setRevealedIds({});
            }}
            title="Oculta los detalles y haz clic en cada tarjeta para autoevaluarte"
          >
            {studyGameMode ? <Eye size={14} /> : <EyeOff size={14} />}
            {studyGameMode ? 'Modo Lectura' : 'Juego de Repaso'}
          </button>
          {studyGameMode && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={revealAll}
              title="Revelar todos los nodos"
            >
              <RotateCcw size={13} />
              Ver todo
            </button>
          )}
        </div>
      </div>

      {mode === 'conceptual' ? (
        <div className="cmap-hierarchical">
          <div className="cmap-root-node">
            <small>{area} · {module.level}</small>
            <strong>{module.title}</strong>
            <span>{module.subtitle}</span>
          </div>
          <div className="cmap-connector-stem" aria-hidden="true" />
          <div className="cmap-branches-grid">
            {nodes.map((node, idx) => {
              const isRevealed = !studyGameMode || Boolean(revealedIds[node.id]);
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`cmap-branch-node ${isRevealed ? 'is-active' : ''}`}
                  style={{
                    background: node.color.bg,
                    borderColor: node.color.border
                  }}
                  onClick={() => toggleNode(node.id)}
                >
                  <div className="cmap-branch-head">
                    <span className="cmap-branch-num" style={{ background: node.color.pill }}>
                      {idx + 1}
                    </span>
                    <div>
                      <small style={{ display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', color: node.color.pill, fontWeight: 700 }}>
                        {node.category}
                      </small>
                      <strong>{node.title}</strong>
                    </div>
                  </div>
                  {isRevealed ? (
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--ink-secondary)', lineHeight: 1.45 }}>
                      {node.detail}
                    </p>
                  ) : (
                    <p style={{ margin: 0, fontSize: '0.78rem', color: node.color.pill, fontWeight: 600 }}>
                      Toca para recordar y revelar este concepto…
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mmap-radial">
          <div className="mmap-center-hub">
            <small>Módulo {module.number}</small>
            <strong>{module.title}</strong>
            <span>{nodes.length} nodos interactivos</span>
          </div>
          <div className="mmap-spokes-grid">
            {nodes.map((node, idx) => {
              const isRevealed = !studyGameMode || Boolean(revealedIds[node.id]);
              return (
                <button
                  key={node.id}
                  type="button"
                  className="mmap-spoke-card"
                  style={{ borderLeftColor: node.color.border, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit' }}
                  onClick={() => toggleNode(node.id)}
                >
                  <div className="mmap-spoke-title" style={{ color: node.color.pill }}>
                    <span className="cmap-branch-num" style={{ background: node.color.pill }}>
                      {idx + 1}
                    </span>
                    <span>{node.title}</span>
                  </div>
                  {isRevealed ? (
                    <p>{node.detail}</p>
                  ) : (
                    <p style={{ color: node.color.pill, fontWeight: 600 }}>
                      Toca para revelar la explicación…
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
