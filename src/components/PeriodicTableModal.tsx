import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Atom, Search, Sprout, X } from 'lucide-react';

export interface ChemElement {
  z: number;
  symbol: string;
  name: string;
  mass: string;
  group: number;
  period: number;
  category: 'no-metal' | 'metal-alcalino' | 'alcalinoterreo' | 'transicion' | 'metaloide' | 'halogeno' | 'gas-noble' | 'otro-metal';
  valences: string;
  essentialNutrient?: 'Macro primario' | 'Macro secundario' | 'Micronutriente' | 'Estructural';
  description: string;
  agronomyRole: string;
}

export const PERIODIC_ELEMENTS: ChemElement[] = [
  { z: 1, symbol: 'H', name: 'Hidrógeno', mass: '1.008', group: 1, period: 1, category: 'no-metal', valences: '+1, -1', essentialNutrient: 'Estructural', description: 'Elemento más ligero y abundante del universo; forma parte del agua y toda molécula orgánica.', agronomyRole: 'Determina el pH del suelo (concentración de H⁺) y forma agua y carbohidratos.' },
  { z: 2, symbol: 'He', name: 'Helio', mass: '4.003', group: 18, period: 1, category: 'gas-noble', valences: '0', description: 'Gas noble inerte con capa electrónica completa.', agronomyRole: 'No participa en nutrición vegetal; se usa como gas portador en cromatografía de suelos.' },
  { z: 3, symbol: 'Li', name: 'Litio', mass: '6.94', group: 1, period: 2, category: 'metal-alcalino', valences: '+1', description: 'Metal alcalino blando muy reactivo.', agronomyRole: 'No es esencial; en concentraciones altas puede ser tóxico para cítricos.' },
  { z: 4, symbol: 'Be', name: 'Berilio', mass: '9.012', group: 2, period: 2, category: 'alcalinoterreo', valences: '+2', description: 'Metal alcalinotérreo ligero de alta rigidez.', agronomyRole: 'Sin función biológica en plantas; tóxico en suelos contaminados.' },
  { z: 5, symbol: 'B', name: 'Boro', mass: '10.81', group: 13, period: 2, category: 'metaloide', valences: '+3', essentialNutrient: 'Micronutriente', description: 'Metaloide trivalente clave en enlaces con azúcares.', agronomyRole: 'Indispensable en floración, viabilidad del polen, cuajado de frutos y pared celular.' },
  { z: 6, symbol: 'C', name: 'Carbono', mass: '12.01', group: 14, period: 2, category: 'no-metal', valences: '+4, -4, +2', essentialNutrient: 'Estructural', description: 'Base de la química orgánica gracias a su tetravalencia y capacidad de formar cadenas y anillos.', agronomyRole: 'Constituye ~45 % de la biomasa seca vegetal y es el eje de la materia orgánica del suelo.' },
  { z: 7, symbol: 'N', name: 'Nitrógeno', mass: '14.01', group: 15, period: 2, category: 'no-metal', valences: '-3, +3, +5', essentialNutrient: 'Macro primario', description: 'No metal esencial que forma aminas, nitratos y amonio.', agronomyRole: 'Motor del crecimiento vegetativo, clorofila, aminoácidos y proteínas (absorbido como NO₃⁻ y NH₄⁺).' },
  { z: 8, symbol: 'O', name: 'Oxígeno', mass: '16.00', group: 16, period: 2, category: 'no-metal', valences: '-2', essentialNutrient: 'Estructural', description: 'Elemento electronegativo indispensable para la respiración aeróbica.', agronomyRole: 'Necesario en poros del suelo para respiración radical y absorción activa de nutrientes.' },
  { z: 9, symbol: 'F', name: 'Flúor', mass: '19.00', group: 17, period: 2, category: 'halogeno', valences: '-1', description: 'Halógeno más electronegativo y reactivo.', agronomyRole: 'Presente en rocas fosfóricas; en exceso puede causar necrosis foliar.' },
  { z: 10, symbol: 'Ne', name: 'Neón', mass: '20.18', group: 18, period: 2, category: 'gas-noble', valences: '0', description: 'Gas noble monoatómico sin reactividad química habitual.', agronomyRole: 'Inerte en sistemas agrícolas.' },
  { z: 11, symbol: 'Na', name: 'Sodio', mass: '22.99', group: 1, period: 3, category: 'metal-alcalino', valences: '+1', description: 'Metal alcalino muy soluble en forma de catión Na⁺.', agronomyRole: 'En exceso causa sodicidad, dispersa arcillas y deteriora la estructura del suelo (RAS).' },
  { z: 12, symbol: 'Mg', name: 'Magnesio', mass: '24.31', group: 2, period: 3, category: 'alcalinoterreo', valences: '+2', essentialNutrient: 'Macro secundario', description: 'Metal alcalinotérreo que forma complejos estables con enzimas y ATP.', agronomyRole: 'Átomo central de la molécula de clorofila; su deficiencia causa clorosis internerval en hojas viejas.' },
  { z: 13, symbol: 'Al', name: 'Aluminio', mass: '26.98', group: 13, period: 3, category: 'otro-metal', valences: '+3', description: 'Metal abundante en arcillas y minerales del suelo.', agronomyRole: 'En suelos ácidos (pH < 5.2) el Al³⁺ libre es tóxico para raíces y se neutraliza con cal.' },
  { z: 14, symbol: 'Si', name: 'Silicio', mass: '28.09', group: 14, period: 3, category: 'metaloide', valences: '+4', description: 'Segundo elemento más abundante de la corteza terrestre.', agronomyRole: 'Elemento benéfico en gramíneas (maíz, caña, arroz): refuerza tallos contra plagas y acame.' },
  { z: 15, symbol: 'P', name: 'Fósforo', mass: '30.97', group: 15, period: 3, category: 'no-metal', valences: '+5, +3, -3', essentialNutrient: 'Macro primario', description: 'No metal clave en enlaces fosfato de alta energía.', agronomyRole: 'Forma ATP, ADN y fosfolípidos; impulsa el desarrollo radicular, floración y maduración.' },
  { z: 16, symbol: 'S', name: 'Azufre', mass: '32.06', group: 16, period: 3, category: 'no-metal', valences: '-2, +4, +6', essentialNutrient: 'Macro secundario', description: 'No metal que forma sulfatos y puentes disulfuro.', agronomyRole: 'Componente de cisteína y metionina; mejora síntesis de proteínas y aceites en cultivos.' },
  { z: 17, symbol: 'Cl', name: 'Cloro', mass: '35.45', group: 17, period: 3, category: 'halogeno', valences: '-1, +1, +5', essentialNutrient: 'Micronutriente', description: 'Halógeno presente en la naturaleza como ion cloruro Cl⁻.', agronomyRole: 'Regula apertura estomática, osmorregulación y fotólisis del agua en fotosíntesis.' },
  { z: 18, symbol: 'Ar', name: 'Argón', mass: '39.95', group: 18, period: 3, category: 'gas-noble', valences: '0', description: 'Tercer gas más abundante de la atmósfera (~0.93 %).', agronomyRole: 'Gas atmosférico inerte.' },
  { z: 19, symbol: 'K', name: 'Potasio', mass: '39.10', group: 1, period: 4, category: 'metal-alcalino', valences: '+1', essentialNutrient: 'Macro primario', description: 'Catión monovalente muy móvil en tejidos vegetales.', agronomyRole: 'Regula estomas y turgencia celular, activa >60 enzimas y mejora calidad y llenado de frutos.' },
  { z: 20, symbol: 'Ca', name: 'Calcio', mass: '40.08', group: 2, period: 4, category: 'alcalinoterreo', valences: '+2', essentialNutrient: 'Macro secundario', description: 'Catión divalente estructural y mensajero celular.', agronomyRole: 'Cimenta paredes celulares (pectatos), fortalece raíces y desplaza Al³⁺/H⁺ al encalar.' },
  { z: 21, symbol: 'Sc', name: 'Escandio', mass: '44.96', group: 3, period: 4, category: 'transicion', valences: '+3', description: 'Metal de transición ligero.', agronomyRole: 'Sin uso agronómico directo.' },
  { z: 22, symbol: 'Ti', name: 'Titanio', mass: '47.87', group: 4, period: 4, category: 'transicion', valences: '+4, +3', description: 'Metal resistente presente en minerales del suelo.', agronomyRole: 'Presente en trazas minerales.' },
  { z: 23, symbol: 'V', name: 'Vanadio', mass: '50.94', group: 5, period: 4, category: 'transicion', valences: '+5, +4', description: 'Metal de transición con múltiples estados de oxidación.', agronomyRole: 'Cofactor en algunas nitrogenasas bacterianas.' },
  { z: 24, symbol: 'Cr', name: 'Cromo', mass: '52.00', group: 6, period: 4, category: 'transicion', valences: '+3, +6', description: 'Metal de transición de alta dureza.', agronomyRole: 'Se monitorea en suelos por posible contaminación industrial.' },
  { z: 25, symbol: 'Mn', name: 'Manganeso', mass: '54.94', group: 7, period: 4, category: 'transicion', valences: '+2, +4, +7', essentialNutrient: 'Micronutriente', description: 'Metal de transición con intensa química redox.', agronomyRole: 'Esencial en el fotosistema II (fotólisis del agua) y activación enzimática.' },
  { z: 26, symbol: 'Fe', name: 'Hierro', mass: '55.85', group: 8, period: 4, category: 'transicion', valences: '+2, +3', essentialNutrient: 'Micronutriente', description: 'Metal de transición clave en transferencia de electrones.', agronomyRole: 'Indispensable para síntesis de clorofila, citocromos y leghemoglobina en nódulos.' },
  { z: 27, symbol: 'Co', name: 'Cobalto', mass: '58.93', group: 9, period: 4, category: 'transicion', valences: '+2, +3', description: 'Metal de transición componente de la vitamina B₁₂.', agronomyRole: 'Elemento benéfico clave para bacterias fijadoras de nitrógeno (Rhizobium).' },
  { z: 28, symbol: 'Ni', name: 'Níquel', mass: '58.69', group: 10, period: 4, category: 'transicion', valences: '+2', essentialNutrient: 'Micronutriente', description: 'Metal de transición incorporado recientemente a los esenciales.', agronomyRole: 'Forma parte de la enzima ureasa, necesaria para metabolizar la urea en la planta.' },
  { z: 29, symbol: 'Cu', name: 'Cobre', mass: '63.55', group: 11, period: 4, category: 'transicion', valences: '+1, +2', essentialNutrient: 'Micronutriente', description: 'Metal de transición conductor y biocida clásico.', agronomyRole: 'Cofactor de plastocianina y oxidasas; también base de fungicidas cúpricos.' },
  { z: 30, symbol: 'Zn', name: 'Zinc', mass: '65.38', group: 12, period: 4, category: 'transicion', valences: '+2', essentialNutrient: 'Micronutriente', description: 'Metal esencial en cientos de metaloenzimas.', agronomyRole: 'Precursor de auxinas (AIA); su deficiencia en maíz y café causa entrenudos cortos y hojas pequeñas.' },
  { z: 31, symbol: 'Ga', name: 'Galio', mass: '69.72', group: 13, period: 4, category: 'otro-metal', valences: '+3', description: 'Metal blando de bajo punto de fusión.', agronomyRole: 'Sin función agronómica.' },
  { z: 32, symbol: 'Ge', name: 'Germanio', mass: '72.63', group: 14, period: 4, category: 'metaloide', valences: '+4', description: 'Metaloide semiconductor.', agronomyRole: 'Sin función agronómica.' },
  { z: 33, symbol: 'As', name: 'Arsénico', mass: '74.92', group: 15, period: 4, category: 'metaloide', valences: '+3, +5', description: 'Metaloide tóxico análogo químico del fósforo.', agronomyRole: 'Contaminante de aguas y suelos que compite con fosfatos.' },
  { z: 34, symbol: 'Se', name: 'Selenio', mass: '78.97', group: 16, period: 4, category: 'no-metal', valences: '-2, +4, +6', description: 'No metal antioxidante en trazas.', agronomyRole: 'Benéfico en trazas para forrajes y nutrición animal.' },
  { z: 35, symbol: 'Br', name: 'Bromo', mass: '79.90', group: 17, period: 4, category: 'halogeno', valences: '-1, +5', description: 'Halógeno líquido a temperatura ambiente.', agronomyRole: 'Sin función esencial en cultivos.' },
  { z: 36, symbol: 'Kr', name: 'Kriptón', mass: '83.80', group: 18, period: 4, category: 'gas-noble', valences: '0', description: 'Gas noble pesado.', agronomyRole: 'Inerte en agricultura.' },
  { z: 42, symbol: 'Mo', name: 'Molibdeno', mass: '95.95', group: 6, period: 5, category: 'transicion', valences: '+4, +6', essentialNutrient: 'Micronutriente', description: 'Metal de transición de alta valencia.', agronomyRole: 'Cofactor de la nitrato reductasa y la nitrogenasa; clave en fijación simbiótica de N₂.' },
  { z: 47, symbol: 'Ag', name: 'Plata', mass: '107.87', group: 11, period: 5, category: 'transicion', valences: '+1', description: 'Metal noble antimicrobiano.', agronomyRole: 'El tiosulfato de plata se usa en poscosecha de flores para inhibir etileno.' },
  { z: 53, symbol: 'I', name: 'Yodo', mass: '126.90', group: 17, period: 5, category: 'halogeno', valences: '-1, +5', description: 'Halógeno sólido violeta.', agronomyRole: 'Usado en desinfección de invernaderos y biofortificación.' }
];

