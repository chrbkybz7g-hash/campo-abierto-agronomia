import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Gamepad2, Ruler, ShieldAlert, Trophy, XCircle } from 'lucide-react';

interface LabInstrument {
  id: string;
  name: string;
  material: string;
  capacity: string;
  heightCm: number;
  precision: 'Alta precisión (volumétrico)' | 'Medición aproximada' | 'Contenedor / Mezcla' | 'Preparación sólida';
  description: string;
  agronomyUse: string;
}

const INSTRUMENTS: LabInstrument[] = [
  {
    id: 'beaker',
    name: 'Vaso de precipitados (Beaker)',
    material: 'Vidrio borosilicato 3.3',
    capacity: '250 mL',
    heightCm: 9.5,
    precision: 'Contenedor / Mezcla',
    description: 'Recipiente cilíndrico con pico vertedor y escala orientativa (±5 %). Resiste calentamiento directo.',
    agronomyUse: 'Disolver sales fertilizantes, preparar extractos de suelo y medir pH con potenciómetro.'
  },
  {
    id: 'graduated-cylinder',
    name: 'Probeta graduada',
    material: 'Vidrio borosilicato / Polipropileno',
    capacity: '100 mL',
    heightCm: 25,
    precision: 'Medición aproximada',
    description: 'Cilindro alto y estrecho con base hexagonal y escala graduada. Más exacta que un beaker, menos que una pipeta.',
    agronomyUse: 'Medir volúmenes de agua de riego o soluciones extractantes en análisis de textura (Bouyoucos).'
  },
  {
    id: 'erlenmeyer',
    name: 'Matraz Erlenmeyer',
    material: 'Vidrio borosilicato 3.3',
    capacity: '250 mL',
    heightCm: 13.5,
    precision: 'Contenedor / Mezcla',
    description: 'Frasco cónico de cuello estrecho que permite agitar líquidos con fuerza sin derramar ni salpicar.',
    agronomyUse: 'Titulaciones ácido-base, agitación de muestras de suelo con KCl o Mehlich-1 y cultivos microbiológicos.'
  },
  {
    id: 'volumetric-flask',
    name: 'Matraz aforado',
    material: 'Vidrio borosilicato Clase A',
    capacity: '100 mL',
    heightCm: 17,
    precision: 'Alta precisión (volumétrico)',
    description: 'Base plana y cuello muy largo con una única línea de aforo calibrada para enrasar el menisco exacto a 20 °C.',
    agronomyUse: 'Preparar soluciones patrón exactas (ppm de N, P, K, B) para espectrofotometría y absorción atómica.'
  },
  {
    id: 'pipette',
    name: 'Pipeta graduada / volumétrica',
    material: 'Vidrio borosilicato (usar con propipeta)',
    capacity: '10 mL',
    heightCm: 28,
    precision: 'Alta precisión (volumétrico)',
    description: 'Tubo fino calibrado para transferir alícuotas exactas de líquido. Siempre se opera con propipeta, nunca con la boca.',
    agronomyUse: 'Tomar alícuotas exactas de extracto de suelo o reactivos concentrados en laboratorio.'
  },
  {
    id: 'burette',
    name: 'Bureta con llave',
    material: 'Vidrio borosilicato y llave de teflón',
    capacity: '50 mL',
    heightCm: 30,
    precision: 'Alta precisión (volumétrico)',
    description: 'Tubo largo con escala de 0.1 mL y llave inferior para dosificar gota a gota el volumen gastado.',
    agronomyUse: 'Titulaciones de alcalinidad/bicarbonatos en agua de riego y acidez intercambiable (Al³⁺ + H⁺) del suelo.'
  },
  {
    id: 'test-tube',
    name: 'Tubo de ensayo',
    material: 'Vidrio borosilicato',
    capacity: '15 mL',
    heightCm: 15,
    precision: 'Contenedor / Mezcla',
    description: 'Tubo cilíndrico pequeño con fondo redondeado para pruebas cualitativas rápidas en gradilla.',
    agronomyUse: 'Pruebas rápidas de colorimetría, presencia de carbonatos o ensayos de reactivos en pequeña escala.'
  },
  {
    id: 'funnel',
    name: 'Embudo cónico',
    material: 'Vidrio o polipropileno',
    capacity: 'Ø 75 mm',
    heightCm: 11,
    precision: 'Contenedor / Mezcla',
    description: 'Cono con vástago estrecho diseñado para sostener papel filtro o trasvasar sin derrames.',
    agronomyUse: 'Filtrar extractos de suelo y agua turbia antes de analizar nitratos o fósforo.'
  },
  {
    id: 'mortar',
    name: 'Mortero con pistilo',
    material: 'Porcelana esmaltada',
    capacity: '100 mL',
    heightCm: 8,
    precision: 'Preparación sólida',
    description: 'Tazón grueso de porcelana dura y mano (pistilo) para triturar y pulverizar sólidos.',
    agronomyUse: 'Moler muestras secas de suelo, tejido foliar o fertilizantes granulados antes del tamizado.'
  },
  {
    id: 'wash-bottle',
    name: 'Frasco lavador (Piseta)',
    material: 'Polietileno flexible',
    capacity: '500 mL',
    heightCm: 18,
    precision: 'Contenedor / Mezcla',
    description: 'Botella flexible con tubo curvado para proyectar un chorro fino de agua destilada al presionar.',
    agronomyUse: 'Enjuagar electrodos de pH/CE, lavar precipitados y completar el enrase fino hasta la línea de aforo.'
  }
];

