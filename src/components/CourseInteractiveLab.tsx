import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Bug,
  Calculator,
  Compass,
  Droplets,
  Microscope,
  RotateCcw,
  Sparkles,
  X
} from 'lucide-react';

export type CourseLabKind = 'math' | 'biology' | 'agronomy' | 'entomology' | 'cad' | 'communication' | 'leadership';

export function detectCourseLabKind(courseName: string): CourseLabKind | null {
  const low = (courseName || '').toLowerCase();
  if (low.includes('álgebra') || low.includes('algebra') || low.includes('cálculo') || low.includes('calculo') || low.includes('estadística') || low.includes('estadistica') || low.includes('física') || low.includes('fisica')) {
    return 'math';
  }
  if (low.includes('biología') || low.includes('biologia') || low.includes('anatomía') || low.includes('anatomia') || low.includes('botánica') || low.includes('botanica')) {
    return 'biology';
  }
  if (low.includes('entomología') || low.includes('entomologia') || low.includes('sanidad') || low.includes('malezas')) {
    return 'entomology';
  }
  if (low.includes('dibujo') || low.includes('cad') || low.includes('topografía') || low.includes('topografia')) {
    return 'cad';
  }
  if (low.includes('comunicación') || low.includes('comunicacion') || low.includes('redacción') || low.includes('tesis')) {
    return 'communication';
  }
  if (low.includes('desarrollo humano') || low.includes('administración') || low.includes('administracion') || low.includes('proyectos') || low.includes('comercio')) {
    return 'leadership';
  }
  if (low.includes('prácticas') || low.includes('practicas') || low.includes('suelos') || low.includes('riego') || low.includes('hortalizas') || low.includes('café') || low.includes('cafe') || low.includes('extensivos')) {
    return 'agronomy';
  }
  return null;
}

const LAB_META: Record<CourseLabKind, { title: string; subtitle: string; buttonLabel: string }> = {
  math: {
    title: 'Simulador Cuantitativo y Optimización',
    subtitle: 'Ajusta parámetros en tiempo real, visualiza la curva de respuesta y calcula el óptimo agronómico.',
    buttonLabel: 'Simulador Matemático'
  },
  biology: {
    title: 'Laboratorio Virtual de Célula y Ósmosis',
    subtitle: 'Explora el flujo de agua en la célula vegetal según el potencial hídrico del suelo.',
    buttonLabel: 'Simulador Celular'
  },
  agronomy: {
    title: 'Simulador de Balance Hídrico y Riego',
    subtitle: 'Calcula evapotranspiración del cultivo (ETc = ETo × Kc) y lámina bruta según eficiencia de riego.',
    buttonLabel: 'Simulador de Riego'
  },
  entomology: {
    title: 'Simulador de Muestreo en "W" y MIP',
    subtitle: 'Evalúa 5 estaciones de campo, calcula incidencia (%) y decide según el umbral de acción.',
    buttonLabel: 'Simulador de Muestreo'
  },
  cad: {
    title: 'Constructor Parcelario CAD por Coordenadas',
    subtitle: 'Edita vértices (X, Y) en metros y calcula el área exacta en m², hectáreas y manzanas de Guatemala.',
    buttonLabel: 'Plano CAD Interactivo'
  },
  communication: {
    title: 'Laboratorio de Estructura IMRyD y Unidades SI',
    subtitle: 'Ordena secciones de un artículo científico agronómico y verifica la notación correcta del Sistema Internacional.',
    buttonLabel: 'Taller IMRyD y SI'
  },
  leadership: {
    title: 'Simulador de Presupuesto y Punto de Equilibrio',
    subtitle: 'Evalúa costos, rendimiento por manzana, relación beneficio/costo y toma de decisiones en finca.',
    buttonLabel: 'Simulador de Gestión'
  }
};

