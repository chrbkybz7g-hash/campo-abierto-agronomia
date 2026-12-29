export const AGRONOMY_COURSES = [
  // 1.° Ciclo
  { id: 'c01-01', cycle: 1, order: 1, name: 'Álgebra Superior', area: 'Ciencias Básicas', summary: 'Fundamentos algebraicos, matrices y funciones aplicados al modelado y cálculo agrícola.' },
  { id: 'c01-02', cycle: 1, order: 2, name: 'Biología General', area: 'Ciencias Básicas', summary: 'Estructura celular, procesos metabólicos y diversidad biológica base de las ciencias agrarias.' },
  { id: 'c01-03', cycle: 1, order: 3, name: 'Desarrollo Humano y Profesional', area: 'Gestión y Tecnología', summary: 'Ética profesional, liderazgo y comunicación efectiva para el ejercicio de la ingeniería agronómica.' },
  { id: 'c01-04', cycle: 1, order: 4, name: 'Dibujo Asistido por Computadora para Agronomía', area: 'Gestión y Tecnología', summary: 'Interpretación y trazo de planos de fincas, parcelas, canales e infraestructura rural en CAD.' },
  { id: 'c01-05', cycle: 1, order: 5, name: 'Prácticas Agronómicas I', area: 'Producción de Cultivos', summary: 'Primer contacto de campo: herramientas agrícolas, preparación básica de camas y manejo inicial de cultivos.' },
  { id: 'c01-06', cycle: 1, order: 6, name: 'Química Inorgánica', area: 'Ciencias Básicas', summary: 'Reacciones químicas, soluciones, pH y sales minerales esenciales para suelos y fertilización.' },

  // 2.° Ciclo
  { id: 'c02-01', cycle: 2, order: 1, name: 'Anatomía y Morfología Vegetal', area: 'Producción de Cultivos', summary: 'Estudio de tejidos y órganos vegetales (raíz, tallo, hoja, flor y fruto) y su función productiva.' },
  { id: 'c02-02', cycle: 2, order: 2, name: 'Cálculo I', area: 'Ciencias Básicas', summary: 'Límites y derivadas aplicados a tasas de crecimiento vegetal, curvas de respuesta y física agrícola.' },
  { id: 'c02-03', cycle: 2, order: 3, name: 'Comunicación Científica', area: 'Gestión y Tecnología', summary: 'Redacción técnica, búsqueda bibliográfica y presentación de informes y artículos agronómicos.' },
  { id: 'c02-04', cycle: 2, order: 4, name: 'Entomología General', area: 'Sanidad Vegetal', summary: 'Morfología, taxonomía y ciclos biológicos de insectos plaga y benéficos en agroecosistemas.' },
  { id: 'c02-05', cycle: 2, order: 5, name: 'Prácticas Agronómicas II', area: 'Producción de Cultivos', summary: 'Labores culturales en campo: siembra, podas iniciales, monitoreo de vigor y registros de parcela.' },
  { id: 'c02-06', cycle: 2, order: 6, name: 'Química Orgánica', area: 'Ciencias Básicas', summary: 'Compuestos del carbono, biomoléculas y bases químicas de agroquímicos y materia orgánica.' },

  // 3.° Ciclo
  { id: 'c03-01', cycle: 3, order: 1, name: 'Bioquímica', area: 'Ciencias Básicas', summary: 'Enzimas, fotosíntesis, respiración y rutas metabólicas clave para el rendimiento de los cultivos.' },
  { id: 'c03-02', cycle: 3, order: 2, name: 'Botánica Sistemática', area: 'Producción de Cultivos', summary: 'Clasificación e identificación taxonómica de familias botánicas de importancia agrícola en Guatemala.' },
  { id: 'c03-03', cycle: 3, order: 3, name: 'Cálculo II', area: 'Ciencias Básicas', summary: 'Cálculo integral y ecuaciones aplicadas a áreas irregulares, caudales y volúmenes de riego.' },
  { id: 'c03-04', cycle: 3, order: 4, name: 'Climatología y Zonas de Vida', area: 'Agua y Clima', summary: 'Elementos climáticos, balance hídrico y clasificación de zonas de vida de Holdridge en Guatemala.' },
  { id: 'c03-05', cycle: 3, order: 5, name: 'Física I (General)', area: 'Ciencias Básicas', summary: 'Mecánica clásica, fuerzas y trabajo aplicados a maquinaria, estructuras e implementos agrícolas.' },
  { id: 'c03-06', cycle: 3, order: 6, name: 'Topografía Aplicada a la Agricultura', area: 'Gestión y Tecnología', summary: 'Levantamientos planimétricos, altimetría, curvas a nivel y trazado de conservación en laderas.' },

  // 4.° Ciclo
  { id: 'c04-01', cycle: 4, order: 1, name: 'Agrohidrología', area: 'Agua y Clima', summary: 'Ciclo hidrológico en cuencas rurales, escorrentía, infiltración y disponibilidad de agua para riego.' },
  { id: 'c04-02', cycle: 4, order: 2, name: 'Ecología General', area: 'Agua y Clima', summary: 'Dinámica de poblaciones, relaciones ecológicas y equilibrio en agroecosistemas tropicales.' },
  { id: 'c04-03', cycle: 4, order: 3, name: 'Edafología I', area: 'Suelos y Nutrición', summary: 'Génesis del suelo, perfil edáfico, textura, estructura, densidad aparente y propiedades físicas.' },
  { id: 'c04-04', cycle: 4, order: 4, name: 'Estadística para la Toma de Decisiones', area: 'Gestión y Tecnología', summary: 'Probabilidad, muestreo y análisis de datos de campo para respaldar recomendaciones técnicas.' },
  { id: 'c04-05', cycle: 4, order: 5, name: 'Física II (Aplicada)', area: 'Ciencias Básicas', summary: 'Mecánica de fluidos, termodinámica y electricidad aplicadas a bombeo, invernaderos y poscosecha.' },
  { id: 'c04-06', cycle: 4, order: 6, name: 'Sistemas de Información Geográfica', area: 'Gestión y Tecnología', summary: 'Cartografía digital, análisis espacial de suelos, mapas de rendimiento y monitoreo satelital.' },

  // 5.° Ciclo
  { id: 'c05-01', cycle: 5, order: 1, name: 'Economía Agrícola', area: 'Gestión y Tecnología', summary: 'Oferta, demanda, costos de producción, mercados agropecuarios y rentabilidad en finca.' },
  { id: 'c05-02', cycle: 5, order: 2, name: 'Edafología II', area: 'Suelos y Nutrición', summary: 'Química del suelo, CIC, acidez, salinidad, encalado y dinámica de nutrientes en la solución edáfica.' },
  { id: 'c05-03', cycle: 5, order: 3, name: 'Fisiología Vegetal', area: 'Producción de Cultivos', summary: 'Relaciones hídricas, nutrición mineral, fitohormonas, floración y respuesta de plantas al estrés.' },
  { id: 'c05-04', cycle: 5, order: 4, name: 'Genética General', area: 'Producción de Cultivos', summary: 'Herencia mendeliana, genética molecular y bases de variabilidad para el mejoramiento vegetal.' },
  { id: 'c05-05', cycle: 5, order: 5, name: 'Hidráulica', area: 'Agua y Clima', summary: 'Flujo en tuberías y canales abiertos, pérdidas de carga y selección de equipos de bombeo.' },
  { id: 'c05-06', cycle: 5, order: 6, name: 'Producción Agrícola I (Flores y Frutos)', area: 'Producción de Cultivos', summary: 'Manejo agronómico de frutales y ornamentales: podas, inducción floral, nutrición y cosecha.' },

  // 6.° Ciclo
  { id: 'c06-01', cycle: 6, order: 1, name: 'Conservación de Suelos y Agua', area: 'Suelos y Nutrición', summary: 'Control de erosión en laderas, terrazas, barreras vivas, cobertura vegetal y cosecha de agua.' },
  { id: 'c06-02', cycle: 6, order: 2, name: 'Fitogenética', area: 'Producción de Cultivos', summary: 'Genética aplicada a especies cultivadas, poliploidía, resistencia a enfermedades y vigor híbrido.' },
  { id: 'c06-03', cycle: 6, order: 3, name: 'Formulación y Evaluación de Proyectos Agrícolas', area: 'Gestión y Tecnología', summary: 'Estudios de mercado, técnicos y financieros (VAN, TIR, B/C) para proyectos productivos rurales.' },
  { id: 'c06-04', cycle: 6, order: 4, name: 'Microbiología Agrícola', area: 'Suelos y Nutrición', summary: 'Bacterias fijadoras de nitrógeno, micorrizas, compostaje y microorganismos benéficos del suelo.' },
  { id: 'c06-05', cycle: 6, order: 5, name: 'Producción Agrícola II (Hortalizas)', area: 'Producción de Cultivos', summary: 'Manejo intensivo de hortalizas en campo abierto e invernadero: pilones, tutoreo y fertirriego.' },
  { id: 'c06-06', cycle: 6, order: 6, name: 'Propagación de Plantas', area: 'Producción de Cultivos', summary: 'Semillas, viveros, injertos, acodos, esquejes y fundamentos de propagación in vitro.' },

  // 7.° Ciclo
  { id: 'c07-01', cycle: 7, order: 1, name: 'Administración Agrícola', area: 'Gestión y Tecnología', summary: 'Planificación operativa de fincas, gestión de talento humano, inventarios y control presupuestario.' },
  { id: 'c07-02', cycle: 7, order: 2, name: 'Cultivos Agroforestales (Café, Cacao y Cardamomo)', area: 'Producción de Cultivos', summary: 'Sistemas agroforestales guatemaltecos: sombra regulada, renovación de tejido, beneficio y calidad.' },
  { id: 'c07-03', cycle: 7, order: 3, name: 'Electivo I', area: 'Gestión y Tecnología', summary: 'Curso de profundización técnica según el enfoque profesional elegido por el estudiante.' },
  { id: 'c07-04', cycle: 7, order: 4, name: 'Fitopatología I', area: 'Sanidad Vegetal', summary: 'Principios de enfermedades de plantas causadas por hongos, bacterias, virus y nematodos.' },
  { id: 'c07-05', cycle: 7, order: 5, name: 'Mecanización Agrícola', area: 'Gestión y Tecnología', summary: 'Tractores, aperos de labranza, sembradoras, calibración de equipos y mantenimiento preventivo.' },
  { id: 'c07-06', cycle: 7, order: 6, name: 'Sistemas de Riego y Drenajes', area: 'Agua y Clima', summary: 'Diseño agronómico e hidráulico de riego por goteo, aspersión, gravedad y drenaje parcelario.' },

  // 8.° Ciclo
  { id: 'c08-01', cycle: 8, order: 1, name: 'Cultivos Extensivos (Caña, Hule, Palma y Banano)', area: 'Producción de Cultivos', summary: 'Manejo tecnificado a gran escala de los principales cultivos agroindustriales de exportación.' },
  { id: 'c08-02', cycle: 8, order: 2, name: 'Diseños Experimentales para la Agricultura', area: 'Gestión y Tecnología', summary: 'DCA, bloques al azar, parcelas divididas y análisis de varianza para ensayos de campo.' },
  { id: 'c08-03', cycle: 8, order: 3, name: 'Electivo II', area: 'Gestión y Tecnología', summary: 'Especialización complementaria en áreas emergentes de la ingeniería agronómica.' },
  { id: 'c08-04', cycle: 8, order: 4, name: 'Fertilidad de Suelos y Nutrición Vegetal', area: 'Suelos y Nutrición', summary: 'Interpretación de análisis de suelo y foliares, cálculo de dosis NPK y programas de fertilización.' },
  { id: 'c08-05', cycle: 8, order: 5, name: 'Fitopatología II', area: 'Sanidad Vegetal', summary: 'Diagnóstico fitosanitario en campo, epidemiología y estrategias integradas de manejo de enfermedades.' },
  { id: 'c08-06', cycle: 8, order: 6, name: 'Manejo de Malezas', area: 'Sanidad Vegetal', summary: 'Biología de arvenses, competencia con cultivos, control cultural, mecánico y uso seguro de herbicidas.' },

  // 9.° Ciclo
  { id: 'c09-01', cycle: 9, order: 1, name: 'Extensión Rural', area: 'Gestión y Tecnología', summary: 'Transferencia de tecnología, días de campo, escuelas de agricultores y comunicación comunitaria.' },
  { id: 'c09-02', cycle: 9, order: 2, name: 'Gestión de Agua de Riego', area: 'Agua y Clima', summary: 'Programación eficiente del riego, sensores de humedad, fertirrigación y gobernanza hídrica.' },
  { id: 'c09-03', cycle: 9, order: 3, name: 'Mejoramiento de Plantas y Biotecnología', area: 'Producción de Cultivos', summary: 'Selección de cultivares, marcadores moleculares y herramientas biotecnológicas para resiliencia.' },
  { id: 'c09-04', cycle: 9, order: 4, name: 'Planeación Estratégica', area: 'Gestión y Tecnología', summary: 'Dirección de agronegocios, análisis de competitividad y sostenibilidad de empresas agrícolas.' },
  { id: 'c09-05', cycle: 9, order: 5, name: 'Seminario de Tesis I', area: 'Gestión y Tecnología', summary: 'Planteamiento del problema, marco teórico y diseño metodológico del trabajo de graduación.' },
  { id: 'c09-06', cycle: 9, order: 6, name: 'Sistemas de Gestión de la Calidad Agroindustrial', area: 'Gestión y Tecnología', summary: 'Trazabilidad, inocuidad alimentaria, BPM, HACCP y estándares de empaque y poscosecha.' },

  // 10.° Ciclo
  { id: 'c10-01', cycle: 10, order: 1, name: 'Agricultura Sostenible y Climáticamente Inteligente', area: 'Agua y Clima', summary: 'Adaptación al cambio climático, captura de carbono, agroecología y sistemas resilientes.' },
  { id: 'c10-02', cycle: 10, order: 2, name: 'Comercio Internacional de Productos Agrícolas', area: 'Gestión y Tecnología', summary: 'Logística de exportación, normas fitosanitarias, incoterms y acceso a mercados internacionales.' },
  { id: 'c10-03', cycle: 10, order: 3, name: 'Manejo Integrado de Plagas (MIP)', area: 'Sanidad Vegetal', summary: 'Umbrales económicos, muestreo sistemático, control biológico, etológico, cultural y químico racional.' },
  { id: 'c10-04', cycle: 10, order: 4, name: 'Sistemas de Certificación Agrícola e Industrial', area: 'Gestión y Tecnología', summary: 'GlobalG.A.P., Rainforest Alliance, producción orgánica y auditorías de cumplimiento en finca.' },
  { id: 'c10-05', cycle: 10, order: 5, name: 'Seminario de Tesis II', area: 'Gestión y Tecnología', summary: 'Análisis de resultados experimentales, discusión científica y defensa final de tesis.' },
  { id: 'c10-06', cycle: 10, order: 6, name: 'Tecnología de Producción Agrícola (Agricultura de Precisión)', area: 'Gestión y Tecnología', summary: 'Drones agrícolas, índices NDVI, sensores remotos y dosificación variable para optimizar insumos.' }
];

