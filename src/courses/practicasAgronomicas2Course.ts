import type { DeepProgressiveCourse } from '../progressiveCourses';

export const PRACTICAS_AGRONOMICAS_2_COURSE: DeepProgressiveCourse = {
  courseName: 'Prácticas Agronómicas II',
  tagline:
    'Ruta práctica completa en 8 módulos: desde unidades agronómicas guatemaltecas, densidad y labores culturales hasta podas, nutrición, riego, monitoreo en W, aforo de cosecha y análisis financiero de parcela.',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [
    {
      id: 'pa2-m1',
      number: 1,
      level: 'Desde Cero',
      readingTime: '19 min',
      accentHue: '#226133',
      title: 'Unidades Agronómicas de Guatemala, Planificación y Trazado de Surcos',
      subtitle:
        'Domina las conversiones entre manzana, hectárea, cuerda y quintal para planificar parcelas comerciales sin errores de escala.',
      objectives: [
        'Convertir con exactitud áreas y masas entre el sistema guatemalteco (manzana, cuerda, quintal) y el Sistema Internacional (ha, m², kg, t).',
        'Calcular área bruta, área efectiva descontando calles y cabeceras, y número exacto de surcos comerciales en una parcela.',
        'Trazar surcos uniformes en campo controlando distanciamiento constante y orientación segura en terrenos con pendiente.'
      ],
      fieldHook:
        'Productores en Jalapa, Chimaltenango y Quetzaltenango hablan en manzanas, cuerdas y quintales, mientras las etiquetas de semilla, fertilizantes y fichas del ICTA vienen en hectáreas y kilogramos. Un solo error de conversión dispara sobredosis o quiebra el presupuesto del lote.',
      keyTerms: [
        {
          term: 'Manzana Agronómica (mz)',
          definition:
            'Unidad de superficie central en Guatemala: estándar operativo ICTA/MAGA de 7,000 m² (0.70 ha); 1 ha equivale a 1.4286 mz.'
        },
        {
          term: 'Quintal Comercial (qq)',
          definition:
            'Unidad tradicional de masa agrícola equivalente a 100 libras (45.36 kg); 1 tonelada métrica (1,000 kg) equivale a 22.046 qq.'
        },
        {
          term: 'Cuerda Regional',
          definition:
            'Medida local variable que SIEMPRE debe medirse en metros antes de calcular (25×25 varas ≈ 437 m² en Altiplano; 20×20 varas ≈ 280 m² en otras zonas).'
        },
        {
          term: 'Área Efectiva vs. Bruta',
          definition:
            'El área bruta mide el perímetro total del lote; el área efectiva descuenta calles, drenajes y cabeceras para comprar insumos solo sobre lo sembrado.'
        }
      ],
      sections: [
        {
          heading: '1. Sistema de unidades en el agro guatemalteco y puentes hacia el SI',
          paragraphs: [
            'En el campo guatemalteco conviven dos sistemas que el ingeniero agrónomo debe traducir mentalmente sin titubear. La manzana colonial legal equivale a 10,000 varas² (6,987.4 m², estudiada en Prácticas Agronómicas I), pero en planificación oficial de campo (ICTA, MAGA y bancos agrícolas) se adopta el estándar operativo exacto: 1 mz = 7,000 m² = 0.70 ha, por lo que 1 ha = 10,000 m² = 1.4286 mz.',
            'En masa comercial rige el quintal de 100 libras (1 qq = 45.36 kg; 1 kg = 2.2046 lb; 1 t = 1,000 kg = 22.046 qq). Con las cuerdas existe una trampa clásica: su tamaño cambia según el departamento, desde 25×25 varas (≈ 436.7 m², 16 cuerdas por manzana en el Altiplano Occidental) hasta 20×20 varas (≈ 279.5 m²) o 32×32 varas (≈ 715.5 m²).'
          ],
          highlight:
            'Regla de oro de campo con cuerdas: nunca calcules dosis ni semilla asumiendo una cuerda estándar de memoria; mide siempre el largo y el ancho con cinta métrica en metros cuadrados reales.'
        },
        {
          heading: '2. Planificación de parcela: área bruta, área efectiva y cabeceras',
          paragraphs: [
            'Al medir el contorno externo de un terreno obtienes el área bruta. Sin embargo, toda parcela comercial necesita calles internas para sacar cosecha, zanjas perimetrales de drenaje y cabeceras de giro de 2 a 4 metros en ambos extremos para yunta, tractor o paso de cuadrillas.',
            'Esas zonas no cultivadas representan normalmente entre 10 % y 15 % de la superficie total. Calcular la compra de semilla, cinta de goteo y fertilizantes sobre el área bruta provoca sobrantes costosos o, peor aún, sobredosificaciones concentradas sobre el área efectiva sembrada.'
          ]
        },
        {
          heading: '3. Trazado operativo de surcos en granos básicos y hortalizas',
          paragraphs: [
            'Una vez definida el área efectiva, el trazado de surcos define la ergonomía de todas las labores posteriores (limpia, aporque, riego y cosecha). En riego manual o por gravedad conviene mantener largos de surco de 30 a 60 m para evitar encharcamiento en la cabecera y sequía al final.',
            'En terrenos con pendiente mayor al 8 %, traza siempre los surcos perpendiculares a la pendiente (siguiendo curvas a nivel con Nivel A) para frenar la erosión hídrica. Usa estacas alineadas, pita tensada y escantillón de madera para conservar constante la distancia entre surcos (Ds).'
          ]
        }
      ],
      referenceTable: {
        title: 'Equivalencias agronómicas operativas en Guatemala',
        headers: ['Unidad local', 'Equivalencia métrica', 'Factor inverso', 'Uso frecuente en campo'],
        rows: [
          ['1 manzana (mz)', '7,000 m² = 0.70 ha', '1 ha = 1.4286 mz', 'Granos básicos, café, presupuesto'],
          ['1 quintal (qq)', '100 lb = 45.36 kg', '1 t = 22.046 qq', 'Venta de maíz, frijol y café'],
          ['1 cuerda (25×25 v)', '≈ 436.7 m² (~437 m²)', '16 cuerdas ≈ 1 mz', 'Papa y hortalizas en Altiplano'],
          ['1 cuerda (20×20 v)', '≈ 279.5 m² (~280 m²)', '25 cuerdas ≈ 1 mz', 'Parcelas pequeñas regionales'],
          ['1 kg', '2.2046 lb', '1 lb = 0.4536 kg', 'Pesaje de semilla y fertilizantes']
        ]
      },
      formulas: [
        {
          label: 'Conversión de Superficie (mz ↔ ha ↔ m²)',
          expression: 'mz = m² ÷ 7,000 | ha = mz × 0.70 | mz = ha × 1.4286',
          note: 'Usa el estándar operativo ICTA/MAGA (1 mz = 7,000 m²) para planificar semilla, riego y costos.'
        },
        {
          label: 'Conversión de Masa Agrícola (qq ↔ kg ↔ t)',
          expression: 'kg = qq × 45.36 | qq = kg ÷ 45.36 | qq = t × 22.046',
          note: 'Indispensable para convertir cosechas vendidas en quintales a toneladas métricas del SI.'
        },
        {
          label: 'Área Efectiva y Número de Surcos',
          expression: 'Área efectiva = Ancho útil × Largo útil | Surcos = Ancho útil ÷ Ds',
          note: 'Resta siempre calles y cabeceras del ancho y largo brutos antes de dividir entre Ds.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Una finca familiar en Jalapa sembró 3.5 mz de maíz y cosechó 175 qq en total. Convierte la superficie a m² y hectáreas, y la cosecha total a kilogramos y toneladas métricas.',
          steps: [
            'Convierte manzanas a metros cuadrados: 3.5 mz × 7,000 m²/mz = 24,500 m².',
            'Convierte metros cuadrados a hectáreas: 24,500 ÷ 10,000 = 2.45 ha (verificación: 3.5 × 0.70 = 2.45 ha).',
            'Convierte quintales a kilogramos: 175 qq × 45.36 kg/qq = 7,938 kg.',
            'Expresa en toneladas métricas dividiendo entre 1,000: 7,938 ÷ 1,000 = 7.938 t.'
          ],
          answer: 'Superficie = 24,500 m² (2.45 ha) | Cosecha total = 7,938 kg (7.938 t)'
        },
        {
          level: 'Intermedio',
          problem:
            'Tienes un lote rectangular de 80 m de ancho × 50 m de largo (área bruta 4,000 m²). Reservas cabeceras de 2.5 m en ambos extremos del largo y calles laterales que suman 4 m en el ancho. Si trazas surcos de maíz a Ds = 0.80 m, calcula el área efectiva, el porcentaje útil y el número de surcos.',
          steps: [
            'Calcula largo útil descontando ambas cabeceras: 50 m − (2.5 m × 2) = 45 m.',
            'Calcula ancho útil descontando calles: 80 m − 4 m = 76 m.',
            'Calcula área efectiva: 76 m × 45 m = 3,420 m² (equivale a 3,420 ÷ 7,000 = 0.4886 mz).',
            'Calcula aprovechamiento y surcos: (3,420 ÷ 4,000) × 100 = 85.5 % útil; surcos = 76 ÷ 0.80 = 95 surcos.'
          ],
          answer: 'Área efectiva = 3,420 m² (85.5 % del lote; 0.4886 mz) y 95 surcos exactos de 45 m'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Un productor de papa en Quetzaltenango te indica que sembrará "12 cuerdas". Al medir con cinta métrica confirmas que su cuerda local mide 25 × 25 varas (437 m²). Determina el área real en m², manzanas y hectáreas.',
          steps: [
            'Multiplica el número de cuerdas por el área medida en campo: 12 × 437 m² = 5,244 m².',
            'Convierte a manzanas operativas: 5,244 ÷ 7,000 = 0.749 mz (≈ 0.75 mz).',
            'Convierte a hectáreas: 5,244 ÷ 10,000 = 0.5244 ha.',
            'Usa 0.5244 ha (y nunca una suposición de memoria) para calcular la semilla y fertilización del lote.'
          ],
          answer: '5,244 m² = 0.749 mz = 0.5244 ha reales'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Tratar una manzana y una hectárea como equivalentes al comprar insumos o calibrar fertilizaciones.',
          correction: 'La manzana mide solo el 70 % de una hectárea (0.70 ha); confundirlas provoca un error de 30 % a 43 % en dosis y costos.'
        },
        {
          mistake: 'Aceptar el dato verbal de "cuerdas" de una comunidad sin verificar con cinta cuántos metros mide cada lado.',
          correction: 'Mide siempre al menos una cuerda en metros cuadrados antes de calcular poblaciones, semilla o presupuesto.'
        }
      ],
      agronomyConnection:
        'Sienta la base métrica operativa para Topografía Aplicada a la Agricultura, Sistemas de Información Geográfica y Economía Agrícola.',
      masteryChecklist: [
        'Convierto con exactitud manzanas, hectáreas, metros cuadrados, quintales, libras y toneladas métricas.',
        'Calculo área efectiva descontando calles y cabeceras y determino el número exacto de surcos útiles.',
        'Verifico en metros cuadrados cualquier cuerda local antes de emitir recomendaciones técnicas.'
      ],
      practiceChecks: [
        {
          id: 'pa2-m1-c1',
          question: 'Usando el estándar agronómico operativo de Guatemala (1 mz = 7,000 m²), ¿a cuántos metros cuadrados y hectáreas equivalen 2.5 manzanas?',
          options: [
            '25,000 m² y 2.50 ha',
            '14,000 m² y 1.40 ha',
            '17,500 m² y 1.75 ha',
            '21,000 m² y 2.10 ha'
          ],
          correctIndex: 2,
          explanation:
            'La opción C es correcta: 2.5 mz × 7,000 m²/mz = 17,500 m², lo cual equivale a 17,500 ÷ 10,000 = 1.75 ha (o 2.5 × 0.70 = 1.75 ha).'
        },
        {
          id: 'pa2-m1-c2',
          question: 'Un acopio en el Oriente recibe 5.0 toneladas métricas (5,000 kg) de grano de maíz. ¿A cuántos quintales comerciales (45.36 kg/qq) equivalen?',
          options: [
            '110.23 qq',
            '50.00 qq',
            '226.80 qq',
            '88.18 qq'
          ],
          correctIndex: 0,
          explanation:
            'La opción A es correcta: 5,000 kg ÷ 45.36 kg/qq = 110.23 qq (verificación: 5.0 t × 22.046 qq/t = 110.23 qq).'
        }
      ]
    },
    {
      id: 'pa2-m2',
      number: 2,
      level: 'Introducción',
      readingTime: '21 min',
      accentHue: '#6b481e',
      title: 'Densidad de Siembra Comercial, Valor Cultural (%VC) y Semilla Real',
      subtitle:
        'Calcula poblaciones en marco real y tresbolillo y convierte plantas por manzana en libras o kilogramos reales de semilla.',
      objectives: [
        'Calcular poblaciones óptimas por manzana y hectárea en arreglos de marco real (rectangular) y tresbolillo (triangular).',
        'Determinar el Valor Cultural (%VC) a partir de pureza física y germinación para ajustar la cantidad comercial de semilla.',
        'Convertir la población objetivo en kilogramos o libras reales de semilla usando el Peso de Mil Semillas (PMS) y controlar la profundidad.'
      ],
      fieldHook:
        'Comprar semilla de maíz o frijol "al tanteo" en el Oriente de Guatemala deja lotes ralos cuando la germinación real es de 80 % o sobrepoblados con tallos delgados propensos al acame. Integrar pureza, germinación y peso de 1,000 semillas asegura la densidad exacta desde el día uno.',
      keyTerms: [
        {
          term: 'Pureza Física (%P)',
          definition:
            'Porcentaje en peso de semilla pura y sana del cultivar deseado, libre de tamo, piedras, tierra, grano quebrado o semillas de malezas.'
        },
        {
          term: 'Germinación (%PG)',
          definition:
            'Porcentaje de semillas puras capaces de producir plántulas normales y vigorosas bajo condiciones estándar de humedad y temperatura.'
        },
        {
          term: 'Valor Cultural (%VC)',
          definition:
            'Indicador real de semilla útil viva en el saco: %VC = (%P × %PG) ÷ 100; se utiliza siempre para corregir al alza la dosis teórica.'
        },
        {
          term: 'Peso de Mil Semillas (PMS)',
          definition:
            'Masa en gramos de 1,000 semillas puras; puente gravimétrico para traducir número de plantas por área a kilogramos o libras a comprar.'
        }
      ],
      sections: [
        {
          heading: '1. Densidades comerciales en marco real y tresbolillo (pl/mz y pl/ha)',
          paragraphs: [
            'En cultivos anuales (maíz, frijol, tomate, pepino) y café en hileras se emplea el marco real o rectangular: N = [ A ÷ (Ds × Dp) ] × k, donde Ds es la distancia entre surcos, Dp es la distancia entre posturas o golpes y k es el número de plantas por postura. Un maíz ICTA a 0.80 × 0.20 m con 1 planta por golpe establece 62,500 pl/ha (43,750 pl/mz).',
            'En frutales perennes como aguacate Hass o cítricos en laderas del Altiplano, el trazado en tresbolillo (triángulos equiláteros de lado d) aprovecha mejor el sol y frena la escorrentía. Su fórmula es N = A ÷ (d² × 0.866), lo que permite plantar 15.47 % más árboles por unidad de área que el marco cuadrado.'
          ]
        },
        {
          heading: '2. Valor Cultural (%VC) y cálculo gravimétrico real de semilla',
          paragraphs: [
            'La población teórica supone que 100 % de la bolsa es semilla pura y germina por completo, algo que jamás ocurre en campo. Primero se calcula el Valor Cultural (%VC = %P × %PG ÷ 100). Luego se convierte la población a masa teórica usando el Peso de Mil Semillas: Semilla_teórica (kg) = (N ÷ 1,000) × (PMS_g ÷ 1,000).',
            'Por último se ajusta por calidad dividiendo entre la fracción útil (%VC ÷ 100), es decir multiplicando por (100 ÷ %VC). Si el Valor Cultural baja, la cantidad comercial de semilla SIEMPRE sube para garantizar la misma población final de plantas establecidas.'
          ],
          highlight:
            'Nunca ajustes la compra de semilla usando solo la germinación cuando el lote trae impurezas o grano quebrado: el Valor Cultural (%VC) integra pureza física y germinación en un solo factor seguro.'
        },
        {
          heading: '3. Profundidad y colocación de semilla en campo y bandeja',
          paragraphs: [
            'La profundidad óptima sigue la regla fisiológica de 2 a 3 veces el diámetro de la semilla: maíz a 3–5 cm (hasta 5 cm en suelo franco-arenoso con poca humedad superficial), frijol a 3–4 cm, pepino a 2–3 cm, zanahoria y rábano a 0.5–1.5 cm, y hortalizas de almácigo (tomate, chile, cebolla) a 0.5–1.0 cm en bandeja.',
            'Sembrar demasiado profundo agota las reservas del endospermo o cotiledones antes de romper la superficie; sembrar demasiado superficial expone la semilla a aves, hormigas y desecación rápida. Presiona suavemente el suelo húmedo sobre la semilla sin compactar ni formar costra.'
          ]
        }
      ],
      referenceTable: {
        title: 'Distanciamientos y densidades comerciales de referencia en Guatemala',
        headers: ['Cultivo', 'Arreglo (Ds × Dp)', 'Plantas / ha', 'Plantas / mz (7,000 m²)'],
        rows: [
          ['Maíz grano (ICTA)', '0.80 × 0.20 m (1 p/g)', '62,500 pl/ha', '43,750 pl/mz (prof. 3–5 cm)'],
          ['Frijol arbustivo', '0.50 × 0.10 m (1 p/g)', '200,000 pl/ha', '140,000 pl/mz (prof. 3–4 cm)'],
          ['Tomate tutorado', '1.25 × 0.40 m', '20,000 pl/ha', '14,000 pl/mz (trasplante)'],
          ['Pepino tutorado', '1.50 × 0.40 m', '16,667 pl/ha', '11,667 pl/mz (prof. 2–3 cm)'],
          ['Café Caturra / A-14', '2.00 × 1.00 m', '5,000 pl/ha', '3,500 pl/mz (bolsa vivero)'],
          ['Aguacate Hass', 'Tresbolillo d = 6.0 m', '321 árb/ha', '225 árb/mz (hoyo 60 cm)']
        ]
      },
      formulas: [
        {
          label: 'Valor Cultural (%VC)',
          expression: '%VC = (% Pureza × % Germinación) ÷ 100',
          note: 'Representa el porcentaje real de semilla pura y viable dentro de cada saco comercial.'
        },
        {
          label: 'Semilla Real Comercial (kg)',
          expression: 'Semilla real (kg) = [ (N ÷ 1,000) × (PMS_g ÷ 1,000) ] × (100 ÷ %VC)',
          note: 'Dividir entre (%VC ÷ 100) compensa pérdidas por impurezas y semillas no germinables.'
        },
        {
          label: 'Población en Marco Real y Tresbolillo',
          expression: 'Marco real: N = [ A ÷ (Ds × Dp) ] × k | Tresbolillo: N = A ÷ (d² × 0.866)',
          note: 'Usa A = 7,000 m² para plantas/mz o A = 10,000 m² para plantas/ha; 0.866 = sen(60°).'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Un análisis de laboratorio reporta que tu lote de semilla de frijol ICTA Ligero posee 96 % de pureza física y 85 % de germinación. Calcula su Valor Cultural (%VC).',
          steps: [
            'Identifica los datos: %P = 96 % y %PG = 85 %.',
            'Aplica la fórmula del Valor Cultural: %VC = (96 × 85) ÷ 100.',
            'Resuelve la operación: 8,160 ÷ 100 = 81.6 %.',
            'Interpreta el resultado: de cada 100 lb compradas, solo 81.6 lb corresponden a semilla pura viva.'
          ],
          answer: '%VC = 81.6 %'
        },
        {
          level: 'Intermedio',
          problem:
            'Sembrarás 1 mz (7,000 m²) de maíz ICTA B-7 a 0.80 × 0.20 m (1 planta/golpe). La semilla tiene PMS = 320 g, pureza 98 % y germinación 90 %. Calcula la población objetivo y los kg y lb reales de semilla necesarios.',
          steps: [
            'Calcula la población por manzana: N = 7,000 ÷ (0.80 × 0.20) = 7,000 ÷ 0.16 = 43,750 plantas/mz.',
            'Calcula la semilla teórica: (43,750 ÷ 1,000) × (320 ÷ 1,000) = 43.75 × 0.32 = 14.00 kg/mz.',
            'Calcula el Valor Cultural: %VC = (98 × 90) ÷ 100 = 88.2 % (fracción 0.882).',
            'Ajusta a semilla real: 14.00 ÷ 0.882 = 15.87 kg/mz; en libras: 15.87 × 2.2046 = 35.0 lb/mz.'
          ],
          answer: '43,750 plantas/mz | Semilla real = 15.87 kg/mz (≈ 35.0 lb/mz)'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Un productor en Sacatepéquez establecerá 1 mz (7,000 m²) de aguacate Hass a 7.0 m entre árboles. Compara cuántos árboles caben en marco cuadrado frente a tresbolillo.',
          steps: [
            'Calcula área ocupada por árbol en marco cuadrado: 7.0 × 7.0 = 49.0 m².',
            'Calcula población en marco cuadrado: 7,000 ÷ 49.0 = 142.86 ≈ 143 árboles/mz.',
            'Calcula área efectiva en tresbolillo: 49.0 × 0.866 = 42.434 m².',
            'Calcula población en tresbolillo: 7,000 ÷ 42.434 = 164.96 ≈ 165 árboles/mz (+22 árboles/mz, +15.4 %).'
          ],
          answer: 'Marco cuadrado: 143 árboles/mz | Tresbolillo: 165 árboles/mz (+22 árboles/mz)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Multiplicar la semilla teórica por 0.80 en lugar de dividir entre 0.80 cuando el %VC es 80 %.',
          correction: 'Si multiplicas obtienes MENOS semilla; siempre DIVIDE entre (%VC ÷ 100) para compensar la semilla que no germinará.'
        },
        {
          mistake: 'Enterrar semilla de maíz a 8–10 cm en un suelo arcilloso húmedo para "protegerla del sol".',
          correction: 'A esa profundidad se asfixia el coleóptilo y cae la emergencia; respeta 3–5 cm en maíz y 3–4 cm en frijol.'
        }
      ],
      agronomyConnection:
        'Conecta directamente con Propagación de Plantas, Producción Agrícola II (Hortalizas) y Mecanización Agrícola para calibración de sembradoras.',
      masteryChecklist: [
        'Calculo poblaciones exactas por manzana y hectárea en marco real y en tresbolillo.',
        'Determino el Valor Cultural (%VC) y convierto poblaciones a kg/mz o lb/mz usando el PMS.',
        'Ajusto la profundidad de siembra según el tamaño de semilla y la textura del suelo.'
      ],
      practiceChecks: [
        {
          id: 'pa2-m2-c1',
          question: 'Un lote de semilla de maíz reporta 95 % de pureza física y 80 % de germinación. ¿Cuál es su Valor Cultural (%VC)?',
          options: [
            '87.5 %',
            '95.0 %',
            '80.0 %',
            '76.0 %'
          ],
          correctIndex: 3,
          explanation:
            'La opción D es correcta: %VC = (%Pureza × %Germinación) ÷ 100 = (95 × 80) ÷ 100 = 7,600 ÷ 100 = 76.0 %.'
        },
        {
          id: 'pa2-m2-c2',
          question: '¿Cuántas plantas de frijol arbustivo se establecen en 1 manzana (7,000 m²) sembradas a 0.50 m entre surcos y 0.10 m entre plantas (1 planta/golpe)?',
          options: [
            '200,000 plantas/mz',
            '140,000 plantas/mz',
            '70,000 plantas/mz',
            '100,000 plantas/mz'
          ],
          correctIndex: 1,
          explanation:
            'La opción B es correcta: N = 7,000 ÷ (0.50 × 0.10) = 7,000 ÷ 0.05 = 140,000 plantas/mz (mientras que 200,000 corresponde a 1 hectárea).'
        }
      ]
    },
    {
      id: 'pa2-m3',
      number: 3,
      level: 'Fundamentos',
      readingTime: '20 min',
      accentHue: '#1f6346',
      title: 'Labores Culturales: Raleo, Resiembra, Aporque, Limpia y Tutorado',
      subtitle:
        'Ejecuta en tiempo y forma las labores de los primeros 40 días que definen más del 70 % del potencial de cosecha.',
      objectives: [
        'Evaluar el porcentaje de emergencia o prendimiento para ejecutar resiembra y raleo dentro de la ventana fenológica útil.',
        'Programar limpias durante el Período Crítico de Competencia (PCC) y realizar el aporque en la etapa adecuada por cultivo.',
        'Calcular con precisión los materiales de tutorado en espaldera (postes y rafia o alambre) para tomate, ejote de guía y pepino.'
      ],
      fieldHook:
        'En parcelas de maíz en Jutiapa o tomate en Chimaltenango, atrasar una limpia diez días dentro del período crítico o dejar tres plántulas compitiendo en el mismo golpe recorta el rendimiento final entre 25 % y 50 % de forma irreversible.',
      keyTerms: [
        {
          term: 'Resiembra Oportuna',
          definition:
            'Reposición de fallas realizada antes de 8–10 días después de siembra o trasplante; hacerla más tarde genera plantas dominadas que no producen.'
        },
        {
          term: 'Raleo (Entresaque)',
          definition:
            'Eliminación selectiva de plántulas excedentes o débiles (12–18 DDS con suelo húmedo) para fijar la población exacta por metro lineal.'
        },
        {
          term: 'Período Crítico (PCC)',
          definition:
            'Ventana temprana en que el cultivo debe permanecer libre de malezas para evitar pérdidas irreversibles de cosecha (ej. 15–40 DDS en maíz).'
        },
        {
          term: 'Tutorado en Espaldera',
          definition:
            'Sistema de postes, alambre y rafia que eleva guías de tomate, pepino o ejote, mejorando ventilación, sanidad y calidad comercial del fruto.'
        }
      ],
      sections: [
        {
          heading: '1. Evaluación de emergencia, resiembra y raleo (entresaque)',
          paragraphs: [
            'Entre 6 y 8 días después de la siembra (DDS) o del trasplante (DDT), recorre el lote contando plantas vivas en 10 tramos representativos de 10 m lineales. Si el porcentaje de emergencia o prendimiento cae debajo de 90–95 %, ejecuta la resiembra de inmediato antes del día 10; en maíz o frijol, las resiembras tardías quedan sombreadas por las vecinas y no llenan grano.',
            'Cuando se sembraron semillas adicionales por postura para asegurar población, el raleo (entresaque) se efectúa entre 12 y 18 DDS (3–4 hojas verdaderas) con suelo húmedo, cortando o extrayendo las plántulas más débiles o enfermas sin aflojar la raíz de la planta que permanece.'
          ]
        },
        {
          heading: '2. Limpia en el Período Crítico (PCC) y aporque fenológico',
          paragraphs: [
            'Las malezas compiten agresivamente por agua, luz y nitrógeno cuando el dosel aún no cierra. El Período Crítico de Competencia (PCC) dura aproximadamente de 15 a 40 DDS en maíz, de 15 a 30 DDS en frijol y de 20 a 45 DDT en tomate. Mantener limpia la parcela en esa franja protege la formación de mazorcas, vainas y racimos.',
            'El aporque consiste en arrimar tierra mullida a la base del tallo: en maíz se realiza en etapa V6–V8 (30–35 DDS) para estimular raíces adventicias de anclaje contra el acame e incorporar el fertilizante nitrogenado; en papa se hace en dos tiempos para evitar el verdeado tóxico por solanina; en tomate se realiza a los 25–30 DDT.'
          ],
          highlight:
            'Regla técnica del establecimiento: las labores ejecutadas con puntualidad en los primeros 30 a 40 días del ciclo definen más del 70 % del potencial productivo final de la parcela.'
        },
        {
          heading: '3. Sistemas de tutorado en tomate, ejote de guía y pepino',
          paragraphs: [
            'En hortalizas de crecimiento indeterminado o trepador (tomate, pepino, ejote de guía), el tutorado en espaldera vertical u holandesa sostiene la carga frutal fuera del contacto con el suelo húmedo. Se colocan postes rígidos cada 2.5 a 3.0 m por surco, bien enterrados y con retenidas en los extremos.',
            'Entre postes se tienden 4 líneas horizontales de alambre o rafia (o un alambre superior con rafias verticales por planta). Al presupuestar rafia o alambre, añade siempre 10 % de margen operativo (factor × 1.10) para nudos, amarres en cabeceras y tensado.'
          ]
        }
      ],
      referenceTable: {
        title: 'Cronograma operativo de labores culturales de establecimiento',
        headers: ['Cultivo', 'Emergencia / Resiembra', 'PCC libre maleza', 'Labor clave y ventana'],
        rows: [
          ['Maíz grano', '6–8 DDS (< 90 % resembrar)', '15–40 DDS', 'Raleo 12–18 DDS; aporque V6–V8'],
          ['Frijol negro', '6–8 DDS (antes día 10)', '15–30 DDS', 'Limpia temprana y ligero aporque'],
          ['Tomate tutorado', '5–7 DDT (< 95 % reponer)', '20–45 DDT', 'Aporque 25 DDT; tutorado 15–20 DDT'],
          ['Ejote de guía', '6–8 DDS', '15–35 DDS', 'Tutorado en caballete a 18–22 DDS'],
          ['Pepino tutorado', '5–7 DDS', '15–35 DDS', 'Espaldera / malla antes de zarcillos']
        ]
      },
      formulas: [
        {
          label: 'Porcentaje de Emergencia o Prendimiento',
          expression: '% Emergencia = (Plantas establecidas ÷ Plantas esperadas) × 100',
          note: 'Por debajo de 90 % en granos o 95 % en hortalizas trasplantadas se programa resiembra inmediata.'
        },
        {
          label: 'Número de Postes por Surco',
          expression: 'Postes/surco = (Largo del surco ÷ Distancia entre postes) + 1',
          note: 'El "+ 1" corresponde al poste inicial del extremo de cada surco; nunca olvides sumarlo.'
        },
        {
          label: 'Cálculo de Rafia o Alambre Total',
          expression: 'Longitud total (m) = N_surcos × N_líneas × Largo_surco × 1.10',
          note: 'El factor 1.10 agrega 10 % de holgura indispensable para amarres y tensado en extremos.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'En maíz sembrado a 0.80 × 0.20 m (meta: 5 plantas por metro lineal) evalúas 10 tramos de 10 m (100 m lineales = 500 plantas esperadas) y cuentas 425 plantas emergidas a los 7 DDS. Calcula el % de emergencia y proyecta las fallas por manzana (población meta 43,750 pl/mz).',
          steps: [
            'Calcula el porcentaje de emergencia: (425 ÷ 500) × 100 = 85.0 %.',
            'Compara contra el umbral mínimo de 90 %: 85.0 % < 90 %, por lo tanto SÍ requiere resiembra inmediata antes del día 10.',
            'Determina el porcentaje de fallas: 100 % − 85.0 % = 15.0 % (75 fallas en los 100 m muestreados).',
            'Proyecta fallas totales en 1 mz: 43,750 × 0.15 = 6,562.5 ≈ 6,563 golpes a resembrar por manzana.'
          ],
          answer: 'Emergencia = 85.0 % (requiere resiembra de 6,563 golpes/mz antes de los 10 DDS)'
        },
        {
          level: 'Intermedio',
          problem:
            'Un productor en el Oriente sembró maíz a 3 semillas por postura cada 0.40 m (25 posturas en 10 m lineales) y nacieron en promedio 2.8 plántulas por postura (70 plántulas en 10 m). Si la densidad técnica meta es 2 plantas por postura (50 plantas en 10 m), ¿cuántas plántulas se eliminan al ralear cada 10 m?',
          steps: [
            'Verifica la población emergida en 10 m lineales: 25 posturas × 2.8 = 70 plántulas.',
            'Verifica la población objetivo en 10 m lineales: 25 posturas × 2 = 50 plantas.',
            'Resta para hallar el entresaque: 70 − 50 = 20 plántulas a eliminar por cada 10 m de surco.',
            'Ejecuta la labor entre 12 y 18 DDS con suelo húmedo, dejando las 2 plántulas más vigorosas y separadas por postura.'
          ],
          answer: 'Eliminar 20 plántulas cada 10 m lineales entre 12 y 18 DDS con suelo húmedo'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'En Chimaltenango instalarás tutorado de tomate indeterminado en 1,200 m² distribuidos en 20 surcos de 48 m (a 1.25 m entre surcos), colocando postes cada 3 m y 4 líneas horizontales de rafia por surco. Calcula el total de postes y los metros de rafia incluyendo 10 % para amarres.',
          steps: [
            'Calcula postes por surco: (48 ÷ 3) + 1 = 16 + 1 = 17 postes por surco.',
            'Multiplica por el número de surcos: 20 surcos × 17 postes = 340 postes totales.',
            'Calcula longitud base de rafia: 20 surcos × 4 líneas × 48 m = 3,840 m.',
            'Agrega 10 % para nudos y tensado: 3,840 × 1.10 = 4,224 m totales de rafia.'
          ],
          answer: '340 postes y 4,224 m de rafia (con 10 % de margen para amarres)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Resembrar maíz a los 20 días después de la siembra inicial para "no dejar espacios vacíos".',
          correction: 'Las plantas nacidas 20 días tarde quedan sombreadas, compiten por agua y casi nunca forman mazorca útil; resiembra solo antes de los 8–10 días.'
        },
        {
          mistake: 'Arrancar plántulas durante el raleo cuando el suelo está duro y seco.',
          correction: 'Ralea siempre con suelo húmedo o corta la plántula sobrante con tijera a ras del suelo para no desgarrar las raíces de las vecinas.'
        }
      ],
      agronomyConnection:
        'Prepara directamente la gestión de campo en Manejo de Malezas, Producción Agrícola II (Hortalizas) y Cultivos Extensivos (Caña, Hule, Palma y Banano).',
      masteryChecklist: [
        'Cuantifico el porcentaje de emergencia o prendimiento y decido resiembra o raleo dentro de la ventana óptima.',
        'Programo limpias en el Período Crítico de Competencia y ejecuto aporque según la fenología del cultivo.',
        'Calculo con precisión postes (+1 por surco) y metros de rafia (+10 % amarres) para espalderas.'
      ],
      practiceChecks: [
        {
          id: 'pa2-m3-c1',
          question: 'Trasplantaste 2,000 pilones de tomate en una parcela y a los 7 días sobreviven 1,820. ¿Cuál es el porcentaje de prendimiento y cuántos pilones debes resembrar?',
          options: [
            '91.0 % de prendimiento y 180 pilones a resembrar',
            '82.0 % de prendimiento y 360 pilones a resembrar',
            '95.0 % de prendimiento y 100 pilones a resembrar',
            '91.0 % de prendimiento y 90 pilones a resembrar'
          ],
          correctIndex: 0,
          explanation:
            'La opción A es correcta: prendimiento = (1,820 ÷ 2,000) × 100 = 91.0 % (< 95 % recomendado en hortalizas) y las fallas a reponer son 2,000 − 1,820 = 180 pilones.'
        },
        {
          id: 'pa2-m3-c2',
          question: '¿Por qué es prioritario mantener el cultivo libre de malezas durante el Período Crítico de Competencia (primeros 15 a 45 días según cultivo)?',
          options: [
            'Únicamente para mejorar la apariencia estética de los surcos antes de las lluvias.',
            'Porque después de los 40 días las malezas ya no absorben agua ni nutrientes del suelo.',
            'Para evitar tener que realizar el aporque o la fertilización en cobertura.',
            'Porque la competencia temprana por luz, agua y nutrientes reduce de forma irreversible el potencial de rendimiento.'
          ],
          correctIndex: 3,
          explanation:
            'La opción D es correcta: las pérdidas fisiológicas provocadas por competencia temprana de malezas durante el PCC no se recuperan aunque se limpie tarde el cultivo.'
        }
      ]
    },
    {
      id: 'pa2-m4',
      number: 4,
      level: 'Intermedio',
      readingTime: '22 min',
      accentHue: '#385e28',
      title: 'Podas y Manejo del Dosel: Formación, Sanitaria, Desbrote y Recepa',
      subtitle:
        'Dirige la energía fotosintética hacia órganos productivos y ventila el follaje en tomate, banano, café y aguacate.',
      objectives: [
        'Explicar la relación fisiológica fuente-sumidero y los criterios técnicos de la poda de formación y la poda sanitaria.',
        'Ejecutar correctamente el desbrote en tomate indeterminado y el deshije selectivo Madre–Hijo–Nieto en banano y plátano.',
        'Planificar la renovación de cafetales mediante recepa en bisel a 45° (30–40 cm) y ciclos escalonados por surco (4 o 5 surcos).'
      ],
      fieldHook:
        'Un cafetal agotado en Sacatepéquez sin renovación de tejido produce solo en las puntas y acumula roya, mientras un tomatero sin desbrote desperdicia fotoasimilados en brotes vegetativos y entrega frutos pequeños. Podar con criterio fisiológico multiplica sanidad, calibre y vida útil.',
      keyTerms: [
        {
          term: 'Relación Fuente–Sumidero',
          definition:
            'Equilibrio entre hojas bien iluminadas que producen azúcares (fuente) y flores o frutos que los demandan para crecer (sumidero).'
        },
        {
          term: 'Desbrote / Deshije',
          definition:
            'Eliminación oportuna de brotes axilares en tomate (3–5 cm) o hijos no deseados en musáceas para concentrar vigor en ejes productivos.'
        },
        {
          term: 'Unidad Madre–Hijo–Nieto',
          definition:
            'Sucesión ordenada en banano y plátano: planta madre en racimo, un único hijo de espada en crecimiento y un nieto emergente.'
        },
        {
          term: 'Recepa (Rejuvenecimiento)',
          definition:
            'Corte drástico del tallo agotado de café a 30–40 cm del suelo en bisel a 45° para estimular brotes ortotrópicos nuevos y productivos.'
        }
      ],
      sections: [
        {
          heading: '1. Fisiología del dosel, poda de formación y poda sanitaria',
          paragraphs: [
            'Podar no consiste en cortar ramas al azar, sino en regular la dominancia apical y optimizar la arquitectura del dosel para que la luz penetre al interior y el viento seque rápidamente las hojas, reduciendo horas de hoja mojada y presión de hongos. La poda de formación en frutales como aguacate Hass despunta el eje joven a 60–80 cm para formar 3 a 4 ramas primarias equilibradas en copa abierta.',
            'La poda sanitaria retira ramas secas, enfermas, rotas o entrecruzadas mediante cortes limpios a ras del collar de rama (sin dejar tocones muertos). En cortes mayores a 2 cm aplica pasta bordelesa o sellador fungicida, y desinfecta tijeras o serruchos entre árboles con alcohol al 70 % o cloro diluido.'
          ]
        },
        {
          heading: '2. Desbrote en tomate indeterminado y deshije en banano/plátano',
          paragraphs: [
            'En tomate tutorado indeterminado se eliminan los brotes axilares ("chupones") semanalmente cuando miden entre 3 y 5 cm, usando los dedos limpios en mañana seca para evitar heridas grandes que faciliten Botrytis o bacterias. Esto conduce la planta a 1 o 2 ejes firmes, complementado con deshoje basal bajo el primer racimo en maduración.',
            'En banano y plátano de la Costa Sur (Escuintla, Retalhuleu), el deshije elimina todos los hijos de agua (hojas anchas, poco vigor) y excedentes, conservando un único hijo de espada (hojas angostas en lanza, bien ubicado en dirección al surco) para sostener la secuencia continua Madre–Hijo–Nieto.'
          ]
        },
        {
          heading: '3. Renovación de cafetales en Guatemala: recepa por lote y por surco',
          paragraphs: [
            'Después de 4 o 5 cosechas, las bandolas del cafeto se agotan y el rendimiento cae. Bajo el criterio técnico de Anacafé, la recepa se ejecuta inmediatamente después de terminar la cosecha (época seca con reservas en raíz), cortando el tallo a 30–40 cm del suelo con un corte limpio en bisel a 45° para que el agua de lluvia escurra y no pudra el tocón.',
            'A los 3 o 4 meses del corte se realiza el deshije selectivo sobre el tocón, dejando exactamente 2 brotes ortotrópicos vigorosos, opuestos y bien orientados que formarán la nueva copa productiva.'
          ],
          highlight:
            'Ventaja económica clave: la recepa escalonada por surcos (ciclos de 4 o 5 surcos renovando 25 % o 20 % del lote cada año) evita quedarse sin ingresos en la finca, a diferencia de la recepa total por lote que frena la cosecha dos años completos.'
        }
      ],
      referenceTable: {
        title: 'Matriz práctica de podas y manejo del dosel en Guatemala',
        headers: ['Cultivo', 'Tipo de poda', 'Momento y criterio técnico', 'Herramienta y sanidad'],
        rows: [
          ['Tomate indeterminado', 'Desbrote y deshoje', 'Chupones 3–5 cm; 1–2 ejes', 'Manual en mañana seca; manos limpias'],
          ['Banano / Plátano', 'Deshije selectivo', 'Dejar 1 hijo espada (M–H–N)', 'Deshijador curvo + desinfección'],
          ['Café Arábiga', 'Recepa por surco', '30–40 cm, bisel 45°, 2 brotes', 'Serrucho/motosierra + pasta bordelesa'],
          ['Aguacate Hass', 'Formación y sanitaria', 'Despunte 60–80 cm; 3–4 ramas', 'Tijera/serrucho + sellador > 2 cm'],
          ['Cítricos / Frutales', 'Aclareo y sanitaria', 'Abrir centro y retirar chupones', 'Desinfectar entre árboles (cloro/alc.)']
        ]
      },
      formulas: [
        {
          label: 'Tasa de Renovación Anual en Recepa por Surco',
          expression: 'Renovación anual (%) = 100 % ÷ N_ciclo_surcos',
          note: 'Ciclo de 4 surcos = 25 %/año (1 de cada 4 surcos); ciclo de 5 surcos = 20 %/año.'
        },
        {
          label: 'Jornales Requeridos para Desbrote',
          expression: 'Jornales = (Total plantas ÷ Rendimiento plantas/h) ÷ 8 h/jornal',
          note: 'Permite programar cuadrillas semanales en tomate tutorado sin retrasar la poda de chupones.'
        },
        {
          label: 'Estándar Técnico de Recepa en Café',
          expression: 'Altura = 30–40 cm | Corte = bisel 45° | Deshije = 2 ejes/tocón',
          note: 'Garantiza escurrimiento de lluvia, cicatrización limpia y arquitectura equilibrada de dos tallos.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Una finca cafetalera en Sacatepéquez de 2 mz a 3,500 cafetos/mz (7,000 cafetos totales) adopta recepa escalonada en ciclo de 4 surcos (25 %/año). Calcula cuántos cafetos se recepan este año, cuántos siguen produciendo y cuántos ejes nuevos quedarán tras el deshije a 2 brotes por tocón.',
          steps: [
            'Calcula la fracción anual de renovación: 100 % ÷ 4 = 25 % (0.25).',
            'Calcula cafetos recepados este año: 7,000 × 0.25 = 1,750 cafetos.',
            'Calcula cafetos activos en producción: 7,000 − 1,750 = 5,250 cafetos (75 % del lote).',
            'Calcula ejes productivos nuevos tras seleccionar 2 brotes/tocón: 1,750 × 2 = 3,500 ejes nuevos.'
          ],
          answer: '1,750 cafetos recepados/año, 5,250 cafetos en cosecha activa y 3,500 ejes nuevos'
        },
        {
          level: 'Intermedio',
          problem:
            'Conduces 0.5 mz de tomate indeterminado a 1 eje (7,000 plantas a 1.25 × 0.40 m). Un operario capacitado desbrota 350 plantas por hora. ¿Cuántas horas-hombre y cuántos jornales de 8 horas necesitas por pasada semanal?',
          steps: [
            'Divide el total de plantas entre el rendimiento horario: 7,000 ÷ 350 = 20.0 horas-hombre.',
            'Convierte horas-hombre a jornales estándar de 8 horas: 20.0 ÷ 8 = 2.5 jornales.',
            'Programa 3 operarios en una mañana seca para concluir las 7,000 plantas antes del mediodía.',
            'Verifica que los brotes se retiren en estado tierno (3–5 cm) para sostener ese rendimiento horario.'
          ],
          answer: '20.0 horas-hombre = 2.5 jornales por pasada semanal'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'En Escuintla manejas 1 ha de plátano a 2.5 × 2.5 m. Si cada cepa emite en promedio 4 hijos no deseados por ciclo además del hijo de espada seleccionado, ¿cuántas unidades productivas hay y cuántos hijos se eliminan por hectárea?',
          steps: [
            'Calcula área por unidad productiva: 2.5 × 2.5 = 6.25 m².',
            'Calcula unidades productivas por hectárea: 10,000 ÷ 6.25 = 1,600 unidades/ha.',
            'Calcula total de hijos no deseados a eliminar: 1,600 × 4 = 6,400 hijos/ha.',
            'Confirma que cada una de las 1,600 cepas conserva únicamente la secuencia Madre–Hijo de espada–Nieto.'
          ],
          answer: '1,600 unidades productivas/ha y 6,400 hijos excedentes eliminados por ciclo'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Efectuar un corte horizontal plano en la recepa de café o realizarla en medio de lluvias fuertes.',
          correction: 'El corte plano estanca agua y pudre el tocón; corta siempre en bisel a 45° a 30–40 cm al terminar la cosecha y sella la herida.'
        },
        {
          mistake: 'Dejar crecer los chupones de tomate hasta 25 cm antes de podarlos con cuchilla sin desinfectar.',
          correction: 'Podar brotes leñosos causa heridas grandes que abren entrada a Botrytis y Clavibacter; desbrota manualmente a los 3–5 cm.'
        }
      ],
      agronomyConnection:
        'Vincula la práctica directa de campo con Fisiología Vegetal, Producción Agrícola I (Flores y Frutos), Cultivos Agroforestales (Café, Cacao y Cardamomo) y Cultivos Extensivos (Caña, Hule, Palma y Banano).',
      masteryChecklist: [
        'Aplico criterios fisiológicos fuente-sumidero en podas de formación, sanitaria y aclareo del dosel.',
        'Ejecuto desbrote de tomate (3–5 cm) y deshije selectivo Madre–Hijo–Nieto en banano y plátano.',
        'Planifico recepas de café en bisel a 45° (30–40 cm) con ciclos escalonados de 4 o 5 surcos.'
      ],
      practiceChecks: [
        {
          id: 'pa2-m4-c1',
          question: 'Un cafetal de 1 ha con 5,000 cafetos adopta recepa escalonada en ciclo de 5 surcos. ¿Cuántos cafetos se recepan cada año?',
          options: [
            '2,500 cafetos/año (50 %)',
            '1,000 cafetos/año (20 %)',
            '1,250 cafetos/año (25 %)',
            '500 cafetos/año (10 %)'
          ],
          correctIndex: 1,
          explanation:
            'La opción B es correcta: en un ciclo de 5 surcos se renueva 100 % ÷ 5 = 20 % anual, es decir 5,000 × 0.20 = 1,000 cafetos por año.'
        },
        {
          id: 'pa2-m4-c2',
          question: '¿Por qué el corte de recepa en café debe realizarse inclinado en bisel (~45°) a una altura de 30–40 cm del suelo?',
          options: [
            'Para que el agua de lluvia quede retenida sobre el corte y mantenga húmedo el tallo.',
            'Para impedir que salgan brotes nuevos desde el tocón durante todo el año.',
            'Para evitar acumulación de agua y pudrición sobre el tocón mientras se estimulan brotes ortotrópicos vigorosos.',
            'Únicamente porque resulta más rápido cortar inclinado que recto.'
          ],
          correctIndex: 2,
          explanation:
            'La opción C es correcta: el bisel a 45° drena la lluvia evitando hongos de pudrición en el tocón, y la altura de 30–40 cm preserva reservas para emitir brotes vigorosos.'
        }
      ]
    },
    {
      id: 'pa2-m5',
      number: 5,
      level: 'Aplicado',
      readingTime: '23 min',
      accentHue: '#733f1d',
      title: 'Nutrición en Cobertura y Programación Operativa de Riegos',
      subtitle:
        'Fracciona el nitrógeno al aporque sin pérdidas y programa láminas, frecuencias y calibración real de goteros.',
      objectives: [
        'Calcular dosis comerciales de fertilizantes nitrogenados en kg/ha, kg/mz y g/planta aplicando fraccionamiento e incorporación al aporque.',
        'Programar lámina neta (Ln), lámina bruta (Lb), frecuencia de riego (Fr) y volumen de agua según la eficiencia del sistema.',
        'Calibrar el caudal real de goteros (L/h), calcular el Coeficiente de Uniformidad (CU %) y determinar el tiempo exacto de riego.'
      ],
      fieldHook:
        'Aplicar toda la urea al voleo sobre suelo seco bajo el sol del mediodía en Zacapa volatiliza hasta 30–40 % del nitrógeno en amoníaco; y operar una cinta de goteo sin aforar los goteros deja hileras sedientas mientras otras se encharcan.',
      keyTerms: [
        {
          term: 'Fraccionamiento de Nitrógeno',
          definition:
            'División de la dosis total de N en 2 o 3 momentos fenológicos para reducir pérdidas por lixiviación (NO₃⁻) y volatilización (NH₃).'
        },
        {
          term: 'Lámina Neta y Lámina Bruta',
          definition:
            'Ln es el agua real que debe almacenar la zona radicular (mm); Lb = Ln ÷ Ef es el agua total a aplicar compensando pérdidas del sistema.'
        },
        {
          term: 'Frecuencia de Riego (Fr)',
          definition:
            'Intervalo en días entre riegos consecutivos calculado dividiendo la lámina neta entre la evapotranspiración diaria del cultivo (Ln ÷ ETc).'
        },
        {
          term: 'Coeficiente de Uniformidad',
          definition:
            'Indicador de equidad en goteo: CU % = (q25%_menor ÷ q_media) × 100; valores ≥ 90 % son excelentes y < 80 % exigen mantenimiento.'
        }
      ],
      sections: [
        {
          heading: '1. Fertilización en cobertura, fraccionamiento e incorporación al aporque',
          paragraphs: [
            'El nitrógeno es el nutriente más dinámico del suelo: el nitrato (NO₃⁻) se lixivia con aguaceros intensos y la urea superficial expuesta al calor se volatiliza como gas amoníaco (NH₃). En maíz se fracciona en dos o tres aplicaciones (ej. 30–40 % a la siembra o 15 DDS y 60–70 % en cobertura a los 30–35 DDS en V6–V8).',
            'Aplica el fertilizante en banda lateral a 8–10 cm del tallo y 5 cm de profundidad, tapándolo inmediatamente con el aporque en suelo húmedo. Para pasar de nutriente puro a producto comercial divide entre la concentración: kg fertilizante = kg N ÷ (%N ÷ 100), recordando que Urea aporta 46 % N y Sulfato de Amonio aporta 21 % N y 24 % S.'
          ],
          highlight:
            'Regla sanitaria de aplicación: nunca deposites fertilizante granulado pegado al tallo ni dentro del cogollo; la concentración salina genera quemadura osmótica (plasmólisis) inmediata.'
        },
        {
          heading: '2. Programación operativa de riegos: lámina, eficiencia y frecuencia',
          paragraphs: [
            'Programar el riego responde dos preguntas: cuándo regar y cuánto volumen aplicar. La frecuencia se determina con Fr = Ln ÷ ETc (días), donde ETc es el consumo diario del cultivo en mm/día. Ningún sistema entrega 100 % del agua a las raíces: goteo opera cerca de 90 % (0.90), microaspersión 85 % (0.85), aspersión 75 % (0.75) y surcos por gravedad 55 % (0.55).',
            'Por ello siempre se aplica la lámina bruta Lb = Ln ÷ Ef. Recuerda la equivalencia universal de campo: 1 mm de lámina equivale exactamente a 1 L/m², a 10 m³/ha y a 7 m³/mz.'
          ]
        },
        {
          heading: '3. Calibración práctica de goteros y uniformidad en campo',
          paragraphs: [
            'Los sedimentos, algas y precipitados de calcio obstruyen goteros progresivamente. Para calibrar una parcela coloca vasos colectores bajo 8 a 16 goteros representativos (inicio, centro y final de laterales) durante exactamente 6 minutos (0.1 h): multiplicar los mL captados por 10 da mL/h y dividir entre 1,000 entrega L/h directos.',
            'Ordena los caudales de menor a mayor, promedia el 25 % más bajo (q25%) y calcula el Coeficiente de Uniformidad CU % = (q25% ÷ q_media) × 100. Un CU ≥ 90 % es excelente, 80–89 % es bueno y < 80 % obliga a lavar filtros, purgar finales de cinta o revisar reguladores de presión.'
          ]
        }
      ],
      referenceTable: {
        title: 'Eficiencias de riego y fuentes nitrogenadas comunes en Guatemala',
        headers: ['Sistema o insumo', 'Parámetro clave', 'Ventaja operativa', 'Cuidado obligatorio en campo'],
        rows: [
          ['Riego por goteo', 'Ef ≈ 90 % (0.90)', 'Máximo ahorro y fertirriego', 'Filtrado, purga y aforo (CU ≥ 90 %)'],
          ['Aspersión', 'Ef ≈ 75 % (0.75)', 'Cobertura uniforme en ladera', 'Evitar horas de viento fuerte'],
          ['Riego por gravedad', 'Ef ≈ 55 % (0.55)', 'Bajo costo de bombeo inicial', 'Controlar erosión y largo de surco'],
          ['Urea (46-0-0)', '46 % N', 'Menor costo por kg de N', 'Incorporar en suelo húmedo al aporque'],
          ['Sulfato de Amonio', '21 % N + 24 % S', 'Baja volatilización + azufre', 'Acidifica suelo; monitorear pH']
        ]
      },
      formulas: [
        {
          label: 'Conversión de Nutriente a Fertilizante y Dosis por Planta',
          expression: 'kg producto = kg N ÷ (%N ÷ 100) | g/planta = (kg × 1,000) ÷ N_pl',
          note: 'Permite calibrar tapitas o medidas de mano exactas en gramos por planta al abonar.'
        },
        {
          label: 'Lámina Bruta, Frecuencia y Volumen de Riego',
          expression: 'Lb = Ln ÷ Ef | Fr = Ln ÷ ETc | Volumen (L) = Lb (mm) × Área (m²)',
          note: 'Recuerda: 1 mm = 1 L/m² = 10 m³/ha = 7 m³/mz.'
        },
        {
          label: 'Aforo de Gotero y Coeficiente de Uniformidad (CU %)',
          expression: 'q (L/h) = [ mL × (60 ÷ t_min) ] ÷ 1,000 | CU (%) = (q25% ÷ q_media) × 100',
          note: 'En t = 6 min (0.1 h): q (L/h) = mL ÷ 100. Meta operativa de uniformidad: CU ≥ 90 %.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'En maíz comercial (62,500 pl/ha = 43,750 pl/mz) debes aplicar 69 kg N/ha en cobertura al aporque utilizando Urea (46 % N). Calcula los kg de Urea por hectárea, kg por manzana y gramos exactos de Urea por planta.',
          steps: [
            'Calcula Urea por hectárea: 69 ÷ 0.46 = 150.0 kg Urea/ha (150 ÷ 45.36 = 3.31 qq/ha).',
            'Convierte a manzana multiplicando por 0.70: 150.0 × 0.70 = 105.0 kg Urea/mz.',
            'Calcula gramos por planta desde hectárea: (150.0 × 1,000 g) ÷ 62,500 pl = 2.4 g de Urea/planta.',
            'Verifica desde manzana: (105.0 × 1,000 g) ÷ 43,750 pl = 2.4 g/planta (idéntica dosis individual).'
          ],
          answer: '150 kg Urea/ha (105 kg/mz) = 2.4 g de Urea por planta incorporados al aporque'
        },
        {
          level: 'Intermedio',
          problem:
            'Una parcela de tomate bajo goteo en Sacatepéquez mide 1,000 m². El consumo del cultivo es ETc = 4.5 mm/día, la lámina neta objetivo es Ln = 9.0 mm y la eficiencia del goteo es Ef = 0.90. Calcula frecuencia (Fr), lámina bruta (Lb) y volumen por riego.',
          steps: [
            'Calcula frecuencia de riego: Fr = Ln ÷ ETc = 9.0 ÷ 4.5 = cada 2 días.',
            'Calcula lámina bruta: Lb = Ln ÷ Ef = 9.0 ÷ 0.90 = 10.0 mm.',
            'Calcula volumen total requerido (1 mm = 1 L/m²): 10.0 mm × 1,000 m² = 10,000 L.',
            'Expresa en metros cúbicos: 10,000 ÷ 1,000 = 10.0 m³ en cada evento de riego.'
          ],
          answer: 'Regar cada 2 días con Lb = 10.0 mm (10,000 L = 10.0 m³ por evento)'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Calibras 8 goteros durante 6 minutos (0.1 h) y obtienes: 200, 210, 210, 180, 205, 205, 210 y 180 mL. Calcula caudal medio (L/h), CU % y el tiempo de riego necesario para entregar 10,000 L en una parcela con 2,500 goteros.',
          steps: [
            'Suma y promedia los 8 vasos: 1,600 ÷ 8 = 200 mL en 6 min → q_media = 200 ÷ 100 = 2.00 L/h.',
            'Identifica el 25 % más bajo (2 de 8 goteros: 180 y 180 mL) → q25% = 180 mL = 1.80 L/h.',
            'Calcula Coeficiente de Uniformidad: CU % = (180 ÷ 200) × 100 = 90.0 % (Excelente).',
            'Calcula descarga total de parcela (2,500 × 2.00 = 5,000 L/h) y tiempo: 10,000 ÷ 5,000 = 2.0 horas.'
          ],
          answer: 'q_media = 2.00 L/h, CU = 90.0 % (Excelente) y tiempo de riego = 2.0 horas'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Aplicar urea al voleo sobre suelo seco y caliente sin incorporarla con tierra ni riego.',
          correction: 'La enzima ureasa convierte la urea en amoníaco gaseoso (NH₃) perdiendo hasta 35–40 % del N; incorpórala siempre en suelo húmedo.'
        },
        {
          mistake: 'Calcular el volumen de bombeo usando la lámina neta (Ln) sin dividir entre la eficiencia (Ef).',
          correction: 'La bomba debe suministrar la lámina bruta (Lb = Ln ÷ Ef); omitir Ef deja el cultivo en déficit hídrico constante.'
        }
      ],
      agronomyConnection:
        'Enlaza directamente con Fertilidad de Suelos y Nutrición Vegetal, Edafología II, Sistemas de Riego y Drenajes y Gestión de Agua de Riego.',
      masteryChecklist: [
        'Convierto requerimientos de nitrógeno en kg/ha, kg/mz y g/planta de Urea o Sulfato de Amonio.',
        'Calculo frecuencia de riego (Fr), lámina bruta (Lb) y volumen real en litros y metros cúbicos.',
        'Aforo goteros en 6 minutos, determino CU % y calculo el tiempo exacto de operación del riego.'
      ],
      practiceChecks: [
        {
          id: 'pa2-m5-c1',
          question: 'Para aportar 92 kg de N/ha en cobertura al aporque utilizando Urea comercial (46 % N), ¿cuántos kilogramos de Urea debes aplicar por hectárea?',
          options: [
            '42.3 kg de Urea/ha',
            '138.0 kg de Urea/ha',
            '92.0 kg de Urea/ha',
            '200.0 kg de Urea/ha'
          ],
          correctIndex: 3,
          explanation:
            'La opción D es correcta: kg de Urea = kg de N ÷ 0.46 = 92 ÷ 0.46 = 200.0 kg de Urea comercial por hectárea.'
        },
        {
          id: 'pa2-m5-c2',
          question: 'Un cultivo requiere una lámina neta (Ln) de 12 mm y utilizas riego por aspersión con eficiencia Ef = 75 % (0.75). ¿Cuál es la lámina bruta (Lb) a aplicar?',
          options: [
            '16.0 mm',
            '9.0 mm',
            '12.0 mm',
            '24.0 mm'
          ],
          correctIndex: 0,
          explanation:
            'La opción A es correcta: Lb = Ln ÷ Ef = 12 ÷ 0.75 = 16.0 mm para compensar las pérdidas por evaporación y deriva del aspersor.'
        }
      ]
    },
    {
      id: 'pa2-m6',
      number: 6,
      level: 'Avanzado',
      readingTime: '22 min',
      accentHue: '#20595c',
      title: 'Monitoreo de Vigor, Deficiencias Foliares y Muestreo Fitosanitario',
      subtitle:
        'Diagnostica síntomas de nutrientes móviles e inmóviles y cuantifica incidencia y severidad con recorridos en "W" y cinco de oros.',
      objectives: [
        'Diferenciar en campo las deficiencias de nutrientes móviles (hojas viejas: N, P, K, Mg) frente a inmóviles (brotes nuevos: Fe, Ca, B).',
        'Diseñar recorridos sistemáticos en "W" y cinco de oros evitando el efecto borde para monitorear vigor, plagas y enfermedades.',
        'Calcular e interpretar Incidencia (%) e Índice de Severidad (IS % de Townsend–Heuberger) frente a umbrales de acción.'
      ],
      fieldHook:
        'Un agricultor confunde la clorosis por falta de hierro en brotes nuevos con falta de nitrógeno y compra cinco sacos de urea que empeoran el desequilibrio. Caminar el lote con una clave foliar clara y muestreo sistemático ahorra dinero y frena brotes a tiempo.',
      keyTerms: [
        {
          term: 'Nutrientes Móviles vs. Inmóviles',
          definition:
            'Los móviles (N, P, K, Mg) migran hacia brotes y muestran síntomas en hojas viejas; los inmóviles (Fe, Ca, B) no se reubican y afectan hojas nuevas.'
        },
        {
          term: 'Recorrido "W" y Cinco de Oros',
          definition:
            'Patrones sistemáticos de muestreo interno (excluyendo bordes) para estimar vigor y sanidad con 5 estaciones representativas por lote.'
        },
        {
          term: 'Incidencia (%)',
          definition:
            'Proporción porcentual de plantas u órganos que presentan algún síntoma o plaga respecto al total evaluado (¿cuántas están afectadas?).'
        },
        {
          term: 'Índice de Severidad (IS %)',
          definition:
            'Intensidad real del daño en tejido calculada sobre escalas ordinales (ej. 0–4) mediante la ecuación de Townsend–Heuberger.'
        }
      ],
      sections: [
        {
          heading: '1. Diagnóstico visual de deficiencias foliares según movilidad en floema',
          paragraphs: [
            'La ubicación vertical del síntoma en la planta es la primera pista clave del diagnóstico nutricional. Cuando faltan nutrientes móviles en floema, la planta los extrae de las hojas viejas (basales) para salvar los brotes: el Nitrógeno (N) produce amarillamiento uniforme (en "V" invertida en maíz), el Fósforo (P) genera tonos púrpura o rojizos, el Potasio (K) quema los bordes (necrosis marginal) y el Magnesio (Mg) produce clorosis entre venas.',
            'En contraste, los nutrientes inmóviles no pueden trasladarse desde tejido maduro, por lo que sus síntomas estallan en los brotes nuevos (apicales): el Hierro (Fe) genera clorosis intervenal amarilla en hojas jóvenes con nervaduras verdes, el Calcio (Ca) deforma ápices y causa pudrición apical en tomate o chile, y el Boro (B) provoca muerte de ápice y mal cuaje de frutos.'
          ],
          highlight:
            'Regla de oro de diagnóstico en campo: el síntoma foliar orienta la sospecha, pero SIEMPRE confirma con análisis de suelo y pH (un pH extremo bloquea nutrientes presentes en el suelo) antes de fertilizar.'
        },
        {
          heading: '2. Monitoreo de vigor y diseño de muestreo en "W" y cinco de oros',
          paragraphs: [
            'El monitoreo semanal de parcela registra vigor (altura de planta, diámetro basal del tallo, número de hojas o racimos y etapa fenológica) junto con sanidad. Para evitar sesgos graves, nunca evalúes solo las orillas del camino: las plagas colonizan primero el perímetro (efecto borde), por lo que se omiten los primeros 2 a 3 surcos externos.',
            'En lotes rectangulares grandes se aplica el recorrido en "W" tomando 5 estaciones internas de 10 o 20 plantas (50 a 100 plantas totales). En parcelas cuadradas o pequeñas se utiliza el cinco de oros (cuatro cuadrantes internos más el punto central), cubriendo toda la variabilidad topográfica del terreno.'
          ]
        },
        {
          heading: '3. Cuantificación fitosanitaria: Incidencia (%) vs. Severidad (IS %)',
          paragraphs: [
            'Decidir una aplicación fitosanitaria "a ojo" genera gastos inútiles y resistencia. La Incidencia (%) mide qué proporción de plantas u hojas exhibe el problema, mientras que el Índice de Severidad (IS %) cuantifica qué tan destructivo es el daño mediante escalas diagramáticas (por ejemplo, grados 0 a 4) y la fórmula de Townsend–Heuberger.',
            'Estos números se comparan contra umbrales de acción validados en Guatemala: por ejemplo, 15 a 20 % de incidencia con raspadura fresca de cogollero (Spodoptera frugiperda) en maíz V3–V6 o 5 a 10 % de incidencia de roya (Hemileia vastatrix) en café según época del ciclo.'
          ]
        }
      ],
      referenceTable: {
        title: 'Clave rápida de diagnóstico foliar de deficiencias en campo',
        headers: ['Nutriente', 'Zona (movilidad)', 'Síntoma visual típico', 'Cultivo indicador y control'],
        rows: [
          ['Nitrógeno (N)', 'Hojas viejas (móvil)', 'Amarillamiento uniforme ("V" maíz)', 'Maíz, café; confirmar suelo/N'],
          ['Fósforo (P)', 'Hojas viejas (móvil)', 'Tonos púrpura o rojizos en envés', 'Maíz joven, tomate; revisar pH'],
          ['Potasio (K)', 'Hojas viejas (móvil)', 'Bordes quemados (necrosis marginal)', 'Banano, papa, tomate; suelo K'],
          ['Magnesio (Mg)', 'Hojas viejas (móvil)', 'Clorosis entre venas en hoja vieja', 'Café, cítricos; relación Ca/Mg'],
          ['Hierro (Fe)', 'Brotes nuevos (inmóvil)', 'Clorosis intervenal, nervios verdes', 'Café, frijol; revisar pH alto'],
          ['Calcio / Boro', 'Brotes nuevos (inmóvil)', 'Pudrición apical (Ca); muerte ápice (B)', 'Tomate, aguacate; riego + pH']
        ]
      },
      formulas: [
        {
          label: 'Incidencia Fitosanitaria (%)',
          expression: 'Incidencia (%) = (Plantas u órganos afectados ÷ Total evaluados) × 100',
          note: 'Indica extensión del problema en el lote; útil para plagas como cogollero o mosca blanca.'
        },
        {
          label: 'Índice de Severidad (Townsend–Heuberger)',
          expression: 'IS (%) = [ Σ(nᵢ × vᵢ) ÷ (N × V_max) ] × 100',
          note: 'nᵢ = plantas/hojas en grado vᵢ; N = total evaluado; V_max = grado máximo de la escala (ej. 4).'
        },
        {
          label: 'Tamaño de Muestra Sistemática',
          expression: 'N_muestra = N_estaciones × Plantas por estación',
          note: 'Ejemplo estándar en recorrido "W": 5 estaciones × 20 plantas = 100 plantas evaluadas.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Realizas un recorrido en "W" para gusano cogollero (Spodoptera frugiperda) en maíz V4 evaluando 5 estaciones de 20 plantas (100 plantas totales). Las plantas con daño fresco por estación son: 4, 3, 5, 2 y 4. Calcula la incidencia y decide si interviene.',
          steps: [
            'Suma las plantas con daño fresco en las 5 estaciones: 4 + 3 + 5 + 2 + 4 = 18 plantas afectadas.',
            'Aplica la fórmula de incidencia: (18 ÷ 100) × 100 = 18.0 %.',
            'Compara contra el umbral de acción operativo en maíz V3–V6 (15–20 % de daño fresco).',
            'Dictamen técnico: al ubicarse dentro del umbral (18.0 %), se justifica control focalizado al cogollo.'
          ],
          answer: 'Incidencia = 18.0 % (alcanza el umbral de 15–20 %, justifica intervención racional)'
        },
        {
          level: 'Intermedio',
          problem:
            'En un cafetal evalúas roya (Hemileia vastatrix) en cinco de oros sobre 50 hojas con escala 0–4 (V_max = 4): grado 0 = 20 hojas, grado 1 = 12, grado 2 = 10, grado 3 = 6 y grado 4 = 2. Calcula Incidencia (%) e Índice de Severidad (IS %).',
          steps: [
            'Cuenta hojas afectadas (grados 1 a 4): 12 + 10 + 6 + 2 = 30 hojas → Incidencia = (30 ÷ 50) × 100 = 60.0 %.',
            'Calcula Σ(nᵢ × vᵢ): (20 × 0) + (12 × 1) + (10 × 2) + (6 × 3) + (2 × 4) = 0 + 12 + 20 + 18 + 8 = 58.',
            'Calcula el denominador máximo: N × V_max = 50 × 4 = 200.',
            'Calcula el Índice de Severidad: IS % = (58 ÷ 200) × 100 = 29.0 %.'
          ],
          answer: 'Incidencia = 60.0 % | Índice de Severidad IS = 29.0 %'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Durante la gira observas dos cuadros distintos: (A) maíz en Petén con amarillamiento en "V" invertida en hojas viejas basales; (B) tomate en Chimaltenango con pudrición negra en la punta de los frutos y brotes nuevos deformes bajo riego irregular. Emite el diagnóstico diferencial y plan de verificación.',
          steps: [
            'Caso A: síntoma en hojas viejas con patrón en "V" apunta a nutriente móvil → sospecha de deficiencia de Nitrógeno (N).',
            'Caso B: síntoma en frutos y brotes nuevos apunta a nutriente inmóvil → sospecha de deficiencia de Calcio (Ca), frecuentemente inducida por estrés hídrico que frena la transpiración.',
            'Verificación obligatoria: solicitar análisis de suelo y pH en ambos lotes antes de enmendar.',
            'Manejo integrado: cobertura nitrogenada fraccionada al aporque en maíz; estabilizar frecuencia de riego y suplementar Ca en tomate.'
          ],
          answer: 'Maíz: N (móvil, hojas viejas) | Tomate: Ca (inmóvil, brotes/fruto + riego irregular); confirmar con suelo y pH'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Muestrear únicamente las plantas junto al camino de acceso para terminar más rápido.',
          correction: 'El efecto borde concentra plagas y estrés; entra siempre al interior del lote usando recorridos en "W" o cinco de oros.'
        },
        {
          mistake: 'Confundir Incidencia con Severidad y asumir que 60 % de hojas con alguna pústula significa 60 % de área foliar destruida.',
          correction: 'Incidencia cuenta presencia/ausencia; Severidad (IS %) mide la intensidad del daño real sobre el tejido usando escalas.'
        }
      ],
      agronomyConnection:
        'Es el cimiento práctico directo de Fitopatología I, Fitopatología II, Entomología General y Manejo Integrado de Plagas (MIP).',
      masteryChecklist: [
        'Distingo síntomas foliares de nutrientes móviles (N, P, K, Mg) en hojas viejas frente a inmóviles (Fe, Ca, B) en brotes nuevos.',
        'Ejecuto recorridos en "W" y cinco de oros evitando efecto borde y confirmo diagnósticos con suelo y pH.',
        'Calculo con exactitud Incidencia (%) e Índice de Severidad (IS %) para tomar decisiones racionales.'
      ],
      practiceChecks: [
        {
          id: 'pa2-m6-c1',
          question: 'En un muestreo en cinco de oros evalúas 5 sitios × 10 plantas (50 plantas de papa) y 9 presentan lesiones activas de tizón tardío. ¿Cuál es la incidencia (%)?',
          options: [
            '9.0 %',
            '45.0 %',
            '18.0 %',
            '22.5 %'
          ],
          correctIndex: 2,
          explanation:
            'La opción C es correcta: Incidencia = (9 afectadas ÷ 50 evaluadas) × 100 = 18.0 %.'
        },
        {
          id: 'pa2-m6-c2',
          question: 'Observas clorosis intervenal amarilla marcada en brotes nuevos (hojas más jóvenes) mientras las hojas viejas siguen verdes. ¿A qué grupo nutricional apunta el diagnóstico preliminar?',
          options: [
            'Nutriente móvil en floema como Nitrógeno (N) o Potasio (K).',
            'Nutriente inmóvil en floema como Hierro (Fe), debiendo confirmar siempre con análisis de suelo y pH.',
            'Exceso de materia orgánica recién incorporada.',
            'Falta de poda sanitaria en la base del tallo.'
          ],
          correctIndex: 1,
          explanation:
            'La opción B es correcta: los síntomas en brotes nuevos indican nutrientes inmóviles como Fe (clorosis intervenal), y la regla de campo exige validar con análisis de suelo y pH antes de fertilizar.'
        }
      ]
    },
    {
      id: 'pa2-m7',
      number: 7,
      level: 'Profundización',
      readingTime: '23 min',
      accentHue: '#544b20',
      title: 'Aforo y Estimación de Rendimiento Precosecha (qq/mz y t/ha)',
      subtitle:
        'Proyecta la cosecha antes de entrar con cuadrillas, ajusta granos a 14 % de humedad y convierte con exactitud entre qq/mz y t/ha.',
      objectives: [
        'Ejecutar aforos precosecha en campo mediante surcos muestra representativos y mediante componentes del rendimiento.',
        'Ajustar el peso de grano húmedo cosechado en campo al estándar comercial de 14 % de humedad sin inflar la proyección.',
        'Convertir rendimientos con exactitud entre qq/mz, kg/ha y t/ha y separar producción comercial de descarte logístico.'
      ],
      fieldHook:
        'Estimar mal la cosecha de café en Alta Verapaz o de maíz en Jutiapa deja sin sacos, sin transporte o sin cuadrillas de corte a la finca en pleno pico. Un aforo bien muestreado y corregido por humedad predice tu producción con ±10 % de precisión.',
      keyTerms: [
        {
          term: 'Aforo Precosecha',
          definition:
            'Estimación cuantitativa del rendimiento de una parcela antes de la cosecha general usando muestras distribuidas aleatoriamente en "W".'
        },
        {
          term: 'Componentes del Rendimiento',
          definition:
            'Factores biológicos multiplicativos que determinan la cosecha (ej. plantas/m² × vainas/planta × granos/vaina × peso de grano).'
        },
        {
          term: 'Humedad Comercial (14 %)',
          definition:
            'Contenido estándar de humedad de almacenamiento y venta en maíz y frijol; cosechar al 20 % exige ajustar la masa a base 14 %.'
        },
        {
          term: 'Factor Maestro 0.0648',
          definition:
            'Conversión exacta en Guatemala: 1 qq/mz = 45.36 kg ÷ 0.70 ha = 64.80 kg/ha = 0.0648 t/ha (y 1 t/ha = 15.4321 qq/mz).'
        }
      ],
      sections: [
        {
          heading: '1. Métodos de aforo: surcos muestra frente a componentes de rendimiento',
          paragraphs: [
            'En maíz y frijol, el aforo por surcos muestra cosecha al menos 5 estaciones internas en "W" (por ejemplo, 5 tramos de 5 m lineales; Área = 5 × 5 × Ds), desgrana, pesa y mide humedad. Antes de la madurez de cosecha también se estima por componentes: en maíz (mazorcas/m² × hileras × granos/hilera × peso grano) y en frijol (plantas/m² × vainas/planta × granos/vaina × peso grano).',
            'En tomate tutorado se promedia el peso comercial de 20 plantas representativas multiplicado por la población útil (pl/mz). En café (Alta Verapaz, Sacatepéquez), se cosechan y pesan 25 cafetos muestra en libras de café cereza y se convierte a café pergamino seco usando la relación estándar Anacafé de 5:1 (rango habitual 4.5:1 a 5:1).'
          ]
        },
        {
          heading: '2. Ajuste obligatorio a 14 % de humedad comercial en granos básicos',
          paragraphs: [
            'El maíz recién cosechado suele tener entre 18 % y 24 % de humedad. Si proyectas ese peso húmedo como si fuera grano seco comercial, sobreestimas falsamente la cosecha entre 5 % y 12 % (estás pesando agua que se evaporará al secar y que pudriría el grano en silo).',
            'Por conservación de materia seca, el peso ajustado al 14 % de humedad comercial (86 % de materia seca) se obtiene con la ecuación exacta: Peso_14% = Peso_campo × (100 − %H_campo) ÷ (100 − 14) = Peso_campo × (100 − %H_campo) ÷ 86.'
          ],
          highlight:
            'Equivalencia maestra para todo agrónomo en Guatemala: 1 qq/mz = 45.36 kg ÷ 0.70 ha = 64.80 kg/ha = 0.0648 t/ha; y a la inversa, 1 t/ha = 15.4321 qq/mz.'
        },
        {
          heading: '3. Rendimiento comercial, descarte y planificación logística',
          paragraphs: [
            'En hortalizas y frutales (tomate, papa, aguacate), nunca proyectes la logística usando el peso biológico total del surco. Clasifica la muestra del aforo separando calidad primera, segunda y descarte (golpe de sol, daño de insecto, pudrición o calibre fuera de norma).',
            'Con el rendimiento comercial neto proyecta cajas reales de 50 lb (22.68 kg), sacos de 100 lb, jornales de corte diario y fletes necesarios antes de iniciar la recolección.'
          ]
        }
      ],
      referenceTable: {
        title: 'Protocolos de aforo y rendimientos de referencia en Guatemala',
        headers: ['Cultivo', 'Muestra recomendada', 'Referencia qq/mz', 'Equivalencia t/ha'],
        rows: [
          ['Maíz grano (14 % H)', '5 tramos × 5 m × Ds', '70–100 qq/mz', '4.54–6.48 t/ha'],
          ['Frijol negro (14 % H)', '5 cuadros de 2 m²', '20–30 qq/mz', '1.30–1.94 t/ha'],
          ['Tomate campo abierto', '20 plantas (comercial)', '≈ 1,852 cajas 50 lb/mz', '≈ 60.0 t/ha (3 kg/pl)'],
          ['Café pergamino seco', '25 cafetos (rel. 5:1)', '30–45 qq perg./mz', '1.94–2.92 t/ha'],
          ['Conversión maestra', '1 mz = 0.70 ha; 45.36 kg', 't/ha × 15.4321', 'qq/mz × 0.0648']
        ]
      },
      formulas: [
        {
          label: 'Ajuste de Grano a 14 % de Humedad Comercial',
          expression: 'Peso_14% = Peso_campo × (100 − %H_campo) ÷ 86',
          note: 'Conserva exacta la materia seca al pasar de la humedad de campo al estándar comercial de 14 %.'
        },
        {
          label: 'Proyección de Rendimiento en qq/mz',
          expression: 'R (qq/mz) = (kg_muestra_14% ÷ m²_muestra) × 7,000 ÷ 45.36',
          note: 'Usa siempre el peso ya corregido a 14 % de humedad en granos básicos.'
        },
        {
          label: 'Conversión Maestra qq/mz ↔ t/ha',
          expression: '1 qq/mz = 64.80 kg/ha = 0.0648 t/ha | 1 t/ha = 15.4321 qq/mz',
          note: 'Se deduce directamente de 45.36 kg/qq ÷ 0.70 ha/mz = 64.80 kg/ha.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Aforas maíz en Jutiapa cosechando 5 estaciones de 5 m lineales en surcos a Ds = 0.80 m (Área = 20 m²). El grano desgranado pesa 12.90 kg a 20 % de humedad. Calcula el peso ajustado al 14 % y el rendimiento en t/ha y qq/mz.',
          steps: [
            'Verifica el área muestreada: 5 × 5 m × 0.80 m = 20.0 m².',
            'Ajusta a 14 % de humedad: Peso_14% = 12.90 × (100 − 20) ÷ 86 = 12.90 × 80 ÷ 86 = 12.00 kg exactos.',
            'Proyecta a hectárea: (12.00 ÷ 20.0) × 10,000 = 6,000 kg/ha = 6.00 t/ha.',
            'Proyecta a qq/mz: (12.00 ÷ 20.0) × 7,000 ÷ 45.36 = 92.59 qq/mz (verificación: 6.00 ÷ 0.0648 = 92.59 qq/mz).'
          ],
          answer: 'Peso ajustado = 12.00 kg | Rendimiento = 6.00 t/ha = 92.59 qq/mz'
        },
        {
          level: 'Intermedio',
          problem:
            'Estimas un lote de frijol negro en Petén por componentes de rendimiento: 18 plantas/m², 10 vainas/planta, 5 granos/vaina y PMS = 200 g (0.20 g por grano ya al 14 %). Calcula el rendimiento en t/ha y qq/mz.',
          steps: [
            'Calcula granos totales por metro cuadrado: 18 × 10 × 5 = 900 granos/m².',
            'Multiplica por el peso individual del grano: 900 × 0.20 g = 180 g/m² = 0.18 kg/m².',
            'Proyecta a hectárea: 0.18 × 10,000 = 1,800 kg/ha = 1.80 t/ha.',
            'Convierte a quintales por manzana: 1,800 ÷ 64.80 = 27.78 qq/mz.'
          ],
          answer: '1,800 kg/ha (1.80 t/ha) = 27.78 qq/mz'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'En Cobán aforas un cafetal de 3,500 cafetos/mz cosechando 25 cafetos representativos que promedian 6.0 lb de café cereza/cafeto. Proyecta la cosecha en qq cereza/mz, qq pergamino seco/mz (relación 5:1) y t/ha.',
          steps: [
            'Calcula producción total de cereza en libras/mz: 3,500 × 6.0 = 21,000 lb cereza/mz.',
            'Convierte libras a quintales cereza: 21,000 ÷ 100 = 210.0 qq cereza/mz.',
            'Aplica la relación estándar 5:1 para pergamino seco: 210.0 ÷ 5 = 42.0 qq pergamino seco/mz.',
            'Convierte pergamino seco a t/ha: 42.0 × 0.0648 = 2.72 t/ha.'
          ],
          answer: '210 qq cereza/mz = 42.0 qq pergamino seco/mz (2.72 t/ha)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Proyectar maíz cosechado al 22 % de humedad sin descontar agua al 14 % comercial.',
          correction: 'Sin ajuste sobrestimas el rendimiento vendible en ~9.3 % y arriesgas pérdidas por hongos en almacenamiento.'
        },
        {
          mistake: 'Tomar la muestra del aforo únicamente en el sector más frondoso del terreno.',
          correction: 'Distribuye siempre al menos 5 estaciones en "W" para incluir zonas buenas y regulares sin sesgo optimista.'
        }
      ],
      agronomyConnection:
        'Aporta la base cuantitativa para Diseños Experimentales para la Agricultura, Estadística para la Toma de Decisiones y Cultivos Agroforestales (Café, Cacao y Cardamomo).',
      masteryChecklist: [
        'Ejecuto aforos precosecha representativos mediante surcos muestra o componentes del rendimiento.',
        'Ajusto muestras de grano húmedo al estándar comercial de 14 % conservando la materia seca.',
        'Convierto con exactitud entre qq/mz, kg/ha y t/ha utilizando el factor 0.0648.'
      ],
      practiceChecks: [
        {
          id: 'pa2-m7-c1',
          question: 'Un lote tecnificado de maíz rinde 100 qq/mz al 14 % de humedad. Usando la conversión exacta (1 qq/mz = 0.0648 t/ha), ¿a cuántas toneladas por hectárea equivale?',
          options: [
            '4.54 t/ha',
            '6.48 t/ha',
            '7.00 t/ha',
            '10.00 t/ha'
          ],
          correctIndex: 1,
          explanation:
            'La opción B es correcta: 100 qq/mz × 0.0648 = 6.48 t/ha exactos (100 × 45.36 kg ÷ 0.70 ha = 6,480 kg/ha = 6.48 t/ha).'
        },
        {
          id: 'pa2-m7-c2',
          question: 'Cosechas 21.5 kg de grano de maíz en una muestra con 20 % de humedad. ¿Cuál es su peso equivalente ajustado al 14 % de humedad comercial?',
          options: [
            '21.5 kg',
            '18.5 kg',
            '17.2 kg',
            '20.0 kg'
          ],
          correctIndex: 3,
          explanation:
            'La opción D es correcta: Peso_14% = 21.5 × (100 − 20) ÷ 86 = (21.5 × 80) ÷ 86 = 1,720 ÷ 86 = 20.0 kg exactos.'
        }
      ]
    },
    {
      id: 'pa2-m8',
      number: 8,
      level: 'Dominio',
      readingTime: '24 min',
      accentHue: '#1a5436',
      title: 'Bitácora, Estructura de Costos, Presupuesto Parcial y Equilibrio',
      subtitle:
        'Convierte tus registros de campo en decisiones financieras sólidas: costos directos, presupuesto parcial, B/C y punto de equilibrio.',
      objectives: [
        'Clasificar con rigor los registros de la bitácora en Costos Directos (Variables) y Costos Indirectos (Fijos) por manzana.',
        'Aplicar el presupuesto parcial (metodología CIMMYT/ICTA) calculando la Tasa de Retorno Marginal (TRM %) para evaluar mejoras técnicas.',
        'Calcular e interpretar Margen Neto, relación Beneficio/Costo (B/C), Costo Unitario y Punto de Equilibrio (PE) con sensibilidad de precios.'
      ],
      fieldHook:
        'Un lote de tomate puede cosechar 600 cajas impecables y aun así generar pérdida si el costo unitario llegó a Q60 por caja y el mercado pagó Q55. El ingeniero agrónomo completo domina tanto el cultivo en campo como los números que sostienen a la familia productora.',
      keyTerms: [
        {
          term: 'Costos Directos (Variables)',
          definition:
            'Rubros que cambian según el manejo o volumen cosechado: semilla, fertilizantes, fitosanitarios, jornales de labor, empaque y fletes.'
        },
        {
          term: 'Costos Indirectos (Fijos)',
          definition:
            'Gastos que ocurren independientemente del rendimiento obtenido: arrendamiento de tierra, depreciación de equipo de riego y administración.'
        },
        {
          term: 'Presupuesto Parcial y TRM %',
          definition:
            'Método CIMMYT/ICTA que evalúa un cambio puntual comparando el aumento del beneficio neto (ΔBN) contra los costos que varían (ΔCV).'
        },
        {
          term: 'Punto de Equilibrio (PE)',
          definition:
            'Rendimiento mínimo (qq/mz o cajas) necesario para cubrir el costo total al precio de venta vigente (PE = CT ÷ Precio; Margen Neto = 0).'
        }
      ],
      sections: [
        {
          heading: '1. Bitácora técnica de trazabilidad y estructura real de costos',
          paragraphs: [
            'Una bitácora profesional registra cada fecha, labor, producto, dosis, jornales y facturas, garantizando trazabilidad técnica y contable. Para analizar rentabilidad separa siempre Costos Directos o Variables (semilla, fertilizantes, plaguicidas, jornales por labor, combustible de riego, cajas y cosecha) de Costos Indirectos o Fijos (arrendamiento o costo de oportunidad de la tierra, depreciación de bombas/equipo y gastos administrativos).',
            'Incluir el valor real de la mano de obra familiar y de la tierra propia evita espejismos financieros: una parcela solo es verdaderamente rentable cuando remunera todos los recursos invertidos y deja un margen neto positivo.'
          ]
        },
        {
          heading: '2. Presupuesto parcial (CIMMYT/ICTA) para evaluar cambios tecnológicos',
          paragraphs: [
            'Cuando deseas decidir si conviene adoptar una práctica específica (por ejemplo, añadir fertilización fraccionada más aporque frente al manejo testigo), no hace falta reconstruir toda la contabilidad de la finca: el presupuesto parcial aísla únicamente los Costos que Varían (CV) entre ambas alternativas y calcula el Beneficio Neto Parcial (BN = Ingreso Bruto − CV).',
            'Luego se calcula la Tasa de Retorno Marginal: TRM (%) = (ΔBN ÷ ΔCV) × 100, que expresa cuántos quetzales netos adicionales genera cada Q100 invertidos extra en la nueva práctica.'
          ],
          highlight:
            'Criterio CIMMYT en fincas de pequeños y medianos productores: una innovación agrícola se recomienda en campo cuando su TRM supera al menos el 100 %, cubriendo costo de capital y riesgo climático o de precio.'
        },
        {
          heading: '3. Margen Neto, B/C, Costo Unitario y Punto de Equilibrio',
          paragraphs: [
            'Al cerrar el ciclo se calculan cinco indicadores ejecutivos: Ingreso Bruto (IB = Rendimiento × Precio), Costo Total (CT = CD + CI), Margen Neto (MN = IB − CT), relación Beneficio/Costo (B/C = IB ÷ CT; debe superar 1.0 para ganar) y Costo Unitario (CU = CT ÷ Rendimiento), que marca el precio mínimo al cual puedes vender sin perder dinero.',
            'El Punto de Equilibrio en rendimiento (PE = CT ÷ Precio) indica exactamente cuántos quintales por manzana o cajas debes cosechar para salir tablas. Evaluar escenarios de precio bajo y alto (análisis de sensibilidad) protege a la finca frente a la volatilidad típica de hortalizas y granos.'
          ]
        }
      ],
      referenceTable: {
        title: 'Rubros de costos e indicadores financieros de parcela',
        headers: ['Rubro / Indicador', 'Clasificación', 'Ejemplos en Guatemala', 'Criterio de decisión'],
        rows: [
          ['Insumos directos', 'Costo Directo (CD)', 'Semilla, Urea, fungicidas', 'Optimizar con %VC y análisis suelo'],
          ['Mano obra y cosecha', 'Costo Directo (CD)', 'Jornales, cajas, flete', 'Registrar horas y rendimiento real'],
          ['Tierra y equipo', 'Costo Indirecto (CI)', 'Renta tierra, depreciación', 'Incluir siempre costo de oportunidad'],
          ['Relación B/C y MN', 'Rentabilidad global', 'IB ÷ CT y IB − CT', 'Rentable si B/C > 1.0 y MN > Q0'],
          ['PE y TRM (%)', 'Riesgo y cambio', 'CT ÷ Precio; ΔBN ÷ ΔCV', 'Cosecha > PE; adoptar si TRM ≥ 100 %']
        ]
      },
      formulas: [
        {
          label: 'Costo Total, Margen Neto y Relación B/C',
          expression: 'CT = CD + CI | MN = IB − CT | B/C = IB ÷ CT',
          note: 'B/C = 1.43 significa que por cada Q1.00 invertido regresan Q1.43 (Q0.43 de ganancia neta).'
        },
        {
          label: 'Punto de Equilibrio y Costo Unitario',
          expression: 'PE (qq/mz) = CT ÷ Precio | Costo Unitario = CT ÷ Rendimiento',
          note: 'Si el precio de mercado cae por debajo del Costo Unitario, la parcela opera en pérdida.'
        },
        {
          label: 'Tasa de Retorno Marginal (Presupuesto Parcial)',
          expression: 'TRM (%) = (ΔBeneficio Neto ÷ ΔCostos que Varían) × 100',
          note: 'Umbral mínimo recomendado en agricultura comercial de campo (CIMMYT): TRM ≥ 100 %.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Una parcela de 1 mz de maíz en el Oriente registra CD = Q9,000 (insumos Q4,200 + mano de obra Q3,600 + mecanización/flete Q1,200) y CI = Q2,200 (arrendamiento Q1,500 + depreciación/imprevistos Q700). Cosecha 80 qq/mz vendidos a Q200/qq. Calcula CT, IB, MN, B/C, Costo Unitario y PE.',
          steps: [
            'Calcula Costo Total e Ingreso Bruto: CT = 9,000 + 2,200 = Q11,200/mz; IB = 80 × Q200 = Q16,000/mz.',
            'Calcula Margen Neto y relación B/C: MN = 16,000 − 11,200 = Q4,800/mz; B/C = 16,000 ÷ 11,200 = 1.43.',
            'Calcula Costo Unitario: 11,200 ÷ 80 = Q140.00 por quintal producido.',
            'Calcula Punto de Equilibrio: PE = 11,200 ÷ 200 = 56.0 qq/mz (margen de seguridad de 24 qq/mz).'
          ],
          answer: 'CT = Q11,200, MN = Q4,800/mz, B/C = 1.43, Costo Unitario = Q140/qq, PE = 56 qq/mz'
        },
        {
          level: 'Intermedio',
          problem:
            'Evalúa con presupuesto parcial la adopción de fertilización fraccionada más aporque en 1 mz de frijol (precio Q450/qq): Testigo CV = Q1,800 con 18 qq/mz; Alternativa CV = Q2,600 con 23 qq/mz. Calcula ΔCV, ΔBN y TRM %.',
          steps: [
            'Calcula Beneficio Neto Parcial del Testigo: IB = 18 × 450 = Q8,100 → BN₁ = 8,100 − 1,800 = Q6,300.',
            'Calcula Beneficio Neto Parcial de la Alternativa: IB = 23 × 450 = Q10,350 → BN₂ = 10,350 − 2,600 = Q7,750.',
            'Calcula incrementos marginales: ΔCV = 2,600 − 1,800 = +Q800; ΔBN = 7,750 − 6,300 = +Q1,450.',
            'Calcula TRM %: (1,450 ÷ 800) × 100 = 181.25 % (> 100 %, práctica altamente recomendable).'
          ],
          answer: 'ΔCV = Q800, ΔBN = Q1,450 y TRM = 181.25 % (supera el mínimo de 100 %)'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'En 0.5 mz de tomate tutorado tu Costo Total es Q36,000 y cosechas 600 cajas comerciales de 50 lb. Calcula el Costo Unitario y analiza dos escenarios de mercado: precio bajo Q55/caja y precio bueno Q90/caja.',
          steps: [
            'Calcula el Costo Unitario: 36,000 ÷ 600 = Q60.00/caja (precio mínimo de equilibrio).',
            'Escenario bajo (Q55/caja): IB = 600 × 55 = Q33,000; MN = −Q3,000; B/C = 33,000 ÷ 36,000 = 0.92 (pérdida).',
            'Escenario bueno (Q90/caja): IB = 600 × 90 = Q54,000; MN = +Q18,000; B/C = 54,000 ÷ 36,000 = 1.50.',
            'Punto de Equilibrio a Q90/caja: PE = 36,000 ÷ 90 = 400 cajas (sobran 200 cajas de ganancia neta).'
          ],
          answer: 'CU = Q60/caja | A Q55: MN = −Q3,000 (B/C 0.92) | A Q90: MN = +Q18,000 (B/C 1.50; PE = 400 cajas)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Omitir el costo de la mano de obra familiar y el alquiler de la tierra propia al cerrar los costos de parcela.',
          correction: 'Valora siempre los jornales familiares y el costo de oportunidad de la tierra para conocer la rentabilidad real del negocio.'
        },
        {
          mistake: 'Recomendar una tecnología nueva solo porque rinde 4 qq/mz más sin verificar si paga su costo adicional.',
          correction: 'Calcula siempre la TRM % con presupuesto parcial; si la TRM es inferior a 100 %, el riesgo no compensa la inversión.'
        }
      ],
      agronomyConnection:
        'Cierra el ciclo práctico preparando directamente Economía Agrícola, Administración Agrícola, Formulación y Evaluación de Proyectos Agrícolas y Sistemas de Certificación Agrícola e Industrial.',
      masteryChecklist: [
        'Clasifico cada gasto de la bitácora de campo en Costos Directos (Variables) y Costos Indirectos (Fijos).',
        'Aplico presupuesto parcial y calculo TRM % para evaluar económicamente mejoras agronómicas.',
        'Calculo e interpreto Margen Neto, B/C, Costo Unitario y Punto de Equilibrio ante cambios de precio.'
      ],
      practiceChecks: [
        {
          id: 'pa2-m8-c1',
          question: 'El costo total de producir 1 mz de maíz es Q10,800 y el precio de venta en finca es Q180/qq. ¿Cuál es el Punto de Equilibrio (PE) en quintales por manzana?',
          options: [
            '60.0 qq/mz',
            '45.0 qq/mz',
            '75.0 qq/mz',
            '90.0 qq/mz'
          ],
          correctIndex: 0,
          explanation:
            'La opción A es correcta: PE = Costo Total ÷ Precio de venta = 10,800 ÷ 180 = 60.0 qq/mz para cubrir exactamente los costos.'
        },
        {
          id: 'pa2-m8-c2',
          question: '¿Cuál de los siguientes rubros corresponde a un Costo Indirecto (Fijo) dentro de la estructura de costos de una parcela comercial?',
          options: [
            'Compra de sacos de Urea y semilla certificada para el ciclo.',
            'Pago de jornales de cosecha y cajas de empaque por volumen producido.',
            'Arrendamiento de la tierra y depreciación anual del equipo de riego.',
            'Compra de insecticida para controlar un brote puntual de cogollero.'
          ],
          correctIndex: 2,
          explanation:
            'La opción C es correcta: el arrendamiento de tierra y la depreciación del equipo de riego ocurren independientemente de cuánto se coseche, por lo que son Costos Indirectos (Fijos).'
        }
      ]
    }
  ],
  approvalExam: [
    {
      id: 'ex-pa2-1',
      courseName: 'Prácticas Agronómicas II',
      question:
        'Un lote comercial tecnificado mide 4.2 hectáreas. Utilizando el estándar operativo de Guatemala (1 mz = 0.70 ha), ¿a cuántas manzanas equivale exactamente?',
      options: [
        '2.94 mz',
        '6.00 mz',
        '4.20 mz',
        '7.00 mz'
      ],
      correctIndex: 1,
      explanation:
        'La opción B es correcta: 4.2 ha ÷ 0.70 ha/mz = 6.00 mz exactos (verificación: 6.00 × 7,000 m² = 42,000 m² = 4.2 ha).'
    },
    {
      id: 'ex-pa2-2',
      courseName: 'Prácticas Agronómicas II',
      question:
        'Si el requerimiento teórico de semilla de frijol es 60 lb/mz y tu lote presenta un Valor Cultural (%VC) de 80 %, ¿cuántas libras reales debes sembrar por manzana?',
      options: [
        '48 lb/mz',
        '60 lb/mz',
        '68 lb/mz',
        '75 lb/mz'
      ],
      correctIndex: 3,
      explanation:
        'La opción D es correcta: Semilla real = Semilla teórica ÷ (%VC ÷ 100) = 60 ÷ 0.80 = 75 lb/mz para asegurar la población objetivo.'
    },
    {
      id: 'ex-pa2-3',
      courseName: 'Prácticas Agronómicas II',
      question:
        'En una parcela de pepino tutorado con 10 surcos de 30 m de largo colocarás postes cada 3 m a lo largo de cada surco. ¿Cuántos postes necesitas en total?',
      options: [
        '100 postes',
        '90 postes',
        '110 postes',
        '120 postes'
      ],
      correctIndex: 2,
      explanation:
        'La opción C es correcta: postes por surco = (30 ÷ 3) + 1 = 11 postes; en 10 surcos se requieren 10 × 11 = 110 postes totales.'
    },
    {
      id: 'ex-pa2-4',
      courseName: 'Prácticas Agronómicas II',
      question:
        'En el deshije técnico de banano y plátano en Guatemala, ¿qué estructura se busca conservar en cada cepa para sostener producción continua sin competencia excesiva?',
      options: [
        'La unidad productiva Madre–Hijo de espada–Nieto, eliminando hijos de agua y excedentes.',
        'Todos los hijos de agua que broten alrededor de la cepa para dar más sombra al suelo.',
        'Únicamente la planta madre, cortando todos los hijos hasta después de cosechar el racimo.',
        'Cinco hijos de igual tamaño simultáneamente para cosechar cinco racimos juntos.'
      ],
      correctIndex: 0,
      explanation:
        'La opción A es correcta: conservar la secuencia Madre–Hijo de espada–Nieto asegura continuidad de cosecha y máximo vigor de racimo.'
    },
    {
      id: 'ex-pa2-5',
      courseName: 'Prácticas Agronómicas II',
      question:
        'Al calibrar una cinta de goteo colocas un vaso colector exactamente durante 6 minutos (0.1 h) y recolectas 150 mL. ¿Cuál es el caudal real del gotero en litros por hora (L/h)?',
      options: [
        '0.15 L/h',
        '0.90 L/h',
        '1.50 L/h',
        '15.0 L/h'
      ],
      correctIndex: 2,
      explanation:
        'La opción C es correcta: en 6 minutos (1/10 de hora) se multiplica por 10 para obtener 1,500 mL/h, lo que equivale exactamente a 1.50 L/h.'
    },
    {
      id: 'ex-pa2-6',
      courseName: 'Prácticas Agronómicas II',
      question:
        'En una evaluación de severidad foliar con escala 0–4 sobre 25 hojas obtienes: 10 en grado 0, 5 en grado 1, 5 en grado 2, 5 en grado 3 y 0 en grado 4. ¿Cuál es el Índice de Severidad (IS %)?',
      options: [
        '30.0 %',
        '60.0 %',
        '15.0 %',
        '40.0 %'
      ],
      correctIndex: 0,
      explanation:
        'La opción A es correcta: Σ(nᵢ × vᵢ) = (10×0) + (5×1) + (5×2) + (5×3) + (0×4) = 30; IS % = [ 30 ÷ (25 × 4) ] × 100 = (30 ÷ 100) × 100 = 30.0 %.'
    },
    {
      id: 'ex-pa2-7',
      courseName: 'Prácticas Agronómicas II',
      question:
        'En una muestra de aforo de 10 m² de frijol cosechas 1.62 kg de grano limpio ya al 14 % de humedad. ¿Cuál es el rendimiento proyectado en qq/mz (1 mz = 7,000 m², 1 qq = 45.36 kg)?',
      options: [
        '16.2 qq/mz',
        '35.7 qq/mz',
        '20.0 qq/mz',
        '25.0 qq/mz'
      ],
      correctIndex: 3,
      explanation:
        'La opción D es correcta: (1.62 ÷ 10) × 7,000 ÷ 45.36 = 1,134 ÷ 45.36 = 25.0 qq/mz exactos.'
    },
    {
      id: 'ex-pa2-8',
      courseName: 'Prácticas Agronómicas II',
      question:
        'Una manzana de frijol registró Costos Totales de Q9,600 e Ingreso Bruto de Q12,000 (24 qq vendidos a Q500/qq). ¿Cuáles son su relación B/C y su Margen Neto?',
      options: [
        'B/C = 0.80 y Margen Neto = −Q2,400/mz',
        'B/C = 1.25 y Margen Neto = Q2,400/mz',
        'B/C = 1.25 y Margen Neto = Q9,600/mz',
        'B/C = 2.40 y Margen Neto = Q12,000/mz'
      ],
      correctIndex: 1,
      explanation:
        'La opción B es correcta: B/C = 12,000 ÷ 9,600 = 1.25 y Margen Neto = 12,000 − 9,600 = Q2,400/mz (con Punto de Equilibrio de 19.2 qq/mz).'
    }
  ]
};
