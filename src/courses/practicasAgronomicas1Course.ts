import type { DeepProgressiveCourse } from '../progressiveCourses';

export const PRACTICAS_AGRONOMICAS_1_COURSE: DeepProgressiveCourse = {
  courseName: 'Prácticas Agronómicas I',
  tagline:
    'Ruta práctica completa en 8 módulos: desde seguridad, herramientas y trazado con Nivel A hasta prueba de germinación, densidad de siembra, calibración de bomba de mochila y bitácora técnica de campo.',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [
    {
      id: 'pa1-m1',
      number: 1,
      level: 'Desde Cero',
      readingTime: '18 min',
      accentHue: '#2d6328',
      title: 'Seguridad en Campo, Herramientas Manuales y Ergonomía Agrícola',
      subtitle: 'Tu primer día en parcela: cómo trabajar con eficiencia, cuidar tu cuerpo y prevenir accidentes evitables.',
      objectives: [
        'Identificar el uso correcto, filo y mantenimiento de las principales herramientas manuales agrícolas en Guatemala.',
        'Aplicar normas esenciales de seguridad en campo (vestimenta, hidratación, distancia de seguridad y primeros auxilios).',
        'Adoptar posturas ergonómicas para reducir fatiga lumbar y lesiones durante jornadas prácticas.'
      ],
      fieldHook:
        'En el primer día de campo se nota al instante quién se preparó como ingeniero: botas con suela antideslizante, sombrero, agua suficiente, azadón bien encabado y afilado, y distancia de seguridad entre compañeros para evitar heridas graves con machete o piocha.',
      keyTerms: [
        { term: 'Herramienta de Labranza Manual', definition: 'Implemento impulsado por fuerza humana para voltear, mullir, surcar o limpiar el suelo (azadón, piocha, pala recta, rastrillo).' },
        { term: 'Distancia de Seguridad', definition: 'Separación mínima obligatoria (al menos 3 metros) entre personas trabajando con machete, azadón o piocha para prevenir impactos accidentales.' },
        { term: 'Desinfección de Herramientas', definition: 'Limpieza con alcohol al 70 % o hipoclorito diluido (cloro al 1–2 %) entre plantas o lotes para evitar diseminar hongos y bacterias fitopatógenas.' },
        { term: 'Ergonomía Agrícola', definition: 'Adaptación del largo del mango, técnica de carga y ritmo de pausas al cuerpo humano para maximizar rendimiento sin lesiones.' }
      ],
      sections: [
        {
          heading: '1. Vestimenta y protocolo de seguridad en toda práctica de campo',
          paragraphs: [
            'La parcela agrícola presenta riesgos reales: radiación UV intensa, deshidratación, golpes de calor, herramientas cortantes, picaduras de insectos y resbalones en laderas húmedas. Nunca ingreses a una práctica en sandalias, pantaloneta corta o sin agua.',
            'El equipo mínimo personal del agroestudiante incluye: botas de hule o cuero con buen agarre, pantalón resistente, camisa manga larga transpirable, sombrero o gorra, bloqueador solar, guantes de cuero o nitrilo, libreta de campo resistente y al menos 1.5 litros de agua limpia.'
          ],
          highlight: 'Regla innegociable en cuadrilla: mantén siempre ≥ 3 metros de distancia al usar machete o azadón, y nunca lances herramientas de mano en mano.'
        },
        {
          heading: '2. Herramientas manuales clave y para qué sirve cada una',
          paragraphs: [
            'Cada herramienta cumple una función específica: el AZADÓN deshierba, forma camas y aporca; la PIOCHA o pico rompe suelos compactados y pedregosos; la PALA RECTA toma muestras de suelo y perfila bordes de camas; la PALA CUCHARA carga sustrato y compost; el RASTRILLO nivela la cama fina y retira terrones y piedras; el MACHETE limpia maleza gruesa y corta rastrojo; la TIJERA DE PODAR realiza cortes limpios sin desgarrar tejido vegetal.'
          ]
        },
        {
          heading: '3. Mantenimiento, filo y desinfección sanitaria',
          paragraphs: [
            'Una herramienta sucia y sin filo exige el doble de esfuerzo y daña a las plantas. Al terminar cada jornada: 1) Retira toda la tierra húmeda con cepillo o agua; 2) Seca completamente el metal; 3) Aplica una fina película de aceite mineral para evitar oxidación; 4) Guarda siempre con los filos protegidos y hacia abajo.',
            'Cuando podes plantas o cortes esquejes, desinfecta la tijera al pasar de una planta a otra con cloro diluido (enjuagando luego con agua limpia para no corroer el acero) o alcohol al 70 % para frenar enfermedades vasculares.'
          ]
        }
      ],
      referenceTable: {
        title: 'Catálogo práctico de herramientas manuales en Prácticas Agronómicas I',
        headers: ['Herramienta', 'Labor principal', 'Error común al usarla', 'Cuidado clave'],
        rows: [
          ['Azadón', 'Deshierbe, formación de camas y aporque', 'Usar mango flojo o demasiado corto', 'Revisar cuña del cabo y mantener filo en bisel'],
          ['Piocha / Pico', 'Rotura de suelo duro y excavación de hoyos', 'Trabajar a menos de 3 m de compañeros', 'Verificar ajuste firme antes de golpear'],
          ['Rastrillo metálico', 'Nivelación de cama y retiro de terrones', 'Dejarlo en el suelo con dientes hacia arriba', 'Colocar siempre con dientes hacia abajo'],
          ['Tijera de podar', 'Cortes limpios en brotes y hojas', 'Cortar ramas gruesas torciendo la hoja', 'Desinfectar entre plantas y lubricar eje']
        ]
      },
      formulas: [
        { label: 'Largo ergonómico del cabo', expression: 'Altura ideal del mango de azadón/rastrillo ≈ altura del pecho/hombro', note: 'Evita encorvar excesivamente la columna lumbar durante horas.' },
        { label: 'Desinfección rápida en campo', expression: 'Alcohol 70 %  ó  Cloro comercial (5 %) diluido 1:4 en agua (≈ 1 %)', note: 'Sumergir la cuchilla 15–30 segundos y secar tras terminar para evitar óxido.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Al revisar la parcela ves un rastrillo tirado boca arriba en el pasillo y dos estudiantes deshierbando a 1 metro de distancia uno del otro. ¿Qué dos acciones correctivas ejecutas de inmediato?',
          steps: [
            'Coloca el rastrillo inmediatamente con los dientes hacia abajo o recostado en la zona designada de herramientas (pisar un rastrillo boca arriba provoca golpes faciales graves).',
            'Detén un instante a los estudiantes y sepáralos al menos a 3 metros (o en surcos alternos) antes de continuar usando azadón.'
          ],
          answer: 'Voltear/resguardar el rastrillo y establecer separación mínima de 3 m entre operarios'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un estudiante corta hojas enfermas con marchitez bacteriana en tomate y sin limpiar la tijera pasa a podar plantas sanas. ¿Cuál es el riesgo y cómo se evita?',
          steps: [
            'La savia infectada sobre la hoja metálica actúa como vector mecánico directo, inoculando bacterias en las heridas frescas de las plantas sanas.',
            'Solución: podar SIEMPRE primero las plantas sanas, dejar las enfermas al final y desinfectar la tijera con solución desinfectante entre plantas.'
          ],
          answer: 'Evitar transmisión mecánica podando sanas primero y desinfectando la tijera constantemente'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Dejar azadones, rastrillos o machetes tirados entre la maleza alta donde nadie los ve.',
          correction: 'Designa siempre un área visible y despejada ("estación de herramientas") para colocar cada implemento cuando no se usa.'
        },
        {
          mistake: 'Levantar sacos de compost de 45 kg doblando la espalda con las piernas estiradas.',
          correction: 'Flexiona siempre las rodillas manteniendo la espalda recta y acerca la carga al cuerpo.'
        }
      ],
      agronomyConnection:
        'La disciplina en seguridad, higiene de herramientas y ergonomía te acompaña desde el primer vivero hasta la administración de fincas certificadas GlobalG.A.P.',
      masteryChecklist: [
        'Selecciono la herramienta exacta para cada labor de campo y aplico su mantenimiento.',
        'Cumplo las reglas de distancia (≥ 3 m), vestimenta y manejo seguro de filos.',
        'Desinfecto herramientas de corte para prevenir contagio de enfermedades.'
      ],
      practiceChecks: [
        {
          id: 'pa1-m1-c1',
          question: '¿Cuál es la distancia mínima de seguridad recomendada entre compañeros trabajando con azadón, machete o piocha?',
          options: ['1 metro', 'Al menos 3 metros', 'No hace falta distancia si usan guantes', '0.5 metros'],
          correctIndex: 1,
          explanation: 'Mantener al menos 3 metros de separación evita impactos accidentales con herramientas de mango largo o filo.'
        },
        {
          id: 'pa1-m1-c2',
          question: '¿Por qué es obligatorio desinfectar las tijeras de podar entre plantas cuando existen síntomas de enfermedad en el lote?',
          options: [
            'Para evitar transmitir bacterias, hongos o virus en la savia hacia plantas sanas',
            'Solo por estética de la herramienta',
            'Para fertilizar el corte',
            'Para que corten ramas más gruesas'
          ],
          correctIndex: 0,
          explanation: 'Las cuchillas contaminadas con savia son una de las vías más rápidas de diseminación mecánica de patógenos.'
        }
      ]
    },
    {
      id: 'pa1-m2',
      number: 2,
      level: 'Introducción',
      readingTime: '20 min',
      accentHue: '#6e4a20',
      title: 'Diagnóstico Inicial de Parcela: Suelo al Tacto, Pendiente y Drenaje',
      subtitle: 'Aprende a "leer" un terreno antes de sembrar: textura, materia orgánica, pendiente y exposición solar.',
      objectives: [
        'Estimar la textura del suelo (arenoso, franco o arcilloso) mediante la prueba práctica al tacto (cinta y bola).',
        'Medir el porcentaje de pendiente de un terreno con nivel y cinta para decidir prácticas de conservación.',
        'Evaluar señales de drenaje, compactación, historia del lote y exposición solar antes de planificar el cultivo.'
      ],
      fieldHook:
        'Antes de meter el arado o comprar semilla, un buen agrónomo camina todo el lote, huele y aprieta un puñado de tierra húmeda, observa hacia dónde corre el agua de lluvia y revisa qué malezas crecen ahí. Cinco minutos de diagnóstico evitan perder toda una siembra.',
      keyTerms: [
        { term: 'Textura del Suelo', definition: 'Proporción relativa de arena (partículas gruesas), limo (medias) y arcilla (muy finas); define infiltración y retención de agua.' },
        { term: 'Suelo Franco', definition: 'Mezcla equilibrada de arena, limo y arcilla considerada ideal para la mayoría de cultivos por combinar buena aireación y retención húmeda.' },
        { term: 'Pendiente (%)', definition: 'Inclinación del terreno expresada como metros de desnivel vertical por cada 100 metros horizontales: %P = (Δh / Δd) × 100.' },
        { term: 'Compactación (Pie de Arado)', definition: 'Capa endurecida bajo la superficie que impide la penetración de raíces y provoca encharcamientos.' }
      ],
      sections: [
        {
          heading: '1. Prueba práctica de textura al tacto (método de la bola y cinta)',
          paragraphs: [
            'Toma un puñado de suelo sin piedras, humedécelo poco a poco hasta formar una masa moldeable (sin gotear) y apriétalo entre el pulgar y el índice formando una cinta. Si se siente áspero, granuloso y NO forma bola ni cinta: predomina la ARENA (drena muy rápido, retiene pocos nutrientes).',
            'Si forma una bola suave y una cinta corta de 2–4 cm que se rompe fácil y se siente sedosa: es un suelo FRANCO (equilibrado). Si es pegajoso, plástico y forma una cinta larga y brillante de más de 5 cm sin quebrarse: predomina la ARCILLA (retiene mucha agua y nutrientes, pero se encharca y compacta fácil si se trabaja muy mojado).'
          ],
          highlight: 'Prueba del punto de labranza ("sazón"): aprieta un terrón en la mano; si al tocarlo con el dedo se desmorona suavemente sin pegarse, el suelo está en punto óptimo para trabajar.'
        },
        {
          heading: '2. Cálculo de pendiente y señales de drenaje en el lote',
          paragraphs: [
            'Medir la pendiente es indispensable en Guatemala: si un terreno sube o baja 1.5 metros a lo largo de 10 metros horizontales, su pendiente es (1.5 ÷ 10) × 100 = 15 %. Con pendientes menores al 4 % puedes trabajar surcos rectos con drenaje suave; arriba del 8–12 % es OBLIGATORIO trazar en curvas a nivel para frenar la erosión.',
            'Observa también el color del suelo y las plantas indicadoras: suelos oscuros y con lombrices indican buena materia orgánica; manchas grisáceas/azuladas o juncos delatan mal drenaje crónico.'
          ]
        },
        {
          heading: '3. Orientación solar y viento dominante',
          paragraphs: [
            'En zonas planas, orientar las camas o surcos en sentido Norte–Sur permite que ambos costados de las plantas reciban sol de mañana y de tarde por igual. Sin embargo, en laderas SIEMPRE prevalece la conservación del suelo (curvas a nivel perpendiculares a la pendiente) sobre la orientación solar.'
          ]
        }
      ],
      referenceTable: {
        title: 'Guía rápida de interpretación de suelo al tacto en campo',
        headers: ['Clase textural', 'Sensación y cinta húmeda', 'Infiltración / Agua', 'Manejo práctico inicial'],
        rows: [
          ['Arenoso', 'Áspero, no forma bola ni cinta', 'Muy rápida / poca retención', 'Agregar compost y riegos frecuentes cortos'],
          ['Franco (ideal)', 'Suave, cinta corta de 2–4 cm', 'Equilibrada / óptima aireación', 'Mantener cobertura orgánica y rotación'],
          ['Arcilloso', 'Pegajoso, cinta larga > 5 cm', 'Lenta / riesgo de encharcamiento', 'Camas elevadas (25–30 cm) y buen drenaje']
        ]
      },
      formulas: [
        { label: 'Porcentaje de Pendiente', expression: 'Pendiente (%) = (Desnivel vertical Δh ÷ Distancia horizontal Δd) × 100', note: 'Ejemplo: 0.80 m de desnivel en 10 m horizontales = 8 % de pendiente.' },
        { label: 'Velocidad básica de infiltración', expression: 'I (cm/h) = Lámina infiltrada (cm) ÷ Tiempo (h)', note: 'Un hoyo de prueba que permanece con agua > 24 h alerta sobre drenaje deficiente.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Con una regla nivelada de 2.0 m colocada horizontalmente en una ladera, mides una caída vertical de 0.36 m en el extremo libre. ¿Cuál es el porcentaje de pendiente del lote?',
          steps: [
            'Identifica Δh = 0.36 m y Δd = 2.0 m.',
            'Aplica la fórmula: %P = (0.36 ÷ 2.0) × 100 = 0.18 × 100 = 18 %.',
            'Interpretación: al superar el 12 %, requiere obligatoriamente trazado en curvas a nivel y barreras vivas.'
          ],
          answer: '18 % de pendiente (requiere curvas a nivel obligatorias)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Al hacer la prueba al tacto el suelo forma una cinta pegajosa de 7 cm y ves charcos 12 horas después de llover. ¿Qué altura de cama debes construir para sembrar hortalizas?',
          steps: [
            'La cinta > 5 cm y el encharcamiento confirman un suelo ARCILLOSO con drenaje lento.',
            'Si siembras a ras del suelo, las raíces morirán por asfixia radicular (falta de O₂).',
            'Debes incorporar abundante materia orgánica (compost/broza) y levantar camas altas de 25 a 30 cm con drenajes perimetrales.'
          ],
          answer: 'Suelo arcilloso: construir camas elevadas de 25–30 cm, añadir materia orgánica y drenajes'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Labrar o voltear un suelo arcilloso cuando está saturado de agua (lodoso).',
          correction: 'Trabajar arcilla muy húmeda destruye su estructura formando terrones duros como ladrillos al secarse; espera al punto de sazón.'
        },
        {
          mistake: 'Orientar surcos a favor de la pendiente ("cuesta abajo") en una ladera.',
          correction: 'Los surcos cuesta abajo se convierten en canales de erosión que lavan toda la capa fértil en la primera tormenta.'
        }
      ],
      agronomyConnection:
        'Es el preludio práctico de Edafología I (4.º Semestre) y Conservación de Suelos y Agua (6.º Semestre).',
      masteryChecklist: [
        'Distingo suelos arenosos, francos y arcillosos mediante la prueba de la bola y cinta.',
        'Calculo el % de pendiente de una parcela con nivel y cinta métrica.',
        'Evalúo el punto de sazón y el drenaje antes de iniciar la preparación de camas.'
      ],
      practiceChecks: [
        {
          id: 'pa1-m2-c1',
          question: 'En una ladera mides un desnivel vertical de 1.2 m en una distancia horizontal de 10 m. ¿Qué pendiente tiene la parcela?',
          options: ['8.3 %', '120 %', '1.2 %', '12 %'],
          correctIndex: 3,
          explanation: 'Pendiente (%) = (1.2 ÷ 10) × 100 = 12 %.'
        },
        {
          id: 'pa1-m2-c2',
          question: 'Al humedecer una muestra de suelo y presionarla entre los dedos, forma una cinta larga (> 6 cm), brillante y muy pegajosa. ¿Qué textura predomina?',
          options: ['Turba pura', 'Arenosa', 'Arcillosa', 'Pedregosa'],
          correctIndex: 2,
          explanation: 'La alta plasticidad y cohesión que permite formar cintas largas es característica típica de suelos arcillosos.'
        }
      ]
    },
    {
      id: 'pa1-m3',
      number: 3,
      level: 'Fundamentos',
      readingTime: '21 min',
      accentHue: '#5c4720',
      title: 'Preparación de Terreno, Trazado con Nivel A y Construcción de Camas',
      subtitle: 'Cómo pasar de un terreno con maleza a camas mullidas, niveladas y protegidas contra la erosión.',
      objectives: [
        'Ejecutar en orden correcto las fases de preparación de terreno: limpieza, labranza, incorporación de abono y nivelación.',
        'Construir, calibrar y utilizar el Aparato A (Nivel A) para trazar curvas a nivel exactas en ladera.',
        'Trazar camas hortícolas con escuadra 3-4-5, estacas, pita y dimensiones ergonómicas estándar.'
      ],
      fieldHook:
        'Con tres varas de madera de 2 metros, un cordel y una piedra como plomada puedes construir un Nivel A en 15 minutos y trazar curvas a nivel exactas en cualquier ladera de Guatemala sin gastar un solo quetzal en equipo electrónico.',
      keyTerms: [
        { term: 'Aparato A (Nivel A)', definition: 'Herramienta rural de bajo costo en forma de letra "A" con plomada central que permite ubicar puntos de exactamente la misma elevación en ladera.' },
        { term: 'Curva a Nivel', definition: 'Línea imaginaria que une puntos del terreno con igual altura sobre el nivel del mar; frena la velocidad del agua de lluvia y evita erosión.' },
        { term: 'Regla 3-4-5', definition: 'Aplicación práctica del Teorema de Pitágoras (3² + 4² = 5²) con pita y estacas para formar esquinas perfectamente a 90° en campo.' },
        { term: 'Cama de Cultivo (Tablón)', definition: 'Franja elevada de suelo suelto (usualmente 1.0–1.2 m de ancho × 20–30 cm de alto) rodeada de pasillos para no pisar la zona de raíces.' }
      ],
      sections: [
        {
          heading: '1. Secuencia correcta de preparación de suelo (labranza conservacionista)',
          paragraphs: [
            '1) Limpieza y aprovechamiento de residuos: corta malezas antes de que produzcan semilla; NO quemes el rastrojo porque la quema mata microorganismos y volatiliza el nitrógeno y la materia orgánica (incorpóralo al compost). 2) Aflojado profundo (20–30 cm) con piocha, azadón o doble excavado sin invertir excesivamente el subsuelo estéril.',
            '3) Incorporación de enmiendas (compost maduro a razón de 3–5 kg/m² y cal agrícola si el pH es ácido); 4) Mullido y nivelación fina con rastrillo eliminando terrones gruesos para lograr buen contacto semilla-suelo.'
          ]
        },
        {
          heading: '2. Construcción, calibración y uso del Nivel A en laderas',
          paragraphs: [
            'Construcción: une dos varas de 2.0 m en la punta formando una "V" invertida separadas exactamente 2.0 m en sus patas inferiores, y fija un travesaño horizontal a media altura. Cuelga una plomada desde el vértice superior.',
            'Calibración exacta (paso crítico): coloca el Nivel A en una pendiente, marca con lápiz dónde cruza la cuerda sobre el travesaño (marca 1); luego GIRA el aparato 180° intercambiando exactamente la pata izquierda por la derecha sobre las mismas dos estacas y haz la marca 2. El punto medio EXACTO entre marca 1 y marca 2 es el nivel verdadero (0 % de pendiente), incluso si el travesaño quedó chueco!'
          ],
          highlight: 'Principio genial del Nivel A: calibrar promediando las dos posiciones (girando 180°) elimina automáticamente cualquier imperfección de construcción.'
        },
        {
          heading: '3. Trazado ortogonal de camas con Regla 3-4-5',
          paragraphs: [
            'Para trazar camas rectas en terreno plano, usa el triángulo 3-4-5: fija una línea base de 3 m (o 1.5 m), mide 4 m (o 2 m) en el lado perpendicular y ajusta hasta que la diagonal mida exactamente 5 m (o 2.5 m). El ancho máximo cómodo de una cama es de 1.0 a 1.2 m para alcanzar el centro desde ambos pasillos sin pisar jamás el suelo mullido.'
          ]
        }
      ],
      referenceTable: {
        title: 'Estándares prácticos para camas de hortalizas en prácticas de campo',
        headers: ['Parámetro de la cama', 'Medida recomendada', 'Razón agronómica'],
        rows: [
          ['Ancho de cama', '1.00 – 1.20 m', 'Permite trabajar el centro desde ambos lados sin pisarla'],
          ['Ancho de pasillo', '0.45 – 0.60 m', 'Circulación cómoda de operarios, carretilla y drenaje'],
          ['Altura de cama', '0.20 – 0.30 m', 'Aireación de raíces y protección contra encharcamiento'],
          ['Largo máximo recomendado', '10 – 25 m', 'Evita caminatas largas rodeando camas y facilita riego uniforme'],
          ['Dosis base de compost', '3 – 5 kg/m²', 'Mejora estructura, retención de humedad y actividad microbiana']
        ]
      },
      formulas: [
        { label: 'Escuadra de campo (Pitágoras)', expression: '3² + 4² = 5²  (9 + 16 = 25)   |   Escala mitad: 1.5 m, 2.0 m, 2.5 m', note: 'Garantiza esquinas exactas de 90° solo con cinta métrica y estacas.' },
        { label: 'Cantidad de compost por cama', expression: 'Compost (kg) = Largo (m) × Ancho (m) × Dosis (kg/m²)', note: 'Para una cama de 10 m × 1.2 m a 4 kg/m² necesitas 48 kg (~1 quintal).' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Vas a preparar 5 camas hortícolas de 10 m de largo por 1.2 m de ancho y aplicarás compost maduro a razón de 4 kg/m². ¿Cuántos kilogramos totales y cuántos sacos de 45 kg necesitas?',
          steps: [
            'Área de 1 cama: 10 m × 1.2 m = 12 m².',
            'Área total de 5 camas: 5 × 12 m² = 60 m².',
            'Compost total: 60 m² × 4 kg/m² = 240 kg.',
            'En sacos de 45 kg: 240 ÷ 45 = 5.33 sacos (preparar 5.5 o 6 sacos).'
          ],
          answer: '240 kg de compost (aproximadamente 5.5 sacos de 45 kg)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Al calibrar un Nivel A en ladera, la cuerda de la plomada cruza el travesaño en el centímetro 44 en la posición inicial y en el centímetro 52 al girar el aparato 180°. ¿Dónde marcas el nivel exacto?',
          steps: [
            'Calcula el punto medio exacto entre ambas marcas: (44 + 52) ÷ 2 = 96 ÷ 2 = 48 cm.',
            'Traza una marca permanente en el centímetro 48 del travesaño.',
            'Cada vez que la cuerda pase por 48 cm, ambas patas del Nivel A están exactamente a la misma elevación.'
          ],
          answer: 'En el centímetro 48 del travesaño (punto medio exacto)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Hacer camas de 2 metros de ancho para "aprovechar espacio".',
          correction: 'En camas de 2 m nadie alcanza el centro sin pisarlas, compactando el suelo y asfixiando las raíces. El máximo ergonómico es 1.2 m.'
        },
        {
          mistake: 'Quemar la maleza seca antes de preparar el terreno.',
          correction: 'La quema destruye materia orgánica, microorganismos benéficos y estructura del suelo; utiliza residuos para compost o cobertura (mulch).'
        }
      ],
      agronomyConnection:
        'Vincula directamente la práctica de campo con Topografía Aplicada, Edafología y Conservación de Suelos.',
      masteryChecklist: [
        'Construyo y calibro un Nivel A determinando el punto medio exacto al girarlo 180°.',
        'Trazo esquinas exactas de 90° en parcela usando la regla 3-4-5.',
        'Calculo el área de camas y dosis de compost evitando pisar el suelo mullido.'
      ],
      practiceChecks: [
        {
          id: 'pa1-m3-c1',
          question: '¿Por qué el ancho estándar de una cama hortícola manual no debe superar 1.0 a 1.2 metros?',
          options: [
            'Porque las semillas no germinan en camas más anchas',
            'Para poder trabajar cómodamente hasta el centro desde ambos pasillos sin pisar ni compactar la cama',
            'Porque los rastrillos miden 1.2 metros',
            'Para aumentar la evaporación del agua'
          ],
          correctIndex: 1,
          explanation: 'El brazo humano alcanza ~55–60 cm desde cada pasillo, permitiendo sembrar, deshierbar y cosechar sin compactar el área radicular.'
        },
        {
          id: 'pa1-m3-c2',
          question: 'Al calibrar un Nivel A, la plomada marca 38 cm primero y 46 cm al girar 180° sobre las mismas estacas. ¿En qué centímetro se ubica el nivel exacto?',
          options: ['42 cm', '46 cm', '84 cm', '38 cm'],
          correctIndex: 0,
          explanation: 'El punto medio exacto es (38 + 46) ÷ 2 = 42 cm.'
        }
      ]
    },
    {
      id: 'pa1-m4',
      number: 4,
      level: 'Intermedio',
      readingTime: '20 min',
      accentHue: '#2b6b3a',
      title: 'Calidad de Semillas, Prueba de Germinación, Sustratos y Semilleros',
      subtitle: 'Cómo garantizar pilones sanos, vigorosos y con raíz blanca desde antes de llegar a la parcela definitiva.',
      objectives: [
        'Realizar e interpretar una Prueba de Germinación (%G) y Valor Cultural para ajustar la cantidad real de semilla.',
        'Formular un sustrato ideal para bandejas de semillero combinando retención de humedad, aireación e inocuidad.',
        'Ejecutar siembra en bandejas, profundidad correcta, riego fino y endurecimiento (rustificación) previo al trasplante.'
      ],
      fieldHook:
        'Un sobre de semilla vieja puede tener solo 50 % de germinación: si siembras confiando en que nacerán todas, pierdes la mitad de tu población desde la primera semana. Una prueba de germinación en papel húmedo toma 5 días y salva tu cosecha.',
      keyTerms: [
        { term: 'Porcentaje de Germinación (%G)', definition: 'Proporción de semillas de una muestra (normalmente 100 semillas) que producen plántulas normales viables bajo humedad y temperatura adecuadas.' },
        { term: 'Sustrato de Semillero', definition: 'Mezcla porosa, liviana y libre de patógenos (ej. turba/peat moss + perlita o fibra de coco + compost tamizado) donde crece el pilón.' },
        { term: 'Mal del Talluelo (Damping-off)', definition: 'Enfermedad fúngica/oomiceto (Pythium, Rhizoctonia, Fusarium) que estrangula el cuello de plántulas tiernas por exceso de humedad y sustrato contaminado.' },
        { term: 'Endurecimiento (Rustificación)', definition: 'Exposición gradual de los pilones al sol directo y menor riego durante los últimos 5–7 días antes del trasplante para reducir mortalidad en campo.' }
      ],
      sections: [
        {
          heading: '1. Prueba de germinación casera y cálculo de ajuste de semilla',
          paragraphs: [
            'Antes de sembrar cualquier lote guardado, coloca 100 semillas (o 4 grupos de 25) sobre papel toalla húmedo dentro de una bolsa o recipiente ventilado a temperatura ambiente. Cuenta las semillas con radícula y plúmula sanas a los 5–8 días: si germinaron 84 de 100, tu %G = 84 %.',
            'En hortalizas certificadas se exige normalmente ≥ 85 %; en granos básicos ≥ 80 %. Si tu germinación es baja (ej. 70 %), debes aumentar proporcionalmente la cantidad de semilla sembrada usando: Semilla Real = Semilla Teórica × (100 ÷ %G).'
          ],
          highlight: 'Regla universal de profundidad de siembra: entierra la semilla a una profundidad de 2 a 3 veces su propio diámetro. Semillas diminutas (lechuga, zanahoria) apenas se cubren con 0.5 cm de sustrato fino.'
        },
        {
          heading: '2. Sustratos limpios y prevención del Mal del Talluelo',
          paragraphs: [
            'Nunca uses tierra arcillosa cruda de la parcela para llenar bandejas de pilones: se compacta, pesa mucho, rompe raíces al sacar el pilón y trae hongos de suelo. Un sustrato profesional (como turba comercial + perlita 3:1, o compost bien maduro y tamizado + arena fina lavada + cascarilla/fibra de coco en proporción 1:1:1 solarizado) mantiene aireación y humedad equilibradas.',
            'Para evitar el Mal del Talluelo (damping-off): usa agua limpia, evita encharcar las bandejas al atardecer, eleva las bandejas sobre mesas (nunca en el suelo) y garantiza buena ventilación.'
          ]
        },
        {
          heading: '3. Siembra directa vs. Trasplante y punto óptimo del pilón',
          paragraphs: [
            'Se siembran DIRECTAMENTE en campo los cultivos con raíz pivotante sensible o granos de bajo costo (maíz, frijol, zanahoria, rábano, pepino). Se producen en SEMILLERO/BANDEJA cultivos de semilla fina y alto valor (tomate, chile, cebolla, brócoli, lechuga, repollo). Un pilón está listo para trasplante cuando tiene 3–4 hojas verdaderas, tallo firme y un cepellón blanco completo que sale entero sin desmoronarse.'
          ]
        }
      ],
      referenceTable: {
        title: 'Guía de siembra directa vs. semillero en cultivos comunes',
        headers: ['Cultivo', 'Método habitual', 'Profundidad aprox.', 'Días en semillero'],
        rows: [
          ['Maíz / Frijol', 'Siembra directa', '3 – 5 cm', 'No aplica'],
          ['Zanahoria / Rábano', 'Siembra directa (raíz sensible)', '0.5 – 1.5 cm', 'No aplica'],
          ['Lechuga / Repollo / Brócoli', 'Bandeja / Semillero', '0.5 cm', '25 – 30 días'],
          ['Tomate / Chile pimiento', 'Bandeja / Semillero', '0.5 – 1.0 cm', '28 – 35 días'],
          ['Cebolla', 'Almácigo / Bandeja', '0.5 – 1.0 cm', '40 – 50 días']
        ]
      },
      formulas: [
        { label: 'Porcentaje de Germinación', expression: '%G = (Semillas germinadas normales ÷ Total semillas probadas) × 100', note: 'Usa idealmente 100 semillas (4 repeticiones de 25) para confiabilidad.' },
        { label: 'Ajuste de Semilla por Germinación', expression: 'Cantidad real = Cantidad teórica × (100 ÷ %G)', note: 'Compensa las semillas no viables para lograr la densidad objetivo.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'En una prueba de germinación de frijol con 4 grupos de 25 semillas nacieron 21, 20, 19 y 20 plántulas normales. Calcula el % de germinación.',
          steps: [
            'Total de semillas probadas = 4 × 25 = 100 semillas.',
            'Total germinadas normales = 21 + 20 + 19 + 20 = 80.',
            '%G = (80 ÷ 100) × 100 = 80 % (aceptable para grano básico).'
          ],
          answer: '80 % de germinación'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Necesitas 1,600 pilones efectivos de tomate, pero tu lote de semilla tiene 80 % de germinación. ¿Cuántas semillas mínimas debes sembrar y cuántas bandejas de 200 celdas ocuparás?',
          steps: [
            'Aplica ajuste por germinación: Semillas = 1,600 × (100 ÷ 80) = 2,000 semillas.',
            'Número de bandejas de 200 celdas: 2,000 ÷ 200 = 10 bandejas exactas (más 1 bandeja extra de reserva recomendada).'
          ],
          answer: '2,000 semillas (10 bandejas de 200 celdas)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Enterrar semillas pequeñas de lechuga o tomate a 4 cm de profundidad.',
          correction: 'La semilla agota sus reservas antes de alcanzar la luz y muere bajo tierra; respeta siempre 2 a 3 veces su diámetro.'
        },
        {
          mistake: 'Colocar las bandejas de pilones directamente sobre el suelo de tierra.',
          correction: 'Las raíces salen por abajo y se contaminan con hongos del suelo; colócalas siempre sobre mesas elevadas (poda aérea de raíces).'
        }
      ],
      agronomyConnection:
        'Sienta las bases directas de Propagación de Plantas (6.º Semestre) y Producción de Hortalizas.',
      masteryChecklist: [
        'Calculo el % de germinación y ajusto la cantidad real de semilla y bandejas.',
        'Formulo sustratos porosos y prevengo el Mal del Talluelo elevando y ventilando bandejas.',
        'Identifico el punto óptimo de un pilón sano y ejecuto su endurecimiento previo.'
      ],
      practiceChecks: [
        {
          id: 'pa1-m4-c1',
          question: 'Si necesitas 900 pilones de brócoli y tu semilla tiene 75 % de germinación, ¿cuántas semillas debes sembrar?',
          options: ['1,500 semillas', '675 semillas', '1,000 semillas', '1,200 semillas'],
          correctIndex: 3,
          explanation: 'Cantidad real = 900 × (100 ÷ 75) = 1,200 semillas (el 75 % de 1,200 equivale exactamente a 900 pilones).'
        },
        {
          id: 'pa1-m4-c2',
          question: '¿Cuál es la regla práctica para definir la profundidad correcta al sembrar cualquier semilla?',
          options: [
            'Diez veces el tamaño de la semilla',
            'Siempre 5 cm sin importar la especie',
            'Entre 2 y 3 veces el diámetro de la propia semilla',
            'Dejarla siempre descubierta sobre la superficie'
          ],
          correctIndex: 2,
          explanation: 'Enterrar a 2–3 veces su diámetro asegura humedad sin agotar las reservas energéticas del embrión.'
        }
      ]
    },
    {
      id: 'pa1-m5',
      number: 5,
      level: 'Aplicado',
      readingTime: '22 min',
      accentHue: '#1f6b3e',
      title: 'Densidad de Siembra, Marcos de Plantación y Trasplante sin Estrés',
      subtitle: 'Calcula con precisión cuántas plantas caben en una parcela, hectárea o manzana en marco real o tresbolillo.',
      objectives: [
        'Calcular exactamente la población de plantas por hectárea (10,000 m²) y por manzana (6,987.4 m²) según distanciamiento.',
        'Comparar los marcos de plantación en Cuadrado/Rectángulo (Marco Real) frente a Tresbolillo (Triángulo equilátero, +15.5 % densidad).',
        'Ejecutar el trasplante en campo en horario fresco respetando cuello radicular, humedad y resiembra.'
      ],
      fieldHook:
        'Si siembras maíz demasiado ralo pierdes rendimiento por hectárea; si lo siembras demasiado apretado las plantas compiten por luz, se estiran delgadas y se acaman con el viento. Calcular la densidad exacta es una de las operaciones más frecuentes de todo agrónomo.',
      keyTerms: [
        { term: 'Densidad de Población', definition: 'Número total de plantas establecidas por unidad de superficie (plantas/ha o plantas/mz).' },
        { term: 'Marco Real (Rectangular)', definition: 'Plantación en hileras ortogonales con distancia entre surcos (Ds) y distancia entre plantas (Dp): N = Área ÷ (Ds × Dp).' },
        { term: 'Tresbolillo (Triángulo Equilátero)', definition: 'Disposición en triángulos equiláteros que aprovecha mejor el espacio y permite ~15.47 % más árboles por hectárea: N = Área ÷ (d² × 0.866).' },
        { term: 'Cuello de la Planta', definition: 'Zona de transición exacta entre la raíz y el tallo; al trasplantar debe quedar al ras del suelo (ni enterrado en exceso ni expuesto).' }
      ],
      sections: [
        {
          heading: '1. Cálculo maestro de densidad en Marco Real y Tresbolillo',
          paragraphs: [
            'En Marco Real (cuadrado o rectangular), cada planta ocupa un rectángulo de área Ds × Dp (distancia entre surcos × distancia entre plantas, ambos en metros). Por eso el número de plantas en un área A (en m²) es simplemente N = A ÷ (Ds × Dp). Si colocas k semillas/plantas por postura (ej. 2 granos de maíz por golpe), multiplicas el resultado por k.',
            'En plantaciones frutales (aguacate, cítricos, café en ladera) suele usarse el marco al TRESBOLILLO (triángulo equilátero de lado d), donde cada fila se desplaza media distancia respecto a la anterior. La distancia entre filas baja a d × sin(60°) = d × 0.866, logrando 15.47 % más plantas por hectárea con exactamente la misma separación real entre árboles vecinos!'
          ],
          highlight: 'Comparación clave: En 1 hectárea (10,000 m²) a 5 × 5 m caben 400 árboles en Marco Real, pero 462 árboles en Tresbolillo (+15.5 % sin apretar las copas).'
        },
        {
          heading: '2. Protocolo de trasplante con mínima mortalidad (< 3 %)',
          paragraphs: [
            'El trasplante es una "cirugía menor" para la planta. Para que el pilón no sufra shock: 1) Riega la parcela definitiva la tarde anterior (capacidad de campo) y las bandejas 2 horas antes; 2) Trasplanta únicamente en horas frescas (temprano 6–9 a.m. o tarde 4–6 p.m., nunca al sol del mediodía); 3) Extrae el pilón empujando desde abajo sin jalar el tallito; 4) Coloca el cepellón recto (sin doblar la raíz en forma de "J"), cubre hasta el cuello y presiona suavemente para eliminar bolsas de aire; 5) Aplica un riego inmediato de establecimiento.'
          ]
        }
      ],
      referenceTable: {
        title: 'Distanciamientos y densidades típicas en cultivos de Guatemala',
        headers: ['Cultivo', 'Distanciamiento (Ds × Dp)', 'Plantas / ha (10,000 m²)', 'Plantas / mz (6,987 m²)'],
        rows: [
          ['Maíz grano (1 p/golpe)', '0.80 m × 0.20 m', '62,500', '~43,670'],
          ['Frijol arbustivo', '0.50 m × 0.10 m', '200,000', '~139,740'],
          ['Tomate tutorado', '1.20 m × 0.40 m', '20,833', '~14,557'],
          ['Café (Catimor/Caturra)', '2.00 m × 1.00 m', '5,000', '~3,494'],
          ['Aguacate Hass (Marco Real)', '7.00 m × 7.00 m', '204', '~143'],
          ['Aguacate Hass (Tresbolillo)', '7.00 m (d² × 0.866)', '236', '~165']
        ]
      },
      formulas: [
        { label: 'Densidad Marco Real', expression: 'N = (Área en m² ÷ (Ds × Dp)) × plantas_por_postura', note: 'Usa 10,000 m² para hectárea y 6,987.4 m² para manzana.' },
        { label: 'Densidad Tresbolillo', expression: 'N = Área en m² ÷ (d² × 0.866)', note: 'Equivale a multiplicar la densidad de marco real cuadrado por 1.1547.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: '¿Cuántas plantas de lechuga caben en una parcela de 240 m² sembradas a 0.30 m entre hileras y 0.30 m entre plantas (marco real)?',
          steps: [
            'Área por planta: 0.30 m × 0.30 m = 0.09 m².',
            'Divide el área total entre el área por planta: 240 ÷ 0.09 = 2,666.6.',
            'Redondea hacia abajo a unidades enteras: 2,666 plantas.'
          ],
          answer: '2,666 plantas de lechuga'
        },
        {
          level: 'Intermedio',
          problem: 'Calcula cuántos cafetos caben en 1 manzana (6,987.4 m²) sembrados a 2.0 m entre surcos y 1.0 m entre plantas.',
          steps: [
            'Área que ocupa cada cafeto: 2.0 × 1.0 = 2.0 m².',
            'Población por manzana: 6,987.4 ÷ 2.0 = 3,493.7 ≈ 3,494 cafetos.'
          ],
          answer: '3,494 cafetos por manzana'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un productor quiere establecer aguacate a 6 m entre árboles en 1 hectárea (10,000 m²). ¿Cuántos árboles adicionales caben si usa Tresbolillo en lugar de Marco Real?',
          steps: [
            'Marco Real (6 × 6 m): 10,000 ÷ 36 = 277.8 ≈ 278 árboles.',
            'Tresbolillo (6² × 0.866 = 31.176 m²): 10,000 ÷ 31.176 = 320.8 ≈ 321 árboles.',
            'Diferencia: 321 − 278 = 43 árboles adicionales por hectárea (+15.5 %).'
          ],
          answer: '321 árboles en Tresbolillo vs. 278 en Marco Real (+43 árboles/ha)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Mezclar centímetros y metros en la fórmula (dividir 10,000 m² entre 80 × 20 cm).',
          correction: 'Convierte SIEMPRE ambos distanciamientos a METROS antes de multiplicar (0.80 m × 0.20 m = 0.16 m²).'
        },
        {
          mistake: 'Jalar el pilón desde el tallo o trasplantar a las 12:30 p.m. bajo sol fuerte.',
          correction: 'Empuja el pilón desde abajo de la celda y trasplanta siempre temprano en la mañana o al caer la tarde.'
        }
      ],
      agronomyConnection:
        'Indispensable para estimar compra de semilla, pilones, dosis de fertilizante por planta y proyección de cosecha.',
      masteryChecklist: [
        'Calculo la densidad en marco real y tresbolillo convirtiendo siempre medidas a metros.',
        'Estimo poblaciones por parcela, por manzana y por hectárea.',
        'Aplico los 5 pasos de trasplante sin estrés protegiendo la raíz y el cuello.'
      ],
      practiceChecks: [
        {
          id: 'pa1-m5-c1',
          question: '¿Cuántas plantas de tomate caben en 1 hectárea (10,000 m²) a un distanciamiento de 1.0 m entre surcos y 0.50 m entre plantas?',
          options: ['10,000 plantas', '20,000 plantas', '50,000 plantas', '5,000 plantas'],
          correctIndex: 1,
          explanation: 'Área por planta = 1.0 × 0.50 = 0.50 m². Población = 10,000 ÷ 0.50 = 20,000 plantas/ha.'
        },
        {
          id: 'pa1-m5-c2',
          question: '¿Aproximadamente cuánto porcentaje más de árboles por hectárea permite el marco al Tresbolillo comparado con el marco cuadrado de igual distancia?',
          options: ['15.5 % más', '50 % más', 'Exactamente la misma cantidad', '5 % más'],
          correctIndex: 0,
          explanation: 'Al dividir entre 0.866 (= sin 60°), el tresbolillo logra 1 / 0.866 ≈ 1.1547, es decir +15.5 % más árboles.'
        }
      ]
    },
    {
      id: 'pa1-m6',
      number: 6,
      level: 'Avanzado',
      readingTime: '19 min',
      accentHue: '#38632b',
      title: 'Labores Culturales Iniciales: Riego, Aporque, Tutorado y Mulching',
      subtitle: 'Las tareas semanales que mantienen vigoroso el cultivo desde la emergencia hasta la floración.',
      objectives: [
        'Ejecutar riegos manuales eficientes reconociendo la humedad del suelo antes de regar.',
        'Explicar el propósito técnico y momento oportuno del deshierbe en el período crítico, aporque y raleo.',
        'Aplicar cobertura vegetal (mulching) y tutorado básico para mejorar sanidad y rendimiento.'
      ],
      fieldHook:
        'Dos estudiantes siembran la misma semilla de frijol el mismo día, pero uno controla malezas en las primeras 3 semanas y coloca cobertura seca (mulch) mientras el otro deja crecer el monte un mes. El primero cosecha el doble con la mitad de agua.',
      keyTerms: [
        { term: 'Período Crítico de Competencia', definition: 'Primer tercio del ciclo del cultivo (usualmente primeros 20–35 días) donde las malezas causan pérdidas irreversibles de rendimiento si no se controlan.' },
        { term: 'Aporque', definition: 'Arrimar tierra mullida hacia la base del tallo para estimular raíces adventicias, dar anclaje contra el viento y cubrir tubérculos (papa).' },
        { term: 'Mulching (Acolchado)', definition: 'Cobertura sobre la cama (paja seca, hojarasca o plástico) que reduce evaporación de agua, frena malezas y evita salpicadura de hongos del suelo.' },
        { term: 'Tutorado', definition: 'Soporte vertical con estacas y pita para cultivos trepadores o de tallo débil (tomate, pepino, arveja) mejorando aireación y sanidad de frutos.' }
      ],
      sections: [
        {
          heading: '1. Control oportuno de malezas, raleo y aporque',
          paragraphs: [
            'Las malezas compiten ferozmente por agua, luz y nitrógeno justo cuando tu cultivo es pequeño. Deshierbar durante el Período Crítico (primeros 25–30 días) protege el potencial productivo. Realiza el deshierbe de manera superficial sin lastimar raíces jóvenes.',
            'El RALEO consiste en retirar el exceso de plántulas en siembra directa (ej. dejar 1 planta vigorosa de rábano o zanahoria cada 5 cm) cortando o extrayendo con suelo húmedo. El APORQUE protege tallos de maíz contra el acame, cubre los tubérculos de papa para que no se verdeen con el sol (solanina tóxica) y mejora el drenaje junto al tallo.'
          ]
        },
        {
          heading: '2. Riego inteligente y cobertura orgánica (Mulch)',
          paragraphs: [
            'Nunca riegues por calendario ciego: introduce el dedo 5–8 cm en la cama. Si sale fresco y se forma una bolita húmeda, aún tiene agua; riega en la mañana temprano para evitar que el follaje pase la noche mojado (el follaje húmedo nocturno dispara hongos como Phytophthora y Botrytis).',
            'Colocar 5 cm de paja seca limpia (mulch) sobre la cama (dejando 3 cm libres alrededor del tallo) reduce la evaporación hasta en 40 %, estabiliza la temperatura radicular y suprime malezas.'
          ],
          highlight: 'Regla sanitaria del riego manual: dirige el agua hacia la base de la raíz y riega temprano en la mañana, evitando mojar el follaje al caer la tarde.'
        }
      ],
      referenceTable: {
        title: 'Calendario base de labores culturales iniciales en parcela',
        headers: ['Labor cultural', 'Momento ideal', 'Beneficio principal'],
        rows: [
          ['Resiembra', '5 – 8 días tras siembra/trasplante', 'Reponer fallas para mantener 100 % población'],
          ['Deshierbe oportuno', 'Días 15 y 30 (período crítico)', 'Eliminar competencia por agua, luz y NPK'],
          ['Aporque', '25 – 35 días (maíz, papa, tomate)', 'Fomentar raíces de anclaje y cubrir tubérculos'],
          ['Mulching orgánico', 'Tras emergencia o trasplante', 'Ahorra ~40 % de agua y frena malezas'],
          ['Tutorado', 'Antes de que la planta se vuelque', 'Evita frutos en el suelo y mejora ventilación']
        ]
      },
      formulas: [
        { label: 'Equivalencia de riego en parcela', expression: '1 mm de lámina de riego = 1 litro por m² = 10 m³/ha', note: 'Para aplicar 5 mm a una cama de 12 m² necesitas exactamente 60 litros de agua.' },
        { label: 'Porcentaje de prendimiento', expression: '% Prendimiento = (Plantas vivas a 8 días ÷ Total trasplantadas) × 100', note: 'Si baja de 95 % se ejecuta resiembra inmediata.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Debes aplicar una lámina de 6 mm de agua a 4 camas de 10 m × 1.0 m usando regaderas de 10 litros. ¿Cuántas regaderas llenas aplicarás en total?',
          steps: [
            'Área total = 4 × (10 × 1.0) = 40 m².',
            'Como 1 mm = 1 L/m², 6 mm equivalen a 6 L/m².',
            'Agua total = 40 m² × 6 L/m² = 240 litros.',
            'Número de regaderas de 10 L = 240 ÷ 10 = 24 regaderas (6 regaderas por cama).'
          ],
          answer: '240 litros totales (24 regaderas de 10 L; 6 por cama)'
        },
        {
          level: 'Aplicado al Campo',
          problem: '¿Por qué es un error grave amontonar paja húmeda de mulch directamente apretada contra el tallo tierno de una planta de tomate?',
          steps: [
            'El contacto permanente de material orgánico húmedo contra el cuello del tallo mantiene 100 % de humedad y poca ventilación.',
            'Eso favorece pudriciones del cuello por hongos como Rhizoctonia y Sclerotium.',
            'Siempre deja un anillo libre de 3 a 5 cm alrededor del tallo al colocar mulch.'
          ],
          answer: 'Causa pudrición del cuello del tallo; dejar siempre un anillo ventilado de 3–5 cm alrededor del tallo'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Regar por aspersión sobre las hojas al anochecer.',
          correction: 'Las hojas mojadas toda la noche crean la cámara húmeda perfecta para tizones y mildius; riega temprano por la mañana.'
        },
        {
          mistake: 'Hacer el primer deshierbe hasta que la maleza ya superó la altura del cultivo.',
          correction: 'Cuando la maleza ya dominó el lote el daño al rendimiento es irreversible y arrancar raíces grandes lastima al cultivo.'
        }
      ],
      agronomyConnection:
        'Prepara las habilidades operativas que escalarás en Prácticas Agronómicas II, Manejo de Malezas y Producción de Hortalizas.',
      masteryChecklist: [
        'Calculo litros de riego manual a partir de la lámina en mm (1 mm = 1 L/m²).',
        'Priorizo el deshierbe en el período crítico y aplico aporque, tutorado y mulch correctamente.',
        'Riego temprano dirigiendo el agua a la zona radicular para prevenir enfermedades foliares.'
      ],
      practiceChecks: [
        {
          id: 'pa1-m6-c1',
          question: '¿Cuántos litros de agua necesitas para aplicar una lámina de 5 mm a una cama de 12 m²?',
          options: ['120 litros', '600 litros', '12 litros', '60 litros'],
          correctIndex: 3,
          explanation: '1 mm equivale a 1 L/m², por lo tanto 5 L/m² × 12 m² = 60 litros.'
        },
        {
          id: 'pa1-m6-c2',
          question: '¿Por qué se recomienda regar las camas hortícolas temprano en la mañana y no al anochecer?',
          options: [
            'Para aumentar la evaporación',
            'Porque las raíces no absorben agua de día',
            'Para que el follaje se seque rápido con el sol y evitar humedad nocturna que dispara hongos',
            'Porque el agua pesa menos en la mañana'
          ],
          correctIndex: 2,
          explanation: 'El follaje húmedo durante la noche favorece la germinación de esporas de hongos y oomicetos foliares.'
        }
      ]
    },
    {
      id: 'pa1-m7',
      number: 7,
      level: 'Profundización',
      readingTime: '23 min',
      accentHue: '#7a3f1d',
      title: 'Monitoreo de Parcela, Calibración de Bomba de Mochila y Seguridad',
      subtitle: 'La habilidad técnica más valiosa en campo: calibrar tu aspersora con agua pura para aplicar la dosis exacta.',
      objectives: [
        'Realizar monitoreo visual sistemático de vigor, plagas y enfermedades recorriendo el lote en zig-zag.',
        'Calibrar una bomba de mochila de 16 o 20 litros usando solo agua pura para calcular el volumen de aplicación (L/ha).',
        'Aplicar las normas básicas de lectura de etiqueta (bandas toxicológicas), EPP y triple lavado de envases.'
      ],
      fieldHook:
        'Dos aplicadores con la misma bomba de mochila pueden aplicar 180 L/ha uno y 420 L/ha el otro según su velocidad al caminar y la boquilla usada. Sin calibración previa, nadie sabe cuánta dosis real está cayendo sobre el cultivo.',
      keyTerms: [
        { term: 'Calibración de Aspersora', definition: 'Medición práctica con agua limpia del volumen gastado en un área conocida (ej. 50 o 100 m²) para proyectar el gasto exacto en L/ha.' },
        { term: 'Bandas Toxicológicas', definition: 'Franja de color inferior en la etiqueta del agroquímico: Roja (extremadamente/altamente tóxico), Amarilla (moderado), Azul (ligero), Verde (precaución).' },
        { term: 'Triple Lavado', definition: 'Protocolo obligatorio al vaciar un envase: llenar 1/4 con agua limpia, agitar 30 segundos y verter en el tanque de mezcla, repitiendo 3 veces y perforando el envase.' },
        { term: 'Boquilla de Abanico vs. Cono Hueco', definition: 'Abanico plano produce gotas más gruesas ideales para herbicidas (menos deriva); cono hueco produce gota fina envolvente ideal para fungicidas e insecticidas.' }
      ],
      sections: [
        {
          heading: '1. Calibración paso a paso de la bomba de mochila (método de área conocida)',
          paragraphs: [
            'La calibración SIEMPRE se hace con AGUA PURA antes de mezclar cualquier producto (incluso bioinsumos o foliares): 1) Mide una parcela de prueba exacta, por ejemplo 25 m de largo × 2 m de ancho de faja = 50 m² (o 100 m²); 2) Llena la bomba con un volumen exacto (ej. 10 litros); 3) Aplica a paso constante y presión estable cubriendo exactamente los 50 m²; 4) Mide cuántos litros faltan para volver a llegar a los 10 L (ese es el gasto V en litros).',
            'Proyecta a 1 hectárea (10,000 m²) con regla de tres: Volumen (L/ha) = (V_gastado × 10,000) ÷ Área_prueba. Luego divide entre la capacidad de la bomba (16 L o 20 L) para saber cuántas bombas caben por hectárea y cuánto producto poner en cada bomba.'
          ],
          highlight: 'Fórmula reina del campo: L/ha = (Litros gastados × 10,000) ÷ Área de prueba (m²). Y Producto por bomba = Dosis/ha ÷ Número de bombas/ha.'
        },
        {
          heading: '2. Lectura de etiqueta, EPP y Triple Lavado',
          paragraphs: [
            'Nunca apliques ningún producto (ni orgánico ni sintético) sin leer la etiqueta completa: ingrediente activo, dosis por hectárea, cultivo autorizado, período de carencia (días antes de cosecha) y banda de color. Usa siempre EPP (overol o ropa exclusiva, guantes de nitrilo, botas, gafas y mascarilla adecuada), camina con el viento a favor para no recibir la nube y jamás destapes una boquilla soplándola con la boca (usa un cepillo suave).'
          ]
        }
      ],
      referenceTable: {
        title: 'Selección de boquillas y bandas toxicológicas en campo',
        headers: ['Tipo de boquilla / Banda', 'Característica clave', 'Uso principal recomendado'],
        rows: [
          ['Cono hueco', 'Gota fina y alta penetración en follaje', 'Insecticidas, fungicidas y fertilizantes foliares'],
          ['Abanico plano (80° / 110°)', 'Gota media/gruesa con baja deriva', 'Herbicidas y aplicaciones al suelo'],
          ['Banda Roja (Ia / Ib)', 'Peligro máximo / Tóxico extremo', 'Restringido; evitar siempre que exista alternativa'],
          ['Banda Verde (IV)', 'Precaución (menor toxicidad aguda)', 'Preferir siempre bajo enfoque MIP junto con EPP']
        ]
      },
      formulas: [
        { label: 'Volumen de aplicación (Calibración)', expression: 'Gasto (L/ha) = (Litros gastados × 10,000) ÷ Área de prueba (m²)', note: 'Repite 3 veces y promedia para máxima exactitud.' },
        { label: 'Dosis exacta por bomba', expression: 'Bombas/ha = (L/ha) ÷ Capacidad_bomba   |   Dosis/bomba = Dosis/ha ÷ Bombas/ha', note: 'Evita sobredosis tóxicas o subdosis que generan resistencia.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Al calibrar tu bomba de mochila de 16 L con agua pura gastaste 1.6 litros en cubrir exactamente 50 m². ¿Cuál es tu volumen de aplicación en L/ha y cuántas bombas usas por hectárea?',
          steps: [
            'Calcula L/ha: (1.6 L × 10,000 m²) ÷ 50 m² = 16,000 ÷ 50 = 320 L/ha.',
            'Calcula bombas de 16 L por hectárea: 320 ÷ 16 = 20 bombas/ha.'
          ],
          answer: '320 L/ha (equivalente a 20 bombas de 16 litros por hectárea)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Con la calibración anterior (20 bombas/ha), la etiqueta de un biofungicida recomienda 1,000 mL (1 L) por hectárea. ¿Cuántos mililitros (mL) debes medir con probeta para cada bomba de 16 L?',
          steps: [
            'Divide la dosis por hectárea entre el número de bombas por hectárea:',
            'Dosis por bomba = 1,000 mL ÷ 20 bombas = 50 mL por cada bomba de 16 L.'
          ],
          answer: '50 mL de producto por cada bomba de 16 L'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Soplar con la boca una boquilla tapada durante una aplicación.',
          correction: 'Alto riesgo de intoxicación oral aguda; limpia siempre la boquilla con agua limpia y un cepillo de cerdas suaves.'
        },
        {
          mistake: 'Aplicar "2 copitas por bomba" sin haber calibrado cuántas bombas gastas por hectárea.',
          correction: 'La dosis real depende de cuántas bombas aplicas por hectárea; sin calibración siempre aplicas de más o de menos.'
        }
      ],
      agronomyConnection:
        'Conecta directamente con Entomología, Fitopatología, Manejo de Malezas y Manejo Integrado de Plagas (MIP).',
      masteryChecklist: [
        'Calibro una bomba de mochila con agua pura calculando L/ha y bombas/ha.',
        'Calculo los mL o gramos exactos de producto por bomba a partir de la dosis/ha.',
        'Aplico EPP, lectura de bandas toxicológicas y triple lavado en toda práctica.'
      ],
      practiceChecks: [
        {
          id: 'pa1-m7-c1',
          question: 'Si al calibrar con agua pura gastas 2.0 litros en una parcela de prueba de 100 m², ¿cuál es el volumen de aplicación en L/ha?',
          options: ['100 L/ha', '200 L/ha', '400 L/ha', '2,000 L/ha'],
          correctIndex: 1,
          explanation: 'L/ha = (2.0 × 10,000) ÷ 100 = 200 L/ha.'
        },
        {
          id: 'pa1-m7-c2',
          question: 'Si tu calibración dio 16 bombas por hectárea y la dosis recomendada es de 800 gramos por hectárea, ¿cuántos gramos colocas en cada bomba?',
          options: ['50 g', '80 g', '100 g', '25 g'],
          correctIndex: 0,
          explanation: 'Dosis por bomba = 800 g ÷ 16 bombas = 50 g por bomba.'
        }
      ]
    },
    {
      id: 'pa1-m8',
      number: 8,
      level: 'Dominio',
      readingTime: '20 min',
      accentHue: '#1d5438',
      title: 'Bitácora Agronómica, Costos de Parcela, Cosecha e Informe Técnico',
      subtitle: 'Lo que no se mide no se mejora: transforma tus observaciones de campo en datos técnicos y rentabilidad real.',
      objectives: [
        'Llevar una Bitácora Agronómica completa con fechas, fenología, insumos, jornales, clima y fotos fechadas.',
        'Calcular el costo de producción, rendimiento proyectado (kg/ha o qq/mz) y relación Beneficio/Costo (B/C) de tu parcela.',
        'Redactar un Informe Técnico de Prácticas claro con introducción, metodología, resultados tabulados y conclusiones.'
      ],
      fieldHook:
        'Muchos productores trabajan duro todo el año sin saber con certeza cuánto les costó producir cada libra de tomate o cada quintal de maíz. El ingeniero agrónomo profesional convierte cada jornada de campo en una bitácora ordenada que revela si la parcela ganó o perdió dinero.',
      keyTerms: [
        { term: 'Bitácora de Campo', definition: 'Registro cronológico diario y verificable de todas las labores, insumos, clima, plagas y gastos ocurridos en una parcela.' },
        { term: 'Fenología del Cultivo', definition: 'Etapas visibles del desarrollo de la planta (emergencia, desarrollo vegetativo, floración, fructificación y madurez de cosecha).' },
        { term: 'Rendimiento Proyectado', definition: 'Cosecha real pesada en parcela pequeña extrapolada a una hectárea o manzana: R (kg/ha) = (Peso cosechado ÷ Área) × 10,000.' },
        { term: 'Relación Beneficio / Costo (B/C)', definition: 'Cociente entre Ingreso Total y Costo Total: si B/C > 1 el cultivo generó ganancia neta; si B/C < 1 hubo pérdida.' }
      ],
      sections: [
        {
          heading: '1. Qué registrar cada semana en tu Bitácora Agronómica',
          paragraphs: [
            'Una bitácora profesional no se redacta de memoria al final del semestre: se anota EN CAMPO cada día de práctica incluyendo fecha, días después de siembra (DDS), etapa fenológica, labor realizada, cantidad de mano de obra (horas o jornales), insumos aplicados (con dosis real y hora), observaciones de clima/plagas y fotografía de referencia.'
          ]
        },
        {
          heading: '2. Cálculo de rendimiento, costo unitario y relación Beneficio/Costo',
          paragraphs: [
            'Al cosechar tu parcela práctica (por ejemplo 40 m²), pesa el producto comercial sano separado del descarte. Con ese peso calculas tres indicadores clave que exige toda finca comercial: 1) Rendimiento proyectado en kg/ha o qq/mz (1 quintal = 45.36 kg = 100 libras); 2) Costo unitario = Costo Total ÷ Unidades cosechadas (te dice el precio mínimo al que debes vender para no perder); 3) Relación B/C = Ingreso Bruto ÷ Costo Total (si B/C = 1.45, por cada Q1.00 invertido recuperaste Q1.45, es decir Q0.45 de ganancia neta).'
          ],
          highlight: 'Interpretación financiera directa: B/C > 1.0 = rentabilidad positiva; B/C = 1.0 = punto de equilibrio (ni ganas ni pierdes); B/C < 1.0 = pérdida.'
        }
      ],
      referenceTable: {
        title: 'Estructura profesional de un Informe Técnico de Prácticas Agronómicas',
        headers: ['Sección del informe', 'Contenido clave', 'Error a evitar'],
        rows: [
          ['1. Datos generales y Objetivo', 'Cultivo, variedad, ubicación, área y meta medible', 'Objetivos vagos sin cultivo ni área'],
          ['2. Metodología y Labores', 'Preparación, densidad, fertilización y manejo por DDS', 'Omitir fechas o dosis reales aplicadas'],
          ['3. Resultados y Rendimiento', 'Prendimiento, altura, peso cosechado y proyección a ha/mz', 'Reportar solo opiniones ("creció bonito") sin datos'],
          ['4. Análisis de Costos (B/C)', 'Insumos + mano de obra vs. valor de cosecha', 'Olvidar valorar los jornales propios'],
          ['5. Conclusiones y Lecciones', 'Aciertos, problemas reales y mejoras para el siguiente ciclo', 'Copiar conclusiones genéricas de internet']
        ]
      },
      formulas: [
        { label: 'Rendimiento proyectado', expression: 'R (kg/ha) = (Peso comercial kg ÷ Área m²) × 10,000', note: 'Para convertir a quintales divide los kg entre 45.36 (o multiplica por 2.2046 para libras).' },
        { label: 'Rentabilidad básica (B/C)', expression: 'B/C = Ingreso Total ÷ Costo Total   |   Utilidad = Ingreso − Costo', note: 'Incluye SIEMPRE semilla, abonos, agua y valor de mano de obra en Costo Total.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'En una parcela práctica de 50 m² cosechaste 110 kg de tomate comercial. ¿Cuál es el rendimiento proyectado en kg/ha y toneladas/ha?',
          steps: [
            'Rendimiento por m²: 110 kg ÷ 50 m² = 2.2 kg/m².',
            'Proyecta a 1 hectárea (10,000 m²): 2.2 × 10,000 = 22,000 kg/ha.',
            'En toneladas métricas (1 t = 1,000 kg): 22,000 ÷ 1,000 = 22.0 t/ha.'
          ],
          answer: '22,000 kg/ha (22 toneladas por hectárea)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Tu parcela práctica tuvo costos totales (semilla, compost, insumos y jornales) de Q600 y la cosecha vendida generó Q930. Calcula utilidad neta y relación B/C.',
          steps: [
            'Utilidad neta = Q930 − Q600 = Q330.',
            'Relación B/C = 930 ÷ 600 = 1.55.',
            'Interpretación: por cada Q1.00 invertido se recuperó Q1.55 (55 % de retorno sobre el costo).'
          ],
          answer: 'Utilidad = Q330; Relación B/C = 1.55 (proyecto rentable)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Calcular la rentabilidad contando solo el dinero gastado en semillas y olvidar sumar el valor de las horas de trabajo (jornales).',
          correction: 'La mano de obra es uno de los costos más altos de la agricultura; inclúyela siempre en tus cuentas reales.'
        },
        {
          mistake: 'Pesar fruta podrida o dañada junto con la cosecha de primera para inflar el rendimiento.',
          correction: 'Reporta por separado "rendimiento comercial" y "descarte" para obtener cifras honestas y útiles.'
        }
      ],
      agronomyConnection:
        'Integra toda tu formación inicial con Prácticas Agronómicas II, Comunicación Científica, Economía Agrícola y Formulación de Proyectos.',
      masteryChecklist: [
        'Llevo una bitácora agronómica fechada por Días Después de Siembra (DDS).',
        'Proyecto rendimientos de parcelas pequeñas a kg/ha y toneladas/ha con exactitud.',
        'Calculo costos totales (incluyendo mano de obra), utilidad neta y relación B/C.'
      ],
      practiceChecks: [
        {
          id: 'pa1-m8-c1',
          question: 'Si cosechas 45 kg de zanahoria comercial en una parcela de 20 m², ¿cuál es el rendimiento proyectado por hectárea (10,000 m²)?',
          options: ['45,000 kg/ha', '4,500 kg/ha', '9,000 kg/ha', '22,500 kg/ha'],
          correctIndex: 3,
          explanation: '(45 kg ÷ 20 m²) × 10,000 m² = 2.25 × 10,000 = 22,500 kg/ha (22.5 t/ha).'
        },
        {
          id: 'pa1-m8-c2',
          question: 'Si una parcela registró Costos Totales de Q800 e Ingresos Totales de Q1,040, ¿cuál es su relación Beneficio/Costo (B/C)?',
          options: ['1.00 (equilibrio)', '0.77 (pérdida)', '1.30 (ganancia de Q0.30 por cada quetzal invertido)', '2.40'],
          correctIndex: 2,
          explanation: 'B/C = 1,040 ÷ 800 = 1.30 (> 1 indica ganancia neta del 30 % sobre el costo).'
        }
      ]
    }
  ],
  approvalExam: [
    {
      id: 'ex-pa1-1',
      question: '¿Cuál es la distancia mínima de seguridad al trabajar con azadón, machete o piocha junto a otros compañeros?',
      options: ['1 metro', 'Al menos 3 metros', 'No se requiere separación', '0.5 metros'],
      correctIndex: 1,
      explanation: 'Mantener ≥ 3 m de separación previene heridas graves por impacto de herramientas.',
      courseName: 'Prácticas Agronómicas I'
    },
    {
      id: 'ex-pa1-2',
      question: 'Un terreno presenta un desnivel vertical de 1.5 m en una distancia horizontal de 10 m. ¿Qué porcentaje de pendiente tiene?',
      options: ['15 %', '6.7 %', '150 %', '1.5 %'],
      correctIndex: 0,
      explanation: 'Pendiente (%) = (1.5 ÷ 10) × 100 = 15 % (exige curvas a nivel).',
      courseName: 'Prácticas Agronómicas I'
    },
    {
      id: 'ex-pa1-3',
      question: 'Al calibrar un Nivel A en ladera, la plomada cruza el travesaño en 40 cm y al girar 180° en 50 cm. ¿Dónde está el nivel exacto?',
      options: ['50 cm', '90 cm', '40 cm', '45 cm'],
      correctIndex: 3,
      explanation: 'El punto medio exacto entre ambas lecturas es (40 + 50) ÷ 2 = 45 cm.',
      courseName: 'Prácticas Agronómicas I'
    },
    {
      id: 'ex-pa1-4',
      question: 'Necesitas 800 pilones efectivos de chile y tu semilla tiene 80 % de germinación. ¿Cuántas semillas mínimas debes sembrar?',
      options: ['640 semillas', '900 semillas', '1,000 semillas', '1,200 semillas'],
      correctIndex: 2,
      explanation: 'Semillas = 800 × (100 ÷ 80) = 1,000 semillas.',
      courseName: 'Prácticas Agronómicas I'
    },
    {
      id: 'ex-pa1-5',
      question: '¿Cuántas plantas de café caben en 1 hectárea (10,000 m²) en marco real a 2.0 m entre surcos y 1.0 m entre plantas?',
      options: ['2,000 plantas', '5,000 plantas', '10,000 plantas', '20,000 plantas'],
      correctIndex: 1,
      explanation: 'Área por planta = 2.0 × 1.0 = 2.0 m² ⇒ 10,000 ÷ 2.0 = 5,000 plantas/ha.',
      courseName: 'Prácticas Agronómicas I'
    },
    {
      id: 'ex-pa1-6',
      question: '¿Cuántos litros de agua aplicas para dar una lámina de 4 mm a una cama de 15 m²?',
      options: ['60 litros', '400 litros', '15 litros', '40 litros'],
      correctIndex: 0,
      explanation: '1 mm = 1 L/m² ⇒ 4 L/m² × 15 m² = 60 litros.',
      courseName: 'Prácticas Agronómicas I'
    },
    {
      id: 'ex-pa1-7',
      question: 'En una calibración con agua pura gastas 1.5 L en cubrir 50 m². ¿Cuál es tu volumen de aplicación en L/ha?',
      options: ['500 L/ha', '750 L/ha', '150 L/ha', '300 L/ha'],
      correctIndex: 3,
      explanation: 'L/ha = (1.5 × 10,000) ÷ 50 = 300 L/ha.',
      courseName: 'Prácticas Agronómicas I'
    },
    {
      id: 'ex-pa1-8',
      question: 'Si una parcela práctica tuvo Costos Totales de Q500 e Ingresos Totales de Q700, ¿cuál es su relación Beneficio/Costo (B/C)?',
      options: ['1.20', '0.71', '1.40', '2.00'],
      correctIndex: 2,
      explanation: 'B/C = 700 ÷ 500 = 1.40 (> 1 indica ganancia neta del 40 % sobre el costo).',
      courseName: 'Prácticas Agronómicas I'
    }
  ]
};