/* 1. Math & Calculus Optimizer */
const MathOptimizerLab: React.FC = () => {
  const [a, setA] = useState(-0.18);
  const [b, setB] = useState(42);
  const [c, setC] = useState(2100);

  const xOpt = useMemo(() => (a < 0 ? Math.max(0, -b / (2 * a)) : 0), [a, b]);
  const yOpt = useMemo(() => a * xOpt * xOpt + b * xOpt + c, [a, b, c, xOpt]);

  const points = useMemo(() => {
    const maxX = Math.max(200, Math.ceil(xOpt * 1.6));
    const pts: Array<{ x: number; y: number }> = [];
    for (let i = 0; i <= 24; i++) {
      const x = (maxX * i) / 24;
      pts.push({ x, y: a * x * x + b * x + c });
    }
    return { pts, maxX };
  }, [a, b, c, xOpt]);

  const minY = Math.min(...points.pts.map((p) => p.y), c);
  const maxY = Math.max(...points.pts.map((p) => p.y), yOpt + 200);
  const spanY = Math.max(100, maxY - minY);

  const polyPoints = points.pts
    .map((p) => {
      const sx = 36 + (p.x / points.maxX) * 280;
      const sy = 155 - ((p.y - minY) / spanY) * 125;
      return `${sx.toFixed(1)},${sy.toFixed(1)}`;
    })
    .join(' ');

  const optSx = 36 + (xOpt / points.maxX) * 280;
  const optSy = 155 - ((yOpt - minY) / spanY) * 125;

  return (
    <div className="course-sim-grid">
      <div className="course-sim-controls">
        <h4>Función de rendimiento: Y(x) = ax² + bx + c</h4>
        <label className="sim-slider-row">
          <span>Coeficiente cuadrático a (rendimiento decreciente): <strong>{a.toFixed(2)}</strong></span>
          <input type="range" min="-0.35" max="-0.05" step="0.01" value={a} onChange={(e) => setA(Number(e.target.value))} />
        </label>
        <label className="sim-slider-row">
          <span>Respuesta inicial b (kg grano / kg N): <strong>{b}</strong></span>
          <input type="range" min="15" max="70" step="1" value={b} onChange={(e) => setB(Number(e.target.value))} />
        </label>
        <label className="sim-slider-row">
          <span>Rendimiento base sin fertilización c (kg/ha): <strong>{c}</strong></span>
          <input type="range" min="1200" max="3500" step="100" value={c} onChange={(e) => setC(Number(e.target.value))} />
        </label>
        <div className="sim-kpi-box">
          <div><small>Dosis óptima (Y&apos;(x) = 0)</small><strong>{xOpt.toFixed(1)} kg N/ha</strong></div>
          <div><small>Rendimiento máximo</small><strong>{yOpt.toFixed(0)} kg/ha</strong></div>
        </div>
      </div>
      <div className="course-sim-canvas-card">
        <svg viewBox="0 0 340 185" className="course-sim-svg" role="img" aria-label="Curva cuadrática de rendimiento">
          <line x1="36" y1="20" x2="36" y2="155" stroke="#9fb1a3" strokeWidth="1.5" />
          <line x1="36" y1="155" x2="320" y2="155" stroke="#9fb1a3" strokeWidth="1.5" />
          <polyline fill="none" stroke="#1f6b45" strokeWidth="3" points={polyPoints} />
          <line x1={optSx} y1={optSy} x2={optSx} y2="155" stroke="#b85628" strokeDasharray="4 3" strokeWidth="1.5" />
          <circle cx={optSx} cy={optSy} r="5.5" fill="#b85628" stroke="#fff" strokeWidth="1.5" />
          <text x={Math.min(230, Math.max(44, optSx - 32))} y={Math.max(18, optSy - 10)} fontSize="10.5" fontWeight="700" fill="#b85628">
            Máx ({xOpt.toFixed(0)}, {yOpt.toFixed(0)})
          </text>
        </svg>
        <p className="sim-caption">Derivada: Y&apos;(x) = {(2 * a).toFixed(2)}x + {b} = 0 ⇒ x* = −b / (2a) = {xOpt.toFixed(1)} kg/ha.</p>
      </div>
    </div>
  );
};

