export interface TopicImageMatch {
  src: string;
  caption: string;
}

const TOPIC_RULES: Array<{ keywords: string[]; src: string; caption: string }> = [
  {
    keywords: ['cálculo', 'calculo', 'límite', 'limite', 'derivada', 'integral', 'asíntota', 'asintota', 'optimización', 'optimizacion'],
    src: '/images/topics/tema_calculo_graficas.jpg',
    caption: 'Cálculo diferencial, curvas y optimización agronómica',
  },
  {
    keywords: ['estadística', 'estadistica', 'probabilidad', 'regresión', 'regresion', 'anova', 'andeva', 'dispersión', 'dispersion', 'variación', 'variacion', 'dbca', 'dca', 'experimental'],
    src: '/images/curso-estadistica.jpg',
    caption: 'Diseño experimental y análisis estadístico en campo',
  },
  {
    keywords: ['física', 'fisica', 'cinemática', 'cinematica', 'vector', 'fuerza', 'óptica', 'optica', 'termodinámica', 'termodinamica'],
    src: '/images/curso-fisica.jpg',
    caption: 'Física aplicada e ingeniería agrícola',
  },
  {
    keywords: ['mecanización', 'mecanizacion', 'tractor', 'maquinaria', 'bomba', 'hidráulica', 'hidraulica', 'presión', 'presion'],
    src: '/images/curso-mecanizacion.jpg',
    caption: 'Mecanización agrícola y sistemas hidráulicos',
  },
  {
    keywords: ['álgebra', 'algebra', 'ecuación', 'ecuacion', 'matriz', 'matrices', 'polinomio', 'logaritmo'],
    src: '/images/topics/tema_matematicas_agronomia.jpg',
    caption: 'Álgebra y modelado cuantitativo agronómico',
  },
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
    keywords: ['química', 'quimica', 'calidad', 'inocuidad', 'haccp', 'trazabilidad'],
    src: '/images/curso-quimica.jpg',
    caption: 'Análisis químico y calidad agroindustrial',
  },
  {
    keywords: ['suelo', 'horizonte', 'textura', 'edaf', 'compost', 'bokashi', 'humus', 'materia orgánica', 'materia organica', 'fertilidad', 'abono', 'sustrat'],
    src: '/images/topics/tema_suelo_perfil_compost.jpg',
    caption: 'Perfil de suelo volcánico y materia orgánica',
  },
  {
    keywords: ['conservación de suelos', 'conservacion de suelos', 'erosión', 'erosion', 'curvas a nivel'],
    src: '/images/curso-suelos.jpg',
    caption: 'Conservación de suelos y curvas a nivel',
  },
  {
    keywords: ['riego', 'goteo', 'lámina', 'lamina', 'evapotranspir', 'hídric', 'hidric', 'drenaje', 'aspersi', 'agua', 'infiltración', 'infiltracion'],
    src: '/images/topics/tema_riego_goteo_cultivo.jpg',
    caption: 'Riego tecnificado y manejo hídrico',
  },
  {
    keywords: ['cuenca', 'agrohidrología', 'agrohidrologia', 'precipitación', 'precipitacion', 'clima', 'climatología', 'climatologia'],
    src: '/images/curso-agua-riego.jpg',
    caption: 'Agrohidrología, clima y gestión del agua',
  },
  {
    keywords: ['café', 'cafe', 'agroforestal', 'sombra'],
    src: '/images/curso-cafe.jpg',
    caption: 'Caficultura y sistemas agroforestales en Guatemala',
  },
  {
    keywords: ['hortaliza', 'tomate', 'chile', 'brócoli', 'brocoli', 'arveja'],
    src: '/images/curso-hortalizas.jpg',
    caption: 'Producción hortícola intensiva',
  },
  {
    keywords: ['poda', 'injerto', 'invernadero', 'vivero', 'dosel', 'cosecha', 'poscosecha', 'rendimiento', 'fenolog', 'frutal'],
    src: '/images/topics/tema_poda_frutales_invernadero.jpg',
    caption: 'Manejo agronómico en invernadero y campo',
  },
  {
    keywords: ['insecto', 'plaga', 'entomolog', 'metamorfosis', 'aparato bucal', 'muestreo', 'mip', 'control biológ', 'control biolog', 'enemigo natural', 'umbral'],
    src: '/images/topics/tema_entomologia_plagas.jpg',
    caption: 'Entomología y control biológico en cultivos',
  },
  {
    keywords: ['sanidad', 'maleza', 'fungicida', 'herbicida', 'enfermedad', 'fitopatolog'],
    src: '/images/curso-sanidad.jpg',
    caption: 'Sanidad vegetal y manejo integrado',
  },
  {
    keywords: ['cad', 'autocad', 'plano', 'escala', 'coordenada', 'curva de nivel', 'topograf', 'polígono', 'poligono', 'dibujo', 'proyecci', 'acotaci', 'geometr'],
    src: '/images/topics/tema_cad_topografia_plano.jpg',
    caption: 'Topografía, planos CAD y diseño parcelario',
  },
  {
    keywords: ['sig', 'teledetección', 'teledeteccion', 'precisión', 'precision', 'dron', 'gps', 'satelital'],
    src: '/images/curso-tecnologia.jpg',
    caption: 'Agricultura de precisión y sistemas SIG',
  },
  {
    keywords: ['desarrollo humano', 'hábito', 'habito', 'liderazgo', 'ética', 'etica', 'inteligencia emocional'],
    src: '/images/curso-desarrollo-humano.jpg',
    caption: 'Desarrollo humano, ética y liderazgo profesional',
  },
  {
    keywords: ['comunicación', 'comunicacion', 'imryd', 'redacci', 'ensayo', 'oratoria', 'cita', 'apa', 'tesis'],
    src: '/images/curso-comunicacion.jpg',
    caption: 'Comunicación científica y redacción técnica',
  },
  {
    keywords: ['administraci', 'proyecto', 'comercio', 'exportaci', 'van', 'tir', 'incoterms', 'finanzas'],
    src: '/images/topics/tema_liderazgo_equipo_campo.jpg',
    caption: 'Gestión agronegocios, proyectos y trabajo en equipo',
  },
  {
    keywords: ['caña', 'cana', 'palma', 'banano', 'hule', 'extensivo', 'mejoramiento', 'in vitro', 'marcadores'],
    src: '/images/curso-extensivos.jpg',
    caption: 'Cultivos extensivos y biotecnología agrícola',
  },
  {
    keywords: ['maíz', 'maiz', 'frijol', 'milpa', 'guatemala', 'rotación', 'rotacion', 'semilla', 'agroecolog'],
    src: '/images/topics/tema_campo_maiz_frijol_gt.jpg',
    caption: 'Sistemas productivos del altiplano guatemalteco',
  },
];

const FALLBACK_IMAGES: TopicImageMatch[] = [
  { src: '/images/topics/tema_campo_maiz_frijol_gt.jpg', caption: 'Producción agrícola en Guatemala' },
  { src: '/images/topics/tema_suelo_perfil_compost.jpg', caption: 'Suelo y nutrición vegetal' },
  { src: '/images/topics/tema_riego_goteo_cultivo.jpg', caption: 'Manejo eficiente del agua' },
  { src: '/images/topics/tema_poda_frutales_invernadero.jpg', caption: 'Cultivos protegidos y manejo' },
  { src: '/images/curso-practicas.jpg', caption: 'Prácticas agronómicas en campo' },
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
