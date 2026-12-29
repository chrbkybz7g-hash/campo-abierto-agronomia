import type { Course } from './types';

export type CourseIconKind =
  | 'soil'
  | 'bug'
  | 'water'
  | 'coffee'
  | 'sprout'
  | 'tractor'
  | 'drone'
  | 'flask'
  | 'chart'
  | 'leaf';

export interface CourseVisual {
  image: string;
  overlay: string;
  accentColor: string;
  motif: string;
  icon: CourseIconKind;
  position: string;
  code: string;
}

interface ExactVisualEntry {
  image: string;
  accentColor: string;
  motif: string;
  icon: CourseIconKind;
  overlay: string;
  position?: string;
}

const DARK_SCRIM_GREEN =
  'linear-gradient(160deg, rgba(12, 34, 22, 0.16) 0%, rgba(10, 26, 18, 0.92) 100%)';
const DARK_SCRIM_SLATE =
  'linear-gradient(160deg, rgba(12, 24, 38, 0.16) 0%, rgba(10, 18, 30, 0.92) 100%)';
const DARK_SCRIM_EARTH =
  'linear-gradient(160deg, rgba(36, 22, 12, 0.16) 0%, rgba(22, 14, 10, 0.92) 100%)';
const DARK_SCRIM_WATER =
  'linear-gradient(160deg, rgba(10, 34, 46, 0.16) 0%, rgba(8, 22, 32, 0.92) 100%)';
const DARK_SCRIM_PLUM =
  'linear-gradient(160deg, rgba(24, 18, 42, 0.16) 0%, rgba(14, 10, 28, 0.92) 100%)';
const DARK_SCRIM_CRIMSON =
  'linear-gradient(160deg, rgba(46, 18, 20, 0.16) 0%, rgba(24, 10, 12, 0.92) 100%)';

/**
 * 100% unique 1-to-1 cover mapping for all 60 courses in the Agronomy curriculum.
 * Zero repeated images across the entire 10-semester plan!
 */