/* 2. Biology & Anatomy Osmosis Simulator */
const BiologyOsmosisLab: React.FC = () => {
  const [medium, setMedium] = useState<'hypo' | 'iso' | 'hyper'>('hypo');
  const states = {
    hypo: {
      label: 'Medio Hipotónico (Riego óptimo)',
      vacuoleR: 46,
      flow: 'Entrada neta de H₂O hacia la vacuola',
      pressure: 'Alta turgencia (estomas abiertos)',
      color: '#2e8b57',
      advice: 'La pared celular resiste la presión osmótica sin estallar; la planta mantiene fotosíntesis activa.'
    },
    iso: {
      label: 'Medio Isotónico (Equilibrio)',
      vacuoleR: 34,
      flow: 'Flujo neto = 0 (entrada = salida)',
      pressure: 'Flacidez inicial',
      color: '#c98a2c',
      advice: 'La célula pierde rigidez mecánica; conviene programar riego antes de llegar al punto de marchitez.'
    },
    hyper: {
      label: 'Medio Hipertónico (Exceso de sales / sequía)',
      vacuoleR: 21,
      flow: 'Salida de H₂O desde la vacuola al suelo',
      pressure: 'Plasmólisis (membrana se despega)',
      color: '#b84228',
      advice: 'Ocurre por exceso de fertilizante soluble o salinidad en el agua de riego; aplica lavado con agua limpia.'
    }
  };
  const cur = states[medium];

  return (
    <div className="course-sim-grid">
      <div className="course-sim-controls">
        <h4>Selecciona la concentración externa del suelo</h4>
        <div className="sim-pill-group">
          <button type="button" className={`sim-pill ${medium === 'hypo' ? 'is-active' : ''}`} onClick={() => setMedium('hypo')}>Hipotónico (Baja salinidad)</button>
          <button type="button" className={`sim-pill ${medium === 'iso' ? 'is-active' : ''}`} onClick={() => setMedium('iso')}>Isotónico (Equilibrio)</button>
          <button type="button" className={`sim-pill ${medium === 'hyper' ? 'is-active' : ''}`} onClick={() => setMedium('hyper')}>Hipertónico (Salino)</button>
        </div>
        <div className="sim-kpi-box">
          <div><small>Estado celular</small><strong>{cur.pressure}</strong></div>
          <div><small>Dirección del agua</small><strong>{cur.flow}</strong></div>
        </div>
        <p className="sim-caption">{cur.advice}</p>
      </div>
      <div className="course-sim-canvas-card">
        <svg viewBox="0 0 280 185" className="course-sim-svg" role="img" aria-label="Célula vegetal en ósmosis">
          <rect x="40" y="22" width="200" height="140" rx="22" fill="#e6f0e8" stroke="#173526" strokeWidth="6" />
          <rect
            x={medium === 'hyper' ? 58 : 48}
            y={medium === 'hyper' ? 38 : 30}
            width={medium === 'hyper' ? 164 : 184}
            height={medium === 'hyper' ? 108 : 124}
            rx="16"
            fill="#f7fbf7"
            stroke={cur.color}
            strokeWidth="2.5"
            strokeDasharray={medium === 'hyper' ? '5 3' : 'none'}
          />
          <circle cx="140" cy="92" r={cur.vacuoleR} fill={cur.color} fillOpacity="0.28" stroke={cur.color} strokeWidth="2.5" />
          <circle cx="88" cy="64" r="10" fill="#5d4b8c" />
          <text x="140" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#173526">Vacuola</text>
          <text x="140" y="176" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#434e40">{cur.label}</text>
        </svg>
      </div>
    </div>
  );
};

