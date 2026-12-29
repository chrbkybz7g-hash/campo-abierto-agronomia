import type { DeepProgressiveCourse } from '../progressiveCourses';

export const DIBUJO_CAD_COURSE: DeepProgressiveCourse = {
  courseName: 'Dibujo Asistido por Computadora para Agronomía',
  tagline:
    'Ruta universitaria completa en 8 módulos: desde escalas, formatos ISO y coordenadas CAD hasta dibujo 2D profesional, capas, poligonales de fincas, diseño de invernaderos/riego y ploteo exacto a PDF.',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [
    {
      id: 'cad-m1',
      number: 1,
      level: 'Desde Cero',
      readingTime: '20 min',
      accentHue: '#165a73',
      title: 'Fundamentos del Dibujo Técnico, Formatos ISO, Escalas y Unidades',
      subtitle: 'El lenguaje gráfico universal de la ingeniería: cómo convertir terrenos reales en planos exactos y legibles.',
      objectives: [
        'Interpretar los formatos normalizados ISO serie A (A4 a A0) y los tipos de línea normalizados en planos técnicos.',
        'Calcular con precisión conversiones de escala (1:100, 1:500, 1:1,000, 1:5,000) entre plano y terreno real.',
        'Convertir áreas agrícolas entre metros cuadrados (m²), hectáreas (ha), manzanas (mz) y cuerdas de Guatemala.'
      ],
      fieldHook:
        'Un plano mal escalado puede hacerte cotizar 500 metros de tubería PVC de menos o construir un reservorio fuera de los linderos reales de la finca. Antes de tocar un solo comando en AutoCAD o LibreCAD, todo ingeniero debe dominar escalas, formatos y unidades agrarias.',
      keyTerms: [
        { term: 'Dibujo Técnico Normalizado', definition: 'Representación gráfica exacta, a escala y sujeta a normas internacionales (ISO) que permite construir o replantear una obra sin ambigüedades.' },
        { term: 'Escala Numérica (1:E)', definition: 'Relación matemática entre la longitud medida en el plano (D) y la longitud real en terreno (R): 1:500 significa que 1 cm en papel equivale a 500 cm = 5 m reales.' },
        { term: 'Escala Gráfica', definition: 'Barra graduada dibujada dentro del plano que mantiene su validez incluso si el plano se imprime reducido o ampliado.' },
        { term: 'Formato ISO Serie A', definition: 'Tamaños de papel proporcionales (relación √2:1): doblar un A0 a la mitad produce dos A1, luego A2, A3 y A4 (210 × 297 mm).' }
      ],
      sections: [
        {
          heading: '1. ¿Por qué los agrónomos usan CAD y dibujo normalizado?',
          paragraphs: [
            'El Dibujo Asistido por Computadora (CAD — Computer-Aided Design, como AutoCAD, LibreCAD, QCAD o BricsCAD) reemplazó el tablero y rapidógrafo tradicionales, permitiendo trazar con precisión milimétrica, calcular áreas irregulares en segundos, editar cambios sin rehacer el plano y exportar a GPS o Sistemas de Información Geográfica (SIG).',
            'En ingeniería agronómica el CAD sirve para planos de registro de fincas, lotificación de cultivos, trazado de canales de riego y drenaje, diseño de invernaderos, galeras, camas de vivero, bodegas y reservorios de agua.'
          ]
        },
        {
          heading: '2. Cálculo maestro de escalas: Escala = Dibujo ÷ Realidad',
          paragraphs: [
            'Toda conversión de escala se resuelve con una sola regla proporcional: E = D / R (expresando D y R en las mismas unidades). Si la escala es 1:1,000 (escala de reducción), significa que 1 unidad en el plano representa 1,000 unidades reales: 1 cm en papel = 1,000 cm = 10 metros en la finca.',
            'Para escoger la escala correcta recuerda: escalas "grandes" como 1:50 o 1:100 muestran mucho detalle (ideales para bodegas e invernaderos); escalas "pequeñas" como 1:2,500 o 1:5,000 abarcan grandes extensiones (fincas de café o caña).'
          ],
          highlight: 'Regla de oro del CAD moderno: En Espacio Modelo SIEMPRE se dibuja a escala real 1:1 (1 unidad = 1 metro). La escala de reducción (1:100, 1:500) se aplica únicamente al imprimir en el Layout.'
        },
        {
          heading: '3. Formatos de papel ISO y unidades agrarias en Guatemala',
          paragraphs: [
            'Los formatos estándar de planos son A4 (210 × 297 mm, informes), A3 (297 × 420 mm, planos rápidos de parcela), A2 (420 × 594 mm), A1 (594 × 841 mm, planos constructivos de finca) y A0 (841 × 1,189 mm, grandes levantamientos).',
            'En Guatemala los planos técnicos SIEMPRE deben reportar áreas en metros cuadrados (m²) y hectáreas (1 ha = 10,000 m²), pero para el productor conviene añadir también su equivalente en manzanas (1 mz = 10,000 varas² ≈ 6,987.4 m², usualmente redondeada a 7,000 m² en cálculos rápidos) y cuerdas locales (la cuerda estándar de 25 × 25 varas equivale a 436.7 m²).'
          ]
        }
      ],
      referenceTable: {
        title: 'Escalas más usadas en planos agronómicos y equivalencia real',
        headers: ['Escala', '1 cm en plano equivale a...', 'Uso recomendado en agronomía', 'Formato típico'],
        rows: [
          ['1:50', '0.50 metros (50 cm)', 'Detalles constructivos, cajas de válvulas, mesas de vivero', 'A3 / A2'],
          ['1:100', '1.00 metro', 'Invernaderos, bodegas de insumos, reservorios pequeños', 'A3 / A1'],
          ['1:250', '2.50 metros', 'Módulos de hortalizas, patios de secado de café', 'A2 / A1'],
          ['1:500', '5.00 metros', 'Parcelas pequeñas (1–5 mz) y diseño de riego por goteo', 'A1'],
          ['1:1,000', '10.00 metros', 'Fincas medianas (5–30 ha) y lotificación productiva', 'A1 / A0'],
          ['1:5,000', '50.00 metros', 'Fincas extensas, microcuencas y caminos rurales', 'A1 / A0']
        ]
      },
      formulas: [
        { label: 'Fórmula Universal de Escala', expression: 'Escala = Longitud en Dibujo (D) ÷ Longitud Real (R)', note: 'Mantén ambas medidas en la misma unidad (por ejemplo, centímetros) antes de dividir.' },
        { label: 'Equivalencias Agrarias Guatemala', expression: '1 ha = 10,000 m²  |  1 mz ≈ 6,987.4 m²  |  1 ha ≈ 1.431 mz', note: '1 vara guatemalteca = 0.8359 m; 1 cuerda (25×25 v) ≈ 436.7 m² (16 cuerdas = 1 mz).' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'En un plano de finca a escala 1:500 mides con escalímetro un lindero de 14 cm. ¿Cuántos metros mide ese lindero en la realidad?',
          steps: [
            'En escala 1:500, cada 1 cm en papel equivale a 500 cm = 5 metros reales.',
            'Multiplica la medida del plano por el factor: 14 cm × 5 m/cm = 70 metros.',
            'Comprobación con fórmula: R = D × E = 14 cm × 500 = 7,000 cm = 70 m.'
          ],
          answer: '70 metros reales'
        },
        {
          level: 'Intermedio',
          problem: 'Debes imprimir un invernadero de 60 m de largo en un espacio útil de 30 cm en una hoja A3. ¿Qué escala exacta necesitas?',
          steps: [
            'Convierte el largo real a centímetros: 60 m = 6,000 cm.',
            'Calcula el denominador de escala: E = R ÷ D = 6,000 cm ÷ 30 cm = 200.',
            'La escala exacta es 1:200 (1 cm = 2 m).'
          ],
          answer: 'Escala 1:200'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'El comando AREA de tu plano CAD reporta una parcela de 24,500 m². Exprésala en hectáreas y en manzanas para el informe al productor.',
          steps: [
            'En hectáreas: 24,500 m² ÷ 10,000 m²/ha = 2.45 ha.',
            'En manzanas exactas: 24,500 m² ÷ 6,987.4 m²/mz = 3.506 mz (≈ 3.51 manzanas).',
            'En cuerdas (16 cuerdas = 1 mz): 3.506 × 16 ≈ 56.1 cuerdas de 25×25 varas.'
          ],
          answer: '2.45 hectáreas ≈ 3.51 manzanas (≈ 56.1 cuerdas)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Dibujar "achicado" en el Espacio Modelo de CAD (ej. dibujar una pared de 10 m midiendo 0.1 unidades).',
          correction: 'JAMÁS escales el dibujo en el Espacio Modelo. Dibuja siempre a tamaño real 1:1 en metros; solo el papel (Layout) aplica la escala.'
        },
        {
          mistake: 'Usar una escala numérica sin escala gráfica en un plano que luego se envía por WhatsApp o se imprime "ajustado a página".',
          correction: 'La impresión "ajustar a página" altera la escala numérica; incluir siempre una escala gráfica protege la lectura.'
        }
      ],
      agronomyConnection:
        'Es el cimiento inmediato para Topografía Aplicada (3.º Semestre), Sistemas de Información Geográfica (4.º Semestre) y Diseño de Sistemas de Riego.',
      masteryChecklist: [
        'Convierto medidas entre plano y terreno real en cualquier escala 1:E sin error.',
        'Sé por qué en Espacio Modelo CAD se dibuja siempre a escala real 1:1.',
        'Transformo áreas medidas en m² a hectáreas, manzanas y cuerdas de Guatemala.'
      ],
      practiceChecks: [
        {
          id: 'cad-m1-c1',
          question: 'En un plano de finca a escala 1:1,000, ¿cuántos metros reales representa un canal de riego que mide 8.5 cm en el papel?',
          options: ['8.5 metros', '85 metros', '850 metros', '8,500 metros'],
          correctIndex: 1,
          explanation: 'En 1:1,000 cada 1 cm equivale a 1,000 cm = 10 metros. Por tanto, 8.5 × 10 = 85 metros.'
        },
        {
          id: 'cad-m1-c2',
          question: '¿A qué escala debes dibujar siempre los objetos dentro del Espacio Modelo (Model Space) en CAD?',
          options: ['A escala real 1:1 (en metros o milímetros reales)', 'Al tamaño de una hoja carta', 'A escala 1:500', 'A escala 1:100'],
          correctIndex: 0,
          explanation: 'En el Espacio Modelo siempre se dibuja a tamaño real 1:1 para que las áreas, distancias y cotas sean exactas.'
        }
      ]
    },
    {
      id: 'cad-m2',
      number: 2,
      level: 'Introducción',
      readingTime: '22 min',
      accentHue: '#1f547a',
      title: 'Entorno CAD, Sistemas de Coordenadas y Ayudas de Precisión',
      subtitle: 'Domina coordenadas absolutas, relativas y polares junto con OSNAP y ORTHO para trazar sin un milímetro de error.',
      objectives: [
        'Configurar correctamente unidades métricas (UNITS), límites y barra de comandos en un entorno CAD estándar.',
        'Ingresar puntos exactos mediante coordenadas cartesianas absolutas (X,Y), relativas (@ΔX,ΔY) y polares (@d<θ).',
        'Activar y dominar las ayudas de precisión indispensables: OSNAP (F3), ORTHO (F8), POLAR (F10) y GRID.'
      ],
      fieldHook:
        'Cuando dos líneas de un lindero "parecen" unirse a simple vista en la pantalla pero están separadas por 0.02 metros, el polígono queda abierto y el programa no te deja rellenarlo ni calcular su área cerrada. Dominar coordenadas y OSNAP elimina esos errores para siempre.',
      keyTerms: [
        { term: 'Coordenadas Absolutas (X, Y)', definition: 'Posición exacta medida siempre desde el origen universal (0, 0) del plano, como las coordenadas UTM Este y Norte.' },
        { term: 'Coordenadas Relativas (@ΔX, ΔY)', definition: 'Desplazamiento medido desde el ÚLTIMO punto dibujado; el símbolo "@" indica referencia relativa.' },
        { term: 'Coordenadas Polares (@d<θ)', definition: 'Distancia d y ángulo θ medidos desde el último punto (en CAD estándar, 0° apunta al Este y crece en sentido antihorario).' },
        { term: 'OSNAP (Referencia a Objetos · F3)', definition: 'Imán inteligente que engancha el cursor exactamente a puntos finales (Endpoint), medios (Midpoint), centros e intersecciones.' }
      ],
      sections: [
        {
          heading: '1. Anatomía del espacio de trabajo CAD y configuración inicial',
          paragraphs: [
            'Antes de trazar tu primera línea, ejecuta el comando UNITS (UNIDADES) y define decimales con 2 o 3 cifras de precisión y unidad de inserción en Metros (para fincas y obras rurales). Observa la barra de comandos en la parte inferior: es tu diálogo directo con el programa —léela siempre porque te dice qué dato espera en cada paso.',
            'En navegación con ratón: la rueda hace Zoom; presionar y sostener la rueda activa Pan (encuadre); doble clic en la rueda ejecuta Zoom Extents para ver todo el dibujo; selección de izquierda a derecha (azul) elige solo objetos completamente encerrados, mientras de derecha a izquierda (verde) elige todo lo que toque la ventana.'
          ]
        },
        {
          heading: '2. Los 3 sistemas de entrada de coordenadas',
          paragraphs: [
            '1) Cartesianas Absolutas (X, Y): escribes 100,250 y el punto cae exactamente en X = 100, Y = 250 desde el origen (0,0). Ideal para ingresar vértices GPS/UTM de una finca.',
            '2) Cartesianas Relativas (@ΔX, ΔY): escribes @40,0 para avanzar 40 metros a la derecha (Este) desde tu último punto, o @0,-25 para bajar 25 metros hacia el Sur.',
            '3) Polares Relativas (@distancia<ángulo): escribes @35<60 para trazar un tramo de 35 metros inclinado a 60° respecto al eje horizontal positivo. Por defecto en CAD: 0° = Este, 90° = Norte, 180° = Oeste, 270° = Sur.'
          ],
          highlight: 'Atención topográfica: En CAD estándar 0° es el Este y gira antihorario, mientras que el Azimut topográfico mide 0° al Norte y gira horario. Puedes configurar UNITS → Clockwise / North cuando ingreses levantamientos por azimut.'
        },
        {
          heading: '3. Precisión absoluta: ORTHO (F8), POLAR (F10) y OSNAP (F3)',
          paragraphs: [
            'Nunca dibujes "a ojo". Activa ORTHO (F8) cuando traces muros, invernaderos o camas ortogonales (bloquea el cursor a 0°, 90°, 180° y 270°). Activa OSNAP (F3) manteniendo encendidos los modos esenciales: Endpoint (Punto final), Midpoint (Punto medio), Center (Centro), Intersection (Intersección) y Perpendicular.',
            'Para cerrar un polígono con exactitud matemática, escribe la letra C (Close / Cerrar) en el último tramo en lugar de intentar dar clic manualmente sobre el primer vértice.'
          ]
        }
      ],
      referenceTable: {
        title: 'Guía rápida de coordenadas y teclas de función esenciales en CAD',
        headers: ['Entrada / Tecla', 'Significado exacto', 'Ejemplo práctico'],
        rows: [
          ['50,80', 'Coordenada absoluta X=50, Y=80', 'Ubicar mojón inicial desde origen (0,0)'],
          ['@30,0', 'Relativa: 30 m al Este, 0 en Y', 'Trazar base horizontal de invernadero'],
          ['@0,-15', 'Relativa: 15 m al Sur', 'Trazar costado vertical hacia abajo'],
          ['@25<45', 'Polar: 25 m a 45° antihorario', 'Trazar lindero diagonal en parcela'],
          ['F3 (OSNAP)', 'Enganche exacto a puntos geométricos', 'Unir tuberías sin huecos microscópicos'],
          ['F8 (ORTHO)', 'Restringe trazos a 90° exactos', 'Dibujar bodegas, camas y cajetines rectos']
        ]
      },
      formulas: [
        { label: 'Conversión Polar → Cartesiana', expression: 'ΔX = d · cos(θ)   |   ΔY = d · sin(θ)', note: 'Permite verificar coordenadas finales de cualquier tramo inclinado.' },
        { label: 'Distancia entre dos puntos', expression: 'd = √((X₂ − X₁)² + (Y₂ − Y₁)²)', note: 'Fórmula interna que usa CAD para el comando DIST (DI).' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Traza un rectángulo de vivero de 20 m de ancho por 12 m de alto iniciando en el origen (0,0) usando coordenadas relativas.',
          steps: [
            'Ejecuta comando LINE (L) y escribe primer punto: 0,0 + Enter.',
            'Base hacia la derecha (Este): @20,0 + Enter (llega a 20,0).',
            'Lado derecho hacia arriba (Norte): @0,12 + Enter (llega a 20,12).',
            'Lado superior hacia la izquierda (Oeste): @-20,0 + Enter (llega a 0,12).',
            'Cierra exactamente en el origen escribiendo C (Close) + Enter.'
          ],
          answer: 'Secuencia: 0,0 → @20,0 → @0,12 → @-20,0 → C (Área = 240 m²)'
        },
        {
          level: 'Intermedio',
          problem: 'Desde el vértice (10, 10) trazas un lindero polar @50<36.87° (recuerda cos 36.87° = 0.8 y sin 36.87° = 0.6). ¿En qué coordenadas absolutas cae el siguiente mojón?',
          steps: [
            'Calcula ΔX = 50 × cos(36.87°) = 50 × 0.8 = +40 m.',
            'Calcula ΔY = 50 × sin(36.87°) = 50 × 0.6 = +30 m.',
            'Suma al punto inicial: X₂ = 10 + 40 = 50; Y₂ = 10 + 30 = 40.'
          ],
          answer: 'Vértice final en (50, 40) — triángulo pitagórico 30-40-50'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Tienes una línea de conducción de riego y necesitas conectar una tubería lateral exactamente a la mitad de su tramo formando 90°. ¿Qué dos modos de OSNAP necesitas?',
          steps: [
            'Activa OSNAP (F3) verificando que estén marcados Midpoint (Punto medio) y Perpendicular.',
            'Inicia el comando LINE, acerca el cursor al centro de la tubería principal hasta ver el triángulo de Midpoint y haz clic.',
            'Activa ORTHO (F8) o busca el ícono de Perpendicular hacia la línea paralela del lote.'
          ],
          answer: 'OSNAP Midpoint (punto medio exacto) + ORTHO / Perpendicular'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Olvidar el símbolo "@" en la entrada por línea de comandos clásica (escribir 20,0 en vez de @20,0).',
          correction: 'Sin "@", en entrada clásica CAD interpreta (20,0) absoluto desde el origen en vez de avanzar 20 m desde el último vértice.'
        },
        {
          mistake: 'Dejar encendidos TODOS los 14 modos de OSNAP (especialmente Nearest / Cercano).',
          correction: 'Nearest engancha en puntos imprecisos; mantén activos solo Endpoint, Midpoint, Center, Intersection y Perpendicular.'
        }
      ],
      agronomyConnection:
        'El manejo exacto de coordenadas X, Y y ángulos es el mismo lenguaje que usarás en Topografía, estaciones totales, receptores GPS y mapas SIG.',
      masteryChecklist: [
        'Configuro unidades en metros y utilizo zoom/pan y selecciones azul vs. verde con agilidad.',
        'Trazo figuras cerradas exactas usando coordenadas absolutas, relativas y polares.',
        'Uso OSNAP (F3), ORTHO (F8) y Close (C) para evitar huecos en mis planos.'
      ],
      practiceChecks: [
        {
          id: 'cad-m2-c1',
          question: 'Si estás en el punto (15, 20) y escribes la coordenada relativa @-5,10, ¿en qué punto absoluto queda el cursor?',
          options: ['(20, 10)', '(10, 10)', '(−5, 10)', '(10, 30)'],
          correctIndex: 3,
          explanation: 'Sumamos el desplazamiento relativo al punto actual: X = 15 + (−5) = 10; Y = 20 + 10 = 30.'
        },
        {
          id: 'cad-m2-c2',
          question: '¿Qué tecla de función activa o desactiva el enganche preciso a puntos finales, medios e intersecciones (OSNAP)?',
          options: ['F12', 'F1', 'F3', 'F8'],
          correctIndex: 2,
          explanation: 'F3 controla OSNAP (Referencia a objetos); F8 controla el modo ortogonal ORTHO.'
        }
      ]
    },
    {
      id: 'cad-m3',
      number: 3,
      level: 'Fundamentos',
      readingTime: '22 min',
      accentHue: '#2b596e',
      title: 'Comandos de Dibujo 2D y Edición Profesional (PLINE, OFFSET, TRIM, ARRAY)',
      subtitle: 'Pasa de dibujar línea por línea a modelar parcelas, caminos, surcos y redes de riego en minutos.',
      objectives: [
        'Distinguir cuándo usar LINE (líneas sueltas) frente a PLINE (polilínea unificada para polígonos y áreas).',
        'Dominar los comandos de modificación más productivos: OFFSET (desfase), TRIM (recortar), EXTEND, FILLET, MIRROR y COPY.',
        'Utilizar ARRAY (matriz rectangular y polar) para distribuir plantas, postes de invernadero y aspersores en segundos.'
      ],
      fieldHook:
        'Un estudiante principiante dibuja 80 surcos o 200 árboles de aguacate uno por uno tardando dos horas; un ingeniero que domina OFFSET y ARRAY dibuja exactamente los mismos 200 árboles con espaciamiento real de 6 × 6 metros en 15 segundos y con cero errores.',
      keyTerms: [
        { term: 'Polilínea (PLINE / PL)', definition: 'Objeto único continuo compuesto por segmentos rectos y/o arcos; permite consultar perímetro y área cerrada instantáneamente.' },
        { term: 'OFFSET (Desfase / O)', definition: 'Crea copias paralelas a una distancia exacta (ideal para muros, anchos de camino, camas de siembra y franjas de protección).' },
        { term: 'TRIM (Recortar / TR) y EXTEND (EX)', definition: 'TRIM elimina sobrantes a partir de aristas de corte; EXTEND alarga líneas hasta tocar un límite exacto.' },
        { term: 'ARRAY (Matriz / AR)', definition: 'Multiplica un objeto automáticamente en filas y columnas (rectangular) o alrededor de un centro (polar).' }
      ],
      sections: [
        {
          heading: '1. Entidades de dibujo 2D: por qué PLINE es la mejor amiga del agrónomo',
          paragraphs: [
            'Aunque LINE (L) es útil para ejes y auxiliares, una parcela dibujada con LINE son 6 segmentos sueltos que no reportan su área en un solo clic. En cambio, si trazas el lindero con PLINE (PL) y cierras con C, obtienes una polilínea cerrada única: basta seleccionarla y abrir Propiedades (Ctrl+1) o ejecutar LIST (LI) para conocer su área exacta en m² y su perímetro en metros.',
            'Junto a PLINE domina RECTANGLE (REC, ingresando dimensiones @ancho,alto), CIRCLE (C, por radio o diámetro — clave para círculos de alcance de aspersores y copas de árboles), ARC (A) y POLYGON (POL).'
          ],
          highlight: 'Truco profesional: Si ya dibujaste un contorno con líneas sueltas (LINE), únelas todas en una sola polilínea cerrada usando el comando JOIN (J) o PEDIT.'
        },
        {
          heading: '2. Modificación veloz: OFFSET, TRIM, FILLET y MIRROR',
          paragraphs: [
            'En CAD profesional pasas 30 % del tiempo dibujando y 70 % modificando. OFFSET (O) duplica un lindero hacia adentro 3 metros para crear un camino perimetral o una pared de 0.15 m de grosor en una bodega. TRIM (TR) limpia las esquinas que se cruzan y EXTEND (EX) prolonga una tubería hasta empatar con la línea matriz.',
            'FILLET (F) une dos líneas en esquina: si estableces Radio = 0 (R → 0), limpia esquinas a 90° perfectas; si pones Radio = 4 m, dibuja el radio de giro suave para un tractor en un camino rural! MIRROR (MI) refleja mitades simétricas (como un invernadero de dos naves) y ROTATE (RO) orienta bloques al rumbo exacto.'
          ]
        },
        {
          heading: '3. ARRAY (Matriz): plantaciones, pilones y riego en segundos',
          paragraphs: [
            'Con ARRAY Rectangular (AR) eliges el bloque de un árbol o poste, defines el número de columnas, el número de filas y la distancia real entre centros (por ejemplo, marco real de café 2.0 m × 1.0 m o aguacate 7.0 m × 7.0 m). El programa genera toda la cuadrícula exacta y calcula el conteo total al instante.'
          ]
        }
      ],
      referenceTable: {
        title: 'Atajos de teclado esenciales (Alias en inglés / español) en CAD',
        headers: ['Comando', 'Alias (EN / ES)', 'Función principal', 'Aplicación directa en agronomía'],
        rows: [
          ['PLINE', 'PL / POL', 'Polilínea continua unificada', 'Perímetros de finca, lotes y canales'],
          ['OFFSET', 'O / EQ', 'Copia paralela a distancia fija', 'Ancho de caminos (4 m), muros y camas'],
          ['TRIM', 'TR / RR', 'Recortar sobrantes en cruces', 'Limpiar intersecciones de tuberías y muros'],
          ['FILLET', 'F / MP', 'Empalme recto (R=0) o curvo', 'Esquinas de bodegas y curvas para tractor'],
          ['ARRAY', 'AR / MA', 'Matriz rectangular o polar', 'Marcos de plantación y postes de invernadero'],
          ['MIRROR', 'MI / SI', 'Copia en espejo simétrica', 'Naves gemelas de invernaderos y galeras']
        ]
      },
      formulas: [
        { label: 'Marco real en ARRAY Rectangular', expression: 'Total plantas = Columnas × Filas  |  Área útil = (Col·dx) × (Fil·dy)', note: 'Verifica siempre el retiro perimetral (OFFSET) antes de distribuir plantas.' },
        { label: 'Traslape de aspersores (CIRCLE)', expression: 'Espaciamiento óptimo ≈ 50 % – 60 % del diámetro mojado', note: 'Dibuja círculos de alcance con CIRCLE para comprobar visualmente cobertura uniforme.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Dibuja una bodega agrícola exterior de 12 m × 8 m con muros de 0.20 m de espesor usando solo 2 comandos.',
          steps: [
            'Ejecuta RECTANGLE (REC), clic en 0,0 y escribe @12,8 + Enter.',
            'Ejecuta OFFSET (O), escribe distancia 0.20 + Enter.',
            'Selecciona el rectángulo y haz clic hacia el INTERIOR.'
          ],
          answer: 'Bodega completa con muros dobles de 0.20 m en 2 comandos (REC + OFFSET)'
        },
        {
          level: 'Intermedio',
          problem: 'Tienes una parcela rectangular de 40 m × 30 m y deseas trazar un camino perimetral interno de 3 m de ancho y luego distribuir árboles de cítricos a 5 m × 5 m en el área útil.',
          steps: [
            'Dibuja el lindero con REC (@40,30).',
            'Aplica OFFSET de 3 m hacia el interior: el área productiva queda de 34 m × 24 m.',
            'Dibuja un círculo de copa (r = 1.8 m) en la primera posición (a 2.5 m del borde interno).',
            'Aplica ARRAY Rectangular: 6 columnas (dx = 5 m → ocupa 25 m + márgenes) × 4 filas (dy = 5 m) = 24 árboles exactos.'
          ],
          answer: 'Contorno con camino de 3 m + matriz ordenada de cítricos a 5×5 m'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Trazar linderos con LINE y luego intentar leer el área seleccionando un borde.',
          correction: 'Usa PLINE cerrada (o une tus líneas con JOIN) para obtener el área y perímetro automáticos.'
        },
        {
          mistake: 'Explotar (EXPLODE) una matriz ARRAY o bloque sin necesidad.',
          correction: 'Mantén los ARRAY asociativos para poder cambiar el espaciamiento (ej. de 5 m a 6 m) en un solo clic.'
        }
      ],
      agronomyConnection:
        'Acelera el diseño de plantaciones frutales, camas hortícolas, traslape de aspersores y estructuras rurales simétricas.',
      masteryChecklist: [
        'Dibujo polígonos cerrados con PLINE (o JOIN) para medir área y perímetro al instante.',
        'Combino OFFSET, TRIM, EXTEND y FILLET para limpiar muros, caminos y tuberías.',
        'Distribuyo cultivos y postes mediante ARRAY Rectangular con distancias reales.'
      ],
      practiceChecks: [
        {
          id: 'cad-m3-c1',
          question: '¿Qué comando te permite crear muros paralelos de 0.15 m de grosor o un camino interno de 4 m alrededor de un lindero en un solo paso?',
          options: ['TRIM (Recortar)', 'OFFSET (Desfase)', 'MIRROR (Espejo)', 'ROTATE (Girar)'],
          correctIndex: 1,
          explanation: 'OFFSET genera copias paralelas exactas hacia el interior o exterior a la distancia especificada.'
        },
        {
          id: 'cad-m3-c2',
          question: '¿Qué ventaja clave ofrece dibujar el perímetro de una finca con PLINE cerrada en lugar de usar segmentos sueltos de LINE?',
          options: [
            'Forma un único objeto cerrado que reporta su área y perímetro exactos automáticamente',
            'Solo funciona en 3D',
            'Evita tener que usar unidades métricas',
            'Ocupa menos colores en pantalla'
          ],
          correctIndex: 0,
          explanation: 'Una polilínea cerrada es una sola entidad geométrica lista para cálculo de área, sombreado (HATCH) y exportación a SIG.'
        }
      ]
    },
    {
      id: 'cad-m4',
      number: 4,
      level: 'Intermedio',
      readingTime: '20 min',
      accentHue: '#38466e',
      title: 'Gestión de Capas (Layers), Tipos de Línea, Bloques y Plantillas',
      subtitle: 'La diferencia entre un dibujo desordenado y un plano profesional listo para ingeniería y construcción.',
      objectives: [
        'Organizar un plano agronómico en capas lógicas con colores, tipos de línea y grosores normalizados (ByLayer).',
        'Crear, insertar y reutilizar Bloques (BLOCK/INSERT) de símbolos agrícolas (norte, válvulas, árboles, goteros).',
        'Guardar una plantilla estándar (.DWT) con capas, estilos de texto y cajetín listos para futuros proyectos.'
      ],
      fieldHook:
        'Si dibujas los linderos, las curvas a nivel, las tuberías de riego, las cotas y las bodegas todo junto en la capa "0", cuando el agricultor te pida imprimir "solo el plano de tuberías sin curvas a nivel" tendrás que borrar medio dibujo. Con Capas (Layers) apagas una capa con un clic.',
      keyTerms: [
        { term: 'Capa (Layer / LA)', definition: 'Lámina transparente virtual que agrupa objetos de una misma categoría (ej. RIEGO_PRINCIPAL) controlando su color, grosor y visibilidad.' },
        { term: 'Propiedad ByLayer (PorCapa)', definition: 'Regla de oro CAD: color, tipo de línea y grosor de cada objeto deben heredar la configuración de su capa, no asignarse manualmente.' },
        { term: 'Bloque (BLOCK / B)', definition: 'Símbolo reutilizable (ej. válvula de paso, flecha Norte, árbol) que al editarse una vez se actualiza automáticamente en todo el plano.' },
        { term: 'Plantilla (.DWT)', definition: 'Archivo maestro preconfigurado con unidades en metros, capas estándar, cajetín y estilos de cota listos para empezar cada plano nuevo.' }
      ],
      sections: [
        {
          heading: '1. Estructura profesional de Capas para planos de Agronomía',
          paragraphs: [
            'Nunca dibujes el proyecto final en la capa "0" (esa capa se reserva para crear bloques neutros). Crea desde el inicio capas con prefijos claros en mayúsculas: AGRO-LINDERO (trazo grueso 0.50 mm, continuo), AGRO-CURVAS-NIVEL (fino 0.13 mm, gris/café suave), AGRO-RIEGO-MATRIZ (0.35 mm, azul), AGRO-RIEGO-LATERAL (0.18 mm, cian discontinuo), AGRO-CAMINOS (0.25 mm), AGRO-ESTRUCTURAS (0.30 mm), AGRO-COTAS y AGRO-TEXTOS (0.18 mm).',
            'Asegúrate de que el panel de propiedades muestre SIEMPRE "ByLayer" (PorCapa) en color, tipo de línea y grosor. Así, si cambias el grosor de la capa de riego, toda la red se actualiza coherentemente.'
          ],
          highlight: 'Jerarquía visual en impresión: Linderos y muros gruesos (0.40–0.50 mm), tuberías y cultivos medios (0.25–0.30 mm), curvas a nivel, sombreados y cotas finos (0.13–0.18 mm).'
        },
        {
          heading: '2. Tipos de línea (LINETYPE) y Sombreados (HATCH)',
          paragraphs: [
            'Los distintos tipos de línea comunican información sin saturar de texto: línea continua para linderos y tuberías superficiales; línea discontinua (DASHED) para tuberías enterradas o proyecciones; línea punto-raya (CENTER) para ejes de canales y simetría de invernaderos. Si una línea discontinua se ve continua, ajusta su escala con LTSCALE.',
            'El comando HATCH (H) rellena áreas cerradas con patrones técnicos: pasto/cultivo, grava, concreto, agua en reservorios o diferenciación por lote de cultivo.'
          ]
        },
        {
          heading: '3. Bloques reutilizables y bibliotecas agrícolas',
          paragraphs: [
            'Cualquier símbolo que se repita más de dos veces (válvulas, filtros, árboles, bombas, flecha de Norte, aspersores) debe convertirse en un BLOQUE (comando B) dibujado en la capa 0 con un punto base lógico (ej. el centro del tronco o el eje de la válvula). Si luego necesitas cambiar el símbolo de 50 válvulas, editas el bloque una sola vez con BEDIT y las 50 cambian al instante.'
          ]
        }
      ],
      referenceTable: {
        title: 'Estándar sugerido de Capas (Layers) para planos de finca',
        headers: ['Nombre de Capa', 'Color pantalla', 'Tipo de línea', 'Grosor impresión'],
        rows: [
          ['01-LINDERO-FINCA', 'Rojo / Negro', 'Continua', '0.50 mm (principal)'],
          ['02-LOTES-CULTIVO', 'Verde', 'Continua', '0.30 mm'],
          ['03-CURVAS-NIVEL', 'Gris / Marrón', 'Continua o Dash', '0.13 mm (fondo suave)'],
          ['04-RIEGO-MATRIZ', 'Azul', 'Continua', '0.35 mm'],
          ['05-RIEGO-LATERAL', 'Cian', 'DASHED (trazos)', '0.18 mm'],
          ['06-ESTRUCTURAS', 'Amarillo / Blanco', 'Continua', '0.30 mm'],
          ['07-COTAS-TEXTOS', 'Magenta / Blanco', 'Continua', '0.18 mm']
        ]
      },
      formulas: [
        { label: 'Control de capas (LA)', expression: 'On/Off (Foco) = oculta visualmente  |  Freeze (Sol) = excluye de cálculo  |  Lock (Candado) = protege contra borrado', note: 'Bloquea con candado la capa de linderos o curvas a nivel mientras trazas tuberías encima.' },
        { label: 'Regla de Bloques Inteligentes', expression: 'Dibujar geometría en Capa 0 + Propiedades ByLayer → Insertar en cualquier capa destino', note: 'Un bloque creado en Capa 0 adopta automáticamente el color de la capa donde lo insertes.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Cargaste una línea discontinua (DASHED) para una tubería enterrada de 100 m, pero en pantalla se sigue viendo como una línea continua sólida. ¿Cómo lo corriges?',
          steps: [
            'Verifica que la capa tenga asignado el Linetype DASHED y que el objeto esté en ByLayer.',
            'Como dibujas en metros (escala de finca), los guiones por defecto son muy pequeños.',
            'Ejecuta el comando LTSCALE (Factor de escala de tipo de línea) y prueba aumentarlo (por ejemplo de 1 a 10 o 20) hasta que los trazos se distingan limpiamente.'
          ],
          answer: 'Ajustar LTSCALE (o la escala de tipo de línea del objeto) acorde a unidades en metros'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Trabajas sobre un plano topográfico con 120 curvas a nivel y temes borrar o mover alguna curva por accidente mientras diseñas la red de riego. ¿Qué herramienta de capa usas?',
          steps: [
            'Abre el Administrador de Capas (comando LA).',
            'Ubica la capa 03-CURVAS-NIVEL y haz clic en el ícono del CANDADO (Lock).',
            'Las curvas siguen visibles como referencia de pendiente, pero quedan completamente protegidas contra ediciones o borrado accidental.'
          ],
          answer: 'Activar Lock (Candado) en la capa de curvas a nivel'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Dibujar todo el plano en la Capa 0 cambiando colores a mano objeto por objeto.',
          correction: 'Crea capas temáticas y deja los objetos siempre en ByLayer; te ahorrará horas en entregas y correcciones.'
        },
        {
          mistake: 'Usar el mismo grosor de línea (ej. 0.35 mm) para linderos, sombreados y curvas a nivel.',
          correction: 'Sin jerarquía de grosores el plano impreso se ve como una mancha confusa; respeta finos (0.13–0.18), medios (0.25–0.30) y gruesos (0.40–0.50).'
        }
      ],
      agronomyConnection:
        'La organización por capas es idéntica a la lógica de capas temáticas (shapefiles) que usarás en QGIS / ArcGIS en 4.º Semestre.',
      masteryChecklist: [
        'Organizo cada plano agrícola en capas temáticas con propiedades estrictamente ByLayer.',
        'Bloqueo (Lock) capas de referencia y ajusto LTSCALE para líneas discontinuas.',
        'Creo bloques reutilizables en Capa 0 para válvulas, árboles y símbolos de finca.'
      ],
      practiceChecks: [
        {
          id: 'cad-m4-c1',
          question: '¿En qué capa conviene dibujar la geometría base al crear un Bloque (como una válvula de riego) para que herede el color de la capa donde luego se inserte?',
          options: ['En la capa DEFPOINTS', 'En la capa de cotas', 'En una capa bloqueada con candado', 'En la capa 0 con propiedades ByLayer'],
          correctIndex: 3,
          explanation: 'La Capa 0 tiene el comportamiento especial de transferir los atributos de la capa destino cuando se inserta el bloque.'
        },
        {
          id: 'cad-m4-c2',
          question: '¿Qué opción del Administrador de Capas permite seguir viendo las curvas a nivel como guía pero impide moverlas o borrarlas por accidente?',
          options: ['Apagar (Off)', 'Inutilizar (Freeze)', 'Bloquear (Lock / Candado)', 'Eliminar capa'],
          correctIndex: 2,
          explanation: 'Lock mantiene la capa visible (ligeramente atenuada) pero protegida contra cualquier modificación accidental.'
        }
      ]
    },
    {
      id: 'cad-m5',
      number: 5,
      level: 'Aplicado',
      readingTime: '20 min',
      accentHue: '#6e4e1e',
      title: 'Acotamiento Normalizado, Textos y Cajetín Técnico Agrícola',
      subtitle: 'Cómo documentar medidas, rumbos, leyendas y rótulos para que cualquier constructor o juez entienda tu plano.',
      objectives: [
        'Aplicar los comandos de acotamiento lineal, alineado, angular y radial (DIMLINEAR, DIMALIGNED, DIMANGULAR) sin cruzar cotas.',
        'Configurar estilos de texto y cotas legibles (altura proporcional a la escala o anotativos).',
        'Diseñar un Cajetín Técnico (rotulado) completo con simbología, Norte geográfico, cuadro de áreas y datos legales de la finca.'
      ],
      fieldHook:
        'Un plano sin cotas, sin Norte y sin cajetín es solo un dibujo bonito, NO un documento de ingeniería. Si entregas un plano de invernadero sin medidas claras de altura de cumbrera y distancia entre postes, el albañil tendrá que adivinar y cometerá errores costosos.',
      keyTerms: [
        { term: 'Cota (Dimension)', definition: 'Anotación numérica normalizada compuesta por líneas de extensión, línea de cota, flechas/ticks y valor exacto de la medida.' },
        { term: 'Cota Alineada (DIMALIGNED)', definition: 'Mide la longitud real inclinada de un lindero o diagonal (a diferencia de DIMLINEAR que solo mide proyecciones horizontal o vertical).' },
        { term: 'Cajetín Técnico (Title Block)', definition: 'Cuadro formal en la esquina inferior derecha del plano que identifica proyecto, finca, ubicación, propietario, escala, fecha, autor y número de lámina.' },
        { term: 'Texto Anotativo', definition: 'Propiedad CAD que ajusta automáticamente la altura del texto y cotas según la escala del Viewport para imprimirse siempre a 2.5–3 mm legibles.' }
      ],
      sections: [
        {
          heading: '1. Reglas de oro del acotamiento normalizado',
          paragraphs: [
            'Acotar bien es un arte de claridad: 1) Nunca dupliques la misma medida dos veces; 2) Coloca las cotas SIEMPRE fuera del objeto dibujado, ordenadas en cadenas continuas (DIMCONTINUE) con las cotas parciales cerca del objeto y la cota total por fuera; 3) Evita cruzar líneas de cota entre sí; 4) Para linderos inclinados de una finca usa SIEMPRE DIMALIGNED (DAL), jamás DIMLINEAR (DLI), porque DIMLINEAR daría una medida más corta (solo proyección X o Y)!'
          ],
          highlight: 'Error clásico en planos de fincas: usar DIMLINEAR sobre un lindero inclinado reporta una distancia FALSA menor a la real. Usa siempre DIMALIGNED (DAL) en tramos oblicuos.'
        },
        {
          heading: '2. Altura de texto y legibilidad al imprimir',
          paragraphs: [
            'En un plano impreso el texto estándar de notas y cotas debe medir entre 2.5 mm y 3.0 mm de altura física, y los títulos entre 5 mm y 7 mm. Si no usas escala anotativa, calcula la altura en el Espacio Modelo con la fórmula: Altura_Modelo (m) = Altura_Papel (m) × Denominador_Escala.',
            'Por ejemplo, para imprimir un plano a escala 1:500 y que las letras salgan de 2.5 mm (0.0025 m) en el papel: 0.0025 × 500 = 1.25 metros de altura en Espacio Modelo.'
          ]
        },
        {
          heading: '3. Elementos obligatorios del plano agronómico terminado',
          paragraphs: [
            'Todo plano profesional entregado en la universidad o ante instituciones (MAGA, Registro de la Propiedad, bancos o certificadoras) debe contener seis elementos obligatorios: 1) Marco y Cajetín técnico completo; 2) Flecha de Norte geográfico visible; 3) Escala numérica Y escala gráfica; 4) Simbología / Leyenda que explique cada color y tipo de línea; 5) Cuadro de rumbos, distancias y vértices (o cuadro de áreas por lote); 6) Notas constructivas o técnicas relevantes.'
          ]
        }
      ],
      referenceTable: {
        title: 'Altura de texto en Espacio Modelo (metros) según escala de impresión',
        headers: ['Escala de impresión', 'Texto normal (2.5 mm papel)', 'Subtítulos (4 mm papel)', 'Títulos (6 mm papel)'],
        rows: [
          ['1:100', '0.25 m', '0.40 m', '0.60 m'],
          ['1:250', '0.625 m', '1.00 m', '1.50 m'],
          ['1:500', '1.25 m', '2.00 m', '3.00 m'],
          ['1:1,000', '2.50 m', '4.00 m', '6.00 m'],
          ['1:2,500', '6.25 m', '10.00 m', '15.00 m']
        ]
      },
      formulas: [
        { label: 'Altura de Texto en Espacio Modelo', expression: 'h_modelo (m) = h_papel (m) × Escala', note: 'Para 2.5 mm en papel (0.0025 m) a escala 1:1,000 ⇒ h = 2.50 m.' },
        { label: 'Comandos rápidos de cota', expression: 'DLI (lineal H/V)  |  DAL (alineada real)  |  DAN (angular)  |  DRA (radio)', note: 'Usa DIMSTYLE (D) para definir decimales, tamaño de flecha y separación.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Vas a imprimir el plano de un sistema de riego a escala 1:200 y deseas que los nombres de los lotes tengan 3 mm de altura en el papel impreso. ¿Qué altura en metros asignas al texto en Espacio Modelo?',
          steps: [
            'Convierte 3 mm a metros: 3 ÷ 1,000 = 0.003 m.',
            'Multiplica por el denominador de la escala (200): 0.003 × 200 = 0.60 m.',
            'Configura tu estilo de texto (STYLE) con altura 0.60 unidades.'
          ],
          answer: '0.60 metros en Espacio Modelo'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un lindero de finca mide 50 m reales inclinado a 36.87°. Un estudiante lo acotó con DIMLINEAR horizontal y el plano imprimió "40.00 m". ¿Qué ocurrió y cómo se corrige?',
          steps: [
            'DIMLINEAR (DLI) mide únicamente la proyección horizontal (50 × cos 36.87° = 40 m), lo cual falsifica la longitud real del cerco.',
            'Borra la cota lineal y ejecuta DIMALIGNED (DAL) enganchando ambos vértices con OSNAP Endpoint.',
            'Ahora la cota se alinea paralela al lindero y muestra los 50.00 m reales.'
          ],
          answer: 'Reemplazar DIMLINEAR por DIMALIGNED (DAL) para acotar la distancia inclinada real de 50.00 m'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Sobrescribir a mano el texto numérico de una cota (hacer trampa editando el número en vez de corregir el dibujo).',
          correction: 'JAMÁS edites manualmente el número de una cota: si la medida sale mal, corrige la geometría real del dibujo.'
        },
        {
          mistake: 'Omitir la flecha de Norte y la leyenda de simbología en el plano final.',
          correction: 'Sin Norte es imposible orientar el plano en la finca ni analizar exposición solar de invernaderos.'
        }
      ],
      agronomyConnection:
        'Asegura que tus planos de finca, proyectos de riego y trabajos de tesis cumplan estándares profesionales de entrega técnica.',
      masteryChecklist: [
        'Distingo cuándo aplicar DIMLINEAR y cuándo es obligatorio usar DIMALIGNED.',
        'Calculo la altura exacta de textos y cotas según la escala de impresión.',
        'Incluyo los 6 elementos obligatorios (cajetín, Norte, escalas, simbología, cuadro de áreas y notas).'
      ],
      practiceChecks: [
        {
          id: 'cad-m5-c1',
          question: '¿Qué comando de acotamiento debes usar para medir la longitud real de un lindero inclinado en un plano de finca?',
          options: ['DIMLINEAR (DLI)', 'DIMALIGNED (DAL)', 'DIMRADIUS (DRA)', 'OFFSET (O)'],
          correctIndex: 1,
          explanation: 'DIMALIGNED se alinea paralelamente al segmento inclinado y reporta su longitud real verdadera.'
        },
        {
          id: 'cad-m5-c2',
          question: 'Si imprimes a escala 1:500 y quieres que las etiquetas midan 3 mm (0.003 m) en el papel, ¿qué altura deben tener en Espacio Modelo?',
          options: ['1.50 m', '15.0 m', '0.50 m', '0.15 m'],
          correctIndex: 0,
          explanation: 'h_modelo = 0.003 m × 500 = 1.50 metros.'
        }
      ]
    },
    {
      id: 'cad-m6',
      number: 6,
      level: 'Avanzado',
      readingTime: '22 min',
      accentHue: '#23633c',
      title: 'Planimetría de Fincas: Poligonales, Rumbos, Áreas y Zonificación',
      subtitle: 'De libreta de campo topográfica a un plano completo de poligonal cerrada con lotes productivos y cuadro de áreas.',
      objectives: [
        'Dibujar una poligonal cerrada de finca a partir de coordenadas UTM o de rumbos/azimuts y distancias.',
        'Calcular con precisión el área total y áreas parciales por lote productivo usando PLINE, BOUNDARY y FIELD.',
        'Zonificar una finca integrando uso actual, franjas de protección hídrica, caminos y áreas de cultivo.'
      ],
      fieldHook:
        'Antes de pedir un crédito agrícola, certificar una finca de café o dividir lotes para fertilización diferenciada, necesitas un plano planimétrico exacto que indique cuántas hectáreas ocupa cada cultivo, dónde pasan las quebradas y qué superficie queda en bosque protector.',
      keyTerms: [
        { term: 'Poligonal Cerrada', definition: 'Secuencia de vértices (estaciones/mojones E1, E2, ..., En) unidos por linderos que cierran exactamente en el punto de partida.' },
        { term: 'Azimut vs. Rumbo', definition: 'Azimut es el ángulo medido desde el Norte en sentido horario de 0° a 360°; Rumbo mide de 0° a 90° desde el Norte o Sur hacia el Este u Oeste (ej. N 45° E).' },
        { term: 'Comando BOUNDARY (BO)', definition: 'Crea automáticamente una polilínea cerrada detectando el contorno interno de cualquier lote delimitado por caminos o quebradas.' },
        { term: 'Zonificación de Finca', definition: 'División ordenada del predio en lotes homogéneos (cultivos, bosque, infraestructura, caminos y protección hídrica) con tabla de superficies.' }
      ],
      sections: [
        {
          heading: '1. Dos formas profesionales de dibujar una poligonal en CAD',
          paragraphs: [
            'Método A — Por Coordenadas (X, Y o Este, Norte): es el más preciso y libre de errores angulares. A partir de un archivo de campo o GPS diferencial, ejecutas PLINE e introduces cada par Este,Norte (X,Y) cerrando con C. Incluso puedes copiar la lista desde Excel y pegarla directo en la barra de comandos.',
            'Método B — Por Azimut y Distancia (libreta topográfica): configuras UNITS → Angle Type: Deg/Min/Sec, marcas Clockwise (sentido horario) y en Direction eliges North = 0°. Luego ingresas cada lado con formato polar @distancia<azimut (ej. @65.40<124d30\'00").'
          ]
        },
        {
          heading: '2. Cálculo automático de áreas y verificación de cierre',
          paragraphs: [
            'Cuando divides una finca en 6 lotes mediante caminos internos y una quebrada, el comando BOUNDARY (BO → Pick Points) crea en un clic una polilínea cerrada para cada lote. Al sumar las áreas de todos los lotes + caminos + infraestructura, la suma DEBE igualar al 100 % el área total de la poligonal externa (error de cierre = 0.00 m²).',
            'Puedes insertar Campos Dinámicos (FIELD → Object → Area) para que el texto de área de cada lote se actualice solo si mueves un lindero.'
          ],
          highlight: 'Verificación de oro en zonificación: Suma(Áreas de todos los lotes + caminos + infraestructura + bosque) = Área Total del Polígono Exterior.'
        },
        {
          heading: '3. Cuadro de construcción (rumbos y distancias) y zonificación',
          paragraphs: [
            'Todo plano planimétrico serio incluye un Cuadro de Construcción con columnas: Estación (Est), Punto Observado (PO), Rumbo o Azimut, Distancia (m) y Coordenadas (X, Y) de cada mojón, acompañado de un Cuadro de Uso del Suelo que desglosa m², ha, mz y % de cada zona.'
          ]
        }
      ],
      referenceTable: {
        title: 'Equivalencia rápida entre Azimut (0°–360°) y Rumbo por cuadrante',
        headers: ['Cuadrante', 'Rango de Azimut', 'Conversión a Rumbo', 'Ejemplo'],
        rows: [
          ['I · Noreste (NE)', '0° a 90°', 'N (Az) E', 'Az = 40° → N 40° E'],
          ['II · Sureste (SE)', '90° a 180°', 'S (180° − Az) E', 'Az = 130° → S 50° E'],
          ['III · Suroeste (SO)', '180° a 270°', 'S (Az − 180°) O', 'Az = 215° → S 35° O'],
          ['IV · Noroeste (NO)', '270° a 360°', 'N (360° − Az) O', 'Az = 320° → N 40° O']
        ]
      },
      formulas: [
        { label: 'Área por Coordenadas (Fórmula de Gauss / Shoelace)', expression: 'Área = ½ · | Σ(Xᵢ·Yᵢ₊₁ − Yᵢ·Xᵢ₊₁) |', note: 'Es la ecuación exacta que ejecuta CAD internamente al medir cualquier polígono irregular.' },
        { label: 'Control de Zonificación', expression: '∑ Área_lotes = Área_total_finca  (100.0 %)', note: 'Verifica siempre que no existan solapamientos ni huecos sin asignar entre lotes.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Convierte los siguientes azimuts topográficos a rumbos: a) 145°   b) 250°   c) 310°.',
          steps: [
            'a) 145° está en Cuadrante II (SE): 180° − 145° = 35° ⇒ S 35° E.',
            'b) 250° está en Cuadrante III (SO): 250° − 180° = 70° ⇒ S 70° O.',
            'c) 310° está en Cuadrante IV (NO): 360° − 310° = 50° ⇒ N 50° O.'
          ],
          answer: 'a) S 35° E   |   b) S 70° O   |   c) N 50° O'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Una poligonal de 4 mojones tiene coordenadas (0,0), (80,0), (80,50) y (20,50). Calcula su área exacta en m² y en hectáreas con geometría o fórmula de coordenadas.',
          steps: [
            'Observa que es un trapecio recto: base inferior B = 80 m (de X=0 a 80), base superior b = 60 m (de X=20 a 80), altura h = 50 m.',
            'Área = ((B + b) ÷ 2) × h = ((80 + 60) ÷ 2) × 50 = 70 × 50 = 3,500 m².',
            'En hectáreas: 3,500 ÷ 10,000 = 0.35 ha (≈ 0.50 manzanas).'
          ],
          answer: '3,500 m² = 0.35 hectáreas (≈ 0.50 mz)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Ingresar coordenadas topográficas (Norte, Este) invertidas en CAD como (X, Y).',
          correction: 'En CAD la primera coordenada es siempre X = ESTE y la segunda es Y = NORTE. Invertirlas rota y espejea toda la finca.'
        },
        {
          mistake: 'Dejar la suma de los lotes distinta al área total de la finca por olvidar restar caminos o bodegas.',
          correction: 'Incluye siempre "Caminos e infraestructura" como renglón explícito en el cuadro de uso del suelo para cuadrar el 100 %.'
        }
      ],
      agronomyConnection:
        'Enlaza directamente con Topografía Aplicada (3.º Semestre), SIG (4.º Semestre), Catastro Rural y Planificación de Fincas.',
      masteryChecklist: [
        'Ingreso poligonales cerradas desde coordenadas (Este, Norte) o por Azimut y distancia.',
        'Convierto sin error entre Azimut (0°–360°) y Rumbo en los 4 cuadrantes.',
        'Genero un cuadro de zonificación y áreas que suma exactamente 100 % del predio.'
      ],
      practiceChecks: [
        {
          id: 'cad-m6-c1',
          question: 'Al ingresar coordenadas geográficas/UTM en CAD (X, Y), ¿qué coordenada corresponde siempre al eje X y cuál al eje Y?',
          options: [
            'X = Altitud, Y = Norte',
            'Es indistinto el orden',
            'X = Norte, Y = Este',
            'X = Este, Y = Norte'
          ],
          correctIndex: 3,
          explanation: 'El eje horizontal X siempre corresponde al Este (Easting) y el eje vertical Y corresponde al Norte (Northing).'
        },
        {
          id: 'cad-m6-c2',
          question: '¿A qué rumbo equivale exactamente un azimut topográfico de 210°?',
          options: ['S 60° O', 'S 30° E', 'S 30° O', 'N 30° O'],
          correctIndex: 2,
          explanation: '210° está en el Cuadrante III (Suroeste): 210° − 180° = 30°, por tanto es S 30° O.'
        }
      ]
    },
    {
      id: 'cad-m7',
      number: 7,
      level: 'Profundización',
      readingTime: '22 min',
      accentHue: '#20635e',
      title: 'Diseño CAD de Infraestructura Rural: Invernaderos, Reservorios y Riego',
      subtitle: 'Aplica vistas en planta, elevaciones y secciones transversales para diseñar obras reales en finca.',
      objectives: [
        'Representar correctamente una obra rural mediante sus 3 vistas técnicas esenciales: Planta, Elevación (Alzado) y Corte/Sección.',
        'Trazar en CAD la planta y sección transversal de un invernadero ventilado con distribución de camas y pasillos.',
        'Dibujar el esquema hidráulico de una red de riego por goteo (fuente, cabezal de filtrado, tubería matriz, porta-laterales y laterales).'
      ],
      fieldHook:
        'Construir un reservorio geomembrana o un invernadero de 1,000 m² sin planos de planta y corte transversal garantiza sobrecostos: tubos sobrantes, ventilación insuficiente o taludes que se derrumban. El plano CAD permite cuantificar materiales exactos antes de comprar un solo tubo.',
      keyTerms: [
        { term: 'Vista en Planta', definition: 'Proyección horizontal vista desde arriba (como un corte a 1.20 m de altura) que muestra distribución de camas, pasillos, puertas y tuberías.' },
        { term: 'Corte o Sección Transversal', definition: 'Corte vertical imaginario a través de la obra que revela alturas, pendientes de techo, profundidad de canales o taludes de un reservorio.' },
        { term: 'Talud de Reservorio (z:1)', definition: 'Inclinación segura de las paredes excavadas de un estanque (ej. talud 1.5:1 significa 1.5 m horizontales por cada 1 m de profundidad).' },
        { term: 'Cabezal de Riego', definition: 'Conjunto inicial del sistema (bomba, filtro de arena/anillos, inyector Venturi, manómetros y válvula de aire) simbolizado en el plano hidráulico.' }
      ],
      sections: [
        {
          heading: '1. Planta, Elevación y Corte: las 3 vistas que cuentan toda la historia',
          paragraphs: [
            'Una vista en Planta muestra el largo, el ancho y la distribución espacial, pero NO muestra alturas ni profundidades. Para construir un invernadero o un canal necesitas además una Elevación (vista frontal o lateral exterior) y un Corte Transversal (que muestra altura a la canaleta —ej. 3.5 m—, altura a la cumbrera —ej. 5.2 m—, abertura cenital y profundidad de cimentación de columnas).'
          ]
        },
        {
          heading: '2. Diseño de invernadero agrícola y camas de cultivo en CAD',
          paragraphs: [
            'En un módulo estándar de invernadero de 18 m de ancho (2 naves de 9 m) × 30 m de largo (540 m²): traza la retícula de columnas cada 3 m a lo largo con ARRAY, define un pasillo central de 1.5 m para carretillas, camas de cultivo de 1.0 m de ancho y pasillos entre camas de 0.60 m. Incluye siempre el sentido de orientación Norte-Sur de las camas para uniformizar la radiación solar y el drenaje perimetral exterior.'
          ]
        },
        {
          heading: '3. Esquema CAD de redes de riego por goteo y reservorios',
          paragraphs: [
            'Al diseñar un plano de riego separa las capas hidráulicas por jerarquía: 1) Fuente de agua / Reservorio (mostrando borde superior, fondo y talud 1.5:1 en planta y corte); 2) Cabezal de bombeo y filtrado (bloques normalizados); 3) Tubería principal o matriz (diámetro mayor, trazo grueso); 4) Submatrices / porta-laterales con válvulas por sector de riego; 5) Laterales de goteo paralelos a las camas (trazo fino).',
            'Gracias al comando DATAEXTRACTION o a la medición directa de polilíneas, obtienes los metros exactos de tubería PVC de 2", 1.5" y cinta de goteo para tu presupuesto.'
          ],
          highlight: 'Regla hidráulica en planos de riego: Coloca SIEMPRE los laterales de goteo siguiendo las curvas a nivel (o con pendiente suave a favor) y las submatrices perpendiculares para lograr máxima uniformidad de presión.'
        }
      ],
      referenceTable: {
        title: 'Dimensiones de referencia habituales en infraestructura rural',
        headers: ['Obra / Elemento', 'Dimensión típica', 'Vista clave en CAD', 'Detalle crítico a acotar'],
        rows: [
          ['Cama hortícola + pasillo', '1.0 m cama / 0.5–0.6 m pasillo', 'Planta y Corte', 'Ancho útil y drenaje lateral'],
          ['Invernadero tropical', 'Alto canaleta 3.5–4.0 m; cumbrera 5.5 m', 'Elevación y Corte', 'Ventana cenital y espaciado de arcos'],
          ['Reservorio excavado', 'Prof. 2.5–3.5 m; talud 1.5:1 o 2:1', 'Planta y Corte', 'Corona, fondo, talud y borde libre (0.5 m)'],
          ['Camino interno de finca', 'Ancho 3.5–4.5 m; radio giro ≥ 6 m', 'Planta', 'Cunetas laterales y radios de curva']
        ]
      },
      formulas: [
        { label: 'Volumen de Reservorio Troncopiramidal', expression: 'V = (h / 3) · (A_sup + A_inf + √(A_sup · A_inf))', note: 'Donde h es la profundidad útil de agua, A_sup el espejo de agua y A_inf el área del fondo.' },
        { label: 'Ancho de base superior con talud z:1', expression: 'L_sup = L_inf + 2 · (z · H)', note: 'Si el fondo mide 10 m, profundidad H = 3 m y talud 1.5:1 ⇒ L_sup = 10 + 2(4.5) = 19 m.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Diseñas un reservorio cuadrado con fondo de 10 m × 10 m, profundidad total de 2 m y talud 1.5:1. ¿Cuánto mide el borde superior cuadrado en tu vista en planta CAD?',
          steps: [
            'Por cada 1 m de profundidad el talud se abre 1.5 m hacia cada lado: proyección horizontal = 1.5 × 2 m = 3 m por lado.',
            'Suma ambos lados al fondo: L_sup = 10 + 3 + 3 = 16 m.',
            'En Planta CAD dibujas un cuadrado exterior de 16 × 16 m y un OFFSET interior de 3 m (cuadrado del fondo de 10 × 10 m), uniendo las 4 diagonales de las esquinas.'
          ],
          answer: 'Borde superior de 16 m × 16 m (OFFSET interior de 3 m hacia el fondo de 10 × 10 m)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En un invernadero de 12 m de ancho interior deseas colocar camas de 1.0 m de ancho con pasillos de 0.60 m (y un pasillo perimetral de 0.60 m a cada lado). ¿Cuántas camas exactas caben?',
          steps: [
            'Plantea la suma: n camas de 1.0 m + (n + 1) pasillos de 0.60 m ≤ 12.0 m.',
            'Simplifica: 1.0n + 0.60n + 0.60 ≤ 12.0 ⇒ 1.60n ≤ 11.40.',
            'Divide: n ≤ 11.40 ÷ 1.60 = 7.125 ⇒ caben exactamente 7 camas completas (ocupando 7(1.0) + 8(0.60) = 11.80 m, dejando 0.10 m extra por borde).'
          ],
          answer: '7 camas de 1.0 m y 8 pasillos de 0.60 m (11.80 m totales dentro de los 12 m)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Dibujar un reservorio excavado con paredes verticales (90°) en suelo natural sin revestimiento rígido.',
          correction: 'Las paredes verticales en tierra colapsan; representa siempre taludes estables (1.5:1 a 2:1) en planta y corte.'
        },
        {
          mistake: 'Entregar solo la vista en planta de un invernadero sin corte transversal de alturas y ventilación.',
          correction: 'Sin corte transversal el constructor no conoce alturas de postes, pendiente del techo ni abertura cenital.'
        }
      ],
      agronomyConnection:
        'Prepara tus planos ejecutivos para Hidráulica (5.º), Producción de Hortalizas (6.º) y Sistemas de Riego y Drenajes (7.º Semestre).',
      masteryChecklist: [
        'Complemento toda vista en Planta con su Corte Transversal acotado en alturas y profundidades.',
        'Calculo el ancho superior de reservorios y canales a partir de su profundidad y talud z:1.',
        'Trazo redes de riego separadas por capas (matriz, porta-laterales, laterales y cabezal).'
      ],
      practiceChecks: [
        {
          id: 'cad-m7-c1',
          question: 'Un reservorio tiene fondo de 8 m de ancho, profundidad de 2 m y talud 2:1. ¿Cuánto mide el ancho del borde superior en el plano en planta?',
          options: ['12 metros', '16 metros', '20 metros', '10 metros'],
          correctIndex: 1,
          explanation: 'Cada talud abre 2 × 2 m = 4 m a cada lado: L_sup = 8 + 4 + 4 = 16 metros.'
        },
        {
          id: 'cad-m7-c2',
          question: '¿Qué vista técnica es indispensable para mostrar la altura de cumbrera, abertura cenital y profundidad de cimientos de un invernadero?',
          options: ['El corte o sección transversal', 'Solo el cuadro de rumbos', 'El sombreado HATCH', 'Únicamente la vista en planta'],
          correctIndex: 0,
          explanation: 'El corte transversal revela todas las dimensiones verticales, pendientes de techo y cimentaciones.'
        }
      ]
    },
    {
      id: 'cad-m8',
      number: 8,
      level: 'Dominio',
      readingTime: '22 min',
      accentHue: '#2b476e',
      title: 'Espacio Papel (Layout), Ploteo Exacto a PDF y Enlace CAD–SIG',
      subtitle: 'Domina Viewports a escala exacta, tablas de plumillas (.CTB), exportación limpia a PDF e intercambio con GPS y QGIS.',
      objectives: [
        'Configurar láminas profesionales en Espacio Papel (Layout) creando Ventanas Gráficas (MVIEW) a escalas exactas.',
        'Aplicar la fórmula de escala de Viewport (1000 / Escala XP cuando el modelo está en metros y el papel en milímetros).',
        'Exportar planos vectoriales nítidos a PDF con grosores correctos (.CTB) e intercambiar archivos DXF/DWG con GPS y QGIS.'
      ],
      fieldHook:
        'Un error clásico al imprimir desde el Espacio Modelo es marcar "Fit to Paper" (Ajustar a papel): tu plano sale en una escala fantasma como 1:437.8 donde ningún escalímetro funciona. El Espacio Papel (Layout) garantiza escalas exactas certificables y entrega profesional en PDF.',
      keyTerms: [
        { term: 'Espacio Papel (Layout)', definition: 'Hoja virtual a tamaño físico real en milímetros (ej. A1 = 841 × 594 mm) donde colocas tu cajetín y ventanas hacia el modelo.' },
        { term: 'Viewport (Ventana Gráfica · MV)', definition: 'Ventana rectangular dentro del Layout que muestra el dibujo del Espacio Modelo a una escala exacta elegida (ej. 1:500).' },
        { term: 'Tabla de Plumillas (.CTB)', definition: 'Perfil de impresión que traduce cada color de capa en un grosor de línea y color real (ej. negro o escala de grises) al exportar a PDF.' },
        { term: 'Formato DXF', definition: 'Formato universal de intercambio CAD (Drawing Exchange Format) compatible con AutoCAD, LibreCAD, QGIS, ArcGIS y receptores GPS.' }
      ],
      sections: [
        {
          heading: '1. El flujo profesional: Modelo (1:1 en m) → Layout (en mm)',
          paragraphs: [
            'En la pestaña Layout, haz clic derecho → Page Setup Manager → selecciona impresora "DWG To PDF.pc3", formato ISO Full Bleed A1 (841 × 594 mm) o A3 (420 × 297 mm), escala de ploteo SIEMPRE en 1:1 (1 mm = 1 unidad). Dibuja tu marco y cajetín directamente en el Layout en milímetros.',
            'Luego ejecuta MVIEW (MV) para abrir la ventana gráfica. Entra con doble clic dentro del Viewport, centra tu finca y aplica la escala exacta usando ZOOM → 1000/EscalaXP (por ejemplo, para escala 1:500 escribes Z → Enter → 1000/500XP → Enter, lo que equivale a 2XP). Por último, BLOQUEA el Viewport (Display Locked = Yes) para que mover la rueda del ratón no arruine tu escala.'
          ],
          highlight: 'Fórmula sagrada de Viewport (Modelo en metros, Papel en mm): Factor XP = 1000 ÷ Escala. Ejemplos: 1:100 → 10XP; 1:250 → 4XP; 1:500 → 2XP; 1:1000 → 1XP.'
        },
        {
          heading: '2. Plumillas (.CTB), vista previa y ploteo limpio a PDF',
          paragraphs: [
            'Si imprimes con la tabla "monochrome.ctb", todas las capas salen en negro nítido respetando el grosor (Lineweight) asignado a cada capa —ideal para planos técnicos oficiales. Si necesitas distinguir tuberías azules y áreas verdes sobre curvas grises, usa un perfil personalizado manteniendo los textos y linderos en negro de alto contraste.',
            'Haz SIEMPRE Vista Previa (Preview) antes de guardar el PDF: revisa que no haya textos cortados, que los bordes del Viewport estén en una capa "NO-PRINT" (sin impresión) y que la escala gráfica coincida con la numérica.'
          ]
        },
        {
          heading: '3. Puente CAD ↔ GPS y Sistemas de Información Geográfica (QGIS)',
          paragraphs: [
            'En la agronomía moderna CAD y SIG trabajan juntos. Si tu plano fue trazado en coordenadas reales UTM (ej. WGS84 Zona 15N o GTM para Guatemala), puedes guardarlo como archivo .DXF e importarlo directamente en QGIS sobre imágenes satelitales para verificar linderos, pendientes y mapas NDVI.',
            'A la inversa, puedes exportar curvas a nivel o linderos desde QGIS a .DXF para diseñar encima la ingeniería detallada de canales, reservorios e invernaderos en CAD.'
          ]
        }
      ],
      referenceTable: {
        title: 'Tabla maestra de factores XP en Layout (Modelo en metros, Layout en mm)',
        headers: ['Escala deseada', 'Cálculo 1000 / Escala', 'Comando exacto en Viewport', 'Equivalencia impresa'],
        rows: [
          ['1:50', '1000 / 50', 'Z → 20XP', '2 cm papel = 1 m real'],
          ['1:100', '1000 / 100', 'Z → 10XP', '1 cm papel = 1 m real'],
          ['1:200', '1000 / 200', 'Z → 5XP', '1 cm papel = 2 m real'],
          ['1:250', '1000 / 250', 'Z → 4XP', '1 cm papel = 2.5 m real'],
          ['1:500', '1000 / 500', 'Z → 2XP', '1 cm papel = 5 m real'],
          ['1:1,000', '1000 / 1000', 'Z → 1XP', '1 cm papel = 10 m real']
        ]
      },
      formulas: [
        { label: 'Escala de Viewport (m → mm)', expression: 'Factor XP = 1000 ÷ Denominador_Escala', note: 'Únicamente cuando el Espacio Modelo está en metros y la hoja Layout en milímetros.' },
        { label: 'Capa sin impresión para marcos', expression: 'Capa VIEWPORTS → Icono Impresora desactivado (No Plot)', note: 'Evita que aparezca un recuadro negro molesto alrededor de tu ventana gráfica en el PDF.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Dibujaste una finca en metros en el Espacio Modelo y tu Layout A1 está en milímetros. ¿Qué factor XP ingresas en el Viewport para imprimir exactamente a escala 1:250?',
          steps: [
            'Aplica la fórmula: Factor XP = 1000 ÷ Escala.',
            'Sustituye Escala = 250: 1000 ÷ 250 = 4.',
            'Dentro del Viewport escribe Z + Enter → 4XP + Enter, y bloquea el Viewport (Lock = Yes).'
          ],
          answer: '4XP (Z → 4XP) con Viewport bloqueado'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Al imprimir tu plano en PDF la escala numérica dice "1:500", pero al medir con regla una pared de 10 m mide solo 1.7 cm en lugar de 2.0 cm. ¿Qué error ocurrió al plotear?',
          steps: [
            'En 1:500 una pared de 10 m debe medir exactamente 2.0 cm (10 ÷ 5).',
            'El error ocurrió porque en la ventana de Plot quedó marcada la casilla "Fit to Paper" (Ajustar al papel) o porque al imprimir el PDF en Adobe se dejó "Ajustar" en lugar de "Tamaño real (100 %)".',
            'Corrección: plotear el Layout estrictamente a escala 1:1 y desactivar el ajuste automático en la impresora.'
          ],
          answer: 'Se activó "Ajustar al papel" (Fit to Paper); debe plotearse siempre a 1:1 (100 % real)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Olvidar bloquear el Viewport después de ajustar la escala XP y mover la rueda del ratón sin darse cuenta.',
          correction: 'Activa SIEMPRE el candado del Viewport inmediatamente después de fijar la escala.'
        },
        {
          mistake: 'Imprimir con "Fit to Paper" arruinando la escala exacta de todo el plano.',
          correction: 'En Espacio Papel la escala del cuadro Plot siempre es 1:1; la escala del proyecto vive exclusivamente dentro del Viewport.'
        }
      ],
      agronomyConnection:
        'Cierra el ciclo completo de CAD profesional conectando tus planos ejecutivos con QGIS (4.º Semestre), diseño hidráulico (7.º) y anexos de Tesis.',
      masteryChecklist: [
        'Configuro hojas A3/A1 en Espacio Papel en milímetros con ploteo 1:1 sin "Fit to Paper".',
        'Calculo el factor XP (1000/Escala) para cualquier escala y bloqueo el Viewport.',
        'Exporto PDFs vectoriales nítidos y archivos DXF georreferenciados para QGIS/GPS.'
      ],
      practiceChecks: [
        {
          id: 'cad-m8-c1',
          question: 'Si tu Espacio Modelo está dibujado en metros y tu Layout en milímetros, ¿qué comando ZOOM XP fija exactamente la escala 1:500 dentro del Viewport?',
          options: ['5XP', '500XP', '0.5XP', '2XP (1000/500)'],
          correctIndex: 3,
          explanation: '1000 ÷ 500 = 2, por tanto Z → 2XP ajusta exactamente el Viewport a escala 1:500.'
        },
        {
          id: 'cad-m8-c2',
          question: '¿Qué formato CAD universal conviene guardar para importar tus linderos y canales directamente dentro de QGIS o un equipo GPS?',
          options: ['.DOCX', '.JPG', '.DXF', '.MP4'],
          correctIndex: 2,
          explanation: 'DXF (Drawing Exchange Format) preserva las entidades vectoriales y coordenadas exactas entre programas CAD y SIG.'
        }
      ]
    }
  ],
  approvalExam: [
    {
      id: 'ex-cad-1',
      question: 'En un plano agronómico a escala 1:500, ¿cuántos metros reales mide una tubería que mide 12 cm en el papel?',
      options: ['6 metros', '60 metros', '600 metros', '24 metros'],
      correctIndex: 1,
      explanation: 'En 1:500 cada 1 cm equivale a 5 m reales: 12 × 5 = 60 metros.',
      courseName: 'Dibujo Asistido por Computadora para Agronomía'
    },
    {
      id: 'ex-cad-2',
      question: '¿A qué escala debes dibujar SIEMPRE las parcelas y obras dentro del Espacio Modelo (Model Space) en CAD?',
      options: ['A escala real 1:1 (en metros reales)', 'A escala 1:500', 'Ajustado al tamaño de hoja A4', 'A escala 1:100'],
      correctIndex: 0,
      explanation: 'El Espacio Modelo siempre se trabaja a escala real 1:1; la escala de impresión se define en el Layout.',
      courseName: 'Dibujo Asistido por Computadora para Agronomía'
    },
    {
      id: 'ex-cad-3',
      question: 'Si tu cursor está en el vértice (20, 15) e ingresas la coordenada relativa @10,-5, ¿en qué punto absoluto termina el trazo?',
      options: ['(30, 20)', '(10, 20)', '(10, −5)', '(30, 10)'],
      correctIndex: 3,
      explanation: 'X = 20 + 10 = 30; Y = 15 + (−5) = 10 ⇒ (30, 10).',
      courseName: 'Dibujo Asistido por Computadora para Agronomía'
    },
    {
      id: 'ex-cad-4',
      question: '¿Qué comando crea copias paralelas a distancia exacta (ideal para muros de 0.20 m o caminos perimetrales de 3 m)?',
      options: ['EXPLODE', 'TRIM (Recortar)', 'OFFSET (Desfase)', 'MIRROR (Espejo)'],
      correctIndex: 2,
      explanation: 'OFFSET genera entidades paralelas exactas hacia el interior o exterior.',
      courseName: 'Dibujo Asistido por Computadora para Agronomía'
    },
    {
      id: 'ex-cad-5',
      question: '¿Qué propiedad deben tener los objetos dentro de las capas para mantener un plano ordenado y fácil de actualizar?',
      options: ['Color manual distinto en cada línea', 'ByLayer (PorCapa) en color, tipo de línea y grosor', 'Todo dibujado en la capa 0', 'Grosor idéntico de 0.50 mm para todo'],
      correctIndex: 1,
      explanation: 'Trabajar en ByLayer permite controlar la presentación e impresión completa desde el Administrador de Capas.',
      courseName: 'Dibujo Asistido por Computadora para Agronomía'
    },
    {
      id: 'ex-cad-6',
      question: '¿Qué comando de cota debes usar para acotar la longitud verdadera de un lindero inclinado?',
      options: ['DIMALIGNED (DAL)', 'DIMRADIUS (DRA)', 'LINE (L)', 'DIMLINEAR (DLI)'],
      correctIndex: 0,
      explanation: 'DIMALIGNED se alinea paralelamente al segmento oblicuo midiendo su longitud real.',
      courseName: 'Dibujo Asistido por Computadora para Agronomía'
    },
    {
      id: 'ex-cad-7',
      question: 'Un reservorio cuadrado tiene fondo de 10 m, profundidad de 2 m y talud 1.5:1. ¿Cuánto mide el lado superior en planta?',
      options: ['12 metros', '18 metros', '13 metros', '16 metros'],
      correctIndex: 3,
      explanation: 'Cada talud abre 1.5 × 2 = 3 m por lado: 10 + 3 + 3 = 16 metros.',
      courseName: 'Dibujo Asistido por Computadora para Agronomía'
    },
    {
      id: 'ex-cad-8',
      question: 'Con Espacio Modelo en metros y Layout en milímetros, ¿qué factor ZOOM XP configura exactamente una ventana gráfica a escala 1:200?',
      options: ['0.5XP', '2XP', '5XP (1000/200)', '20XP'],
      correctIndex: 2,
      explanation: 'Factor XP = 1000 ÷ 200 = 5XP (con Viewport bloqueado después de aplicarlo).',
      courseName: 'Dibujo Asistido por Computadora para Agronomía'
    }
  ]
};