const EXACT_COURSE_VISUALS: Record<string, ExactVisualEntry> = {
  // 1.º Semestre (6 exclusive bespoke photos)
  'c01-01': { image: '/images/curso-algebra.jpg', accentColor: '#f5df9c', motif: 'Álgebra y Matrices', icon: 'chart', overlay: DARK_SCRIM_GREEN, position: 'center 48%' },
  'c01-02': { image: '/images/curso-biologia.jpg', accentColor: '#9cf0a4', motif: 'Biología Celular', icon: 'flask', overlay: DARK_SCRIM_GREEN, position: 'center 48%' },
  'c01-03': { image: '/images/curso-desarrollo-humano.jpg', accentColor: '#f5cf86', motif: 'Liderazgo y Ética', icon: 'leaf', overlay: DARK_SCRIM_EARTH, position: 'center 32%' },
  'c01-04': { image: '/images/curso-cad.jpg', accentColor: '#88e0f5', motif: 'Planos CAD', icon: 'tractor', overlay: DARK_SCRIM_WATER, position: 'center 46%' },
  'c01-05': { image: '/images/curso-practicas.jpg', accentColor: '#bdf08f', motif: 'Práctica de Campo', icon: 'sprout', overlay: DARK_SCRIM_GREEN, position: 'center 52%' },
  'c01-06': { image: '/images/curso-quimica.jpg', accentColor: '#82e6cc', motif: 'Química Inorgánica', icon: 'flask', overlay: DARK_SCRIM_WATER, position: 'center 52%' },

  // 2.º Semestre (3 exclusive photos + 3 unique editorial SVG covers)
  'c02-01': { image: '/images/curso-anatomia.jpg', accentColor: '#a2f0b0', motif: 'Tejidos Vegetales', icon: 'sprout', overlay: DARK_SCRIM_GREEN, position: 'center 48%' },
  'c02-02': { image: '/images/curso-calculo.jpg', accentColor: '#f5df9c', motif: 'Límites y Derivadas', icon: 'chart', overlay: DARK_SCRIM_EARTH, position: 'center 55%' },
  'c02-03': { image: '/images/curso-comunicacion.jpg', accentColor: '#98d8ff', motif: 'Redacción Científica', icon: 'chart', overlay: DARK_SCRIM_SLATE, position: 'center 46%' },
  'c02-04': { image: '/images/covers/c02-04.svg', accentColor: '#9ef0a9', motif: 'Entomología', icon: 'bug', overlay: DARK_SCRIM_GREEN },
  'c02-05': { image: '/images/covers/c02-05.svg', accentColor: '#c6f28a', motif: 'Labores de Campo', icon: 'sprout', overlay: DARK_SCRIM_GREEN },
  'c02-06': { image: '/images/covers/c02-06.svg', accentColor: '#7ce8f5', motif: 'Química Orgánica', icon: 'flask', overlay: DARK_SCRIM_SLATE },

  // 3.º Semestre (2 exclusive photos + 4 unique editorial SVG covers)
  'c03-01': { image: '/images/curso-ciencias.jpg', accentColor: '#84e8d2', motif: 'Bioquímica Vegetal', icon: 'flask', overlay: DARK_SCRIM_WATER, position: 'center 46%' },
  'c03-02': { image: '/images/covers/c03-02.svg', accentColor: '#95f2c4', motif: 'Taxonomía Botánica', icon: 'leaf', overlay: DARK_SCRIM_GREEN },
  'c03-03': { image: '/images/covers/c03-03.svg', accentColor: '#c8b8ff', motif: 'Cálculo Integral', icon: 'chart', overlay: DARK_SCRIM_PLUM },
  'c03-04': { image: '/images/covers/c03-04.svg', accentColor: '#8fe0ff', motif: 'Clima y Holdridge', icon: 'water', overlay: DARK_SCRIM_WATER },
  'c03-05': { image: '/images/curso-fisica.jpg', accentColor: '#84dcff', motif: 'Mecánica y Fuerzas', icon: 'tractor', overlay: DARK_SCRIM_SLATE, position: 'center 48%' },
  'c03-06': { image: '/images/covers/c03-06.svg', accentColor: '#f7cc86', motif: 'Topografía y Nivel', icon: 'tractor', overlay: DARK_SCRIM_EARTH },

  // 4.º Semestre (2 exclusive photos + 4 unique editorial SVG covers)
  'c04-01': { image: '/images/covers/c04-01.svg', accentColor: '#7ce8ff', motif: 'Cuencas e Hidrología', icon: 'water', overlay: DARK_SCRIM_WATER },
  'c04-02': { image: '/images/covers/c04-02.svg', accentColor: '#88f2b2', motif: 'Agroecosistemas', icon: 'leaf', overlay: DARK_SCRIM_GREEN },
  'c04-03': { image: '/images/curso-suelos.jpg', accentColor: '#f5c687', motif: 'Perfil del Suelo', icon: 'soil', overlay: DARK_SCRIM_EARTH, position: 'center 52%' },
  'c04-04': { image: '/images/curso-estadistica.jpg', accentColor: '#f6dc84', motif: 'Estadística Aplicada', icon: 'chart', overlay: DARK_SCRIM_GREEN, position: 'center 48%' },
  'c04-05': { image: '/images/covers/c04-05.svg', accentColor: '#8fc4ff', motif: 'Fluidos y Energía', icon: 'water', overlay: DARK_SCRIM_SLATE },
  'c04-06': { image: '/images/covers/c04-06.svg', accentColor: '#7af2de', motif: 'Cartografía SIG', icon: 'drone', overlay: DARK_SCRIM_WATER },

  // 5.º Semestre (6 unique editorial SVG covers)
  'c05-01': { image: '/images/covers/c05-01.svg', accentColor: '#fad97f', motif: 'Economía de Finca', icon: 'chart', overlay: DARK_SCRIM_EARTH },
  'c05-02': { image: '/images/covers/c05-02.svg', accentColor: '#f7b081', motif: 'Química y CIC', icon: 'soil', overlay: DARK_SCRIM_EARTH },
  'c05-03': { image: '/images/covers/c05-03.svg', accentColor: '#a3f7b0', motif: 'Fisiología Vegetal', icon: 'sprout', overlay: DARK_SCRIM_GREEN },
  'c05-04': { image: '/images/covers/c05-04.svg', accentColor: '#bfa8ff', motif: 'Herencia y ADN', icon: 'flask', overlay: DARK_SCRIM_PLUM },
  'c05-05': { image: '/images/covers/c05-05.svg', accentColor: '#7be0ff', motif: 'Hidráulica y Canales', icon: 'water', overlay: DARK_SCRIM_WATER },
  'c05-06': { image: '/images/covers/c05-06.svg', accentColor: '#ffa6be', motif: 'Frutales y Flores', icon: 'sprout', overlay: DARK_SCRIM_CRIMSON },

  // 6.º Semestre (1 exclusive photo + 5 unique editorial SVG covers)
  'c06-01': { image: '/images/covers/c06-01.svg', accentColor: '#f0c87d', motif: 'Terrazas y Conservación', icon: 'soil', overlay: DARK_SCRIM_EARTH },
  'c06-02': { image: '/images/covers/c06-02.svg', accentColor: '#80f5e3', motif: 'Fitogenética', icon: 'flask', overlay: DARK_SCRIM_WATER },
  'c06-03': { image: '/images/covers/c06-03.svg', accentColor: '#91cbff', motif: 'VAN, TIR y Proyectos', icon: 'chart', overlay: DARK_SCRIM_SLATE },
  'c06-04': { image: '/images/covers/c06-04.svg', accentColor: '#8ef7c7', motif: 'Microbiología Edáfica', icon: 'flask', overlay: DARK_SCRIM_GREEN },
  'c06-05': { image: '/images/curso-hortalizas.jpg', accentColor: '#a6f09e', motif: 'Hortalizas Intensivas', icon: 'sprout', overlay: DARK_SCRIM_GREEN, position: 'center 50%' },
  'c06-06': { image: '/images/covers/c06-06.svg', accentColor: '#aef5a2', motif: 'Viveros e Injertos', icon: 'sprout', overlay: DARK_SCRIM_GREEN },

  // 7.º Semestre (3 exclusive photos + 3 unique editorial SVG covers)
  'c07-01': { image: '/images/covers/c07-01.svg', accentColor: '#9cd0ff', motif: 'Administración Rural', icon: 'chart', overlay: DARK_SCRIM_SLATE },
  'c07-02': { image: '/images/curso-cafe.jpg', accentColor: '#f7b49c', motif: 'Café y Cacao', icon: 'coffee', overlay: DARK_SCRIM_CRIMSON, position: 'center 42%' },
  'c07-03': { image: '/images/covers/c07-03.svg', accentColor: '#c2b8ff', motif: 'Especialización I', icon: 'leaf', overlay: DARK_SCRIM_PLUM },
  'c07-04': { image: '/images/covers/c07-04.svg', accentColor: '#ff9e9e', motif: 'Fitopatología I', icon: 'bug', overlay: DARK_SCRIM_CRIMSON },
  'c07-05': { image: '/images/curso-mecanizacion.jpg', accentColor: '#f5d282', motif: 'Maquinaria y Tractores', icon: 'tractor', overlay: DARK_SCRIM_EARTH, position: 'center 50%' },
  'c07-06': { image: '/images/curso-agua-riego.jpg', accentColor: '#86e2f7', motif: 'Riego y Drenajes', icon: 'water', overlay: DARK_SCRIM_WATER, position: 'center 48%' },

  // 8.º Semestre (1 exclusive photo + 5 unique editorial SVG covers)
  'c08-01': { image: '/images/curso-extensivos.jpg', accentColor: '#b9eb8f', motif: 'Cultivos Extensivos', icon: 'leaf', overlay: DARK_SCRIM_GREEN, position: 'center 55%' },
  'c08-02': { image: '/images/covers/c08-02.svg', accentColor: '#8ce0ff', motif: 'DBCA y ANOVA', icon: 'chart', overlay: DARK_SCRIM_SLATE },
  'c08-03': { image: '/images/covers/c08-03.svg', accentColor: '#8cfce4', motif: 'Especialización II', icon: 'drone', overlay: DARK_SCRIM_WATER },
  'c08-04': { image: '/images/covers/c08-04.svg', accentColor: '#fadc84', motif: 'Fertilidad NPK', icon: 'soil', overlay: DARK_SCRIM_EARTH },
  'c08-05': { image: '/images/covers/c08-05.svg', accentColor: '#ff9cc9', motif: 'Epidemiología Vegetal', icon: 'bug', overlay: DARK_SCRIM_CRIMSON },
  'c08-06': { image: '/images/covers/c08-06.svg', accentColor: '#c1f57f', motif: 'Manejo de Arvenses', icon: 'sprout', overlay: DARK_SCRIM_GREEN },

  // 9.º Semestre (6 unique editorial SVG covers)
  'c09-01': { image: '/images/covers/c09-01.svg', accentColor: '#ffca91', motif: 'Extensión Comunitaria', icon: 'leaf', overlay: DARK_SCRIM_EARTH },
  'c09-02': { image: '/images/covers/c09-02.svg', accentColor: '#7ce8ff', motif: 'Gestión del Agua', icon: 'water', overlay: DARK_SCRIM_WATER },
  'c09-03': { image: '/images/covers/c09-03.svg', accentColor: '#a3beff', motif: 'Biotecnología Vegetal', icon: 'flask', overlay: DARK_SCRIM_SLATE },
  'c09-04': { image: '/images/covers/c09-04.svg', accentColor: '#bab5ff', motif: 'Estrategia Agrícola', icon: 'chart', overlay: DARK_SCRIM_PLUM },
  'c09-05': { image: '/images/covers/c09-05.svg', accentColor: '#99ccff', motif: 'Protocolo de Tesis', icon: 'chart', overlay: DARK_SCRIM_SLATE },
  'c09-06': { image: '/images/covers/c09-06.svg', accentColor: '#82f5e6', motif: 'Calidad HACCP', icon: 'flask', overlay: DARK_SCRIM_WATER },

  // 10.º Semestre (2 exclusive photos + 4 unique editorial SVG covers)
  'c10-01': { image: '/images/covers/c10-01.svg', accentColor: '#8cf7ba', motif: 'Clima y Carbono', icon: 'leaf', overlay: DARK_SCRIM_GREEN },
  'c10-02': { image: '/images/covers/c10-02.svg', accentColor: '#8ccdff', motif: 'Agroexportación', icon: 'chart', overlay: DARK_SCRIM_SLATE },
  'c10-03': { image: '/images/curso-sanidad.jpg', accentColor: '#a4eb9e', motif: 'Manejo Integrado MIP', icon: 'bug', overlay: DARK_SCRIM_GREEN, position: 'center 46%' },
  'c10-04': { image: '/images/covers/c10-04.svg', accentColor: '#e6f57d', motif: 'GlobalG.A.P. y Orgánico', icon: 'leaf', overlay: DARK_SCRIM_EARTH },
  'c10-05': { image: '/images/covers/c10-05.svg', accentColor: '#c4b5ff', motif: 'Defensa de Tesis', icon: 'chart', overlay: DARK_SCRIM_PLUM },
  'c10-06': { image: '/images/curso-tecnologia.jpg', accentColor: '#82e6ff', motif: 'Agricultura 4.0', icon: 'drone', overlay: DARK_SCRIM_WATER, position: 'center 46%' }
};