/* 3. Agronomy Irrigation Balance Simulator */
const AgronomyIrrigationLab: React.FC = () => {
  const CROPS: Record<string, { label: string; kc: Record<string, number> }> = {
    maiz: { label: 'Maíz (Zea mays)', kc: { Inicial: 0.4, Desarrollo: 0.85, Floración: 1.2, Madurez: 0.65 } },
    tomate: { label: 'Tomate (Solanum lycopersicum)', kc: { Inicial: 0.6, Desarrollo: 0.9, Floración: 1.15, Madurez: 0.8 } },
    cafe: { label: 'Café (Coffea arabica)', kc: { Inicial: 0.9, Desarrollo: 1.0, Floración: 1.05, Madurez: 0.95 } },
    frijol: { label: 'Frijol (Phaseolus vulgaris)', kc: { Inicial: 0.4, Desarrollo: 0.75, Floración: 1.15, Madurez: 0.45 } }
  };
  const [cropKey, setCropKey] = useState('tomate');
  const [stage, setStage] = useState('Floración');
  const [eto, setEto] = useState(4.5);
  const [eff, setEff] = useState(90);

  const kc = CROPS[cropKey].kc[stage];
  const etc = eto * kc;
  const grossMm = etc / (eff / 100);
  const litersPerHa = grossMm * 10000;

  return (
    <div className="course-sim-grid">
      <div className="course-sim-controls">
        <h4>Parámetros de Evapotranspiración (ETc = ETo × Kc)</h4>
        <div className="sim-pill-group">
          {Object.entries(CROPS).map(([k, v]) => (
            <button key={k} type="button" className={`sim-pill ${cropKey === k ? 'is-active' : ''}`} onClick={() => setCropKey(k)}>{v.label}</button>
          ))}
        </div>
        <div className="sim-pill-group">
          {['Inicial', 'Desarrollo', 'Floración', 'Madurez'].map((st) => (
            <button key={st} type="button" className={`sim-pill ${stage === st ? 'is-active' : ''}`} onClick={() => setStage(st)}>{st}</button>
          ))}
        </div>
        <label className="sim-slider-row">
          <span>ETo de referencia (mm/día): <strong>{eto.toFixed(1)} mm</strong></span>
          <input type="range" min="2.0" max="7.5" step="0.1" value={eto} onChange={(e) => setEto(Number(e.target.value))} />
        </label>
        <label className="sim-slider-row">
          <span>Eficiencia del sistema (Goteo ~90%, Gravedad ~55%): <strong>{eff}%</strong></span>
          <input type="range" min="50" max="95" step="5" value={eff} onChange={(e) => setEff(Number(e.target.value))} />
        </label>
      </div>
      <div className="course-sim-canvas-card">
        <div className="sim-kpi-box">
          <div><small>Coeficiente Kc</small><strong>{kc.toFixed(2)}</strong></div>
          <div><small>Demanda neta (ETc)</small><strong>{etc.toFixed(2)} mm/día</strong></div>
          <div><small>Lámina bruta requerida</small><strong>{grossMm.toFixed(2)} mm/día</strong></div>
          <div><small>Volumen diario por hectárea</small><strong>{Math.round(litersPerHa).toLocaleString('es-GT')} L/ha</strong></div>
        </div>
        <p className="sim-caption">1 mm de lámina equivale exactamente a 10,000 litros (10 m³) por hectárea.</p>
      </div>
    </div>
  );
};