const CATEGORY_COLORS: Record<ChemElement['category'], { bg: string; border: string; label: string }> = {
  'no-metal': { bg: '#ecfdf5', border: '#10b981', label: 'No metal' },
  'metal-alcalino': { bg: '#fff1f2', border: '#f43f5e', label: 'Metal alcalino' },
  alcalinoterreo: { bg: '#fff7ed', border: '#f97316', label: 'Alcalinotérreo' },
  transicion: { bg: '#eff6ff', border: '#3b82f6', label: 'Metal de transición' },
  metaloide: { bg: '#fefce8', border: '#eab308', label: 'Metaloide' },
  halogeno: { bg: '#f5f3ff', border: '#8b5cf6', label: 'Halógeno' },
  'gas-noble': { bg: '#f1f5f9', border: '#94a3b8', label: 'Gas noble' },
  'otro-metal': { bg: '#f0fdf4', border: '#22c55e', label: 'Otro metal' }
};

interface PeriodicTableModalProps {
  open: boolean;
  onClose: () => void;
}

function getElectronShells(z: number): number[] {
  const capacities = [
    [1, 2],
    [2, 2],
    [2, 6],
    [3, 2],
    [3, 6],
    [4, 2],
    [3, 10],
    [4, 6],
    [5, 2],
    [4, 10],
    [5, 6]
  ];
  const shells = [0, 0, 0, 0, 0];
  let remaining = z;
  for (const [shellNum, cap] of capacities) {
    if (remaining <= 0) break;
    const take = Math.min(remaining, cap);
    shells[shellNum - 1] += take;
    remaining -= take;
  }
  return shells.filter((count) => count > 0);
}

