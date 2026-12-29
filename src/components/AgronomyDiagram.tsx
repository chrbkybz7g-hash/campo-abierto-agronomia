import React from 'react';
import type { AgronomyArea } from '../types';

export type DiagramId =
  | 'algebra_formulas'
  | 'calculus_curves'
  | 'calculus_limits_continuity'
  | 'physics_mechanics_fluids'
  | 'chemistry_ph_solutions'
  | 'organic_functional_groups'
  | 'organic_polarity_biomolecules'
  | 'statistics_distribution'
  | 'human_dev_leadership'
  | 'cad_coordinates_parcel'
  | 'soil_profile'
  | 'leaf_deficiencies'
  | 'irrigation_balance'
  | 'ipm_pyramid'
  | 'agroforestry_system'
  | 'experimental_blocks'
  | 'machinery_management'
  | 'plant_cell_osmosis'
  | 'plant_vascular_tissues'
  | 'monocot_dicot_anatomy'
  | 'scientific_imryd_flow'
  | 'insect_morphology_mouthparts'
  | 'insect_metamorphosis_cycles'
  | 'crop_canopy_pruning_yield';

export function pickDiagramId(courseOrTitle: string, area: AgronomyArea): DiagramId {
  const t = courseOrTitle.toLowerCase();

  if (
    t.includes('dibujo asistido') ||
    t.includes('cad') ||
    t.includes('escalas y capas') ||
    t.includes('planos agrícolas') ||
    t.includes('viewport')
  ) {
    return 'cad_coordinates_parcel';
  }
  if (
    t.includes('desarrollo humano') ||
    t.includes('ética agronómica') ||
    t.includes('liderazgo') ||
    t.includes('comunicación asertiva')
  ) {
    return 'human_dev_leadership';
  }

  // Specific 2.º Semestre routes (must precede broader fallbacks)
  if (
    t.includes('comunicación científica') ||
    t.includes('comunicacion cientifica') ||
    t.includes('imryd') ||
    t.includes('apa')
  ) {
    return 'scientific_imryd_flow';
  }
  if (
    t.includes('química orgánica') ||
    t.includes('quimica organica') ||
    t.includes('organica') ||
    t.includes('grupos funcionales')
  ) {
    return 'organic_functional_groups';
  }
  if (
    t.includes('anatomía') ||
    t.includes('anatomia') ||
    t.includes('morfología vegetal') ||
    t.includes('morfologia vegetal') ||
    t.includes('xilema') ||
    t.includes('floema')
  ) {
    return 'plant_vascular_tissues';
  }
  if (
    t.includes('entomolog') ||
    t.includes('metamorfosis') ||
    t.includes('aparatos bucales')
  ) {
    return 'insect_morphology_mouthparts';
  }
  if (
    t.includes('prácticas agronómicas ii') ||
    t.includes('practicas agronomicas ii') ||
    t.includes('aforo') ||
    t.includes('poda')
  ) {
    return 'crop_canopy_pruning_yield';
  }

  // Exact STEM & Basic Sciences subjects first (never mix Algebra/Math with Plant Cell!)
  if (
    t.includes('álgebra') ||
    t.includes('algebra') ||
    t.includes('ecuacion') ||
    t.includes('matriz') ||
    t.includes('matrices') ||
    t.includes('factoriz') ||
    t.includes('polinom') ||
    t.includes('logaritm')
  ) {
    return 'algebra_formulas';
  }
  if (
    t.includes('cálculo') ||
    t.includes('calculo') ||
    t.includes('derivada') ||
    t.includes('integral') ||
    t.includes('límite') ||
    t.includes('dosis óptima')
  ) {
    return 'calculus_curves';
  }
  if (
    t.includes('física') ||
    t.includes('fisica') ||
    t.includes('potencia mecánica') ||
    t.includes('hidrostática') ||
    t.includes('bernoulli') ||
    t.includes('newton')
  ) {
    return 'physics_mechanics_fluids';
  }
  if (
    t.includes('química') ||
    t.includes('quimica') ||
    t.includes('escala de ph') ||
    t.includes('soluciones nutritivas') ||
    t.includes('molaridad')
  ) {
    return 'chemistry_ph_solutions';
  }
  if (
    t.includes('estadística') ||
    t.includes('estadistica') ||
    t.includes('desviación') ||
    t.includes('variación') ||
    t.includes('probabilidad')
  ) {
    return 'statistics_distribution';
  }

  // Agronomy & Applied Sciences
  if (
    t.includes('fertil') ||
    t.includes('npk') ||
    t.includes('edafología ii') ||
    t.includes('nutrición') ||
    t.includes('deficiencia') ||
    t.includes('encalado')
  ) {
    return 'leaf_deficiencies';
  }
  if (
    t.includes('edafología') ||
    t.includes('suelo') ||
    t.includes('bokashi') ||
    t.includes('lombri') ||
    t.includes('microbiología')
  ) {
    return 'soil_profile';
  }
  if (
    t.includes('riego') ||
    t.includes('hidr') ||
    t.includes('clima') ||
    t.includes('agua') ||
    t.includes('balance')
  ) {
    return 'irrigation_balance';
  }
  if (
    t.includes('plaga') ||
    t.includes('mip') ||
    t.includes('fitopatolog') ||
    t.includes('roya') ||
    t.includes('broca') ||
    t.includes('maleza') ||
    t.includes('nematodo') ||
    t.includes('trichoderma')
  ) {
    return 'ipm_pyramid';
  }
  if (
    t.includes('mecanización') ||
    t.includes('tractor') ||
    t.includes('maquinaria') ||
    t.includes('economía') ||
    t.includes('proyecto') ||
    t.includes('administración') ||
    t.includes('planeación') ||
    t.includes('comercio') ||
    t.includes('export') ||
    t.includes('certificación') ||
    t.includes('calidad') ||
    t.includes('competencia') ||
    t.includes('extensión') ||
    t.includes('comunicación')
  ) {
    return 'machinery_management';
  }
  if (
    t.includes('experimental') ||
    t.includes('tesis') ||
    t.includes('sig') ||
    t.includes('geográfica') ||
    t.includes('precisión')
  ) {
    return 'experimental_blocks';
  }
  if (
    t.includes('biología') ||
    t.includes('bioquímica') ||
    t.includes('fisiología') ||
    t.includes('genética') ||
    t.includes('botánica')
  ) {
    return 'plant_cell_osmosis';
  }
  if (
    t.includes('café') ||
    t.includes('cacao') ||
    t.includes('agroforest') ||
    t.includes('hortaliza') ||
    t.includes('frut') ||
    t.includes('cultivo') ||
    t.includes('topografía') ||
    t.includes('propagación')
  ) {
    return 'agroforestry_system';
  }

  switch (area) {
    case 'Suelos y Nutrición':
      return 'soil_profile';
    case 'Agua y Clima':
      return 'irrigation_balance';
    case 'Sanidad Vegetal':
      return 'ipm_pyramid';
    case 'Producción de Cultivos':
      return 'agroforestry_system';
    case 'Ciencias Básicas':
      return 'algebra_formulas';
    default:
      return 'machinery_management';
  }
}

interface AgronomyDiagramProps {
  diagramId: DiagramId;
  compact?: boolean;
}

const DIAGRAM_META: Record<DiagramId, { title: string; caption: string }> = {
  algebra_formulas: {
    title: 'Esquema Matemático: Álgebra Superior — Ecuaciones, Matrices y Logaritmos',
    caption: 'Base matemática para mezclas de fertilizantes (sistemas 2×2), conversión de unidades, funciones de rendimiento y escalas logarítmicas como el pH.'
  },
  calculus_curves: {
    title: 'Esquema Matemático: Cálculo Diferencial e Integral Aplicado',
    caption: 'La derivada Y\'(x) = 0 halla la dosis óptima de rendimiento máximo; la integral definida ∫Q(t) dt calcula el volumen acumulado de agua.'
  },
  calculus_limits_continuity: {
    title: 'Esquema de Cálculo I: Límites Laterales, Indeterminación 0/0 y Continuidad',
    caption: 'Un límite existe solo si los límites laterales coinciden; simplificar formas 0/0 permite definir la derivada como razón de cambio instantánea.'
  },
  physics_mechanics_fluids: {
    title: 'Esquema de Física: Mecánica de Maquinaria y Presión Hidrostática',
    caption: 'Relaciones esenciales en campo: P = F·v (1 HP = 746 W) para implementos y P = ρ·g·h (10 mca ≈ 1 bar ≈ 14.5 PSI) para riego por gravedad.'
  },
  chemistry_ph_solutions: {
    title: 'Esquema de Química: Escala de pH, Soluciones (ppm / M) y Grupos Orgánicos',
    caption: 'Recuerda: 1 ppm = 1 mg/L y C₁·V₁ = C₂·V₂ para preparar soluciones madre y fertirriego sin precipitación de nutrientes.'
  },
  organic_functional_groups: {
    title: 'Esquema de Química Orgánica: Hibridación del Carbono y Grupos Funcionales',
    caption: 'La geometría sp³/sp²/sp y los grupos funcionales (−OH, −CHO, −CO−, −COOH, −COOR, −NH₂) definen la reactividad de fitohormonas y agroquímicos.'
  },
  organic_polarity_biomolecules: {
    title: 'Esquema Bioorgánico: Polaridad, Formulaciones (EC/WP/SC) y Biomoléculas',
    caption: 'La relación polar/apolar (log P y surfactantes) determina cómo se disuelven y absorben agroquímicos sobre la cutícula cerosa del cultivo.'
  },
  statistics_distribution: {
    title: 'Esquema Estadístico: Media, Desviación Estándar y Coeficiente de Variación',
    caption: 'En ensayos de campo un CV < 15% refleja buena uniformidad experimental; analiza siempre tendencia central y dispersión.'
  },
  soil_profile: {
    title: 'Diagrama Visual: Perfil del Suelo y Profundidad de Muestreo',
    caption: 'Toma 15–20 submuestras en zig-zag en la capa arable (0–20 cm) sin raspar hojarasca.'
  },
  leaf_deficiencies: {
    title: 'Diagrama Visual: Diagnóstico de Deficiencias (Móviles vs. Inmóviles)',
    caption: 'Observa primero si el síntoma aparece en hojas viejas (nutriente móvil) o en brotes nuevos (inmóvil).'
  },
  irrigation_balance: {
    title: 'Diagrama Visual: Eficiencia de Riego y Balance Hídrico',
    caption: 'Equivalencia clave en campo: 1 mm de lámina = 1 L/m² = 10 m³/ha.'
  },
  ipm_pyramid: {
    title: 'Diagrama Visual: Pirámide del Manejo Integrado de Plagas (MIP)',
    caption: 'Empieza siempre desde la base preventiva; el control químico es el último escalón y debe rotar IRAC/FRAC.'
  },
  agroforestry_system: {
    title: 'Diagrama Visual: Sistema Agroforestal y Conservación en Ladera',
    caption: 'Sombra regulada (30–45%) + curvas a nivel + barreras vivas frenan la erosión y estabilizan el rendimiento.'
  },
  experimental_blocks: {
    title: 'Diagrama Visual: Diseño de Bloques al Azar (DBCA) en Ladera',
    caption: 'Traza los bloques PERPENDICULARES a la pendiente para aislar la variabilidad del terreno en ensayos de tesis.'
  },
  machinery_management: {
    title: 'Diagrama Visual: Eficiencia Operativa y Gestión de Finca Agrícola',
    caption: 'Integra capacidad efectiva de campo Ce = (V × A × Ef) / 10 con control de costos, calidad y trazabilidad.'
  },
  plant_cell_osmosis: {
    title: 'Diagrama Visual: Célula Vegetal — Turgencia vs. Estrés Salino',
    caption: 'El exceso de fertilizante concentrado junto a la raíz extrae agua por ósmosis y causa plasmólisis.'
  },
  plant_vascular_tissues: {
    title: 'Diagrama Anatómico: Xilema, Floema y Cámbium Vascular en el Tallo',
    caption: 'El xilema conduce agua y sales hacia arriba; el floema reparte sacarosa de fuente a sumidero y el cámbium genera el puente en injertos.'
  },
  monocot_dicot_anatomy: {
    title: 'Diagrama Comparativo: Anatomía Monocotiledónea vs. Dicotiledónea',
    caption: 'Comparar raíz, haces vasculares y nervadura foliar guía el manejo de cultivos básicos (maíz vs. frijol y café) y la selectividad de herbicidas.'
  },
  scientific_imryd_flow: {
    title: 'Esquema Científico: Estructura IMRyD, Búsqueda Booleana y Citas APA 7',
    caption: 'Toda publicación agronómica sigue el flujo IMRyD respaldado por bases arbitradas (AND/OR/NOT) y correspondencia exacta de referencias.'
  },
  insect_morphology_mouthparts: {
    title: 'Diagrama Entomológico: Tagmas del Insecto y 4 Aparatos Bucales Agrícolas',
    caption: 'El aparato bucal determina el síntoma en planta (mordeduras, minas o succión/virosis) y orienta la estrategia de control selectivo.'
  },
  insect_metamorphosis_cycles: {
    title: 'Diagrama de Ciclos: Metamorfosis Hemimetábola vs. Holometábola',
    caption: 'Identificar si la plaga tiene ninfas o larvas + pupa define la ventana más vulnerable y evita aplicaciones ineficaces sobre pupas.'
  },
  crop_canopy_pruning_yield: {
    title: 'Diagrama de Campo: Poda de Dosel, Muestreo en "W" y Aforo de Cosecha',
    caption: 'Combinar desbrote oportuno, calibración de aspersión y aforo ajustado al 14% de humedad profesionaliza el rendimiento en qq/mz.'
  },
  human_dev_leadership: {
    title: 'Esquema Profesional: Matriz de Eisenhower y Liderazgo Situacional en Campo',
    caption: 'Prioriza el Cuadrante II (prevención y estudio constante) y adapta tu estilo de liderazgo a la experiencia de cada persona.'
  },
  cad_coordinates_parcel: {
    title: 'Esquema Técnico CAD: Coordenadas, Escalas (1:500) y Poligonal de Finca',
    caption: 'Dibuja siempre a escala real 1:1 en Espacio Modelo (X = Este, Y = Norte) y aplica la escala de impresión únicamente en el Layout (1000 / Escala XP).'
  }
};