/* 4. Entomology W-Sampling Simulator */
const EntomologySamplingLab: React.FC = () => {
  const [counts, setCounts] = useState([2, 1, 4, 2, 1]);
  const [beneficials, setBeneficials] = useState([1, 2, 1, 1, 2]);
  const threshold = 15;
  const totalInfested = counts.reduce((a, b) => a + b, 0);
  const incidence = (totalInfested / 25) * 100;
  const totalBen = beneficials.reduce((a, b) => a + b, 0);

  return (
    <div className="course-sim-grid">
      <div className="course-sim-controls">
        <h4>Recorrido en "W" (5 estaciones × 5 plantas = 25 plantas)</h4>
        <p className="sim-caption">Haz clic en cada estación para simular el conteo de plantas con plaga:</p>
        <div className="sim-w-grid">
          {counts.map((c, idx) => (
            <button
              key={idx}
              type="button"
              className="sim-station-btn"
              onClick={() => {
                setCounts((prev) => prev.map((v, i) => (i === idx ? (v + 1) % 6 : v)));
              }}
            >
              <strong>Estación {idx + 1}</strong>
              <span>{c} / 5 con plaga</span>
              <small>{beneficials[idx]} benéficos</small>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            setCounts([1, 0, 1, 1, 0]);
            setBeneficials([2, 2, 1, 2, 2]);
          }}
        >
          <RotateCcw size={14} /> Reiniciar parcela sana
        </button>
      </div>
      <div className="course-sim-canvas-card">
        <div className="sim-kpi-box">
          <div><small>Incidencia en lote</small><strong>{incidence.toFixed(0)}% ({totalInfested}/25)</strong></div>
          <div><small>Enemigos naturales</small><strong>{totalBen} individuos</strong></div>
        </div>
        <div className={`sim-decision-banner ${incidence >= threshold ? 'is-alert' : 'is-safe'}`}>
          {incidence >= threshold
            ? `Supera el umbral (${threshold}%): aplicar control selectivo o liberación biológica dirigida.`
            : `Bajo el umbral (${threshold}%): mantener monitoreo semanal y proteger enemigos naturales.`}
        </div>
      </div>
    </div>
  );
};

/* 5. CAD Parcel Coordinates Simulator */
const CadPolygonLab: React.FC = () => {
  const [pts, setPts] = useState([
    { x: 0, y: 0 },
    { x: 120, y: 0 },
    { x: 110, y: 85 },
    { x: 10, y: 95 }
  ]);

  const areaM2 = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < pts.length; i++) {
      const j = (i + 1) % pts.length;
      sum += pts[i].x * pts[j].y - pts[j].x * pts[i].y;
    }
    return Math.abs(sum) / 2;
  }, [pts]);

  const ha = areaM2 / 10000;
  const mz = areaM2 / 6987.4;

  const maxCoord = Math.max(140, ...pts.flatMap((p) => [p.x, p.y]));
  const svgPts = pts
    .map((p) => `${(30 + (p.x / maxCoord) * 240).toFixed(1)},${(155 - (p.y / maxCoord) * 130).toFixed(1)}`)
    .join(' ');

  return (
    <div className="course-sim-grid">
      <div className="course-sim-controls">
        <h4>Vértices de la parcela en metros (X, Y)</h4>
        <div className="sim-coords-list">
          {pts.map((pt, idx) => (
            <div key={idx} className="sim-coord-row">
              <strong>P{idx + 1}</strong>
              <label>
                X:
                <input
                  type="number"
                  value={pt.x}
                  onChange={(e) => setPts((prev) => prev.map((p, i) => (i === idx ? { ...p, x: Number(e.target.value) || 0 } : p)))}
                />
              </label>
              <label>
                Y:
                <input
                  type="number"
                  value={pt.y}
                  onChange={(e) => setPts((prev) => prev.map((p, i) => (i === idx ? { ...p, y: Number(e.target.value) || 0 } : p)))}
                />
              </label>
            </div>
          ))}
        </div>
        <div className="sim-kpi-box">
          <div><small>Área exacta (Gauss)</small><strong>{areaM2.toFixed(1)} m²</strong></div>
          <div><small>Hectáreas / Manzanas</small><strong>{ha.toFixed(3)} ha · {mz.toFixed(3)} mz</strong></div>
        </div>
      </div>
      <div className="course-sim-canvas-card">
        <svg viewBox="0 0 300 180" className="course-sim-svg" role="img" aria-label="Polígono parcelario CAD">
          <polygon points={svgPts} fill="#d7eadc" stroke="#173526" strokeWidth="2.5" />
          {pts.map((p, i) => {
            const cx = 30 + (p.x / maxCoord) * 240;
            const cy = 155 - (p.y / maxCoord) * 130;
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r="4.5" fill="#b85628" />
                <text x={cx + 6} y={cy - 4} fontSize="10" fontWeight="700" fill="#173526">P{i + 1}</text>
              </g>
            );
          })}
        </svg>
        <p className="sim-caption">1 manzana en Guatemala = 10,000 varas² = 6,987.4 m².</p>
      </div>
    </div>
  );
};