const InteractiveAtom3D: React.FC<{
  symbol: string;
  z: number;
  shells: number[];
  animate: boolean;
}> = ({ symbol, z, shells, animate }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotRef = useRef({ pitch: 0.42, yaw: 0.35, dragging: false, lastX: 0, lastY: 0, phase: 0 });

  useEffect(() => {
    let rafId = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 204;
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    const render = () => {
      const st = rotRef.current;
      if (animate && !st.dragging) {
        st.phase += 0.018;
        st.yaw += 0.004;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;

      const project3D = (x: number, y: number, zPos: number) => {
        // Rotate around Y (yaw)
        const cosY = Math.cos(st.yaw);
        const sinY = Math.sin(st.yaw);
        const x1 = x * cosY - zPos * sinY;
        const z1 = x * sinY + zPos * cosY;
        // Rotate around X (pitch)
        const cosX = Math.cos(st.pitch);
        const sinX = Math.sin(st.pitch);
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const scale = 280 / (280 + z2);
        return { px: cx + x1 * scale, py: cy + y2 * scale, pz: z2, scale };
      };

      const drawQueue: { z: number; draw: () => void }[] = [];

      // Nucleus in center
      drawQueue.push({
        z: 0,
        draw: () => {
          const grad = ctx.createRadialGradient(cx - 4, cy - 4, 2, cx, cy, 18);
          grad.addColorStop(0, '#fef08a');
          grad.addColorStop(0.55, '#f97316');
          grad.addColorStop(1, '#b91c1c');
          ctx.beginPath();
          ctx.arc(cx, cy, 16, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 12px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(symbol, cx, cy + 0.5);
        }
      });

      // 3D tilted orbital shells + electrons
      shells.forEach((count, sIdx) => {
        const radius = 32 + sIdx * 15;
        const isOuter = sIdx === shells.length - 1;
        const tiltA = (sIdx * 0.72) % Math.PI;
        const tiltB = (sIdx * 0.48) % Math.PI;

        const toShell3D = (theta: number) => {
          const lx = radius * Math.cos(theta);
          const ly = radius * Math.sin(theta);
          const lz = 0;
          // Tilt around X then Z
          const y1 = ly * Math.cos(tiltA) - lz * Math.sin(tiltA);
          const z1 = ly * Math.sin(tiltA) + lz * Math.cos(tiltA);
          const x2 = lx * Math.cos(tiltB) - y1 * Math.sin(tiltB);
          const y2 = lx * Math.sin(tiltB) + y1 * Math.cos(tiltB);
          return project3D(x2, y2, z1);
        };

        // Draw orbit ring
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const pt = toShell3D((i / 48) * Math.PI * 2);
          if (i === 0) ctx.moveTo(pt.px, pt.py);
          else ctx.lineTo(pt.px, pt.py);
        }
        ctx.strokeStyle = isOuter ? 'rgba(251, 191, 36, 0.42)' : 'rgba(148, 163, 184, 0.28)';
        ctx.lineWidth = isOuter ? 1.5 : 1;
        ctx.stroke();

        // Queue electrons sorted by z-depth
        const speed = (sIdx % 2 === 0 ? 1 : -1) * (1.2 - sIdx * 0.14);
        for (let eIdx = 0; eIdx < count; eIdx++) {
          const theta = (2 * Math.PI * eIdx) / count + st.phase * speed;
          const pt = toShell3D(theta);
          drawQueue.push({
            z: pt.pz,
            draw: () => {
              const r = (isOuter ? 4.5 : 3.4) * pt.scale;
              ctx.beginPath();
              ctx.arc(pt.px, pt.py, Math.max(2, r), 0, Math.PI * 2);
              ctx.fillStyle = isOuter ? '#fbbf24' : '#38bdf8';
              ctx.globalAlpha = pt.pz > 15 ? 0.55 : 1;
              ctx.fill();
              ctx.globalAlpha = 1;
            }
          });
        }
      });

      // Back-to-front painter's algorithm
      drawQueue.sort((a, b) => b.z - a.z);
      drawQueue.forEach((item) => item.draw());

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [symbol, z, shells, animate]);

  return (
    <canvas
      ref={canvasRef}
      className="atom-3d-canvas"
      aria-label={`Modelo atómico 3D interactivo de ${symbol}. Arrastra para rotar.`}
      onPointerDown={(e) => {
        (e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId);
        rotRef.current.dragging = true;
        rotRef.current.lastX = e.clientX;
        rotRef.current.lastY = e.clientY;
      }}
      onPointerMove={(e) => {
        if (!rotRef.current.dragging) return;
        const dx = e.clientX - rotRef.current.lastX;
        const dy = e.clientY - rotRef.current.lastY;
        rotRef.current.yaw += dx * 0.014;
        rotRef.current.pitch += dy * 0.014;
        rotRef.current.lastX = e.clientX;
        rotRef.current.lastY = e.clientY;
      }}
      onPointerUp={() => {
        rotRef.current.dragging = false;
      }}
      onPointerCancel={() => {
        rotRef.current.dragging = false;
      }}
    />
  );
};

export const PeriodicTableWidget: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'nutrients' | 'macros' | 'micros'>('all');
  const [selected, setSelected] = useState<ChemElement>(
    PERIODIC_ELEMENTS.find((e) => e.symbol === 'N') || PERIODIC_ELEMENTS[0]
  );
  const [animateAtom, setAnimateAtom] = useState(true);

  const visibleSet = useMemo(() => {
    const q = search.trim().toLowerCase();
    return new Set(
      PERIODIC_ELEMENTS.filter((el) => {
        if (filter === 'nutrients' && !el.essentialNutrient) return false;
        if (
          filter === 'macros' &&
          el.essentialNutrient !== 'Macro primario' &&
          el.essentialNutrient !== 'Macro secundario'
        ) {
          return false;
        }
        if (filter === 'micros' && el.essentialNutrient !== 'Micronutriente') return false;
        if (!q) return true;
        return (
          el.name.toLowerCase().includes(q) ||
          el.symbol.toLowerCase().includes(q) ||
          String(el.z) === q
        );
      }).map((e) => e.z)
    );
  }, [search, filter]);

  const elementByPos = useMemo(() => {
    const map = new Map<string, ChemElement>();
    PERIODIC_ELEMENTS.forEach((el) => {
      map.set(`${el.period}-${el.group}`, el);
    });
    return map;
  }, []);

  const shells = useMemo(() => getElectronShells(selected.z), [selected.z]);
  const neutrons = Math.max(0, Math.round(Number(selected.mass) - selected.z));

  return (
    <div className={`ptable-shell ${compact ? 'is-compact' : ''}`}>
      <div className="ptable-toolbar">
        <div className="ptable-search-wrap">
          <Search size={14} />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar elemento (ej. N, Fósforo, 20)..."
          />
        </div>
        <div className="chip-row">
          <button
            type="button"
            className={`filter-chip ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Todos
          </button>
          <button
            type="button"
            className={`filter-chip ${filter === 'nutrients' ? 'active' : ''}`}
            onClick={() => setFilter('nutrients')}
          >
            17 Nutrientes esenciales
          </button>
          <button
            type="button"
            className={`filter-chip ${filter === 'macros' ? 'active' : ''}`}
            onClick={() => setFilter('macros')}
          >
            Macronutrientes
          </button>
          <button
            type="button"
            className={`filter-chip ${filter === 'micros' ? 'active' : ''}`}
            onClick={() => setFilter('micros')}
          >
            Micronutrientes
          </button>
        </div>
      </div>

      <div className="ptable-scroll">
        <div className="ptable-grid" role="grid" aria-label="Tabla periódica interactiva">
          {[1, 2, 3, 4, 5].map((period) =>
            Array.from({ length: 18 }, (_, i) => i + 1).map((group) => {
              const el = elementByPos.get(`${period}-${group}`);
              if (!el) {
                return <div key={`${period}-${group}`} className="ptable-empty" />;
              }
              const cat = CATEGORY_COLORS[el.category];
              const isMatch = visibleSet.has(el.z);
              const isSelected = selected.z === el.z;
              return (
                <button
                  key={el.z}
                  type="button"
                  className={`ptable-cell ${isSelected ? 'is-selected' : ''} ${!isMatch ? 'is-dimmed' : ''}`}
                  style={{
                    background: cat.bg,
                    borderColor: isSelected ? '#102a1d' : cat.border
                  }}
                  onClick={() => setSelected(el)}
                  title={`${el.name} (${el.symbol}) — Z=${el.z}`}
                >
                  <span className="ptable-z">{el.z}</span>
                  <strong className="ptable-sym">{el.symbol}</strong>
                  <span className="ptable-name">{el.name}</span>
                  {el.essentialNutrient && <span className="ptable-nut-dot" aria-hidden="true" />}
                </button>
              );
            })
          )}
        </div>
      </div>

      <div className="ptable-detail-card">
        {/* Interactive 3D Touch/Mouse Rotatable Atom (Google-style) */}
        <div className="atom-viz-box">
          <InteractiveAtom3D
            symbol={selected.symbol}
            z={selected.z}
            shells={shells}
            animate={animateAtom}
          />
          <div className="atom-viz-meta">
            <span style={{ color: '#93c5fd', fontSize: '0.7rem' }}>
              Toca y arrastra para girar en 3D
            </span>
            <span>Capas: <strong>{shells.join(' · ')}</strong></span>
            <span>p⁺: {selected.z} · n⁰: {neutrons} · e⁻: {selected.z}</span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ marginTop: 4, fontSize: '0.74rem', padding: '0.22rem 0.55rem' }}
              onClick={() => setAnimateAtom((a) => !a)}
            >
              {animateAtom ? 'Pausar órbita' : 'Animar órbita'}
            </button>
          </div>
        </div>

        <div className="ptable-detail-body">
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.35rem' }}>
            <h4 style={{ margin: 0, fontSize: '1.15rem' }}>
              {selected.name} ({selected.symbol})
            </h4>
            <span className="cycle-tag">Z = {selected.z} · {selected.mass} g/mol</span>
            <span className="cycle-tag">{CATEGORY_COLORS[selected.category].label}</span>
            <span className="cycle-tag">Valencias: {selected.valences}</span>
            {selected.essentialNutrient && (
              <span className="area-tag">{selected.essentialNutrient}</span>
            )}
          </div>
          <p style={{ margin: '0.25rem 0', fontSize: '0.88rem' }}>{selected.description}</p>
          <p className="ptable-agro-note">
            <Sprout size={14} />
            <strong>En agronomía:</strong> {selected.agronomyRole}
          </p>
        </div>
      </div>
    </div>
  );
};

export const PeriodicTableModal: React.FC<PeriodicTableModalProps> = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Tabla Periódica Interactiva" onClick={onClose}>
      <div className="modal-panel" style={{ maxWidth: 980, width: '96%' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Atom size={20} color="#1f6b3e" />
            <h3 style={{ margin: 0 }}>Tabla Periódica Interactiva · Enfoque Agronómico</h3>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            <X size={15} />
            Cerrar
          </button>
        </div>
        <PeriodicTableWidget />
      </div>
    </div>
  );
};