function renderInstrumentSvg(id: string, scaleHeightPx: number) {
  switch (id) {
    case 'beaker':
      return (
        <svg viewBox="0 0 110 120" style={{ height: scaleHeightPx, width: 'auto' }} aria-hidden="true">
          <path d="M22 18 L22 104 Q22 112 30 112 L80 112 Q88 112 88 104 L88 18 L94 14" fill="rgba(224,242,254,0.55)" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="55" cy="18" rx="33" ry="5" fill="none" stroke="#334155" strokeWidth="2.5" />
          <path d="M24 58 L86 58 L86 103 Q86 109 79 109 L31 109 Q24 109 24 103 Z" fill="rgba(56,189,248,0.35)" />
          <g stroke="#475569" strokeWidth="1.5">
            <line x1="30" y1="42" x2="42" y2="42" />
            <line x1="30" y1="64" x2="42" y2="64" />
            <line x1="30" y1="86" x2="42" y2="86" />
          </g>
        </svg>
      );
    case 'graduated-cylinder':
      return (
        <svg viewBox="0 0 90 220" style={{ height: scaleHeightPx, width: 'auto' }} aria-hidden="true">
          <polygon points="15,212 75,212 68,200 22,200" fill="#94a3b8" stroke="#334155" strokeWidth="2.5" />
          <rect x="31" y="14" width="28" height="186" fill="rgba(224,242,254,0.5)" stroke="#334155" strokeWidth="2.8" />
          <rect x="33" y="88" width="24" height="110" fill="rgba(16,185,129,0.35)" />
          {Array.from({ length: 8 }, (_, i) => (
            <line key={i} x1="34" y1={35 + i * 20} x2={i % 2 === 0 ? 48 : 42} y2={35 + i * 20} stroke="#334155" strokeWidth="1.5" />
          ))}
        </svg>
      );
    case 'erlenmeyer':
      return (
        <svg viewBox="0 0 120 140" style={{ height: scaleHeightPx, width: 'auto' }} aria-hidden="true">
          <path d="M46 14 L46 46 L16 118 Q13 128 24 128 L96 128 Q107 128 104 118 L74 46 L74 14 Z" fill="rgba(224,242,254,0.5)" stroke="#334155" strokeWidth="3" strokeLinejoin="round" />
          <path d="M26 96 L94 96 L102 117 Q104 125 95 125 L25 125 Q16 125 18 117 Z" fill="rgba(245,158,11,0.35)" />
          <ellipse cx="60" cy="14" rx="14" ry="3.5" fill="none" stroke="#334155" strokeWidth="2.5" />
        </svg>
      );
    case 'volumetric-flask':
      return (
        <svg viewBox="0 0 110 170" style={{ height: scaleHeightPx, width: 'auto' }} aria-hidden="true">
          <path d="M48 12 L48 82 C26 90 18 112 22 134 C26 150 38 158 55 158 C72 158 84 150 88 134 C92 112 84 90 62 82 L62 12 Z" fill="rgba(224,242,254,0.5)" stroke="#334155" strokeWidth="2.8" />
          <line x1="45" y1="48" x2="65" y2="48" stroke="#dc2626" strokeWidth="2.2" />
          <path d="M24 128 C28 148 39 155 55 155 C71 155 82 148 86 128 Z" fill="rgba(59,130,246,0.35)" />
        </svg>
      );
    case 'pipette':
      return (
        <svg viewBox="0 0 50 240" style={{ height: scaleHeightPx, width: 'auto' }} aria-hidden="true">
          <rect x="20" y="10" width="10" height="175" fill="rgba(224,242,254,0.6)" stroke="#334155" strokeWidth="2.2" />
          <polygon points="20,185 30,185 26,230 24,230" fill="rgba(224,242,254,0.8)" stroke="#334155" strokeWidth="2.2" />
          <rect x="21" y="95" width="8" height="90" fill="rgba(56,189,248,0.45)" />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1="21" y1={30 + i * 16} x2="27" y2={30 + i * 16} stroke="#334155" strokeWidth="1.2" />
          ))}
        </svg>
      );
    case 'burette':
      return (
        <svg viewBox="0 0 64 250" style={{ height: scaleHeightPx, width: 'auto' }} aria-hidden="true">
          <rect x="25" y="10" width="14" height="186" fill="rgba(224,242,254,0.55)" stroke="#334155" strokeWidth="2.4" />
          <rect x="26" y="70" width="12" height="124" fill="rgba(16,185,129,0.35)" />
          <rect x="14" y="198" width="36" height="10" rx="3" fill="#0f766e" />
          <polygon points="28,208 36,208 33,240 31,240" fill="rgba(224,242,254,0.7)" stroke="#334155" strokeWidth="2" />
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} x1="26" y1={24 + i * 16} x2="34" y2={24 + i * 16} stroke="#334155" strokeWidth="1.2" />
          ))}
        </svg>
      );
    case 'test-tube':
      return (
        <svg viewBox="0 0 60 150" style={{ height: scaleHeightPx, width: 'auto' }} aria-hidden="true">
          <path d="M18 14 L18 118 A12 12 0 0 0 42 118 L42 14" fill="rgba(224,242,254,0.55)" stroke="#334155" strokeWidth="2.8" />
          <ellipse cx="30" cy="14" rx="14" ry="3.5" fill="none" stroke="#334155" strokeWidth="2.5" />
          <path d="M20 75 L40 75 L40 117 A10 10 0 0 1 20 117 Z" fill="rgba(168,85,247,0.35)" />
        </svg>
      );
    case 'funnel':
      return (
        <svg viewBox="0 0 110 120" style={{ height: scaleHeightPx, width: 'auto' }} aria-hidden="true">
          <polygon points="12,16 98,16 62,64 62,110 48,110 48,64" fill="rgba(224,242,254,0.55)" stroke="#334155" strokeWidth="2.8" strokeLinejoin="round" />
          <ellipse cx="55" cy="16" rx="43" ry="6" fill="none" stroke="#334155" strokeWidth="2.4" />
        </svg>
      );
    case 'mortar':
      return (
        <svg viewBox="0 0 120 95" style={{ height: scaleHeightPx, width: 'auto' }} aria-hidden="true">
          <line x1="64" y1="54" x2="96" y2="12" stroke="#cbd5e1" strokeWidth="11" strokeLinecap="round" />
          <line x1="64" y1="54" x2="96" y2="12" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 36 Q18 82 60 82 Q102 82 102 36 Z" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
          <ellipse cx="60" cy="36" rx="42" ry="8" fill="#e2e8f0" stroke="#334155" strokeWidth="2.5" />
        </svg>
      );
    case 'wash-bottle':
    default:
      return (
        <svg viewBox="0 0 110 160" style={{ height: scaleHeightPx, width: 'auto' }} aria-hidden="true">
          <rect x="26" y="48" width="58" height="100" rx="12" fill="rgba(241,245,249,0.9)" stroke="#334155" strokeWidth="2.8" />
          <rect x="42" y="34" width="26" height="14" rx="3" fill="#0284c7" />
          <path d="M55 34 L55 16 Q55 8 68 8 L92 14" fill="none" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
          <rect x="29" y="88" width="52" height="56" rx="8" fill="rgba(56,189,248,0.28)" />
        </svg>
      );
  }
}