export const STARTER_ARTICLES = [
  {
    id: 'art-muestreo-suelo',
    resourceType: 'guia',
    difficulty: 'Básico',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Cómo tomar una muestra de suelo representativa paso a paso',
    summary: 'Antes de gastar en fertilizantes, un buen muestreo en zig-zag evita errores de hasta 40% en la interpretación de laboratorio.',
    body: `Un análisis de suelo solo es tan confiable como la muestra que llega al laboratorio. En cursos como Edafología I y Fertilidad de Suelos aprendemos que el error más común no ocurre en el análisis químico, sino en el campo.

1. Divide el terreno por lotes homogéneos
Nunca mezcles suelo de una ladera erosionada con una parte plana y húmeda, ni lotes que tuvieron cultivos distintos. Cada muestra compuesta debe representar un área uniforme (idealmente no mayor a 5–10 hectáreas).

2. Define la profundidad según el cultivo
- Hortalizas y granos básicos (maíz, frijol): 0 a 20 cm.
- Café, cacao y frutales: 0 a 20 cm y, si se evalúa acidez subsuperficial, una segunda muestra de 20 a 40 cm.

3. Recorre el lote en zig-zag (15 a 20 submuestras)
Limpia la hojarasca superficial sin raspar el suelo mineral. Con barreno o pala recta, toma una tajada uniforme de cada punto y colócala en una cubeta plástica limpia (evita cubetas metálicas oxidadas o que hayan tenido fertilizantes).

4. Homogeneiza y envía 1 libra (500 g)
Mezcla muy bien las submuestras, descarta piedras y raíces gruesas, seca a la sombra si está muy húmedo y etiqueta la bolsa con fecha, cultivo anterior, cultivo a establecer y ubicación.

Consejo de campo: repite el muestreo cada 1 a 2 años, siempre 1 a 2 meses antes de la siembra o del inicio de lluvias.`,
    area: 'Suelos y Nutrición',
    cycle: 4,
    courseName: 'Edafología I',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-18T14:00:00.000Z',
    updatedAt: '2026-12-18T14:00:00.000Z'
  },
  {
    id: 'res-ej-npk-maiz',
    resourceType: 'ejercicio',
    difficulty: 'Intermedio',
    resourceUrl: '',
    title: 'Planteamiento de problema: Plan de fertilización NPK en 2.5 manzanas de maíz',
    summary: 'Resuelve este caso real de campo: calcula cuántos quintales de DAP (18-46-0) y Urea (46-0-0) necesita un agricultor de Chimaltenango.',
    body: `PLANTEAMIENTO DEL PROBLEMA

Un productor de maíz en Chimaltenango va a sembrar un lote de 2.5 manzanas (recuerda: 1 manzana = 0.70 ha). Según el análisis de suelo, la recomendación técnica para alcanzar su meta de rendimiento es:
• Nitrógeno (N): 120 kg/ha
• Fósforo (P2O5): 46 kg/ha

En la agropecuaria local dispone de dos fuentes comerciales:
• DAP (18-46-0) en sacos de 1 quintal (45.36 kg)
• Urea (46-0-0) en sacos de 1 quintal (45.36 kg)

PREGUNTAS A RESOLVER:
1. ¿Cuál es el área total del lote en hectáreas?
2. ¿Cuántos kilogramos y cuántos quintales de DAP necesita para cubrir el 100% del fósforo?
3. ¿Cuánto nitrógeno aporta ese DAP, y cuántos quintales de Urea se requieren para completar el nitrógeno restante?
4. ¿Cómo recomendarías fraccionar las aplicaciones en campo?

Intenta resolverlo en tu cuaderno (o compruébalo en la Calculadora NPK) antes de desplegar la solución paso a paso.`,
    solutionSteps: `SOLUCIÓN PASO A PASO

Paso 1 — Convertir el área a hectáreas:
2.5 manzanas × 0.70 ha/manzana = 1.75 ha.

Paso 2 — Calcular requerimientos totales de nutrientes para 1.75 ha:
• P2O5 total = 46 kg/ha × 1.75 ha = 80.5 kg de P2O5
• N total = 120 kg/ha × 1.75 ha = 210.0 kg de N

Paso 3 — Calcular DAP (18-46-0) para cubrir el fósforo:
DAP (kg) = (80.5 × 100) ÷ 46 = 175.0 kg de DAP.
En quintales: 175.0 ÷ 45.36 = 3.86 qq (se compran 4 quintales de DAP).

Paso 4 — Descontar el nitrógeno aportado por el DAP:
N del DAP = 175.0 kg × 0.18 = 31.5 kg de N.
N restante por cubrir con Urea = 210.0 − 31.5 = 178.5 kg de N.

Paso 5 — Calcular Urea (46-0-0):
Urea (kg) = (178.5 × 100) ÷ 46 = 388.04 kg de Urea.
En quintales: 388.04 ÷ 45.36 = 8.55 qq (se compran 9 quintales de Urea).

Paso 6 — Fraccionamiento agronómico recomendado:
• A la siembra: aplicar el 100% del DAP (4 qq) incorporado a 5–8 cm de la semilla.
• A los 25–30 días después de siembra (V6): aplicar el 50% de la Urea (~4.5 qq) con suelo húmedo.
• A los 45–50 días (antes de espigamiento): aplicar el 50% restante (~4.5 qq) aporcado para evitar volatilización.`,
    area: 'Suelos y Nutrición',
    cycle: 8,
    courseName: 'Fertilidad de Suelos y Nutrición Vegetal',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T09:00:00.000Z',
    updatedAt: '2026-12-20T09:00:00.000Z'
  },
  {
    id: 'res-ej-riego-tomate',
    resourceType: 'ejercicio',
    difficulty: 'Intermedio',
    resourceUrl: '',
    title: 'Ejercicio práctico: Lámina y frecuencia de riego por goteo en tomate',
    summary: 'Determina lámina neta, lámina bruta, frecuencia de riego y volumen diario para media manzana de tomate en suelo franco.',
    body: `PLANTEAMIENTO DEL PROBLEMA

Tienes a cargo un lote de tomate en etapa de floración y cuajado de fruto con las siguientes condiciones:
• Superficie: 0.5 manzanas (0.35 ha)
• Suelo: Franco (Agua Disponible Total = 150 mm/m; factor de agotamiento permitido f = 0.45)
• Profundidad radicular efectiva (Zr): 0.40 m (40 cm)
• Evapotranspiración del cultivo (ETc): 5.0 mm/día
• Sistema: Riego por goteo con eficiencia (Ef) del 90% (0.90)

PREGUNTAS A RESOLVER:
1. Calcula la lámina neta de riego (Ln) en mm.
2. Calcula la frecuencia máxima de riego en días.
3. Calcula la lámina bruta (Lb) considerando la eficiencia del goteo.
4. ¿Cuántos metros cúbicos (m³) y cuántos litros de agua debes aplicar en cada riego para las 0.35 ha?`,
    solutionSteps: `SOLUCIÓN PASO A PASO

1. Lámina neta (Ln):
Ln = ADT × Zr × f
Ln = 150 mm/m × 0.40 m × 0.45 = 27.0 mm.

2. Frecuencia máxima de riego (Fr):
Fr = Ln ÷ ETc = 27.0 mm ÷ 5.0 mm/día = 5.4 días (se recomienda regar cada 5 días, o fraccionar en riegos más cortos cada 2 días en goteo para mantener bulbo húmedo constante).

3. Lámina bruta (Lb):
Lb = Ln ÷ Ef = 27.0 mm ÷ 0.90 = 30.0 mm.

4. Volumen total por evento de riego:
Recuerda: 1 mm en 1 ha = 10 m³.
Volumen (m³) = Lb × 10 × Área (ha) = 30.0 × 10 × 0.35 = 105 m³ por riego (105,000 litros).
Nota de manejo en goteo: si riegas cada 2 días en lugar de cada 5, aplicarías ~42 m³ cada 2 días (42,000 litros), evitando estrés hídrico en floración.`,
    area: 'Agua y Clima',
    cycle: 7,
    courseName: 'Sistemas de Riego y Drenajes',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T09:30:00.000Z',
    updatedAt: '2026-12-20T09:30:00.000Z'
  },
  {
    id: 'res-ej-densidad-cafe',
    resourceType: 'ejercicio',
    difficulty: 'Básico',
    resourceUrl: '',
    title: 'Ejercicio de campo: Densidad de siembra de café y sombra en 1.5 manzanas',
    summary: 'Calcula cuántos pilones de café necesitas con distanciamiento 2.0 × 1.0 m y cuántos árboles de sombra (Inga) al 8 × 8 m.',
    body: `PLANTEAMIENTO DEL PROBLEMA

Vas a establecer una plantación nueva de café de porte bajo (variedad Caturra o Catuaí) en 1.5 manzanas en Alta Verapaz.
Datos de diseño:
• Superficie: 1.5 manzanas (1 manzana = 7,000 m²)
• Distanciamiento de café en marco rectangular: 2.0 m entre surcos × 1.0 m entre plantas
• Porcentaje adicional recomendado para resiembra: 10%
• Árboles de sombra (chalum / Inga spp.): marco de 8.0 m × 8.0 m

PREGUNTAS A RESOLVER:
1. ¿Cuántos metros cuadrados tiene el lote de 1.5 manzanas?
2. ¿Cuántas plantas de café caben en el lote y cuántos pilones debes pedir al vivero incluyendo el 10% de resiembra?
3. ¿Cuántos árboles de sombra necesitas para cubrir el mismo terreno?`,
    solutionSteps: `SOLUCIÓN PASO A PASO

1. Área total en metros cuadrados:
1.5 manzanas × 7,000 m²/manzana = 10,500 m² (1.05 hectáreas).

2. Plantas de café:
Área por planta = 2.0 m × 1.0 m = 2.0 m²/planta.
Plantas exactas = 10,500 ÷ 2.0 = 5,250 plantas.
Con 10% para resiembra: 5,250 × 1.10 = 5,775 pilones de café a encargar al vivero.

3. Árboles de sombra (8 × 8 m):
Área por árbol = 8.0 m × 8.0 m = 64 m²/árbol.
Árboles necesarios = 10,500 ÷ 64 = 164 árboles de sombra (pide ~175 contemplando resiembra).

Consejo de campo: en laderas con pendiente fuerte, orienta los surcos de café en curvas a nivel para frenar la erosión y facilitar la cosecha.`,
    area: 'Producción de Cultivos',
    cycle: 7,
    courseName: 'Cultivos Agroforestales (Café, Cacao y Cardamomo)',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T12:15:00.000Z',
    updatedAt: '2026-12-20T12:15:00.000Z'
  },
  {
    id: 'res-ej-calibracion-bomba',
    resourceType: 'ejercicio',
    difficulty: 'Básico',
    resourceUrl: '',
    title: 'Planteamiento de problema: Calibración de bomba de mochila (16 L) en campo',
    summary: 'Aprende a calcular el volumen de agua por hectárea y los mililitros exactos por bomba para evitar subdosificación o fitotoxicidad.',
    body: `PLANTEAMIENTO DEL PROBLEMA

Antes de aplicar un fungicida preventivo en tomate cuya etiqueta recomienda 1.0 litro de producto por hectárea, realizas una prueba de calibración con un operario usando bomba de mochila de 16 litros:
• Franja de prueba: 20 metros de largo × 1.0 metro de ancho aplicado = 20 m²
• Agua gastada al caminar a paso constante en esos 20 m²: 0.64 litros (640 ml)

PREGUNTAS A RESOLVER:
1. ¿Cuál es el volumen de aplicación en litros por hectárea (L/ha)?
2. ¿Cuántas bombas de 16 litros se gastan por hectárea?
3. ¿Cuántos mililitros (ml) del fungicida debes agregar en cada bomba de 16 litros para aplicar la dosis exacta de 1,000 ml/ha?`,
    solutionSteps: `SOLUCIÓN PASO A PASO

1. Volumen de agua por hectárea (10,000 m²):
Volumen (L/ha) = (Agua gastada × 10,000) ÷ Área de prueba
Volumen = (0.64 L × 10,000 m²) ÷ 20 m² = 320 L/ha.

2. Número de bombas de 16 L por hectárea:
Bombas/ha = 320 L/ha ÷ 16 L/bomba = 20 bombas por hectárea.

3. Dosis por bomba de 16 litros:
Dosis/bomba = 1,000 ml/ha ÷ 20 bombas/ha = 50 ml por bomba de 16 L.

Tip MIP: calibra siempre con agua limpia y con la misma boquilla y velocidad de paso que usará el operario en el lote real.`,
    area: 'Sanidad Vegetal',
    cycle: 10,
    courseName: 'Manejo Integrado de Plagas (MIP)',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T12:30:00.000Z',
    updatedAt: '2026-12-20T12:30:00.000Z'
  },
  {
    id: 'res-ej-encalado-suelo',
    resourceType: 'ejercicio',
    difficulty: 'Avanzado',
    resourceUrl: '',
    title: 'Planteamiento de problema: Cálculo de encalado para neutralizar acidez y aluminio',
    summary: 'Aplica la fórmula clásica de Edafología II para calcular toneladas y quintales de cal agrícola según el aluminio intercambiable y el PRNT.',
    body: `PLANTEAMIENTO DEL PROBLEMA

El análisis químico de un suelo volcánico ácido en Cobán arroja los siguientes resultados (0–20 cm):
• pH en agua: 4.8
• Aluminio intercambiable (Al³⁺): 1.6 cmol(+)/kg (meq/100 g)
• Cultivo a establecer: Café (factor agronómico f = 1.5 para neutralizar aluminio tóxico)
• Cal agrícola disponible en el mercado: PRNT (Poder Relativo de Neutralización Total) = 80%
• Área del lote: 1 manzana (0.70 ha)

PREGUNTAS A RESOLVER:
1. Usando la fórmula NC (t/ha) = (f × Al³⁺) × (100 ÷ PRNT), calcula cuántas toneladas de cal comercial se necesitan por hectárea.
2. ¿Cuántos kilogramos y cuántos quintales (45.36 kg) debes aplicar en la manzana?
3. ¿Con cuántos días de anticipación a la fertilización conviene incorporar la cal?`,
    solutionSteps: `SOLUCIÓN PASO A PASO

1. Necesidad de Cal (NC) por hectárea:
NC base = 1.5 × 1.6 = 2.4 t/ha de CaCO3 puro.
Ajuste por calidad de la cal (PRNT = 80%):
NC comercial = 2.4 × (100 ÷ 80) = 3.0 toneladas/ha (3,000 kg/ha).

2. Cantidad para 1 manzana (0.70 ha):
3,000 kg/ha × 0.70 ha = 2,100 kg de cal agrícola.
En quintales: 2,100 ÷ 45.36 = 46.3 quintales (≈ 46 quintales por manzana).

3. Manejo en campo:
Aplica e incorpora la cal con humedad en el suelo al menos 25 a 30 días ANTES de aplicar fertilizantes nitrogenados o fosfatados, para permitir que reaccione y evitar volatilización de amonio o fijación.`,
    area: 'Suelos y Nutrición',
    cycle: 5,
    courseName: 'Edafología II',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T12:45:00.000Z',
    updatedAt: '2026-12-20T12:45:00.000Z'
  },
  {
    id: 'res-ej-caudal-tuberia',
    resourceType: 'ejercicio',
    difficulty: 'Intermedio',
    resourceUrl: '',
    title: 'Ejercicio de Hidráulica: Aforo volumétrico de caudal y tiempo de llenado',
    summary: 'Calcula el caudal de una fuente de agua en L/s y m³/h y determina cuántas horas tarda en llenar un reservorio de riego.',
    body: `PLANTEAMIENTO DEL PROBLEMA

Para diseñar un sistema de riego por gravedad y reservorio en una finca hortícola, realizas un aforo volumétrico en la toma de agua con una cubeta graduada de 20 litros:
• Tiempo promedio en llenarse la cubeta de 20 L (promedio de 5 mediciones): 8.0 segundos.
• Volumen útil del reservorio de geomembrana que deseas llenar: 45 m³ (45,000 litros).

PREGUNTAS A RESOLVER:
1. ¿Cuál es el caudal (Q) de la fuente en litros por segundo (L/s)?
2. Convierte ese caudal a metros cúbicos por hora (m³/h).
3. ¿Cuántas horas continuas se necesitan para llenar el reservorio de 45 m³?`,
    solutionSteps: `SOLUCIÓN PASO A PASO

1. Caudal en L/s:
Q = Volumen ÷ Tiempo = 20 L ÷ 8.0 s = 2.5 L/s.

2. Conversión a m³/h:
Recuerda el factor rápido: 1 L/s = 3.6 m³/h (porque 3,600 s/h ÷ 1,000 L/m³ = 3.6).
Q = 2.5 L/s × 3.6 = 9.0 m³/h.

3. Tiempo de llenado del reservorio de 45 m³:
Tiempo = Volumen ÷ Caudal = 45 m³ ÷ 9.0 m³/h = 5.0 horas.

Aplicación práctica: mide el aforo tanto en época lluviosa como en marzo–abril (estiaje) antes de dimensionar la superficie máxima regable.`,
    area: 'Agua y Clima',
    cycle: 5,
    courseName: 'Hidráulica',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T13:00:00.000Z',
    updatedAt: '2026-12-20T13:00:00.000Z'
  },
  {
    id: 'res-doc-curvas-nivel',
    resourceType: 'documento',
    difficulty: 'Básico',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Documento técnico: Trazado de curvas a nivel con nivel en "A" en laderas',
    summary: 'Manual práctico de campo paso a paso para construir, calibrar y trazar curvas a nivel que frenen la erosión hídrica.',
    body: `MANUAL DE CAMPO — CONSERVACIÓN DE SUELOS EN LADERAS

Objetivo
Reducir la velocidad del agua de escorrentía en terrenos con pendiente mayor al 8%, evitando pérdida de capa arable fértil y favoreciendo la infiltración.

Materiales para construir el Nivel en "A"
• 2 reglas o varas rectas de madera de 2.0 metros
• 1 travesaño de 1.1 metros
• 1 plomada (piedra o peso atado a un cordel de 1.5 m)
• Clavos, cuerda o tornillos y marcador

Calibración del instrumento (paso clave)
1. Coloca las patas del nivel en "A" sobre dos estacas en una ladera y marca con lápiz el punto exacto donde pasa el cordel sobre el travesaño (Marca 1).
2. Gira el aparato 180° colocando cada pata exactamente donde estaba la otra y haz una segunda marca (Marca 2).
3. Mide el punto medio exacto entre la Marca 1 y la Marca 2: esa marca central definitiva indica el nivel 0% (horizontal perfecto).

Trazado en campo
1. Determina la pendiente promedio del lote y define el distanciamiento vertical entre curvas (en pendientes de 15–25%, suele ser cada 10 a 12 m de distancia superficial).
2. Coloca una estaca guía en el inicio, apoya una pata del nivel en "A" junto a ella y mueve la otra pata cuesta arriba o abajo hasta que la plomada coincida con la marca central.
3. Clava una nueva estaca y repite el avance a lo largo de toda la ladera.
4. Suaviza curvas demasiado cerradas (corrección visual) antes de establecer barreras vivas (zacate vetiver, izote o napier) o acequias de ladera.`,
    area: 'Suelos y Nutrición',
    cycle: 6,
    courseName: 'Conservación de Suelos y Agua',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T10:00:00.000Z',
    updatedAt: '2026-12-20T10:00:00.000Z'
  },
  {
    id: 'res-doc-compostaje-bokashi',
    resourceType: 'documento',
    difficulty: 'Básico',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Documento técnico: Elaboración de abono orgánico fermentado (Bokashi)',
    summary: 'Receta práctica, relación carbono-nitrógeno, control de temperatura y prueba del puño para producir bioabono en 15 días.',
    body: `FICHA TÉCNICA — ABONO ORGÁNICO FERMENTADO (BOKASHI)

¿Por qué el Bokashi?
A diferencia del compostaje lento (3–4 meses), el Bokashi activa microorganismos benéficos (levaduras, bacterias ácido-lácticas y actinomicetos) obteniendo un abono estable y rico en vida microbiana en 15 a 21 días.

Ingredientes base (lote piloto ~10 quintales):
• 3 quintales de cascarilla de arroz o pulpa seca de café (estructura y aireación)
• 3 quintales de estiércol seco (bovino o gallinaza compostada — fuente de N)
• 2 quintales de tierra negra tamizada o mantillo de bosque (inóculo microbiano)
• 1 quintal de carbón vegetal triturado fino (retiene humedad y nutrientes)
• 0.5 quintal de afrecho de trigo o semolina (energía para microorganismos)
• 0.5 quintal de ceniza vegetal o cal agrícola (regula acidez)
• 1 galón de melaza + 100 g de levadura disueltos en agua limpia sin cloro

Preparación y prueba del puño:
Mezcla los ingredientes secos en capas y humedece gradualmente con la solución de melaza y levadura hasta lograr 50% de humedad: al apretar un puñado fuerte en la mano debe formar un terrón firme SIN escurrir gotas de agua entre los dedos.

Control diario de temperatura:
• Días 1 a 4: voltea 2 veces al día si la temperatura supera 50 °C (usa un machete o termómetro; nunca dejes que queme ni que pase de 55 °C).
• Días 5 a 15: voltea 1 vez al día y baja la altura del montón poco a poco hasta que alcance temperatura ambiente y olor agradable a tierra húmeda fermentada.`,
    area: 'Suelos y Nutrición',
    cycle: 6,
    courseName: 'Microbiología Agrícola',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T13:15:00.000Z',
    updatedAt: '2026-12-20T13:15:00.000Z'
  },
  {
    id: 'res-doc-muestreo-plagas',
    resourceType: 'documento',
    difficulty: 'Intermedio',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Documento de campo: Protocolo de muestreo semanal de insectos en hortalizas',
    summary: 'Cómo recorrer el lote en "W", revisar envés de hojas y diferenciar insectos plaga de controladores biológicos.',
    body: `PROTOCOLO DE MONITOREO ENTOMOLÓGICO EN CAMPO

Frecuencia: 1 a 2 veces por semana en horas frescas de la mañana (6:30 a 9:30 a.m.), cuando mosca blanca, áfidos y trips están menos móviles.

Diseño de recorrido en "W":
Marca 5 estaciones distribuidas en forma de "W" a través del lote (incluyendo bordes, donde suelen entrar primero las plagas). En cada estación revisa 5 plantas consecutivas (total: 25 plantas por lote).

Qué revisar en cada planta:
1. Tercio superior (brotes y flores): trips, pulgones, larvas pequeñas de lepidópteros y ácaros.
2. Envés de hojas medias: adultos y ninfas de mosca blanca (Bemisia tabaci), minadores y huevos.
3. Base del tallo y cuello: gusanos cortadores (Agrotis spp.) y gallina ciega en plantas marchitas.

Registra también a tus aliados (enemigos naturales):
Anota presencia de mariquitas (Coccinellidae), crisopas (Chrysoperla), arañas y pulgones momificados por avispas parasitoides. Si los benéficos están creciendo y la plaga no supera el umbral económico, NO apliques insecticida de amplio espectro.`,
    area: 'Sanidad Vegetal',
    cycle: 2,
    courseName: 'Entomología General',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T13:30:00.000Z',
    updatedAt: '2026-12-20T13:30:00.000Z'
  },
  {
    id: 'res-pres-balance-hidrico',
    resourceType: 'presentacion',
    difficulty: 'Intermedio',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Presentación de clase: Balance hídrico agrícola e infiltración en cuencas',
    summary: 'Resumen estructurado en 6 diapositivas clave sobre precipitación efectiva, escorrentía, evapotranspiración y déficit hídrico.',
    body: `DIAPOSITIVA 1 — Ecuación fundamental del balance hídrico
P + R = ET + Es + D + ΔS
Donde P = Precipitación, R = Riego, ET = Evapotranspiración, Es = Escorrentía superficial, D = Drenaje profundo y ΔS = Cambio de humedad almacenada en el suelo.

DIAPOSITIVA 2 — Precipitación total vs. Precipitación efectiva
No toda la lluvia que cae aprovecha el cultivo. Lluvias muy intensas generan escorrentía en laderas, mientras que lluvias menores a 5 mm suelen evaporarse antes de llegar a las raíces.

DIAPOSITIVA 3 — Infiltración según textura y cobertura
• Suelo desnudo y compactado: baja infiltración, alto riesgo de erosión.
• Suelo con rastrojo o cobertura vegetal: protege los agregados del impacto de la gota de lluvia y multiplica la infiltración.

DIAPOSITIVA 4 — Evapotranspiración de referencia (ETo) y coeficiente Kc
ETc = ETo × Kc
El valor Kc cambia según la etapa fenológica: bajo en establecimiento (0.3–0.5), máximo en floración y llenado (1.05–1.20), y desciende en madurez.

DIAPOSITIVA 5 — Identificación de meses críticos en Guatemala
En el corredor seco y época seca (noviembre a abril), ETc supera ampliamente a P: aquí el diseño de cosecha de agua y riego tecnificado define la viabilidad del cultivo.

DIAPOSITIVA 6 — Actividad sugerida para el foro
Comenta en el foro de Agrohidrología qué cultivo trabajan en tu región y en qué meses observan mayor déficit o exceso de humedad.`,
    area: 'Agua y Clima',
    cycle: 4,
    courseName: 'Agrohidrología',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T10:30:00.000Z',
    updatedAt: '2026-12-20T10:30:00.000Z'
  },
  {
    id: 'res-pres-fotosintesis-c3-c4',
    resourceType: 'presentacion',
    difficulty: 'Intermedio',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Presentación de clase: Plantas C3, C4 y CAM en la agricultura tropical',
    summary: '6 diapositivas claras para entender por qué el maíz y la caña toleran mejor el sol intenso que el café o el frijol.',
    body: `DIAPOSITIVA 1 — ¿Por qué existen 3 rutas fotosintéticas?
Todas las plantas fijan CO2 para producir azúcares, pero evolucionaron adaptaciones distintas para reducir la pérdida de agua y evitar la fotorrespiración bajo calor intenso.

DIAPOSITIVA 2 — Plantas C3 (Café, frijol, papa, tomate, trigo)
• Primer compuesto estable: 3 carbonos (PGA).
• Óptimo de temperatura: 18 a 26 °C.
• En calor extremo y sequía cierran estomas y sufren mayor fotorrespiración; por eso el café responde tan bien a sombra regulada.

DIAPOSITIVA 3 — Plantas C4 (Maíz, caña de azúcar, sorgo, pastos tropicales)
• Anatomía Kranz: separan espacialmente la captura de CO2 (mesófilo) del ciclo de Calvin (vaina vascular).
• Muy eficientes con alta radiación solar y temperaturas de 28 a 38 °C; usan menos agua por kilogramo de materia seca producida.

DIAPOSITIVA 4 — Plantas CAM (Piña, pitahaya, agave, sábila)
• Separación temporal: abren estomas de NOCHE para capturar CO2 y los cierran de DÍA para conservar agua.
• Ideales para zonas secas o con estrés hídrico prolongado.

DIAPOSITIVA 5 — Implicaciones prácticas de manejo
• Riego y microclima en C3 (invernaderos, mallas sombra, mulching).
• Densidad y fertilización nitrogenada oportuna en C4 para aprovechar su altísima tasa de acumulación de biomasa.

DIAPOSITIVA 6 — Pregunta de repaso
¿En qué grupo ubicarías a la pitahaya y por qué su requerimiento de agua es mucho menor que el del banano?`,
    area: 'Producción de Cultivos',
    cycle: 5,
    courseName: 'Fisiología Vegetal',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T13:45:00.000Z',
    updatedAt: '2026-12-20T13:45:00.000Z'
  },
  {
    id: 'res-pres-diseno-dca-dbca',
    resourceType: 'presentacion',
    difficulty: 'Avanzado',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Presentación de clase: DCA vs. Bloques al Azar (DBCA) para tu tesis Agroestudiante',
    summary: 'Guía rápida en 6 diapositivas para elegir el diseño experimental correcto en ensayos de fertilización, variedades o control de plagas.',
    body: `DIAPOSITIVA 1 — Los 3 pilares de todo experimento agrícola
1. Repetición (estimar el error experimental).
2. Aleatorización (evitar sesgos al asignar tratamientos).
3. Control local o bloqueo (aislar la variabilidad del terreno).

DIAPOSITIVA 2 — Diseño Completamente al Azar (DCA)
• Úsalo cuando el ambiente es totalmente homogéneo: laboratorio, invernadero controlado o macetas con sustrato uniforme.
• Ventaja: máxima cantidad de grados de libertad para el error.

DIAPOSITIVA 3 — Diseño de Bloques Completos al Azar (DBCA)
• Es el rey de los ensayos de campo en Guatemala: cuando existe una gradiente clara (pendiente, fertilidad, sombra o humedad).
• Regla de oro: coloca los bloques PERPENDICULARES a la gradiente del terreno (por ejemplo, siguiendo las curvas a nivel en una ladera).

DIAPOSITIVA 4 — Tamaño de parcela y efecto de borde
Evalúa siempre la "parcela útil" (surcos centrales) y descarta los bordes para evitar contaminación entre tratamientos vecinos.

DIAPOSITIVA 5 — Interpretación del ANDEVA y pruebas de medias
Si p-valor < 0.05 existen diferencias estadísticamente significativas entre tratamientos; luego aplica Tukey o DGC para identificar qué tratamiento fue superior.

DIAPOSITIVA 6 — Error común en Seminario de Tesis
No confundas submuestras (medir 10 plantas dentro de la misma parcela) con repeticiones verdaderas (parcelas independientes del mismo tratamiento).`,
    area: 'Gestión y Tecnología',
    cycle: 8,
    courseName: 'Diseños Experimentales para la Agricultura',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T14:00:00.000Z',
    updatedAt: '2026-12-20T14:00:00.000Z'
  },
  {
    id: 'res-vid-deficiencias-hojas',
    resourceType: 'video',
    difficulty: 'Básico',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Guía audiovisual: Cómo leer deficiencias nutricionales en hojas de campo',
    summary: 'Clave visual rápida para distinguir deficiencias de nutrientes móviles (N, P, K, Mg) frente a inmóviles (Ca, Fe, B) antes de fertilizar.',
    body: `RESUMEN DE LA VIDEO-CLASE (clave de diagnóstico visual en campo)

Regla de oro #1: Observa dónde aparece primero el síntoma
• Hojas VIEJAS (parte baja de la planta) → Nutrientes MÓVILES: la planta los traslada hacia los brotes nuevos.
  - Nitrógeno (N): amarillamiento (clorosis) uniforme en toda la hoja vieja.
  - Fósforo (P): coloración púrpura o rojiza en bordes y nervaduras.
  - Potasio (K): quemadura o necrosis en los bordes/márgenes de la hoja vieja.
  - Magnesio (Mg): clorosis intervenal (nervaduras verdes, tejido entre ellas amarillo) en hojas viejas.

• Hojas JÓVENES (brotes nuevos y ápices) → Nutrientes INMÓVILES: no pueden migrar desde hojas viejas.
  - Hierro (Fe): clorosis intervenal marcada en hojas nuevas (muy común en suelos con pH alto).
  - Calcio (Ca): deformación de brotes jóvenes y pudrición apical en frutos (como el "culo negro" en tomate).
  - Boro (B): muerte de puntos de crecimiento y mala polinización/cuajado.

Tip para autores: puedes editar este recurso o publicar uno nuevo en "Publicar" pegando tu enlace de YouTube o Reel de Instagram para reproducirlo directo aquí.`,
    area: 'Suelos y Nutrición',
    cycle: 5,
    courseName: 'Edafología II',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T11:00:00.000Z',
    updatedAt: '2026-12-20T11:00:00.000Z'
  },
  {
    id: 'res-vid-topografia-pendiente',
    resourceType: 'video',
    difficulty: 'Básico',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Video guía práctica: Cómo medir el porcentaje de pendiente de un terreno en 3 minutos',
    summary: 'Método sencillo con cinta métrica, nivel de mano y estacas para clasificar tu finca y decidir obras de conservación.',
    body: `GUÍA AUDIOVISUAL DE CAMPO — CÁLCULO DE PENDIENTE (%)

Fórmula fundamental:
Pendiente (%) = (Diferencia de altura vertical ÷ Distancia horizontal) × 100

Paso a paso sin equipo costoso:
1. Clava una estaca A en la parte alta y mide exactamente 10 metros en línea recta hacia abajo (o usa una regla horizontal de 2 metros con nivel de burbuja).
2. Mantiene la cuerda o regla totalmente horizontal desde la base de la estaca A hasta tocar una vara vertical colocada en el punto B.
3. Mide la altura vertical (h) desde el suelo en el punto B hasta la cuerda horizontal.
4. Ejemplo: si en 10 m horizontales la caída vertical fue de 1.80 m:
   Pendiente = (1.80 ÷ 10) × 100 = 18%.

Cómo interpretar el resultado en finca:
• 0–4%: terreno plano (ideal para riego por gravedad y mecanización).
• 5–12%: pendiente suave a moderada (siembra en contorno y barreras vivas).
• 13–25%: ladera fuerte (curvas a nivel obligatorias, acequias y cultivos permanentes/agroforestales).
• >30%: vocación forestal o conservación estricta.`,
    area: 'Gestión y Tecnología',
    cycle: 3,
    courseName: 'Topografía Aplicada a la Agricultura',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T14:15:00.000Z',
    updatedAt: '2026-12-20T14:15:00.000Z'
  },
  {
    id: 'res-vid-agricultura-precision',
    resourceType: 'video',
    difficulty: 'Intermedio',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Video clase: Qué es el índice NDVI y cómo los drones detectan estrés en cultivos',
    summary: 'Comprende cómo las cámaras multiespectrales y satélites gratuitos ayudan a localizar fallas de riego o plagas antes que el ojo humano.',
    body: `RESUMEN DE CLASE — AGRICULTURA DE PRECISIÓN Y TELEDETECCIÓN

¿Qué mide el NDVI (Índice de Vegetación de Diferencia Normalizada)?
Las hojas sanas absorben luz roja (para la fotosíntesis) y reflejan fuertemente luz infrarroja cercana (NIR). Cuando una planta sufre estrés hídrico, plagas o deficiencia nutricional, su reflejo NIR cae antes de que cambie de color a simple vista.

Fórmula:
NDVI = (NIR − Rojo) ÷ (NIR + Rojo)

Escala práctica de lectura (−1 a +1):
• 0.0 a 0.2: suelo desnudo, caminos o rastrojo seco.
• 0.2 a 0.5: vegetación rala, plántulas recién emergidas o cultivo bajo estrés.
• 0.6 a 0.9: dosel vigoroso, denso y fotosintéticamente activo.

Cómo aplicarlo en Guatemala:
Incluso sin dron propio, puedes consultar imágenes satelitales gratuitas de Sentinel-2 (resolución de 10 m) cada 5 días en QGIS (curso de Sistemas de Información Geográfica) para detectar zonas con taponamiento de riego o ataques tempranos de plagas.`,
    area: 'Gestión y Tecnología',
    cycle: 10,
    courseName: 'Tecnología de Producción Agrícola (Agricultura de Precisión)',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T14:30:00.000Z',
    updatedAt: '2026-12-20T14:30:00.000Z'
  },
  {
    id: 'art-npk-guatemala',
    resourceType: 'guia',
    difficulty: 'Básico',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Entendiendo las fórmulas NPK y cómo pasar de kg/ha a quintales por manzana',
    summary: 'Guía práctica para interpretar etiquetas como 15-15-15, Urea 46-0-0 y DAP 18-46-0 usando medidas reales de campo en Guatemala.',
    body: `En Guatemala los textos técnicos suelen expresar recomendaciones en kg/ha de nitrógeno (N), fósforo (P2O5) y potasio (K2O), pero en el campo compramos por quintales (qq de 100 lb = 45.36 kg) y medimos el terreno en manzanas (0.70 ha) o cuerdas.

¿Qué significan los tres números del saco?
Una fórmula 18-46-0 (DAP) indica que de cada 100 kg de producto comercial, 18 kg son Nitrógeno y 46 kg son P2O5. En un quintal de 100 libras, eso equivale directamente a 18 lb de N y 46 lb de P2O5.

Regla rápida para calcular producto comercial:
Producto (kg) = (Nutriente requerido en kg × 100) ÷ (% del nutriente en el fertilizante)

Ejemplo práctico en maíz:
Si necesitas 120 kg/ha de Nitrógeno y usarás Urea (46-0-0):
120 × 100 ÷ 46 = 260.9 kg/ha de Urea.
Para 1 manzana (0.70 ha): 260.9 × 0.70 = 182.6 kg ≈ 4.0 quintales de Urea.

Fraccionamiento clave:
- El Fósforo es poco móvil: aplícalo al 100% a la siembra o trasplante, cerca de la zona radicular.
- El Nitrógeno es muy móvil: fracciona en 2 o 3 aplicaciones para evitar pérdidas por lixiviación y volatilización.`,
    area: 'Suelos y Nutrición',
    cycle: 8,
    courseName: 'Fertilidad de Suelos y Nutrición Vegetal',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-18T15:30:00.000Z',
    updatedAt: '2026-12-18T15:30:00.000Z'
  },
  {
    id: 'art-mip-hortalizas',
    resourceType: 'guia',
    difficulty: 'Intermedio',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Manejo Integrado de Plagas (MIP): 5 pasos antes de aplicar un insecticida',
    summary: 'El monitoreo semanal, las trampas cromáticas y los umbrales económicos protegen tu cosecha, tu bolsillo y a los polinizadores.',
    body: `Aplicar productos químicos "por calendario" sin revisar el cultivo aumenta costos, genera resistencia en plagas como mosca blanca (Bemisia tabaci) o trips y elimina enemigos naturales.

El enfoque MIP sigue una escalera lógica:
1. Identificación correcta: distingue si el daño es por insecto masticador, chupador, ácaro, hongo o deficiencia nutricional.
2. Monitoreo sistemático: revisa al menos 20 a 30 plantas distribuidas en el lote cada semana (envés de hojas jóvenes, brotes y flores).
3. Control cultural y físico: rotación de cultivos, eliminación de rastrojos enfermos, mallas antiáfidos y trampas amarillas/azules con pegamento.
4. Control biológico: favorece crisopas, mariquitas y parasitoides, o utiliza biocontroladores (Bacillus thuringiensis, Beauveria bassiana, Trichoderma).
5. Control químico racional: aplícalo solo al superar el umbral económico, rotando grupos toxicológicos (IRAC/FRAC), calibrando bien la bomba de mochila y respetando el período de carencia antes de cosecha.`,
    area: 'Sanidad Vegetal',
    cycle: 10,
    courseName: 'Manejo Integrado de Plagas (MIP)',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-19T11:20:00.000Z',
    updatedAt: '2026-12-19T11:20:00.000Z'
  },
  {
    id: 'art-cafe-sombra',
    resourceType: 'guia',
    difficulty: 'Intermedio',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Regulación de sombra y manejo de tejido en café agroforestal',
    summary: 'Claves agronómicas para equilibrar luz, sanidad contra roya (Hemileia vastatrix) y productividad sostenida en cafetales de altura.',
    body: `El café bajo sombra regulada es uno de los sistemas agroforestales más valiosos de Guatemala, pero una sombra excesiva (>50–60%) reduce la diferenciación floral y favorece humedad alta para enfermedades fungosas.

Puntos clave de manejo:
- Porcentaje de sombra ideal: entre 30% y 45% según altitud y nubosidad de la zona (menos sombra en zonas muy altas y nubladas; más sombra en zonas bajas y secas).
- Especies acompañantes: Inga spp. (cushín/chalum) aporta materia orgánica y fijación de nitrógeno; gravilea funciona bien como barrera rompevientos.
- Manejo de tejido productivo: planifica podas por lote o por surco (recepa, descope o poda selectiva) justo después de cosecha para mantener ramas jóvenes con buena carga y evitar el agotamiento bienal.
- Nutrición y pH: vigila el pH del suelo (ideal 5.5 a 6.5) para maximizar el aprovechamiento de fósforo y calcio.`,
    area: 'Producción de Cultivos',
    cycle: 7,
    courseName: 'Cultivos Agroforestales (Café, Cacao y Cardamomo)',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-19T16:10:00.000Z',
    updatedAt: '2026-12-19T16:10:00.000Z'
  },
  {
    id: 'art-primeros-ciclos',
    resourceType: 'guia',
    difficulty: 'Básico',
    resourceUrl: '',
    solutionSteps: '',
    title: 'Guía para estudiantes de primeros ciclos en Agronomía Agroestudiante',
    summary: 'Cómo conectar Química, Botánica y Prácticas Agronómicas desde el 1.° ciclo para llegar fuerte a Edafología, Riego y Fitopatología.',
    body: `Cuando empiezas Ingeniería en Agronomía es normal preguntarse para qué sirven tantos cursos de ciencias básicas en los primeros tres ciclos. La realidad en campo demuestra que todo está conectado:

- Química Inorgánica y Orgánica son la base directa de Edafología II, Fertilidad de Suelos y modo de acción de agroquímicos.
- Anatomía Vegetal y Botánica Sistemática te permiten reconocer familias botánicas, malezas y síntomas de enfermedades en Fitopatología.
- Cálculo, Física y Topografía se vuelven indispensables cuando llegas a Hidráulica, Conservación de Suelos y Sistemas de Riego.
- Prácticas Agronómicas I y II son tu mejor oportunidad para llevar una libreta de campo: anota fechas de siembra, dosis, plagas observadas y clima.`,
    area: 'Gestión y Tecnología',
    cycle: 1,
    courseName: 'Prácticas Agronómicas I',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T08:00:00.000Z',
    updatedAt: '2026-12-20T08:00:00.000Z'
  }
];

