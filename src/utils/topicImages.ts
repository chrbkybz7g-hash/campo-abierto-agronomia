export interface TopicImageMatch {
  src: string;
  caption: string;
}

const TOPIC_RULES: Array<{ keywords: string[]; src: string; caption: string }> = [
  {
    keywords: ['célula', 'celula', 'organelo', 'mitosis', 'meiosis', 'microscop', 'adn', 'arn', 'genét', 'genet', 'histolog', 'membrana'],
    src: '/images/topics/tema_celula_microscopio.jpg',
    caption: 'Microscopía y biología celular aplicada',
  },
  {
    keywords: ['xilema', 'floema', 'estoma', 'tejido', 'parénquima', 'parenquima', 'meristemo', 'monocot', 'dicot', 'anatomía', 'anatomia', 'botán', 'botan', 'hoja', 'tallo', 'raíz', 'raiz', 'flor', 'fruto', 'fotosíntesis', 'fotosintesis'],
    src: '/images/topics/tema_tejidos_vasculares.jpg',
    caption: 'Anatomía vegetal y tejidos conductores',
  },
  {
    keywords: ['alcano', 'alqueno', 'alquino', 'alcohol', 'aldehído', 'aldehido', 'cetona', 'carboxí', 'carboxi', 'éster', 'ester', 'amida', 'amina', 'aromát', 'aromat', 'isomer', 'orgánica', 'organica', 'bioquím', 'bioquim', 'carbohidrato', 'lípido', 'lipido', 'proteína', 'proteina', 'enzima', 'metabol'],
    src: '/images/topics/tema_moleculas_organicas.jpg',
    caption: 'Estructuras moleculares y química orgánica',
  },
  {
    keywords: ['ácido', 'acido', 'base', 'ph', 'titulaci', 'soluci', 'molaridad', 'estequiomet', 'enlace', 'hibridaci', 'valencia', 'átomo', 'atomo', 'tabla periódica', 'tabla periodica', 'inorgán', 'inorgan', 'sales', 'óxido', 'oxido', 'reacci', 'laboratorio', 'probeta', 'matraz'],
    src: '/images/topics/tema_laboratorio_reacciones.jpg',
    caption: 'Laboratorio químico, pH y reacciones',
  },
  {
    keywords: ['suelo', 'horizonte', 'textura', 'edaf', 'compost', 'bokashi', 'humus', 'materia orgánica', 'materia organica', 'fertilidad', 'abono', 'sustrat'],
    src: '/images/topics/tema_suelo_perfil_compost.jpg',
    caption: 'Perfil de suelo volcánico y materia orgánica',
  },
  {
    keywords: ['riego', 'goteo', 'lámina', 'lamina', 'evapotranspir', 'hídric', 'hidric', 'drenaje', 'aspersi', 'agua'],
    src: '/images/topics/tema_riego_goteo_cultivo.jpg',
    caption: 'Riego tecnificado y manejo hídrico',
  },
  {
    keywords: ['poda', 'injerto', 'invernadero', 'vivero', 'hortaliza', 'tomate', 'chile', 'dosel', 'cosecha', 'poscosecha', 'rendimiento', 'fenolog', 'café', 'cafe', 'frutal'],
    src: '/images/topics/tema_poda_frutales_invernadero.jpg',
    caption: 'Manejo agronómico en invernadero y campo',
  },
  {
    keywords: ['insecto', 'plaga', 'entomolog', 'metamorfosis', 'aparato bucal', 'muestreo', 'mip', 'control biológ', 'control biolog', 'enemigo natural', 'sanidad', 'maleza', 'umbral'],
    src: '/images/topics/tema_entomologia_plagas.jpg',
    caption: 'Entomología y control biológico en cultivos',
  },
  {
    keywords: ['cad', 'autocad', 'plano', 'escala', 'coordenada', 'curva de nivel', 'topograf', 'sig', 'polígono', 'poligono', 'dibujo', 'proyecci', 'acotaci', 'geometr'],
    src: '/images/topics/tema_cad_topografia_plano.jpg',
    caption: 'Topografía, planos CAD y diseño parcelario',
  },
  {
    keywords: ['álgebra', 'algebra', 'ecuación', 'ecuacion', 'matriz', 'matrices', 'límite', 'limite', 'derivada', 'integral', 'cálculo', 'calculo', 'estadística', 'estadistica', 'probabilidad', 'regresión', 'regresion', 'física', 'fisica', 'cinemática', 'cinematica', 'vector', 'fuerza', 'óptica', 'optica', 'termodinámica', 'termodinamica'],
    src: '/images/topics/tema_matematicas_agronomia.jpg',
    caption: 'Modelado cuantitativo e ingeniería agronómica',
  },
  {
    keywords: ['comunicación', 'comunicacion', 'imryd', 'redacci', 'ensayo', 'tesis', 'liderazgo', 'equipo', 'ética', 'etica', 'desarrollo humano', 'hábito', 'habito', 'finanzas', 'administraci', 'proyecto', 'comercio', 'oratoria', 'cita', 'apa'],
    src: '/images/topics/tema_liderazgo_equipo_campo.jpg',
    caption: 'Trabajo en equipo y comunicación técnica',
  },
  {
    keywords: ['maíz', 'maiz', 'frijol', 'milpa', 'guatemala', 'extensivo', 'rotación', 'rotacion', 'semilla', 'mejoramiento', 'agroecolog', 'clima'],
    src: '/images/topics/tema_campo_maiz_frijol_gt.jpg',
    caption: 'Sistemas productivos del altiplano guatemalteco',
  },
];

const FALLBACK_IMAGES: TopicImageMatch[] = [
  { src: '/images/topics/tema_campo_maiz_frijol_gt.jpg', caption: 'Producción agrícola en Guatemala' },
  { src: '/images/topics/tema_suelo_perfil_compost.jpg', caption: 'Suelo y nutrición vegetal' },
  { src: '/images/topics/tema_riego_goteo_cultivo.jpg', caption: 'Manejo eficiente del agua' },
  { src: '/images/topics/tema_poda_frutales_invernadero.jpg', caption: 'Cultivos protegidos y manejo' },
];

export function pickTopicImage(text: string, index = 0): TopicImageMatch {
  const low = (text || '').toLowerCase();
  const scored = TOPIC_RULES.map((rule) => ({
    rule,
    score: rule.keywords.reduce((acc, kw) => acc + (low.includes(kw) ? 1 : 0), 0),
  }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0) {
    const pick = scored[index % Math.min(scored.length, 2)].rule;
    return { src: pick.src, caption: pick.caption };
  }
  return FALLBACK_IMAGES[Math.abs(index) % FALLBACK_IMAGES.length];
}
