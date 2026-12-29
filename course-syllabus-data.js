// Official structured syllabus topics (4 real academic Temas per course × 60 Agronomy courses = 240 Temas)
// Shared by the React classroom UI, the AI study assistant, and the PDF material generator.

export const COURSE_SYLLABUS = {
  // ======================= 1.º CICLO =======================
  'Álgebra Superior': [
    {
      title: 'Productos notables y factorización',
      summary: 'Simplificación de expresiones algebraicas mediante factor común, binomio al cuadrado, diferencia de cuadrados y trinomios cuadráticos.',
      keyFormula: '(a ± b)² = a² ± 2ab + b²  |  a² − b² = (a + b)(a − b)  |  x² + (p+q)x + pq = (x+p)(x+q)',
      application: 'Simplificar modelos de rendimiento y despejar variables en fórmulas de fertilización y costos.'
    },
    {
      title: 'Ecuaciones lineales, cuadráticas y desigualdades',
      summary: 'Resolución exacta de ecuaciones de primer y segundo grado, análisis del discriminante Δ y despeje de fórmulas.',
      keyFormula: 'ax² + bx + c = 0  ⇒  x = (−b ± √(b² − 4ac)) ÷ (2a)  |  Δ = b² − 4ac',
      application: 'Calcular dosis límite, puntos de equilibrio y dimensiones óptimas de parcelas rectangulares.'
    },
    {
      title: 'Sistemas de ecuaciones, matrices y determinantes',
      summary: 'Planteamiento matricial A·X = B, determinantes 2×2 y 3×3 (Sarrus), Regla de Cramer y método de Gauss-Jordan.',
      keyFormula: 'det([[a,b],[c,d]]) = a·d − b·c  |  Cramer: x = Dx/D, y = Dy/D (D ≠ 0)',
      application: 'Formular mezclas exactas de 2 o 3 fertilizantes (DAP, Urea, KCl) para cumplir NPK sin desperdicio.'
    },
    {
      title: 'Funciones, leyes de exponentes y logaritmos',
      summary: 'Dominio y rango de funciones lineales (y = mx + b), cuadráticas, exponenciales y propiedades operativas de logaritmos.',
      keyFormula: 'y = bˣ ⇔ x = log_b(y)  |  log(MN) = log M + log N  |  m = (y₂ − y₁)/(x₂ − x₁)',
      application: 'Interpretar la escala logarítmica de pH = −log₁₀[H⁺] y curvas de crecimiento poblacional de plagas.'
    }
  ],
  'Biología General': [
    {
      title: 'La célula vegetal y sus organelos clave',
      summary: 'Estructura y función de pared celular de celulosa, membrana plasmática, cloroplastos, mitocondrias y vacuola central.',
      keyFormula: 'Célula vegetal = Pared celular + Cloroplastos + Gran vacuola central',
      application: 'Explicar rigidez de tallos, capacidad fotosintética y respuesta del follaje a la radiación.'
    },
    {
      title: 'Ósmosis, presión de turgencia y plasmólisis',
      summary: 'Transporte de agua a través de membranas semipermeables desde medios hipotónicos hacia hipertónicos.',
      keyFormula: 'Turgencia (riego óptimo) vs. Plasmólisis (exceso de sales o sequía)',
      application: 'Evitar "quemadura" radicular por fertilizantes concentrados y diagnosticar estrés hídrico temprano.'
    },
    {
      title: 'Fotosíntesis y respiración celular',
      summary: 'Conversión de energía solar en carbohidratos (fase luminosa y Ciclo de Calvin) y liberación de ATP en mitocondrias.',
      keyFormula: '6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂',
      application: 'Entender por qué las raíces necesitan suelos aireados (O₂) para respirar y absorber nutrientes.'
    },
    {
      title: 'División celular: mitosis y meiosis',
      summary: 'Mecanismos de multiplicación celular en meristemos (mitosis) y formación de gametos con variabilidad genética (meiosis).',
      keyFormula: 'Mitosis: 2 células idénticas (2n)  |  Meiosis: 4 gametos haploides (n)',
      application: 'Fundamento de la propagación vegetativa (estacas, injertos) frente a la reproducción por semilla.'
    }
  ],
  'Desarrollo Humano y Profesional': [
    {
      title: 'Ética profesional en la Ingeniería Agronómica',
      summary: 'Responsabilidad técnica, ambiental y social al emitir recomendaciones de insumos, créditos y manejo de suelos.',
      keyFormula: 'Decisión ética = Base técnica + Seguridad del productor + Cuidado ambiental',
      application: 'Recomendar fertilizantes y plaguicidas solo con análisis o monitoreo, nunca por comisión de venta.'
    },
    {
      title: 'Liderazgo y trabajo en equipos multidisciplinarios',
      summary: 'Gestión de cuadrillas de campo, resolución constructiva de conflictos y liderazgo participativo en comunidades rurales.',
      keyFormula: 'Liderazgo efectivo = Comunicación clara + Delegación + Ejemplo en campo',
      application: 'Coordinar labores de cosecha, poda y aplicación fitosanitaria con personal de finca.'
    },
    {
      title: 'Inteligencia emocional y toma de decisiones bajo presión',
      summary: 'Autogestión, empatía con agricultores y manejo sereno de emergencias climáticas o brotes fitosanitarios.',
      keyFormula: 'Diagnóstico sereno → Plan de acción → Seguimiento medible',
      application: 'Acompañar a productores afectados por sequía o plagas proponiendo soluciones viables.'
    },
    {
      title: 'Plan de vida profesional y desarrollo sostenible',
      summary: 'Definición de metas de carrera en agroexportación, investigación, consultoría o emprendimiento agrícola en Guatemala.',
      keyFormula: 'Sostenibilidad = Viabilidad económica + Equidad social + Salud ecológica',
      application: 'Construir un perfil profesional sólido desde los primeros ciclos y proyectos comunitarios.'
    }
  ],
  'Dibujo Asistido por Computadora para Agronomía': [
    {
      title: 'Escalas, acotaciones y simbología en planos rurales',
      summary: 'Lectura y representación a escala de terrenos, linderos, distancias, áreas y cuadros de construcción.',
      keyFormula: 'Escala 1:E ⇒ 1 cm en plano = E cm reales (ej. 1:1,000 → 1 cm = 10 m)',
      application: 'Medir con exactitud longitudes de cercas, tuberías principales y áreas de lotes.'
    },
    {
      title: 'Organización profesional por capas (Layers) en CAD',
      summary: 'Separación lógica de elementos del plano en capas con colores y grosores definidos para edición limpia.',
      keyFormula: 'Capas estándar: Linderos · Curvas de nivel · Red de riego · Caminos · Infraestructura',
      application: 'Activar o apagar la red de riego sin alterar las curvas a nivel ni los linderos de la finca.'
    },
    {
      title: 'Trazado de parcelas, invernaderos y canales',
      summary: 'Dibujo preciso de polilíneas cerradas, cálculo automático de áreas (m², ha, mz) y distribución de camas de cultivo.',
      keyFormula: '1 ha = 10,000 m²  |  1 mz ≈ 7,000 m²  |  Polilínea cerrada → comando AREA',
      application: 'Diseñar la orientación óptima de surcos, naves de invernadero y reservorios de agua.'
    },
    {
      title: 'Preparación de láminas, cajetín e impresión (Layout)',
      summary: 'Configuración de formatos de papel, escala de ventana gráfica (viewport), norte geográfico y cajetín técnico.',
      keyFormula: 'Plano completo = Norte + Escala gráfica + Leyenda + Cuadro de áreas + Cajetín',
      application: 'Entregar planos profesionales listos para proyectos de riego, créditos o trámites técnicos.'
    }
  ],
  'Prácticas Agronómicas I': [
    {
      title: 'Herramientas agrícolas, calibración básica y seguridad',
      summary: 'Identificación, afilado, mantenimiento y uso seguro de azadón, machete, piocha, barreno, tijera de podar y EPP.',
      keyFormula: 'Seguridad en campo = Herramienta en buen estado + Postura correcta + EPP',
      application: 'Reducir fatiga y accidentes durante preparación de camas, limpieza y manejo inicial.'
    },
    {
      title: 'Preparación del suelo, camas de siembra y sustratos',
      summary: 'Labranza primaria y secundaria, conformación de tablones drenados y mezcla de sustratos aireados para semilleros.',
      keyFormula: 'Sustrato básico: Tierra fértil + Materia orgánica tamizada + Arena/Perlita',
      application: 'Lograr emergencia uniforme en hortalizas y evitar encharcamientos que pudren semillas.'
    },
    {
      title: 'Siembra directa, trasplante y cálculo de densidad',
      summary: 'Trazado de surcos, profundidad según tamaño de semilla, marcos de plantación y conteo de plantas por manzana.',
      keyFormula: 'Plantas/lote = Área total (m²) ÷ (Dist. entre surcos × Dist. entre plantas)',
      application: 'Establecer poblaciones exactas de maíz, frijol u hortalizas en parcelas demostrativas.'
    },
    {
      title: 'Bitácora de campo y monitoreo de germinación',
      summary: 'Registro ordenado de fechas, labores, clima, porcentaje de germinación y observaciones fenológicas.',
      keyFormula: '% Germinación = (Semillas germinadas ÷ Semillas sembradas) × 100',
      application: 'Evaluar calidad de semilla antes de sembrar y decidir si se requiere resiembra.'
    }
  ],
  'Química Inorgánica': [
    {
      title: 'Estructura atómica, tabla periódica y enlaces químicos',
      summary: 'Propiedades de macro y micronutrientes minerales, formación de iones (cationes y aniones) y enlaces iónicos/covalentes.',
      keyFormula: 'Cationes: NH₄⁺, K⁺, Ca²⁺, Mg²⁺  |  Aniones: NO₃⁻, H₂PO₄⁻, SO₄²⁻',
      application: 'Entender cómo se absorben los nutrientes minerales y por qué la arcilla retiene cationes.'
    },
    {
      title: 'Estequiometría, mol y balanceo de reacciones',
      summary: 'Cálculo de masa molar (g/mol), conversión gramos–moles, pureza de reactivos y balanceo de ecuaciones químicas.',
      keyFormula: 'n (moles) = masa (g) ÷ Masa Molar (g/mol)',
      application: 'Calcular pureza química de enmiendas (CaCO₃) y equivalentes de nutrientes en fertilizantes.'
    },
    {
      title: 'Soluciones, Molaridad (M), ppm y diluciones',
      summary: 'Preparación precisa de soluciones nutritivas y caldos agrícolas usando molaridad, porcentaje peso/volumen y ppm.',
      keyFormula: '1 ppm = 1 mg/L = 1 g / 1,000 L  |  M = n ÷ V(L)  |  C₁·V₁ = C₂·V₂',
      application: 'Formular tanques de fertirriego e hidroponía sin quemar raíces ni fallar en la dosis.'
    },
    {
      title: 'Ácidos, bases, escala de pH y precipitación de sales',
      summary: 'Cálculo de pH y pOH, reacciones de neutralización y compatibilidad química entre fertilizantes solubles.',
      keyFormula: 'pH = −log₁₀[H⁺]  |  pH + pOH = 14  |  Ca²⁺ + SO₄²⁻ → CaSO₄↓ (precipitado)',
      application: 'Separar Nitrato de Calcio (Tanque A) de fosfatos y sulfatos (Tanque B) para no tapar goteros.'
    }
  ],

  // ======================= 2.º CICLO =======================
  'Anatomía y Morfología Vegetal': [
    {
      title: 'Tejidos vegetales: meristemos, parénquima y sostén',
      summary: 'Función de meristemos apicales y laterales (cámbium), parénquima fotosintético, colénquima y esclerénquima.',
      keyFormula: 'Cámbium vascular = tejido clave para crecimiento en grosor y prendimiento de injertos',
      application: 'Alinear correctamente el cámbium al injertar aguacate, cítricos o café.'
    },
    {
      title: 'Tejidos conductores: xilema y floema',
      summary: 'Estructura de vasos y traqueidas (xilema) frente a tubos cribosos (floema) y dirección del transporte de savia.',
      keyFormula: 'Xilema: agua y minerales (raíz → hoja)  |  Floema: azúcares (hoja → fruto/raíz)',
      application: 'Diagnosticar marchitez vascular (Fusarium/Ralstonia) haciendo corte transversal de tallo.'
    },
    {
      title: 'Morfología de raíz y tallo en monocotiledóneas y dicotiledóneas',
      summary: 'Diferencias entre raíz pivotante y fasciculada, haces vasculares, nudos, entrenudos y yemas vegetativas/florales.',
      keyFormula: 'Dicotiledóneas (café, tomate): raíz pivotante  |  Monocotiledóneas (maíz): fasciculada',
      application: 'Definir profundidad de muestreo de suelo, aporque y colocación del fertilizante.'
    },
    {
      title: 'Hoja, estomas, flor y fruto',
      summary: 'Anatomía foliar (cutícula, mesófilo, estomas), partes florales, polinización y clasificación de frutos agrícolas.',
      keyFormula: 'Estomas regulan entrada de CO₂ y salida de vapor de agua (transpiración)',
      application: 'Aplicar fertilizantes foliares en horas frescas cuando los estomas están abiertos y no hay evaporación rápida.'
    }
  ],
  'Cálculo I': [
    {
      title: 'Límites, formas indeterminadas y continuidad',
      summary: 'Evaluación gráfica y algebraica de límites, factorización de formas 0/0, límites laterales y continuidad de funciones.',
      keyFormula: 'lim(x→c) f(x) = L  |  Continuidad: f(c) existe y coincide con el límite',
      application: 'Analizar el comportamiento de curvas de crecimiento y respuestas biológicas cerca de umbrales.'
    },
    {
      title: 'La derivada y reglas básicas de derivación',
      summary: 'Interpretación geométrica (pendiente de la tangente) y cálculo directo con reglas de potencia, producto y cociente.',
      keyFormula: 'd/dx(xⁿ) = n·xⁿ⁻¹  |  (u·v)\' = u\'v + uv\'  |  (u/v)\' = (u\'v − uv\') / v²',
      application: 'Medir la tasa instantánea de ganancia de rendimiento por cada kilogramo adicional de fertilizante.'
    },
    {
      title: 'Regla de la cadena y derivadas de funciones trascendentes',
      summary: 'Derivación de funciones compuestas, exponenciales, logarítmicas y trigonométricas paso a paso.',
      keyFormula: 'd/dx[f(g(x))] = f\'(g(x))·g\'(x)  |  d/dx(eˣ) = eˣ  |  d/dx(ln x) = 1/x',
      application: 'Modelar tasas de crecimiento exponencial/logístico de cultivos y epidemias foliares.'
    },
    {
      title: 'Optimización: máximos, mínimos y concavidad',
      summary: 'Criterio de la primera y segunda derivada para hallar puntos críticos, máximos de producción y mínimos de costo.',
      keyFormula: 'Y\'(x) = 0 y Y\'\'(x) < 0 ⇒ Máximo  |  En Y = a + bx − cx², x* = b ÷ (2c)',
      application: 'Determinar la dosis exacta de Nitrógeno que maximiza el rendimiento físico o económico.'
    }
  ],
  'Comunicación Científica': [
    {
      title: 'Estructura IMRyD de informes y artículos técnicos',
      summary: 'Organización clara de Introducción, Materiales y Métodos, Resultados y Discusión en reportes agronómicos.',
      keyFormula: 'Informe científico = Título preciso + Resumen + IMRyD + Referencias',
      application: 'Redactar informes de giras de campo, laboratorios y futuros artículos de tesis.'
    },
    {
      title: 'Búsqueda bibliográfica y evaluación de fuentes confiables',
      summary: 'Uso de repositorios científicos (IICA, FAO, ICTA, SciELO, Google Scholar) y filtros por rigor y actualidad.',
      keyFormula: 'Fuente confiable = Revisión por pares o institución técnica + Datos verificables',
      application: 'Sustentar marcos teóricos y diagnósticos técnicos con evidencia real y actualizada.'
    },
    {
      title: 'Normas de citación (APA / IICA) y prevención de plagio',
      summary: 'Citas en texto, lista de referencias bibliográficas, parafraseo técnico y respeto a la autoría científica.',
      keyFormula: 'Cita en texto: (Autor, Año)  |  Lista ordenada alfabéticamente al final',
      application: 'Evitar errores de citación en trabajos universitarios y protocolos de Seminario de Tesis.'
    },
    {
      title: 'Diseño de tablas, gráficos y presentaciones técnicas orales',
      summary: 'Cómo presentar datos numéricos con unidades claras, títulos autoexplicativos y exposiciones breves y convincentes.',
      keyFormula: '1 idea central por diapositiva + Gráficos limpios con unidades (kg/ha, %, mm)',
      application: 'Exponer resultados de ensayos ante catedráticos, técnicos de finca o grupos de productores.'
    }
  ],
  'Entomología General': [
    {
      title: 'Morfología externa e interna de los insectos',
      summary: 'Cabeza, tórax y abdomen; tipos de antenas, patas, alas y aparatos bucales (masticador, picador-chupador, raspador).',
      keyFormula: 'Aparato bucal determina el tipo de daño en planta y la estrategia de control',
      application: 'Distinguir daños de masticadores (gallina ciega, cogollero) frente a chupadores (mosca blanca, áfidos).'
    },
    {
      title: 'Metamorfosis y ciclos biológicos',
      summary: 'Diferencias entre metamorfosis incompleta (hemimetábola) y completa (holometábola: huevo, larva, pupa, adulto).',
      keyFormula: 'Holometábolos: Huevo → Larva → Pupa → Adulto (controlar en estadios larvales tempranos)',
      application: 'Programar monitoreos y aplicaciones en el estadio vulnerable antes de que la larva penetre el fruto.'
    },
    {
      title: 'Principales órdenes de importancia agrícola en Guatemala',
      summary: 'Identificación práctica de Lepidoptera, Coleoptera, Hemiptera, Diptera, Thysanoptera e Hymenoptera.',
      keyFormula: 'Hemiptera (mosca blanca/chicharrita) = principales vectores de virus y bacterias',
      application: 'Reconocer en campo a Dalbulus maidis en maíz, broca en café y trips en hortalizas.'
    },
    {
      title: 'Insectos benéficos: depredadores, parasitoides y polinizadores',
      summary: 'Rol ecológico de mariquitas, crisopas, avispas parasitoides y abejas en el equilibrio del agroecosistema.',
      keyFormula: 'Conservar enemigos naturales reduce costos y evita resurgencia de plagas',
      application: 'Usar productos selectivos y bandas florales para proteger polinizadores y controladores biológicos.'
    }
  ],
  'Prácticas Agronómicas II': [
    {
      title: 'Establecimiento y manejo de granos básicos y hortalizas',
      summary: 'Labores culturales desde siembra hasta cosecha: raleo, aporque, limpia oportuna y tutorado.',
      keyFormula: 'Labores oportunas en primeros 30–40 días definen >70% del potencial de cosecha',
      application: 'Manejar parcelas escolares de maíz, frijol o tomate con criterios técnicos reales.'
    },
    {
      title: 'Podas de formación, desbrote y manejo de dosel',
      summary: 'Eliminación de chupones, hojas senescentes y ramas improductivas para mejorar ventilación e iluminación.',
      keyFormula: 'Mejor ventilación + luz interna = menor humedad foliar y menos hongos',
      application: 'Aplicar deshije en tomate/chile y podas sanitarias básicas con herramientas desinfectadas.'
    },
    {
      title: 'Monitoreo de vigor, nutrición y plagas en campo',
      summary: 'Recorrido sistemático en "W" o cinco de oros para medir altura, número de hojas, síntomas y conteo de insectos.',
      keyFormula: 'Incidencia (%) = (Plantas afectadas ÷ Total plantas evaluadas) × 100',
      application: 'Detectar brotes de plagas o deficiencias nutricionales antes de que causen pérdida económica.'
    },
    {
      title: 'Estimación de rendimiento y registro de costos de parcela',
      summary: 'Muestreo de cosecha por metro cuadrado o surco, proyección a manzana/hectárea y cálculo de margen básico.',
      keyFormula: 'Rendimiento (qq/mz) = (kg en muestra ÷ m² muestra) × 7,000 ÷ 45.36',
      application: 'Evaluar si el manejo aplicado en campo resultó rentable para el productor.'
    }
  ],
  'Química Orgánica': [
    {
      title: 'El átomo de carbono, hibridación e hidrocarburos',
      summary: 'Tetravalencia del carbono, enlaces simples/dobles/triples, alcanos, alquenos, alquinos y compuestos aromáticos.',
      keyFormula: 'Carbono forma 4 enlaces covalentes → esqueletos lineales, ramificados y cíclicos',
      application: 'Comprender la estructura base de aceites agrícolas, ceras cuticulares y moléculas activas.'
    },
    {
      title: 'Grupos funcionales orgánicos esenciales',
      summary: 'Identificación y propiedades de alcoholes (−OH), aldehídos, cetonas, ácidos carboxílicos (−COOH), ésteres y aminas (−NH₂).',
      keyFormula: '−COOH (ácido)  |  −OH (hidroxilo)  |  −NH₂ (amino)  |  −C=O (carbonilo)',
      application: 'Explicar cómo los grupos −COOH de ácidos húmicos generan carga negativa (CIC) en el suelo.'
    },
    {
      title: 'Polaridad, solubilidad y formulaciones de agroquímicos',
      summary: 'Relación entre estructura polar/apolar y la solubilidad en agua o lípidos (cutícula foliar).',
      keyFormula: 'Lo semejante disuelve a lo semejante → emulsificantes y coadyuvantes mejoran cobertura',
      application: 'Entender diferencias entre concentrados emulsionables (EC), polvos mojables (WP) y suspensiones (SC).'
    },
    {
      title: 'Biomoléculas orgánicas: carbohidratos, lípidos y aminoácidos',
      summary: 'Estructura química básica de monosacáridos, almidón, celulosa, fosfolípidos y enlaces peptídicos.',
      keyFormula: 'Glucosa → Celulosa (pared) / Almidón (reserva)  |  Aminoácidos → Proteínas/Enzimas',
      application: 'Base directa para comprender Bioquímica, nutrición foliar con aminoácidos y calidad de frutos.'
    }
  ],

  // ======================= 3.º CICLO =======================
  'Bioquímica': [
    {
      title: 'Enzimas, catálisis biológica y factores que las regulan',
      summary: 'Estructura proteica de enzimas, energía de activación, cofactores minerales (Mg²⁺, Zn²⁺, Fe²⁺) y efecto de temperatura y pH.',
      keyFormula: 'E + S ⇌ ES → E + P  (cofactores minerales activan enzimas vegetales)',
      application: 'Explicar por qué la deficiencia de micronutrientes bloquea síntesis de clorofila y auxinas.'
    },
    {
      title: 'Bioenergética: ATP y rutas de respiración celular',
      summary: 'Glucólisis, Ciclo de Krebs y cadena transportadora de electrones para producir energía celular (ATP).',
      keyFormula: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ~30–32 ATP',
      application: 'Comprender cómo el encharcamiento detiene la respiración aeróbica radicular y mata el cultivo.'
    },
    {
      title: 'Bioquímica de la fotosíntesis y enzima RuBisCO',
      summary: 'Fotofosforilación en tilacoides (ATP y NADPH) y fijación de carbono en el Ciclo de Calvin (estroma).',
      keyFormula: 'Fase luminosa → ATP + NADPH  |  Ciclo de Calvin (RuBisCO) → Triosas fosfato',
      application: 'Entender la fotorrespiración en climas cálidos y el mejor desempeño de cultivos C4 (maíz, caña).'
    },
    {
      title: 'Metabolismo del nitrógeno y metabolitos secundarios',
      summary: 'Reducción de nitrato (nitrato reductasa), síntesis de aminoácidos y rol defensivo de fenoles, terpenos y alcaloides.',
      keyFormula: 'NO₃⁻ → NO₂⁻ → NH₄⁺ → Glutamina/Glutamato (asimilación de nitrógeno)',
      application: 'Relacionar nutrición con molibdeno/nitrógeno y defensas naturales de la planta ante plagas.'
    }
  ],
  'Botánica Sistemática': [
    {
      title: 'Principios de taxonomía y nomenclatura binomial',
      summary: 'Jerarquía taxonómica (Familia, Género, Especie), reglas del nombre científico y uso de claves dicotómicas.',
      keyFormula: 'Nombre científico = Género (mayúscula) + epíteto específico (minúscula) en cursiva',
      application: 'Identificar sin ambigüedad cultivos, malezas y árboles forestales (ej. Coffea arabica, Zea mays).'
    },
    {
      title: 'Familias Poaceae (Gramíneas) y Fabaceae (Leguminosas)',
      summary: 'Caracteres diagnósticos florales y vegetativos de los dos pilares de la alimentación y rotación agrícola.',
      keyFormula: 'Poaceae (maíz, caña, arroz) + Fabaceae (frijol, Inga, maní) = rotación complementaria',
      application: 'Aprovechar la fijación biológica de nitrógeno de Fabaceae para recuperar suelos agotados.'
    },
    {
      title: 'Familias Solanaceae, Cucurbitaceae y Brassicaceae',
      summary: 'Reconocimiento de las principales familias hortícolas del altiplano y oriente de Guatemala.',
      keyFormula: 'No rotar dentro de la misma familia (ej. papa → tomate → chile son Solanaceae)',
      application: 'Diseñar rotaciones sanitarias que corten el ciclo de nematodos, Phytophthora y virus.'
    },
    {
      title: 'Familias Rubiaceae, Lauraceae, Rutaceae y malezas frecuentes',
      summary: 'Identificación botánica de café, aguacate, cítricos y familias clave de arvenses (Asteraceae, Cyperaceae).',
      keyFormula: 'Identificar si la maleza es hoja ancha, gramínea o ciperácea define su manejo',
      application: 'Seleccionar prácticas culturales o herbicidas selectivos correctos sin dañar el cultivo.'
    }
  ],
  'Cálculo II': [
    {
      title: 'Antiderivadas e integral indefinida',
      summary: 'Concepto de primitiva, reglas inmediatas de integración para potencias, exponenciales y 1/x, y constante +C.',
      keyFormula: '∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C  (n ≠ −1)  |  ∫ (1/x) dx = ln|x| + C',
      application: 'Reconstruir funciones de acumulación de biomasa o agua a partir de tasas de cambio.'
    },
    {
      title: 'Integral definida y Teorema Fundamental del Cálculo',
      summary: 'Sumas de Riemann, Regla de Barrow F(b) − F(a) y cálculo exacto de áreas bajo curvas continuas.',
      keyFormula: '∫ₐᵇ f(x) dx = F(b) − F(a)',
      application: 'Calcular el volumen total bombeado V = ∫ Q(t) dt cuando el caudal varía con el sol o la presión.'
    },
    {
      title: 'Técnicas de integración: sustitución y por partes',
      summary: 'Cambio de variable u para integrales compuestas e integración por partes (regla ILATE) para productos.',
      keyFormula: '∫ u dv = u·v − ∫ v du',
      application: 'Resolver modelos matemáticos de infiltración, decaimiento de residuos y curvas sigmoidales.'
    },
    {
      title: 'Áreas entre curvas, volúmenes y valor promedio',
      summary: 'Cálculo de áreas de terrenos de bordes curvos, volúmenes de reservorios y promedio integral de funciones.',
      keyFormula: 'Área = ∫ₐᵇ [f(x) − g(x)] dx  |  Valor promedio = (1/(b−a)) ∫ₐᵇ f(x) dx',
      application: 'Estimar capacidad de embalses rurales y temperatura o radiación promedio diaria.'
    }
  ],
  'Climatología y Zonas de Vida': [
    {
      title: 'Elementos del clima y estaciones agrometeorológicas',
      summary: 'Medición e interpretación de radiación solar, temperatura, humedad relativa, precipitación, viento y ETo.',
      keyFormula: 'Gradiente térmico altitudinal ≈ −0.6 °C por cada +100 m de altitud',
      application: 'Leer boletines agrometeorológicos (INSIVUMEH / Anacafé) para programar siembras y riegos.'
    },
    {
      title: 'Zonas de Vida de Holdridge en Guatemala',
      summary: 'Clasificación ecológica basada en biotemperatura, precipitación anual y relación de evapotranspiración potencial.',
      keyFormula: 'Pisos agrícolas GT: Costa Sur (0–400 m) · Bocacosta (500–1,400 m) · Altiplano (>1,500 m)',
      application: 'Seleccionar cultivos y variedades adaptadas al piso altitudinal y régimen de lluvias local.'
    },
    {
      title: 'Balance hídrico climático y canícula',
      summary: 'Comparación mensual entre lluvia efectiva (Pe) y demanda evaporativa (ETc) para detectar déficits y excesos.',
      keyFormula: 'Déficit hídrico = ETc − Pe (define necesidad de riego suplementario)',
      application: 'Planificar fechas de siembra evitando que la floración del maíz coincida con la canícula.'
    },
    {
      title: 'Grados-día de desarrollo (GDD), heladas y ENOS (El Niño / La Niña)',
      summary: 'Cálculo de tiempo térmico acumulado para predecir cosecha y alertas ante sequías o lluvias extremas.',
      keyFormula: 'GDD diario = [(Tmax + Tmin) ÷ 2] − Tbase',
      application: 'Estimar fecha de floración/cosecha y activar protección contra heladas en el altiplano.'
    }
  ],
  'Física I (General)': [
    {
      title: 'Vectores, unidades del SI y cinemática básica',
      summary: 'Conversión de unidades, suma de componentes vectoriales, movimiento rectilíneo uniforme y acelerado.',
      keyFormula: 'm/s = (km/h) ÷ 3.6  |  Fx = F·cos(θ)  |  Fy = F·sen(θ)',
      application: 'Descomponer fuerzas de tiro en implementos inclinados y calcular velocidades reales de tractor.'
    },
    {
      title: 'Leyes de Newton y fuerzas de fricción',
      summary: 'Equilibrio de fuerzas, segunda ley F = m·a, peso, fuerza normal y rozamiento suelo–implemento.',
      keyFormula: 'ΣF = m · a  |  fr = μ · N',
      application: 'Evaluar la resistencia del suelo a la labranza y el lastre necesario para reducir patinaje.'
    },
    {
      title: 'Trabajo mecánico, energía y potencia (Watts, kW, HP)',
      summary: 'Relación entre fuerza de tiro, distancia, velocidad de avance y potencia útil requerida en maquinaria.',
      keyFormula: 'W = F · d  |  P = F · v  |  1 HP ≈ 746 W  |  1 kW = 1,000 W',
      application: 'Dimensionar la potencia (HP) de tractor requerida para arar o subsolar un lote pesado.'
    },
    {
      title: 'Torque, palancas y equilibrio de estructuras rurales',
      summary: 'Momento de fuerza (τ = F·r), ventaja mecánica en poleas y estabilidad de techos e invernaderos.',
      keyFormula: 'τ = F · r (N·m)  |  Στ = 0 (equilibrio rotacional)',
      application: 'Entender el torque de la toma de fuerza (TDF) y el anclaje de estructuras contra viento.'
    }
  ],
  'Topografía Aplicada a la Agricultura': [
    {
      title: 'Medición de distancias, rumbos, azimuts y cálculo de áreas',
      summary: 'Levantamientos planimétricos con cinta, brújula, estación total o GPS y cálculo de polígonos cerrados.',
      keyFormula: 'Azimut: 0°–360° desde el Norte  |  1 mz = 6,987.4 m² ≈ 0.70 ha',
      application: 'Determinar con exactitud la superficie útil de siembra y dividir fincas en lotes.'
    },
    {
      title: 'Altimetría, desniveles y cálculo de pendiente (%)',
      summary: 'Nivelación diferencial con nivel de ingeniero, cotas de terreno y cálculo de pendiente porcentual.',
      keyFormula: 'Pendiente (%) = (Diferencia vertical ΔV ÷ Distancia horizontal ΔH) × 100',
      application: 'Clasificar suelos por pendiente para definir obras de conservación y presión por gravedad.'
    },
    {
      title: 'Curvas de nivel y calibración del Nivel en "A"',
      summary: 'Interpretación de mapas topográficos y trazado práctico en campo de líneas a nivel en laderas.',
      keyFormula: 'Curvas juntas = pendiente fuerte  |  Curvas separadas = terreno plano',
      application: 'Trazar surcos en contorno, acequias y barreras vivas sin necesidad de equipo costoso.'
    },
    {
      title: 'Diseño topográfico de drenajes, terrazas y reservorios',
      summary: 'Pendientes mínimas de escurrimiento seguro (0.5–1%) y cálculo de volúmenes de corte y relleno.',
      keyFormula: 'Volumen aproximado = [(A₁ + A₂) ÷ 2] × distancia',
      application: 'Evitar encharcamientos en banano/hortalizas y cubicar reservorios de cosecha de agua.'
    }
  ],

  // ======================= 4.º CICLO =======================
  'Agrohidrología': [
    {
      title: 'Ciclo hidrológico y delimitación de microcuencas',
      summary: 'Componentes del balance en cuenca (precipitación, intercepción, infiltración, escorrentía y evapotranspiración).',
      keyFormula: 'P = E + ET + I + ΔS (Ecuación general del balance hidrológico)',
      application: 'Evaluar la oferta hídrica real de una quebrada o nacimiento para riego comunitario.'
    },
    {
      title: 'Infiltración del suelo y escorrentía superficial',
      summary: 'Velocidad de infiltración según textura y cobertura, método racional para estimar caudales pico de crecida.',
      keyFormula: 'Método racional: Q = (C · I · A) ÷ 360 (m³/s)',
      application: 'Dimensionar canales de desvío y evitar que la lluvia arrastre la capa arable en laderas.'
    },
    {
      title: 'Evapotranspiración de referencia (ETo) y del cultivo (ETc)',
      summary: 'Uso de Penman-Monteith y coeficientes fenológicos Kc (inicial, desarrollo, medio y madurez) de la FAO.',
      keyFormula: 'ETc = ETo × Kc  (mm/día)',
      application: 'Estimar el consumo diario exacto de agua de un cultivo en cada etapa fenológica.'
    },
    {
      title: 'Cosecha de agua de lluvia y protección de zonas de recarga',
      summary: 'Captación de techos y escorrentía, reservorios con geomembrana y reforestación de cabeceras de cuenca.',
      keyFormula: 'Volumen captado (L) = Área techo (m²) × Lluvia (mm) × Coeficiente escorrentía',
      application: 'Asegurar agua para riego en época seca en el Corredor Seco y altiplano de Guatemala.'
    }
  ],
  'Ecología General': [
    {
      title: 'Flujo de energía y ciclos biogeoquímicos (C, N, P)',
      summary: 'Productores primarios, descomponedores y reciclaje de carbono, nitrógeno y fósforo en ecosistemas.',
      keyFormula: 'Fijación biológica + mineralización → nutrientes disponibles sin agotar el suelo',
      application: 'Diseñar sistemas con abonos verdes y rastrojos que cierren los ciclos de nutrientes.'
    },
    {
      title: 'Dinámica de poblaciones y relaciones interespecíficas',
      summary: 'Crecimiento exponencial vs. logístico (capacidad de carga K), competencia, depredación, parasitismo y mutualismo.',
      keyFormula: 'Mutualismo clave: Rhizobium–Leguminosas y Micorrizas–Raíces',
      application: 'Comprender explosiones poblacionales de plagas y el rol estabilizador de enemigos naturales.'
    },
    {
      title: 'Biodiversidad funcional y estructura de agroecosistemas',
      summary: 'Diferencia entre monocultivo simplificado y policultivos/agroforestería con mayor resiliencia ecológica.',
      keyFormula: 'Mayor diversidad vegetal y edáfica = mayor estabilidad frente a plagas y sequía',
      application: 'Integrar cercas vivas, cultivos asociados (milpa: maíz–frijol–ayote) y corredores biológicos.'
    },
    {
      title: 'Principios de agricultura de conservación y servicios ecosistémicos',
      summary: 'Labranza mínima, cobertura permanente y rotación de cultivos para proteger polinización, agua y suelo.',
      keyFormula: '3 pilares FAO: Labranza mínima + Cobertura permanente + Rotación diversa',
      application: 'Recuperar suelos degradados manteniendo la productividad a largo plazo.'
    }
  ],
  'Edafología I': [
    {
      title: 'Génesis del suelo y perfil edáfico (Horizontes O, A, B, C)',
      summary: 'Factores formadores (clima, roca madre, relieve, organismos y tiempo) e identificación de horizontes en calicata.',
      keyFormula: 'Suelo = f(Clima, Organismos, Relieve, Material parental, Tiempo)',
      application: 'Evaluar profundidad efectiva radicular y detectar capas endurecidas o pie de arado.'
    },
    {
      title: 'Textura del suelo y uso del triángulo textural',
      summary: 'Proporción de arena, limo y arcilla (método de Bouyoucos y tacto en campo) y su efecto en drenaje y fertilidad.',
      keyFormula: '% Arena + % Limo + % Arcilla = 100%  (Franco = equilibrio ideal)',
      application: 'Ajustar frecuencia de riego y fraccionamiento de nitrógeno según si el suelo es arenoso o arcilloso.'
    },
    {
      title: 'Estructura, densidad aparente y porosidad',
      summary: 'Tipos de agregados (granular, bloques, laminar), medición de densidad aparente (Da) y diagnóstico de compactación.',
      keyFormula: 'Da = Masa suelo seco ÷ Volumen total  |  Porosidad (%) = [1 − (Da ÷ 2.65)] × 100',
      application: 'Detectar compactación (Da > 1.5 g/cm³ en suelos francos) y corregir con subsolado y materia orgánica.'
    },
    {
      title: 'Muestreo representativo de suelo y materia orgánica',
      summary: 'Protocolo de muestreo compuesto en zig-zag (15–20 submuestras, 0–20 cm) y función física del humus/compost.',
      keyFormula: '1 muestra compuesta = 15–20 submuestras en zig-zag → enviar 1 lb (500 g)',
      application: 'Evitar errores de hasta 40% en el diagnóstico de laboratorio antes de comprar fertilizante.'
    }
  ],
  'Estadística para la Toma de Decisiones': [
    {
      title: 'Estadística descriptiva: tendencia central y dispersión',
      summary: 'Cálculo e interpretación de media aritmética, mediana, moda, varianza muestral y desviación estándar.',
      keyFormula: 'x̄ = (Σ xᵢ) ÷ n  |  s = √[Σ(xᵢ − x̄)² ÷ (n − 1)]',
      application: 'Resumir pesos de fruto, rendimientos por parcela o calibres de exportación con rigor.'
    },
    {
      title: 'Coeficiente de variación (CV%) y control de uniformidad',
      summary: 'Medida relativa de dispersión para comparar variabilidad entre ensayos o lotes con distintas unidades.',
      keyFormula: 'CV (%) = (s ÷ x̄) × 100  (CV < 15% indica buena uniformidad en campo)',
      application: 'Evaluar si la calibración de emisores de riego o un ensayo de campo es suficientemente uniforme.'
    },
    {
      title: 'Probabilidad y distribución normal (Campana de Gauss)',
      summary: 'Regla empírica 68–95–99.7%, estandarización de puntajes z e intervalos de confianza para la media.',
      keyFormula: 'z = (x − μ) ÷ σ  |  ±1σ ≈ 68%  |  ±2σ ≈ 95% de los datos',
      application: 'Estimar el porcentaje de fruta que cumple peso comercial mínimo en empacadora.'
    },
    {
      title: 'Pruebas de hipótesis (t de Student), valor-p y correlación',
      summary: 'Planteamiento de H₀ y H₁, interpretación del valor-p (< 0.05) y análisis de regresión lineal (R²).',
      keyFormula: 'Si p < 0.05 ⇒ se rechaza H₀ (existe diferencia estadísticamente significativa)',
      application: 'Demostrar con datos si una variedad o fertilizante supera realmente al testigo.'
    }
  ],
  'Física II (Aplicada)': [
    {
      title: 'Hidrostática y presión en columnas de agua',
      summary: 'Principio de Pascal, presión hidrostática en reservorios y conversión rápida entre mca, bar, PSI y kPa.',
      keyFormula: 'P = ρ · g · h  |  10 mca ≈ 1 bar ≈ 14.5 PSI ≈ 100 kPa',
      application: 'Calcular si un reservorio en ladera genera suficiente presión por gravedad para riego por goteo.'
    },
    {
      title: 'Hidrodinámica: ecuación de continuidad y Bernoulli',
      summary: 'Relación entre caudal, diámetro de tubería, velocidad de flujo y pérdidas de carga por fricción.',
      keyFormula: 'Q = A₁·v₁ = A₂·v₂  |  P_bomba (kW) = (Q[L/s] × H[mca]) ÷ (102 × Ef)',
      application: 'Seleccionar el diámetro correcto de tubería PVC y potencia de bomba sin cavitación.'
    },
    {
      title: 'Termodinámica, transferencia de calor y psicrometría',
      summary: 'Calor sensible y latente, conducción/convección/radiación, humedad relativa y punto de rocío.',
      keyFormula: 'Q = m · c · ΔT  (calor sensible en enfriamiento y secado)',
      application: 'Manejar ventilación en invernaderos, secado de café/granos y cadena de frío poscosecha.'
    },
    {
      title: 'Electricidad aplicada a motores, bombas y cercas',
      summary: 'Ley de Ohm, potencia eléctrica (Watts/kWh), circuitos monofásicos/trifásicos y cálculo de consumo energético.',
      keyFormula: 'V = I · R  |  P = V · I  |  Costo = kW × horas × tarifa (Q/kWh)',
      application: 'Estimar el gasto mensual de energía eléctrica de una bomba de pozo o cuarto frío.'
    }
  ],
  'Sistemas de Información Geográfica': [
    {
      title: 'Sistemas de coordenadas y proyecciones en Guatemala',
      summary: 'Diferencia entre coordenadas geográficas (WGS84 EPSG:4326) y proyectadas métricas (UTM 15N / GTM).',
      keyFormula: 'Medir áreas exactas en Guatemala ⇒ usar UTM Zona 15N (EPSG:32615) o GTM',
      application: 'Evitar errores de distorsión al calcular hectáreas, polígonos EUDR y distancias en QGIS.'
    },
    {
      title: 'Datos vectoriales: puntos, líneas y polígonos en QGIS',
      summary: 'Digitalización de lotes, puntos de muestreo de suelo, redes de riego y manejo de tablas de atributos.',
      keyFormula: 'Vectorial: Puntos (muestras) · Líneas (caminos/canales) · Polígonos (lotes)',
      application: 'Crear el mapa digital completo de la finca con variedades, edades y rendimientos por lote.'
    },
    {
      title: 'Datos ráster, modelos digitales de elevación (DEM) y pendientes',
      summary: 'Procesamiento de imágenes satelitales, generación automática de curvas de nivel, mapas de pendiente y cuencas.',
      keyFormula: 'DEM → Mapa de pendientes + Dirección de flujo + Delimitación de microcuenca',
      application: 'Identificar zonas con alto riesgo de erosión hídrica o mal drenaje desde el escritorio.'
    },
    {
      title: 'Teledetección satelital (Sentinel-2) y mapas temáticos',
      summary: 'Descarga gratuita de imágenes satelitales, cálculo de índices de vegetación (NDVI) y exportación de mapas.',
      keyFormula: 'NDVI = (NIR − Rojo) ÷ (NIR + Rojo)',
      application: 'Detectar estrés hídrico o sanitario en parcelas grandes antes de que sea visible a simple vista.'
    }
  ],

  // ======================= 5.º CICLO =======================
  'Economía Agrícola': [
    {
      title: 'Oferta, demanda, elasticidad y formación de precios',
      summary: 'Comportamiento estacional de precios agrícolas, estacionalidad de cosechas y márgenes de comercialización.',
      keyFormula: 'Estacionalidad de siembra → planificar cosecha en ventanas de mejor precio',
      application: 'Analizar por qué el tomate o la papa caen de precio en picos de cosecha y cómo escalonar siembras.'
    },
    {
      title: 'Estructura de costos de producción agrícola',
      summary: 'Clasificación de costos fijos (arrendamiento, depreciación) y costos variables (semilla, fertilizante, jornales).',
      keyFormula: 'Costo Total (CT) = Costo Fijo (CF) + Costo Variable (CV)  |  Costo unitario = CT ÷ Producción',
      application: 'Armar el presupuesto real por manzana o hectárea para café, maíz o hortalizas.'
    },
    {
      title: 'Punto de equilibrio y rentabilidad por ciclo',
      summary: 'Cálculo del rendimiento mínimo necesario para cubrir todos los costos y del margen neto de ganancia.',
      keyFormula: 'Punto de equilibrio (qq) = Costo Total (Q) ÷ Precio de venta (Q/qq)',
      application: 'Saber exactamente cuántos quintales/mz debes cosechar para no perder dinero.'
    },
    {
      title: 'Ley de rendimientos decrecientes y óptimo económico',
      summary: 'Diferencia entre rendimiento físico máximo y dosis económicamente óptima (cuando ingreso marginal = costo marginal).',
      keyFormula: 'Óptimo económico: Ingreso Marginal (IMg) = Costo Marginal (CMg)',
      application: 'Evitar aplicar los últimos sacos de fertilizante que cuestan más que el grano extra que producen.'
    }
  ],
  'Edafología II': [
    {
      title: 'Coloides del suelo y Capacidad de Intercambio Catiónico (CIC)',
      summary: 'Cargas negativas en arcillas y humus que retienen Ca²⁺, Mg²⁺, K⁺ y NH₄⁺ evitando su lavado por lluvia.',
      keyFormula: 'CIC (cmol(+)/kg) alta (>20) = alta reserva nutricional  |  % Sat. Bases = [(Ca+Mg+K)/CIC]×100',
      application: 'Definir si el suelo soporta aplicaciones concentradas o requiere fertilización fraccionada.'
    },
    {
      title: 'Acidez del suelo, aluminio intercambiable y encalado',
      summary: 'Efecto tóxico del Al³⁺ en pH < 5.2, poder neutralizante (PRNT) de cal agrícola/dolomítica y cálculo de dosis.',
      keyFormula: 'NC (t/ha) = (f × Al³⁺) × (100 ÷ PRNT)',
      application: 'Corregir suelos ácidos de Alta Verapaz o zonas cafetaleras 30 días antes de fertilizar.'
    },
    {
      title: 'Salinidad, sodicidad y conductividad eléctrica (CE)',
      summary: 'Diagnóstico de suelos salinos (CE > 4 dS/m) y sódicos (PSI > 15%), lavado de sales y uso de yeso agrícola.',
      keyFormula: 'Yeso agrícola (CaSO₄·2H₂O) desplaza Na⁺ sin elevar el pH',
      application: 'Recuperar suelos salinizados bajo invernadero o zonas áridas con riego intensivo.'
    },
    {
      title: 'Dinámica de nutrientes y relaciones catiónicas',
      summary: 'Disponibilidad de N, P, K y micronutrientes según pH y antagonismos (ej. exceso de K⁺ bloquea Mg²⁺).',
      keyFormula: 'Relaciones de referencia: Ca/Mg (3–6)  |  Mg/K (2–4)  |  (Ca+Mg)/K (10–40)',
      application: 'Interpretar análisis químicos completos para evitar deficiencias inducidas por desequilibrio.'
    }
  ],
  'Fisiología Vegetal': [
    {
      title: 'Relaciones hídricas: potencial hídrico y transpiración',
      summary: 'Movimiento del agua desde el suelo hacia la atmósfera por gradiente de potencial hídrico (Ψ) y apertura estomática.',
      keyFormula: 'Ψtotal = Ψosmótico + Ψpresión + Ψmátrico (agua fluye de mayor a menor Ψ)',
      application: 'Entender el estrés hídrico al mediodía y el rol refrigerante de la transpiración en cultivos.'
    },
    {
      title: 'Rutas fotosintéticas C3, C4 y CAM',
      summary: 'Adaptaciones anatómicas y metabólicas de cultivos templados (C3), tropicales de alta radiación (C4) y áridos (CAM).',
      keyFormula: 'C3 (café, frijol) · C4 (maíz, caña — sin fotorrespiración) · CAM (piña, pitahaya — estomas nocturnos)',
      application: 'Optimizar riego, sombra y temperatura según el metabolismo de cada especie.'
    },
    {
      title: 'Nutrición mineral, movilidad y transporte en la planta',
      summary: 'Absorción activa/pasiva por raíces y diferencia diagnóstica entre elementos móviles (N, P, K, Mg) e inmóviles (Ca, Fe, B).',
      keyFormula: 'Síntoma en hoja vieja → nutriente móvil  |  Síntoma en brote nuevo → nutriente inmóvil',
      application: 'Realizar diagnósticos visuales rápidos en campo y complementarlos con análisis foliar.'
    },
    {
      title: 'Fitohormonas, floración y maduración de frutos',
      summary: 'Acción práctica de auxinas (enraizamiento), giberelinas (elongación), citoquininas (brotación), ABA (estrés) y etileno.',
      keyFormula: 'Balance Auxina/Citoquinina controla dominancia apical, brotación y amarre floral',
      application: 'Regular inducción floral en piña/mango, enraizado de esquejes y maduración poscosecha.'
    }
  ],
  'Genética General': [
    {
      title: 'Leyes de Mendel y cuadros de Punnett',
      summary: 'Herencia monohíbrida (3:1) y dihíbrida (9:3:3:1), genotipo, fenotipo, dominancia y recesividad.',
      keyFormula: 'Cruce Aa × Aa ⇒ Genotipo 1 AA : 2 Aa : 1 aa  |  Fenotipo 3 : 1',
      application: 'Predecir la proporción de plantas resistentes a enfermedades en cruces controlados.'
    },
    {
      title: 'Herencia no mendeliana e interacciones génicas',
      summary: 'Dominancia incompleta, codominancia, alelos múltiples, epistasis y herencia poligénica (caracteres cuantitativos).',
      keyFormula: 'Fenotipo (P) = Genotipo (G) + Ambiente (A) + Interacción (G × A)',
      application: 'Entender por qué el rendimiento y la calidad de taza dependen tanto de la variedad como del manejo.'
    },
    {
      title: 'ADN, replicación, transcripción y mutaciones',
      summary: 'Dogma central de la biología molecular (ADN → ARN → Proteína) y origen de la variabilidad genética.',
      keyFormula: 'ADN (replicación) → ARNm (transcripción) → Proteína (traducción)',
      application: 'Comprender cómo surgen razas resistentes de plagas u hongos y cómo funcionan marcadores moleculares.'
    },
    {
      title: 'Genética de poblaciones y principio de Hardy-Weinberg',
      summary: 'Frecuencias alélicas y genotípicas, deriva genética, selección y conservación de germoplasma nativo.',
      keyFormula: 'p + q = 1  |  p² + 2pq + q² = 1',
      application: 'Valorar y conservar maíces criollos y recursos fitogenéticos locales de Guatemala.'
    }
  ],
  'Hidráulica': [
    {
      title: 'Aforo de fuentes de agua y medición de caudales',
      summary: 'Métodos volumétrico (recipiente y cronómetro), flotador y vertederos para cuantificar fuentes de riego.',
      keyFormula: 'Q = Volumen (L) ÷ Tiempo (s)  |  m³/h = L/s × 3.6',
      application: 'Saber exactamente cuántas hectáreas puede regar un pozo o nacimiento en época seca.'
    },
    {
      title: 'Flujo a presión en tuberías y pérdidas de carga',
      summary: 'Cálculo de pérdidas por fricción (Hazen-Williams / Darcy-Weisbach) y pérdidas locales en accesorios.',
      keyFormula: 'Hazen-Williams: hf = 10.67 × L × Q¹·⁸⁵² ÷ (C¹·⁸⁵² × D⁴·⁸⁷)',
      application: 'Elegir diámetros de PVC adecuados para que el último gotero reciba casi la misma presión que el primero.'
    },
    {
      title: 'Flujo en canales abiertos (Ecuación de Manning)',
      summary: 'Diseño de secciones trapezoidales y rectangulares de canales de riego por gravedad y drenaje.',
      keyFormula: 'Manning: Q = (1/n) · A · R^(2/3) · S^(1/2)',
      application: 'Dimensionar canales sin erosión ni sedimentación en fincas de caña, banano o granos.'
    },
    {
      title: 'Selección de bombas, Altura Dinámica Total (ADT) y golpe de ariete',
      summary: 'Cálculo de ADT (desnivel + pérdidas + presión de trabajo), curvas de bomba y válvulas de aire/alivio.',
      keyFormula: 'ADT = Desnivel estático + Pérdidas fricción + Presión requerida en emisor',
      application: 'Comprar la motobomba exacta evitando sobrecostos de combustible o fallas por baja presión.'
    }
  ],
  'Producción Agrícola I (Flores y Frutos)': [
    {
      title: 'Propagación, establecimiento y diseño de huertos frutales',
      summary: 'Selección de portainjertos, trazado en tresbolillo o marco real, ahoyado y establecimiento inicial.',
      keyFormula: 'Tresbolillo aprovecha ~15% más plantas por hectárea que marco cuadrado',
      application: 'Instalar plantaciones ordenadas de aguacate Hass, cítricos, mango o durazno.'
    },
    {
      title: 'Podas de formación, fructificación y renovación',
      summary: 'Arquitectura de copa abierta, entrada de luz, eliminación de ramas secas/chupón y sellado de cortes.',
      keyFormula: 'Luz en toda la copa = mayor inducción floral, mejor color y menor incidencia fúngica',
      application: 'Mantener árboles productivos, fáciles de cosechar y con fruta de calibre comercial.'
    },
    {
      title: 'Inducción floral, polinización, cuajado y nutrición fenológica',
      summary: 'Manejo del agua y nutrientes (B, Zn, Ca, K) en floración y llenado para reducir caída de frutos.',
      keyFormula: 'Boro + Zinc en floración (cuaje)  |  Calcio + Potasio en llenado (firmeza y °Brix)',
      application: 'Incrementar porcentaje de amarre en aguacate, cítricos y flores de corte (rosas, crisantemos).'
    },
    {
      title: 'Índices de cosecha y manejo poscosecha de frutas y flores',
      summary: 'Determinación del punto óptimo (°Brix, materia seca, firmeza), preenfriamiento y control de cadena de frío.',
      keyFormula: 'Aguacate Hass: cosecha ≥ 21–23% de materia seca para maduración uniforme',
      application: 'Reducir rechazos en empaque y prolongar la vida de anaquel para mercado local y exportación.'
    }
  ],

  // ======================= 6.º CICLO =======================
  'Conservación de Suelos y Agua': [
    {
      title: 'Erosión hídrica y Ecuación Universal de Pérdida de Suelo (USLE)',
      summary: 'Mecanismos de erosión laminar, en surcos y cárcavas, y factores que aceleran o frenan la pérdida de suelo.',
      keyFormula: 'USLE: A = R · K · L · S · C · P  (toneladas de suelo perdido/ha/año)',
      application: 'Identificar qué prácticas (C cobertura y P curvas a nivel) reducen drásticamente la erosión.'
    },
    {
      title: 'Obras físicas en ladera: terrazas, acequias y barreras muertas',
      summary: 'Diseño y espaciamiento de acequias de ladera, terrazas individuales para frutales/café y muros de piedra.',
      keyFormula: 'Reducir longitud de pendiente (L) corta la velocidad del agua y favorece infiltración',
      application: 'Estabilizar fincas en pendientes del 15% al 45% en occidente y Verapaces.'
    },
    {
      title: 'Prácticas vegetativas: barreras vivas, mulch y abonos verdes',
      summary: 'Uso de vetiver, zacate limón, izote, cobertura muerta y leguminosas de cobertura (mucuna, canavalia).',
      keyFormula: 'Cobertura del suelo ≥ 30% reduce la erosión hídrica en más de un 60%',
      application: 'Proteger el suelo del impacto directo de las gotas de lluvia con inversión mínima.'
    },
    {
      title: 'Control de cárcavas y conservación del agua en finca',
      summary: 'Diques retenedores de sedimentos (gaviones, madera/piedra) y manejo integrado de escorrentía.',
      keyFormula: 'Tratar la cárcava desde la cabecera hacia abajo con diques escalonados',
      application: 'Frenar zanjas activas que amenazan caminos rurales y terrenos de cultivo.'
    }
  ],
  'Fitogenética': [
    {
      title: 'Sistemas de reproducción: especies autógamas y alógamas',
      summary: 'Diferencia genética entre autopolinización (frijol, arroz, café) y polinización cruzada (maíz, cucurbitáceas).',
      keyFormula: 'Autógamas → líneas puras  |  Alógamas → poblaciones heterocigotas e híbridos',
      application: 'Definir el aislamiento espacial y método de conservación de semilla de cada cultivo.'
    },
    {
      title: 'Heterosis (vigor híbrido) y líneas endogámicas',
      summary: 'Depresión endogámica, formación de líneas puras y cruzamiento F1 para maximizar vigor y uniformidad.',
      keyFormula: 'Heterosis (%) = [(F₁ − Promedio padres) ÷ Promedio padres] × 100',
      application: 'Explicar por qué la semilla F2 de un híbrido de maíz pierde rendimiento frente a la F1.'
    },
    {
      title: 'Poliploidía y citogenética en cultivos agrícolas',
      summary: 'Rol de autopoliploides y alopoliploides en cultivos clave (café arábica 4x, papa 4x, banano 3x sin semilla).',
      keyFormula: 'Triploides (3n) producen frutos sin semilla (ej. banano y sandía seedless)',
      application: 'Entender el origen genético de los cultivos más productivos y su modo de propagación.'
    },
    {
      title: 'Resistencia genética a plagas y enfermedades (ICTA)',
      summary: 'Resistencia vertical (monogénica) vs. horizontal (poligénica más durable) en variedades mejoradas.',
      keyFormula: 'Resistencia horizontal (poligénica) ofrece defensa más estable frente a nuevas razas',
      application: 'Elegir variedades ICTA de maíz y frijol tolerantes a mosaico dorado, roya o sequía.'
    }
  ],
  'Formulación y Evaluación de Proyectos Agrícolas': [
    {
      title: 'Estudio de mercado y cadena de valor agropecuaria',
      summary: 'Análisis de demanda, competencia, precios históricos, canales de comercialización y estándares de calidad.',
      keyFormula: 'Todo proyecto viable comienza validando a quién, a qué precio y cuándo se venderá',
      application: 'Evitar producir cultivos sin comprador seguro o fuera de ventana comercial.'
    },
    {
      title: 'Estudio técnico, tamaño de planta y cronograma de inversiones',
      summary: 'Localización, paquete tecnológico, infraestructura, calendario de labores y presupuesto de inversión inicial.',
      keyFormula: 'Inversión total = Activos fijos + Inversión diferida + Capital de trabajo',
      application: 'Calcular cuánto capital de trabajo se necesita hasta recibir el primer ingreso de cosecha.'
    },
    {
      title: 'Flujo de caja proyectado e indicadores financieros (VAN, TIR, B/C)',
      summary: 'Construcción de flujos netos anuales y evaluación de rentabilidad descontada al costo de oportunidad.',
      keyFormula: 'Proyecto rentable si: VAN > 0  |  TIR > Tasa de descuento  |  B/C > 1',
      application: 'Presentar proyectos bancables de invernaderos, riego o beneficio húmedo.'
    },
    {
      title: 'Análisis de sensibilidad y gestión de riesgos agrícolas',
      summary: 'Simulación de escenarios adversos (caída de precio −20%, baja de rendimiento −15% o alza de insumos).',
      keyFormula: 'Probar VAN y TIR ante caída de precio o rendimiento garantiza solidez del proyecto',
      application: 'Detectar variables críticas antes de comprometer préstamos o ahorros familiares.'
    }
  ],
  'Microbiología Agrícola': [
    {
      title: 'Biodiversidad microbiana de la rizosfera',
      summary: 'Interacciones entre bacterias, hongos, actinomicetos y exudados radiculares en el entorno inmediato de la raíz.',
      keyFormula: 'Rizosfera = zona de máxima actividad biológica y disponibilidad de nutrientes',
      application: 'Mantener humedad y materia orgánica para activar la vida benéfica del suelo.'
    },
    {
      title: 'Fijación biológica de nitrógeno y micorrizas',
      summary: 'Simbiosis Rhizobium–leguminosas, bacterias promotoras (Azospirillum) y hongos micorrícicos arbusculares (HMA).',
      keyFormula: 'Nódulos rosados activos (leghemoglobina) = fijación eficiente de N₂ atmosférico',
      application: 'Inocular semilla de frijol o soya y potenciar absorción de fósforo y agua con micorrizas.'
    },
    {
      title: 'Compostaje aeróbico, Bokashi y lombricompost',
      summary: 'Control de relación C/N (25–30:1), humedad (~50% prueba del puño), aireación y temperatura de higienización.',
      keyFormula: 'C/N óptima = 25–30:1  |  Humedad ~50% (forma terrón sin escurrir agua)',
      application: 'Transformar pulpa de café, estiércol y rastrojos en abonos orgánicos seguros y estables.'
    },
    {
      title: 'Biofábricas rurales y multiplicación de biocontroladores',
      summary: 'Protocolos de higiene y reproducción en finca de microorganismos de montaña (MM), Trichoderma y Beauveria.',
      keyFormula: 'Higiene + sustrato limpio + control de pH/temperatura = bioinsumos efectivos',
      application: 'Reducir costos de insumos externos siguiendo las guías oficiales de Anacafé e IICA.'
    }
  ],
  'Producción Agrícola II (Hortalizas)': [
    {
      title: 'Producción de pilones en bandejas y sanidad de vivero',
      summary: 'Uso de sustrato estéril (turba/perlita), control de mal del talluelo, aclimatación y calidad de trasplante.',
      keyFormula: 'Pilón óptimo = cepellón blanco firme + tallo grueso + cero síntomas de virus/hongos',
      application: 'Evitar llevar plagas o virosis desde el semillero hacia el lote definitivo de tomate o chile.'
    },
    {
      title: 'Agricultura protegida: macrotúneles, casa malla e invernadero',
      summary: 'Exclusión física de mosca blanca con malla antiáfidos, manejo de ventilación, acolchado plástico y tutoreo.',
      keyFormula: 'Malla antiáfidos (50 mesh) + doble puerta = barrera clave contra begomovirus',
      application: 'Duplicar rendimientos de tomate y chile pimiento reduciendo aplicaciones de insecticidas.'
    },
    {
      title: 'Fertirriego por etapas fenológicas en hortalizas',
      summary: 'Ajuste de balance N–P–K–Ca–Mg desde establecimiento (enraizamiento) hasta floración y llenado de fruto.',
      keyFormula: 'Inicio: P y Ca  |  Vegetativo: N  |  Cuaje y llenado: K + Ca (evita pudrición apical)',
      application: 'Prevenir culillo (deficiencia de Ca) y aumentar firmeza y rendimiento comercial.'
    },
    {
      title: 'Manejo integrado y cosecha de hortalizas de alto valor',
      summary: 'Monitoreo semanal de plagas/enfermedades, rotación por familia botánica, inocuidad y clasificación comercial.',
      keyFormula: 'Respetar Período de Carencia (PC) garantiza inocuidad y acceso a supermercados',
      application: 'Producir tomate, chile pimiento, papa, brócoli o arveja china bajo normas BPA.'
    }
  ],
  'Propagación de Plantas': [
    {
      title: 'Propagación sexual: fisiología y calidad de semillas',
      summary: 'Pruebas de germinación, vigor, latencia, escarificación y almacenamiento seco/frío de semillas certificadas.',
      keyFormula: 'Semilla pura viable (SPV%) = (% Pureza × % Germinación) ÷ 100',
      application: 'Ajustar la densidad de siembra real según el porcentaje de germinación del lote.'
    },
    {
      title: 'Propagación asexual: estacas, acodos, hijuelos y tubérculos',
      summary: 'Enraizamiento con auxinas (AIB), control de humedad relativa y sanidad en propágulos vegetativos.',
      keyFormula: 'Propagación clonal conserva el 100% de las características de la planta madre',
      application: 'Multiplicar plantas élite de ornamentales, frutales y semilla certificada de papa.'
    },
    {
      title: 'Injertación: tipos, compatibilidad y manejo post-injerto',
      summary: 'Técnicas de púa terminal, hendidura, enchapado lateral y yema (escudete), unión de cámbium y desatado.',
      keyFormula: 'Patrón resistente (raíz/suelo) + Púa productiva (copa) = planta superior',
      application: 'Injertar café sobre Robusta contra nematodos o aguacate sobre patrones tolerantes a Phytophthora.'
    },
    {
      title: 'Micropropagación in vitro y viveros tecnificados',
      summary: 'Fases del cultivo de tejidos (establecimiento, multiplicación, enraizamiento y aclimatación) libres de virus.',
      keyFormula: 'Fase in vitro → Invernadero (minitubérculos/pilones) → Campo certificado',
      application: 'Aplicar la ruta ICTA de semilla certificada de papa y banano libre de patógenos.'
    }
  ],

  // ======================= 7.º CICLO =======================
  'Administración Agrícola': [
    {
      title: 'Planeación operativa y calendario agrícola de finca',
      summary: 'Programación anual de labores por lote, asignación de mano de obra, maquinaria e insumos críticos.',
      keyFormula: 'Plan operativo = Qué labor + Qué lote + Cuándo + Recursos + Responsable',
      application: 'Evitar cuellos de botella en épocas pico de siembra, fertilización o corte de café.'
    },
    {
      title: 'Control de planillas, rendimientos de jornal e inventarios',
      summary: 'Medición de tareas por jornalero, control Kardex de bodega de agroquímicos y prevención de mermas.',
      keyFormula: 'Inventario final = Inventario inicial + Entradas − Salidas registradas',
      application: 'Reducir fugas en bodega y calcular el costo real por tarea en cada lote.'
    },
    {
      title: 'Presupuesto agrícola y flujo de efectivo mensual',
      summary: 'Control de ingresos y egresos mes a mes, comparación presupuesto vs. ejecutado y manejo de liquidez.',
      keyFormula: 'Desviación (%) = [(Real − Presupuestado) ÷ Presupuestado] × 100',
      application: 'Anticipar necesidades de financiamiento antes de la cosecha sin caer en mora.'
    },
    {
      title: 'Indicadores de gestión (KPIs) y registros de trazabilidad',
      summary: 'Seguimiento de rendimiento/mz, costo por quintal, eficiencia de cosecha y bitácoras auditables.',
      keyFormula: 'Margen neto/qq = Precio venta/qq − Costo total/qq',
      application: 'Tomar decisiones administrativas con números reales por lote en lugar de intuición.'
    }
  ],
  'Cultivos Agroforestales (Café, Cacao y Cardamomo)': [
    {
      title: 'Diseño agroforestal y regulación de sombra (30–45%)',
      summary: 'Selección de árboles de sombra (Inga/chalum, gravilea, maderables), marcos de siembra y podas de sombra.',
      keyFormula: 'Sombra óptima café: 30–45%  |  Marco típico café porte bajo: 2.0 × 1.0 m (3,500 pl/mz)',
      application: 'Equilibrar floración, retención de humedad y microclima desfavorable para roya.'
    },
    {
      title: 'Manejo de tejido productivo y renovación de plantaciones',
      summary: 'Sistemas de recepa por lote o surco, poda selectiva, deshije y reposición de plantas improductivas.',
      keyFormula: 'Renovar 20% del cafetal por año (ciclo de 5 años) estabiliza el rendimiento',
      application: 'Evitar la bienalidad extrema y mantener tejido joven con alta producción de frutos.'
    },
    {
      title: 'Nutrición y sanidad integral (roya, broca, moniliasis)',
      summary: 'Planes de fertilización post-análisis de suelo, pepena/repela, trampas de broca y manejo preventivo de roya.',
      keyFormula: 'Umbral de muestreo + control cultural (pepena/repela) + biocontrol (Beauveria)',
      application: 'Proteger rendimiento y calidad en café, cacao y cardamomo de exportación.'
    },
    {
      title: 'Cosecha selectiva, beneficiado húmedo y calidad de taza',
      summary: 'Corte de fruto maduro, fermentación controlada, secado al 10–12% de humedad y manejo ecológico de aguas mieles.',
      keyFormula: 'Humedad óptima pergamino seco = 10.5% – 12.0% (evita mohos y ocratoxina)',
      application: 'Cumplir estándares de cafés especiales y normativa ambiental de Anacafé.'
    }
  ],
  'Electivo I': [
    {
      title: 'Fundamentos de hidroponía y cultivos sin suelo',
      summary: 'Sistemas NFT, raíz flotante y sustrato inerte (fibra de coco, perlita) para producción intensiva urbana y rural.',
      keyFormula: 'Control diario obligatorio: pH (5.5–6.2) + Conductividad Eléctrica (1.2–2.2 mS/cm)',
      application: 'Producir lechuga, albahaca o tomate ahorrando hasta 80% de agua frente a suelo.'
    },
    {
      title: 'Formulación de soluciones nutritivas hidropónicas',
      summary: 'Balance de soluciones madre A y B en meq/L y ppm para cubrir los 13 nutrientes minerales esenciales.',
      keyFormula: 'Tanque A (Ca + Fe) separado de Tanque B (P + S + Mg + K + micros)',
      application: 'Preparar fórmulas estables sin precipitación para hortalizas de hoja y fruto.'
    },
    {
      title: 'Control microclimático en ambientes protegidos',
      summary: 'Manejo de temperatura, déficit de presión de vapor (DPV), mallas sombra y ventilación pasiva/activa.',
      keyFormula: 'DPV óptimo (0.8–1.2 kPa) maximiza transpiración sana y absorción de calcio',
      application: 'Evitar estrés térmico y enfermedades foliares en invernaderos tecnificados.'
    },
    {
      title: 'Rentabilidad y mercado de cultivos intensivos especiales',
      summary: 'Análisis de densidad, ciclos por año, empaque de valor agregado y comercialización directa.',
      keyFormula: 'Hidroponía permite 8–10 ciclos/año de hortalizas de hoja en espacio reducido',
      application: 'Evaluar emprendimientos agrícolas modernos orientados a restaurantes y supermercados.'
    }
  ],
  'Fitopatología I': [
    {
      title: 'El triángulo de la enfermedad y clasificación de patógenos',
      summary: 'Interacción hospedero susceptible + patógeno virulento + ambiente favorable; hongos, bacterias, virus y nematodos.',
      keyFormula: 'Enfermedad = Hospedero + Patógeno + Ambiente (romper 1 lado frena la epidemia)',
      application: 'Prevenir brotes modificando humedad, ventilación y variedad antes de recurrir a químicos.'
    },
    {
      title: 'Sintomatología vs. signos y diagnóstico en campo',
      summary: 'Diferencia entre síntoma (clorosis, marchitez, necrosis) y signo (micelio, esporas, exudado bacteriano).',
      keyFormula: 'Prueba de flujo bacteriano en vaso con agua distingue Ralstonia de hongos vasculares',
      application: 'Evitar aplicar fungicidas caros cuando el problema real es una bacteria o un virus.'
    },
    {
      title: 'Ciclo de la enfermedad: inóculo, penetración y diseminación',
      summary: 'Supervivencia en rastrojos/semilla, entrada por estomas o heridas y dispersión por viento, lluvia o insectos.',
      keyFormula: 'Inóculo inicial limpio (semilla certificada + desinfección) evita epidemias tempranas',
      application: 'Controlar vectores como Dalbulus maidis o mosca blanca para frenar enfermedades sistémicas.'
    },
    {
      title: 'Control biológico y bases de manejo preventivo',
      summary: 'Uso de hongos antagonistas (Trichoderma spp.), bacterias (Bacillus) y prácticas culturales sanitarias.',
      keyFormula: 'Trichoderma actúa por competencia, micoparasitismo y antibiosis en la rizosfera',
      application: 'Proteger raíces en semilleros y trasplantes siguiendo protocolos técnicos IICA/ICTA.'
    }
  ],
  'Mecanización Agrícola': [
    {
      title: 'El tractor agrícola: motor, transmisión, TDF y enganche 3 puntos',
      summary: 'Funcionamiento básico, lastre correcto, presión de llantas y acople seguro de implementos integrales o de arrastre.',
      keyFormula: 'Patinaje óptimo de llantas en labranza: 8% – 15%',
      application: 'Reducir consumo excesivo de diésel y desgaste prematuro de neumáticos y embrague.'
    },
    {
      title: 'Implementos de labranza primaria, secundaria y siembra',
      summary: 'Selección entre subsolador, arado de discos/vertedera, rastra, rotovator y sembradora de precisión.',
      keyFormula: 'Subsolador rompe pie de arado sin invertir horizontes del suelo',
      application: 'Evitar pulverizar en exceso la estructura del suelo y elegir el apero según humedad.'
    },
    {
      title: 'Capacidad teórica, capacidad efectiva de campo y eficiencia',
      summary: 'Cálculo real de hectáreas trabajadas por hora considerando velocidad, ancho efectivo y tiempos muertos.',
      keyFormula: 'Ce (ha/h) = (Velocidad [km/h] × Ancho [m] × Eficiencia) ÷ 10',
      application: 'Programar cuántas horas-tractor y litros de combustible requiere preparar una finca.'
    },
    {
      title: 'Calibración de sembradoras, abonadoras y mantenimiento preventivo',
      summary: 'Ajuste de dosis/ha, revisión de aceites, filtros de aire/combustible y bitácora por horas de horómetro.',
      keyFormula: 'Mantenimiento preventivo cuesta una fracción de una reparación mayor en plena siembra',
      application: 'Garantizar siembra uniforme y máxima disponibilidad mecánica durante la temporada.'
    }
  ],
  'Sistemas de Riego y Drenajes': [
    {
      title: 'Parámetros agronómicos: lámina neta, lámina bruta y frecuencia',
      summary: 'Cálculo de agua disponible según textura y profundidad radicular, ajuste por eficiencia del sistema y ETc.',
      keyFormula: 'Ln = ADT × Zr × f  |  Lb = Ln ÷ Ef  |  Volumen (m³) = Lb × 10 × Área (ha)',
      application: 'Saber exactamente cuántos litros aplicar y cada cuántos días regar cada cultivo.'
    },
    {
      title: 'Riego localizado por goteo y microaspersión',
      summary: 'Componentes del cabezal (filtrado, válvulas, manómetros, venturi), bulbo húmedo y mantenimiento contra taponamiento.',
      keyFormula: 'Eficiencia típica goteo ≈ 90%  |  Filtrado (malla/discos/arena) es el corazón del sistema',
      application: 'Diseñar riegos de alta eficiencia para tomate, aguacate, café o frutales.'
    },
    {
      title: 'Riego por aspersión y riego por gravedad',
      summary: 'Traslape de aspersores, coeficiente de uniformidad de Christiansen (CUC) y nivelación de surcos.',
      keyFormula: 'Eficiencia referencia: Gravedad 50–60% · Aspersión 75–80% · Goteo 90%',
      application: 'Evaluar uniformidad en campo con pluviómetros y mejorar sistemas existentes.'
    },
    {
      title: 'Drenaje agrícola superficial y subsuperficial',
      summary: 'Evacuación de excesos de lluvia y control del nivel freático para proteger la aireación radicular.',
      keyFormula: 'Sin drenaje adecuado, las raíces mueren por anoxia y proliferan Phytophthora/Pythium',
      application: 'Trazar canales colectores y zanjas de drenaje en zonas bajas de la Costa Sur y Petén.'
    }
  ],

  // ======================= 8.º CICLO =======================
  'Cultivos Extensivos (Caña, Hule, Palma y Banano)': [
    {
      title: 'Caña de azúcar: siembra, nutrición, maduración y zafra',
      summary: 'Selección de variedades, manejo de socas, control de salivazo y determinación de grados Brix/pol.',
      keyFormula: 'Objetivo agroindustrial = maximizar toneladas de caña/ha × rendimiento de azúcar (lb/t)',
      application: 'Optimizar riego, fertilización y cosecha en la agroindustria azucarera de la Costa Sur.'
    },
    {
      title: 'Palma de aceite y hule natural (Hevea brasiliensis)',
      summary: 'Vivero, polinización asistida, nutrición potásica/bórica en palma y sistema de pica/estimulación en hule.',
      keyFormula: 'Palma demanda alta nutrición en K, Mg y B  |  Hule requiere sanidad de panel de pica',
      application: 'Manejar plantaciones perennes de larga vida útil bajo criterios de sostenibilidad.'
    },
    {
      title: 'Banano de exportación: drenaje, deshije y control de Sigatoka negra',
      summary: 'Manejo de unidad productiva (madre–hijo–nieto), embolse de racimo, deshoje sanitario y monitoreo semanal.',
      keyFormula: 'Sigatoka negra (Pseudocercospora fijiensis) exige vigilancia semanal y rotación FRAC',
      application: 'Mantener hojas funcionales a floración y cosecha para cumplir calidad de exportación.'
    },
    {
      title: 'Logística de cosecha, trazabilidad y variedades mejoradas (ICTA)',
      summary: 'Coordinación de corte, transporte rápido a planta/ingenio y manejo de extensivos como arroz y maíz tecnificado.',
      keyFormula: 'Tiempo corte–proceso mínimo preserva sacarosa, acidez baja en aceite y calidad de fruta',
      application: 'Integrar eficiencia agronómica con indicadores de rendimiento industrial.'
    }
  ],
  'Diseños Experimentales para la Agricultura': [
    {
      title: 'Principios experimentales: repetición, aleatorización y control local',
      summary: 'Cómo diseñar ensayos de campo libres de sesgo para aislar el efecto real de los tratamientos.',
      keyFormula: '3 pilares de Fisher: Repetición + Aleatorización + Bloqueo (control local)',
      application: 'Evitar conclusiones falsas causadas por diferencias previas de suelo o sombra.'
    },
    {
      title: 'Diseño Completamente al Azar (DCA) vs. Bloques al Azar (DBCA)',
      summary: 'Cuándo usar DCA (ambiente uniforme) y cómo trazar bloques perpendiculares a la pendiente en DBCA.',
      keyFormula: 'DBCA: Bloques PERPENDICULARES a la gradiente de pendiente o fertilidad',
      application: 'Instalar ensayos de tesis válidos en laderas o terrenos heterogéneos.'
    },
    {
      title: 'Arreglos factoriales y parcelas divididas',
      summary: 'Evaluación simultánea de dos factores (ej. Variedad × Dosis de fertilizante) e interpretación de interacciones.',
      keyFormula: 'Interacción significativa (A×B) indica que el mejor nivel de A depende de B',
      application: 'Determinar qué dosis de NPK funciona mejor específicamente para cada híbrido.'
    },
    {
      title: 'Análisis de varianza (ANOVA) y pruebas de comparación de medias',
      summary: 'Lectura de tabla ANDEVA (CM, F calculado, valor-p) y separación de medias con Tukey o Duncan.',
      keyFormula: 'F = CM_tratamientos ÷ CM_error  |  p < 0.05 ⇒ aplicar prueba de Tukey',
      application: 'Analizar y redactar los resultados estadísticos de tu trabajo de graduación.'
    }
  ],
  'Electivo II': [
    {
      title: 'Bioestimulantes agrícolas: definición y categorías principales',
      summary: 'Diferencia entre fertilizante y bioestimulante: extractos de algas, aminoácidos, ácidos húmicos y silicio.',
      keyFormula: 'Bioestimulante no reemplaza NPK: potencia eficiencia fisiológica y tolerancia al estrés',
      application: 'Integrar bioestimulación en etapas críticas de trasplante, floración o sequía.'
    },
    {
      title: 'Extractos de algas marinas (Ascophyllum) y aminoácidos',
      summary: 'Acción osmoprotectora y hormonal natural en recuperación post-estrés por calor, frío o fitotoxicidad.',
      keyFormula: 'L-aminoácidos libres ahorran energía metabólica a la planta bajo estrés abiótico',
      application: 'Acelerar recuperación de hortalizas o frutales tras granizo, helada o estrés hídrico.'
    },
    {
      title: 'Ácidos húmicos, fúlvicos y silicio soluble',
      summary: 'Estimulación radicular, quelatación natural de nutrientes en suelo y refuerzo de pared celular con silicio.',
      keyFormula: 'Ácidos fúlvicos (menor peso molecular) = ideales vía foliar; húmicos = vía suelo',
      application: 'Mejorar vigor radicular y firmeza de frutos en programas de agricultura sostenible.'
    },
    {
      title: 'Evaluación técnica y retorno económico en campo',
      summary: 'Diseño de franjas testigo para verificar si el bioestimulante paga su costo con mayor rendimiento o calidad.',
      keyFormula: 'Retorno > 2:1 en parcela demostrativa justifica incluir el producto en el plan',
      application: 'Tomar decisiones basadas en datos de finca y no solo en folletos comerciales.'
    }
  ],
  'Fertilidad de Suelos y Nutrición Vegetal': [
    {
      title: 'Interpretación de análisis de suelo y análisis foliar',
      summary: 'Lectura de niveles críticos (bajo, medio, óptimo, alto) para pH, MO, P, K, Ca, Mg y micronutrientes.',
      keyFormula: 'Ley del Mínimo de Liebig: el nutriente más escaso limita el rendimiento total',
      application: 'Detectar qué nutrientes sobran y cuáles son realmente limitantes antes de comprar.'
    },
    {
      title: 'Cálculo de dosis NPK y conversión a fuentes comerciales',
      summary: 'Balance de requerimientos del cultivo menos aporte del suelo, pasando de kg/ha de elemento a quintales de saco.',
      keyFormula: 'Producto (kg) = (Nutriente requerido × 100) ÷ % en fórmula  |  1 qq = 45.36 kg',
      application: 'Calcular con precisión cuántos quintales de DAP, Urea y KCl necesita cada manzana.'
    },
    {
      title: 'Las 4C de la nutrición responsable (Fuente, Dosis, Momento, Lugar)',
      summary: 'Fraccionamiento nitrogenado, banda dispersa vs. voleo y reducción de pérdidas por volatilización y lixiviación.',
      keyFormula: '4C: Fuente correcta + Dosis correcta + Momento correcto + Lugar correcto',
      application: 'Aplicar recomendaciones de Anacafé para aumentar la eficiencia de aprovechamiento en finca.'
    },
    {
      title: 'Fertirriego y nutrición foliar complementaria',
      summary: 'Corrección rápida de micronutrientes (Zn, B, Fe, Mn) y fraccionamiento semanal en riego por goteo.',
      keyFormula: 'Nutrición foliar complementa (no sustituye) la fertilización base al suelo',
      application: 'Corregir clorosis férrica o deficiencia de boro en prefloración oportunamente.'
    }
  ],
  'Fitopatología II': [
    {
      title: 'Epidemiología vegetal y monitoreo de severidad en campo',
      summary: 'Curvas de progreso de la enfermedad, incidencia vs. severidad y escalas diagramáticas de daño foliar.',
      keyFormula: 'Severidad (%) = porcentaje de tejido foliar o fruto afectado por la enfermedad',
      application: 'Evaluar oportunamente la roya del café o tizón tardío en papa antes del pico epidémico.'
    },
    {
      title: 'Enfermedades clave en Guatemala: roya del café y tizones',
      summary: 'Ciclo de Hemileia vastatrix (roya), Phytophthora infestans (tizón tardío) y factores climáticos predisponentes.',
      keyFormula: 'Hojas mojadas + temperatura templada + tejido débil = disparo rápido de roya/tizón',
      application: 'Aplicar los alertas y protocolos de manejo preventivo de Anacafé e ICTA.'
    },
    {
      title: 'Nematodos fitoparásitos y enfermedades del suelo',
      summary: 'Diagnóstico de agallas (Meloidogyne), lesiones (Pratylenchus), muestreo de suelo/raíz y manejo integrado.',
      keyFormula: 'Manejo de nematodos = rotación + materia orgánica + biocontroladores + patrones tolerantes',
      application: 'Prevenir decaimiento progresivo en hortalizas, café y banano (Manual IICA/MAGA).'
    },
    {
      title: 'Manejo de resistencia a fungicidas y rotación FRAC',
      summary: 'Diferencia entre fungicidas protectantes multisitio y sistémicos de sitio específico; rotación de grupos FRAC.',
      keyFormula: 'Alternar códigos FRAC + mezclar con protectante multisitio evita resistencia fúngica',
      application: 'Mantener la eficacia de los fungicidas a lo largo de múltiples ciclos productivos.'
    }
  ],
  'Manejo de Malezas': [
    {
      title: 'Biología de arvenses y Período Crítico de Competencia (PCC)',
      summary: 'Clasificación (hoja ancha, gramíneas, ciperáceas), banco de semillas y ventana temprana de mayor daño.',
      keyFormula: 'PCC típico = primeros 30 a 45 días tras siembra/emergencia del cultivo',
      application: 'Concentrar el control al inicio del ciclo cuando las malezas compiten por luz, agua y N.'
    },
    {
      title: 'Control cultural, mecánico y coberturas vegetales',
      summary: 'Densidad óptima, rotación de cultivos, acolchado, chapeo selectivo y coberturas vivas en frutales/café.',
      keyFormula: 'Suelo cubierto por el cultivo o mulch = menos luz para germinación de malezas',
      application: 'Reducir el uso de herbicidas y proteger la estabilidad del suelo en laderas.'
    },
    {
      title: 'Clasificación de herbicidas: preemergentes, posemergentes y modo de acción',
      summary: 'Herbicidas de contacto vs. sistémicos, selectivos vs. no selectivos y rotación de grupos HRAC.',
      keyFormula: 'Rotar mecanismos de acción HRAC previene biotipos de malezas resistentes',
      application: 'Elegir la boquilla de abanico plano correcta y evitar deriva hacia cultivos vecinos.'
    },
    {
      title: 'Calibración de aplicación y seguridad ambiental',
      summary: 'Volumen de agua/ha, calidad de agua (pH y dureza), uso de EPP y respeto de franjas de protección hídrica.',
      keyFormula: 'Volumen (L/ha) = (Litros aplicados en parcela de prueba × 10,000) ÷ m² probados',
      application: 'Aplicar la dosis exacta sin fitotoxicidad ni contaminación de nacimientos de agua.'
    }
  ],

  // ======================= 9.º CICLO =======================
  'Extensión Rural': [
    {
      title: 'Principios de comunicación rural y aprendizaje de adultos',
      summary: 'Diálogo horizontal de saberes, escucha activa y adaptación del lenguaje técnico al contexto local.',
      keyFormula: 'Extensión efectiva = Escuchar la realidad local + Demostrar con resultados medibles',
      application: 'Lograr adopción real de nuevas prácticas por parte de pequeños y medianos agricultores.'
    },
    {
      title: 'Escuelas de Campo de Agricultores (ECA — FAO)',
      summary: 'Metodología "aprender haciendo", parcela demostrativa y Análisis del Agroecosistema (AAE) en grupo.',
      keyFormula: 'La parcela es el aula: Observar → Analizar → Decidir → Actuar',
      application: 'Facilitar sesiones quincenales con asociaciones de productores en comunidades rurales.'
    },
    {
      title: 'Días de campo, giras demostrativas y materiales didácticos',
      summary: 'Planificación logística de estaciones demostrativas, guías visuales sencillas y difusión en redes/Instagram.',
      keyFormula: 'Ver y probar en campo genera 10× más confianza que una charla puramente teórica',
      application: 'Organizar días de campo comparando variedades mejoradas o planes de fertilización.'
    },
    {
      title: 'Competencias blandas, organización comunitaria y evaluación de impacto',
      summary: 'Facilitación de grupos, fortalecimiento de cooperativas y medición de adopción tecnológica (Manual IICA).',
      keyFormula: 'Impacto real = % de productores que adoptan y sostienen la práctica en el siguiente ciclo',
      application: 'Liderar programas de asistencia técnica municipal, cooperativa o de agroexportadoras.'
    }
  ],
  'Gestión de Agua de Riego': [
    {
      title: 'Programación científica del riego y balance hídrico diario',
      summary: 'Seguimiento diario de agotamiento de humedad en zona radicular para decidir cuándo y cuánto regar.',
      keyFormula: 'Regar cuando el agotamiento alcanza el umbral f sin caer en punto de marchitez',
      application: 'Evitar tanto estrés hídrico como lavado de nitratos por sobrerriego.'
    },
    {
      title: 'Sensores de humedad de suelo y monitoreo en tiempo real',
      summary: 'Uso e interpretación de tensiómetros (kPa/cb), sondas capacitivas y sensores de matriz granular.',
      keyFormula: 'Tensiómetro 10–30 cb = humedad óptima en hortalizas  |  >50 cb = inicia estrés',
      application: 'Instalar tensiómetros a 20 y 40 cm para verificar que el agua llegue justo a las raíces.'
    },
    {
      title: 'Productividad hídrica y manejo de fertirrigación',
      summary: 'Medición de kg de cosecha producidos por metro cúbico de agua y programación de inyección de nutrientes.',
      keyFormula: 'Productividad del agua = Rendimiento comercial (kg/ha) ÷ Agua aplicada (m³/ha)',
      application: 'Maximizar cosecha por cada metro cúbico disponible en temporadas secas.'
    },
    {
      title: 'Gobernanza hídrica, mantenimiento y evaluación de sistemas',
      summary: 'Organización de juntas de riego, limpieza de filtros/laterales y pruebas de uniformidad de emisores.',
      keyFormula: 'Coeficiente de Uniformidad (CU) óptimo en goteo ≥ 90%',
      application: 'Detectar emisores obstruidos a tiempo y mantener distribución pareja en toda la finca.'
    }
  ],
  'Mejoramiento de Plantas y Biotecnología': [
    {
      title: 'Métodos clásicos de selección en cultivos autógamos y alógamos',
      summary: 'Selección masal, selección genealógica (pedigrí), retrocruzamiento y selección recurrente.',
      keyFormula: 'Retrocruzamiento transfiere 1 gen de resistencia a una variedad élite sin perder calidad',
      application: 'Entender cómo centros como ICTA y CIMMYT liberan variedades más productivas y tolerantes.'
    },
    {
      title: 'Biotecnología vegetal: cultivo de tejidos y rescate de embriones',
      summary: 'Propagación clonal masiva, obtención de plantas libres de virus por meristemos y conservación in vitro.',
      keyFormula: 'Cultivo de meristemos apicales = limpieza viral de materiales élite',
      application: 'Renovar plantaciones de papa, banano, fresa o caña con material sano y uniforme.'
    },
    {
      title: 'Marcadores moleculares y selección asistida (MAS)',
      summary: 'Uso de marcadores de ADN para identificar genes deseables desde plántula, acelerando años de mejoramiento.',
      keyFormula: 'MAS permite seleccionar resistencia a enfermedades sin esperar epidemia en campo',
      application: 'Acelerar el desarrollo de cultivares tolerantes a roya, sequía y calor.'
    },
    {
      title: 'Edición genética moderna, bioseguridad y recursos fitogenéticos',
      summary: 'Conceptos actuales de CRISPR, marcos regulatorios de bioseguridad y bancos de germoplasma.',
      keyFormula: 'Innovación biotecnológica + diversidad nativa = seguridad alimentaria futura',
      application: 'Analizar con criterio científico los avances globales en mejoramiento genético.'
    }
  ],
  'Planeación Estratégica': [
    {
      title: 'Diagnóstico estratégico: Matriz FODA y análisis del entorno',
      summary: 'Identificación de Fortalezas y Debilidades internas frente a Oportunidades y Amenazas externas del agro.',
      keyFormula: 'FODA → Estrategias ofensivas (FO), defensivas (FA), reorientación (DO) y supervivencia (DA)',
      application: 'Definir el rumbo de una finca familiar, cooperativa o agroindustria para los próximos 5 años.'
    },
    {
      title: 'Misión, visión, ventaja competitiva y diferenciación',
      summary: 'Cómo salir de vender solo commodity mediante calidad diferenciada, origen, certificaciones o proceso.',
      keyFormula: 'Ventaja competitiva = Liderazgo en costos bajos o Diferenciación de alto valor',
      application: 'Posicionar cafés de altura, hortalizas empacadas o frutas certificadas en mejores mercados.'
    },
    {
      title: 'Objetivos SMART y Cuadro de Mando Integral (KPIs)',
      summary: 'Definición de metas específicas, medibles y con plazo en áreas financiera, operativa, clientes y equipo.',
      keyFormula: 'Objetivo SMART = Específico + Medible + Alcanzable + Relevante + Con plazo',
      application: 'Convertir la estrategia en metas trimestrales concretas por departamento de la finca.'
    },
    {
      title: 'Gobierno corporativo, sucesión y sostenibilidad empresarial',
      summary: 'Formalización de empresas agrícolas familiares, gestión de riesgos climáticos y alianzas comerciales.',
      keyFormula: 'Plan estratégico vivo = Revisión trimestral + Ajuste ágil ante el mercado',
      application: 'Asegurar la continuidad y crecimiento rentable de agronegocios guatemaltecos.'
    }
  ],
  'Seminario de Tesis I': [
    {
      title: 'Selección del tema y planteamiento del problema de investigación',
      summary: 'Delimitación de un problema agronómico real, medible y resoluble; pregunta de investigación y justificación.',
      keyFormula: 'Buen título = Qué se evalúa + En qué cultivo + Dónde + Bajo qué condiciones',
      application: 'Evitar temas demasiado amplios y enfocar una tesis realizable en tiempo y presupuesto.'
    },
    {
      title: 'Objetivos general y específicos, hipótesis y variables',
      summary: 'Redacción con verbos medibles (evaluar, determinar, comparar), hipótesis nula/alterna y variables respuesta.',
      keyFormula: 'Cada objetivo específico debe corresponder directamente a variables que sí vas a medir',
      application: 'Alinear metodología y análisis estadístico desde el protocolo inicial.'
    },
    {
      title: 'Construcción del marco teórico y estado del arte',
      summary: 'Revisión crítica de artículos científicos, manuales ICTA/IICA/FAO y tesis recientes correctamente citados.',
      keyFormula: 'Marco teórico útil = síntesis crítica y actualizada, no copiar definiciones sueltas',
      application: 'Respaldar científicamente tus tratamientos y anticipar cómo explicarás tus resultados.'
    },
    {
      title: 'Diseño metodológico, croquis de campo y cronograma',
      summary: 'Definición de tratamientos, diseño experimental (DCA/DBCA), unidad experimental, manejo y presupuesto.',
      keyFormula: 'Protocolo aprobado = Croquis exacto + Plan de mediciones + Análisis estadístico definido',
      application: 'Presentar un protocolo sólido listo para ejecutar en campo sin contratiempos.'
    }
  ],
  'Sistemas de Gestión de la Calidad Agroindustrial': [
    {
      title: 'Buenas Prácticas Agrícolas (BPA) y Buenas Prácticas de Manufactura (BPM)',
      summary: 'Higiene en campo y planta empacadora, calidad de agua, control de plagas y salud del personal.',
      keyFormula: 'Inocuidad empieza en campo (BPA) y continúa en empaque/proceso (BPM)',
      application: 'Prevenir contaminación biológica, química o física en alimentos frescos y procesados.'
    },
    {
      title: 'Procedimientos Operativos Estandarizados de Saneamiento (POES)',
      summary: 'Protocolos escritos y verificables de limpieza y desinfección de superficies, cajas, herramientas y transporte.',
      keyFormula: 'POES = Qué se limpia + Con qué + Cómo + Cada cuánto + Quién verifica',
      application: 'Mantener empacadoras y beneficios libres de contaminación cruzada.'
    },
    {
      title: 'Sistema HACCP (Análisis de Peligros y Puntos Críticos de Control)',
      summary: 'Los 7 principios HACCP para identificar peligros, establecer límites críticos, monitoreo y acciones correctivas.',
      keyFormula: 'HACCP preventivo: identificar PCC → fijar límite crítico → monitorear → documentar',
      application: 'Implementar control de inocuidad exigido por supermercados y mercados de exportación.'
    },
    {
      title: 'Trazabilidad hacia atrás y hacia adelante, y manejo de lotes',
      summary: 'Codificación de lotes desde parcela de origen hasta cliente final para retiros rápidos y auditorías.',
      keyFormula: 'Trazabilidad = Poder rastrear 1 caja hasta su lote, fecha de cosecha y aplicaciones',
      application: 'Cumplir auditorías internacionales y generar confianza con compradores exigentes.'
    }
  ],

  // ======================= 10.º CICLO =======================
  'Agricultura Sostenible y Climáticamente Inteligente': [
    {
      title: 'Los 3 pilares de la Agricultura Climáticamente Inteligente (CSA)',
      summary: 'Incremento sostenible de productividad, adaptación/resiliencia climática y reducción de emisiones de GEI.',
      keyFormula: 'CSA = Productividad sostenible + Adaptación al clima + Mitigación de emisiones',
      application: 'Rediseñar fincas vulnerables a sequía, lluvias extremas y aumento de temperaturas.'
    },
    {
      title: 'Captura de carbono en suelos y sistemas agroforestales',
      summary: 'Aumento de materia orgánica edáfica, cobertura arbórea y potencial de incentivos ambientales.',
      keyFormula: 'Más carbono orgánico en el suelo = mayor retención de agua + mayor fertilidad natural',
      application: 'Aplicar la Guía Ambiental Anacafé 2024 en manejo sostenible de cafetales.'
    },
    {
      title: 'Economía circular y manejo ecológico de subproductos agrícolas',
      summary: 'Valorización de pulpa de café, aguas mieles, rastrojos y estiércoles mediante compostaje y biodigestores.',
      keyFormula: 'Residuo agrícola bien manejado → abono orgánico o bioenergía (cero contaminación)',
      application: 'Eliminar vertidos contaminantes a ríos y reducir compra de fertilizantes sintéticos.'
    },
    {
      title: 'Adaptación práctica ante variabilidad climática en Guatemala',
      summary: 'Variedades tolerantes, diversificación de cultivos, cosecha de agua y seguros/alertas agroclimáticas.',
      keyFormula: 'Diversificación + conservación de agua = menor riesgo financiero ante años secos',
      application: 'Fortalecer la resiliencia de familias productoras en el Corredor Seco y altiplano.'
    }
  ],
  'Comercio Internacional de Productos Agrícolas': [
    {
      title: 'Requisitos fitosanitarios, LMR y acceso a mercados (EE. UU. / UE)',
      summary: 'Certificados fitosanitarios (MAGA), admisibilidad de plagas cuarentenarias y Límites Máximos de Residuos.',
      keyFormula: 'Respetar LMR del país destino evita detenciones, rechazos y pérdidas del contenedor',
      application: 'Exportar arveja china, ejote francés, aguacate, banano o café sin rechazos en puerto.'
    },
    {
      title: 'Incoterms y estructura de costos de exportación',
      summary: 'Responsabilidades y riesgos entre exportador y comprador en FOB, CIF, EXW y DDP.',
      keyFormula: 'FOB (puerto de embarque) vs. CIF (incluye flete internacional y seguro hasta destino)',
      application: 'Cotizar correctamente contenedores marítimos o envíos aéreos sin perder margen.'
    },
    {
      title: 'Logística, cadena de frío y empaque de exportación',
      summary: 'Preenfriamiento rápido, control de temperatura/atmósfera en contenedor refrigerado (reefer) y estiba.',
      keyFormula: 'Romper la cadena de frío 1 sola vez acelera pudrición y acorta vida de anaquel',
      application: 'Asegurar que productos perecederos lleguen frescos desde Guatemala hasta Norteamérica o Europa.'
    },
    {
      title: 'Reglamento Europeo libre de deforestación (EUDR) y trazabilidad',
      summary: 'Exigencia de polígonos georreferenciados y debida diligencia libre de deforestación post-2020.',
      keyFormula: 'EUDR (café, cacao, palma, hule) = Polígonos GPS + Trazabilidad verificada',
      application: 'Preparar fincas y cooperativas guatemaltecas para mantener acceso al mercado europeo.'
    }
  ],
  'Manejo Integrado de Plagas (MIP)': [
    {
      title: 'Monitoreo sistemático y Umbral Económico de Acción (UEA)',
      summary: 'Muestreo periódico de plagas clave para intervenir solo cuando el daño potencial supera el costo del control.',
      keyFormula: 'No aplicar por calendario fijo: muestrear → comparar con umbral → decidir',
      application: 'Reducir entre 30% y 50% el número de aplicaciones innecesarias en hortalizas y café.'
    },
    {
      title: 'Control cultural, físico y etológico (trampas cromáticas y feromonas)',
      summary: 'Rotación, destrucción de rastrojos, mallas, trampas amarillas (mosca blanca), azules (trips) y atrayentes.',
      keyFormula: 'Trampas amarillas = mosca blanca/áfidos  |  Trampas azules = trips  |  Alcohol/metanol = broca',
      application: 'Capturar poblaciones iniciales y detectar focos de entrada en el lote.'
    },
    {
      title: 'Control biológico y uso racional de plaguicidas (IRAC / FRAC)',
      summary: 'Liberación/conservación de benéficos, bioinsecticidas y rotación estricta de modos de acción químicos.',
      keyFormula: 'Control químico = último escalón de la pirámide MIP + rotación de códigos IRAC/FRAC',
      application: 'Evitar resistencia de plagas y proteger abejas y fauna benéfica.'
    },
    {
      title: 'Calibración de equipos, EPP y Período de Carencia',
      summary: 'Cálculo de gasto real de bomba de mochila (L/ha y ml/bomba), triple lavado y respeto de días a cosecha.',
      keyFormula: 'Dosis/bomba = Dosis/ha ÷ (Volumen agua ha ÷ Capacidad bomba)',
      application: 'Proteger la salud del aplicador y garantizar cosechas libres de residuos ilegales.'
    }
  ],
  'Sistemas de Certificación Agrícola e Industrial': [
    {
      title: 'GlobalG.A.P.: inocuidad, trazabilidad y bienestar laboral',
      summary: 'Estándar líder de supermercados europeos y norteamericanos para frutas, hortalizas y flores.',
      keyFormula: 'Puntos de control: Obligaciones Mayores (100%), Menores (≥95%) y Recomendaciones',
      application: 'Preparar fincas exportadoras de hortalizas y frutales para auditorías anuales.'
    },
    {
      title: 'Rainforest Alliance y certificaciones de sostenibilidad (café/cacao)',
      summary: 'Conservación de ecosistemas, agricultura regenerativa, derechos laborales y trazabilidad ambiental.',
      keyFormula: 'Certificación sostenible abre primas de precio y acceso a compradores responsables',
      application: 'Implementar planes de conservación de sombra y agua en fincas cafetaleras y bananeras.'
    },
    {
      title: 'Producción orgánica certificada (USDA Organic / UE)',
      summary: 'Período de transición (generalmente 3 años), lista de insumos permitidos, barreras contra deriva y registros.',
      keyFormula: 'Cero insumos sintéticos prohibidos + plan de fertilidad orgánica + trazabilidad total',
      application: 'Evaluar viabilidad técnica y comercial de convertir lotes a agricultura orgánica.'
    },
    {
      title: 'Auditorías internas, no conformidades y mejora continua',
      summary: 'Uso de listas de verificación, cierre de hallazgos en plazo y mantenimiento vivo de registros.',
      keyFormula: 'Auditoría interna previa elimina sorpresas durante la inspección externa',
      application: 'Liderar el departamento de certificaciones en fincas o cooperativas exportadoras.'
    }
  ],
  'Seminario de Tesis II': [
    {
      title: 'Depuración de base de datos y análisis estadístico final',
      summary: 'Verificación de supuestos (normalidad y homogeneidad), ANOVA, pruebas de medias y análisis económico.',
      keyFormula: 'Combinar significancia estadística (Tukey) + rentabilidad económica (tasa de retorno marginal)',
      application: 'Demostrar qué tratamiento es tanto estadísticamente superior como rentable para el productor.'
    },
    {
      title: 'Presentación profesional de resultados (tablas y gráficos)',
      summary: 'Elaboración de cuadros con letras de significancia estadística, promedios, CV% y gráficos claros.',
      keyFormula: 'Tratamientos con la misma letra en Tukey no difieren estadísticamente entre sí',
      application: 'Comunicar los hallazgos de forma limpia y comprensible para la terna examinadora.'
    },
    {
      title: 'Discusión científica, conclusiones y recomendaciones prácticas',
      summary: 'Contrastar tus resultados con literatura previa explicando el porqué agronómico y redactar conclusiones directas.',
      keyFormula: 'Cada conclusión responde directamente a un objetivo específico y a los datos obtenidos',
      application: 'Cerrar el documento final de tesis con solidez académica y utilidad real en campo.'
    },
    {
      title: 'Preparación de la defensa oral ante terna evaluadora',
      summary: 'Síntesis en 15–20 minutos de problema, metodología, resultados clave y respuestas seguras a preguntas técnicas.',
      keyFormula: 'Defensa exitosa = Dominio de tus datos + Claridad visual + Respuestas honestas y técnicas',
      application: 'Aprobar con solvencia el examen privado/público de graduación en Ingeniería en Agronomía.'
    }
  ],
  'Tecnología de Producción Agrícola (Agricultura de Precisión)': [
    {
      title: 'Sensores remotos, drones multiespectrales e índice NDVI',
      summary: 'Captura de reflectancia en bandas Roja e Infrarrojo Cercano (NIR) para mapear vigor vegetal en tiempo real.',
      keyFormula: 'NDVI = (NIR − Rojo) ÷ (NIR + Rojo)  |  0.6–0.9 = cultivo sano y vigoroso',
      application: 'Localizar focos exactos de estrés hídrico, plagas o fallas de riego desde el aire.'
    },
    {
      title: 'Mapeo de variabilidad del suelo y zonas de manejo',
      summary: 'Muestreo georreferenciado en grilla, mapas de conductividad aparente y delimitación de ambientes productivos.',
      keyFormula: 'Tratar cada zona según su necesidad real en lugar de aplicar una dosis pareja a ciegas',
      application: 'Optimizar fertilización y encalado en fincas grandes reduciendo costos e impacto ambiental.'
    },
    {
      title: 'Aplicación de tasa variable (VRA) y drones de aspersión',
      summary: 'Prescripciones digitales para fertilizadoras/sembradoras y calibración de drones agrícolas en laderas.',
      keyFormula: 'Drones de aspersión usan bajo volumen (10–20 L/ha) y operan en pendientes donde no entra tractor',
      application: 'Mejorar precisión y seguridad del aplicador en café de ladera, caña y granos.'
    },
    {
      title: 'IoT agrícola: estaciones climáticas, telemetría y toma de decisiones',
      summary: 'Integración de sensores de humedad, clima y plataformas digitales para automatizar riegos y alertas.',
      keyFormula: 'Datos en campo + Analítica agronómica = Mayor eficiencia de agua, insumos y rentabilidad',
      application: 'Conectar la agronomía clásica con herramientas digitales modernas en fincas de Guatemala.'
    }
  ]
};