const SAFETY_RULES = [
  {
    title: '1. Equipo de Protección Personal (EPP)',
    detail: 'Usa siempre bata de laboratorio abotonada, gafas de seguridad y guantes adecuados antes de tocar cualquier reactivo o muestra de suelo.'
  },
  {
    title: '2. Regla de oro con ácidos: "Ácido sobre agua"',
    detail: 'Nunca agregues agua sobre un ácido concentrado (puede hervir y salpicar violento). Vierte siempre el ácido despacio por las paredes sobre el agua.'
  },
  {
    title: '3. Nunca pipetees con la boca',
    detail: 'Utiliza siempre una propipeta o pera de succión para medir líquidos con pipetas graduadas o volumétricas.'
  },
  {
    title: '4. Campana de extracción y ventilación',
    detail: 'Trabaja bajo campana al manipular amoníaco, ácido nítrico, clorhídrico o solventes orgánicos volátiles (éter, acetona, hexano).'
  },
  {
    title: '5. Etiquetado y compatibilidad',
    detail: 'Todo frasco o matraz debe tener nombre, fórmula y fecha. Nunca mezcles reactivos desconocidos ni guardes soluciones en envases de bebidas.'
  },
  {
    title: '6. Emergencias y residuos',
    detail: 'Ubica la ducha de seguridad y el lavaojos antes de iniciar. Los ácidos, bases y metales pesados se neutralizan o depositan en bidones específicos, nunca directo al desagüe.'
  }
];

