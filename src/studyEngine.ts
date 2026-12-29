import type { AgronomyArea, Article, FlashcardItem, QuizQuestionItem } from './types';
import { COURSE_STUDY_BANKS } from './courseStudyBanks';

export const AREA_FLASHCARDS: Record<AgronomyArea, FlashcardItem[]> = {
  'Suelos y Nutrición': [
    {
      id: 'fc-s1',
      front: '¿A qué profundidad se toma una muestra de suelo para hortalizas y granos básicos, y cuántas submuestras se recomiendan?',
      back: 'De 0 a 20 cm de profundidad, tomando entre 15 y 20 submuestras en recorrido zig-zag dentro de un lote homogéneo, mezcladas en cubeta plástica limpia para enviar 1 libra (500 g).',
      hint: 'Piensa en la zona arable donde se concentran las raíces activas.',
      tag: 'Edafología I'
    },
    {
      id: 'fc-s2',
      front: '¿Qué significan los números 18-46-0 en un saco de fertilizante DAP?',
      back: 'Indican el porcentaje garantizado en peso: 18% Nitrógeno (N), 46% Fósforo (como P₂O₅) y 0% Potasio (K₂O). En un quintal de 100 lb equivale a 18 lb de N y 46 lb de P₂O₅.',
      hint: 'Siempre sigue el orden N - P₂O₅ - K₂O.',
      tag: 'Fertilidad NPK'
    },
    {
      id: 'fc-s3',
      front: '¿Por qué NO deben aplicarse cal agrícola y fertilizantes nitrogenados/fosfatados el mismo día?',
      back: 'La cal eleva localmente el pH y provoca pérdidas de nitrógeno por volatilización de amoniaco y retrogradación del fósforo. Deben separarse entre 25 y 30 días con humedad en el suelo.',
      hint: 'Ocurre una reacción química que hace perder N y fija P.',
      tag: 'Edafología II'
    },
    {
      id: 'fc-s4',
      front: '¿Cuál es la fórmula clásica de Necesidad de Cal (NC) usando aluminio intercambiable y PRNT?',
      back: 'NC (t/ha) = (f × Al³⁺) × (100 ÷ PRNT), donde f suele ser 1.5 a 2.0 según tolerancia del cultivo, Al³⁺ se expresa en cmol(+)/kg y PRNT es el Poder Relativo de Neutralización Total (%).',
      hint: 'Combina el factor del cultivo, Al³⁺ y la pureza/finura (PRNT).',
      tag: 'Edafología II'
    },
    {
      id: 'fc-s5',
      front: '¿Cómo se distingue visualmente una deficiencia de nutriente móvil (N, P, K, Mg) de una de nutriente inmóvil (Fe, Ca, B)?',
      back: 'Los nutrientes móviles muestran síntomas primero en hojas VIEJAS (parte baja) porque la planta los traslada a brotes nuevos; los inmóviles aparecen primero en hojas JÓVENES y ápices.',
      hint: 'Observa si amarillean las hojas viejas o los brotes nuevos.',
      tag: 'Nutrición Vegetal'
    },
    {
      id: 'fc-s6',
      front: '¿Cómo se calibra un Nivel en "A" antes de trazar curvas a nivel en una ladera?',
      back: 'Se marcan en el travesaño el punto donde cae la plomada en una posición (Marca 1), se gira 180° intercambiando exactamente las patas (Marca 2) y el punto medio exacto entre ambas marcas es el nivel 0%.',
      hint: 'Giro de 180° y punto medio entre dos marcas.',
      tag: 'Conservación de Suelos'
    }
  ],
  'Agua y Clima': [
    {
      id: 'fc-a1',
      front: '¿A cuántos litros por metro cuadrado y metros cúbicos por hectárea equivale 1 mm de lámina de riego?',
      back: '1 mm de lámina = 1 litro/m² = 10 m³/ha (10,000 litros por hectárea).',
      hint: 'Multiplica 1 mm (0.001 m) × 10,000 m².',
      tag: 'Sistemas de Riego'
    },
    {
      id: 'fc-a2',
      front: '¿Cómo se calcula la Lámina Bruta (Lb) a partir de la Lámina Neta (Ln) y la eficiencia del sistema (Ef)?',
      back: 'Lb = Ln ÷ Ef. Por ejemplo, con Ln = 27 mm y riego por goteo (Ef = 0.90), Lb = 27 ÷ 0.90 = 30 mm.',
      hint: 'Siempre es mayor que la lámina neta porque compensa pérdidas.',
      tag: 'Sistemas de Riego'
    },
    {
      id: 'fc-a3',
      front: '¿Cuál es la relación entre evapotranspiración del cultivo (ETc), ETo y coeficiente del cultivo (Kc)?',
      back: 'ETc = ETo × Kc. El coeficiente Kc varía según la etapa fenológica: bajo al inicio, máximo en floración/llenado y menor en madurez.',
      hint: 'Producto de la demanda atmosférica de referencia por el factor fenológico.',
      tag: 'Agrohidrología'
    },
    {
      id: 'fc-a4',
      front: '¿Cómo se convierte un caudal medido en litros por segundo (L/s) a metros cúbicos por hora (m³/h)?',
      back: 'Se multiplica por 3.6 (porque 3,600 s/h ÷ 1,000 L/m³ = 3.6). Ejemplo: 2.5 L/s × 3.6 = 9.0 m³/h.',
      hint: 'Factor rápido 3.6.',
      tag: 'Hidráulica'
    },
    {
      id: 'fc-a5',
      front: '¿Cuánto desciende en promedio la temperatura del aire por cada 100 metros que sube la altitud?',
      back: 'Aproximadamente 0.6 °C por cada 100 metros de ascenso altitudinal (gradiente térmico vertical), lo que explica los pisos agrícolas de Guatemala.',
      hint: 'Entre 0.5 y 0.65 °C por cada 100 m.',
      tag: 'Climatología'
    },
    {
      id: 'fc-a6',
      front: '¿Cuáles son los 3 principios de la Agricultura de Conservación según la FAO?',
      back: '1) Alteración mecánica mínima del suelo (siembra directa), 2) Cobertura orgánica permanente del suelo y 3) Diversificación mediante rotaciones o asociaciones de cultivos.',
      hint: 'Labranza mínima, cobertura y rotación.',
      tag: 'Agricultura Sostenible'
    }
  ],
  'Sanidad Vegetal': [
    {
      id: 'fc-sv1',
      front: '¿Qué color de trampa cromática se usa para monitorear mosca blanca/áfidos y cuál para trips?',
      back: 'Trampas AMARILLAS para mosca blanca, pulgones y minadores; trampas AZULES para trips. Se colocan 10–15 cm arriba del ápice del cultivo.',
      hint: 'Amarillo para chupadores comunes, azul para tisanópteros.',
      tag: 'MIP'
    },
    {
      id: 'fc-sv2',
      front: '¿Por qué es clave rotar códigos IRAC y FRAC cuando se aplican insecticidas o fungicidas?',
      back: 'Cada código indica el mecanismo de acción bioquímico. Rotarlos evita seleccionar poblaciones de plagas u hongos resistentes que luego dejan de controlarse.',
      hint: 'Piensa en resistencia genética de plagas y hongos.',
      tag: 'MIP y Fitopatología'
    },
    {
      id: 'fc-sv3',
      front: '¿Qué es el Período de Carencia (PC) de un agroquímico?',
      back: 'Es el número mínimo de días que debe transcurrir entre la última aplicación del producto y la cosecha, para garantizar que los residuos estén por debajo del Límite Máximo de Residuos (LMR).',
      hint: 'Es clave para inocuidad y exportación.',
      tag: 'Sanidad Vegetal'
    },
    {
      id: 'fc-sv4',
      front: '¿Qué hongos biocontroladores se usan con éxito contra la broca del café y hongos del suelo respectivamente?',
      back: 'Beauveria bassiana contra la broca del café (Hypothenemus hampei) y Trichoderma spp. contra hongos patógenos del suelo como Fusarium, Rhizoctonia y Phytophthora.',
      hint: 'B. bassiana para insectos; Trichoderma para raíces/suelo.',
      tag: 'Control Biológico'
    },
    {
      id: 'fc-sv5',
      front: '¿Qué es el Período Crítico de Competencia (PCC) en manejo de malezas?',
      back: 'Es la ventana temprana del cultivo (usualmente los primeros 30–45 días tras emergencia) durante la cual las malezas deben mantenerse controladas para evitar pérdidas irreversibles de rendimiento.',
      hint: 'Ocurre al inicio del ciclo cuando el cultivo aún no cierra surco.',
      tag: 'Manejo de Malezas'
    },
    {
      id: 'fc-sv6',
      front: '¿Qué insecto es el principal vector del complejo del achaparramiento del maíz?',
      back: 'La chicharrita del maíz (Dalbulus maidis), cuyo monitoreo temprano y control integrado es vital en etapas vegetativas iniciales.',
      hint: 'Un cicadélido pequeño estudiado por el ICTA.',
      tag: 'Entomología'
    }
  ],
  'Producción de Cultivos': [
    {
      id: 'fc-p1',
      front: '¿Cuál es el porcentaje de sombra recomendado en cafetales agroforestales de Guatemala y qué especie suele aportar nitrógeno?',
      back: 'Entre 30% y 45% según altitud y nubosidad. Las leguminosas del género Inga (cushín, chalum) aportan materia orgánica y fijación simbiótica de nitrógeno.',
      hint: 'Menos de 50% para evitar exceso de humedad y baja floración.',
      tag: 'Cultivos Agroforestales'
    },
    {
      id: 'fc-p2',
      front: '¿Por qué NO se debe rotar tomate inmediatamente después de papa o chile pimiento?',
      back: 'Porque pertenecen a la misma familia botánica (Solanaceae) y comparten plagas, nematodos (Globodera/Meloidogyne) y enfermedades bacterianas o fungosas del suelo.',
      hint: 'Revisa su familia botánica.',
      tag: 'Botánica y Hortalizas'
    },
    {
      id: 'fc-p3',
      front: '¿Cuál es la diferencia fisiológica clave entre plantas C3 (café, frijol), C4 (maíz, caña) y CAM (piña, pitahaya)?',
      back: 'Las C4 minimizan la fotorrespiración y rinden mejor con alta radiación y calor; las C3 prefieren 18–26 °C; las CAM abren estomas de noche para ahorrar agua al máximo.',
      hint: 'Temperatura óptima, anatomía Kranz y apertura estomática nocturna.',
      tag: 'Fisiología Vegetal'
    },
    {
      id: 'fc-p4',
      front: '¿Cuáles son las 3 fases de la tecnología ICTA para producir semilla certificada de papa?',
      back: '1) Laboratorio in vitro (plántulas libres de virus), 2) Invernadero (minitubérculos prebásicos en sustrato estéril) y 3) Multiplicación en campo bajo aislamiento sanitario.',
      hint: 'De laboratorio → invernadero → campo.',
      tag: 'Propagación de Plantas'
    },
    {
      id: 'fc-p5',
      front: '¿Cuál es el requisito anatómico indispensable para que prenda un injerto en frutales?',
      back: 'Alinear exactamente el tejido del cámbium vascular del patrón con el de la yema o púa para regenerar la conexión de xilema y floema.',
      hint: 'Es el meristemo lateral entre corteza y madera.',
      tag: 'Anatomía y Propagación'
    },
    {
      id: 'fc-p6',
      front: '¿Qué enfermedad foliar es la principal limitante fitosanitaria en banano de exportación?',
      back: 'La Sigatoka negra (Pseudocercospora fijiensis), que destruye el área fotosintética y exige drenaje eficiente, deshoje sanitario y monitoreo semanal.',
      hint: 'Un hongo foliar que reduce el llenado del racimo.',
      tag: 'Cultivos Extensivos'
    }
  ],
  'Gestión y Tecnología': [
    {
      id: 'fc-g1',
      front: '¿Cuándo se debe usar un Diseño Completamente al Azar (DCA) y cuándo un Diseño de Bloques Completos al Azar (DBCA)?',
      back: 'DCA cuando las unidades experimentales son totalmente homogéneas (laboratorio/invernadero). DBCA en campo cuando existe una gradiente (pendiente, suelo o sombra), orientando bloques perpendiculares a la gradiente.',
      hint: 'Depende de si hay variabilidad direccional en el terreno.',
      tag: 'Diseños Experimentales'
    },
    {
      id: 'fc-g2',
      front: '¿Cómo se interpreta el Valor Actual Neto (VAN) y la relación Beneficio/Costo (B/C) en un proyecto agrícola?',
      back: 'Si VAN > 0 y B/C > 1, el proyecto es financieramente rentable porque recupera la inversión, cubre el costo de oportunidad y genera excedente neto.',
      hint: 'VAN positivo y B/C mayor que la unidad.',
      tag: 'Proyectos y Economía'
    },
    {
      id: 'fc-g3',
      front: '¿Qué mide el índice NDVI en agricultura de precisión y qué fórmula utiliza?',
      back: 'NDVI = (NIR − Rojo) ÷ (NIR + Rojo). Mide el vigor y densidad fotosintética de la vegetación (0.6 a 0.9 indica cultivo sano y vigoroso; valores bajos alertan estrés temprano).',
      hint: 'Usa infrarrojo cercano (NIR) y banda roja.',
      tag: 'Agricultura de Precisión'
    },
    {
      id: 'fc-g4',
      front: '¿Cómo se calcula el porcentaje de pendiente de un terreno en campo?',
      back: 'Pendiente (%) = (Diferencia vertical ÷ Distancia horizontal) × 100. Por ejemplo, 1.8 m de caída en 10 m horizontales equivale a 18% de pendiente.',
      hint: 'Desnivel dividido entre distancia horizontal por 100.',
      tag: 'Topografía'
    },
    {
      id: 'fc-g5',
      front: '¿Qué exige el Reglamento Europeo libre de deforestación (EUDR) a exportadores de café y cacao?',
      back: 'Geolocalización precisa (polígonos/coordenadas) de las parcelas de producción y trazabilidad que demuestre que no hubo deforestación posterior al 31 de diciembre de 2020.',
      hint: 'Polígonos SIG + trazabilidad libre de deforestación.',
      tag: 'Comercio y Certificaciones'
    },
    {
      id: 'fc-g6',
      front: '¿Cuál es el principio central de las Escuelas de Campo de Agricultores (ECA) de la FAO?',
      back: '"Aprender haciendo" directamente en una parcela demostrativa, donde los agricultores observan, analizan el agroecosistema (AAE) y toman decisiones prácticas en grupo.',
      hint: 'La parcela es el aula principal.',
      tag: 'Extensión Rural'
    }
  ],
  'Ciencias Básicas': [
    {
      id: 'fc-cb1',
      front: '¿Qué sucede en la célula vegetal cuando se aplica exceso de fertilizante concentrado junto a la raíz?',
      back: 'Ocurre plasmólisis: la concentración de sales fuera de la célula supera a la interna, el agua sale de la vacuola por ósmosis y la planta sufre marchitez o "quemadura" radicular.',
      hint: 'Movimiento osmótico del agua hacia afuera de la célula.',
      tag: 'Biología General'
    },
    {
      id: 'fc-cb2',
      front: '¿A cuántos metros cuadrados equivalen 1 hectárea, 1 manzana y 1 cuerda de 25×25 varas en Guatemala?',
      back: '1 hectárea = 10,000 m²; 1 manzana ≈ 7,000 m² (0.70 ha); 1 cuerda (25×25 varas) ≈ 437 m² (0.0437 ha).',
      hint: '1 manzana ≈ 16 cuerdas de 25×25 varas.',
      tag: 'Cálculo Agrícola'
    },
    {
      id: 'fc-cb3',
      front: '¿Por qué en aguas de riego alcalinas (pH > 7.5) conviene acidificar antes de aplicar ciertos agroquímicos o micronutrientes?',
      back: 'Para evitar la hidrólisis alcalina (degradación rápida de muchos plaguicidas) y evitar que micronutrientes como Fe, Zn y Mn precipiten volviéndose indisponibles.',
      hint: 'Hidrólisis alcalina y precipitación de sales.',
      tag: 'Química Inorgánica'
    },
    {
      id: 'fc-cb4',
      front: 'En una función cuadrática de rendimiento Y(x) = a + bx − cx², ¿cómo se halla la dosis x de máximo rendimiento?',
      back: 'Se calcula la primera derivada Y\'(x) = b − 2cx y se iguala a cero: x = b ÷ (2c). Como Y\'\'(x) = −2c < 0, garantiza un máximo agronómico.',
      hint: 'Primera derivada igualada a cero.',
      tag: 'Cálculo I'
    },
    {
      id: 'fc-cb5',
      front: '¿Cuál es la equivalencia rápida de presión entre metros de columna de agua (mca), bares y PSI?',
      back: '10 mca ≈ 1 bar ≈ 14.5 PSI. Un reservorio a 15 m de altura entrega ~1.5 bar (21.75 PSI) por gravedad.',
      hint: '10 metros de altura = 1 bar.',
      tag: 'Física Aplicada'
    },
    {
      id: 'fc-cb6',
      front: '¿Qué indica un Coeficiente de Variación (CV%) menor al 15% en un ensayo o muestreo de cosecha?',
      back: 'Indica baja dispersión relativa de los datos respecto a la media y buena uniformidad experimental o del lote evaluado. CV(%) = (s ÷ x̄) × 100.',
      hint: 'Relación entre desviación estándar y media.',
      tag: 'Estadística'
    }
  ]
};