export const AgronomyDiagram: React.FC<AgronomyDiagramProps> = ({ diagramId, compact = false }) => {
  const meta = DIAGRAM_META[diagramId];

  return (
    <figure className={`agro-diagram-card ${compact ? 'agro-diagram-compact' : ''}`}>
      <div className="agro-diagram-head">
        <span>{meta.title}</span>
      </div>

      <div className="agro-diagram-svg-wrap">
        {diagramId === 'algebra_formulas' && (
          <svg viewBox="0 0 680 265" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="265" fill="#f7f4ec" />
            {/* Box 1: Ecuación Cuadrática & Factorización */}
            <rect x="16" y="16" width="316" height="112" rx="12" fill="#173526" />
            <text x="30" y="37" fill="#f3df9e" fontSize="10.8" fontWeight="800">1. ECUACIÓN CUADRÁTICA Y FACTORIZACIÓN</text>
            <rect x="30" y="47" width="288" height="32" rx="7" fill="#234d37" />
            <text x="174" y="68" textAnchor="middle" fill="#fffdf8" fontSize="13" fontWeight="800">x = (−b ± √(b² − 4ac)) / 2a</text>
            <text x="30" y="98" fill="#d9e4db" fontSize="10.2">• (a ± b)² = a² ± 2ab + b²  ·  a² − b² = (a+b)(a−b)</text>
            <text x="30" y="116" fill="#e8c676" fontSize="10">Discriminante Δ = b² − 4ac (&gt;0: 2 reales; =0: 1 real)</text>

            {/* Box 2: Matrices 2x2 y Regla de Cramer */}
            <rect x="348" y="16" width="316" height="112" rx="12" fill="#fffdf8" stroke="#173526" strokeWidth="1.8" />
            <text x="362" y="37" fill="#173526" fontSize="10.8" fontWeight="800">2. SISTEMAS 2×2 Y DETERMINANTES (CRAMER)</text>
            <rect x="362" y="47" width="288" height="32" rx="7" fill="#eef4ee" stroke="#2e6b48" strokeWidth="1" />
            <text x="506" y="68" textAnchor="middle" fill="#173526" fontSize="12.8" fontWeight="800">det(A) = |a b ; c d| = a·d − b·c</text>
            <text x="362" y="98" fill="#324035" fontSize="10.2" fontWeight="600">• ax + by = e ; cx + dy = f  ⇒  x = Dx/D, y = Dy/D</text>
            <text x="362" y="116" fill="#b85628" fontSize="9.8" fontWeight="700">Uso: mezclas exactas de fertilizantes (DAP + Urea)</text>

            {/* Box 3: Leyes de Exponentes y Logaritmos */}
            <rect x="16" y="140" width="316" height="110" rx="12" fill="#fffdf8" stroke="#2e6b48" strokeWidth="1.8" />
            <text x="30" y="161" fill="#2e6b48" fontSize="10.8" fontWeight="800">3. EXPONENTES, RADICALES Y LOGARITMOS</text>
            <text x="30" y="183" fill="#1c241b" fontSize="10.6" fontWeight="600">• aᵐ · aⁿ = aᵐ⁺ⁿ   ·   (aᵐ)ⁿ = aᵐ·ⁿ   ·   a⁻ⁿ = 1/aⁿ</text>
            <text x="30" y="203" fill="#1c241b" fontSize="10.6" fontWeight="600">• y = bˣ ⇔ x = log_b(y)   ·   log(xy) = log x + log y</text>
            <rect x="30" y="216" width="288" height="24" rx="6" fill="#fdf1dc" />
            <text x="174" y="232" textAnchor="middle" fill="#87520e" fontSize="10.2" fontWeight="700">Uso en campo: pH = −log₁₀[H⁺] y curvas exponenciales</text>

            {/* Box 4: Función Lineal y Pendiente */}
            <rect x="348" y="140" width="316" height="110" rx="12" fill="#204531" />
            <text x="362" y="161" fill="#f3df9e" fontSize="10.8" fontWeight="800">4. FUNCIÓN LINEAL Y PENDIENTE (y = mx + b)</text>
            {/* Mini coordinate grid */}
            <line x1="372" y1="234" x2="486" y2="234" stroke="#9ec4ab" strokeWidth="1.5" />
            <line x1="386" y1="242" x2="386" y2="176" stroke="#9ec4ab" strokeWidth="1.5" />
            <line x1="386" y1="224" x2="478" y2="182" stroke="#f3df9e" strokeWidth="2.8" />
            <circle cx="386" cy="224" r="3.5" fill="#e8c676" />
            <circle cx="460" cy="190" r="3.5" fill="#f5a88e" />
            <text x="392" y="220" fill="#e8c676" fontSize="9.2">(0, b)</text>
            <text x="442" y="180" fill="#fffdf8" fontSize="9.2">m = Δy/Δx</text>
            {/* Right formulas inside Box 4 */}
            <text x="500" y="190" fill="#fffdf8" fontSize="10.8" fontWeight="700">m = (y₂ − y₁) / (x₂ − x₁)</text>
            <text x="500" y="210" fill="#d9e4db" fontSize="10.2">• Costos: C(x) = CF + cv·x</text>
            <text x="500" y="228" fill="#d9e4db" fontSize="10.2">• Proporciones y regla de 3</text>
          </svg>
        )}

        {diagramId === 'calculus_curves' && (
          <svg viewBox="0 0 680 260" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="260" fill="#f7f4ec" />
            {/* Left: Differential Calculus (Max Yield) */}
            <rect x="18" y="16" width="314" height="228" rx="14" fill="#fffdf8" stroke="#173526" strokeWidth="1.8" />
            <text x="34" y="40" fill="#173526" fontSize="12.5" fontWeight="800">1. CÁLCULO I — DERIVADAS Y MÁXIMOS</text>
            <line x1="46" y1="176" x2="306" y2="176" stroke="#657061" strokeWidth="1.8" />
            <line x1="46" y1="176" x2="46" y2="62" stroke="#657061" strokeWidth="1.8" />
            <path d="M54 166 Q175 40 296 156" fill="none" stroke="#173526" strokeWidth="3.2" />
            {/* Horizontal tangent at peak */}
            <line x1="115" y1="100" x2="235" y2="100" stroke="#b85628" strokeWidth="2.2" strokeDasharray="5 4" />
            <circle cx="175" cy="100" r="5" fill="#b85628" />
            <line x1="175" y1="100" x2="175" y2="176" stroke="#b85628" strokeWidth="1.4" strokeDasharray="4 4" />
            <text x="175" y="88" textAnchor="middle" fill="#b85628" fontSize="11" fontWeight="800">Máximo: Y&apos;(x) = 0</text>
            <text x="175" y="192" textAnchor="middle" fill="#b85628" fontSize="10.5" fontWeight="700">x* = b / (2c)</text>
            <text x="34" y="214" fill="#1c241b" fontSize="11" fontWeight="700">d/dx (xⁿ) = n·xⁿ⁻¹   ·   Y(x) = a + bx − cx²</text>
            <text x="34" y="232" fill="#434e40" fontSize="10.5">Halla dosis óptima de fertilizante y tasa de crecimiento.</text>

            {/* Right: Integral Calculus (Area under curve) */}
            <rect x="348" y="16" width="314" height="228" rx="14" fill="#173526" />
            <text x="364" y="40" fill="#f3df9e" fontSize="12.5" fontWeight="800">2. CÁLCULO II — INTEGRALES Y VOLUMEN</text>
            <line x1="376" y1="176" x2="636" y2="176" stroke="#9ec4ab" strokeWidth="1.8" />
            <line x1="376" y1="176" x2="376" y2="62" stroke="#9ec4ab" strokeWidth="1.8" />
            <path d="M396 176 L396 146 Q506 60 616 140 L616 176 Z" fill="rgba(232, 198, 118, 0.34)" />
            <path d="M396 146 Q506 60 616 140" fill="none" stroke="#f3df9e" strokeWidth="3.2" />
            <text x="506" y="142" textAnchor="middle" fill="#fffdf8" fontSize="12.5" fontWeight="800">V = ∫ₐᵇ Q(t) dt</text>
            <text x="396" y="192" textAnchor="middle" fill="#d9e4db" fontSize="10">a</text>
            <text x="616" y="192" textAnchor="middle" fill="#d9e4db" fontSize="10">b</text>
            <text x="364" y="214" fill="#fffdf8" fontSize="11" fontWeight="700">∫ xⁿ dx = xⁿ⁺¹ / (n + 1) + C   (n ≠ −1)</text>
            <text x="364" y="232" fill="#c9d5cb" fontSize="10.5">Calcula volumen total bombeado y áreas irregulares.</text>
          </svg>
        )}

        {diagramId === 'physics_mechanics_fluids' && (
          <svg viewBox="0 0 680 255" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="255" fill="#f7f4ec" />
            {/* Left: Mechanics */}
            <rect x="18" y="16" width="314" height="223" rx="14" fill="#173526" />
            <text x="34" y="42" fill="#f3df9e" fontSize="12.5" fontWeight="800">1. FÍSICA I — FUERZA, TRABAJO Y POTENCIA</text>
            <rect x="34" y="56" width="282" height="40" rx="9" fill="#234d37" />
            <text x="175" y="81" textAnchor="middle" fill="#fffdf8" fontSize="14" fontWeight="800">F = m·a   ·   W = F·d   ·   P = F·v</text>
            <text x="34" y="120" fill="#d9e4db" fontSize="11.5">• Velocidad: km/h ÷ 3.6 = m/s</text>
            <text x="34" y="142" fill="#d9e4db" fontSize="11.5">• Potencia: 1 kW = 1,000 W</text>
            <text x="34" y="164" fill="#d9e4db" fontSize="11.5">• Caballos de fuerza: 1 HP = 746 W</text>
            <rect x="34" y="186" width="282" height="36" rx="8" fill="#b85628" />
            <text x="175" y="208" textAnchor="middle" fill="#fffdf8" fontSize="11.2" fontWeight="700">Aplicación: potencia de tiro de tractores y arados</text>

            {/* Right: Fluids & Hydrostatic Pressure */}
            <rect x="348" y="16" width="314" height="223" rx="14" fill="#fffdf8" stroke="#1d6a8a" strokeWidth="1.8" />
            <text x="364" y="42" fill="#1d6a8a" fontSize="12.5" fontWeight="800">2. FÍSICA II — FLUIDOS Y PRESIÓN</text>
            <rect x="364" y="56" width="282" height="40" rx="9" fill="#e6f3f8" stroke="#1d6a8a" strokeWidth="1" />
            <text x="505" y="81" textAnchor="middle" fill="#10261b" fontSize="14" fontWeight="800">P = ρ · g · h   ·   Q = A · v</text>
            <text x="364" y="120" fill="#1c241b" fontSize="11.5" fontWeight="600">• 10 m columna de agua (mca) ≈ 1 bar</text>
            <text x="364" y="142" fill="#1c241b" fontSize="11.5" fontWeight="600">• 1 bar ≈ 14.5 PSI ≈ 100 kPa</text>
            <text x="364" y="164" fill="#1c241b" fontSize="11.5" fontWeight="600">• Continuidad: A₁·v₁ = A₂·v₂ (tuberías)</text>
            <rect x="364" y="186" width="282" height="36" rx="8" fill="#173526" />
            <text x="505" y="208" textAnchor="middle" fill="#f3df9e" fontSize="11.2" fontWeight="700">Ejemplo: reservorio a 15 m → ~1.5 bar (21.7 PSI)</text>
          </svg>
        )}

        {diagramId === 'chemistry_ph_solutions' && (
          <svg viewBox="0 0 680 255" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="255" fill="#f7f4ec" />
            {/* Top: pH Scale */}
            <text x="24" y="34" fill="#173526" fontSize="12.5" fontWeight="800">1. ESCALA DE pH EN SUELOS Y AGUAS DE RIEGO (pH = −log₁₀[H⁺])</text>
            {[
              { lbl: '0–4', txt: 'Muy ácido', x: 24, w: 120, fill: '#b83b28' },
              { lbl: '4.5–5.4', txt: 'Ácido (Al³⁺)', x: 148, w: 120, fill: '#d67a28' },
              { lbl: '5.5–6.8', txt: 'ÓPTIMO AGRÍCOLA', x: 272, w: 156, fill: '#2e6b48' },
              { lbl: '7.0–7.5', txt: 'Neutro', x: 432, w: 108, fill: '#2c7e8c' },
              { lbl: '7.6–14', txt: 'Alcalino (Fe/Zn ↓)', x: 544, w: 112, fill: '#3f568c' }
            ].map((b) => (
              <g key={b.lbl}>
                <rect x={b.x} y="44" width={b.w} height="48" rx="8" fill={b.fill} />
                <text x={b.x + b.w / 2} y="64" textAnchor="middle" fill="#fffdf8" fontSize="11.5" fontWeight="800">{b.lbl}</text>
                <text x={b.x + b.w / 2} y="82" textAnchor="middle" fill="#f7f4ec" fontSize="9.5" fontWeight="600">{b.txt}</text>
              </g>
            ))}

            {/* Bottom Left: Solutions & ppm */}
            <rect x="24" y="108" width="308" height="130" rx="12" fill="#173526" />
            <text x="40" y="132" fill="#f3df9e" fontSize="12" fontWeight="800">2. SOLUCIONES Y CONCENTRACIÓN</text>
            <text x="40" y="156" fill="#fffdf8" fontSize="12" fontWeight="700">• 1 ppm = 1 mg/L = 1 g / 1,000 L</text>
            <text x="40" y="180" fill="#fffdf8" fontSize="12" fontWeight="700">• Dilución: C₁ · V₁ = C₂ · V₂</text>
            <text x="40" y="204" fill="#d9e4db" fontSize="11.2">• Molaridad: M = moles soluto / Litros solución</text>
            <text x="40" y="224" fill="#e8c676" fontSize="10.5">Clave en fertirriego, hidroponía y caldos minerales.</text>

            {/* Bottom Right: Organic Functional Groups */}
            <rect x="348" y="108" width="308" height="130" rx="12" fill="#fffdf8" stroke="#173526" strokeWidth="1.6" />
            <text x="364" y="132" fill="#173526" fontSize="12" fontWeight="800">3. GRUPOS FUNCIONALES ORGÁNICOS</text>
            <text x="364" y="156" fill="#1c241b" fontSize="11.5" fontWeight="600">• Carboxilo (−COOH): ácidos húmicos y CIC</text>
            <text x="364" y="178" fill="#1c241b" fontSize="11.5" fontWeight="600">• Hidroxilo (−OH): alcoholes y azúcares</text>
            <text x="364" y="200" fill="#1c241b" fontSize="11.5" fontWeight="600">• Amino (−NH₂): aminoácidos y proteínas</text>
            <text x="364" y="222" fill="#2e6b48" fontSize="10.5" fontWeight="700">Determinan solubilidad y acción de agroquímicos.</text>
          </svg>
        )}

        {diagramId === 'statistics_distribution' && (
          <svg viewBox="0 0 680 250" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="250" fill="#f7f4ec" />
            {/* Left: Normal Curve */}
            <rect x="18" y="16" width="346" height="218" rx="14" fill="#fffdf8" stroke="#173526" strokeWidth="1.6" />
            <text x="34" y="40" fill="#173526" fontSize="12" fontWeight="800">DISTRIBUCIÓN NORMAL (CAMPANA DE GAUSS)</text>
            <line x1="36" y1="192" x2="346" y2="192" stroke="#657061" strokeWidth="1.8" />
            <path d="M44 192 C95 190 125 68 191 68 C257 68 287 190 338 192 Z" fill="rgba(46, 107, 72, 0.2)" />
            <path d="M135 192 L135 112 C152 80 170 68 191 68 C212 68 230 80 247 112 L247 192 Z" fill="rgba(46, 107, 72, 0.35)" />
            <path d="M44 192 C95 190 125 68 191 68 C257 68 287 190 338 192" fill="none" stroke="#173526" strokeWidth="3" />
            <line x1="191" y1="68" x2="191" y2="192" stroke="#b85628" strokeWidth="2" strokeDasharray="4 4" />
            <text x="191" y="148" textAnchor="middle" fill="#10261b" fontSize="12" fontWeight="800">68% (±1s)</text>
            <text x="191" y="210" textAnchor="middle" fill="#b85628" fontSize="11" fontWeight="800">Media (x̄)</text>
            <text x="135" y="210" textAnchor="middle" fill="#434e40" fontSize="10">−1s</text>
            <text x="247" y="210" textAnchor="middle" fill="#434e40" fontSize="10">+1s</text>

            {/* Right: Core Formulas */}
            <rect x="380" y="16" width="282" height="218" rx="14" fill="#173526" />
            <text x="396" y="42" fill="#f3df9e" fontSize="12.5" fontWeight="800">FÓRMULAS ESTADÍSTICAS CLAVE</text>
            <text x="396" y="74" fill="#fffdf8" fontSize="12" fontWeight="700">• Media:  x̄ = (Σ xᵢ) / n</text>
            <text x="396" y="104" fill="#fffdf8" fontSize="12" fontWeight="700">• Desv. estándar:  s = √[Σ(xᵢ−x̄)²/(n−1)]</text>
            <text x="396" y="134" fill="#f3df9e" fontSize="12.5" fontWeight="800">• CV (%) = (s / x̄) × 100</text>
            <rect x="396" y="156" width="250" height="60" rx="9" fill="#234d37" />
            <text x="410" y="178" fill="#fffdf8" fontSize="10.8" fontWeight="700">Criterio en ensayos de campo:</text>
            <text x="410" y="196" fill="#d9e4db" fontSize="10.4">CV &lt; 10% excelente · 10–20% aceptable</text>
            <text x="410" y="210" fill="#e8c676" fontSize="10.4">CV &gt; 25% alta variabilidad en el lote</text>
          </svg>
        )}

        {diagramId === 'soil_profile' && (
          <svg viewBox="0 0 680 250" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="250" fill="#f7f4ec" />
            {/* Sky & Plant */}
            <rect x="20" y="16" width="380" height="36" fill="#e5f1e6" rx="8" />
            <path d="M195 52 L195 24 M195 36 C180 26 170 28 168 38 C178 40 188 40 195 36 Z M195 32 C210 22 222 25 224 35 C214 37 204 37 195 32 Z" fill="#2e6b48" stroke="#173526" strokeWidth="2" />
            {/* Horizons */}
            <rect x="20" y="52" width="380" height="22" fill="#4f6d3a" />
            <text x="34" y="67" fill="#fffdf8" fontSize="12" fontWeight="700">Horizonte O · Hojarasca y materia orgánica fresca</text>

            <rect x="20" y="74" width="380" height="58" fill="#4b3523" />
            <text x="34" y="98" fill="#f3df9e" fontSize="13" fontWeight="700">Horizonte A · Capa Arable Fértil (0–20 cm)</text>
            <text x="34" y="117" fill="#ede4d5" fontSize="11">Alta actividad microbiana, humus y mayoría de raíces activas</text>

            <rect x="20" y="132" width="380" height="56" fill="#7c5230" />
            <text x="34" y="156" fill="#fffdf8" fontSize="13" fontWeight="700">Horizonte B · Subsuelo (20–40+ cm)</text>
            <text x="34" y="174" fill="#f4e6d8" fontSize="11">Acumulación de arcillas, óxidos de hierro y raíces profundas</text>

            <rect x="20" y="188" width="380" height="46" fill="#9c8a74" rx="0" />
            <text x="34" y="215" fill="#1f241d" fontSize="12" fontWeight="700">Horizonte C · Roca madre meteorizada</text>

            {/* Depth callout brackets on right */}
            <path d="M414 76 L426 76 L426 130 L414 130" fill="none" stroke="#b85628" strokeWidth="3" />
            <rect x="438" y="68" width="222" height="68" rx="10" fill="#fffdf8" stroke="#b85628" strokeWidth="1.5" />
            <text x="452" y="88" fill="#b85628" fontSize="12" fontWeight="700">Muestreo estándar (0–20 cm)</text>
            <text x="452" y="106" fill="#1f241d" fontSize="11">• Hortalizas, maíz y frijol</text>
            <text x="452" y="122" fill="#1f241d" fontSize="11">• 15–20 submuestras en zig-zag</text>

            <path d="M414 135 L426 135 L426 186 L414 186" fill="none" stroke="#173526" strokeWidth="3" />
            <rect x="438" y="146" width="222" height="64" rx="10" fill="#fffdf8" stroke="#173526" strokeWidth="1.5" />
            <text x="452" y="166" fill="#173526" fontSize="12" fontWeight="700">2.ª muestra (20–40 cm)</text>
            <text x="452" y="184" fill="#1f241d" fontSize="11">• Café, cacao y frutales</text>
            <text x="452" y="200" fill="#1f241d" fontSize="11">• Evalúa acidez subsuperficial</text>
          </svg>
        )}

        {diagramId === 'leaf_deficiencies' && (
          <svg viewBox="0 0 680 250" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="250" fill="#f7f4ec" />
            {/* Stylized stem & leaves in center */}
            <line x1="340" y1="225" x2="340" y2="45" stroke="#234d37" strokeWidth="7" strokeLinecap="round" />
            {/* Young top leaves */}
            <ellipse cx="312" cy="64" rx="28" ry="12" transform="rotate(-22 312 64)" fill="#8cc65b" stroke="#173526" strokeWidth="1.5" />
            <ellipse cx="368" cy="64" rx="28" ry="12" transform="rotate(22 368 64)" fill="#c9df6e" stroke="#173526" strokeWidth="1.5" />
            {/* Middle leaves */}
            <ellipse cx="298" cy="126" rx="40" ry="16" transform="rotate(-14 298 126)" fill="#2e6b48" stroke="#173526" strokeWidth="1.5" />
            <ellipse cx="382" cy="126" rx="40" ry="16" transform="rotate(14 382 126)" fill="#2e6b48" stroke="#173526" strokeWidth="1.5" />
            {/* Old bottom leaves */}
            <ellipse cx="294" cy="186" rx="44" ry="17" transform="rotate(-10 294 186)" fill="#e3be4b" stroke="#8a5a14" strokeWidth="1.8" />
            <ellipse cx="386" cy="186" rx="44" ry="17" transform="rotate(10 386 186)" fill="#d6a944" stroke="#8a5a14" strokeWidth="1.8" />
            <rect x="285" y="220" width="110" height="14" rx="6" fill="#5c4028" />

            {/* Left panel: Mobile nutrients (Old leaves) */}
            <rect x="14" y="132" width="232" height="102" rx="12" fill="#fffdf8" stroke="#b85628" strokeWidth="1.8" />
            <text x="26" y="153" fill="#b85628" fontSize="10.4" fontWeight="700">HOJAS VIEJAS (Nutrientes Móviles)</text>
            <text x="26" y="173" fill="#1f241d" fontSize="10">• Nitrógeno (N): amarillo uniforme</text>
            <text x="26" y="190" fill="#1f241d" fontSize="10">• Fósforo (P): tonos púrpura/rojizos</text>
            <text x="26" y="207" fill="#1f241d" fontSize="10">• Potasio (K): bordes quemados</text>
            <text x="26" y="224" fill="#1f241d" fontSize="10">• Magnesio (Mg): clorosis intervenal</text>
            <line x1="246" y1="186" x2="256" y2="186" stroke="#b85628" strokeWidth="2.5" />

            {/* Right panel: Immobile nutrients (Young leaves) */}
            <rect x="434" y="20" width="232" height="100" rx="12" fill="#fffdf8" stroke="#173526" strokeWidth="1.8" />
            <text x="446" y="41" fill="#173526" fontSize="10.6" fontWeight="700">BROTES NUEVOS (Inmóviles)</text>
            <text x="446" y="61" fill="#1f241d" fontSize="10">• Hierro (Fe): clorosis intervenal</text>
            <text x="446" y="78" fill="#1f241d" fontSize="10">• Calcio (Ca): deformación / pudrición</text>
            <text x="446" y="95" fill="#1f241d" fontSize="10">• Boro (B): ápice muerto / mal cuaje</text>
            <text x="446" y="111" fill="#4e564a" fontSize="9.8">No migran desde las hojas viejas</text>
            <line x1="396" y1="64" x2="434" y2="64" stroke="#173526" strokeWidth="2.5" />

            {/* Top-left rule badge */}
            <rect x="18" y="20" width="224" height="72" rx="12" fill="#173526" />
            <text x="32" y="42" fill="#f3df9e" fontSize="12" fontWeight="700">REGLA DE CAMPO</text>
            <text x="32" y="60" fill="#fffdf8" fontSize="11">Confirma siempre con análisis de</text>
            <text x="32" y="76" fill="#fffdf8" fontSize="11">suelo + pH antes de fertilizar.</text>
          </svg>
        )}

        {diagramId === 'irrigation_balance' && (
          <svg viewBox="0 0 680 250" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="250" fill="#f7f4ec" />
            <text x="24" y="30" fill="#173526" fontSize="14" fontWeight="700">Eficiencia de Aplicación por Sistema de Riego</text>

            {/* Bar chart */}
            {[
              { label: 'Goteo localizado', pct: 90, w: 324, color: '#173526' },
              { label: 'Microaspersión', pct: 85, w: 306, color: '#2e6b48' },
              { label: 'Aspersión', pct: 75, w: 270, color: '#4c8b68' },
              { label: 'Gravedad / surcos', pct: 55, w: 198, color: '#b85628' }
            ].map((row, idx) => {
              const y = 50 + idx * 44;
              return (
                <g key={row.label}>
                  <text x="24" y={y + 20} fill="#1f241d" fontSize="12" fontWeight="600">{row.label}</text>
                  <rect x="160" y={y + 4} width="360" height="24" rx="8" fill="#e5e1d5" />
                  <rect x="160" y={y + 4} width={row.w} height="24" rx="8" fill={row.color} />
                  <text x={168 + row.w} y={y + 20} fill="#173526" fontSize="12" fontWeight="800">{row.pct}%</text>
                </g>
              );
            })}

            {/* Formulas sidebar */}
            <rect x="532" y="34" width="132" height="190" rx="12" fill="#173526" />
            <text x="546" y="58" fill="#f3df9e" fontSize="11.5" fontWeight="700">FÓRMULAS CLAVE</text>
            <text x="546" y="84" fill="#fffdf8" fontSize="11" fontWeight="700">Lb = Ln ÷ Ef</text>
            <text x="546" y="102" fill="#c9d5cb" fontSize="10">Lámina bruta (mm)</text>
            <text x="546" y="128" fill="#fffdf8" fontSize="11" fontWeight="700">ETc = ETo × Kc</text>
            <text x="546" y="146" fill="#c9d5cb" fontSize="10">Demanda diaria</text>
            <text x="546" y="174" fill="#f3df9e" fontSize="11" fontWeight="700">1 mm = 10 m³/ha</text>
            <text x="546" y="192" fill="#c9d5cb" fontSize="10">1 litro por m²</text>
          </svg>
        )}

        {diagramId === 'ipm_pyramid' && (
          <svg viewBox="0 0 680 250" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="250" fill="#f7f4ec" />
            {/* 4-tier MIP pyramid */}
            <polygon points="340,18 270,68 410,68" fill="#b85628" />
            <text x="340" y="54" textAnchor="middle" fill="#fffdf8" fontSize="11" fontWeight="700">4. Químico</text>

            <polygon points="264,74 416,74 468,124 212,124" fill="#c9922b" />
            <text x="340" y="104" textAnchor="middle" fill="#10261b" fontSize="12" fontWeight="700">3. Control Biológico (Trichoderma, Beauveria, Mariquitas)</text>

            <polygon points="204,130 476,130 532,180 148,180" fill="#2e6b48" />
            <text x="340" y="160" textAnchor="middle" fill="#fffdf8" fontSize="12" fontWeight="700">2. Monitoreo en "W" + Trampas Amarillas/Azules + Umbrales</text>

            <polygon points="140,186 540,186 600,236 80,236" fill="#173526" />
            <text x="340" y="216" textAnchor="middle" fill="#f3df9e" fontSize="12.5" fontWeight="700">1. BASE PREVENTIVA: Rotación, Semilla Sana, Mallas, Pepena y Nutrición</text>

            <text x="424" y="48" fill="#96291b" fontSize="11" fontWeight="700">← Último recurso (rotar IRAC/FRAC)</text>
          </svg>
        )}

        {diagramId === 'agroforestry_system' && (
          <svg viewBox="0 0 680 250" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="250" fill="#edf4ee" />
            {/* Sun */}
            <circle cx="600" cy="46" r="24" fill="#f3cf76" />
            {/* Sloped hillside */}
            <polygon points="0,120 680,210 680,250 0,250" fill="#5e4228" />
            <polygon points="0,112 680,202 680,216 0,126" fill="#3c6e47" />
            {/* Shade tree (Inga) */}
            <rect x="135" y="76" width="14" height="58" fill="#5a3b22" />
            <ellipse cx="142" cy="64" rx="72" ry="34" fill="#234d37" />
            <text x="142" y="68" textAnchor="middle" fill="#f3df9e" fontSize="11" fontWeight="700">Sombra Inga (30–45%)</text>
            {/* Coffee bushes along contour */}
            {[255, 345, 435].map((x, idx) => (
              <g key={x}>
                <ellipse cx={x} cy={132 + idx * 12} rx="28" ry="20" fill="#2e6b48" stroke="#173526" strokeWidth="1.5" />
                <circle cx={x - 8} cy={130 + idx * 12} r="3.5" fill="#b83227" />
                <circle cx={x + 6} cy={136 + idx * 12} r="3.5" fill="#b83227" />
                <circle cx={x + 2} cy={124 + idx * 12} r="3.5" fill="#b83227" />
              </g>
            ))}
            {/* Live barrier */}
            <rect x="515" y="160" width="44" height="28" rx="6" fill="#779f3e" />
            <text x="537" y="178" textAnchor="middle" fill="#10261b" fontSize="9.5" fontWeight="700">Vetiver</text>

            {/* Annotations */}
            <rect x="260" y="22" width="270" height="68" rx="10" fill="#fffdf8" stroke="#173526" strokeWidth="1.4" />
            <text x="274" y="42" fill="#173526" fontSize="11.5" fontWeight="700">Claves del sistema agroforestal:</text>
            <text x="274" y="59" fill="#1f241d" fontSize="10.5">• Inga aporta materia orgánica y fija N₂</text>
            <text x="274" y="75" fill="#1f241d" fontSize="10.5">• Surcos en curvas a nivel + barrera viva</text>
          </svg>
        )}

        {diagramId === 'experimental_blocks' && (
          <svg viewBox="0 0 680 250" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="250" fill="#f7f4ec" />
            {/* Slope arrow on left */}
            <line x1="48" y1="36" x2="48" y2="215" stroke="#b85628" strokeWidth="4" />
            <polygon points="48,228 38,208 58,208" fill="#b85628" />
            <text x="62" y="132" fill="#b85628" fontSize="11.5" fontWeight="800" transform="rotate(-90 62 132)" textAnchor="middle">
              GRADIENTE (PENDIENTE / SUELO)
            </text>

            {/* 3 Blocks perpendicular to gradient */}
            {[
              { name: 'BLOQUE I (Parte alta)', treats: ['T3', 'T1', 'T4', 'T2'], y: 26 },
              { name: 'BLOQUE II (Parte media)', treats: ['T1', 'T4', 'T2', 'T3'], y: 98 },
              { name: 'BLOQUE III (Parte baja)', treats: ['T2', 'T3', 'T1', 'T4'], y: 170 }
            ].map((blk) => (
              <g key={blk.name}>
                <text x="95" y={blk.y + 12} fill="#173526" fontSize="11.5" fontWeight="700">{blk.name}</text>
                {blk.treats.map((t, i) => {
                  const colorsMap: Record<string, string> = {
                    T1: '#173526',
                    T2: '#2e6b48',
                    T3: '#b85628',
                    T4: '#c9922b'
                  };
                  return (
                    <g key={`${blk.name}-${t}`}>
                      <rect x={95 + i * 138} y={blk.y + 18} width="126" height="40" rx="8" fill={colorsMap[t]} />
                      <text x={158 + i * 138} y={blk.y + 42} textAnchor="middle" fill="#fffdf8" fontSize="13" fontWeight="800">
                        {t}
                      </text>
                    </g>
                  );
                })}
              </g>
            ))}
          </svg>
        )}

        {diagramId === 'machinery_management' && (
          <svg viewBox="0 0 680 250" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="250" fill="#f7f4ec" />
            {/* Left panel: Capacidad Efectiva de Campo */}
            <rect x="22" y="18" width="305" height="214" rx="14" fill="#173526" />
            <text x="42" y="44" fill="#f3df9e" fontSize="13" fontWeight="800">1. Mecanización y Rendimiento</text>
            <rect x="42" y="58" width="265" height="44" rx="10" fill="#234d37" />
            <text x="174" y="85" textAnchor="middle" fill="#fffdf8" fontSize="14.5" fontWeight="800">Ce = (V × A × Ef) / 10</text>
            <text x="42" y="124" fill="#d9e4db" fontSize="11.5">• V = Velocidad de avance (km/h)</text>
            <text x="42" y="146" fill="#d9e4db" fontSize="11.5">• A = Ancho efectivo del implemento (m)</text>
            <text x="42" y="168" fill="#d9e4db" fontSize="11.5">• Ef = Eficiencia de campo (0.65 – 0.85)</text>
            <rect x="42" y="186" width="265" height="30" rx="8" fill="#b85628" />
            <text x="174" y="205" textAnchor="middle" fill="#fffdf8" fontSize="11.5" fontWeight="700">Menor patinaje → Menor consumo diésel/ha</text>

            {/* Right panel: 4 Pilares de Gestión Agrícola */}
            <rect x="348" y="18" width="310" height="214" rx="14" fill="#fffdf8" stroke="#173526" strokeWidth="1.5" />
            <text x="368" y="44" fill="#173526" fontSize="13" fontWeight="800">2. Pilares de Gestión y Agroexportación</text>
            {[
              { title: 'Costos y Punto de Equilibrio', sub: 'Costo/qq, margen neto y flujo de caja', color: '#173526', y: 60 },
              { title: 'Calidad e Inocuidad (BPA)', sub: 'Trazabilidad, LMR y GlobalG.A.P.', color: '#2e6b48', y: 102 },
              { title: 'Extensión y Liderazgo Rural', sub: 'Comunicación clara con productores', color: '#b85628', y: 144 },
              { title: 'Comercio y Logística', sub: 'Incoterms, cadena de frío y fitosanitario', color: '#8a5a14', y: 186 }
            ].map((item) => (
              <g key={item.title}>
                <rect x="368" y={item.y} width="270" height="34" rx="8" fill={item.color} />
                <text x="380" y={item.y + 15} fill="#fffdf8" fontSize="11.5" fontWeight="700">{item.title}</text>
                <text x="380" y={item.y + 28} fill="#f3df9e" fontSize="9.8">{item.sub}</text>
              </g>
            ))}
          </svg>
        )}

        {diagramId === 'plant_cell_osmosis' && (
          <svg viewBox="0 0 680 250" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="250" fill="#f7f4ec" />
            {/* Left: Turgid cell */}
            <rect x="34" y="22" width="280" height="206" rx="16" fill="#fffdf8" stroke="#2e6b48" strokeWidth="2" />
            <text x="174" y="46" textAnchor="middle" fill="#173526" fontSize="13" fontWeight="700">Célula Turgente (Riego Óptimo)</text>
            <rect x="84" y="64" width="180" height="114" rx="22" fill="#d8efdb" stroke="#173526" strokeWidth="4" />
            <ellipse cx="174" cy="121" rx="68" ry="38" fill="#6cc0e5" stroke="#1d6a8a" strokeWidth="2" />
            <text x="174" y="125" textAnchor="middle" fill="#10261b" fontSize="11.5" fontWeight="700">Vacuola llena (H₂O)</text>
            <text x="174" y="204" textAnchor="middle" fill="#2e6b48" fontSize="11" fontWeight="700">Agua entra por ósmosis → Planta erguida</text>

            {/* Right: Plasmolyzed cell */}
            <rect x="366" y="22" width="280" height="206" rx="16" fill="#fffdf8" stroke="#b85628" strokeWidth="2" />
            <text x="506" y="46" textAnchor="middle" fill="#96291b" fontSize="13" fontWeight="700">Plasmólisis (Exceso de Sales)</text>
            <rect x="416" y="64" width="180" height="114" rx="22" fill="#f4ead6" stroke="#8a5a14" strokeWidth="4" />
            <ellipse cx="506" cy="121" rx="34" ry="22" fill="#d79c63" stroke="#96291b" strokeWidth="2" />
            <text x="506" y="125" textAnchor="middle" fill="#fffdf8" fontSize="10.5" fontWeight="700">Contraída</text>
            <text x="506" y="204" textAnchor="middle" fill="#96291b" fontSize="11" fontWeight="700">Agua sale hacia el suelo salino → Marchitez</text>
          </svg>
        )}

        {diagramId === 'human_dev_leadership' && (
          <svg viewBox="0 0 680 260" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="260" fill="#f7f4ec" />
            {/* Left: Matriz de Eisenhower */}
            <rect x="16" y="16" width="318" height="228" rx="14" fill="#fffdf8" stroke="#173526" strokeWidth="1.6" />
            <text x="32" y="39" fill="#173526" fontSize="11.5" fontWeight="800">1. MATRIZ DE EISENHOWER (TIEMPO)</text>
            <rect x="30" y="50" width="140" height="84" rx="9" fill="#b85628" />
            <text x="40" y="70" fill="#fffdf8" fontSize="10.5" fontWeight="800">C1 · HACER YA</text>
            <text x="40" y="88" fill="#fae2d4" fontSize="9.5">Urgente e Importante</text>
            <text x="40" y="104" fill="#fffdf8" fontSize="9.2">Crisis, parcial mañana,</text>
            <text x="40" y="118" fill="#fffdf8" fontSize="9.2">falla de bomba</text>

            <rect x="180" y="50" width="140" height="84" rx="9" fill="#173526" />
            <text x="190" y="70" fill="#f3df9e" fontSize="10.5" fontWeight="800">C2 · PLANIFICAR ★</text>
            <text x="190" y="88" fill="#c9e2cf" fontSize="9.5">Importante, No Urgente</text>
            <text x="190" y="104" fill="#fffdf8" fontSize="9.2">Estudio semanal, CAD,</text>
            <text x="190" y="118" fill="#fffdf8" fontSize="9.2">prevención en finca</text>

            <rect x="30" y="144" width="140" height="84" rx="9" fill="#e8e2d2" />
            <text x="40" y="164" fill="#1c241b" fontSize="10.5" fontWeight="800">C3 · DELEGAR</text>
            <text x="40" y="182" fill="#434e40" fontSize="9.5">Urgente, No Importante</text>
            <text x="40" y="198" fill="#434e40" fontSize="9.2">Interrupciones y chats</text>
            <text x="40" y="212" fill="#434e40" fontSize="9.2">sin prioridad</text>

            <rect x="180" y="144" width="140" height="84" rx="9" fill="#f1ece1" stroke="#c8c0ae" strokeWidth="1" />
            <text x="190" y="164" fill="#657061" fontSize="10.5" fontWeight="800">C4 · ELIMINAR</text>
            <text x="190" y="182" fill="#657061" fontSize="9.5">Ni Urgente ni Imp.</text>
            <text x="190" y="198" fill="#657061" fontSize="9.2">Scroll infinito y</text>
            <text x="190" y="212" fill="#657061" fontSize="9.2">distracciones</text>

            {/* Right: Liderazgo Situacional & Ética */}
            <rect x="348" y="16" width="316" height="228" rx="14" fill="#173526" />
            <text x="364" y="39" fill="#f3df9e" fontSize="11.5" fontWeight="800">2. LIDERAZGO SITUACIONAL EN CAMPO</text>
            {[
              { code: 'E1', name: 'DIRIGIR', desc: 'Novato entusiasta → guía paso a paso', color: '#2b5e41', y: 52 },
              { code: 'E2', name: 'ENTRENAR', desc: 'Aprendiz con dudas → enseñar + motivar', color: '#2b5e41', y: 94 },
              { code: 'E3', name: 'PARTICIPAR', desc: 'Capaz cauteloso → decidir juntos', color: '#2b5e41', y: 136 },
              { code: 'E4', name: 'DELEGAR', desc: 'Caporal experto → meta clara y autonomía', color: '#b85628', y: 178 }
            ].map((s) => (
              <g key={s.code}>
                <rect x="364" y={s.y} width="284" height="34" rx="8" fill={s.color} />
                <text x="376" y={s.y + 15} fill="#f3df9e" fontSize="10.8" fontWeight="800">{s.code} · {s.name}</text>
                <text x="376" y={s.y + 28} fill="#edf4ee" fontSize="9.6">{s.desc}</text>
              </g>
            ))}
            <text x="506" y="232" textAnchor="middle" fill="#c9e2cf" fontSize="9.6" fontWeight="700">Asertividad (HIP) = Hecho + Impacto + Propuesta</text>
          </svg>
        )}

        {diagramId === 'cad_coordinates_parcel' && (
          <svg viewBox="0 0 680 265" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="265" fill="#10202b" />
            {/* Subtle CAD Grid */}
            <g stroke="#244357" strokeWidth="0.8">
              {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
                <line key={x} x1={x} y1="16" x2={x} y2="248" />
              ))}
              {[40, 80, 120, 160, 200, 240].map((y) => (
                <line key={y} x1="16" y1={y} x2="365" y2={y} />
              ))}
            </g>
            {/* Left CAD Viewport: Coordinate axes & Farm Polygon */}
            <rect x="16" y="16" width="350" height="232" rx="10" fill="none" stroke="#5cc4e8" strokeWidth="1.5" />
            <text x="28" y="34" fill="#8ee3ff" fontSize="10.2" fontWeight="800">ESPACIO MODELO 1:1 (METROS · X=ESTE, Y=NORTE)</text>
            {/* Axes */}
            <line x1="42" y1="226" x2="354" y2="226" stroke="#7bd89f" strokeWidth="1.8" />
            <line x1="42" y1="226" x2="42" y2="48" stroke="#f5a88e" strokeWidth="1.8" />
            <text x="354" y="218" textAnchor="end" fill="#7bd89f" fontSize="9.8" fontWeight="700">+X (Este)</text>
            <text x="48" y="58" fill="#f5a88e" fontSize="9.8" fontWeight="700">+Y (Norte)</text>
            {/* Closed Farm PLINE Polygon */}
            <polygon points="80,200 280,200 310,92 120,76" fill="rgba(123, 216, 159, 0.16)" stroke="#f3df9e" strokeWidth="2.8" />
            {/* Internal irrigation laterals (CYAN DASHED) */}
            <line x1="94" y1="170" x2="288" y2="170" stroke="#5cc4e8" strokeWidth="1.5" strokeDasharray="6 4" />
            <line x1="104" y1="140" x2="296" y2="140" stroke="#5cc4e8" strokeWidth="1.5" strokeDasharray="6 4" />
            <line x1="112" y1="110" x2="304" y2="110" stroke="#5cc4e8" strokeWidth="1.5" strokeDasharray="6 4" />
            {/* OSNAP vertices */}
            <rect x="76" y="196" width="8" height="8" fill="none" stroke="#80ff9f" strokeWidth="2" />
            <rect x="276" y="196" width="8" height="8" fill="none" stroke="#80ff9f" strokeWidth="2" />
            <rect x="306" y="88" width="8" height="8" fill="none" stroke="#80ff9f" strokeWidth="2" />
            <rect x="116" y="72" width="8" height="8" fill="none" stroke="#80ff9f" strokeWidth="2" />
            <text x="72" y="216" fill="#fffdf8" fontSize="9.4">(0,0)</text>
            <text x="242" y="216" fill="#f3df9e" fontSize="9.4">@80,0</text>
            <text x="274" y="82" fill="#8ee3ff" fontSize="9.4">@45&lt;75°</text>
            <text x="168" y="158" fill="#fffdf8" fontSize="10.2" fontWeight="700">PLINE Cerrada</text>

            {/* Right Panel: CAD Rules & Layout Scale Cheat Sheet */}
            <rect x="382" y="16" width="282" height="232" rx="10" fill="#172d3d" stroke="#5cc4e8" strokeWidth="1.3" />
            <text x="396" y="38" fill="#f3df9e" fontSize="11" fontWeight="800">FLUJO CAD PROFESIONAL</text>
            <rect x="396" y="48" width="254" height="44" rx="7" fill="#0f202c" />
            <text x="406" y="65" fill="#8ee3ff" fontSize="9.8" fontWeight="700">1. Coordenadas y Precisión</text>
            <text x="406" y="82" fill="#e2eff5" fontSize="8.8">Abs (X,Y) · Rel @ΔX,ΔY · Polar @d&lt;θ · F3</text>

            <rect x="396" y="100" width="254" height="44" rx="7" fill="#0f202c" />
            <text x="406" y="117" fill="#7bd89f" fontSize="9.8" fontWeight="700">2. Escala y Conversión Agraria</text>
            <text x="406" y="134" fill="#e2eff5" fontSize="8.8">1:500 → 1 cm = 5 m · 1 ha = 10,000 m²</text>

            <rect x="396" y="152" width="254" height="44" rx="7" fill="#0f202c" />
            <text x="406" y="169" fill="#f5b884" fontSize="9.8" fontWeight="700">3. Viewport en Layout (m → mm)</text>
            <text x="406" y="186" fill="#e2eff5" fontSize="8.8">Z → (1000/Escala)XP · 1:500 = 2XP · Lock</text>

            <rect x="396" y="204" width="254" height="32" rx="7" fill="#1f6b3e" />
            <text x="523" y="224" textAnchor="middle" fill="#fffdf8" fontSize="9.4" fontWeight="700">Capas ByLayer · Cota DAL · Exportar DXF/PDF</text>
          </svg>
        )}

        {diagramId === 'plant_vascular_tissues' && (
          <svg viewBox="0 0 680 260" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="260" fill="#f7f4ec" />
            {/* Left: Cross-section of vascular bundle */}
            <rect x="16" y="16" width="256" height="228" rx="14" fill="#fffdf8" stroke="#173526" strokeWidth="1.6" />
            <text x="144" y="37" textAnchor="middle" fill="#173526" fontSize="10.8" fontWeight="800">CORTE DE HAZ VASCULAR</text>
            {/* Outer epidermis ring */}
            <circle cx="144" cy="136" r="76" fill="#eef4ee" stroke="#2e6b48" strokeWidth="2.5" />
            {/* Phloem arc (outer) */}
            <path d="M90 100 A64 64 0 0 1 198 100 L176 122 A38 38 0 0 0 112 122 Z" fill="#b85628" opacity="0.88" />
            <text x="144" y="96" textAnchor="middle" fill="#fffdf8" fontSize="10" fontWeight="800">FLOEMA</text>
            {/* Cambium band */}
            <rect x="92" y="124" width="104" height="16" rx="6" fill="#f3df9e" stroke="#8a5a14" strokeWidth="1.4" />
            <text x="144" y="135" textAnchor="middle" fill="#173526" fontSize="9" fontWeight="800">CÁMBIUM VASCULAR</text>
            {/* Xylem vessels (inner) */}
            <circle cx="122" cy="166" r="13" fill="#173526" />
            <circle cx="144" cy="176" r="15" fill="#173526" />
            <circle cx="166" cy="166" r="13" fill="#173526" />
            <text x="144" y="203" textAnchor="middle" fill="#173526" fontSize="10" fontWeight="800">XILEMA (INTERNO)</text>
            <text x="144" y="232" textAnchor="middle" fill="#434e40" fontSize="9.2">Alinear cámbium = éxito en injerto</text>

            {/* Right: Xylem vs Phloem comparison panels */}
            <rect x="288" y="16" width="376" height="106" rx="12" fill="#173526" />
            <text x="304" y="38" fill="#f3df9e" fontSize="11" fontWeight="800">XILEMA · Savia bruta (↑ Unidireccional)</text>
            <text x="304" y="58" fill="#fffdf8" fontSize="10">• Células muertas lignificadas (vasos y traqueidas)</text>
            <text x="304" y="76" fill="#d9e4db" fontSize="10">• Transporta H₂O + minerales desde la raíz al follaje</text>
            <text x="304" y="94" fill="#c9e2cf" fontSize="9.8">• Motor: tensión-cohesión por transpiración estomática</text>
            <text x="304" y="111" fill="#f3df9e" fontSize="9.4" fontWeight="700">Alerta: Fusarium y Ralstonia obstruyen vasos del xilema</text>

            <rect x="288" y="136" width="376" height="108" rx="12" fill="#fffdf8" stroke="#b85628" strokeWidth="1.6" />
            <text x="304" y="158" fill="#b85628" fontSize="11" fontWeight="800">FLOEMA · Savia elaborada (↕ Bidireccional)</text>
            <text x="304" y="178" fill="#1f241d" fontSize="10">• Células vivas (tubos cribosos + acompañantes)</text>
            <text x="304" y="196" fill="#1f241d" fontSize="10">• Moviliza sacarosa y aminoácidos (fuente → sumidero)</text>
            <text x="304" y="214" fill="#434e40" fontSize="9.8">• Motor: flujo por presión osmótica (hipótesis Münch)</text>
            <text x="304" y="232" fill="#b85628" fontSize="9.4" fontWeight="700">Clave: el anillado corta el floema y bloquea a la raíz</text>
          </svg>
        )}

        {diagramId === 'monocot_dicot_anatomy' && (
          <svg viewBox="0 0 680 260" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="260" fill="#f7f4ec" />
            {/* Left column: Monocotiledónea */}
            <rect x="16" y="16" width="316" height="228" rx="14" fill="#173526" />
            <text x="174" y="38" textAnchor="middle" fill="#f3df9e" fontSize="11.2" fontWeight="800">MONOCOTILEDÓNEA (Maíz, Caña, Arroz)</text>
            {/* Stem scatter graphic */}
            <circle cx="84" cy="108" r="40" fill="#234d37" stroke="#f3df9e" strokeWidth="1.8" />
            {[
              [66, 94], [92, 86], [104, 108], [76, 118], [94, 128], [62, 112], [84, 106]
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#f3df9e" />
            ))}
            <text x="84" y="164" textAnchor="middle" fill="#c9e2cf" fontSize="9.2" fontWeight="700">Haces dispersos</text>
            <text x="84" y="178" textAnchor="middle" fill="#c9e2cf" fontSize="9">Sin cámbium</text>
            {/* Traits list */}
            <text x="142" y="76" fill="#fffdf8" fontSize="10" fontWeight="700">• 1 cotiledón</text>
            <text x="142" y="96" fill="#d9e4db" fontSize="9.6">• Raíz fasciculada</text>
            <text x="142" y="116" fill="#d9e4db" fontSize="9.6">• Nervadura paralela</text>
            <text x="142" y="136" fill="#d9e4db" fontSize="9.6">• Flores trímeras (3×)</text>
            <text x="142" y="156" fill="#d9e4db" fontSize="9.6">• Sin engrosamiento</text>
            <rect x="30" y="196" width="288" height="34" rx="8" fill="#2e6b48" />
            <text x="174" y="217" textAnchor="middle" fill="#fffdf8" fontSize="9.5" fontWeight="700">Tolerante a herbicidas auxínicos (ej. 2,4-D)</text>

            {/* Right column: Dicotiledónea */}
            <rect x="348" y="16" width="316" height="228" rx="14" fill="#fffdf8" stroke="#173526" strokeWidth="1.8" />
            <text x="506" y="38" textAnchor="middle" fill="#173526" fontSize="11.2" fontWeight="800">DICOTILEDÓNEA (Frijol, Café, Tomate)</text>
            {/* Stem ring graphic */}
            <circle cx="416" cy="108" r="40" fill="#eef4ee" stroke="#173526" strokeWidth="1.8" />
            <circle cx="416" cy="108" r="24" fill="none" stroke="#b85628" strokeWidth="1.5" strokeDasharray="3 2" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={416 + 24 * Math.cos(rad)}
                  cy={108 + 24 * Math.sin(rad)}
                  r="4.2"
                  fill="#173526"
                />
              );
            })}
            <text x="416" y="164" textAnchor="middle" fill="#173526" fontSize="9.2" fontWeight="700">Haces en anillo</text>
            <text x="416" y="178" textAnchor="middle" fill="#b85628" fontSize="9">Con cámbium</text>
            {/* Traits list */}
            <text x="474" y="76" fill="#173526" fontSize="10" fontWeight="700">• 2 cotiledones</text>
            <text x="474" y="96" fill="#1f241d" fontSize="9.6">• Raíz pivotante</text>
            <text x="474" y="116" fill="#1f241d" fontSize="9.6">• Nervadura reticulada</text>
            <text x="474" y="136" fill="#1f241d" fontSize="9.6">• Flores 4× o 5×</text>
            <text x="474" y="156" fill="#1f241d" fontSize="9.6">• Crecimiento leñoso</text>
            <rect x="362" y="196" width="288" height="34" rx="8" fill="#b85628" />
            <text x="506" y="217" textAnchor="middle" fill="#fffdf8" fontSize="9.5" fontWeight="700">Permite injertos y poda de formación leñosa</text>
          </svg>
        )}

        {diagramId === 'calculus_limits_continuity' && (
          <svg viewBox="0 0 680 260" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="260" fill="#f7f4ec" />
            {/* Left: Graph of removable hole limit */}
            <rect x="16" y="16" width="324" height="228" rx="14" fill="#fffdf8" stroke="#173526" strokeWidth="1.6" />
            <text x="32" y="37" fill="#173526" fontSize="10.8" fontWeight="800">1. LÍMITES LATERALES Y HUECO 0/0</text>
            {/* Axes */}
            <line x1="48" y1="202" x2="318" y2="202" stroke="#173526" strokeWidth="1.8" />
            <line x1="68" y1="214" x2="68" y2="54" stroke="#173526" strokeWidth="1.8" />
            <text x="316" y="218" textAnchor="end" fill="#434e40" fontSize="9.2">x</text>
            <text x="56" y="64" fill="#434e40" fontSize="9.2">f(x)</text>
            {/* Line y = x + 2 with removable hole at x = 2, y = 4 */}
            <line x1="78" y1="184" x2="294" y2="74" stroke="#2e6b48" strokeWidth="3" />
            {/* Dashed projection to x=2 and L=4 */}
            <line x1="186" y1="129" x2="186" y2="202" stroke="#b85628" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="68" y1="129" x2="186" y2="129" stroke="#b85628" strokeWidth="1.5" strokeDasharray="4 3" />
            {/* Open circle hole */}
            <circle cx="186" cy="129" r="6" fill="#fffdf8" stroke="#b85628" strokeWidth="2.6" />
            <text x="186" y="216" textAnchor="middle" fill="#b85628" fontSize="9.6" fontWeight="800">a = 2</text>
            <text x="58" y="133" textAnchor="end" fill="#b85628" fontSize="9.6" fontWeight="800">L=4</text>
            <text x="130" y="114" fill="#173526" fontSize="9.2" fontWeight="700">x → 2⁻</text>
            <text x="208" y="152" fill="#173526" fontSize="9.2" fontWeight="700">x → 2⁺</text>
            <text x="178" y="234" textAnchor="middle" fill="#173526" fontSize="9.2" fontWeight="700">lim(x→2) (x²−4)/(x−2) = 4</text>

            {/* Right: 3 Conditions of Continuity & Derivative bridge */}
            <rect x="356" y="16" width="308" height="228" rx="14" fill="#173526" />
            <text x="372" y="38" fill="#f3df9e" fontSize="10.8" fontWeight="800">2. CONTINUIDAD Y PUENTE A DERIVADA</text>
            <rect x="372" y="50" width="276" height="44" rx="8" fill="#234d37" />
            <text x="384" y="67" fill="#f3df9e" fontSize="9.8" fontWeight="700">Existencia del límite</text>
            <text x="384" y="84" fill="#fffdf8" fontSize="9.4">lim(x→a⁻) f(x) = lim(x→a⁺) f(x) = L</text>

            <rect x="372" y="102" width="276" height="62" rx="8" fill="#234d37" />
            <text x="384" y="119" fill="#f3df9e" fontSize="9.8" fontWeight="700">3 condiciones de continuidad en x = a</text>
            <text x="384" y="136" fill="#d9e4db" fontSize="9.2">1) f(a) definida   2) Existe lim(x→a) f(x)</text>
            <text x="384" y="152" fill="#d9e4db" fontSize="9.2">3) lim(x→a) f(x) = f(a) (sin saltos/huecos)</text>

            <rect x="372" y="174" width="276" height="54" rx="8" fill="#b85628" />
            <text x="510" y="194" textAnchor="middle" fill="#f3df9e" fontSize="9.6" fontWeight="800">DEFINICIÓN FORMAL DE DERIVADA</text>
            <text x="510" y="214" textAnchor="middle" fill="#fffdf8" fontSize="10.6" fontWeight="800">f'(x) = lim(h→0) [f(x+h) − f(x)] / h</text>
          </svg>
        )}

        {diagramId === 'scientific_imryd_flow' && (
          <svg viewBox="0 0 680 260" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="260" fill="#f7f4ec" />
            <text x="20" y="30" fill="#173526" fontSize="11.5" fontWeight="800">ESTRUCTURA IMRyD DEL ARTÍCULO CIENTÍFICO AGRONÓMICO</text>
            {/* 4 IMRyD horizontal cards */}
            {[
              { code: 'I', title: 'Introducción', sub1: 'Problema + Vacío', sub2: 'Objetivo / Hipótesis', color: '#173526', x: 18 },
              { code: 'M', title: 'Métodos', sub1: 'Diseño (DCA/DBCA)', sub2: 'Variables y ANOVA', color: '#2e6b48', x: 182 },
              { code: 'R', title: 'Resultados', sub1: 'Tablas y Figuras SI', sub2: 'Datos sin opinar', color: '#b85628', x: 346 },
              { code: 'D', title: 'Discusión', sub1: 'Contraste literatura', sub2: 'Conclusión clave', color: '#8a5a14', x: 510 }
            ].map((blk, idx) => (
              <g key={blk.code}>
                <rect x={blk.x} y="44" width="152" height="92" rx="11" fill={blk.color} />
                <text x={blk.x + 76} y="66" textAnchor="middle" fill="#f3df9e" fontSize="13" fontWeight="800">{blk.code} · {blk.title}</text>
                <text x={blk.x + 76} y="92" textAnchor="middle" fill="#fffdf8" fontSize="9.6">{blk.sub1}</text>
                <text x={blk.x + 76} y="112" textAnchor="middle" fill="#e6efe8" fontSize="9.6">{blk.sub2}</text>
                {idx < 3 && (
                  <polygon points={`${blk.x + 154},86 ${blk.x + 162},90 ${blk.x + 154},94`} fill="#173526" />
                )}
              </g>
            ))}

            {/* Bottom Left: Boolean Search */}
            <rect x="18" y="152" width="318" height="92" rx="12" fill="#fffdf8" stroke="#173526" strokeWidth="1.6" />
            <text x="32" y="173" fill="#173526" fontSize="10.4" fontWeight="800">BÚSQUEDA BOOLEANA (SciELO · AGRIS)</text>
            <text x="32" y="193" fill="#2e6b48" fontSize="9.5" fontWeight="700">• AND: acota   ·   OR: sinónimos   ·   NOT: excluye</text>
            <rect x="32" y="204" width="290" height="28" rx="6" fill="#eef4ee" />
            <text x="177" y="222" textAnchor="middle" fill="#173526" fontSize="9.2" fontWeight="700">("Coffea arabica" OR café) AND "Hemileia"</text>

            {/* Bottom Right: APA 7 Citations */}
            <rect x="348" y="152" width="314" height="92" rx="12" fill="#173526" />
            <text x="362" y="173" fill="#f3df9e" fontSize="10.4" fontWeight="800">CITACIÓN APA 7.ª ED. Y ÉTICA</text>
            <text x="362" y="193" fill="#fffdf8" fontSize="9.4">• 1 autor: (Pérez, 2024)  ·  2: (A &amp; B, 2024)</text>
            <text x="362" y="211" fill="#fffdf8" fontSize="9.4">• 3+ autores: (Morales et al., 2024)</text>
            <text x="362" y="230" fill="#c9e2cf" fontSize="9.2" fontWeight="700">Correspondencia 1:1 cita–referencia · Cero plagio</text>
          </svg>
        )}

        {diagramId === 'insect_morphology_mouthparts' && (
          <svg viewBox="0 0 680 260" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="260" fill="#f7f4ec" />
            {/* Left: 3 Tagmas */}
            <rect x="16" y="16" width="296" height="228" rx="14" fill="#fffdf8" stroke="#173526" strokeWidth="1.6" />
            <text x="164" y="38" textAnchor="middle" fill="#173526" fontSize="10.8" fontWeight="800">1. TAGMAS DE INSECTA (6 PATAS)</text>
            {/* Stylized insect silhouette */}
            {/* Antennae */}
            <path d="M74 106 Q60 80 46 74 M74 114 Q60 138 46 144" fill="none" stroke="#173526" strokeWidth="2" />
            {/* Head */}
            <ellipse cx="86" cy="110" rx="20" ry="18" fill="#b85628" />
            {/* Thorax */}
            <ellipse cx="142" cy="110" rx="34" ry="22" fill="#173526" />
            {/* Legs (3 pairs from thorax) */}
            <line x1="126" y1="90" x2="114" y2="66" stroke="#173526" strokeWidth="2.2" />
            <line x1="142" y1="88" x2="142" y2="64" stroke="#173526" strokeWidth="2.2" />
            <line x1="158" y1="90" x2="174" y2="66" stroke="#173526" strokeWidth="2.2" />
            <line x1="126" y1="130" x2="114" y2="154" stroke="#173526" strokeWidth="2.2" />
            <line x1="142" y1="132" x2="142" y2="156" stroke="#173526" strokeWidth="2.2" />
            <line x1="158" y1="130" x2="174" y2="154" stroke="#173526" strokeWidth="2.2" />
            {/* Abdomen */}
            <ellipse cx="228" cy="110" rx="52" ry="24" fill="#2e6b48" />
            <line x1="202" y1="90" x2="202" y2="130" stroke="#173526" strokeWidth="1.2" />
            <line x1="226" y1="86" x2="226" y2="134" stroke="#173526" strokeWidth="1.2" />
            <line x1="250" y1="90" x2="250" y2="130" stroke="#173526" strokeWidth="1.2" />

            {/* Labels */}
            <text x="86" y="176" textAnchor="middle" fill="#b85628" fontSize="9.6" fontWeight="800">CABEZA</text>
            <text x="86" y="190" textAnchor="middle" fill="#434e40" fontSize="8.6">Antenas · Boca</text>
            <text x="154" y="176" textAnchor="middle" fill="#173526" fontSize="9.6" fontWeight="800">TÓRAX</text>
            <text x="154" y="190" textAnchor="middle" fill="#434e40" fontSize="8.6">3 pares patas</text>
            <text x="234" y="176" textAnchor="middle" fill="#2e6b48" fontSize="9.6" fontWeight="800">ABDOMEN</text>
            <text x="234" y="190" textAnchor="middle" fill="#434e40" fontSize="8.6">Espiráculos</text>
            <rect x="30" y="204" width="268" height="28" rx="7" fill="#eef4ee" />
            <text x="164" y="222" textAnchor="middle" fill="#173526" fontSize="9.2" fontWeight="700">Ácaros (Arachnida): 8 patas, sin antenas</text>

            {/* Right: 4 Mouthparts */}
            <rect x="328" y="16" width="336" height="228" rx="14" fill="#173526" />
            <text x="344" y="38" fill="#f3df9e" fontSize="10.8" fontWeight="800">2. APARATOS BUCALES Y DAÑO EN CAMPO</text>
            {[
              { name: 'Masticador', ex: 'Cogollero, gallina ciega → perfora hojas/raíz', color: '#2b5e41', y: 50 },
              { name: 'Picador-Chupador', ex: 'Mosca blanca, áfidos → savia + virosis', color: '#b85628', y: 96 },
              { name: 'Raspador-Chupador', ex: 'Trips → plateado foliar + deformación', color: '#2b5e41', y: 142 },
              { name: 'Chupador / Lamedor', ex: 'Polillas (sifón) y abejas → polinización', color: '#8a5a14', y: 188 }
            ].map((m) => (
              <g key={m.name}>
                <rect x="344" y={m.y} width="304" height="38" rx="8" fill={m.color} />
                <text x="356" y={m.y + 15} fill="#f3df9e" fontSize="10" fontWeight="800">{m.name}</text>
                <text x="356" y={m.y + 30} fill="#fffdf8" fontSize="9.2">{m.ex}</text>
              </g>
            ))}
          </svg>
        )}

        {diagramId === 'insect_metamorphosis_cycles' && (
          <svg viewBox="0 0 680 260" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="260" fill="#f7f4ec" />
            {/* Top band: Hemimetábola */}
            <rect x="16" y="14" width="648" height="108" rx="12" fill="#fffdf8" stroke="#2e6b48" strokeWidth="1.6" />
            <text x="30" y="35" fill="#173526" fontSize="10.8" fontWeight="800">1. HEMIMETÁBOLA / INCOMPLETA (Áfidos, Chinches, Saltamontes)</text>
            {[
              { label: 'HUEVO', sub: 'Oviposición', x: 34, fill: '#2e6b48' },
              { label: 'NINFAS (N1–N5)', sub: 'Comen igual al adulto', x: 204, fill: '#b85628' },
              { label: 'ADULTO ALADO', sub: 'Reproducción/dispersión', x: 416, fill: '#173526' }
            ].map((st, idx) => (
              <g key={st.label}>
                <rect x={st.x} y="48" width={idx === 0 ? 136 : 178} height="44" rx="9" fill={st.fill} />
                <text x={st.x + (idx === 0 ? 68 : 89)} y="67" textAnchor="middle" fill="#f3df9e" fontSize="10" fontWeight="800">{st.label}</text>
                <text x={st.x + (idx === 0 ? 68 : 89)} y="82" textAnchor="middle" fill="#fffdf8" fontSize="8.8">{st.sub}</text>
              </g>
            ))}
            <text x="187" y="74" textAnchor="middle" fill="#173526" fontSize="14" fontWeight="800">→</text>
            <text x="399" y="74" textAnchor="middle" fill="#173526" fontSize="14" fontWeight="800">→</text>
            <text x="30" y="110" fill="#2e6b48" fontSize="9.4" fontWeight="700">Ventana clave: ninfas jóvenes (cutícula blanda) · Sin estadio de pupa</text>

            {/* Bottom band: Holometábola */}
            <rect x="16" y="136" width="648" height="110" rx="12" fill="#173526" />
            <text x="30" y="158" fill="#f3df9e" fontSize="10.8" fontWeight="800">2. HOLOMETÁBOLA / COMPLETA (Cogollero, Broca, Mosca de la Fruta)</text>
            {[
              { label: 'HUEVO', sub: 'Trampas / monitoreo', x: 30, w: 122, fill: '#2b5e41' },
              { label: 'LARVA ★', sub: 'Fase dañina (L1–L2)', x: 174, w: 146, fill: '#b85628' },
              { label: 'PUPA', sub: 'Inmóvil / protegida', x: 342, w: 138, fill: '#8a5a14' },
              { label: 'ADULTO', sub: 'Vuelo y cópula', x: 502, w: 146, fill: '#2e6b48' }
            ].map((st, idx) => (
              <g key={st.label}>
                <rect x={st.x} y="170" width={st.w} height="44" rx="9" fill={st.fill} />
                <text x={st.x + st.w / 2} y="189" textAnchor="middle" fill="#f3df9e" fontSize="9.8" fontWeight="800">{st.label}</text>
                <text x={st.x + st.w / 2} y="204" textAnchor="middle" fill="#fffdf8" fontSize="8.6">{st.sub}</text>
                {idx < 3 && (
                  <text x={st.x + st.w + 11} y="196" textAnchor="middle" fill="#f3df9e" fontSize="13" fontWeight="800">→</text>
                )}
              </g>
            ))}
            <text x="30" y="234" fill="#c9e2cf" fontSize="9.4" fontWeight="700">Control eficiente en L1–L2 (ej. Bt o reguladores) · Nunca asperjar contra pupas enterradas</text>
          </svg>
        )}

        {diagramId === 'crop_canopy_pruning_yield' && (
          <svg viewBox="0 0 680 260" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="260" fill="#f7f4ec" />
            {/* Left: Canopy pruning & trellising */}
            <rect x="16" y="16" width="210" height="228" rx="14" fill="#fffdf8" stroke="#173526" strokeWidth="1.6" />
            <text x="121" y="37" textAnchor="middle" fill="#173526" fontSize="10.4" fontWeight="800">1. PODA Y DESBROTE</text>
            {/* Trellis stake & main stem */}
            <line x1="121" y1="54" x2="121" y2="196" stroke="#2e6b48" strokeWidth="5" strokeLinecap="round" />
            <line x1="136" y1="50" x2="136" y2="198" stroke="#8a5a14" strokeWidth="2.5" strokeDasharray="4 2" />
            {/* Productive branches */}
            <line x1="121" y1="92" x2="72" y2="78" stroke="#2e6b48" strokeWidth="3" />
            <line x1="121" y1="128" x2="170" y2="114" stroke="#2e6b48" strokeWidth="3" />
            {/* Fruits */}
            <circle cx="80" cy="88" r="6" fill="#b83227" />
            <circle cx="92" cy="92" r="6" fill="#b83227" />
            <circle cx="158" cy="124" r="6" fill="#b83227" />
            {/* Axillary sucker marked with X */}
            <line x1="121" y1="164" x2="84" y2="150" stroke="#b85628" strokeWidth="2.5" strokeDasharray="3 2" />
            <text x="72" y="148" fill="#b85628" fontSize="11" fontWeight="800">✕</text>
            <text x="58" y="166" fill="#b85628" fontSize="8.8" fontWeight="700">Chupón</text>
            <rect x="28" y="204" width="186" height="28" rx="7" fill="#eef4ee" />
            <text x="121" y="222" textAnchor="middle" fill="#173526" fontSize="8.8" fontWeight="700">Más luz, aireación y calibre</text>

            {/* Middle: W-Sampling */}
            <rect x="238" y="16" width="204" height="228" rx="14" fill="#fffdf8" stroke="#2e6b48" strokeWidth="1.6" />
            <text x="340" y="37" textAnchor="middle" fill="#2e6b48" fontSize="10.4" fontWeight="800">2. MUESTREO EN "W"</text>
            <rect x="256" y="52" width="168" height="128" rx="8" fill="#edf4ee" stroke="#2e6b48" strokeWidth="1.5" />
            <polyline points="272,72 302,162 340,86 378,162 408,72" fill="none" stroke="#b85628" strokeWidth="3" />
            {[
              [272, 72], [302, 162], [340, 86], [378, 162], [408, 72]
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5.5" fill="#173526" stroke="#f3df9e" strokeWidth="1.8" />
            ))}
            <text x="340" y="198" textAnchor="middle" fill="#173526" fontSize="9.2" fontWeight="700">5 estaciones × 10 plantas</text>
            <text x="340" y="216" textAnchor="middle" fill="#434e40" fontSize="8.8">Evita bordes y caminos</text>
            <text x="340" y="232" textAnchor="middle" fill="#b85628" fontSize="8.8" fontWeight="700">Mide plagas, vigor y aforo</text>

            {/* Right: Yield estimation formulas */}
            <rect x="454" y="16" width="210" height="228" rx="14" fill="#173526" />
            <text x="559" y="38" textAnchor="middle" fill="#f3df9e" fontSize="10.4" fontWeight="800">3. DENSIDAD Y AFORO</text>
            <rect x="466" y="50" width="186" height="50" rx="8" fill="#234d37" />
            <text x="476" y="68" fill="#f3df9e" fontSize="9.2" fontWeight="700">Densidad (plantas/ha)</text>
            <text x="476" y="88" fill="#fffdf8" fontSize="9.6" fontWeight="700">N = 10,000 ÷ (ds × dp)</text>

            <rect x="466" y="110" width="186" height="54" rx="8" fill="#234d37" />
            <text x="476" y="128" fill="#f3df9e" fontSize="9.2" fontWeight="700">Ajuste a 14% humedad</text>
            <text x="476" y="148" fill="#fffdf8" fontSize="9.2" fontWeight="700">P₁₄ = P × (100−H) ÷ 86</text>

            <rect x="466" y="174" width="186" height="56" rx="8" fill="#b85628" />
            <text x="559" y="194" textAnchor="middle" fill="#f3df9e" fontSize="9.2" fontWeight="800">CONVERSIÓN GUATEMALA</text>
            <text x="559" y="211" textAnchor="middle" fill="#fffdf8" fontSize="9">1 mz = 6,987.4 m² ≈ 0.7 ha</text>
            <text x="559" y="224" textAnchor="middle" fill="#fffdf8" fontSize="9">1 qq = 45.36 kg</text>
          </svg>
        )}

        {diagramId === 'organic_functional_groups' && (
          <svg viewBox="0 0 680 260" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="260" fill="#f7f4ec" />
            {/* Top strip: Carbon hybridization */}
            <rect x="16" y="14" width="648" height="68" rx="12" fill="#173526" />
            <text x="30" y="34" fill="#f3df9e" fontSize="10.4" fontWeight="800">1. HIBRIDACIÓN DEL CARBONO (TETRAVALENCIA = 4 ENLACES)</text>
            {[
              { hyb: 'sp³ · Enlace simple (C−C)', geo: 'Tetraédrica · 109.5°', x: 30, w: 196 },
              { hyb: 'sp² · Doble enlace (C=C, C=O)', geo: 'Trigonal plana · 120°', x: 238, w: 204 },
              { hyb: 'sp · Triple enlace (C≡C)', geo: 'Lineal · 180°', x: 454, w: 196 }
            ].map((item) => (
              <g key={item.hyb}>
                <rect x={item.x} y="42" width={item.w} height="32" rx="7" fill="#234d37" />
                <text x={item.x + 10} y="56" fill="#fffdf8" fontSize="9.2" fontWeight="700">{item.hyb}</text>
                <text x={item.x + 10} y="69" fill="#f3df9e" fontSize="8.8">{item.geo}</text>
              </g>
            ))}

            {/* Bottom 6 functional groups grid (3x2) */}
            <text x="20" y="102" fill="#173526" fontSize="10.6" fontWeight="800">2. SEIS GRUPOS FUNCIONALES CLAVE EN AGRONOMÍA</text>
            {[
              { name: 'Alcohol', formula: 'R − OH', ex: 'Etanol, azúcares', col: 0, row: 0, accent: '#2e6b48' },
              { name: 'Aldehído', formula: 'R − CHO', ex: 'Glucosa, cinamaldehído', col: 1, row: 0, accent: '#173526' },
              { name: 'Cetona', formula: 'R − CO − R′', ex: 'Fructosa, piretrinas', col: 2, row: 0, accent: '#8a5a14' },
              { name: 'Ácido Carboxílico', formula: 'R − COOH', ex: 'Auxina (AIA), 2,4-D', col: 0, row: 1, accent: '#b85628' },
              { name: 'Éster', formula: 'R − COOR′', ex: 'Aceites, piretroides', col: 1, row: 1, accent: '#2e6b48' },
              { name: 'Amina', formula: 'R − NH₂', ex: 'Aminoácidos, glifosato', col: 2, row: 1, accent: '#173526' }
            ].map((fg) => {
              const x = 16 + fg.col * 220;
              const y = 112 + fg.row * 70;
              return (
                <g key={fg.name}>
                  <rect x={x} y={y} width="208" height="60" rx="10" fill="#fffdf8" stroke={fg.accent} strokeWidth="1.6" />
                  <rect x={x} y={y} width="8" height="60" rx="4" fill={fg.accent} />
                  <text x={x + 18} y={y + 19} fill={fg.accent} fontSize="10.2" fontWeight="800">{fg.name}</text>
                  <text x={x + 18} y={y + 36} fill="#1f241d" fontSize="10.6" fontWeight="800">{fg.formula}</text>
                  <text x={x + 18} y={y + 52} fill="#4e564a" fontSize="8.8">{fg.ex}</text>
                </g>
              );
            })}
          </svg>
        )}

        {diagramId === 'organic_polarity_biomolecules' && (
          <svg viewBox="0 0 680 260" role="img" aria-label={meta.title}>
            <rect x="0" y="0" width="680" height="260" fill="#f7f4ec" />
            {/* Left: Polarity & Formulations */}
            <rect x="16" y="16" width="320" height="228" rx="14" fill="#173526" />
            <text x="32" y="38" fill="#f3df9e" fontSize="10.6" fontWeight="800">1. POLARIDAD Y FORMULACIONES</text>
            {/* Gradient-like 3 boxes */}
            <rect x="32" y="50" width="288" height="44" rx="8" fill="#2e6b48" />
            <text x="44" y="68" fill="#f3df9e" fontSize="9.8" fontWeight="800">POLAR / HIDROFÍLICO (SL · log P &lt; 0)</text>
            <text x="44" y="84" fill="#fffdf8" fontSize="9">Soluble en agua · Puentes H (−OH, −COOH)</text>

            <rect x="32" y="102" width="288" height="44" rx="8" fill="#8a5a14" />
            <text x="44" y="120" fill="#f3df9e" fontSize="9.8" fontWeight="800">ANFIPÁTICO · SURFACTANTE</text>
            <text x="44" y="136" fill="#fffdf8" fontSize="9">Cabeza polar + cola apolar → moja cutícula</text>

            <rect x="32" y="154" width="288" height="44" rx="8" fill="#b85628" />
            <text x="44" y="172" fill="#f3df9e" fontSize="9.8" fontWeight="800">APOLAR / LIPOFÍLICO (EC · SC · WP)</text>
            <text x="44" y="188" fill="#fffdf8" fontSize="9">Requiere emulsión/suspensión · Penetra ceras</text>

            <text x="176" y="226" textAnchor="middle" fill="#c9e2cf" fontSize="9.2" fontWeight="700">Vigila pH del caldo (5.5–6.5) vs. hidrólisis</text>

            {/* Right: 4 Plant Biomolecules */}
            <rect x="352" y="16" width="312" height="228" rx="14" fill="#fffdf8" stroke="#173526" strokeWidth="1.6" />
            <text x="368" y="38" fill="#173526" fontSize="10.6" fontWeight="800">2. BIOMOLÉCULAS VEGETALES</text>
            {[
              { title: 'Carbohidratos', desc: 'Celulosa (pared), almidón y sacarosa', color: '#173526', y: 50 },
              { title: 'Lípidos y Ceras', desc: 'Membranas y cutícula impermeable', color: '#2e6b48', y: 96 },
              { title: 'Proteínas / Enzimas', desc: 'RuBisCO, catalizadores y transporte', color: '#b85628', y: 142 },
              { title: 'Metabolitos Secund.', desc: 'Fenoles, terpenos y lignina (defensa)', color: '#8a5a14', y: 188 }
            ].map((bio) => (
              <g key={bio.title}>
                <rect x="368" y={bio.y} width="280" height="38" rx="8" fill={bio.color} />
                <text x="380" y={bio.y + 15} fill="#f3df9e" fontSize="10" fontWeight="800">{bio.title}</text>
                <text x="380" y={bio.y + 30} fill="#fffdf8" fontSize="9.2">{bio.desc}</text>
              </g>
            ))}
          </svg>
        )}
      </div>

      <figcaption className="agro-diagram-caption">{meta.caption}</figcaption>
    </figure>
  );
};
