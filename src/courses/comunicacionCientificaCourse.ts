import type { DeepProgressiveCourse } from '../progressiveCourses';

export const COMUNICACION_CIENTIFICA_COURSE: DeepProgressiveCourse = {
  courseName: 'Comunicación Científica',
  tagline:
    'Ruta universitaria completa en 8 módulos: desde redacción técnica clara, estructura IMRyD y búsqueda booleana hasta APA 7.ª edición, tablas con SI y CV %, revisión por pares y defensa de tesis.',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [
    {
      id: 'com-m1',
      number: 1,
      level: 'Desde Cero',
      readingTime: '18 min',
      accentHue: '#1a5570',
      title: 'Fundamentos de la Comunicación Científica y Redacción Técnica',
      subtitle:
        'Cómo distinguir ciencia, reporte técnico y divulgación rural escribiendo con claridad, precisión y concisión.',
      objectives: [
        'Diferenciar propósitos, audiencias y formatos de la comunicación científica, el informe técnico agronómico y la divulgación rural.',
        'Aplicar los pilares de claridad, concisión, precisión y objetividad para depurar oraciones verbosas o ambiguas en informes de campo.',
        'Emplear correctamente la nomenclatura científica binomial y métricas básicas de legibilidad en textos técnicos en español.'
      ],
      fieldHook:
        'Un ensayo impecable sobre fertilización en café en Cobán, Alta Verapaz, pierde impacto si el informe mezcla opiniones sin datos, escribe mal el nombre científico del patógeno o presenta párrafos confusos de diez líneas. En agronomía, investigar se completa solo cuando se comunica con rigor verificable.',
      keyTerms: [
        {
          term: 'Comunicación Científica',
          definition:
            'Intercambio formal de hallazgos originales entre especialistas mediante manuscritos estructurados, datos trazables y revisión por pares.'
        },
        {
          term: 'Divulgación Agronómica',
          definition:
            'Traducción rigurosa de resultados científicos a lenguaje comprensible para productores, técnicos y sociedad sin distorsionar la evidencia.'
        },
        {
          term: 'Precisión y Concisión',
          definition:
            'Elección de términos exactos, cifras con unidades y el menor número de palabras necesarias sin sacrificar ningún dato técnico esencial.'
        },
        {
          term: 'Nomenclatura Binomial',
          definition:
            'Sistema linneano de dos vocablos en cursiva (Género con mayúscula inicial + epíteto en minúscula, p. ej. Zea mays L.) que elimina ambigüedades locales.'
        }
      ],
      sections: [
        {
          heading: '1. Ciencia, informe técnico y divulgación: tres registros complementarios',
          paragraphs: [
            'En la práctica profesional del ingeniero agrónomo conviven tres registros que responden a audiencias distintas. La comunicación científica se dirige a investigadores y jurados académicos mediante artículos arbitrados, tesis y ponencias con metodología reproducible y sustento estadístico.',
            'El informe técnico de campo o laboratorio se dirige a gerentes de finca, cooperativas o instituciones (ICTA, MAGA, Anacafé) para tomar decisiones operativas rápidas. La divulgación rural traduce esa misma evidencia a hojas técnicas, boletines o días de campo para productores sin exigir jerga académica.'
          ]
        },
        {
          heading: '2. Los cuatro pilares de la prosa técnica: claridad, concisión, precisión y objetividad',
          paragraphs: [
            'La prosa científica rechaza el adorno literario innecesario y las muletillas vacías como "es importante mencionar que", "se procedió a realizar" o "a nivel de". Cada oración debe transmitir una idea verificable en 15 a 25 palabras, prefiriendo verbos fuertes ("se midió", "evaluamos") sobre sustantivos abstractos.',
            'La precisión exige sustituir adjetivos vagos ("alta producción", "suelo muy ácido", "bastante plaga") por magnitudes medidas con su unidad ("6.4 t ha⁻¹", "pH 4.8", "18 % de incidencia"). APA 7.ª edición acepta tanto la voz impersonal ("se evaluó") como la voz activa clara ("evaluamos") cuando evita ambigüedad.'
          ],
          highlight:
            'Regla de oro de la redacción científica: escribe para informar y permitir la replicación del ensayo, nunca para impresionar con palabras rebuscadas ni párrafos interminables.'
        },
        {
          heading: '3. Nomenclatura binomial y legibilidad cuantitativa en español',
          paragraphs: [
            'Los nombres comunes cambian entre regiones ("chicharrita", "cigarrita", "lorito verde"), por lo que todo texto técnico identifica organismos mediante su nombre científico en cursiva: género con inicial mayúscula y epíteto específico en minúscula (Coffea arabica L., Hemileia vastatrix). Tras la primera mención completa, el género puede abreviarse (C. arabica).',
            'Las siglas del autor taxonómico (L.) y las abreviaturas "sp." (una especie no determinada) o "spp." (varias especies del género) se escriben siempre en letra redonda, nunca en cursiva. Además, métricas como la longitud media de oración y el índice de Fernández Huerta permiten auditar la legibilidad real del texto en español.'
          ]
        }
      ],
      referenceTable: {
        title: 'Comparación de registros de comunicación en Ingeniería Agronómica',
        headers: ['Registro', 'Audiencia principal', 'Formato típico', 'Ejemplo en Guatemala'],
        rows: [
          ['Comunicación científica', 'Investigadores y jurados', 'Artículo IMRyD, tesis', 'Artículo en Agronomía Mesoamericana'],
          ['Informe técnico', 'Gerentes, técnicos y fincas', 'Reporte ejecutivo y tablas', 'Diagnóstico nutricional de lote en Cobán'],
          ['Divulgación rural', 'Productores y cooperativas', 'Hoja técnica y día de campo', 'Guía visual de poda de café en Sololá'],
          ['Reporte de laboratorio', 'Docentes y analistas', 'Bitácora y análisis químico', 'Informe de pH y textura de suelo ICTA']
        ]
      },
      formulas: [
        {
          label: 'Longitud Media de Oración (LMO)',
          expression: 'LMO = Total de palabras ÷ Número de oraciones',
          note: 'Rango óptimo en prosa técnica en español: 15 a 25 palabras por oración; superar 35 dificulta la comprensión.'
        },
        {
          label: 'Índice de Fernández Huerta (legibilidad en español)',
          expression: 'L = 206.84 − 0.60 · P − 1.02 · F',
          note: 'P = sílabas por cada 100 palabras; F = palabras promedio por oración (60–70 = lectura normal óptima; < 30 = muy difícil).'
        },
        {
          label: 'Tasa de Reducción de Verbosidad',
          expression: '% Reducción = [ (P_inicial − P_final) ÷ P_inicial ] × 100',
          note: 'Cuantifica la paja eliminada durante la edición técnica sin perder un solo dato experimental.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Depura esta oración verbosa de 40 palabras de un informe de laboratorio de maíz en Chimaltenango y calcula el porcentaje de reducción: "Es sumamente importante mencionar que en el presente trabajo de laboratorio se procedió a realizar la medición de la altura de un total de veinte plantas de maíz que crecieron muy bien gracias al abono aplicado hace quince días."',
          steps: [
            'Identifica y elimina las muletillas vacías ("Es sumamente importante mencionar que", "en el presente trabajo de laboratorio", "se procedió a realizar la medición de", "un total de").',
            'Sustituye el adjetivo subjetivo "crecieron muy bien" y "abono" por precisión técnica: el nombre científico Zea mays L. y la fuente aplicada ("fertilización nitrogenada").',
            'Redacta la versión final concisa de 18 palabras: "Se midió la altura de 20 plantas de Zea mays L. 15 días después de aplicar fertilización nitrogenada."',
            'Calcula la reducción de verbosidad: [ (40 − 18) ÷ 40 ] × 100 = (22 ÷ 40) × 100 = 55.0 %.'
          ],
          answer: 'Oración precisa de 18 palabras con 55.0 % de reducción de verbosidad y rigor binomial'
        },
        {
          level: 'Intermedio',
          problem:
            'Evalúa con el índice de Fernández Huerta un extracto técnico de 100 palabras antes de editar (Borrador A: 240 sílabas y 2 oraciones) y después de editar (Versión B: 210 sílabas y 5 oraciones).',
          steps: [
            'Calcula F (palabras por oración) en Borrador A: F_A = 100 ÷ 2 = 50 palabras/oración.',
            'Aplica la fórmula al Borrador A: L_A = 206.84 − 0.60(240) − 1.02(50) = 206.84 − 144.00 − 51.00 = 11.84 (lectura muy difícil).',
            'Calcula F en Versión B: F_B = 100 ÷ 5 = 20 palabras/oración (dentro del rango óptimo 15–25).',
            'Aplica la fórmula a la Versión B: L_B = 206.84 − 0.60(210) − 1.02(20) = 206.84 − 126.00 − 20.40 = 60.44 (lectura normal óptima).'
          ],
          answer: 'El texto mejora de L = 11.84 (muy difícil) a L = 60.44 (claridad técnica óptima)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Escribir nombres científicos sin cursiva, con el epíteto específico en mayúscula ("Zea Mays") o poniendo "spp." en cursiva.',
          correction: 'Usa cursiva solo en género y epíteto, con género en mayúscula y epíteto en minúscula (Zea mays L.; Fusarium spp. con "spp." en redonda).'
        },
        {
          mistake: 'Reportar conclusiones con adjetivos vagos ("el fertilizante funcionó bastante bien" o "el suelo estaba muy húmedo").',
          correction: 'Reemplaza todo calificativo subjetivo por la magnitud medida y su unidad ("el rendimiento aumentó 1.4 t ha⁻¹", "humedad gravimétrica de 32 %").'
        }
      ],
      agronomyConnection:
        'Cimenta la redacción de bitácoras, reportes de laboratorio y diagnósticos técnicos en Botánica Sistemática, Edafología I, Fitopatología I y Seminario de Tesis I.',
      masteryChecklist: [
        'Distingo los propósitos, audiencias y formatos de la ciencia, el informe técnico y la divulgación rural.',
        'Edito párrafos verbosos alcanzando oraciones claras de 15 a 25 palabras con datos cuantitativos precisos.',
        'Escribo nombres científicos binomiales respetando cursivas, mayúsculas y el uso correcto de "sp." y "spp.".'
      ],
      practiceChecks: [
        {
          id: 'com-m1-c1',
          question: '¿Cuál de las siguientes formas cumple estrictamente las normas de nomenclatura científica binomial?',
          options: [
            'Hemileia vastatrix y Coffea arabica L. (género en mayúscula, epíteto en minúscula, ambos en cursiva; "L." en redonda).',
            'Hemileia Vastatrix y Coffea Arabica L. (género y epíteto ambos con inicial mayúscula).',
            'hemileia vastatrix y coffea arabica L. (todo en minúscula y poniendo "L." en cursiva).',
            'HEMILEIA VASTATRIX y COFFEA ARABICA (todo en mayúsculas sostenidas sin cursiva).'
          ],
          correctIndex: 0,
          explanation:
            'La opción A es correcta: el género inicia con mayúscula, el epíteto específico va en minúscula, ambos se escriben en cursiva (Hemileia vastatrix, Coffea arabica) y la sigla del autor (L.) va en letra redonda.'
        },
        {
          id: 'com-m1-c2',
          question: '¿Cuál enunciado cumple mejor los principios de concisión y precisión técnica en un informe agronómico?',
          options: [
            'Es muy importante mencionar que el cultivo creció bastante alto y dio mucha cosecha en la parcela.',
            'Se procedió a realizar la observación general de que los tratamientos mostraron un desarrollo muy bueno.',
            'La dosis de 120 kg N ha⁻¹ incrementó el rendimiento de Zea mays L. en 22 % respecto al testigo.',
            'A nivel de campo se vio que el abono aplicado hace días generó resultados positivos en la mayoría de plantas.'
          ],
          correctIndex: 2,
          explanation:
            'La opción C elimina muletillas vacías, evita adjetivos subjetivos ("bastante", "muy bueno") y reporta dosis exacta con unidad SI, especie y magnitud porcentual medida.'
        }
      ]
    },
    {
      id: 'com-m2',
      number: 2,
      level: 'Introducción',
      readingTime: '20 min',
      accentHue: '#1f5e59',
      title: 'Estructura IMRyD: Título, Resumen y Flujo del Artículo Científico',
      subtitle:
        'La arquitectura universal que conecta problema, metodología reproducible, resultados objetivos y discusión fundamentada.',
      objectives: [
        'Explicar la función exacta, el contenido obligatorio y el tiempo verbal adecuado de cada bloque de la estructura IMRyD.',
        'Redactar títulos informativos concisos (12–15 palabras), resúmenes autónomos (150–250 palabras) y palabras clave normalizadas.',
        'Auditar la coherencia lógica entre objetivos específicos, variables metodológicas, resultados reportados y conclusiones.'
      ],
      fieldHook:
        'Cuando un investigador del ICTA o un tesista en Sacatepéquez evalúa híbridos de tomate tolerantes a Begomovirus, un colega en México o Colombia puede evaluar el estudio en cinco minutos gracias al formato IMRyD: sabe exactamente dónde ubicar el diseño, las dosis y el análisis estadístico.',
      keyTerms: [
        {
          term: 'Estructura IMRyD',
          definition:
            'Acrónimo de Introducción, Materiales y Métodos, Resultados y Discusión; estándar internacional de artículos científicos empíricos en ciencias agrarias.'
        },
        {
          term: 'Resumen (Abstract)',
          definition:
            'Síntesis autónoma de 150 a 250 palabras que condensa objetivo, método, resultados cuantitativos clave y conclusión sin citas ni referencias a tablas.'
        },
        {
          term: 'Reproducibilidad Metodológica',
          definition:
            'Nivel de detalle en Materiales y Métodos (ubicación, suelo, genotipo, diseño, dosis y estadística) que permite a otro agrónomo replicar el ensayo.'
        },
        {
          term: 'Palabras Clave (AGROVOC)',
          definition:
            'De 3 a 5 descriptores técnicos normalizados (tesauro AGROVOC de la FAO) que indexan el manuscrito en bases de datos complementando al título.'
        }
      ],
      sections: [
        {
          heading: '1. Qué responde cada bloque IMRyD y qué tiempo verbal exige',
          paragraphs: [
            'La estructura IMRyD responde en orden lógico a cuatro preguntas clásicas formuladas por Robert Day. La Introducción plantea qué problema se estudió, por qué importa y cuál fue el objetivo (usa presente para hechos consolidados y pasado para antecedentes y objetivos). Materiales y Métodos detalla cómo, dónde y con qué diseño se ejecutó el ensayo (siempre en pasado).',
            'Resultados presenta únicamente los hallazgos medidos con su análisis estadístico, sin especular ni citar literatura (tiempo pasado). Finalmente, la Discusión interpreta qué significan los datos, los contrasta con estudios previos y explica mecanismos agronómicos (pasado para hallazgos propios y presente para principios fisiológicos o edáficos).'
          ],
          highlight:
            'Principio de oro de IMRyD: cada dato tiene un único hogar lógico; interpretar mecanismos en Resultados o introducir métodos nuevos en la Discusión rompe la arquitectura científica.'
        },
        {
          heading: '2. Título informativo, Resumen autónomo y Palabras Clave',
          paragraphs: [
            'Un título científico eficaz contiene entre 12 y 15 palabras, prescinde de frases vacías ("Estudio investigativo sobre...", "Análisis de...") e integra cuatro elementos: variable respuesta, factor evaluado, especie y contexto geográfico o productivo. Evita abreviaturas oscuras y signos de exclamación.',
            'El Resumen (150–250 palabras) suele redactarse en un solo párrafo continuo con cinco piezas: contexto breve, objetivo, diseño y tratamientos, resultados principales con números y p-valores, y conclusión concreta. Las 3 a 5 palabras clave deben evitar repetir literalmente vocablos ya incluidos en el título, apoyándose en el tesauro AGROVOC.'
          ]
        },
        {
          heading: '3. Matriz de coherencia interna y balance de extensión',
          paragraphs: [
            'Un manuscrito sólido mantiene correspondencia estricta de principio a fin: cada objetivo específico declarado al cierre de la Introducción debe corresponder a variables descritas en Materiales y Métodos, a datos cuantitativos mostrados en Resultados y a una respuesta verificada en las Conclusiones.',
            'En artículos agronómicos originales de 3,500 a 5,000 palabras de cuerpo, el equilibrio saludable suele distribuirse así: Introducción 15–20 %, Materiales y Métodos 20–25 %, Resultados 25–30 % y Discusión 30–35 %. Una Introducción inflada que supera el 35 % suele delatar copia innecesaria de manuales generales.'
          ]
        }
      ],
      referenceTable: {
        title: 'Mapa operativo de la estructura IMRyD en ciencias agronómicas',
        headers: ['Sección', 'Pregunta central', 'Tiempo verbal clave', 'Extensión y contenido'],
        rows: [
          ['Título y Resumen', '¿De qué trata el estudio?', 'Pasado (y presente en conclusión)', 'Título 12–15 pal.; Resumen 150–250 pal.'],
          ['Introducción', '¿Qué problema y por qué?', 'Presente (hechos) y pasado (anteced.)', '15–20 %; vacío de conocimiento y objetivo'],
          ['Materiales y Métodos', '¿Cómo y dónde se hizo?', 'Pasado (se sembró, se analizó)', '20–25 %; sitio, diseño, variables, ANOVA'],
          ['Resultados', '¿Qué se encontró?', 'Pasado (se obtuvo, superó)', '25–30 %; medias, tablas, figuras y p-valor'],
          ['Discusión', '¿Qué significan los datos?', 'Pasado (propio) y presente (teoría)', '30–35 %; contraste, límites y conclusión']
        ]
      },
      formulas: [
        {
          label: 'Proporción de Sección IMRyD',
          expression: '% Sección = (Palabras de la sección ÷ Total cuerpo IMRyD) × 100',
          note: 'Meta de equilibrio: Introducción 15–20 %, M&M 20–25 %, Resultados 25–30 %, Discusión 30–35 %.'
        },
        {
          label: 'Regla de Arquitectura Frontal',
          expression: 'Título (12–15 pal.) + Resumen (150–250 pal.) + Claves (3–5)',
          note: 'Es la vitrina indexada en SciELO y AGRIS que determina si un lector consulta el artículo completo.'
        },
        {
          label: 'Matriz de Coherencia Interna',
          expression: '1 Objetivo ↔ ≥ 1 Variable (M&M) ↔ ≥ 1 Dato (Res.) ↔ 1 Conclusión',
          note: 'Ningún objetivo debe quedar sin respuesta numérica ni debe aparecer una conclusión sin datos previos.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Depura este título deficiente de 24 palabras a un título científico preciso de 12 a 15 palabras: "Estudio investigativo sobre el efecto de diferentes dosis de fertilización nitrogenada en el cultivo de maíz amarillo en parcelas de Jutiapa durante el año".',
          steps: [
            'Elimina frases redundantes o vacías: "Estudio investigativo sobre el", "diferentes", "el cultivo de", "en parcelas de", "durante el año".',
            'Incorpora la variable respuesta medible ("rendimiento"), el factor ("dosis de nitrógeno"), la especie en formato binomial (Zea mays L.) y la localidad (Jutiapa).',
            'Redacta la versión optimizada: "Efecto de dosis de nitrógeno sobre el rendimiento de Zea mays L. en Jutiapa".',
            'Verifica el conteo: exactamente 14 palabras (dentro del rango óptimo de 12 a 15 palabras).'
          ],
          answer: '"Efecto de dosis de nitrógeno sobre el rendimiento de Zea mays L. en Jutiapa" (14 palabras)'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Audita el balance IMRyD de un manuscrito agronómico cuyo cuerpo principal tiene 4,000 palabras: Introducción 600, Materiales y Métodos 1,000, Resultados 1,100 y Discusión 1,300.',
          steps: [
            'Calcula Introducción: (600 ÷ 4,000) × 100 = 15.0 % (rango óptimo 15–20 %).',
            'Calcula Materiales y Métodos: (1,000 ÷ 4,000) × 100 = 25.0 % (rango óptimo 20–25 %).',
            'Calcula Resultados: (1,100 ÷ 4,000) × 100 = 27.5 % (rango óptimo 25–30 %).',
            'Calcula Discusión: (1,300 ÷ 4,000) × 100 = 32.5 % (rango óptimo 30–35 %); suma total = 100.0 %.'
          ],
          answer: 'Manuscrito equilibrado: I = 15.0 %, M&M = 25.0 %, R = 27.5 %, D = 32.5 % (todos en rango óptimo)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Incluir explicaciones fisiológicas extensas y citas bibliográficas dentro de Resultados (en formatos con Resultados y Discusión separados).',
          correction: 'Presenta en Resultados únicamente hallazgos cuantitativos y significancia estadística; reserva citas y mecanismos explicativos para la Discusión.'
        },
        {
          mistake: 'Insertar citas como "(Pérez, 2022)" o referencias a "la Tabla 3" dentro del Resumen del artículo.',
          correction: 'El Resumen se indexa de forma independiente en bases de datos y debe ser 100 % autosuficiente, sin citas ni remisiones internas.'
        }
      ],
      agronomyConnection:
        'Constituye la arquitectura obligatoria de informes experimentales en Fisiología Vegetal, Microbiología Agrícola, Diseños Experimentales para la Agricultura y Seminario de Tesis I y II.',
      masteryChecklist: [
        'Ubico correctamente cada contenido y tiempo verbal dentro de las cuatro secciones IMRyD.',
        'Redacto títulos informativos de 12–15 palabras y resúmenes autónomos de 150–250 palabras sin citas internas.',
        'Verifico la coherencia exacta entre objetivos específicos, variables metodológicas, resultados y conclusiones.'
      ],
      practiceChecks: [
        {
          id: 'com-m2-c1',
          question: 'En un artículo científico con formato IMRyD clásico, ¿qué sección debe redactarse predominantemente en tiempo pasado detallando sitio, diseño experimental y variables medidas?',
          options: [
            'La sección de Discusión y Recomendaciones',
            'La sección de Materiales y Métodos',
            'Las Palabras Clave del tesauro AGROVOC',
            'La lista final de Referencias Bibliográficas'
          ],
          correctIndex: 1,
          explanation:
            'La opción B es correcta: Materiales y Métodos se redacta en pasado porque describe procedimientos ya ejecutados (ubicación, tratamientos, diseño y análisis) para permitir la replicación.'
        },
        {
          id: 'com-m2-c2',
          question: '¿Cuál de las siguientes características corresponde a un Resumen (Abstract) científico correctamente redactado?',
          options: [
            'Supera las 600 palabras para incluir toda la revisión de literatura del marco teórico.',
            'Remite al lector a "Tabla 1" y "Figura 2" en lugar de reportar valores numéricos clave.',
            'Incluye al menos cinco citas bibliográficas parentéticas para respaldar los antecedentes.',
            'Es autónomo (150–250 palabras), integra objetivo, método, resultados cuantitativos y conclusión sin citas ni referencias a tablas.'
          ],
          correctIndex: 3,
          explanation:
            'La opción D es correcta: el Resumen debe ser breve (150–250 palabras) y completamente autónomo, entregando resultados cuantitativos clave sin citas bibliográficas ni alusiones a tablas.'
        }
      ]
    },
    {
      id: 'com-m3',
      number: 3,
      level: 'Fundamentos',
      readingTime: '20 min',
      accentHue: '#2b4d70',
      title: 'Búsqueda Bibliográfica, Operadores Booleanos y Evaluación Crítica',
      subtitle:
        'Estrategias de recuperación de evidencia en SciELO, AGRIS, FAO, ICTA e IICA con precisión medible.',
      objectives: [
        'Construir ecuaciones de búsqueda reproducibles combinando operadores booleanos (AND, OR, NOT), comillas ("") y truncamiento (*).',
        'Seleccionar bases de datos y repositorios confiables para agronomía latinoamericana y guatemalteca (SciELO, AGRIS, FAO, ICTA, IICA).',
        'Evaluar la calidad científica de una fuente mediante criterios objetivos y cuantificar el desempeño con Precisión, Exhaustividad y F1.'
      ],
      fieldHook:
        'Escribir simplemente "plaga maíz Guatemala" en un buscador general arroja miles de blogs comerciales sin sustento. En cambio, una ecuación booleana en AGRIS o SciELO con "Dalbulus maidis" AND "Zea mays" AND Guatemala recupera en segundos artículos arbitrados y boletines validados del ICTA.',
      keyTerms: [
        {
          term: 'Operadores Booleanos',
          definition:
            'Conectores lógicos (AND, OR, NOT) basados en el álgebra de Boole que intersectan, amplían o excluyen términos en motores bibliográficos.'
        },
        {
          term: 'Truncamiento (*)',
          definition:
            'Comodín colocado tras una raíz léxica (p. ej. fertiliz*) para recuperar simultáneamente variantes como fertilizante, fertilización y fertilizar.'
        },
        {
          term: 'Literatura Arbitrada vs. Gris',
          definition:
            'Artículos evaluados por pares en revistas indexadas frente a reportes institucionales técnicos (boletines ICTA, manuales FAO, tesis) de gran valor local.'
        },
        {
          term: 'Precisión y Exhaustividad',
          definition:
            'La precisión mide qué porcentaje de lo recuperado sirve; la exhaustividad (recall) mide qué proporción de toda la literatura relevante se logró capturar.'
        }
      ],
      sections: [
        {
          heading: '1. Álgebra booleana aplicada a búsquedas agronómicas',
          paragraphs: [
            'Una búsqueda profesional se diseña como una ecuación reproducible, no como una pregunta coloquial. El operador AND intersecta conceptos distintos (reduce resultados y aumenta precisión); OR agrupa sinónimos, nombres científicos y términos en inglés (amplía cobertura); NOT (o el signo menos) excluye temas ajenos con cautela para no perder artículos útiles.',
            'Las comillas dobles ("manejo integrado") obligan a buscar la frase exacta, los paréntesis ordenan la jerarquía lógica y el truncamiento (*) capta variaciones morfológicas (fungicid*, nematod*). En buscadores web, los comandos site:icta.gob.gt y filetype:pdf localizan manuales técnicos oficiales al instante.'
          ],
          highlight:
            'Regla práctica de búsqueda: agrupa sinónimos y nombres científicos con OR dentro de paréntesis, y cruza conceptos distintos con AND; así logras alta precisión sin perder literatura en inglés.'
        },
        {
          heading: '2. Ecosistema de bases confiables para el agroestudiante en Guatemala',
          paragraphs: [
            'No todas las plataformas ofrecen el mismo nivel de filtro. SciELO (acceso abierto latinoamericano, hogar de Agronomía Mesoamericana) y DOAJ albergan revistas arbitradas de acceso libre; AGRIS (coordinada por la FAO) indexa millones de registros agrícolas multilingües; IICA y SIDALC concentran publicaciones agropecuarias de las Américas.',
            'Para contexto nacional de suelos, variedades y climas de Guatemala, complementa artículos arbitrados con literatura institucional técnica de alta autoridad: boletines y validaciones del ICTA (maíz, frijol, papa y hortalizas), guías técnicas de Anacafé (caficultura) y manuales de campo de la FAO. Usa Google Scholar como explorador rápido, aplicando siempre filtro crítico.'
          ]
        },
        {
          heading: '3. Evaluación crítica (matriz CRAAP) y métricas de recuperación',
          paragraphs: [
            'Las fuentes científicas se clasifican en primarias (artículos de investigación original), secundarias (revisiones sistemáticas y metaanálisis) y terciarias (manuales técnicos y enciclopedias). Antes de citar cualquier documento, evalúalo con la matriz CRAAP: Actualidad (5–10 años salvo clásicos), Relevancia, Autoridad institucional, Exactitud (revisión por pares y datos verificables) y Propósito no comercial.',
            'Cuando realizas una revisión sistemática o estado del arte para tesis, conviene cuantificar el desempeño de tu estrategia con tres métricas estándar de ciencia de la información: Precisión (P), Exhaustividad o Cobertura (E) y puntaje F1 (media armónica entre ambas).'
          ]
        }
      ],
      referenceTable: {
        title: 'Operadores y comandos clave para ecuaciones de búsqueda científica',
        headers: ['Operador', 'Función lógica', 'Efecto en resultados', 'Ejemplo agronómico'],
        rows: [
          ['AND', 'Intersección obligatoria', 'Reduce ruido, sube precisión', '"Zea mays" AND nitrógeno'],
          ['OR', 'Unión de sinónimos', 'Amplía cobertura (recall)', '("Hemileia vastatrix" OR roya)'],
          ['NOT / −', 'Exclusión de término', 'Elimina temas no deseados', 'tomate AND riego NOT hidroponía'],
          ['"..."', 'Frase exacta literal', 'Evita palabras dispersas', '"control biológico" AND café'],
          ['*', 'Truncamiento de raíz', 'Captura variantes flexivas', 'fertiliz* → fertilizante/ación'],
          ['site: / pdf', 'Filtro de dominio/archivo', 'Ubica boletines oficiales', 'site:icta.gob.gt filetype:pdf']
        ]
      },
      formulas: [
        {
          label: 'Precisión de Búsqueda (P)',
          expression: 'P (%) = (Relevantes recuperados ÷ Total recuperados) × 100',
          note: 'Alta precisión indica poco ruido irrelevante; mejora añadiendo AND, comillas y nombres científicos.'
        },
        {
          label: 'Exhaustividad o Cobertura (E)',
          expression: 'E (%) = (Relevantes recuperados ÷ Total relevantes en corpus) × 100',
          note: 'Alta exhaustividad evita omitir estudios clave; mejora incorporando sinónimos con OR y truncamiento *.'
        },
        {
          label: 'Puntaje F1 (media armónica)',
          expression: 'F1 = 2 × (P × E) ÷ (P + E)',
          note: 'Integra precisión y cobertura en un solo indicador (0 a 1 o 0 a 100 %); penaliza desequilibrios extremos.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Compara la precisión de dos búsquedas sobre roya del café en Guatemala: la Búsqueda 1 ("roya café") devolvió 250 resultados (25 relevantes) y la Búsqueda 2 booleana ("Hemileia vastatrix" OR "roya del café") AND "Coffea arabica" AND Guatemala devolvió 40 resultados (32 relevantes).',
          steps: [
            'Calcula la precisión de la Búsqueda 1: P₁ = (25 ÷ 250) × 100 = 10.0 %.',
            'Calcula la precisión de la Búsqueda 2: P₂ = (32 ÷ 40) × 100 = 80.0 %.',
            'Compara la ganancia relativa: 80.0 % ÷ 10.0 % = 8 veces mayor precisión (+70 puntos porcentuales).',
            'Concluye que estructurar con comillas, sinónimo científico y AND eliminó el 84 % del ruido total.'
          ],
          answer: 'Precisión sube de 10.0 % a 80.0 % (mejora de 8 veces con la ecuación booleana)'
        },
        {
          level: 'Intermedio',
          problem:
            'Para un estado del arte sobre estrés hídrico en frijol (Phaseolus vulgaris) existe un corpus validado de 40 artículos relevantes. Tu ecuación booleana recupera 50 artículos, de los cuales 30 son relevantes. Calcula Precisión (P), Exhaustividad (E) y puntaje F1.',
          steps: [
            'Calcula Precisión: P = (30 ÷ 50) × 100 = 60.0 % (proporción 0.60).',
            'Calcula Exhaustividad: E = (30 ÷ 40) × 100 = 75.0 % (proporción 0.75).',
            'Calcula F1: F1 = 2 × (0.60 × 0.75) ÷ (0.60 + 0.75) = 0.90 ÷ 1.35 = 0.6667.',
            'Expresa F1 en porcentaje: 66.7 %, lo que evidencia un equilibrio sólido entre precisión y cobertura.'
          ],
          answer: 'P = 60.0 %, E = 75.0 % y F1 = 66.7 %'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Buscar únicamente en español y con nombres vulgares locales ("gusano cogollero", "tortuguilla") sin términos científicos ni en inglés.',
          correction: 'Combina con OR el nombre científico (Spodoptera frugiperda) y su equivalente en inglés ("fall armyworm"), donde se publica más del 75 % de la investigación mundial.'
        },
        {
          mistake: 'Sustentar el marco teórico con Wikipedia, blogs comerciales de agrotiendas o páginas anónimas sin fecha ni autoría.',
          correction: 'Prioriza artículos arbitrados en SciELO, AGRIS o DOAJ y boletines oficiales validados de ICTA, FAO, IICA o Anacafé.'
        }
      ],
      agronomyConnection:
        'Sostiene la revisión bibliográfica en Fitopatología II, Manejo Integrado de Plagas (MIP), Mejoramiento de Plantas y Biotecnología y el estado del arte de Seminario de Tesis I.',
      masteryChecklist: [
        'Construyo ecuaciones booleanas válidas combinando AND, OR, NOT, comillas y truncamiento (*).',
        'Selecciono bases de datos agronómicas confiables (SciELO, AGRIS, ICTA, FAO, IICA) y aplico la matriz CRAAP.',
        'Calculo e interpreto Precisión, Exhaustividad y puntaje F1 para optimizar estrategias de búsqueda.'
      ],
      practiceChecks: [
        {
          id: 'com-m3-c1',
          question: 'En la ecuación ("Spodoptera frugiperda" OR "gusano cogollero") AND "Zea mays" AND insecticid*, ¿qué función cumplen OR y el asterisco (*)?',
          options: [
            'OR excluye artículos en inglés y el asterisco busca solo textos publicados en el año actual.',
            'OR restringe a documentos con ambos nombres a la vez y el asterisco elimina resultados repetidos.',
            'OR amplía la búsqueda aceptando cualquiera de los dos sinónimos y el asterisco recupera variantes de la raíz (insecticida, insecticidas).',
            'OR ordena los artículos por número de citas y el asterisco limita la consulta únicamente a archivos PDF.'
          ],
          correctIndex: 2,
          explanation:
            'La opción C es correcta: el operador OR realiza la unión lógica de sinónimos aumentando cobertura, mientras que el truncamiento (*) recupera todas las terminaciones de la raíz insecticid-.'
        },
        {
          id: 'com-m3-c2',
          question: 'Una ecuación de búsqueda en AGRIS recupera 60 artículos sobre riego en tomate, pero tras revisarlos solo 45 resultan relevantes. ¿Cuál es la Precisión (P) de la búsqueda?',
          options: [
            '75.0 %',
            '60.0 %',
            '45.0 %',
            '25.0 %'
          ],
          correctIndex: 0,
          explanation:
            'La opción A es correcta: Precisión P = (relevantes recuperados ÷ total recuperados) × 100 = (45 ÷ 60) × 100 = 75.0 %.'
        }
      ]
    },
    {
      id: 'com-m4',
      number: 4,
      level: 'Intermedio',
      readingTime: '22 min',
      accentHue: '#3b446e',
      title: 'Normas APA 7.ª Edición y Convenciones IICA-CATIE en Agronomía',
      subtitle:
        'Dominio exacto de citas narrativas, parentéticas, listas de referencias con DOI y normas latinoamericanas.',
      objectives: [
        'Aplicar las reglas exactas de citas en texto de APA 7.ª edición, incluyendo el uso de "et al." desde la primera mención para 3 o más autores.',
        'Formatear referencias completas en APA 7.ª edición para artículos con DOI, libros sin ciudad editorial e informes técnicos institucionales.',
        'Contrastar el estilo APA 7.ª edición con las convenciones IICA-CATIE empleadas en tesis y boletines agronómicos centroamericanos.'
      ],
      fieldHook:
        'Al entregar un protocolo de tesis o someter un artículo a Agronomía Mesoamericana, un error sistemático de citación —como enlistar cinco autores en la primera cita bajo APA 7 o escribir "doi:" en vez de enlace completo— evidencia descuido editorial y devuelve el manuscrito para corrección.',
      keyTerms: [
        {
          term: 'Cita Narrativa vs. Parentética',
          definition:
            'En la narrativa el autor integra la oración: Pérez (2023) demostró...; en la parentética autor y año van entre paréntesis al final: (Pérez, 2023).'
        },
        {
          term: 'Regla "et al." (APA 7)',
          definition:
            'Para fuentes de 3 o más autores, APA 7 abrevia desde la PRIMERA cita en texto (López et al., 2024), sin punto tras "et", con punto en "al." y sin cursiva.'
        },
        {
          term: 'DOI (Identificador Digital)',
          definition:
            'Identificador persistente único que en APA 7 debe escribirse siempre como enlace URL completo: https://doi.org/10.xxxx/xxxx sin punto final.'
        },
        {
          term: 'Sangría Francesa',
          definition:
            'Formato obligatorio en la lista de referencias: primera línea pegada al margen izquierdo y líneas siguientes sangradas 1.27 cm (0.5 pulgadas).'
        }
      ],
      sections: [
        {
          heading: '1. Citas en texto bajo APA 7.ª edición: autorías y umbrales exactos',
          paragraphs: [
            'En APA 7.ª edición la citación en texto sigue reglas estrictas: con un autor se escribe (Pérez, 2023) o Pérez (2023); con dos autores se mencionan ambos en todas las citas, como (Pérez y Gómez, 2023) en español o (Pérez & Gómez, 2023) en publicaciones en inglés. Cuando la obra tiene tres o más autores, se abrevia con "et al." desde la primera mención: (López et al., 2024).',
            'Las citas textuales menores de 40 palabras se integran en el párrafo entre comillas indicando página (p. 14). Si tienen 40 o más palabras, se colocan en bloque aparte sin comillas, con sangría izquierda de 1.27 cm y el punto antes del paréntesis. Los autores corporativos despliegan su sigla la primera vez: (Instituto de Ciencia y Tecnología Agrícolas [ICTA], 2023) y luego (ICTA, 2023).'
          ],
          highlight:
            'Cambio crucial de APA 7 respecto a APA 6: desde 3 autores se usa "et al." desde la PRIMERA cita en texto, se suprime la ciudad editorial en libros y el DOI va siempre como URL https://doi.org/...'
        },
        {
          heading: '2. Lista de referencias en APA 7: artículos, libros e informes',
          paragraphs: [
            'La lista de referencias se ordena alfabéticamente por primer apellido, lleva sangría francesa de 1.27 cm e incluye hasta 20 autores (si son 21 o más, se listan los primeros 19, puntos suspensivos y el último). En artículos científicos, el título va en tipo oración, el nombre de la revista y el volumen van en cursiva, y el número va entre paréntesis pegado al volumen SIN cursiva.',
            'En artículos de revista nunca se agrega "pp." antes del rango de páginas, y el enlace DOI cierra la entrada sin punto final y sin la frase obsoleta "Recuperado de". En libros se omite el lugar geográfico de publicación; en informes institucionales donde el autor coincide con la editorial (ICTA, FAO), no se repite el nombre de la institución como editorial.'
          ]
        },
        {
          heading: '3. Convenciones IICA-CATIE en la literatura agronómica regional',
          paragraphs: [
            'En facultades de agronomía, centros de investigación (CATIE, ICTA) y boletines agrícolas de Centroamérica coexiste la norma técnica IICA-CATIE. En su versión clásica, las citas en texto omiten la coma entre autor y año (Pérez 2023), y las referencias listan autores sin paréntesis en el año, usando volumen(número):páginas y conservando ciudad y país en libros.',
            'Como profesional, nunca mezcles estilos dentro de un mismo documento: consulta desde el primer día la guía editorial vigente de tu facultad o de la revista destino (por ejemplo, Agronomía Mesoamericana adopta APA 7) y aplícala con consistencia total.'
          ]
        }
      ],
      referenceTable: {
        title: 'Comparativa exacta: APA 7.ª edición vs. Convención IICA-CATIE',
        headers: ['Elemento', 'APA 7.ª edición', 'Convención IICA-CATIE', 'Error frecuente'],
        rows: [
          ['Cita de 3+ autores', '(López et al., 2024) desde 1.ª cita', '(López et al. 2024) sin coma', 'Listar 4 autores o poner "et. al."'],
          ['Revista vol. y núm.', 'Revista, 35(2), 1–14. (rev./vol. cursiva)', 'Revista 35(2):1–14.', 'Poner (2) en cursiva o agregar pp.'],
          ['DOI / enlace', 'https://doi.org/10.15517/am.v35', 'Disponible en URL o DOI', 'Escribir "Recuperado de" o "doi:"'],
          ['Libro (editorial)', 'Sin ciudad; solo Editorial.', 'Incluye ciudad y país.', 'Agregar ciudad en APA 7'],
          ['Lista final', 'Alfabética, sangría 1.27 cm', 'Alfabética, año sin paréntesis', 'Dejar citas sin entrada en lista']
        ]
      },
      formulas: [
        {
          label: 'Plantilla de Artículo Científico (APA 7)',
          expression: 'Apellido, I. (Año). Título. Revista, vol(núm), pp–pp. https://doi.org/...',
          note: 'Solo Revista y vol van en cursiva; el número (núm) va pegado sin cursiva y sin "pp.".'
        },
        {
          label: 'Umbral de Cita Textual (APA 7)',
          expression: '< 40 pal. → en línea "..." (p. X) | ≥ 40 pal. → bloque, sangría 1.27 cm',
          note: 'En redacción agronómica se prefieren paráfrasis técnicas; reserva citas textuales para normas o definiciones.'
        },
        {
          label: 'Correspondencia Biunívoca (1:1)',
          expression: 'N fuentes citadas en texto = N entradas en Referencias',
          note: 'Toda cita en el cuerpo debe figurar en Referencias y toda referencia debe estar citada en el texto.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Construye la cita parentética de primera mención y la referencia APA 7 de un artículo de 4 autores: María Morales, Carlos Ruiz, Ana Tux y Luis Chan (2024), "Respuesta del frijol negro a inoculación con Rhizobium en Petén", en Agronomía Mesoamericana, volumen 35, número 2, páginas 1–14, DOI 10.15517/am.v35.',
          steps: [
            'Por tratarse de 4 autores (≥ 3), la primera cita en texto usa "et al." directamente: (Morales et al., 2024).',
            'Ordena los 4 autores con apellido e inicial en la referencia: Morales, M., Ruiz, C., Tux, A., y Chan, L. (2024).',
            'Escribe el título en tipo oración respetando la cursiva del género científico Rhizobium y la mayúscula de Petén.',
            'Formatea revista y volumen en cursiva, número entre paréntesis sin cursiva, páginas directas y DOI como URL sin punto final.'
          ],
          answer:
            'Cita: (Morales et al., 2024) | Ref.: Morales, M., Ruiz, C., Tux, A., y Chan, L. (2024). Respuesta del frijol negro a inoculación con Rhizobium en Petén. Agronomía Mesoamericana, 35(2), 1–14. https://doi.org/10.15517/am.v35 (en cursiva: Rhizobium, Agronomía Mesoamericana y 35)'
        },
        {
          level: 'Intermedio',
          problem:
            'Formatea la primera cita, segunda cita y entrada de referencia en APA 7 de una guía del Instituto de Ciencia y Tecnología Agrícolas (2023) titulada "Guía técnica del maíz en el corredor seco", publicada en https://icta.gob.gt/maiz23.pdf.',
          steps: [
            'Primera cita parentética (define sigla entre corchetes): (Instituto de Ciencia y Tecnología Agrícolas [ICTA], 2023).',
            'Segunda cita y posteriores (usa la sigla definida): (ICTA, 2023).',
            'En Referencias, escribe el nombre completo del autor institucional, año entre paréntesis y título en cursiva.',
            'Como el autor es la misma institución editora, omite repetir la editorial y coloca el enlace directo sin "Recuperado de".'
          ],
          answer:
            '1.ª cita: (Instituto de Ciencia y Tecnología Agrícolas [ICTA], 2023); 2.ª: (ICTA, 2023) | Ref.: Instituto de Ciencia y Tecnología Agrícolas. (2023). Guía técnica del maíz en el corredor seco. https://icta.gob.gt/maiz23.pdf (título en cursiva)'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Detecta y corrige cuatro errores en esta entrada APA 7: "Gomez, J., Perez, L., & Diaz, M. (2022). Efecto Del Riego Por Goteo En Tomate. Revista Agrícola, 18 (3), pp. 45-58. doi:10.1234/rag.22", citada en texto como "(Gomez, Perez y Diaz, 2022)".',
          steps: [
            'Error 1 (cita en texto): al tener 3 autores, desde la primera mención debe escribirse (Gómez et al., 2022) con tildes correctas.',
            'Error 2 (título): debe ir en tipo oración ("Efecto del riego por goteo en tomate."), sin mayúscula en cada palabra.',
            'Error 3 (revista y páginas): Revista Agrícola, 18(3), 45–58. — revista y volumen en cursiva, sin espacio antes de (3), sin "pp." y con raya corta.',
            'Error 4 (DOI): reemplazar "doi:10.1234/rag.22" por enlace completo https://doi.org/10.1234/rag.22 sin punto final.'
          ],
          answer:
            'Cita: (Gómez et al., 2022) | Ref.: Gómez, J., Pérez, L., y Díaz, M. (2022). Efecto del riego por goteo en tomate. Revista Agrícola, 18(3), 45–58. https://doi.org/10.1234/rag.22 (en cursiva: Revista Agrícola y 18)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Enlistar los 3 a 5 autores en la primera cita (regla desactualizada de APA 6) o escribir "et. al." con punto después de "et".',
          correction: 'En APA 7.ª edición se utiliza "et al." desde la primera cita para 3 o más autores; "et" es palabra completa en latín y nunca lleva punto.'
        },
        {
          mistake: 'Poner el número de ejemplar "(2)" en cursiva, agregar "pp." a artículos de revista o escribir "Recuperado de" antes de un DOI.',
          correction: 'Solo el nombre de la revista y el volumen van en cursiva; en artículos las páginas van sin "pp." y el DOI se presenta directo como https://doi.org/...'
        }
      ],
      agronomyConnection:
        'Es exigencia normativa directa en reportes técnicos y protocolos de Edafología II, Fitopatología I, Formulación y Evaluación de Proyectos Agrícolas y Seminario de Tesis I.',
      masteryChecklist: [
        'Redacto citas narrativas y parentéticas APA 7 aplicando "et al." desde 3 autores y el umbral de 40 palabras.',
        'Formateo referencias completas de artículos con DOI, libros sin ciudad editorial e informes de ICTA o FAO.',
        'Distingo cuándo aplicar APA 7.ª edición frente a convenciones IICA-CATIE sin mezclar estilos.'
      ],
      practiceChecks: [
        {
          id: 'com-m4-c1',
          question: 'Según APA 7.ª edición, ¿cómo debe redactarse la PRIMERA cita parentética en texto de un artículo firmado por cuatro investigadores (Rojas, Cruz, Méndez y Solís, 2024)?',
          options: [
            '(Rojas, Cruz, Méndez y Solís, 2024)',
            '(Rojas et. al., 2024)',
            '(Rojas, et al. 2024)',
            '(Rojas et al., 2024)'
          ],
          correctIndex: 3,
          explanation:
            'La opción D es correcta: APA 7.ª edición exige abreviar con "et al." desde la primera cita para obras de 3 o más autores, sin coma antes de "et", sin punto tras "et", con punto tras "al." y coma antes del año.'
        },
        {
          id: 'com-m4-c2',
          question: '¿Cuál entrada de artículo científico cumple exactamente las reglas de formato de APA 7.ª edición?',
          options: [
            'Méndez, R. (2023). Control de broca en café. Agronomía Tropical, 40 (1), pp. 12–24. doi:10.1590/s0100',
            'Méndez, R. (2023). Control de broca en café. Agronomía Tropical, 40(1), 12–24. https://doi.org/10.1590/s0100 (rev. y vol. en cursiva)',
            'Méndez, R. (2023). Control De Broca En Café. Agronomía Tropical, 40(1), 12–24. Recuperado de https://doi.org/10.1590/s0100',
            'MÉNDEZ, R. 2023. Control de broca en café. Agronomía Tropical 40(1):12–24. Guatemala.'
          ],
          correctIndex: 1,
          explanation:
            'La opción B es correcta: título en tipo oración, revista y volumen en cursiva, número (1) pegado sin cursiva, páginas sin "pp." y DOI como enlace URL limpio sin "Recuperado de".'
        }
      ]
    },
    {
      id: 'com-m5',
      number: 5,
      level: 'Aplicado',
      readingTime: '20 min',
      accentHue: '#5c4623',
      title: 'Integridad Académica, Parafraseo Técnico y Gestores Bibliográficos',
      subtitle:
        'Cómo construir argumentos originales con fuentes trazables usando Zotero, Mendeley y auditoría ética.',
      objectives: [
        'Identificar las faltas graves de mala conducta científica (fabricación, falsificación y tipos de plagio) y sus consecuencias éticas.',
        'Aplicar el protocolo de cuatro pasos para un parafraseo técnico legítimo preservando fidelidad científica y atribución.',
        'Gestionar bibliotecas científicas en Zotero o Mendeley e interpretar críticamente reportes de índices de similitud.'
      ],
      fieldHook:
        'Un asesor que copia sin acreditar tablas de fertilización o inserta referencias inventadas sin leerlas puede recetar dosis dañinas para suelos volcánicos de Guatemala, comprometer cosechas reales y enfrentar la anulación formal de su trabajo de graduación.',
      keyTerms: [
        {
          term: 'Mala Conducta Científica (FFP)',
          definition:
            'Triada de faltas éticas graves: Fabricación (inventar datos), Falsificación (alterar u omitir registros) y Plagio (apropiarse de ideas o textos sin crédito).'
        },
        {
          term: 'Plagio Mosaico (Patchwriting)',
          definition:
            'Forma de plagio que consiste en copiar un párrafo cambiando solo sinónimos o moviendo cláusulas sin reelaboración real ni atribución.'
        },
        {
          term: 'Gestor Bibliográfico',
          definition:
            'Software como Zotero o Mendeley que captura metadatos vía DOI, organiza PDFs e inserta citas y referencias en estilos CSL (APA 7, IICA).'
        },
        {
          term: 'Índice de Similitud',
          definition:
            'Porcentaje de coincidencia textual detectado por software frente a bases de datos; es un diagnóstico que exige revisión humana, nunca veredicto automático.'
        }
      ],
      sections: [
        {
          heading: '1. Integridad científica, tipos de plagio y verificación de fuentes',
          paragraphs: [
            'La confianza pública en la agronomía descansa sobre la honestidad de los datos. La mala conducta científica se resume en la sigla FFP: Fabricación (inventar lecturas de campo que nunca existieron), Falsificación (borrar repeticiones incómodas para forzar p < 0.05) y Plagio (presentar palabras, tablas o ideas ajenas como propias).',
            'El plagio adopta varias formas: plagio directo (copiar sin comillas ni cita), plagio mosaico o patchwriting (sustituir palabras por sinónimos conservando la misma estructura), autoplagio (reutilizar entregas previas como inéditas) y citas ficticias generadas sin verificación. Regla innegociable: nunca cites un artículo que no hayas leído y verificado personalmente.'
          ]
        },
        {
          heading: '2. Protocolo de cuatro pasos para el parafraseo técnico legítimo',
          paragraphs: [
            'Parafrasear en ciencias no significa reemplazar cuatro palabras con un diccionario de sinónimos, sino integrar el hallazgo a tu propia línea argumentativa. El protocolo seguro consta de cuatro pasos: 1) leer hasta comprender el mecanismo y los datos; 2) apartar la vista de la fuente y anotar solo conceptos o cifras clave; 3) redactar con sintaxis propia; y 4) cotejar la fidelidad técnica agregando siempre la cita (Autor, Año).',
            'Si un término técnico carece de sinónimo exacto (por ejemplo, Spodoptera frugiperda, pH, nitrificación o punto de marchitez permanente), debe conservarse intacto mientras se transforma por completo la arquitectura sintáctica de la oración.'
          ],
          highlight:
            'Mito peligroso que debes desterrar: "si lo escribo con mis propias palabras ya no necesito citar". Falso: la paráfrasis respeta el texto, pero la idea y los datos siguen perteneciendo al autor original y SIEMPRE llevan cita.'
        },
        {
          heading: '3. Flujo con Zotero/Mendeley y lectura crítica del índice de similitud',
          paragraphs: [
            'Los gestores bibliográficos como Zotero (software libre) y Mendeley ahorran horas de trabajo en tesis: permiten importar artículos con un clic mediante su DOI, crear colecciones por capítulo e insertar citas sincronizadas en Word, LibreOffice o Google Docs cambiando entre APA 7 e IICA con un clic mediante estilos CSL.',
            'Sin embargo, los metadatos descargados suelen traer títulos en MAYÚSCULAS, pérdida de cursivas en nombres científicos o falta de DOI, por lo que requieren auditoría manual. De igual modo, al leer un reporte de similitud (Turnitin, Compilatio), excluye referencias y citas entrecomilladas válidas y revisa cada bloque continuo: incluso un 7 % global es plagio si contiene un párrafo entero copiado sin cita.'
          ]
        }
      ],
      referenceTable: {
        title: 'Diagnóstico de malas prácticas frente a prácticas íntegras',
        headers: ['Práctica observada', 'Clasificación ética', 'Por qué falla', 'Conducta íntegra correcta'],
        rows: [
          ['Copiar párrafo sin comillas ni cita', 'Plagio directo', 'Apropiación literal de texto', 'Parafrasear o entrecomillar con (p. X)'],
          ['Cambiar sinónimos sin citar', 'Plagio mosaico', 'Misma estructura y sin crédito', 'Aplicar protocolo de 4 pasos + cita'],
          ['Borrar datos para lograr p < 0.05', 'Falsificación', 'Distorsiona la evidencia real', 'Reportar todos los datos y analizar outliers'],
          ['Citar un texto no leído', 'Cita secundaria falsa', 'Propaga errores sin verificar', 'Consultar original o usar "como se citó en"'],
          ['Dejar metadatos sin revisar', 'Descuido editorial', 'Errores de cursiva, tilde y DOI', 'Auditar cada entrada en Zotero/Mendeley']
        ]
      },
      formulas: [
        {
          label: 'Índice de Similitud Textual',
          expression: 'Similitud (%) = (Palabras coincidentes ÷ Total palabras evaluadas) × 100',
          note: 'Se evalúa tras excluir Referencias y citas entrecomilladas válidas; referencia universitaria usual < 15 %.'
        },
        {
          label: 'Ecuación del Parafraseo Legítimo',
          expression: 'Paráfrasis válida = Comprensión + Sintaxis propia + Fidelidad + Cita',
          note: 'Sin sintaxis propia hay plagio mosaico; sin cita existe apropiación indebida de ideas.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Dado el texto original de Pérez y Morales (2023): "Las larvas de primeros instares de Spodoptera frugiperda raspan la epidermis foliar del maíz dejando ventanas translúcidas, pero desde el cuarto instar penetran el cogollo y reducen significativamente la eficacia de los insecticidas de contacto", identifica por qué un cambio de sinónimos falla y redacta una paráfrasis legítima.',
          steps: [
            'Detecta el plagio mosaico: "Los gusanos pequeños de Spodoptera frugiperda rasguñan la hoja del maíz dejando ventanitas transparentes, pero desde el cuarto estadio entran al cogollo y bajan la eficiencia de los insecticidas de contacto" (copia la sintaxis exacta y omite la cita).',
            'Extrae únicamente las ideas clave cerrando la fuente: raspado temprano en hoja, refugio en cogollo en cuarto instar, caída de eficacia de insecticidas de contacto.',
            'Reconstruye con estructura sintáctica propia enfocada a manejo: invierte el orden empezando por la implicación de control químico.',
            'Verifica la fidelidad científica y coloca la cita parentética obligatoria al final de la oración.'
          ],
          answer:
            '"El control químico por contacto contra Spodoptera frugiperda en maíz pierde efectividad cuando las larvas alcanzan el cuarto instar y se refugian en el cogollo, por lo que el monitoreo debe detectar el raspado foliar inicial (Pérez y Morales, 2023)."'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Un anteproyecto de tesis de 2,000 palabras totales (1,820 en el cuerpo y 180 en Referencias) arroja un reporte bruto de 320 palabras coincidentes. Al excluir las 180 palabras de Referencias quedan 140 coincidencias en el cuerpo: 85 son términos técnicos dispersos y 55 forman un párrafo continuo copiado de un boletín sin comillas ni cita. Emite el dictamen ético.',
          steps: [
            'Calcula la similitud bruta: (320 ÷ 2,000) × 100 = 16.0 %.',
            'Calcula la similitud filtrada en el cuerpo: (140 ÷ 1,820) × 100 = 7.69 % ≈ 7.7 %.',
            'Interpreta la auditoría humana: aunque 7.7 % está muy por debajo del umbral referencial de 15 %, las 55 palabras continuas sin comillas ni cita constituyen plagio directo localizado.',
            'Define la acción correctiva: parafrasear por completo ese bloque con el protocolo de 4 pasos y agregar la cita correspondiente.'
          ],
          answer: 'Similitud filtrada = 7.7 %, pero SÍ hay plagio localizado (bloque de 55 palabras) que debe reescribirse y citarse'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Creer que obtener menos de 10 % en un programa detector de similitud certifica automáticamente ausencia de plagio.',
          correction: 'Un solo párrafo continuo de 50 o 60 palabras copiado sin comillas ni cita es plagio aunque el porcentaje global parezca bajo.'
        },
        {
          mistake: 'Asumir que las referencias generadas automáticamente por Zotero, Mendeley o Google Scholar salen libres de errores.',
          correction: 'Los importadores automáticos omiten cursivas en nombres científicos y a veces truncan autores o DOIs; revisa siempre cada entrada.'
        }
      ],
      agronomyConnection:
        'Resguarda la validez ética y legal de anteproyectos, tesis y auditorías técnicas en Seminario de Tesis I, Seminario de Tesis II y Sistemas de Certificación Agrícola e Industrial.',
      masteryChecklist: [
        'Diferencio fabricación, falsificación, plagio directo, plagio mosaico y citas ficticias.',
        'Aplico el protocolo de cuatro pasos para parafrasear textos técnicos siempre acompañados de cita.',
        'Audito metadatos en Zotero o Mendeley e interpreto reportes de similitud con criterio humano.'
      ],
      practiceChecks: [
        {
          id: 'com-m5-c1',
          question: 'Un estudiante copia un párrafo de un artículo sobre café, reemplaza cinco palabras por sinónimos manteniendo la misma estructura sintáctica y no incluye cita. ¿Qué falta cometió?',
          options: [
            'Plagio mosaico (patchwriting) y omisión de atribución de la fuente.',
            'Parafraseo técnico legítimo porque cambió varias palabras del original.',
            'Fabricación de datos experimentales en campo.',
            'Uso correcto de cita en bloque según APA 7.ª edición.'
          ],
          correctIndex: 0,
          explanation:
            'La opción A es correcta: cambiar sinónimos conservando la estructura ajena es plagio mosaico, y omitir la cita agrava la apropiación indebida de la idea original.'
        },
        {
          id: 'com-m5-c2',
          question: 'Un borrador de tesis obtiene 8 % de similitud tras excluir la bibliografía, pero al revisar el reporte aparece un párrafo completo de 65 palabras idéntico a un manual de la FAO sin comillas ni cita. ¿Cuál interpretación es correcta?',
          options: [
            'No existe problema porque cualquier valor por debajo del 15 % aprueba automáticamente.',
            'Basta con borrar el manual de la lista de Referencias para eliminar la coincidencia.',
            'Es aceptable porque los documentos de la FAO son de acceso público y no requieren cita.',
            'Existe plagio localizado pese al 8 % global; el párrafo debe parafrasearse íntegramente o entrecomillarse e incluir la cita.'
          ],
          correctIndex: 3,
          explanation:
            'La opción D es correcta: el índice de similitud es solo diagnóstico; un bloque continuo copiado sin comillas ni atribución constituye plagio sin importar cuán bajo sea el porcentaje global ni que la fuente sea de acceso abierto.'
        }
      ]
    },
    {
      id: 'com-m6',
      number: 6,
      level: 'Avanzado',
      readingTime: '22 min',
      accentHue: '#235c3f',
      title: 'Tablas, Figuras Científicas, Sistema Internacional y Estadística',
      subtitle:
        'Cómo presentar medias, desviación estándar, error estándar, CV %, barras de error y separación de medias con rigor.',
      objectives: [
        'Diseñar tablas y figuras científicas autoexplicativas distinguiendo las reglas de título y notas en APA 7 frente a IICA-CATIE.',
        'Aplicar los símbolos, espaciado y conversiones exactas del Sistema Internacional (SI) desde unidades de campo guatemaltecas (qq/mz).',
        'Calcular e interpretar media (x̄), desviación estándar (s), error estándar (EE), coeficiente de variación (CV %) y letras de Tukey.'
      ],
      fieldHook:
        'Un reporte de ensayo de maíz en Chimaltenango con una tabla saturada de líneas verticales, unidades mal escritas ("115 qqs./mz.") y barras sin error ni letras de Tukey impide saber si el fertilizante superó realmente al testigo o si la diferencia fue simple variación del terreno.',
      keyTerms: [
        {
          term: 'Tabla Autoexplicativa',
          definition:
            'Cuadro científico limpio (solo líneas horizontales, unidades en encabezados, decimales uniformes y notas al pie) comprensible sin releer el texto.'
        },
        {
          term: 'Coeficiente de Variación (CV %)',
          definition:
            'Medida adimensional de dispersión relativa (s ÷ x̄ × 100); en ensayos agrícolas de campo, un CV < 15 % refleja buena uniformidad experimental.'
        },
        {
          term: 'Error Estándar (EE)',
          definition:
            'Precisión de la media muestral (s ÷ √n) usada con frecuencia en barras de error; siempre debe declararse en la nota si se grafica ± EE o ± DE.'
        },
        {
          term: 'Letras de Tukey / Duncan',
          definition:
            'Letras minúsculas (a, b, c) junto a cada media; tratamientos que comparten al menos una misma letra NO difieren significativamente (α = 0.05).'
        }
      ],
      sections: [
        {
          heading: '1. Tablas y figuras científicas: precisión entre APA 7 e IICA-CATIE',
          paragraphs: [
            'Para presentar resultados sin errores normativos debes dominar una distinción clave. En APA 7.ª edición, tanto en Tablas como en Figuras el número en negrita (Tabla 1, Figura 1) y el título descriptivo en cursiva se ubican ARRIBA del elemento, mientras que las notas explicativas (Nota.) van DEBAJO. En contraste, la convención agronómica clásica (IICA-CATIE y revistas tradicionales como Crop Science) coloca el título de la tabla ARRIBA y el pie descriptivo de la figura DEBAJO.',
            'En ambos sistemas rigen reglas universales de diseño limpio: las tablas llevan únicamente tres líneas horizontales (superior, bajo encabezados e inferior) y cero líneas verticales; los gráficos de barras con error comparan tratamientos categóricos, las líneas o dispersión XY muestran dosis continuas o tiempo, y nunca se duplican exactamente los mismos datos en tabla y figura.'
          ],
          highlight:
            'Precisión normativa: en APA 7.ª edición tanto Tablas como Figuras llevan número en negrita y título en cursiva ARRIBA y notas DEBAJO; en la convención IICA-CATIE, las tablas llevan título arriba y las figuras pie descriptivo debajo.'
        },
        {
          heading: '2. Sistema Internacional de Unidades (SI) y equivalencias de Guatemala',
          paragraphs: [
            'Las revistas científicas y tesis exigen rigor absoluto en el Sistema Internacional (SI). Los símbolos son invariables: nunca llevan plural ni punto final (kg, ha, m, L, s, °C; jamás "kgs.", "has.", "mts." ni "lts."). Siempre se deja un espacio entre número y unidad (120 kg ha⁻¹, 25 °C) y se evita usar doble barra oblicua (escribe kg ha⁻¹ año⁻¹, nunca kg/ha/año).',
            'En Guatemala los productores reportan cosechas en quintales por manzana (qq/mz). Para publicar en el SI aplica el estándar operativo oficial (1 qq = 45.36 kg y 1 mz = 7,000 m² = 0.70 ha): así, 1 qq/mz equivale exactamente a 64.80 kg ha⁻¹ (0.0648 t ha⁻¹), y 1 t ha⁻¹ equivale a 15.432 qq/mz.'
          ]
        },
        {
          heading: '3. Tendencia central, dispersión, CV % y separación de medias',
          paragraphs: [
            'Reportar una media aislada sin medida de dispersión carece de valor científico. La desviación estándar (s o DE) describe cuánto varían los datos individuales alrededor del promedio, mientras que el error estándar (EE = s ÷ √n) cuantifica la precisión con que la media muestral estima la media poblacional. En gráficas, toda barra de error debe aclarar en la nota si representa ± DE, ± EE o IC 95 % y el valor de n.',
            'El Coeficiente de Variación (CV %) permite comparar la uniformidad entre ensayos con distintas escalas: en parcelas de campo agrícola un CV < 15 % refleja buena uniformidad experimental (valores > 25–30 % sugieren alta heterogeneidad de suelo o fallas de manejo). En separación de medias (Tukey α = 0.05), si T1 lleva letra "a", T2 lleva "ab" y T3 lleva "b", T1 supera a T3, pero T2 no difiere significativamente de ninguno de los dos.'
          ]
        }
      ],
      referenceTable: {
        title: 'Guía de selección visual y normas de resultados científicos',
        headers: ['Elemento visual', 'Cuándo utilizarlo', 'Título (APA 7 vs. IICA)', 'Requisitos clave'],
        rows: [
          ['Tabla científica', 'Valores exactos y múltiples variables', 'Arriba en ambos estilos', 'Solo 3 líneas horizontales, unidades SI'],
          ['Barras con error', 'Comparar tratamientos categóricos', 'APA 7 arriba / IICA abajo', 'Eje Y en cero, ± EE/DE y letras Tukey'],
          ['Líneas / dispersión XY', 'Dosis continuas o curvas en el tiempo', 'APA 7 arriba / IICA abajo', 'Ejes con unidades SI y R² si hay ajuste'],
          ['Boxplot (caja)', 'Distribución, mediana y atípicos', 'APA 7 arriba / IICA abajo', 'Indicar n, cuartiles y valores extremos'],
          ['Fotografía / mapa', 'Síntomas foliares o croquis de finca', 'APA 7 arriba / IICA abajo', 'Escala métrica, norte y buena nitidez']
        ]
      },
      formulas: [
        {
          label: 'Desviación Estándar Muestral (s)',
          expression: 's = √[ Σ(xᵢ − x̄)² ÷ (n − 1) ]',
          note: 'Cuantifica la dispersión de las repeticiones individuales alrededor de la media en las mismas unidades.'
        },
        {
          label: 'Error Estándar de la Media (EE)',
          expression: 'EE = s ÷ √n',
          note: 'Expresa la incertidumbre de la media muestral; indispensable declarar ± EE o ± DE en toda figura.'
        },
        {
          label: 'Coeficiente de Variación (CV %)',
          expression: 'CV (%) = (s ÷ x̄) × 100',
          note: 'En ensayos de campo agronómicos, CV < 15 % indica buena uniformidad experimental.'
        }
      ],
      workedExamples: [
        {
          level: 'Intermedio',
          problem:
            'En un ensayo de fertilización en maíz en Chimaltenango, el tratamiento T2 (n = 4 repeticiones) rindió 6.2, 6.6, 6.4 y 6.8 t ha⁻¹. Calcula x̄, s, EE, CV % y redacta el dato listo para tabla científica.',
          steps: [
            'Calcula la media: x̄ = (6.2 + 6.6 + 6.4 + 6.8) ÷ 4 = 26.0 ÷ 4 = 6.50 t ha⁻¹.',
            'Suma los cuadrados de las desviaciones: (−0.30)² + (0.10)² + (−0.10)² + (0.30)² = 0.09 + 0.01 + 0.01 + 0.09 = 0.20.',
            'Calcula varianza y desviación estándar muestral: s² = 0.20 ÷ (4 − 1) = 0.0667 → s = √0.0667 = 0.2582 ≈ 0.26 t ha⁻¹.',
            'Calcula EE y CV %: EE = 0.2582 ÷ √4 = 0.1291 ≈ 0.13 t ha⁻¹; CV = (0.2582 ÷ 6.50) × 100 = 3.97 % ≈ 4.0 % (< 15 %, excelente uniformidad).'
          ],
          answer: '6.50 ± 0.13 a t ha⁻¹ (Nota: Media ± EE, n = 4; Tukey α = 0.05; CV = 4.0 %)'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Un informe de campo en Jutiapa reporta un rendimiento de frijol negro como "28 qqs./mz.". Corrige la notación y conviértelo a unidades del SI (kg ha⁻¹ y t ha⁻¹) usando 1 qq = 45.36 kg y 1 mz = 0.70 ha.',
          steps: [
            'Identifica los errores de notación: los símbolos de unidades nunca llevan plural ("s") ni punto abreviativo (".").',
            'Convierte los 28 qq a kilogramos por manzana: 28 × 45.36 kg = 1,270.08 kg en 0.70 ha.',
            'Divide entre 0.70 ha para pasar a hectárea: 1,270.08 ÷ 0.70 = 1,814.4 kg ha⁻¹.',
            'Expresa en toneladas por hectárea dividiendo entre 1,000: 1,814.4 ÷ 1,000 = 1.81 t ha⁻¹.'
          ],
          answer: '1,814 kg ha⁻¹ (o 1.81 t ha⁻¹), con símbolos SI limpios sin plural ni punto'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Graficar barras de error sin aclarar en la nota si representan ± DE, ± EE o IC 95 %, o repetir los mismos valores en tabla y gráfico.',
          correction: 'Declara explícitamente qué representan las barras de error junto con n, y elige tabla O figura para cada conjunto de datos.'
        },
        {
          mistake: 'Escribir símbolos con plural o punto ("kgs.", "has.", "lts.") o concluir que medias con letras "ab" y "b" difieren significativamente.',
          correction: 'Los símbolos SI son invariables sin punto; dos tratamientos que comparten la letra "b" ("ab" y "b") NO presentan diferencia estadística significativa.'
        }
      ],
      agronomyConnection:
        'Se articula directamente con Estadística para la Toma de Decisiones, Diseños Experimentales para la Agricultura, Fertilidad de Suelos y Nutrición Vegetal y Seminario de Tesis II.',
      masteryChecklist: [
        'Formato tablas y figuras respetando la ubicación exacta de títulos y notas en APA 7 frente a IICA-CATIE.',
        'Expreso resultados en unidades limpias del SI convirtiendo correctamente desde qq/mz.',
        'Calculo e interpreto media, s, EE, CV % (< 15 %) y letras de separación de medias Tukey.'
      ],
      practiceChecks: [
        {
          id: 'com-m6-c1',
          question: '¿Cómo se ubican correctamente el número, el título y las notas de una Figura científica según APA 7.ª edición frente a la convención agronómica clásica IICA-CATIE?',
          options: [
            'En ambos sistemas el título de la figura va siempre debajo y nunca se incluyen notas explicativas.',
            'En APA 7 número en negrita y título en cursiva van ARRIBA y las notas DEBAJO; en la convención IICA-CATIE el pie descriptivo de la figura va DEBAJO.',
            'En APA 7 el título de la tabla va debajo y el de la figura arriba.',
            'En APA 7 se exigen líneas verticales en todas las columnas y unidades con punto abreviativo.'
          ],
          correctIndex: 1,
          explanation:
            'La opción B es correcta: APA 7.ª edición unificó tablas y figuras colocando número en negrita y título en cursiva arriba (notas abajo), mientras la tradición IICA-CATIE coloca el pie descriptivo debajo de las figuras.'
        },
        {
          id: 'com-m6-c2',
          question: 'En un ensayo de maíz con n = 4 repeticiones, el tratamiento T1 obtuvo x̄ = 8.00 t ha⁻¹ y s = 0.80 t ha⁻¹ (letra Tukey "a"), T2 obtuvo "ab" y T3 obtuvo "b". ¿Qué valores de EE y CV % corresponden a T1 y qué indica la prueba de Tukey?',
          options: [
            'EE = 0.80 t ha⁻¹, CV = 20.0 %; T1 y T2 difieren significativamente.',
            'EE = 0.20 t ha⁻¹, CV = 5.0 %; ningún tratamiento difiere entre sí.',
            'EE = 0.40 t ha⁻¹, CV = 10.0 % (buena uniformidad < 15 %); T1 supera a T3, pero T2 no difiere de T1 ni de T3.',
            'EE = 0.40 t ha⁻¹, CV = 10.0 %; los tres tratamientos son estadísticamente distintos entre sí.'
          ],
          correctIndex: 2,
          explanation:
            'La opción C es correcta: EE = 0.80 ÷ √4 = 0.40 t ha⁻¹; CV = (0.80 ÷ 8.00) × 100 = 10.0 % (< 15 %); como T2 ("ab") comparte letras con T1 ("a") y T3 ("b"), solo T1 y T3 difieren significativamente.'
        }
      ]
    },
    {
      id: 'com-m7',
      number: 7,
      level: 'Profundización',
      readingTime: '21 min',
      accentHue: '#4a3269',
      title: 'Revisión por Pares, Respuesta a Revisores y Protocolos de Tesis',
      subtitle:
        'Del anteproyecto de tesis al arbitraje editorial: cómo gestionar dictámenes y redactar informes técnicos decisivos.',
      objectives: [
        'Distinguir las modalidades de revisión por pares (doble ciego, ciego simple y abierta) y los tipos de dictámenes editoriales.',
        'Redactar cartas de respuesta a revisores punto por punto con trazabilidad exacta de cambios y argumentación basada en evidencia.',
        'Estructurar protocolos de investigación en tiempo futuro e informes técnicos ejecutivos orientados a decisiones en finca.'
      ],
      fieldHook:
        'Recibir un dictamen editorial con 14 comentarios de dos revisores anónimos sobre tu manuscrito de papa en Tecpán no es un fracaso: una "revisión mayor" es una invitación concreta a publicar si respondes punto por punto con serenidad, evidencia estadística y mejoras verificables.',
      keyTerms: [
        {
          term: 'Revisión por Pares',
          definition:
            'Evaluación crítica e independiente de un manuscrito realizada por especialistas del área para validar su rigor antes de publicarlo.'
        },
        {
          term: 'Arbitraje Doble Ciego',
          definition:
            'Modalidad donde ni autores ni revisores conocen la identidad de la otra parte, reduciendo sesgos de prestigio, institución o país.'
        },
        {
          term: 'Carta a Revisores (Rebuttal)',
          definition:
            'Documento estructurado punto por punto que explica cómo se atendió cada observación o justifica técnicamente una discrepancia.'
        },
        {
          term: 'Protocolo de Investigación',
          definition:
            'Plan formal redactado en tiempo futuro que define problema, hipótesis (H₀/H₁), objetivos medibles, diseño, cronograma y presupuesto.'
        }
      ],
      sections: [
        {
          heading: '1. El proceso de revisión por pares y tipos de dictámenes',
          paragraphs: [
            'Cuando sometes un artículo a una revista indexada, primero pasa por una revisión de escritorio (desk check) del editor para verificar alcance, formato y originalidad. Si supera ese filtro, se envía a dos o tres pares evaluadores bajo modalidad doble ciego (la más común en agronomía latinoamericana), ciego simple (el revisor conoce al autor, pero no viceversa) o revisión abierta.',
            'El dictamen editorial adopta cuatro formas: aceptado sin cambios (muy poco frecuente en primera ronda), revisiones menores, revisión mayor o rechazo. Desconfía siempre de revistas depredadoras que prometen aceptar cualquier texto en 48 horas a cambio de cuotas sin arbitraje científico real.'
          ]
        },
        {
          heading: '2. Técnica profesional para la carta de respuesta a revisores',
          paragraphs: [
            'La carta de respuesta (rebuttal) debe atender el 100 % de las observaciones numeradas sin omitir ninguna. La estructura más eficaz presenta tres bloques por cada punto: 1) Comentario literal del revisor; 2) Respuesta agradecida y directa; y 3) Cambio exacto efectuado indicando página y líneas en la versión con control de cambios.',
            'Si discrepas de una sugerencia porque el revisor desconoce una condición local de campo (por ejemplo, pendiente del terreno o ventana de lluvia), responde con respeto profesional y evidencia matemática o citas sólidas, evitando siempre el tono defensivo o personal.'
          ],
          highlight:
            'Un dictamen de "revisión mayor" no es un rechazo: en revistas agronómicas arbitradas, la gran mayoría de los artículos publicados atravesaron al menos una ronda de mejoras sustanciales.'
        },
        {
          heading: '3. Del protocolo de investigación al informe técnico ejecutivo',
          paragraphs: [
            'A diferencia del artículo IMRyD (redactado en pasado porque ya se ejecutó), el protocolo o anteproyecto de tesis se redacta en tiempo futuro ("se evaluarán cuatro dosis...", "se aplicará un DBCA..."). Incluye planteamiento del problema, hipótesis estadística nula (H₀) y alternativa (H₁), objetivos específicos con verbos medibles, metodología, cronograma de Gantt y presupuesto.',
            'En el ámbito empresarial agrícola, el informe técnico ejecutivo invierte la pirámide académica: abre con un Resumen Ejecutivo de una página que entrega de inmediato el diagnóstico, la recomendación operativa, el costo estimado y el impacto esperado para el gerente o propietario de finca.'
          ]
        }
      ],
      referenceTable: {
        title: 'Modalidades de revisión por pares y dictámenes editoriales',
        headers: ['Categoría', 'Cómo opera', 'Ventaja / propósito', 'Acción recomendada'],
        rows: [
          ['Doble ciego', 'Autor y revisor anónimos', 'Minimiza sesgos personales', 'Anonimizar manuscrito y metadatos'],
          ['Ciego simple', 'Solo revisor es anónimo', 'Evaluación franca de trayectoria', 'Cuidar claridad metodológica'],
          ['Revisión abierta', 'Identidades visibles', 'Máxima transparencia crítica', 'Documentar datos abiertos y código'],
          ['Revisión mayor', 'Cambios de fondo pedidos', 'Oportunidad real de publicar', 'Atender 100 % con tabla de cambios'],
          ['Desk Reject', 'Rechazo inicial del editor', 'Ahorra meses de espera', 'Ajustar alcance/formato y reenviar']
        ]
      },
      formulas: [
        {
          label: 'Tasa de Aceptación Editorial',
          expression: 'Tasa (%) = (Manuscritos aceptados ÷ Manuscritos recibidos) × 100',
          note: 'Revistas arbitradas serias suelen aceptar entre 15 % y 40 %; aceptar 100 % en días es alerta depredadora.'
        },
        {
          label: 'Cobertura de Respuesta a Revisores',
          expression: '% Atendido = (Observaciones resueltas o justificadas ÷ Total) × 100',
          note: 'Meta obligatoria antes de reenviar el manuscrito revisado: exactamente 100 %.'
        },
        {
          label: 'Fórmula de Objetivo Específico',
          expression: 'Verbo medible + Variable respuesta + Factor + Especie y contexto',
          note: 'Usa verbos verificables (evaluar, cuantificar, comparar); evita "conocer", "entender" o "ver".'
        }
      ],
      workedExamples: [
        {
          level: 'Intermedio',
          problem:
            'Redacta respuestas profesionales punto por punto a dos observaciones de un revisor sobre un ensayo de papa (Solanum tuberosum) en Sacatepéquez: (1) "Falta reportar el pH inicial del suelo y el CV % del rendimiento"; (2) "¿Por qué usaron DBCA en lugar de un DCA?".',
          steps: [
            'Observación 1 (aceptada): agradece el aporte y agrega en Materiales y Métodos (p. 4, líneas 18–19) "pH 5.9 en agua 1:2" y en Tabla 2 (p. 7) "CV = 8.4 %".',
            'Observación 2 (discrepancia técnica cortés): agradece la consulta sin tono defensivo y sustenta el diseño con evidencia física del terreno.',
            'Explica que la parcela presentaba una pendiente uniforme de 12 % que generaba gradiente de humedad y fertilidad, por lo cual el bloqueo perpendicular en DBCA redujo el error experimental; indica que esta justificación se incorporó en p. 5, líneas 4–8.',
            'Verifica cobertura final: 2 de 2 observaciones respondidas con trazabilidad de página y línea = 100 %.'
          ],
          answer: 'Cobertura del 100 % con modificaciones exactas (p. 4 y 7) y justificación técnica del DBCA (p. 5)'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Reformula este objetivo deficiente de protocolo ("Conocer el comportamiento de la fertilización fosfatada en papa") en un objetivo medible y redacta las hipótesis estadísticas H₀ y H₁.',
          steps: [
            'Reemplaza el verbo no medible "conocer" por un verbo operativo verificable ("Evaluar" o "Cuantificar").',
            'Especifica factor (cuatro dosis: 0, 60, 120 y 180 kg P₂O₅ ha⁻¹), variables respuesta (rendimiento comercial en t ha⁻¹ y % de primera calidad), especie (Solanum tuberosum L. cv. Loman) y sitio (Tecpán, Chimaltenango).',
            'Formula la hipótesis nula H₀: las medias de rendimiento comercial no difieren entre las cuatro dosis (μ₁ = μ₂ = μ₃ = μ₄).',
            'Formula la hipótesis alternativa H₁: al menos una dosis de fósforo produce un rendimiento comercial medio significativamente distinto.'
          ],
          answer:
            'Objetivo: "Evaluar el efecto de 0, 60, 120 y 180 kg P₂O₅ ha⁻¹ sobre el rendimiento comercial (t ha⁻¹) de Solanum tuberosum L. en Tecpán" | H₀: μ₁ = μ₂ = μ₃ = μ₄; H₁: al menos una media difiere'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Responder a los revisores a la defensiva o ignorar comentarios exigentes esperando que el editor no los verifique.',
          correction: 'Responde con cortesía y datos el 100 % de las observaciones; el editor contrasta cada comentario antes de aprobar la publicación.'
        },
        {
          mistake: 'Redactar el protocolo de tesis en tiempo pasado o formular objetivos con verbos vagos como "conocer", "aprender" o "ver".',
          correction: 'El protocolo se redacta en futuro con verbos observables y medibles (determinar, cuantificar, comparar, evaluar).'
        }
      ],
      agronomyConnection:
        'Prepara directamente el anteproyecto de Seminario de Tesis I, la redacción final de Seminario de Tesis II y consultorías técnicas en Formulación y Evaluación de Proyectos Agrícolas y Administración Agrícola.',
      masteryChecklist: [
        'Distingo modalidades de arbitraje por pares y reconozco señales de alerta de revistas depredadoras.',
        'Redacto cartas de respuesta a revisores atendiendo el 100 % de observaciones con trazabilidad exacta.',
        'Estructuro protocolos de investigación en tiempo futuro con objetivos medibles e hipótesis claras.'
      ],
      practiceChecks: [
        {
          id: 'com-m7-c1',
          question: 'Tu manuscrito agronómico recibe un dictamen de "revisión mayor" tras arbitraje doble ciego con 12 observaciones. ¿Cuál es el proceder científico correcto?',
          options: [
            'Retirar de inmediato el artículo porque "revisión mayor" equivale a un rechazo definitivo.',
            'Corregir solo las cinco observaciones más fáciles y omitir las demás en la carta de respuesta.',
            'Enviar el mismo archivo sin cambios a otra revista sin revisar las críticas metodológicas.',
            'Atender el 100 % de las 12 observaciones con tono profesional, indicando página y línea de cada mejora o justificando con evidencia cualquier discrepancia.'
          ],
          correctIndex: 3,
          explanation:
            'La opción D es correcta: una revisión mayor es una oportunidad real de publicación que exige responder el 100 % de las observaciones punto por punto con trazabilidad y respeto técnico.'
        },
        {
          id: 'com-m7-c2',
          question: '¿Cuál de los siguientes enunciados corresponde a un objetivo específico bien formulado para un protocolo (anteproyecto) de tesis en agronomía?',
          options: [
            'Comparar el rendimiento comercial (t ha⁻¹) de cuatro híbridos de Solanum lycopersicum L. bajo riego por goteo en Chimaltenango.',
            'Conocer de forma general cómo crecen los tomates en la zona del altiplano central.',
            'Se midió y comprobó que el híbrido A superó al testigo en la cosecha del semestre pasado.',
            'Ver si el riego por goteo ayuda a que los agricultores tengan mejores cultivos.'
          ],
          correctIndex: 0,
          explanation:
            'La opción A es correcta: emplea un verbo infinitivo medible ("Comparar"), define variable respuesta con unidad SI, factor evaluado, especie binomial y contexto geográfico.'
        }
      ]
    },
    {
      id: 'com-m8',
      number: 8,
      level: 'Dominio',
      readingTime: '21 min',
      accentHue: '#1d523a',
      title: 'Comunicación Oral, Defensa de Tesis, Póster y Extensión Rural',
      subtitle:
        'Cómo sintetizar diapositivas, dominar el reloj, defender hallazgos ante jurado y transferir ciencia en el campo.',
      objectives: [
        'Planificar el ritmo de diapositivas, la distribución temporal y el diseño visual limpio de una defensa de tesis o póster científico.',
        'Aplicar el protocolo EPRA y diapositivas de respaldo (backup slides) para responder con solvencia a las preguntas del jurado.',
        'Traducir resultados experimentales del lenguaje académico (SI) al lenguaje práctico de extensión rural (qq/mz) con exactitud.'
      ],
      fieldHook:
        'En tu examen privado de tesis cuentas con 20 minutos exactos para convencer a tres examinadores sobre un año de ensayos; una semana después debes explicar esos mismos resultados en un día de campo en Sololá a 35 productores que quieren saber cuántos quintales extra cosecharán por manzana.',
      keyTerms: [
        {
          term: 'Ritmo de Diapositivas',
          definition:
            'Proporción óptima de 1 lámina visual limpia por cada 1.0 a 1.5 minutos de exposición, evitando lectura apresurada o sobrecarga.'
        },
        {
          term: 'Póster Científico',
          definition:
            'Síntesis visual de gran formato en columnas para congresos, con balance aproximado 40 % gráficos, 35 % blanco y 25 % texto (300–500 palabras).'
        },
        {
          term: 'Diapositivas de Respaldo',
          definition:
            'Láminas técnicas ocultas tras el cierre (cuadros ANOVA, análisis de suelo, costos detallados) listas para responder preguntas profundas.'
        },
        {
          term: 'Protocolo EPRA',
          definition:
            'Secuencia ordenada ante preguntas del jurado: Escuchar sin interrumpir, Parafrasear/precisar, Responder con evidencia y Ampliar o acotar límites.'
        }
      ],
      sections: [
        {
          heading: '1. Arquitectura temporal y síntesis visual de una defensa de tesis',
          paragraphs: [
            'El error más común en una defensa universitaria es gastar la mitad del reloj en antecedentes generales y apresurar los resultados en dos minutos. Una distribución profesional asigna 15 % a Portada y Objetivos, 20 % a Materiales y Métodos, 45 % a Resultados y Discusión, 15 % a Conclusiones y Recomendaciones, y 5 % al cierre.',
            'En diseño visual aplica la regla de una idea central por lámina, máximo 35 a 40 palabras (criterio 6×6), tipografía legible (≥ 24 pt en cuerpo y ≥ 32 pt en títulos), alto contraste y gráficas limpias en vez de tablas diminutas. Ensaya en voz alta con cronómetro a un ritmo claro de 130 a 150 palabras por minuto.'
          ],
          highlight:
            'En una defensa de tesis, casi la mitad del tiempo (45 %) pertenece a tus Resultados y Discusión: el jurado ya leyó el documento, pero quiere comprobar que dominas tus datos, tu estadística y sus implicaciones agronómicas.'
        },
        {
          heading: '2. Póster científico y gestión serena de preguntas del jurado (EPRA)',
          paragraphs: [
            'Un póster científico para congresos agronómicos no es un artículo pegado en una lona: debe leerse a 1.5 o 2 metros de distancia, organizar la lectura en columnas claras con 300 a 500 palabras totales, destacar gráficos con barras de error e incluir un código QR al informe completo o contacto académico.',
            'Al concluir tu defensa oral, aplica el protocolo EPRA frente a cada pregunta: Escucha completo sin interrumpir, Parafrasea si conviene confirmar el foco, Responde directamente apoyándote en tus datos o backup slides (cuadro ANOVA, costos, pH del suelo) y Amplía brevemente o reconoce con honestidad una limitación del ensayo. Jamás inventes una cifra ante el jurado.'
          ]
        },
        {
          heading: '3. Traducción rigurosa hacia extensión rural y días de campo',
          paragraphs: [
            'La investigación agrícola alcanza su propósito pleno cuando llega al productor. Al comunicar hallazgos en un día de campo en Sololá, Chimaltenango o Jutiapa, traduce con exactitud aritmética las toneladas por hectárea (t ha⁻¹) a quintales por manzana (qq/mz) y relaciona el tratamiento ganador con el margen económico real por manzana.',
            'Apóyate en parcelas demostrativas ("ver para creer"), muestras vegetales frescas y hojas técnicas visuales de pasos claros. Divulgar con claridad no significa infantilizar al agricultor ni sacrificar rigor: las dosis, épocas de aplicación y períodos de carencia deben comunicarse con total precisión.'
          ]
        }
      ],
      referenceTable: {
        title: 'Comparativa: Defensa de tesis vs. Póster vs. Día de campo',
        headers: ['Criterio', 'Defensa de tesis', 'Póster científico', 'Extensión / Día de campo'],
        rows: [
          ['Audiencia', 'Jurado examinador', 'Colegas de congreso', 'Productores y cooperativas'],
          ['Tiempo y formato', '15–20 min + preguntas', '3–5 min frente al panel', '30–60 min en parcela viva'],
          ['Unidades clave', 'SI (t ha⁻¹, kg ha⁻¹)', 'SI + gráficas limpias', 'Locales (qq/mz, lb/cuerda, Q)'],
          ['Enfoque central', 'Validez y estadística', 'Hallazgo visual rápido', 'Rentabilidad y paso a paso'],
          ['Apoyo estratégico', 'Backup slides (ANOVA)', 'Código QR y resumen', 'Parcela testigo y hoja visual']
        ]
      },
      formulas: [
        {
          label: 'Número Óptimo de Diapositivas',
          expression: 'N_láminas = Tiempo disponible (min) ÷ 1.25 min/lámina',
          note: 'Rango operativo seguro: entre T ÷ 1.5 y T ÷ 1.0 (para 20 min corresponden 13 a 16 láminas).'
        },
        {
          label: 'Distribución Temporal de Defensa',
          expression: 'T_sección = T_total × (% sección ÷ 100)',
          note: 'Referencia: 15 % Intro/Obj · 20 % M&M · 45 % Resultados/Disc. · 15 % Conclusiones · 5 % Cierre.'
        },
        {
          label: 'Velocidad de Locución Técnica (WPM)',
          expression: 'WPM = Palabras habladas ÷ Minutos de exposición',
          note: 'Velocidad óptima en español científico: 130 a 150 palabras/min con pausas breves al explicar gráficas.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Planifica el tiempo por bloque, la cantidad de diapositivas principales y el ritmo de exposición para una defensa de tesis de exactamente 20 minutos.',
          steps: [
            'Distribuye el tiempo: Portada/Objetivos (15 %) = 3.0 min (2 láminas); Materiales y Métodos (20 %) = 4.0 min (3 láminas).',
            'Asigna el bloque central: Resultados y Discusión (45 %) = 9.0 min (6 láminas); Conclusiones (15 %) = 3.0 min (2 láminas); Cierre (5 %) = 1.0 min (1 lámina).',
            'Verifica la suma temporal: 3.0 + 4.0 + 9.0 + 3.0 + 1.0 = 20.0 min exactos y 14 láminas principales (más 3 backup slides ocultas).',
            'Calcula el ritmo promedio: 20.0 ÷ 14 = 1.43 min/lámina (dentro del rango ideal 1.0–1.5 min/lámina).'
          ],
          answer: '14 láminas principales (1.43 min/lámina), 9.0 min en Resultados/Discusión y 3 backup slides'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Traduce este resultado de un ensayo de maíz en Sololá del formato de tesis al mensaje de día de campo (usa 1 qq = 45.36 kg y 1 mz = 0.70 ha): Testigo = 5.50 t ha⁻¹ frente a fertilización fraccionada T3 = 7.42 ± 0.18 t ha⁻¹ (Tukey α = 0.05, CV = 4.8 %).',
          steps: [
            'Calcula el incremento porcentual: [ (7.42 − 5.50) ÷ 5.50 ] × 100 = (1.92 ÷ 5.50) × 100 = 34.9 %.',
            'Convierte el Testigo a qq/mz: (5,500 × 0.70) ÷ 45.36 = 3,850 ÷ 45.36 = 84.88 ≈ 84.9 qq/mz.',
            'Convierte T3 a qq/mz: (7,420 × 0.70) ÷ 45.36 = 5,194 ÷ 45.36 = 114.51 ≈ 114.5 qq/mz.',
            'Calcula la ganancia neta de campo: 114.5 − 84.9 = 29.6 ≈ 30 qq/mz adicionales con el mismo terreno.'
          ],
          answer:
            '"Fraccionar el nitrógeno en dos aplicaciones subió la cosecha de 84.9 a 114.5 qq/mz: casi 30 quintales extra por manzana (+34.9 %)."'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Dedicar 10 de los 20 minutos a leer la introducción y atravesar las gráficas de Resultados a toda prisa en 90 segundos.',
          correction: 'Aplica la distribución 15–20–45–15–5 % y ensaya tres veces con cronómetro para blindar tus 9 minutos de Resultados y Discusión.'
        },
        {
          mistake: 'Pegar tablas completas de Word en letra de 10 pt sobre la diapositiva y leerlas dando la espalda al jurado.',
          correction: 'Proyecta una gráfica limpia con letra ≥ 24 pt resaltando los tratamientos clave y guarda las tablas extensas en tus backup slides.'
        }
      ],
      agronomyConnection:
        'Culmina la preparación comunicativa para Extensión Rural, Seminario de Tesis II, Comercio Internacional de Productos Agrícolas y congresos técnicos regionales.',
      masteryChecklist: [
        'Distribuyo el tiempo de defensa (15–20–45–15–5 %) con un ritmo limpio de 1.0 a 1.5 minutos por lámina.',
        'Respondo preguntas exigentes del jurado aplicando el protocolo EPRA y utilizando diapositivas de respaldo.',
        'Adapto hallazgos del SI (t ha⁻¹) a unidades locales (qq/mz) con exactitud aritmética para días de campo.'
      ],
      practiceChecks: [
        {
          id: 'com-m8-c1',
          question: 'En una defensa de tesis de 20 minutos diseñada profesionalmente, ¿cuánto tiempo aproximado y cuántas diapositivas principales conviene planificar?',
          options: [
            '12 minutos en antecedentes generales y 40 diapositivas con texto completo para leer en voz alta.',
            '15 minutos en Metodología y 3 diapositivas sin gráficos para evitar preguntas del jurado.',
            'Alrededor de 9 minutos (45 %) para Resultados y Discusión, con un total de 13 a 16 láminas limpias (1.0–1.5 min/lámina).',
            'Solo 2 minutos para Resultados y 10 minutos leyendo la lista completa de referencias APA.'
          ],
          correctIndex: 2,
          explanation:
            'La opción C es correcta: Resultados y Discusión concentran el 45 % del tiempo (9 min en una defensa de 20 min) y el ritmo óptimo de 1.0 a 1.5 min/lámina equivale a 13–16 diapositivas principales.'
        },
        {
          id: 'com-m8-c2',
          question: 'Un miembro del jurado solicita ver el cuadro completo del ANOVA y los costos detallados que resumiste en tu gráfica. ¿Cuál es la mejor estrategia profesional según el protocolo EPRA?',
          options: [
            'Interrumpir al examinador para recordarle que esos datos ya estaban impresos en el documento.',
            'Escuchar completo, confirmar el foco, proyectar tu diapositiva de respaldo (backup slide) con el ANOVA y responder con cifras exactas.',
            'Inventar un valor aproximado de p para no mostrar duda frente al público.',
            'Responder que la estadística detallada no es necesaria en presentaciones orales.'
          ],
          correctIndex: 1,
          explanation:
            'La opción B es correcta: el protocolo EPRA (Escuchar, Parafrasear, Responder con evidencia, Ampliar/acotar) combinado con backup slides demuestra dominio total y serenidad científica.'
        }
      ]
    }
  ],
  approvalExam: [
    {
      id: 'ex-com-1',
      courseName: 'Comunicación Científica',
      question:
        '¿Qué diferencia esencial distingue un artículo de comunicación científica de un boletín de divulgación rural en Guatemala?',
      options: [
        'La divulgación rural puede exagerar dosis y resultados porque no se revisa en campo.',
        'La comunicación científica se dirige a pares con metodología reproducible y sustento estadístico, mientras la divulgación traduce esa evidencia a lenguaje práctico para productores sin distorsionarla.',
        'El artículo científico prohíbe el uso de nombres científicos binomiales y unidades del SI.',
        'Ambos documentos utilizan exactamente el mismo formato IMRyD y las mismas pruebas de ANOVA.'
      ],
      correctIndex: 1,
      explanation:
        'La opción B es correcta: ambos registros comparten el rigor veraz, pero difieren en audiencia, formato y nivel de detalle técnico-estadístico.'
    },
    {
      id: 'ex-com-2',
      courseName: 'Comunicación Científica',
      question:
        '¿Cuál de los siguientes títulos cumple los criterios científicos de concisión (12–15 palabras), precisión y ausencia de frases vacías?',
      options: [
        'Estudio investigativo detallado sobre el efecto de varios tipos de abono orgánico en muchas parcelas de café en el país.',
        'El café y los abonos: análisis muy completo de nuestra experiencia en campo.',
        'Evaluación preliminar del trabajo realizado con fertilizantes en el cultivo tradicional de cafeto durante el ciclo.',
        'Efecto de dosis de compost de pulpa sobre el rendimiento de Coffea arabica L. en Cobán.'
      ],
      correctIndex: 3,
      explanation:
        'La opción D es correcta: tiene 15 palabras exactas, elimina muletillas vacías e integra factor (dosis de compost de pulpa), variable respuesta (rendimiento), especie binomial y sitio.'
    },
    {
      id: 'ex-com-3',
      courseName: 'Comunicación Científica',
      question:
        '¿Qué estrategia booleana maximiza la recuperación de literatura científica confiable sobre la roya del café en Centroamérica sin perder artículos en inglés?',
      options: [
        'Buscar en SciELO y AGRIS usando ("Hemileia vastatrix" OR "coffee leaf rust" OR "roya del café") AND "Coffea arabica" AND Centroamérica.',
        'Escribir una pregunta larga en un buscador general sin comillas ni operadores y citar los primeros tres blogs.',
        'Usar exclusivamente el operador NOT para unir sinónimos y evitar nombres científicos en latín.',
        'Limitar la búsqueda a Wikipedia y páginas comerciales de fabricantes de fungicidas.'
      ],
      correctIndex: 0,
      explanation:
        'La opción A es correcta: une sinónimos bilingües y nombre científico con OR entre paréntesis, cruza conceptos clave con AND y consulta bases arbitradas confiables (SciELO y AGRIS).'
    },
    {
      id: 'ex-com-4',
      courseName: 'Comunicación Científica',
      question:
        'De acuerdo con APA 7.ª edición, ¿qué afirmación es 100 % correcta sobre citas y lista de referencias?',
      options: [
        'En obras de 3 a 5 autores deben enlistarse todos en la primera cita y abreviar con "et al." solo desde la segunda.',
        'En libros siempre debe colocarse la ciudad editorial y en artículos de revista debe escribirse "Recuperado de" antes del DOI.',
        'Las citas textuales de 40 o más palabras van en bloque sin comillas con sangría de 1.27 cm, la lista de referencias usa sangría francesa de 1.27 cm y el DOI se escribe como https://doi.org/...',
        'El número de la revista entre paréntesis debe ir en cursiva y separado por un espacio del volumen.'
      ],
      correctIndex: 2,
      explanation:
        'La opción C es correcta: resume con exactitud las normas de APA 7.ª edición (umbral de 40 palabras en bloque, sangría francesa de 1.27 cm y formato URL del DOI).'
    },
    {
      id: 'ex-com-5',
      courseName: 'Comunicación Científica',
      question:
        '¿Cuál de las siguientes acciones refleja una conducta íntegra al redactar el marco teórico con ayuda de un gestor bibliográfico como Zotero?',
      options: [
        'Copiar párrafos completos cambiando solo adjetivos y omitir la cita porque ya se modificó el texto.',
        'Eliminar los registros experimentales que empeoran el análisis para obtener un resultado significativo.',
        'Insertar referencias descargadas automáticamente sin leer los artículos ni corregir cursivas ni DOIs.',
        'Leer cada fuente, aplicar el protocolo de 4 pasos de parafraseo con cita obligatoria y auditar manualmente los metadatos importados en Zotero.'
      ],
      correctIndex: 3,
      explanation:
        'La opción D es correcta: previene plagio mosaico, citas ficticias y errores de metadatos automáticos, preservando la integridad académica.'
    },
    {
      id: 'ex-com-6',
      courseName: 'Comunicación Científica',
      question:
        'En un ensayo de frijol en campo se obtiene media x̄ = 2.00 t ha⁻¹ y desviación estándar s = 0.24 t ha⁻¹. ¿Cuál es el Coeficiente de Variación (CV %) y qué notación SI es correcta?',
      options: [
        'CV = 12.0 % (buena uniformidad experimental < 15 %) y notación SI: 2.00 t ha⁻¹.',
        'CV = 24.0 % (alta uniformidad) y notación SI: 2.00 tons./has.',
        'CV = 8.3 % y notación SI: 2.00 T. / Ha.',
        'CV = 12.0 % y notación SI: 2.00 t/ha/año sin espacio.'
      ],
      correctIndex: 0,
      explanation:
        'La opción A es correcta: CV = (0.24 ÷ 2.00) × 100 = 12.0 % (< 15 %, buena uniformidad de campo) y la escritura SI correcta omite plurales y puntos abreviativos (2.00 t ha⁻¹).'
    },
    {
      id: 'ex-com-7',
      courseName: 'Comunicación Científica',
      question:
        '¿Qué diferencia fundamental existe entre un protocolo de investigación (anteproyecto de tesis) y un artículo científico IMRyD ya concluido?',
      options: [
        'El protocolo se redacta en pasado sin objetivos y el artículo IMRyD se redacta en futuro sin resultados.',
        'El protocolo omite la metodología estadística porque el diseño se elige después de cosechar.',
        'El protocolo se redacta en tiempo futuro planteando problema, hipótesis, diseño, cronograma y presupuesto; el artículo IMRyD reporta en pasado la ejecución, resultados y discusión.',
        'No existe diferencia: ambos documentos se escriben exactamente en el mismo tiempo verbal y con idénticas secciones.'
      ],
      correctIndex: 2,
      explanation:
        'La opción C es correcta: el protocolo planifica en futuro la investigación por realizar (con cronograma y presupuesto), mientras que el artículo IMRyD comunica en pasado lo ejecutado y hallado.'
    },
    {
      id: 'ex-com-8',
      courseName: 'Comunicación Científica',
      question:
        'Un ensayo de maíz alcanzó 6.48 t ha⁻¹. Para comunicar este hallazgo en un día de campo en Guatemala (1 qq = 45.36 kg, 1 mz = 0.70 ha), ¿a cuántos qq/mz equivale y qué balance visual sigue un póster científico?',
      options: [
        'Equivale a 64.8 qq/mz; el póster debe contener 90 % texto denso y 10 % gráficos.',
        'Equivale exactamente a 100.0 qq/mz; el póster científico equilibra cerca de 40 % gráficos, 35 % espacio en blanco y 25 % texto.',
        'Equivale a 142.8 qq/mz; el póster debe incluir todas las tablas brutas con letra de 10 pt.',
        'Equivale a 45.4 qq/mz; el póster omite conclusiones para leerlas aparte.'
      ],
      correctIndex: 1,
      explanation:
        'La opción B es correcta: (6,480 kg/ha × 0.70 ha/mz) ÷ 45.36 kg/qq = 4,536 ÷ 45.36 = 100.0 qq/mz exactos, y el póster científico efectivo mantiene el balance 40 % gráficos / 35 % blanco / 25 % texto.'
    }
  ]
};