export const AREA_QUIZZES: Record<AgronomyArea, QuizQuestionItem[]> = {
  'Suelos y Nutrición': [
    {
      id: 'qz-s1',
      question: 'Un agricultor necesita 92 kg de P₂O₅ y solo dispone de DAP (18-46-0). ¿Cuántos kilogramos de DAP debe aplicar?',
      options: ['100 kg de DAP', '200 kg de DAP', '180 kg de DAP', '460 kg de DAP'],
      correctIndex: 1,
      explanation: 'Producto = (92 × 100) ÷ 46 = 200 kg de DAP (≈ 4.4 quintales), que además aportarán 36 kg de nitrógeno.',
      courseName: 'Fertilidad de Suelos y Nutrición Vegetal'
    },
    {
      id: 'qz-s2',
      question: 'Observas clorosis intervenal marcada en las HOJAS JÓVENES (brotes nuevos) de un cultivo en suelo con pH 7.8. ¿Cuál es la deficiencia más probable?',
      options: ['Nitrógeno (N)', 'Potasio (K)', 'Hierro (Fe)', 'Magnesio (Mg)'],
      correctIndex: 2,
      explanation: 'El Hierro (Fe) es poco móvil en la planta (síntoma en hojas jóvenes) y su disponibilidad cae drásticamente en suelos alcalinos (pH > 7.5).',
      courseName: 'Edafología II'
    },
    {
      id: 'qz-s3',
      question: 'Al muestrear suelo para análisis químico de un lote de 4 hectáreas con una parte plana y una ladera erosionada, ¿qué es lo correcto?',
      options: [
        'Mezclar ambas zonas en una sola bolsa para ahorrar análisis',
        'Tomar una sola submuestra en el centro de la finca',
        'Separar el terreno en dos lotes homogéneos y enviar dos muestras compuestas distintas',
        'Tomar únicamente hojarasca superficial de 0 a 2 cm'
      ],
      correctIndex: 2,
      explanation: 'Nunca deben mezclarse zonas con diferente pendiente, manejo o color de suelo; cada muestra compuesta debe representar un área homogénea.',
      courseName: 'Edafología I'
    },
    {
      id: 'qz-s4',
      question: 'Al preparar abono orgánico fermentado Bokashi, ¿qué indica la prueba del puño correcta (~50% de humedad)?',
      options: [
        'Al apretarlo escurren varias gotas de agua entre los dedos',
        'Forma un terrón firme que mantiene su forma sin escurrir agua',
        'Se deshace como polvo seco al abrir la mano',
        'Debe mantenerse sumergido en agua durante 7 días'
      ],
      correctIndex: 1,
      explanation: 'El exceso de agua desplaza el oxígeno y provoca fermentación anaeróbica maloliente; la humedad óptima forma un terrón firme sin gotear.',
      courseName: 'Microbiología Agrícola'
    }
  ],
  'Agua y Clima': [
    {
      id: 'qz-a1',
      question: 'Si la lámina bruta calculada para un riego es de 25 mm en un lote de 1 hectárea, ¿cuántos metros cúbicos de agua se aplican?',
      options: ['25 m³', '250 m³', '2,500 m³', '2.5 m³'],
      correctIndex: 1,
      explanation: '1 mm en 1 hectárea equivale exactamente a 10 m³. Por tanto, 25 mm × 10 m³/mm = 250 m³ (250,000 litros).',
      courseName: 'Sistemas de Riego y Drenajes'
    },
    {
      id: 'qz-a2',
      question: 'En un aforo volumétrico, una cubeta de 20 litros se llena en 8 segundos. ¿Cuál es el caudal de la fuente?',
      options: ['1.5 L/s (5.4 m³/h)', '2.5 L/s (9.0 m³/h)', '4.0 L/s (14.4 m³/h)', '0.4 L/s (1.44 m³/h)'],
      correctIndex: 1,
      explanation: 'Q = 20 L ÷ 8 s = 2.5 L/s. Multiplicando por 3.6 se obtiene 9.0 m³/h.',
      courseName: 'Hidráulica'
    },
    {
      id: 'qz-a3',
      question: '¿Qué sistema de riego alcanza típicamente la mayor eficiencia de aplicación (~90%)?',
      options: ['Riego por gravedad en surcos', 'Riego por inundación', 'Riego por aspersión tradicional', 'Riego localizado por goteo'],
      correctIndex: 3,
      explanation: 'El riego por goteo entrega el agua directamente en la zona radicular con mínimas pérdidas por evaporación, viento o escorrentía (~90%).',
      courseName: 'Gestión de Agua de Riego'
    },
    {
      id: 'qz-a4',
      question: 'En la ecuación ETc = ETo × Kc, ¿en qué etapa del cultivo suele ser más alto el coeficiente Kc?',
      options: ['Recién germinado', 'Floración y llenado de fruto/grano', 'Senescencia / madurez seca', 'Antes de la siembra'],
      correctIndex: 1,
      explanation: 'Durante desarrollo máximo de dosel, floración y llenado de fruto el área foliar y la demanda transpiratoria alcanzan su pico (Kc ≈ 1.05–1.20).',
      courseName: 'Agrohidrología'
    }
  ],
  'Sanidad Vegetal': [
    {
      id: 'qz-sv1',
      question: 'En un invernadero de tomate quieres monitorear poblaciones de TRIPS de forma temprana. ¿Qué color de trampa pegajosa es más efectivo?',
      options: ['Rojo', 'Negro', 'Azul', 'Verde oscuro'],
      correctIndex: 2,
      explanation: 'Los trips son atraídos con mucha mayor eficacia por trampas cromáticas azules, mientras que mosca blanca y áfidos prefieren el amarillo.',
      courseName: 'Manejo Integrado de Plagas (MIP)'
    },
    {
      id: 'qz-sv2',
      question: 'Al calibrar una bomba de mochila de 16 L, gastaste 0.64 L en una franja de 20 m². ¿Cuántas bombas gastas por hectárea?',
      options: ['10 bombas/ha', '16 bombas/ha', '20 bombas/ha', '32 bombas/ha'],
      correctIndex: 2,
      explanation: 'Volumen = (0.64 × 10,000) ÷ 20 = 320 L/ha. Dividido entre 16 L/bomba = 20 bombas por hectárea.',
      courseName: 'Manejo Integrado de Plagas (MIP)'
    },
    {
      id: 'qz-sv3',
      question: '¿Cuál es el papel del hongo benéfico Trichoderma spp. en sanidad vegetal?',
      options: [
        'Causa roya anaranjada en café',
        'Actúa como antagonista biológico controlando hongos patógenos del suelo',
        'Es un herbicida sintético de amplio espectro',
        'Transmite virus del achaparramiento en maíz'
      ],
      correctIndex: 1,
      explanation: 'Trichoderma spp. coloniza la rizosfera y controla patógenos como Fusarium, Rhizoctonia y Phytophthora mediante competencia, micoparasitismo y antibiosis.',
      courseName: 'Fitopatología I'
    },
    {
      id: 'qz-sv4',
      question: '¿Qué práctica cultural postcosecha es esencial en cafetales para cortar el ciclo de la broca del fruto (Hypothenemus hampei)?',
      options: [
        'Dejar frutos maduros en el suelo como abono',
        'Realizar pepena y repela eliminando frutos remanentes en planta y suelo',
        'Aumentar la sombra por encima del 70%',
        'Regar en exceso durante la cosecha'
      ],
      correctIndex: 1,
      explanation: 'La pepena (recoger frutos caídos) y repela (retirar granos residuales del árbol) elimina el refugio reproductivo de la broca entre cosechas.',
      courseName: 'Fitopatología II'
    }
  ],
  'Producción de Cultivos': [
    {
      id: 'qz-p1',
      question: '¿Cuántas plantas de café caben exactamente en 1 manzana (7,000 m²) a un distanciamiento de 2.0 m × 1.0 m?',
      options: ['2,500 plantas', '3,500 plantas', '5,000 plantas', '7,000 plantas'],
      correctIndex: 1,
      explanation: 'Cada planta ocupa 2.0 × 1.0 = 2.0 m². En 7,000 m² caben 7,000 ÷ 2.0 = 3,500 plantas (más un 10% sugerido para resiembra).',
      courseName: 'Cultivos Agroforestales (Café, Cacao y Cardamomo)'
    },
    {
      id: 'qz-p2',
      question: 'Después de cosechar papa en un lote del altiplano, ¿con cuál de estos cultivos conviene rotar para romper ciclos de plagas?',
      options: ['Tomate', 'Chile pimiento', 'Frijol o arveja (Fabaceae)', 'Berenjena'],
      correctIndex: 2,
      explanation: 'Tomate, chile y berenjena son solanáceas igual que la papa. Rotar con leguminosas (Fabaceae) rompe ciclos de patógenos y aporta nitrógeno.',
      courseName: 'Botánica Sistemática'
    },
    {
      id: 'qz-p3',
      question: '¿Cuál de los siguientes cultivos utiliza metabolismo fotosintético C4, siendo muy eficiente bajo alta radiación y calor?',
      options: ['Café arábica', 'Maíz y caña de azúcar', 'Frijol común', 'Papa'],
      correctIndex: 1,
      explanation: 'El maíz y la caña de azúcar son gramíneas C4 con anatomía Kranz, altamente eficientes en fijación de carbono con alta radiación solar.',
      courseName: 'Fisiología Vegetal'
    },
    {
      id: 'qz-p4',
      question: '¿Por qué el exceso de sombra (>60%) perjudica un cafetal productivo?',
      options: [
        'Aumenta la radiación directa quemando las hojas',
        'Reduce la diferenciación floral y favorece microclima húmedo para enfermedades',
        'Acelera demasiado la maduración del fruto',
        'Elimina las raíces pivotantes'
      ],
      correctIndex: 1,
      explanation: 'El rango óptimo de sombra suele estar entre 30% y 45%; demasiada sombra reduce la floración y mantiene humedad foliar prolongada.',
      courseName: 'Cultivos Agroforestales (Café, Cacao y Cardamomo)'
    }
  ],
  'Gestión y Tecnología': [
    {
      id: 'qz-g1',
      question: 'Vas a instalar un ensayo de tesis en una ladera con pendiente clara de norte a sur. ¿Qué diseño experimental y orientación de bloques debes elegir?',
      options: [
        'DCA sin bloques porque simplifica los cálculos',
        'DBCA con bloques perpendiculares a la pendiente (siguiendo curvas a nivel)',
        'DBCA con bloques paralelos a la pendiente',
        'Una sola parcela por tratamiento sin repeticiones'
      ],
      correctIndex: 1,
      explanation: 'En un DBCA los bloques deben ser internamente homogéneos, por lo que se trazan perpendiculares a la gradiente de pendiente o fertilidad.',
      courseName: 'Diseños Experimentales para la Agricultura'
    },
    {
      id: 'qz-g2',
      question: 'Un proyecto cuesta Q 9,600/manzana y esperas vender a Q 600/quintal. ¿Cuál es el punto de equilibrio?',
      options: ['12 quintales', '16 quintales', '20 quintales', '24 quintales'],
      correctIndex: 1,
      explanation: 'Punto de equilibrio = Costo total ÷ Precio unitario = Q 9,600 ÷ Q 600 = 16 quintales por manzana.',
      courseName: 'Economía Agrícola'
    },
    {
      id: 'qz-g3',
      question: 'En un mapa NDVI captado por dron o satélite Sentinel-2, ¿qué indica una zona con valor 0.82 frente a otra con 0.31 dentro del mismo lote sembrado el mismo día?',
      options: [
        'La zona de 0.31 tiene mayor vigor vegetativo',
        'La zona de 0.82 muestra dosel sano y vigoroso; la de 0.31 alerta estrés hídrico, falla de riego o plaga',
        'Ambas zonas están en cosecha madura',
        'El índice NDVI solo mide altitud sobre el nivel del mar'
      ],
      correctIndex: 1,
      explanation: 'Valores altos de NDVI (0.6–0.9) reflejan alta biomasa activa y clorofila; caídas locales permiten inspeccionar en campo fallas de riego o plagas.',
      courseName: 'Tecnología de Producción Agrícola (Agricultura de Precisión)'
    },
    {
      id: 'qz-g4',
      question: '¿Qué sistema de coordenadas proyectadas se recomienda en QGIS para medir áreas exactas en metros cuadrados en Guatemala?',
      options: ['Grados decimales sin proyectar (EPSG:4326)', 'WGS 84 / UTM Zona 15N (EPSG:32615) o GTM', 'Coordenadas polares', 'Escala Fahrenheit'],
      correctIndex: 1,
      explanation: 'Para calcular superficies reales en metros cuadrados, hectáreas o manzanas se debe trabajar en un sistema métrico proyectado como UTM Zona 15N o GTM.',
      courseName: 'Sistemas de Información Geográfica'
    }
  ],
  'Ciencias Básicas': [
    {
      id: 'qz-cb1',
      question: 'Un reservorio de riego está 15 metros arriba del cultivo. ¿Qué presión estática aproximada entrega por gravedad en la base?',
      options: ['0.5 bar (7.2 PSI)', '1.5 bar (21.7 PSI)', '5.0 bar (72.5 PSI)', '15 bar (217 PSI)'],
      correctIndex: 1,
      explanation: 'Cada 10 metros de columna de agua equivalen a ~1 bar (14.5 PSI). 15 mca ≈ 1.5 bar ≈ 21.75 PSI.',
      courseName: 'Física II (Aplicada)'
    },
    {
      id: 'qz-cb2',
      question: 'Para preparar 1,000 litros de solución nutritiva a 150 ppm de Nitrógeno, ¿cuántos gramos de Nitrógeno puro se necesitan?',
      options: ['15 gramos', '150 gramos', '1,500 gramos', '0.15 gramos'],
      correctIndex: 1,
      explanation: '1 ppm = 1 mg/L. Por tanto, 150 mg/L × 1,000 L = 150,000 mg = 150 gramos de Nitrógeno puro.',
      courseName: 'Química Inorgánica'
    },
    {
      id: 'qz-cb3',
      question: 'Si la curva de respuesta de rendimiento es Y(x) = 45 + 0.64x − 0.002x², ¿qué dosis x de Nitrógeno maximiza Y?',
      options: ['80 kg/ha', '120 kg/ha', '160 kg/ha', '320 kg/ha'],
      correctIndex: 2,
      explanation: 'Derivando e igualando a cero: Y\'(x) = 0.64 − 0.004x = 0 → x = 0.64 ÷ 0.004 = 160 kg/ha.',
      courseName: 'Cálculo I'
    },
    {
      id: 'qz-cb4',
      question: '¿A cuántas hectáreas equivalen exactamente 2.5 manzanas en Guatemala?',
      options: ['1.25 ha', '1.75 ha', '2.00 ha', '3.57 ha'],
      correctIndex: 1,
      explanation: '1 manzana ≈ 0.70 hectáreas. Por tanto, 2.5 × 0.70 = 1.75 hectáreas.',
      courseName: 'Álgebra Superior'
    }
  ]
};