export const STARTER_QUESTIONS = [
  {
    id: 'foro-encalado-cafe',
    topic: 'Suelo con pH 4.8 en café joven: ¿puedo aplicar cal agrícola y fertilizante el mismo día?',
    details: 'Acabamos de recibir el análisis de suelo de un cafetal de 2 años y salió ácido (pH 4.8). Queremos corregir acidez y también abonar con fórmula completa al inicio de lluvias. ¿Se pueden mezclar o hay que esperar?',
    area: 'Suelos y Nutrición',
    courseName: 'Edafología II',
    crop: 'Café',
    instagramHandle: '',
    isPublic: true,
    ownerId: 'system_seed',
    authorName: 'Comunidad Agroestudiante',
    createdAt: '2026-12-20T08:30:00.000Z'
  },
  {
    id: 'foro-trampas-tomate',
    topic: '¿Qué color de trampas cromáticas recomiendan para mosca blanca y trips en tomate?',
    details: 'Estamos montando manejo integrado en un invernadero pequeño de tomate y queremos reducir aplicaciones químicas usando trampas con pegamento. ¿A qué altura se colocan y qué colores sirven para cada plaga?',
    area: 'Sanidad Vegetal',
    courseName: 'Manejo Integrado de Plagas (MIP)',
    crop: 'Tomate',
    instagramHandle: '',
    isPublic: true,
    ownerId: 'system_seed',
    authorName: 'Comunidad Agroestudiante',
    createdAt: '2026-12-20T09:15:00.000Z'
  },
  {
    id: 'foro-exceso-riego',
    topic: '¿Cómo saber en campo si estoy regando de más en un suelo franco-arcilloso?',
    details: 'No contamos aún con tensiómetros ni sensores de humedad. ¿Existe una prueba sencilla de campo antes de abrir la llave del riego para evitar pudrición de raíces?',
    area: 'Agua y Clima',
    courseName: 'Sistemas de Riego y Drenajes',
    crop: 'Hortalizas',
    instagramHandle: '',
    isPublic: true,
    ownerId: 'system_seed',
    authorName: 'Comunidad Agroestudiante',
    createdAt: '2026-12-20T10:15:00.000Z'
  }
];

