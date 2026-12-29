import React, { useMemo, useState } from 'react';
import {
  Atom,
  Beaker,
  CheckCircle2,
  FlaskConical,
  Gamepad2,
  Hexagon,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Trophy,
  X,
  XCircle
} from 'lucide-react';
import { PeriodicTableWidget } from './PeriodicTableModal';
import { LabEquipmentGuide } from './LabEquipmentGuide';

interface ChemistryLabModalProps {
  open: boolean;
  onClose: () => void;
  courseName: string;
}

/* =========================================================
   1. QUÍMICA INORGÁNICA: MESA REALISTA DE MEZCLAS (DRAG & CLICK)
   ========================================================= */
interface ReagentBottle {
  id: string;
  name: string;
  formula: string;
  color: string;
  textColor: string;
}

const REAGENT_BOTTLES: ReagentBottle[] = [
  { id: 'cano3', name: 'Nitrato de Calcio', formula: 'Ca(NO₃)₂', color: '#e0f2fe', textColor: '#0369a1' },
  { id: 'k2so4', name: 'Sulfato de Potasio', formula: 'K₂SO₄', color: '#fef3c7', textColor: '#b45309' },
  { id: 'h3po4', name: 'Ácido Fosfórico', formula: 'H₃PO₄', color: '#fce7f3', textColor: '#be185d' },
  { id: 'caco3', name: 'Carbonato de Calcio', formula: 'CaCO₃', color: '#f1f5f9', textColor: '#334155' },
  { id: 'kno3', name: 'Nitrato de Potasio', formula: 'KNO₃', color: '#dcfce7', textColor: '#15803d' },
  { id: 'mgso4', name: 'Sulfato de Magnesio', formula: 'MgSO₄', color: '#ede9fe', textColor: '#6d28d9' },
  { id: 'feso4', name: 'Sulfato de Hierro', formula: 'FeSO₄', color: '#d1fae5', textColor: '#047857' },
  { id: 'naoh', name: 'Hidróxido de Sodio', formula: 'NaOH', color: '#fee2e2', textColor: '#b91c1c' }
];

interface ReactionResult {
  kind: 'precipitate' | 'gas' | 'compatible';
  liquidColor: string;
  title: string;
  equation: string;
  explanation: string;
}

function evaluateMixture(idA: string, idB: string): ReactionResult {
  const pair = [idA, idB].sort().join('+');
  if (pair === 'cano3+k2so4') {
    return {
      kind: 'precipitate',
      liquidColor: '#e2e8f0',
      title: '¡Precipitado blanco de Yeso (CaSO₄↓)!',
      equation: 'Ca(NO₃)₂(ac) + K₂SO₄(ac) → CaSO₄(s)↓ + 2 KNO₃(ac)',
      explanation: 'Incompatible en el mismo tanque: el calcio y el sulfato cristalizan en el fondo y taponan goteros.'
    };
  }
  if (pair === 'caco3+h3po4') {
    return {
      kind: 'gas',
      liquidColor: '#fef3c7',
      title: '¡Reacción efervescente con gas CO₂↑!',
      equation: '2 H₃PO₄ + 3 CaCO₃ → Ca₃(PO₄)₂(s) + 3 H₂O + 3 CO₂(g)↑',
      explanation: 'El ácido ataca al carbonato liberando burbujas de dióxido de carbono y neutralizando el medio.'
    };
  }
  if (pair === 'feso4+naoh') {
    return {
      kind: 'precipitate',
      liquidColor: '#fde68a',
      title: '¡Precipitado de Hidróxido de Hierro Fe(OH)₂↓!',
      equation: 'FeSO₄(ac) + 2 NaOH(ac) → Fe(OH)₂(s)↓ + Na₂SO₄(ac)',
      explanation: 'En medio muy alcalino el hierro precipita y deja de ser asimilable por la raíz.'
    };
  }
  if (pair === 'cano3+caco3' || pair === 'caco3+mgso4' || pair === 'caco3+k2so4') {
    return {
      kind: 'precipitate',
      liquidColor: '#f1f5f9',
      title: 'Suspensión turbia con carbonato insoluble',
      equation: 'CaCO₃(s) + Sal acuosa → Alta turbidez (baja solubilidad del carbonato)',
      explanation: 'La cal agrícola (CaCO₃) es muy poco soluble en agua pura; requiere aplicarse al suelo o reaccionar con ácido.'
    };
  }
  if (pair === 'h3po4+naoh') {
    return {
      kind: 'compatible',
      liquidColor: '#dbeafe',
      title: 'Neutralización ácido-base (exotérmica)',
      equation: 'H₃PO₄(ac) + 3 NaOH(ac) → Na₃PO₄(ac) + 3 H₂O + Calor',
      explanation: 'Reacción rápida de neutralización que forma fosfato soluble en solución.'
    };
  }
  return {
    kind: 'compatible',
    liquidColor: '#bbf7d0',
    title: '¡Solución 100 % compatible y cristalina!',
    equation: `${idA.toUpperCase()}(ac) + ${idB.toUpperCase()}(ac) → Iones disueltos estables`,
    explanation: 'No se forman sales insolubles ni gases; pueden mezclarse de forma segura en fertirriego.'
  };
}