export interface GeneratedStudyBundle {
  cards: FlashcardItem[];
  quiz: QuizQuestionItem[];
  summaryPoints: string[];
  formulas: string[];
}

function cleanLine(text: string): string {
  return text.replace(/^[•\-*\d.)]+\s*/, '').trim();
}

function capitalizeFirst(text: string): string {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function generateStudyBundleFromText(
  title: string,
  rawText: string,
  area: AgronomyArea,
  courseName?: string
): GeneratedStudyBundle {
  const lines = rawText
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length >= 12);

  const extractedCards: FlashcardItem[] = [];
  const summaryPoints: string[] = [];
  const formulas: string[] = [];

  // Extract formulas & numeric rules
  for (const line of lines) {
    if (
      (/[=÷×]/.test(line) || /\d+\s*(%|kg\/ha|mm|m³|L\/s|PSI|mca|cm|°C|qq|ha|mz)/i.test(line)) &&
      line.length <= 220 &&
      formulas.length < 6
    ) {
      formulas.push(capitalizeFirst(cleanLine(line)));
    }
  }

  // Extract slide blocks or colon-based definitions into crisp flashcards
  let currentHeading = '';
  for (let i = 0; i < lines.length; i += 1) {
    const ln = lines[i];
    const slideMatch = ln.match(/^DIAPOSITIVA\s+\d+\s*[—–-]\s*(.+)$/i);
    if (slideMatch) {
      currentHeading = slideMatch[1].trim();
      const nextChunk = lines
        .slice(i + 1, i + 4)
        .filter((x) => !/^DIAPOSITIVA\s+\d+/i.test(x))
        .map(cleanLine)
        .join(' ');
      if (nextChunk.length >= 20) {
        extractedCards.push({
          id: `gen-${extractedCards.length + 1}`,
          front: `¿Qué establece el tema "${currentHeading}" en ${courseName || title}?`,
          back: capitalizeFirst(nextChunk.slice(0, 320)),
          hint: `Recuerda los puntos clave de ${currentHeading}.`,
          tag: courseName || area
        });
        summaryPoints.push(`${currentHeading}: ${capitalizeFirst(nextChunk.slice(0, 170))}`);
      }
      continue;
    }

    const colonIdx = ln.indexOf(':');
    if (colonIdx > 4 && colonIdx < 78 && ln.length - colonIdx > 22) {
      const term = cleanLine(ln.slice(0, colonIdx));
      const def = capitalizeFirst(ln.slice(colonIdx + 1).trim());
      if (
        term.length >= 4 &&
        def.length >= 18 &&
        !/^(ejemplo|nota|paso|tip|fuente|http|https)/i.test(term)
      ) {
        extractedCards.push({
          id: `gen-${extractedCards.length + 1}`,
          front: `En ${courseName || area}, ¿qué es o cómo se aplica "${term}"?`,
          back: def.slice(0, 320),
          hint: `Relacionado con ${title.slice(0, 60)}.`,
          tag: courseName || area
        });
        if (summaryPoints.length < 6) {
          summaryPoints.push(`${term}: ${def.slice(0, 165)}`);
        }
      }
    }
  }

  // Fallback sentence extraction when text has few colons/slides
  if (extractedCards.length < 3) {
    const sentences = rawText
      .replace(/\n+/g, ' ')
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 45 && s.length <= 280);

    for (const s of sentences.slice(0, 5)) {
      const words = s.split(' ');
      const focusPhrase = words.slice(0, Math.min(6, words.length)).join(' ');
      extractedCards.push({
        id: `gen-${extractedCards.length + 1}`,
        front: `Explica el principio agronómico sobre: "${focusPhrase}..."`,
        back: capitalizeFirst(s),
        hint: `Tema del material: ${title.slice(0, 55)}.`,
        tag: courseName || area
      });
      if (summaryPoints.length < 5) {
        summaryPoints.push(capitalizeFirst(s));
      }
    }
  }

  // Deduplicate and cap to 10 crisp cards
  const uniqueCards = extractedCards.slice(0, 10);
  const courseBank = courseName ? COURSE_STUDY_BANKS[courseName.toLowerCase()] : undefined;
  const fallbackBank = courseBank
    ? courseBank.cards
    : AREA_FLASHCARDS[area] || AREA_FLASHCARDS['Suelos y Nutrición'];

  // Ensure at least 6 flashcards by complementing strictly with course-specific bank first
  const cards: FlashcardItem[] = [...uniqueCards];
  for (const fallback of fallbackBank) {
    if (cards.length >= 6) break;
    if (!cards.some((c) => c.front === fallback.front)) {
      cards.push(fallback);
    }
  }

  // Build interactive multiple-choice quiz prioritizing exact course quiz bank
  const quiz: QuizQuestionItem[] = [];
  if (courseBank) {
    for (const q of courseBank.quiz) {
      quiz.push(q);
    }
  }

  const allBacks = [...cards.map((c) => c.back), ...fallbackBank.map((c) => c.back)];

  cards.slice(0, 4).forEach((card, idx) => {
    if (quiz.length >= 6) return;
    if (quiz.some((q) => q.question === card.front)) return;
    const distractors = allBacks
      .filter((b) => b !== card.back && b.length >= 25)
      .slice(idx, idx + 3);
    if (distractors.length === 3) {
      const shortCorrect = card.back.length > 155 ? `${card.back.slice(0, 152)}...` : card.back;
      const rawOptions = [
        shortCorrect,
        ...distractors.map((d) => (d.length > 155 ? `${d.slice(0, 152)}...` : d))
      ];
      const correctPos = (idx + 1) % 4;
      const options = [...rawOptions];
      const temp = options[0];
      options[0] = options[correctPos];
      options[correctPos] = temp;

      quiz.push({
        id: `gqz-${idx + 1}`,
        question: card.front,
        options,
        correctIndex: correctPos,
        explanation: card.back,
        courseName: courseName || title
      });
    }
  });

  // Only append area-level quiz questions if no course-specific bank exists
  if (!courseBank) {
    const curatedQuiz = AREA_QUIZZES[area] || [];
    for (const q of curatedQuiz) {
      if (quiz.length >= 6) break;
      quiz.push(q);
    }
  }

  const combinedFormulas = courseBank
    ? Array.from(new Set([...courseBank.formulas, ...formulas])).slice(0, 6)
    : formulas.slice(0, 5);

  return {
    cards,
    quiz,
    summaryPoints:
      courseBank && summaryPoints.length < 3
        ? courseBank.summaryPoints
        : summaryPoints.length > 0
          ? summaryPoints.slice(0, 6)
          : cards.slice(0, 4).map((c) => c.back),
    formulas: combinedFormulas
  };
}