const NAME_TO_COURSE_ID: Record<string, string> = {
  'álgebra superior': 'c01-01',
  'biología general': 'c01-02',
  'desarrollo humano y profesional': 'c01-03',
  'dibujo asistido por computadora para agronomía': 'c01-04',
  'prácticas agronómicas i': 'c01-05',
  'química inorgánica': 'c01-06',
  'anatomía y morfología vegetal': 'c02-01',
  'cálculo i': 'c02-02',
  'comunicación científica': 'c02-03',
  'entomología general': 'c02-04',
  'prácticas agronómicas ii': 'c02-05',
  'química orgánica': 'c02-06',
  'bioquímica': 'c03-01',
  'botánica sistemática': 'c03-02',
  'cálculo ii': 'c03-03',
  'climatología y zonas de vida': 'c03-04',
  'física i (general)': 'c03-05',
  'topografía aplicada a la agricultura': 'c03-06',
  'agrohidrología': 'c04-01',
  'ecología general': 'c04-02',
  'edafología i': 'c04-03',
  'estadística para la toma de decisiones': 'c04-04',
  'física ii (aplicada)': 'c04-05',
  'sistemas de información geográfica': 'c04-06',
  'economía agrícola': 'c05-01',
  'edafología ii': 'c05-02',
  'fisiología vegetal': 'c05-03',
  'genética general': 'c05-04',
  'hidráulica': 'c05-05',
  'producción agrícola i (flores y frutos)': 'c05-06',
  'conservación de suelos y agua': 'c06-01',
  'fitogenética': 'c06-02',
  'formulación y evaluación de proyectos agrícolas': 'c06-03',
  'microbiología agrícola': 'c06-04',
  'producción agrícola ii (hortalizas)': 'c06-05',
  'propagación de plantas': 'c06-06',
  'administración agrícola': 'c07-01',
  'cultivos agroforestales (café, cacao y cardamomo)': 'c07-02',
  'electivo i': 'c07-03',
  'fitopatología i': 'c07-04',
  'mecanización agrícola': 'c07-05',
  'sistemas de riego y drenajes': 'c07-06',
  'cultivos extensivos (caña, hule, palma y banano)': 'c08-01',
  'diseños experimentales para la agricultura': 'c08-02',
  'electivo ii': 'c08-03',
  'fertilidad de suelos y nutrición vegetal': 'c08-04',
  'fitopatología ii': 'c08-05',
  'manejo de malezas': 'c08-06',
  'extensión rural': 'c09-01',
  'gestión de agua de riego': 'c09-02',
  'mejoramiento de plantas y biotecnología': 'c09-03',
  'planeación estratégica': 'c09-04',
  'seminario de tesis i': 'c09-05',
  'sistemas de gestión de la calidad agroindustrial': 'c09-06',
  'agricultura sostenible y climáticamente inteligente': 'c10-01',
  'comercio internacional de productos agrícolas': 'c10-02',
  'manejo integrado de plagas (mip)': 'c10-03',
  'sistemas de certificación agrícola e industrial': 'c10-04',
  'seminario de tesis ii': 'c10-05',
  'tecnología de producción agrícola (agricultura de precisión)': 'c10-06'
};