/* 6. Scientific Communication IMRyD + SI Validator */
const CommunicationImrydLab: React.FC = () => {
  const [selectedSection, setSelectedSection] = useState<'I' | 'M' | 'R' | 'D'>('I');
  const sections = {
    I: {
      title: 'Introducción (I)',
      purpose: 'Plantea el problema agronómico, los antecedentes con citas APA y el objetivo o hipótesis.',
      example: '«La roya del café reduce hasta un 35 % el rendimiento en altitud media; se evaluó el efecto de tres láminas de riego sobre la severidad.»'
    },
    M: {
      title: 'Materiales y Métodos (M)',
      purpose: 'Describe ubicación, diseño experimental (DCA/DBCA), tratamientos y variables en unidades SI exactas.',
      example: '«Parcelas de 25 m² en Chimaltenango (1,780 m s. n. m.), dosis de 120 kg/ha de N y 4 repeticiones por bloque.»'
    },
    R: {
      title: 'Resultados (R)',
      purpose: 'Presenta datos objetivos, medias, p-valores y figuras sin interpretaciones subjetivas.',
      example: '«El tratamiento T2 alcanzó 6,420 kg/ha con diferencia significativa respecto al testigo (p = 0.014, CV = 8.2 %).»'
    },
    D: {
      title: 'Discusión y Conclusiones (D)',
      purpose: 'Contrasta los hallazgos con literatura previa, explica el porqué biológico y formula recomendaciones.',
      example: '«El fraccionamiento del N mejoró la eficiencia de uso al coincidir con el llenado de grano, respaldando lo reportado por Pérez (2023).»'
    }
  };
  const cur = sections[selectedSection];

  return (
    <div className="course-sim-grid">
      <div className="course-sim-controls">
        <h4>Estructura estándar IMRyD de un informe técnico</h4>
        <div className="sim-pill-group">
          {(['I', 'M', 'R', 'D'] as const).map((k) => (
            <button key={k} type="button" className={`sim-pill ${selectedSection === k ? 'is-active' : ''}`} onClick={() => setSelectedSection(k)}>
              {sections[k].title}
            </button>
          ))}
        </div>
        <div className="sim-kpi-box">
          <div><small>Función de la sección</small><strong>{cur.purpose}</strong></div>
        </div>
      </div>
      <div className="course-sim-canvas-card">
        <div className="sim-decision-banner is-safe">
          <strong>Ejemplo redactado con normas SI:</strong>
          <p style={{ margin: '0.4rem 0 0' }}>{cur.example}</p>
        </div>
        <p className="sim-caption">Regla SI: usa «kg/ha», «mL», «°C» y «m s. n. m.» sin punto final en los símbolos.</p>
      </div>
    </div>
  );
};