export function buildBundleForCourseOrArticle(
  area: AgronomyArea,
  courseName?: string,
  article?: Article | null,
  relatedArticles: Article[] = []
): GeneratedStudyBundle {
  const courseBank = courseName ? COURSE_STUDY_BANKS[courseName.toLowerCase()] : undefined;

  if (article) {
    const combined = [article.summary, article.body, article.solutionSteps || '']
      .filter(Boolean)
      .join('\n');
    return generateStudyBundleFromText(article.title, combined, article.area, article.courseName || courseName);
  }

  // If we have a dedicated curated course bank (e.g., Álgebra Superior, Cálculo I/II, Física, Química),
  // present its exact formulas, flashcards, and quizzes first, enriched with that course's own articles!
  if (courseBank) {
    if (relatedArticles.length > 0) {
      const combined = relatedArticles
        .slice(0, 3)
        .map((a) => `${a.title}\n${a.summary}\n${a.body}`)
        .join('\n\n');
      const extracted = generateStudyBundleFromText(courseName || area, combined, area, courseName);
      const mergedCards = [...courseBank.cards];
      for (const c of extracted.cards) {
        if (mergedCards.length >= 10) break;
        if (!mergedCards.some((x) => x.front === c.front)) {
          mergedCards.push(c);
        }
      }
      return {
        cards: mergedCards,
        quiz: courseBank.quiz,
        summaryPoints: courseBank.summaryPoints,
        formulas: courseBank.formulas
      };
    }
    return {
      cards: courseBank.cards,
      quiz: courseBank.quiz,
      summaryPoints: courseBank.summaryPoints,
      formulas: courseBank.formulas
    };
  }

  if (courseName && relatedArticles.length > 0) {
    const combined = relatedArticles
      .slice(0, 3)
      .map((a) => `${a.title}\n${a.summary}\n${a.body}`)
      .join('\n\n');
    return generateStudyBundleFromText(courseName, combined, area, courseName);
  }

  const cards = AREA_FLASHCARDS[area] || AREA_FLASHCARDS['Suelos y Nutrición'];
  const quiz = AREA_QUIZZES[area] || AREA_QUIZZES['Suelos y Nutrición'];
  return {
    cards,
    quiz,
    summaryPoints: cards.slice(0, 5).map((c) => c.back),
    formulas: cards
      .filter((c) => /[=÷×%]/.test(c.back))
      .map((c) => c.back)
      .slice(0, 4)
  };
}