const RealisticMixtureLab: React.FC = () => {
  const [slotA, setSlotA] = useState<string | null>('cano3');
  const [slotB, setSlotB] = useState<string | null>('k2so4');
  const [dragOver, setDragOver] = useState(false);
  const [challengeMode, setChallengeMode] = useState(false);
  const [guess, setGuess] = useState<'precipitate' | 'gas' | 'compatible' | null>(null);
  const [score, setScore] = useState(0);

  const bottleA = REAGENT_BOTTLES.find((b) => b.id === slotA) || null;
  const bottleB = REAGENT_BOTTLES.find((b) => b.id === slotB) || null;
  const outcome = slotA && slotB ? evaluateMixture(slotA, slotB) : null;

  const addReagent = (id: string) => {
    setGuess(null);
    if (!slotA) {
      setSlotA(id);
    } else if (!slotB && id !== slotA) {
      setSlotB(id);
    } else {
      setSlotA(slotB || id);
      setSlotB(id);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const id = e.dataTransfer.getData('text/plain');
    if (REAGENT_BOTTLES.some((b) => b.id === id)) {
      addReagent(id);
    }
  };

  const handleGuess = (picked: 'precipitate' | 'gas' | 'compatible') => {
    setGuess(picked);
    if (outcome && picked === outcome.kind) {
      setScore((s) => s + 1);
    }
  };

  return (
    <div className="chem-lab-inner">
      <div className="chem-lab-head">
        <div>
          <strong>Mesa de Laboratorio: Arrastra o haz clic en 2 frascos para mezclarlos</strong>
          <p>Arrastra los reactivos con el mouse hacia el vaso de precipitados central y observa la reacción.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
          <button
            type="button"
            className={`btn btn-sm ${challengeMode ? 'btn-accent' : 'btn-secondary'}`}
            onClick={() => {
              setChallengeMode((m) => !m);
              setGuess(null);
            }}
          >
            <Gamepad2 size={14} />
            {challengeMode ? 'Modo Libre' : 'Reto: ¿Qué reacción ocurre?'}
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setSlotA(null);
              setSlotB(null);
              setGuess(null);
            }}
          >
            <RotateCcw size={14} />
            Vaciar vaso
          </button>
          {score > 0 && (
            <span className="cycle-tag">
              <Trophy size={12} style={{ display: 'inline', marginRight: 4 }} />
              {score} pts
            </span>
          )}
        </div>
      </div>

      {/* Shelf of realistic draggable SVG reagent bottles */}
      <div className="reagent-shelf" aria-label="Estante de reactivos químicos">
        {REAGENT_BOTTLES.map((b) => {
          const isInBeaker = slotA === b.id || slotB === b.id;
          return (
            <div
              key={b.id}
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', b.id)}
              onClick={() => addReagent(b.id)}
              className={`reagent-bottle-card ${isInBeaker ? 'is-active' : ''}`}
              title="Arrastra al vaso o haz clic para verter"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') addReagent(b.id);
              }}
            >
              <svg viewBox="0 0 60 74" width="44" height="54" aria-hidden="true">
                <rect x="21" y="4" width="18" height="8" rx="2" fill="#334155" />
                <path d="M23 12 L37 12 L40 22 L48 28 L48 66 Q48 70 44 70 L16 70 Q12 70 12 66 L12 28 L20 22 Z" fill="#ffffff" stroke="#475569" strokeWidth="2.2" />
                <path d="M14 40 L46 40 L46 65 Q46 68 43 68 L17 68 Q14 68 14 65 Z" fill={b.color} />
                <rect x="16" y="44" width="28" height="16" rx="3" fill="rgba(255,255,255,0.9)" stroke="#cbd5e1" strokeWidth="1" />
                <text x="30" y="55" textAnchor="middle" fontSize="8" fontWeight="800" fill={b.textColor}>
                  {b.formula.slice(0, 8)}
                </text>
              </svg>
              <strong>{b.formula}</strong>
              <small>{b.name}</small>
            </div>
          );
        })}
      </div>

      {/* Central realistic SVG Beaker Dropzone + Diagnosis */}
      <div className="chem-two-col">
        <div
          className={`beaker-dropzone ${dragOver ? 'is-drag-over' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <svg viewBox="0 0 240 210" style={{ width: '100%', maxWidth: 240, height: 195 }} role="img" aria-label="Vaso de precipitados de laboratorio">
            <defs>
              <linearGradient id="glassShine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
                <stop offset="20%" stopColor="rgba(255,255,255,0.1)" />
                <stop offset="85%" stopColor="rgba(255,255,255,0.05)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.4)" />
              </linearGradient>
            </defs>
            {/* Table surface */}
            <rect x="10" y="185" width="220" height="12" rx="4" fill="#cbd5e1" />
            {/* Beaker glass body */}
            <path
              d="M55 30 L55 174 Q55 184 65 184 L175 184 Q185 184 185 174 L185 30"
              fill="rgba(248, 250, 252, 0.7)"
              stroke="#475569"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <ellipse cx="120" cy="30" rx="65" ry="7" fill="none" stroke="#475569" strokeWidth="2.5" />

            {/* Liquid level based on 1 or 2 reagents */}
            {slotA && (
              <g>
                <path
                  d={
                    slotB
                      ? 'M58 82 L58 172 Q58 181 67 181 L173 181 Q182 181 182 172 L182 82 Z'
                      : 'M58 128 L58 172 Q58 181 67 181 L173 181 Q182 181 182 172 L182 128 Z'
                  }
                  fill={outcome ? outcome.liquidColor : bottleA?.color || '#dbeafe'}
                  opacity="0.92"
                />
                <ellipse
                  cx="120"
                  cy={slotB ? 82 : 128}
                  rx="62"
                  ry="5"
                  fill="rgba(255,255,255,0.5)"
                />
              </g>
            )}

            {/* Glass 3D specular highlight */}
            <path
              d="M60 36 L60 172 Q60 180 68 180 L172 180 Q180 180 180 172 L180 36 Z"
              fill="url(#glassShine)"
              pointerEvents="none"
            />

            {/* Precipitate crystals falling at bottom */}
            {outcome?.kind === 'precipitate' && (
              <g>
                <path d="M62 168 Q90 162 120 168 Q150 172 178 166 L178 180 Q120 183 62 180 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
                <circle className="chem-precip-fall" cx="84" cy="144" r="3" fill="#ffffff" />
                <circle className="chem-precip-fall" style={{ animationDelay: '0.35s' }} cx="115" cy="138" r="2.8" fill="#ffffff" />
                <circle className="chem-precip-fall" style={{ animationDelay: '0.7s' }} cx="146" cy="148" r="3.2" fill="#ffffff" />
                <circle className="chem-precip-fall" style={{ animationDelay: '1.05s' }} cx="132" cy="132" r="2.4" fill="#ffffff" />
              </g>
            )}

            {/* Rising CO2 gas bubbles */}
            {outcome?.kind === 'gas' && (
              <g fill="none" stroke="#b45309" strokeWidth="1.8">
                <circle className="chem-bubble-rise" cx="88" cy="152" r="4" />
                <circle className="chem-bubble-rise" style={{ animationDelay: '0.3s' }} cx="118" cy="146" r="5" />
                <circle className="chem-bubble-rise" style={{ animationDelay: '0.6s' }} cx="144" cy="150" r="4.5" />
                <circle className="chem-bubble-rise" style={{ animationDelay: '0.9s' }} cx="102" cy="136" r="3.5" />
                <circle className="chem-bubble-rise" style={{ animationDelay: '1.2s' }} cx="130" cy="140" r="4" />
                <text x="120" y="54" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309" stroke="none">
                  CO₂ ↑
                </text>
              </g>
            )}

            {/* Graduation ticks */}
            <g stroke="#64748b" strokeWidth="1.5">
              <line x1="64" y1="68" x2="78" y2="68" />
              <line x1="64" y1="104" x2="78" y2="104" />
              <line x1="64" y1="140" x2="78" y2="140" />
            </g>
            <text x="82" y="72" fontSize="9" fill="#475569">300 mL</text>
            <text x="82" y="108" fontSize="9" fill="#475569">200 mL</text>
            <text x="82" y="144" fontSize="9" fill="#475569">100 mL</text>
          </svg>
          <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', textAlign: 'center' }}>
            {bottleA ? <strong>{bottleA.formula}</strong> : 'Arrastra Frasco 1'}
            {' + '}
            {bottleB ? <strong>{bottleB.formula}</strong> : 'Arrastra Frasco 2'}
          </div>
        </div>

        <div className="chem-result-card">
          {!outcome ? (
            <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>
              Selecciona o arrastra <strong>dos reactivos</strong> al vaso de cristal para ver la reacción en tiempo real.
            </p>
          ) : challengeMode && guess === null ? (
            <div>
              <strong>¿Qué observaste en el vaso al mezclar {bottleA?.formula} + {bottleB?.formula}?</strong>
              <p style={{ margin: '0.35rem 0 0.75rem', fontSize: '0.86rem' }}>
                Diagnostica el resultado antes de revelar la ecuación:
              </p>
              <div className="chip-row">
                <button type="button" className="filter-chip" onClick={() => handleGuess('compatible')}>
                  Solución compatible (sin precipitado)
                </button>
                <button type="button" className="filter-chip" onClick={() => handleGuess('precipitate')}>
                  Precipitado sólido en el fondo
                </button>
                <button type="button" className="filter-chip" onClick={() => handleGuess('gas')}>
                  Desprendimiento de gas (CO₂)
                </button>
              </div>
            </div>
          ) : (
            <>
              {challengeMode && guess !== null && (
                <div className="chem-feedback-pill" style={{ marginBottom: '0.45rem' }}>
                  {guess === outcome.kind
                    ? '¡Diagnóstico correcto! +1 punto'
                    : 'Observa bien el vaso: aquí ocurrió otro fenómeno.'}
                </div>
              )}
              <span className="area-tag">
                {outcome.kind === 'compatible'
                  ? 'Compatible'
                  : outcome.kind === 'precipitate'
                    ? 'Precipitación'
                    : 'Liberación de gas'}
              </span>
              <h4 style={{ margin: '0.25rem 0' }}>{outcome.title}</h4>
              <code className="chem-equation">{outcome.equation}</code>
              <p style={{ margin: '0.4rem 0 0' }}>{outcome.explanation}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   2. QUÍMICA INORGÁNICA: CONSTRUCTOR DE SALES + pH
   ========================================================= */
interface IonOption {
  id: string;
  formula: string;
  name: string;
  charge: number;
}

const CATIONS: IonOption[] = [
  { id: 'Ca', formula: 'Ca', name: 'Calcio', charge: 2 },
  { id: 'K', formula: 'K', name: 'Potasio', charge: 1 },
  { id: 'NH4', formula: 'NH₄', name: 'Amonio', charge: 1 },
  { id: 'Mg', formula: 'Mg', name: 'Magnesio', charge: 2 },
  { id: 'Fe', formula: 'Fe', name: 'Hierro (II)', charge: 2 }
];

const ANIONS: IonOption[] = [
  { id: 'NO3', formula: 'NO₃', name: 'Nitrato', charge: -1 },
  { id: 'SO4', formula: 'SO₄', name: 'Sulfato', charge: -2 },
  { id: 'H2PO4', formula: 'H₂PO₄', name: 'Fosfato diácido', charge: -1 },
  { id: 'CO3', formula: 'CO₃', name: 'Carbonato', charge: -2 },
  { id: 'Cl', formula: 'Cl', name: 'Cloruro', charge: -1 }
];

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function buildSaltFormula(cat: IonOption, an: IonOption): string {
  const cVal = cat.charge;
  const aVal = Math.abs(an.charge);
  const d = gcd(cVal, aVal);
  const catCount = aVal / d;
  const anCount = cVal / d;
  const sub = (n: number) => (n === 1 ? '' : String(n).replace(/2/g, '₂').replace(/3/g, '₃'));
  const wrapPoly = (f: string, count: number) =>
    count > 1 && /[₀-₉]|[A-Z].*[A-Z]/.test(f) ? `(${f})${sub(count)}` : `${f}${sub(count)}`;
  return `${wrapPoly(cat.formula, catCount)}${wrapPoly(an.formula, anCount)}`;
}

const InorganicSaltBuilder: React.FC = () => {
  const [catId, setCatId] = useState('Ca');
  const [anId, setAnId] = useState('NO3');
  const cat = CATIONS.find((c) => c.id === catId) || CATIONS[0];
  const an = ANIONS.find((a) => a.id === anId) || ANIONS[0];
  const formula = buildSaltFormula(cat, an);
  const iupacName = `${an.name} de ${cat.name.toLowerCase()}`;

  return (
    <div className="chem-lab-inner">
      <div className="chem-two-col">
        <div className="chem-picker-box">
          <small>1. Catión (+)</small>
          <div className="chip-row" style={{ marginBottom: '0.75rem' }}>
            {CATIONS.map((c) => (
              <button key={c.id} type="button" className={`filter-chip ${catId === c.id ? 'active' : ''}`} onClick={() => setCatId(c.id)}>
                {c.formula}<sup>+{c.charge}</sup> ({c.name})
              </button>
            ))}
          </div>
          <small>2. Anión (−)</small>
          <div className="chip-row">
            {ANIONS.map((a) => (
              <button key={a.id} type="button" className={`filter-chip ${anId === a.id ? 'active' : ''}`} onClick={() => setAnId(a.id)}>
                {a.formula}<sup>{a.charge}</sup> ({a.name})
              </button>
            ))}
          </div>
        </div>
        <div className="chem-result-card">
          <span className="cycle-tag">Fórmula balanceada</span>
          <div className="chem-big-formula">{formula}</div>
          <strong>{iupacName}</strong>
          <p style={{ margin: 0 }}>
            Equilibrio eléctrico: carga total = 0 ({cat.charge > 0 ? `+${cat.charge}` : cat.charge} compensado con {an.charge}).
          </p>
        </div>
      </div>
    </div>
  );
};

const PhSimulator: React.FC = () => {
  const [ph, setPh] = useState(5.4);
  const availability = [
    { name: 'Nitrógeno (N)', ok: ph >= 5.8 && ph <= 7.8 },
    { name: 'Fósforo (P)', ok: ph >= 6.0 && ph <= 7.3 },
    { name: 'Potasio / Calcio / Mg', ok: ph >= 5.8 && ph <= 8.2 },
    { name: 'Hierro / Zinc / Mn', ok: ph >= 4.8 && ph <= 6.8 }
  ];

  return (
    <div className="chem-lab-inner">
      <div className="chem-lab-head">
        <div>
          <strong>Simulador de pH del Suelo y Encalado</strong>
          <p>Aplica cal agrícola (CaCO₃) o acidifica para ver la disponibilidad de nutrientes.</p>
        </div>
        <span className="cycle-tag">pH {ph.toFixed(1)} · pOH {(14 - ph).toFixed(1)}</span>
      </div>
      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <input type="range" min="3.5" max="8.8" step="0.1" value={ph} onChange={(e) => setPh(Number(e.target.value))} style={{ flex: 1, minWidth: 200 }} />
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setPh((p) => Math.min(8.8, Number((p + 0.5).toFixed(1))))}>
          + Cal (CaCO₃)
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setPh((p) => Math.max(3.5, Number((p - 0.5).toFixed(1))))}>
          + Ácido (H⁺)
        </button>
      </div>
      <div className="chem-ph-grid">
        {availability.map((item) => (
          <div key={item.name} className={`chem-ph-pill ${item.ok ? 'is-ok' : 'is-low'}`}>
            <span>{item.name}</span>
            <strong>{item.ok ? 'Alta disponibilidad' : 'Bloqueo parcial'}</strong>
          </div>
        ))}
      </div>
    </div>
  );
};

/* =========================================================
   3. QUÍMICA ORGÁNICA: HIBRIDACIÓN VISUAL + CONSTRUCTOR INTERACTIVO
   ========================================================= */
interface HybridCase {
  id: 'sp3' | 'sp2' | 'sp';
  title: string;
  hybridization: 'sp³' | 'sp²' | 'sp';
  angle: string;
  sigma: number;
  pi: number;
  explanation: string;
}

const HYBRID_CASES: HybridCase[] = [
  {
    id: 'sp3',
    title: 'Carbono tetraédrico (4 enlaces simples)',
    hybridization: 'sp³',
    angle: '109.5°',
    sigma: 4,
    pi: 0,
    explanation: '4 enlaces simples = 4 enlaces σ y 0 π. Geometría tetraédrica (109.5°).'
  },
  {
    id: 'sp2',
    title: 'Carbono trigonal plano (1 enlace doble C=C)',
    hybridization: 'sp²',
    angle: '120°',
    sigma: 3,
    pi: 1,
    explanation: 'El doble enlace tiene 1 σ + 1 π (total: 3 σ, 1 π). Geometría trigonal plana (120°).'
  },
  {
    id: 'sp',
    title: 'Carbono lineal (1 enlace triple C≡C)',
    hybridization: 'sp',
    angle: '180°',
    sigma: 2,
    pi: 2,
    explanation: 'El triple enlace tiene 1 σ + 2 π (total: 2 σ, 2 π). Geometría lineal (180°).'
  }
];

const HybridizationVisualGame: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<'sp³' | 'sp²' | 'sp' | null>(null);
  const [score, setScore] = useState(0);
  const current = HYBRID_CASES[idx];

  return (
    <div className="chem-lab-inner">
      <div className="chem-lab-head">
        <div>
          <strong>Juego Visual de Hibridación (sp³, sp², sp), Geometría y Enlaces σ / π</strong>
          <p>Observa los orbitales y enlaces del carbono y determina su hibridación.</p>
        </div>
        <span className="cycle-tag">
          <Trophy size={12} style={{ display: 'inline', marginRight: 4 }} />
          {score} aciertos
        </span>
      </div>

      <div className="chem-two-col">
        <div className="chem-result-card" style={{ alignItems: 'center', textAlign: 'center' }}>
          <svg viewBox="0 0 280 180" style={{ width: '100%', maxWidth: 280, height: 165 }} role="img" aria-label={current.title}>
            {current.id === 'sp3' && (
              <g>
                <line x1="140" y1="88" x2="140" y2="28" stroke="#1f6b3e" strokeWidth="3.5" />
                <line x1="140" y1="88" x2="72" y2="128" stroke="#1f6b3e" strokeWidth="3.5" />
                <line x1="140" y1="88" x2="208" y2="128" stroke="#1f6b3e" strokeWidth="3.5" />
                <line x1="140" y1="88" x2="164" y2="152" stroke="#1f6b3e" strokeWidth="3.5" strokeDasharray="5 3" />
                <circle cx="140" cy="88" r="18" fill="#102a1d" />
                <text x="140" y="93" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">C</text>
                {[[140, 22], [65, 134], [215, 134], [168, 162]].map(([hx, hy], i) => (
                  <g key={i}>
                    <circle cx={hx} cy={hy} r="11" fill="#ecfdf5" stroke="#1f6b3e" strokeWidth="2" />
                    <text x={hx} y={hy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#102a1d">H</text>
                  </g>
                ))}
              </g>
            )}
            {current.id === 'sp2' && (
              <g>
                <ellipse cx="105" cy="90" rx="14" ry="38" fill="rgba(201,146,43,0.22)" stroke="#c9922b" strokeDasharray="4 3" />
                <ellipse cx="175" cy="90" rx="14" ry="38" fill="rgba(201,146,43,0.22)" stroke="#c9922b" strokeDasharray="4 3" />
                <line x1="105" y1="86" x2="175" y2="86" stroke="#1f6b3e" strokeWidth="3.5" />
                <line x1="105" y1="95" x2="175" y2="95" stroke="#c9922b" strokeWidth="3" />
                <line x1="105" y1="90" x2="55" y2="52" stroke="#1f6b3e" strokeWidth="3" />
                <line x1="105" y1="90" x2="55" y2="128" stroke="#1f6b3e" strokeWidth="3" />
                <line x1="175" y1="90" x2="225" y2="52" stroke="#1f6b3e" strokeWidth="3" />
                <line x1="175" y1="90" x2="225" y2="128" stroke="#1f6b3e" strokeWidth="3" />
                <circle cx="105" cy="90" r="16" fill="#102a1d" />
                <circle cx="175" cy="90" r="16" fill="#102a1d" />
                <text x="105" y="95" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">C</text>
                <text x="175" y="95" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">C</text>
                <text x="140" y="156" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9a3412">1 enlace σ + 1 enlace π</text>
              </g>
            )}
            {current.id === 'sp' && (
              <g>
                <line x1="105" y1="82" x2="175" y2="82" stroke="#c9922b" strokeWidth="2.8" />
                <line x1="105" y1="90" x2="175" y2="90" stroke="#1f6b3e" strokeWidth="3.5" />
                <line x1="105" y1="98" x2="175" y2="98" stroke="#c9922b" strokeWidth="2.8" />
                <line x1="45" y1="90" x2="105" y2="90" stroke="#1f6b3e" strokeWidth="3" />
                <line x1="175" y1="90" x2="235" y2="90" stroke="#1f6b3e" strokeWidth="3" />
                <circle cx="105" cy="90" r="16" fill="#102a1d" />
                <circle cx="175" cy="90" r="16" fill="#102a1d" />
                <text x="105" y="95" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">C</text>
                <text x="175" y="95" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">C</text>
                <text x="36" y="94" fontSize="12" fontWeight="700" fill="#102a1d">H</text>
                <text x="242" y="94" fontSize="12" fontWeight="700" fill="#102a1d">H</text>
                <text x="140" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9a3412">Triple enlace: 1 σ + 2 π</text>
              </g>
            )}
          </svg>
        </div>

        <div className="chem-result-card">
          <strong>{current.title}</strong>
          <p style={{ margin: '0.2rem 0 0.65rem' }}>Elige la hibridación correcta:</p>
          <div className="chip-row" style={{ marginBottom: '0.65rem' }}>
            {(['sp³', 'sp²', 'sp'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                className={`filter-chip ${picked === opt ? 'active' : ''}`}
                onClick={() => {
                  setPicked(opt);
                  if (opt === current.hybridization) setScore((s) => s + 1);
                }}
              >
                {opt}
              </button>
            ))}
          </div>
          {picked && (
            <div className="chem-feedback-pill">
              {picked === current.hybridization ? <CheckCircle2 size={15} style={{ display: 'inline', marginRight: 5 }} /> : <XCircle size={15} style={{ display: 'inline', marginRight: 5 }} />}
              <strong>{current.hybridization} ({current.angle})</strong> — {current.explanation}
            </div>
          )}
          <div style={{ marginTop: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setIdx((i) => (i + 1) % HYBRID_CASES.length);
                setPicked(null);
              }}
            >
              Siguiente estructura →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* Interactive Click-on-Atom & Click-on-Bond Organic Builder */
interface CarbonNode {
  id: number;
  branchMethyl: boolean;
  funcGroup: '' | 'OH' | 'CHO' | 'COOH' | 'NH2' | 'CONH2';
}

const ALKANE_ROOTS = ['', 'met', 'et', 'prop', 'but', 'pent', 'hex'];

const ORGANIC_STEPS = [
  {
    step: 1,
    label: '1. Cadenas C–H',
    intro: 'Empieza aquí: une carbonos (C) e hidrógenos (H). Cada carbono forma 4 enlaces. Termina en -ano (simple), -eno (doble) o -ino (triple).'
  },
  {
    step: 2,
    label: '2. Alcoholes (−OH)',
    intro: 'Cuando reemplazas un H por el grupo hidroxilo (−OH), obtienes un alcohol. Se nombra cambiando la terminación por «-ol» (ej. Etanol).'
  },
  {
    step: 3,
    label: '3. Aldehídos (−CHO)',
    intro: 'El grupo carbonilo en el extremo (−CHO) forma aldehídos, presentes en aromas vegetales y aceites esenciales. Terminan en «-al».'
  },
  {
    step: 4,
    label: '4. Ácidos Carboxílicos (−COOH)',
    intro: 'El grupo carboxilo (−COOH) une carbonilo + hidroxilo. Se nombran «Ácido ... -oico» (ej. Ácido acético) y regulan el pH de bioinsumos.'
  },
  {
    step: 5,
    label: '5. Aminas y Amidas (−NH₂ / −CONH₂)',
    intro: 'Contienen nitrógeno: las aminas (−NH₂) forman aminoácidos y las amidas (−CONH₂) forman péptidos y fertilizantes como la urea.'
  }
];

const OrganicInteractiveBuilder: React.FC = () => {
  const [mode, setMode] = useState<'chain' | 'ring' | 'benzene'>('chain');
  const [orderedStep, setOrderedStep] = useState<number>(1);
  const [chain, setChain] = useState<CarbonNode[]>([
    { id: 1, branchMethyl: false, funcGroup: '' },
    { id: 2, branchMethyl: false, funcGroup: '' },
    { id: 3, branchMethyl: false, funcGroup: '' }
  ]);
  const [bonds, setBonds] = useState<(1 | 2 | 3)[]>([1, 1]);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const selectedNode = chain[selectedIdx] || chain[0];

  const addCarbon = () => {
    if (chain.length >= 6) return;
    setChain((prev) => [...prev, { id: Date.now(), branchMethyl: false, funcGroup: '' }]);
    setBonds((prev) => [...prev, 1]);
    setSelectedIdx(chain.length);
  };

  const removeLastCarbon = () => {
    if (chain.length <= 1) return;
    setChain((prev) => prev.slice(0, -1));
    setBonds((prev) => prev.slice(0, -1));
    setSelectedIdx((i) => Math.max(0, Math.min(i, chain.length - 2)));
  };

  const toggleBondOrder = (bondIdx: number) => {
    setBonds((prev) =>
      prev.map((order, i) => (i === bondIdx ? ((order === 3 ? 1 : order + 1) as 1 | 2 | 3) : order))
    );
  };

  const updateSelected = (patch: Partial<CarbonNode>) => {
    setChain((prev) => prev.map((n, i) => (i === selectedIdx ? { ...n, ...patch } : n)));
  };

  const [ringVertex, setRingVertex] = useState<number>(0);
  const [ringGroup, setRingGroup] = useState<'' | 'OH' | 'CH3' | 'NH2' | 'COOH'>('');
  const [viewStyle, setViewStyle] = useState<'letters' | 'shapes'>('letters');
  const [agroNote, setAgroNote] = useState<string>(
    'Las cadenas carbonadas son el esqueleto de azúcares, lípidos, aminoácidos y fitohormonas.'
  );

  const selectOrderedStep = (stepNum: number) => {
    setOrderedStep(stepNum);
    setMode('chain');
    if (stepNum === 1) {
      setChain([
        { id: 1, branchMethyl: false, funcGroup: '' },
        { id: 2, branchMethyl: false, funcGroup: '' },
        { id: 3, branchMethyl: false, funcGroup: '' }
      ]);
      setBonds([1, 1]);
      setSelectedIdx(0);
      setAgroNote('Propano (C₃H₈): cadena base saturada de 3 carbonos e 8 hidrógenos.');
    } else if (stepNum === 2) {
      setChain([
        { id: 1, branchMethyl: false, funcGroup: '' },
        { id: 2, branchMethyl: false, funcGroup: 'OH' }
      ]);
      setBonds([1]);
      setSelectedIdx(1);
      setAgroNote('Etanol (C₂H₅OH): alcohol clave en fermentación agrícola y bioetanol.');
    } else if (stepNum === 3) {
      setChain([
        { id: 1, branchMethyl: false, funcGroup: '' },
        { id: 2, branchMethyl: false, funcGroup: 'CHO' }
      ]);
      setBonds([1]);
      setSelectedIdx(1);
      setAgroNote('Etanal / Aldehído: grupo −CHO presente en aromas naturales y metabolismo vegetal.');
    } else if (stepNum === 4) {
      setChain([
        { id: 1, branchMethyl: false, funcGroup: '' },
        { id: 2, branchMethyl: false, funcGroup: 'COOH' }
      ]);
      setBonds([1]);
      setSelectedIdx(1);
      setAgroNote('Ácido etanoico/acético (CH₃COOH): ácido carboxílico usado en bioinsumos y ajuste de pH.');
    } else if (stepNum === 5) {
      setChain([
        { id: 1, branchMethyl: false, funcGroup: '' },
        { id: 2, branchMethyl: false, funcGroup: 'CONH2' }
      ]);
      setBonds([1]);
      setSelectedIdx(1);
      setAgroNote('Etanamida (−CONH₂): familia de las amidas, presente en enlaces peptídicos y fertilizantes nitrogenados.');
    }
  };

  const loadPreset = (preset: 'ethylene' | 'ethanol' | 'acetic' | 'phenol' | 'benzoic') => {
    if (preset === 'ethylene') {
      setMode('chain');
      setChain([
        { id: 1, branchMethyl: false, funcGroup: '' },
        { id: 2, branchMethyl: false, funcGroup: '' }
      ]);
      setBonds([2]);
      setSelectedIdx(0);
      setAgroNote('Etileno (C₂H₄): fitohormona gaseosa que regula la maduración de frutos climatéricos (banano, tomate, aguacate).');
    } else if (preset === 'ethanol') {
      setMode('chain');
      setChain([
        { id: 1, branchMethyl: false, funcGroup: '' },
        { id: 2, branchMethyl: false, funcGroup: 'OH' }
      ]);
      setBonds([1]);
      setSelectedIdx(1);
      setAgroNote('Etanol (C₂H₅OH): alcohol de fermentación de caña de azúcar y solvente de extractos botánicos.');
    } else if (preset === 'acetic') {
      setMode('chain');
      setChain([
        { id: 1, branchMethyl: false, funcGroup: '' },
        { id: 2, branchMethyl: false, funcGroup: 'COOH' }
      ]);
      setBonds([1]);
      setSelectedIdx(1);
      setAgroNote('Ácido etanoico/acético (CH₃COOH): ácido orgánico débil usado para acidificar aguas duras y en bioinsumos.');
    } else if (preset === 'phenol') {
      setMode('benzene');
      setRingVertex(1);
      setRingGroup('OH');
      setAgroNote('Fenol (C₆H₅OH): núcleo de polifenoles, taninos y lignina que protegen la planta contra patógenos.');
    } else if (preset === 'benzoic') {
      setMode('benzene');
      setRingVertex(1);
      setRingGroup('COOH');
      setAgroNote('Ácido benzoico (C₆H₅COOH): precursor del ácido salicílico, clave en la defensa sistémica de los cultivos.');
    }
  };

  const summary = useMemo(() => {
    if (mode === 'benzene') {
      const names: Record<string, { name: string; formula: string; steps: string[] }> = {
        '': {
          name: 'Benceno (anillo aromático en panal · sp²)',
          formula: 'C₆H₆',
          steps: ['1. Esqueleto cíclico hexagonal con 3 dobles enlaces resonantes → «Benceno».', '2. Sin sustituyentes adicionales.', '3. Fórmula final: C₆H₆.']
        },
        OH: {
          name: 'Fenol (hidroxibenceno)',
          formula: 'C₆H₅OH',
          steps: ['1. Anillo aromático base → «Benceno».', '2. Grupo hidroxilo (−OH) unido al anillo → «hidroxibenceno / Fenol».', '3. Fórmula final: C₆H₅OH.']
        },
        CH3: {
          name: 'Tolueno (metilbenceno)',
          formula: 'C₇H₈',
          steps: ['1. Anillo aromático base → «Benceno».', '2. Ramificación metilo (−CH₃) en vértice → «metilbenceno / Tolueno».', '3. Fórmula final: C₇H₈.']
        },
        NH2: {
          name: 'Anilina (aminobenceno)',
          formula: 'C₆H₅NH₂',
          steps: ['1. Anillo aromático base → «Benceno».', '2. Grupo amino (−NH₂) unido al anillo → «aminobenceno / Anilina».', '3. Fórmula final: C₆H₅NH₂.']
        },
        COOH: {
          name: 'Ácido benzoico (carboxibenceno)',
          formula: 'C₆H₅COOH',
          steps: ['1. Anillo aromático base → «Benceno».', '2. Grupo carboxilo (−COOH) prioritario → «Ácido benzoico».', '3. Fórmula final: C₆H₅COOH.']
        }
      };
      return names[ringGroup] || names[''];
    }
    if (mode === 'ring') {
      const names: Record<string, { name: string; formula: string; steps: string[] }> = {
        '': {
          name: 'Ciclohexano (anillo saturado · sp³)',
          formula: 'C₆H₁₂',
          steps: ['1. Anillo cerrado de 6 carbonos → prefijo «ciclo-» + «hex».', '2. Solo enlaces simples → «-ano».', '3. Nombre: Ciclohexano.']
        },
        OH: {
          name: 'Ciclohexanol',
          formula: 'C₆H₁₁OH',
          steps: ['1. Anillo de 6 C saturado → «Ciclohexan-».', '2. Grupo alcohol (−OH) → terminación «-ol».', '3. Nombre: Ciclohexanol.']
        },
        CH3: {
          name: 'Metilciclohexano',
          formula: 'C₇H₁₄',
          steps: ['1. Anillo base de 6 C → «ciclohexano».', '2. Ramificación −CH₃ → prefijo «metil-».', '3. Nombre: Metilciclohexano.']
        },
        NH2: {
          name: 'Ciclohexanamina',
          formula: 'C₆H₁₁NH₂',
          steps: ['1. Anillo base de 6 C → «Ciclohexan-».', '2. Grupo amino (−NH₂) → «-amina».', '3. Nombre: Ciclohexanamina.']
        },
        COOH: {
          name: 'Ácido ciclohexanocarboxílico',
          formula: 'C₆H₁₁COOH',
          steps: ['1. Anillo base → «ciclohexano».', '2. Grupo −COOH unido al anillo → «Ácido ... carboxílico».', '3. Nombre: Ácido ciclohexanocarboxílico.']
        }
      };
      return names[ringGroup] || names[''];
    }
    const root = ALKANE_ROOTS[chain.length] || 'prop';
    const hasTriple = bonds.some((b) => b === 3);
    const hasDouble = bonds.some((b) => b === 2);
    const hasBranch = chain.some((n) => n.branchMethyl);
    const fg = chain.find((n) => n.funcGroup)?.funcGroup || '';

    let suffix = hasTriple ? 'ino' : hasDouble ? 'eno' : 'ano';
    let name = `${root}${suffix}`;
    if (fg === 'OH') name = `${root}anol`;
    if (fg === 'CHO') name = `${root}anal`;
    if (fg === 'COOH') name = `Ácido ${root}anoico`;
    if (fg === 'NH2') name = `${root}anamina`;
    if (fg === 'CONH2') name = `${root}anamida`;
    if (hasBranch) {
      const bPos = chain.findIndex((n) => n.branchMethyl) + 1;
      name = `${bPos}-metil${name}`;
    }

    const totalC = chain.length + chain.filter((n) => n.branchMethyl).length;
    const piBonds = bonds.reduce<number>((acc, b) => acc + (b - 1), 0);
    const hCount = Math.max(0, 2 * totalC + 2 - 2 * piBonds - (fg === 'COOH' || fg === 'CHO' ? 2 : 0) + (fg === 'NH2' ? 1 : 0));
    const formula = `C${totalC > 1 ? totalC : ''}H${hCount}${
      fg === 'OH' || fg === 'CHO' ? 'O' : fg === 'COOH' ? 'O₂' : fg === 'NH2' ? 'N' : fg === 'CONH2' ? 'NO' : ''
    }`;
    const steps = [
      `1. Cadena principal de ${chain.length} carbono(s) → raíz «${root}-».`,
      `2. Tipo de enlace: ${hasTriple ? 'triple (−ino)' : hasDouble ? 'doble (−eno)' : 'simple (−ano)'}.`,
      fg
        ? `3. Grupo funcional −${fg} define la familia principal.`
        : hasBranch
          ? `3. Ramificación −CH₃ en C${chain.findIndex((n) => n.branchMethyl) + 1}.`
          : '3. Sin grupos funcionales adicionales.'
    ];
    return { name: name.charAt(0).toUpperCase() + name.slice(1), formula, steps };
  }, [mode, chain, bonds, ringGroup]);

  const RING_VERTICES: [number, number][] = [
    [0, -54],
    [47, -27],
    [47, 27],
    [0, 54],
    [-47, 27],
    [-47, -27]
  ];

  const activeStepInfo = ORGANIC_STEPS.find((s) => s.step === orderedStep) || ORGANIC_STEPS[0];

  return (
    <div className="chem-lab-inner">
      <div className="chem-lab-head">
        <div>
          <strong>Constructor Dual: Con Letras (Fórmula) y Con Forma (Esferas 3D)</strong>
          <p>Sigue el orden del Paso 1 al 5 para dominar cadenas, alcoholes, aldehídos, ácidos carboxílicos y amidas.</p>
        </div>
        <div className="chip-row">
          <button type="button" className={`filter-chip ${viewStyle === 'letters' ? 'active' : ''}`} onClick={() => setViewStyle('letters')}>
            Ver con letras (C, H)
          </button>
          <button type="button" className={`filter-chip ${viewStyle === 'shapes' ? 'active' : ''}`} onClick={() => setViewStyle('shapes')}>
            Ver con forma (Esferas 3D)
          </button>
        </div>
      </div>

      {/* Ordered Progression Bar (Steps 1 -> 5) */}
      <div className="chem-challenge-bar" style={{ background: '#f0fdf4', borderColor: '#86efac' }}>
        <div style={{ width: '100%' }}>
          <small style={{ display: 'block', fontWeight: 700, color: '#166534', marginBottom: '0.35rem' }}>
            Ruta ordenada de aprendizaje (empieza en el 1 y avanza en orden):
          </small>
          <div className="chip-row" style={{ marginBottom: '0.45rem' }}>
            {ORGANIC_STEPS.map((st) => (
              <button
                key={st.step}
                type="button"
                className={`filter-chip ${orderedStep === st.step ? 'active' : ''}`}
                onClick={() => selectOrderedStep(st.step)}
              >
                {st.label}
              </button>
            ))}
          </div>
          <div style={{ fontSize: '0.82rem', color: '#14532d' }}>
            <strong>Introducción ({activeStepInfo.label}):</strong> {activeStepInfo.intro}
          </div>
        </div>
      </div>

      {/* Agricultural Molecule Presets */}
      <div>
        <small style={{ display: 'block', fontWeight: 700, color: 'var(--bg-forest)', marginBottom: '0.35rem' }}>
          Fórmulas clave en agronomía (clic para cargar):
        </small>
        <div className="chip-row">
          <button type="button" className="filter-chip" onClick={() => loadPreset('ethylene')}>Etileno (C₂H₄)</button>
          <button type="button" className="filter-chip" onClick={() => loadPreset('ethanol')}>Etanol (C₂H₅OH)</button>
          <button type="button" className="filter-chip" onClick={() => loadPreset('acetic')}>Ácido acético (CH₃COOH)</button>
          <button type="button" className="filter-chip" onClick={() => loadPreset('phenol')}>Fenol (C₆H₅OH)</button>
          <button type="button" className="filter-chip" onClick={() => loadPreset('benzoic')}>Ácido benzoico</button>
        </div>
      </div>

      <div className="chip-row">
        <button type="button" className={`filter-chip ${mode === 'chain' ? 'active' : ''}`} onClick={() => setMode('chain')}>
          Cadena interactiva
        </button>
        <button type="button" className={`filter-chip ${mode === 'ring' ? 'active' : ''}`} onClick={() => setMode('ring')}>
          <Hexagon size={13} style={{ marginRight: 4 }} />
          Ciclohexano
        </button>
        <button type="button" className={`filter-chip ${mode === 'benzene' ? 'active' : ''}`} onClick={() => setMode('benzene')}>
          <Hexagon size={13} style={{ marginRight: 4 }} />
          Benceno (panal)
        </button>
      </div>

      {mode === 'chain' ? (
        <div className="chip-row">
          <button type="button" className="btn btn-primary btn-sm" onClick={addCarbon} disabled={chain.length >= 6}>
            <Plus size={14} />
            Agregar Carbono
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={removeLastCarbon} disabled={chain.length <= 1}>
            <Trash2 size={14} />
            Quitar último C
          </button>
          <button
            type="button"
            className={`filter-chip ${selectedNode?.branchMethyl ? 'active' : ''}`}
            onClick={() => updateSelected({ branchMethyl: !selectedNode?.branchMethyl })}
          >
            Ramificación −CH₃ en C{selectedIdx + 1}
          </button>
          {(['', 'OH', 'CHO', 'COOH', 'NH2', 'CONH2'] as const).map((fg) => (
            <button
              key={fg || 'none'}
              type="button"
              className={`filter-chip ${selectedNode?.funcGroup === fg ? 'active' : ''}`}
              onClick={() => updateSelected({ funcGroup: fg })}
            >
              {fg ? `−${fg} en C${selectedIdx + 1}` : 'Sin grupo'}
            </button>
          ))}
        </div>
      ) : (
        <div className="chip-row">
          {(['', 'OH', 'CH3', 'NH2', 'COOH'] as const).map((rg) => (
            <button
              key={rg || 'none'}
              type="button"
              className={`filter-chip ${ringGroup === rg ? 'active' : ''}`}
              onClick={() => setRingGroup(rg)}
            >
              {rg ? `Sustituyente −${rg} en vértice ${ringVertex + 1}` : 'Anillo sin sustituyente'}
            </button>
          ))}
        </div>
      )}

      <div className="chem-two-col">
        <div className="chem-result-card" style={{ alignItems: 'center' }}>
          <svg viewBox="0 0 380 175" style={{ width: '100%', maxWidth: 420, height: 170, background: viewStyle === 'shapes' ? '#0f172a' : '#f8fafc', borderRadius: 12, border: '1px solid #cbd5e1' }}>
            <defs>
              <radialGradient id="sphereC" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <radialGradient id="sphereH" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#94a3b8" />
              </radialGradient>
              <radialGradient id="sphereO" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#fca5a5" />
                <stop offset="100%" stopColor="#dc2626" />
              </radialGradient>
            </defs>
            {mode === 'chain' ? (
              <g>
                {chain.map((node, i) => {
                  const x = 44 + i * 58;
                  const y = i % 2 === 0 ? 74 : 96;
                  const nextX = 44 + (i + 1) * 58;
                  const nextY = (i + 1) % 2 === 0 ? 74 : 96;
                  const order = bonds[i] || 1;
                  const isSelected = i === selectedIdx;
                  return (
                    <g key={node.id}>
                      {i < chain.length - 1 && (
                        <g style={{ cursor: 'pointer' }} onClick={() => toggleBondOrder(i)}>
                          <line x1={x} y1={y} x2={nextX} y2={nextY} stroke="transparent" strokeWidth="18" />
                          <line x1={x} y1={y} x2={nextX} y2={nextY} stroke={viewStyle === 'shapes' ? '#cbd5e1' : '#1f6b3e'} strokeWidth={viewStyle === 'shapes' ? 4.5 : 3.2} />
                          {order >= 2 && (
                            <line x1={x} y1={y - 6} x2={nextX} y2={nextY - 6} stroke="#eab308" strokeWidth="2.6" />
                          )}
                          {order === 3 && (
                            <line x1={x} y1={y + 6} x2={nextX} y2={nextY + 6} stroke="#eab308" strokeWidth="2.6" />
                          )}
                        </g>
                      )}
                      {viewStyle === 'shapes' && (
                        <g>
                          <line x1={x} y1={y} x2={x} y2={y - 26} stroke="#94a3b8" strokeWidth="2.2" />
                          <circle cx={x} cy={y - 30} r="7" fill="url(#sphereH)" />
                        </g>
                      )}
                      {node.branchMethyl && (
                        <g>
                          <line x1={x} y1={y} x2={x} y2={y + 42} stroke={viewStyle === 'shapes' ? '#93c5fd' : '#1e40af'} strokeWidth="2.8" />
                          {viewStyle === 'shapes' ? (
                            <circle cx={x} cy={y + 46} r="12" fill="url(#sphereC)" />
                          ) : (
                            <>
                              <rect x={x - 18} y={y + 38} width="36" height="20" rx="6" fill="#eff6ff" stroke="#3b82f6" />
                              <text x={x} y={y + 52} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e40af">CH₃</text>
                            </>
                          )}
                        </g>
                      )}
                      {node.funcGroup && (
                        <g>
                          <line x1={x} y1={y} x2={x} y2={y - 36} stroke="#ef4444" strokeWidth="2.8" />
                          {viewStyle === 'shapes' ? (
                            <circle cx={x} cy={y - 42} r="11" fill="url(#sphereO)" />
                          ) : (
                            <text x={x} y={y - 42} textAnchor="middle" fontSize="11" fontWeight="800" fill="#9a3412">
                              {node.funcGroup}
                            </text>
                          )}
                        </g>
                      )}
                      <g style={{ cursor: 'pointer' }} onClick={() => setSelectedIdx(i)}>
                        {isSelected && <circle cx={x} cy={y} r="20" fill="rgba(232,198,118,0.45)" />}
                        {viewStyle === 'shapes' ? (
                          <circle cx={x} cy={y} r="15" fill="url(#sphereC)" stroke={isSelected ? '#fbbf24' : '#475569'} strokeWidth="2" />
                        ) : (
                          <>
                            <circle cx={x} cy={y} r="15" fill={isSelected ? '#102a1d' : '#ffffff'} stroke="#1f6b3e" strokeWidth="2.5" />
                            <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={isSelected ? '#ffffff' : '#102a1d'}>
                              C{i + 1}
                            </text>
                          </>
                        )}
                      </g>
                    </g>
                  );
                })}
              </g>
            ) : (
              <g transform="translate(190,85)">
                <polygon points="0,-54 47,-27 47,27 0,54 -47,27 -47,-27" fill="none" stroke={viewStyle === 'shapes' ? '#cbd5e1' : '#1f6b3e'} strokeWidth="3.5" />
                {mode === 'benzene' && (
                  <circle cx="0" cy="0" r="28" fill="none" stroke="#eab308" strokeWidth="2.8" strokeDasharray="7 4" />
                )}
                {RING_VERTICES.map(([vx, vy], idx) => {
                  const isSel = idx === ringVertex;
                  const nx = vx * 1.45;
                  const ny = vy * 1.45;
                  return (
                    <g key={idx} style={{ cursor: 'pointer' }} onClick={() => setRingVertex(idx)}>
                      {isSel && ringGroup && (
                        <g>
                          <line x1={vx} y1={vy} x2={nx} y2={ny} stroke="#ef4444" strokeWidth="2.8" />
                          {viewStyle === 'shapes' ? (
                            <circle cx={nx} cy={ny} r="10" fill="url(#sphereO)" />
                          ) : (
                            <text x={nx * 1.15} y={ny + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#9a3412">
                              {ringGroup}
                            </text>
                          )}
                        </g>
                      )}
                      <circle
                        cx={vx}
                        cy={vy}
                        r={viewStyle === 'shapes' ? 11 : isSel ? 9 : 7}
                        fill={viewStyle === 'shapes' ? 'url(#sphereC)' : isSel ? '#c9922b' : '#102a1d'}
                        stroke={isSel ? '#fbbf24' : 'none'}
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </g>
            )}
          </svg>
          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap', marginTop: '0.45rem' }}>
            <span className="cycle-tag">{summary.formula}</span>
            <strong style={{ fontSize: '1.05rem' }}>{summary.name}</strong>
          </div>
          {viewStyle === 'shapes' && (
            <small style={{ color: 'var(--ink-muted)', marginTop: 4 }}>
              Esferas: Negro = Carbono (C) · Blanco = Hidrógeno (H) · Rojo = Oxígeno/Grupo funcional
            </small>
          )}
        </div>

        <div className="chem-result-card">
          <strong>Guía paso a paso para nombrar esta estructura</strong>
          <ul style={{ margin: '0.35rem 0', paddingLeft: '1.1rem', display: 'grid', gap: '0.3rem', fontSize: '0.85rem' }}>
            {summary.steps.map((st, idx) => (
              <li key={idx}>{st}</li>
            ))}
          </ul>
          <div className="ptable-agro-note" style={{ marginTop: '0.45rem' }}>
            <span><strong>Relación agronómica:</strong> {agroNote}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   3b. VALENCIAS + HIBRIDACIÓN VISUAL (INORGÁNICA Y ORGÁNICA)
   ========================================================= */
const VALENCE_ATOMS = [
  { symbol: 'H', name: 'Hidrógeno', valenceElectrons: 1, bonds: 1, oxidation: '+1 / -1', note: 'Forma 1 enlace para completar su dueto (2 e⁻).' },
  { symbol: 'C', name: 'Carbono', valenceElectrons: 4, bonds: 4, oxidation: '+4 / -4', note: 'Tetravalente: forma 4 enlaces (sp³, sp² o sp) para llegar a 8 e⁻.' },
  { symbol: 'N', name: 'Nitrógeno', valenceElectrons: 5, bonds: 3, oxidation: '-3 / +5', note: 'Tiene 5 e⁻ de valencia (1 par libre + 3 enlaces en NH₃ o nitratos).' },
  { symbol: 'O', name: 'Oxígeno', valenceElectrons: 6, bonds: 2, oxidation: '-2', note: 'Tiene 6 e⁻ de valencia; forma 2 enlaces en agua, alcoholes y óxidos.' },
  { symbol: 'Ca', name: 'Calcio', valenceElectrons: 2, bonds: 2, oxidation: '+2', note: 'Cede 2 electrones formando el catión Ca²⁺ en cal agrícola y suelos.' },
  { symbol: 'P', name: 'Fósforo', valenceElectrons: 5, bonds: 5, oxidation: '+5 / +3', note: '5 e⁻ de valencia; forma el ion fosfato PO₄³⁻ y enlaces de alta energía en ATP.' }
];

const ValenceAndHybridizationLab: React.FC = () => {
  const [atomSym, setAtomSym] = useState('C');
  const atom = VALENCE_ATOMS.find((a) => a.symbol === atomSym) || VALENCE_ATOMS[1];

  return (
    <div className="chem-lab-inner">
      <div className="chem-result-card">
        <div className="chem-lab-head">
          <div>
            <strong>Grados de Valencia y Electrones de Enlace (Capa Externa)</strong>
            <p>Selecciona un elemento para ver sus electrones de valencia y cuántos enlaces necesita formar.</p>
          </div>
          <div className="chip-row">
            {VALENCE_ATOMS.map((a) => (
              <button
                key={a.symbol}
                type="button"
                className={`filter-chip ${atomSym === a.symbol ? 'active' : ''}`}
                onClick={() => setAtomSym(a.symbol)}
              >
                {a.symbol} ({a.name})
              </button>
            ))}
          </div>
        </div>

        <div className="chem-two-col" style={{ marginTop: '0.65rem' }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#0f172a', borderRadius: 12, padding: '0.75rem' }}>
            <svg viewBox="0 0 180 180" style={{ width: 165, height: 165 }} role="img" aria-label={`Electrones de valencia de ${atom.name}`}>
              <circle cx="90" cy="90" r="54" fill="none" stroke="rgba(251,191,36,0.45)" strokeWidth="2" strokeDasharray="4 3" />
              <circle cx="90" cy="90" r="24" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
              <text x="90" y="95" textAnchor="middle" fontSize="16" fontWeight="800" fill="#ffffff">
                {atom.symbol}
              </text>
              {Array.from({ length: atom.valenceElectrons }, (_, i) => {
                const ang = (2 * Math.PI * i) / atom.valenceElectrons - Math.PI / 2;
                const ex = 90 + 54 * Math.cos(ang);
                const ey = 90 + 54 * Math.sin(ang);
                return <circle key={i} cx={ex} cy={ey} r="6" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.5" />;
              })}
            </svg>
          </div>
          <div style={{ display: 'grid', gap: '0.35rem', alignContent: 'center' }}>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <span className="cycle-tag">{atom.valenceElectrons} e⁻ de valencia</span>
              <span className="area-tag">Enlaces típicos: {atom.bonds}</span>
              <span className="cycle-tag">Estado oxidación: {atom.oxidation}</span>
            </div>
            <h4 style={{ margin: '0.2rem 0 0' }}>{atom.name} ({atom.symbol})</h4>
            <p style={{ margin: 0, fontSize: '0.88rem' }}>{atom.note}</p>
          </div>
        </div>
      </div>

      <HybridizationVisualGame />
    </div>
  );
};

/* =========================================================
   4. BIOQUÍMICA: SIMULADOR C3 vs C4, BIOMOLÉCULAS Y RUTAS
   ========================================================= */
const BIO_MOLECULES = [
  {
    id: 'glucose',
    name: 'Glucosa (C₆H₁₂O₆)',
    family: 'Carbohidrato · Monosacárido',
    role: 'Producto directo de la fotosíntesis y combustible celular para respiración, raíces y llenado de grano.'
  },
  {
    id: 'atp',
    name: 'ATP (Adenosín Trifosfato)',
    family: 'Nucleótido de alta energía',
    role: 'Moneda energética de la célula: impulsa la absorción activa de nutrientes en raíz y el Ciclo de Calvin.'
  },
  {
    id: 'glycine',
    name: 'Glicina / Glutamina',
    family: 'Aminoácidos (N + C)',
    role: 'Unidades base de enzimas como RuBisCO y proteínas; la glutamina transporta el nitrógeno asimilado en la savia.'
  },
  {
    id: 'oleic',
    name: 'Ácido Oleico (C₁₈H₃₄O₂)',
    family: 'Lípido · Ácido graso',
    role: 'Reserva energética en semillas oleaginosas (palma, aguacate, ajonjolí) y componente de membranas celulares.'
  }
];

const BIO_PATHWAY_QUIZ = [
  {
    prompt: '¿Qué enzima fija el CO₂ atmosférico en el Ciclo de Calvin en cultivos C₃ como el café y el frijol?',
    options: ['Amilasa', 'RuBisCO', 'Nitrogenasa', 'Catalasa'],
    correct: 1
  },
  {
    prompt: 'En la respiración celular, ¿en qué ruta metabólica se oxida el piruvato generando NADH y FADH₂ dentro de la mitocondria?',
    options: ['Ciclo de Krebs', 'Fotosistema II', 'Fermentación láctica', 'Síntesis de celulosa'],
    correct: 0
  },
  {
    prompt: '¿Por qué el maíz y la caña de azúcar (C₄) sufren menos fotorrespiración bajo calor intenso en la costa sur de Guatemala?',
    options: ['Porque no usan clorofila', 'Porque concentran CO₂ con PEP-carboxilasa antes de pasarlo a RuBisCO', 'Porque fijan N₂ atmosférico directamente', 'Porque cierran sus raíces al mediodía'],
    correct: 1
  }
];

const BiochemistryLab: React.FC = () => {
  const [temp, setTemp] = useState(25);
  const [waterStress, setWaterStress] = useState(false);
  const [bioMolId, setBioMolId] = useState('glucose');
  const [bioQuizIdx, setBioQuizIdx] = useState(0);
  const [bioPicked, setBioPicked] = useState<number | null>(null);
  const [bioScore, setBioScore] = useState(0);

  const c3Eff = Math.max(20, Math.round(92 - Math.abs(temp - 22) * 2.1 - (waterStress ? 28 : 0)));
  const c4Eff = Math.max(25, Math.round(96 - Math.abs(temp - 33) * 1.4 - (waterStress ? 10 : 0)));
  const activeBioMol = BIO_MOLECULES.find((m) => m.id === bioMolId) || BIO_MOLECULES[0];

  return (
    <div className="chem-lab-inner">
      <div className="chem-lab-head">
        <div>
          <strong>Simulador Bioquímico: RuBisCO, Fotosíntesis C₃ vs C₄ en Guatemala</strong>
          <p>Ajusta temperatura y estrés hídrico para comparar café/frijol (C₃) frente a maíz/caña (C₄).</p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <label style={{ flex: 1, minWidth: 200, fontSize: '0.85rem', fontWeight: 600 }}>
          Temperatura foliar: <strong>{temp} °C</strong>
          <input type="range" min="10" max="42" value={temp} onChange={(e) => setTemp(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
        <button type="button" className={`filter-chip ${waterStress ? 'active' : ''}`} onClick={() => setWaterStress((w) => !w)}>
          {waterStress ? 'Estomas cerrados (sequía)' : 'Riego óptimo (estomas abiertos)'}
        </button>
      </div>
      <div className="chem-ph-grid">
        <div className="chem-ph-pill is-ok">
          <span>Cultivo C₃ (Café, Frijol, Papa)</span>
          <strong>Fijación neta RuBisCO: {c3Eff}%</strong>
          <div style={{ height: 8, background: '#dcfce7', borderRadius: 99, overflow: 'hidden', marginTop: 4 }}>
            <div style={{ width: `${c3Eff}%`, height: '100%', background: '#15803d', transition: 'width 0.25s ease' }} />
          </div>
        </div>
        <div className="chem-ph-pill is-ok">
          <span>Cultivo C₄ (Maíz, Caña, Sorgo)</span>
          <strong>Fijación PEP-carboxilasa: {c4Eff}%</strong>
          <div style={{ height: 8, background: '#dcfce7', borderRadius: 99, overflow: 'hidden', marginTop: 4 }}>
            <div style={{ width: `${c4Eff}%`, height: '100%', background: '#0f766e', transition: 'width 0.25s ease' }} />
          </div>
        </div>
      </div>

      {/* Biomolecules Explorer */}
      <div className="chem-result-card">
        <strong>Explorador de Biomoléculas Clave en Cultivos</strong>
        <div className="chip-row" style={{ margin: '0.35rem 0' }}>
          {BIO_MOLECULES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`filter-chip ${bioMolId === m.id ? 'active' : ''}`}
              onClick={() => setBioMolId(m.id)}
            >
              {m.name.split('(')[0].trim()}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span className="area-tag">{activeBioMol.family}</span>
          <strong>{activeBioMol.name}</strong>
        </div>
        <p style={{ margin: '0.2rem 0 0', fontSize: '0.86rem' }}>{activeBioMol.role}</p>
      </div>

      <div className="chem-result-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <strong><Gamepad2 size={15} style={{ display: 'inline', marginRight: 5 }} />Reto de Rutas Metabólicas</strong>
          <span className="cycle-tag"><Trophy size={12} style={{ display: 'inline', marginRight: 4 }} />{bioScore} aciertos</span>
        </div>
        <p style={{ margin: '0.35rem 0 0.65rem' }}>{BIO_PATHWAY_QUIZ[bioQuizIdx].prompt}</p>
        <div className="chip-row">
          {BIO_PATHWAY_QUIZ[bioQuizIdx].options.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              className={`filter-chip ${bioPicked === idx ? 'active' : ''}`}
              onClick={() => {
                setBioPicked(idx);
                if (idx === BIO_PATHWAY_QUIZ[bioQuizIdx].correct) setBioScore((s) => s + 1);
              }}
            >
              {opt}
            </button>
          ))}
        </div>
        {bioPicked !== null && (
          <div className="chem-feedback-pill">
            {bioPicked === BIO_PATHWAY_QUIZ[bioQuizIdx].correct
              ? '¡Correcto! Dominas esta ruta metabólica.'
              : `Respuesta correcta: ${BIO_PATHWAY_QUIZ[bioQuizIdx].options[BIO_PATHWAY_QUIZ[bioQuizIdx].correct]}`}
          </div>
        )}
        <div style={{ marginTop: '0.5rem' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setBioQuizIdx((i) => (i + 1) % BIO_PATHWAY_QUIZ.length);
              setBioPicked(null);
            }}
          >
            Siguiente pregunta →
          </button>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   MODAL PRINCIPAL DE LABORATORIOS DE QUÍMICA
   ========================================================= */
export const ChemistryLabModal: React.FC<ChemistryLabModalProps> = ({ open, onClose, courseName }) => {
  const norm = courseName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const isInorganic = norm.includes('quimica inorganica');
  const isOrganic = norm.includes('quimica organica');
  const isBiochem = norm.includes('bioquimica');

  const [inorgTab, setInorgTab] = useState<'mix' | 'salts' | 'valence' | 'ph' | 'equipment' | 'ptable'>('mix');
  const [orgTab, setOrgTab] = useState<'hybrid' | 'builder' | 'equipment' | 'ptable'>('hybrid');
  const [bioTab, setBioTab] = useState<'c3c4' | 'equipment'>('c3c4');

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={`Laboratorio Interactivo de ${courseName}`} onClick={onClose}>
      <div className="modal-panel" style={{ maxWidth: 1020, width: '96%', maxHeight: '92vh', overflowY: 'auto' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', gap: '0.5rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <FlaskConical size={22} color="#1f6b3e" />
            <div>
              <h3 style={{ margin: 0 }}>Laboratorio Interactivo · {courseName}</h3>
              <small style={{ color: 'var(--ink-secondary)' }}>Experimenta con reacciones, estructuras, instrumentos y seguridad</small>
            </div>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            <X size={15} />
            Cerrar
          </button>
        </div>

        {isInorganic && (
          <>
            <div className="chip-row" style={{ marginBottom: '1rem' }}>
              <button type="button" className={`filter-chip ${inorgTab === 'mix' ? 'active' : ''}`} onClick={() => setInorgTab('mix')}>
                <Beaker size={14} style={{ marginRight: 5 }} />
                Mezclas y Reacciones (Mouse)
              </button>
              <button type="button" className={`filter-chip ${inorgTab === 'salts' ? 'active' : ''}`} onClick={() => setInorgTab('salts')}>
                <Sparkles size={14} style={{ marginRight: 5 }} />
                Constructor de Sales
              </button>
              <button type="button" className={`filter-chip ${inorgTab === 'valence' ? 'active' : ''}`} onClick={() => setInorgTab('valence')}>
                Valencias e Hibridación (sp, sp², sp³)
              </button>
              <button type="button" className={`filter-chip ${inorgTab === 'ph' ? 'active' : ''}`} onClick={() => setInorgTab('ph')}>
                Simulador de pH y Encalado
              </button>
              <button type="button" className={`filter-chip ${inorgTab === 'equipment' ? 'active' : ''}`} onClick={() => setInorgTab('equipment')}>
                Material y Reglas de Lab
              </button>
              <button type="button" className={`filter-chip ${inorgTab === 'ptable' ? 'active' : ''}`} onClick={() => setInorgTab('ptable')}>
                <Atom size={14} style={{ marginRight: 5 }} />
                Tabla Periódica
              </button>
            </div>
            {inorgTab === 'mix' && <RealisticMixtureLab />}
            {inorgTab === 'salts' && <InorganicSaltBuilder />}
            {inorgTab === 'valence' && <ValenceAndHybridizationLab />}
            {inorgTab === 'ph' && <PhSimulator />}
            {inorgTab === 'equipment' && <LabEquipmentGuide />}
            {inorgTab === 'ptable' && <PeriodicTableWidget compact />}
          </>
        )}

        {isOrganic && (
          <>
            <div className="chip-row" style={{ marginBottom: '1rem' }}>
              <button type="button" className={`filter-chip ${orgTab === 'hybrid' ? 'active' : ''}`} onClick={() => setOrgTab('hybrid')}>
                <Sparkles size={14} style={{ marginRight: 5 }} />
                Hibridación sp³, sp², sp
              </button>
              <button type="button" className={`filter-chip ${orgTab === 'builder' ? 'active' : ''}`} onClick={() => setOrgTab('builder')}>
                <Hexagon size={14} style={{ marginRight: 5 }} />
                Constructor de Cadenas y Anillos
              </button>
              <button type="button" className={`filter-chip ${orgTab === 'equipment' ? 'active' : ''}`} onClick={() => setOrgTab('equipment')}>
                Material y Reglas de Lab
              </button>
              <button type="button" className={`filter-chip ${orgTab === 'ptable' ? 'active' : ''}`} onClick={() => setOrgTab('ptable')}>
                <Atom size={14} style={{ marginRight: 5 }} />
                Tabla Periódica
              </button>
            </div>
            {orgTab === 'hybrid' && <HybridizationVisualGame />}
            {orgTab === 'builder' && <OrganicInteractiveBuilder />}
            {orgTab === 'equipment' && <LabEquipmentGuide />}
            {orgTab === 'ptable' && <PeriodicTableWidget compact />}
          </>
        )}

        {isBiochem && (
          <>
            <div className="chip-row" style={{ marginBottom: '1rem' }}>
              <button type="button" className={`filter-chip ${bioTab === 'c3c4' ? 'active' : ''}`} onClick={() => setBioTab('c3c4')}>
                Simulador RuBisCO, Biomoléculas y Rutas
              </button>
              <button type="button" className={`filter-chip ${bioTab === 'equipment' ? 'active' : ''}`} onClick={() => setBioTab('equipment')}>
                Material y Reglas de Lab
              </button>
            </div>
            {bioTab === 'c3c4' && <BiochemistryLab />}
            {bioTab === 'equipment' && <LabEquipmentGuide />}
          </>
        )}
      </div>
    </div>
  );
};