export function getCourseVisual(
  course: Pick<Course, 'name' | 'area' | 'cycle'> & { id?: string; order?: number }
): CourseVisual {
  const normalizedName = course.name.trim().toLowerCase();
  const resolvedId =
    (course.id && EXACT_COURSE_VISUALS[course.id] ? course.id : null) ||
    NAME_TO_COURSE_ID[normalizedName] ||
    (course.cycle > 0 && course.order
      ? `c${String(course.cycle).padStart(2, '0')}-${String(course.order).padStart(2, '0')}`
      : null);

  const code =
    course.cycle > 0
      ? `S${course.cycle}·${String(course.order || 1).padStart(2, '0')}`
      : 'AGRO';

  if (resolvedId && EXACT_COURSE_VISUALS[resolvedId]) {
    const entry = EXACT_COURSE_VISUALS[resolvedId];
    return {
      image: entry.image,
      overlay: entry.overlay,
      accentColor: entry.accentColor,
      motif: entry.motif,
      icon: entry.icon,
      position: entry.position || 'center center',
      code
    };
  }

  // Fallback for general library articles without an exact course match
  for (const [k, cid] of Object.entries(NAME_TO_COURSE_ID)) {
    if (normalizedName.includes(k) || k.includes(normalizedName)) {
      const entry = EXACT_COURSE_VISUALS[cid];
      if (entry) {
        return {
          image: entry.image,
          overlay: entry.overlay,
          accentColor: entry.accentColor,
          motif: entry.motif,
          icon: entry.icon,
          position: entry.position || 'center center',
          code
        };
      }
    }
  }

  return {
    image: '/images/agro-guatemala-hero.jpg',
    overlay: DARK_SCRIM_GREEN,
    accentColor: '#9cf0a4',
    motif: course.area || 'Agronomía',
    icon: 'leaf',
    position: 'center center',
    code
  };
}