/* 7. Human Development & Farm Budget Break-even Simulator */
const LeadershipBudgetLab: React.FC = () => {
  const [fixedCost, setFixedCost] = useState(4500);
  const [varCost, setVarCost] = useState(6500);
  const [yieldQq, setYieldQq] = useState(95);
  const [priceQ, setPriceQ] = useState(165);

  const totalCost = fixedCost + varCost;
  const grossIncome = yieldQq * priceQ;
  const netProfit = grossIncome - totalCost;
  const bcRatio = totalCost > 0 ? grossIncome / totalCost : 0;
  const breakEvenQq = priceQ > 0 ? totalCost / priceQ : 0;

  return (
    <div className="course-sim-grid">
      <div className="course-sim-controls">
        <h4>Planificación financiera por manzana (Q / mz)</h4>
        <label className="sim-slider-row">
          <span>Costos fijos (arrendamiento, equipo): <strong>Q {fixedCost.toLocaleString('es-GT')}</strong></span>
          <input type="range" min="1500" max="10000" step="500" value={fixedCost} onChange={(e) => setFixedCost(Number(e.target.value))} />
        </label>
        <label className="sim-slider-row">
          <span>Costos variables (semilla, fertilizante, jornales): <strong>Q {varCost.toLocaleString('es-GT')}</strong></span>
          <input type="range" min="2500" max="14000" step="500" value={varCost} onChange={(e) => setVarCost(Number(e.target.value))} />
        </label>
        <label className="sim-slider-row">
          <span>Rendimiento esperado (qq/mz): <strong>{yieldQq} qq</strong></span>
          <input type="range" min="30" max="160" step="5" value={yieldQq} onChange={(e) => setYieldQq(Number(e.target.value))} />
        </label>
        <label className="sim-slider-row">
          <span>Precio de venta (Q/qq): <strong>Q {priceQ}</strong></span>
          <input type="range" min="80" max="280" step="5" value={priceQ} onChange={(e) => setPriceQ(Number(e.target.value))} />
        </label>
      </div>
      <div className="course-sim-canvas-card">
        <div className="sim-kpi-box">
          <div><small>Ingreso bruto</small><strong>Q {grossIncome.toLocaleString('es-GT')}</strong></div>
          <div><small>Costo total</small><strong>Q {totalCost.toLocaleString('es-GT')}</strong></div>
          <div><small>Margen neto</small><strong>Q {netProfit.toLocaleString('es-GT')}</strong></div>
          <div><small>Relación B/C · Equilibrio</small><strong>{bcRatio.toFixed(2)} · {breakEvenQq.toFixed(1)} qq</strong></div>
        </div>
        <div className={`sim-decision-banner ${netProfit >= 0 ? 'is-safe' : 'is-alert'}`}>
          {netProfit >= 0
            ? `Proyecto viable (B/C = ${bcRatio.toFixed(2)}): cubres costos a partir de ${breakEvenQq.toFixed(1)} qq/mz.`
            : `Pérdida proyectada: necesitas superar ${breakEvenQq.toFixed(1)} qq/mz o reducir costos variables.`}
        </div>
      </div>
    </div>
  );
};

interface CourseInteractiveLabModalProps {
  open: boolean;
  onClose: () => void;
  kind: CourseLabKind;
  courseName: string;
}

export const CourseInteractiveLabModal: React.FC<CourseInteractiveLabModalProps> = ({
  open,
  onClose,
  kind,
  courseName
}) => {
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  const meta = LAB_META[kind];

  const Icon =
    kind === 'math'
      ? Calculator
      : kind === 'biology'
        ? Microscope
        : kind === 'agronomy'
          ? Droplets
          : kind === 'entomology'
            ? Bug
            : kind === 'communication'
              ? BookOpen
              : kind === 'leadership'
                ? Briefcase
                : Compass;

  return (
    <div
      className="chem-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="chem-modal-panel">
        <header className="chem-modal-header">
          <div>
            <span className="chem-modal-kicker">
              <Sparkles size={13} /> Laboratorio Interactivo · {courseName}
            </span>
            <h3>
              <Icon size={18} /> {meta.title}
            </h3>
            <p>{meta.subtitle}</p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            <X size={15} /> Cerrar
          </button>
        </header>
        <div className="chem-modal-body">
          {kind === 'math' && <MathOptimizerLab />}
          {kind === 'biology' && <BiologyOsmosisLab />}
          {kind === 'agronomy' && <AgronomyIrrigationLab />}
          {kind === 'entomology' && <EntomologySamplingLab />}
          {kind === 'cad' && <CadPolygonLab />}
          {kind === 'communication' && <CommunicationImrydLab />}
          {kind === 'leadership' && <LeadershipBudgetLab />}
        </div>
      </div>
    </div>
  );
};

export function getCourseLabButtonLabel(kind: CourseLabKind): string {
  return LAB_META[kind].buttonLabel;
}