const EQUIPMENT_QUIZ = [
  {
    prompt: 'Necesitas preparar exactamente 100.0 mL de solución patrón de fósforo a 10 ppm. ¿Qué instrumento eliges?',
    options: ['Vaso de precipitados', 'Matraz aforado', 'Tubo de ensayo', 'Mortero'],
    correct: 1
  },
  {
    prompt: 'Vas a titular el agua de riego gota a gota para medir bicarbonatos. ¿Qué instrumento de alta precisión usas?',
    options: ['Bureta con llave', 'Embudo cónico', 'Frasco lavador', 'Vaso de precipitados'],
    correct: 0
  },
  {
    prompt: 'Debes agitar vigorosamente una muestra de suelo con solución extractante sin que salpique. ¿Cuál es el ideal?',
    options: ['Probeta graduada', 'Matraz Erlenmeyer', 'Pipeta graduada', 'Mortero'],
    correct: 1
  }
];

export const LabEquipmentGuide: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(INSTRUMENTS[0].id);
  const [subTab, setSubTab] = useState<'instruments' | 'safety' | 'quiz'>('instruments');
  const [quizIdx, setQuizIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const selected = INSTRUMENTS.find((i) => i.id === selectedId) || INSTRUMENTS[0];
  // Scale SVG height proportionally to real heightCm (30cm -> 210px, 8cm -> 62px)
  const scaledPx = Math.max(62, Math.min(210, Math.round((selected.heightCm / 30) * 210)));

  return (
    <div className="chem-lab-inner">
      <div className="chem-lab-head">
        <div>
          <strong>Material de Laboratorio (Forma y Escala Real) y Reglas de Seguridad</strong>
          <p>Toca cada instrumento para comparar su forma, material, tamaño en centímetros y uso agronómico.</p>
        </div>
        <div className="chip-row">
          <button
            type="button"
            className={`filter-chip ${subTab === 'instruments' ? 'active' : ''}`}
            onClick={() => setSubTab('instruments')}
          >
            <Ruler size={13} style={{ marginRight: 4 }} />
            Instrumentos ({INSTRUMENTS.length})
          </button>
          <button
            type="button"
            className={`filter-chip ${subTab === 'safety' ? 'active' : ''}`}
            onClick={() => setSubTab('safety')}
          >
            <ShieldAlert size={13} style={{ marginRight: 4 }} />
            Reglas de Seguridad
          </button>
          <button
            type="button"
            className={`filter-chip ${subTab === 'quiz' ? 'active' : ''}`}
            onClick={() => setSubTab('quiz')}
          >
            <Gamepad2 size={13} style={{ marginRight: 4 }} />
            Reto de Material
          </button>
        </div>
      </div>

      {subTab === 'instruments' && (
        <>
          <div className="reagent-shelf">
            {INSTRUMENTS.map((inst) => (
              <button
                key={inst.id}
                type="button"
                className={`reagent-bottle-card ${selectedId === inst.id ? 'is-active' : ''}`}
                onClick={() => setSelectedId(inst.id)}
              >
                <div style={{ height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {renderInstrumentSvg(inst.id, 46)}
                </div>
                <strong>{inst.name.split('(')[0].trim()}</strong>
                <small>{inst.capacity} · ~{inst.heightCm} cm</small>
              </button>
            ))}
          </div>

          <div className="chem-two-col">
            <div className="equip-scale-stage" aria-label={`Escala realista de ${selected.name}`}>
              <div className="equip-ruler" aria-hidden="true">
                <span>30 cm</span>
                <span>20 cm</span>
                <span>10 cm</span>
                <span>0 cm</span>
              </div>
              <div className="equip-object-box">
                {renderInstrumentSvg(selected.id, scaledPx)}
              </div>
              <div className="equip-scale-caption">
                Altura real aproximada: <strong>{selected.heightCm} cm</strong> ({selected.capacity})
              </div>
            </div>

            <div className="chem-result-card">
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                <span className="area-tag">{selected.precision}</span>
                <span className="cycle-tag">{selected.material}</span>
              </div>
              <h4 style={{ margin: '0.35rem 0 0.2rem' }}>{selected.name}</h4>
              <p style={{ margin: '0 0 0.45rem' }}>{selected.description}</p>
              <div className="ptable-agro-note" style={{ margin: 0 }}>
                <span><strong>En agronomía:</strong> {selected.agronomyUse}</span>
              </div>
            </div>
          </div>
        </>
      )}

      {subTab === 'safety' && (
        <div className="safety-rules-grid">
          {SAFETY_RULES.map((rule) => (
            <div key={rule.title} className="safety-rule-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#991b1b', fontWeight: 700, fontSize: '0.9rem' }}>
                <AlertTriangle size={16} />
                <span>{rule.title}</span>
              </div>
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.45 }}>
                {rule.detail}
              </p>
            </div>
          ))}
        </div>
      )}

      {subTab === 'quiz' && (
        <div className="chem-result-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <strong>Pregunta {quizIdx + 1} de {EQUIPMENT_QUIZ.length}</strong>
            <span className="cycle-tag">
              <Trophy size={12} style={{ display: 'inline', marginRight: 4 }} />
              {score} aciertos
            </span>
          </div>
          <p style={{ margin: '0.4rem 0 0.75rem' }}>{EQUIPMENT_QUIZ[quizIdx].prompt}</p>
          <div className="chip-row">
            {EQUIPMENT_QUIZ[quizIdx].options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                className={`filter-chip ${picked === idx ? 'active' : ''}`}
                onClick={() => {
                  setPicked(idx);
                  if (idx === EQUIPMENT_QUIZ[quizIdx].correct) setScore((s) => s + 1);
                }}
              >
                {opt}
              </button>
            ))}
          </div>
          {picked !== null && (
            <div className="chem-feedback-pill">
              {picked === EQUIPMENT_QUIZ[quizIdx].correct ? (
                <CheckCircle2 size={15} style={{ display: 'inline', marginRight: 5 }} />
              ) : (
                <XCircle size={15} style={{ display: 'inline', marginRight: 5 }} />
              )}
              {picked === EQUIPMENT_QUIZ[quizIdx].correct
                ? '¡Exacto! Elegiste el material correcto.'
                : `El material indicado es: ${EQUIPMENT_QUIZ[quizIdx].options[EQUIPMENT_QUIZ[quizIdx].correct]}`}
            </div>
          )}
          <div style={{ marginTop: '0.6rem' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setQuizIdx((i) => (i + 1) % EQUIPMENT_QUIZ.length);
                setPicked(null);
              }}
            >
              Siguiente pregunta →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