const STOP_WORDS = new Set([
  'para', 'como', 'cuando', 'donde', 'sobre', 'entre', 'desde', 'hasta', 'porque', 'pero',
  'este', 'esta', 'estos', 'estas', 'unos', 'unas', 'tiene', 'tienen', 'debe', 'deben',
  'puede', 'pueden', 'cada', 'solo', 'mas', 'menos', 'todo', 'toda', 'todos', 'todas',
  'sino', 'cual', 'cuales', 'muy', 'bien', 'ser', 'estar', 'hace', 'hacen', 'forma',
  'tomando', 'dentro', 'fuera', 'usando', 'hacia', 'antes', 'despues', 'luego', 'siempre',
  'nunca', 'mayor', 'menor', 'parte', 'enviar', 'mezcladas', 'indican', 'ejemplo', 'suele',
  'segun', 'durante', 'mediante', 'traves', 'permite', 'evitar', 'primero', 'primera'
]);

function normalizeWord(word: string): string {
  return word
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function extractKeywordPairs(text: string): { norm: string; display: string }[] {
  const seen = new Set<string>();
  const result: { norm: string; display: string }[] = [];
  const rawWords = text.match(/[A-Za-zÁÉÍÓÚáéíóúÑñÜü0-9₂₃₅]+/g) || [];
  for (const w of rawWords) {
    const cleanDisplay = w.toLowerCase();
    const norm = normalizeWord(w);
    if (norm.length >= 4 && !STOP_WORDS.has(norm) && !seen.has(norm)) {
      seen.add(norm);
      result.push({ norm, display: cleanDisplay });
    }
  }
  return result;
}

export function evaluateTutorResponse(
  userAnswer: string,
  idealAnswer: string
): {
  scorePct: number;
  verdict: 'excelente' | 'parcial' | 'repasar';
  matchedTerms: string[];
  missingTerms: string[];
} {
  const idealPairs = extractKeywordPairs(idealAnswer).slice(0, 8);
  const userSet = new Set(extractKeywordPairs(userAnswer).map((p) => p.norm));

  if (idealPairs.length === 0) {
    return { scorePct: 100, verdict: 'excelente', matchedTerms: [], missingTerms: [] };
  }

  const matchedTerms = idealPairs.filter((p) => userSet.has(p.norm)).map((p) => p.display);
  const missingTerms = idealPairs.filter((p) => !userSet.has(p.norm)).map((p) => p.display).slice(0, 4);
  const ratio = matchedTerms.length / Math.min(idealPairs.length, 5);
  const scorePct = Math.min(100, Math.round(ratio * 100));

  const verdict =
    scorePct >= 60 ? 'excelente' : scorePct >= 28 ? 'parcial' : 'repasar';

  return { scorePct, verdict, matchedTerms, missingTerms };
}