export const STARTER_ANSWERS = [
  {
    id: 'ans-encalado-cafe-1',
    questionId: 'foro-encalado-cafe',
    body: 'No conviene aplicarlos juntos. Si mezclas cal con fertilizantes amoniacales o fosfatados se pierde nitrógeno por volatilización y el fósforo puede retrogradar a formas menos disponibles. Aplica primero la cal agrícola con humedad en el suelo y espera de 25 a 30 días antes de fertilizar. Puedes practicar el cálculo exacto en el ejercicio de encalado dentro de Edafología II.',
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T08:45:00.000Z'
  },
  {
    id: 'ans-trampas-tomate-1',
    questionId: 'foro-trampas-tomate',
    body: 'Usa trampas AMARILLAS para mosca blanca, pulgones y minadores, y trampas AZULES para trips. Colócalas a unos 10–15 cm por encima del ápice de las plantas (subiéndolas conforme crece el tomate), poniendo especial atención en puertas y cortinas de ventilación donde entran primero los insectos.',
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T09:40:00.000Z'
  },
  {
    id: 'ans-exceso-riego-1',
    questionId: 'foro-exceso-riego',
    body: 'Haz la prueba táctil a 15–20 cm de profundidad (zona radicular): toma un puñado de suelo y apriétalo. Si brilla, deja agua en tu palma o se comporta como plastilina pegajosa, todavía tiene exceso de humedad y NO debes regar. El momento ideal en suelo franco-arcilloso es cuando forma una bola firme que se desmorona fácilmente al presionarla con el pulgar.',
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T10:40:00.000Z'
  }
];
