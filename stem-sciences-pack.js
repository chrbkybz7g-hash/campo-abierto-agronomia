// Complete subject-accurate pack for Álgebra Superior, Cálculo I/II, Física I/II, Química, and Estadística
// Includes OpenStax / LibreTexts / UNAM open-access references, video lessons, 16:9 PPTX decks, PDF formula sheets, and solved exercises.

export const STEM_SCIENCES_RESOURCES = [
  // =========================================================================
  // ÁLGEBRA SUPERIOR (1.º CICLO) — CONTENIDO COMPLETO Y PURO DE ÁLGEBRA
  // =========================================================================
  {
    id: 'stem-alg-presentacion',
    resourceType: 'presentacion',
    difficulty: 'Básico',
    resourceUrl: '/materials/stem-alg-presentacion.pptx',
    solutionSteps: '',
    title: 'Presentación Completa (10 Diapositivas): Álgebra Superior — De Cero a Matrices y Logaritmos',
    summary: 'Clase visual 16:9 descargable en PowerPoint (.pptx) con los 8 módulos completos de Álgebra Superior: signos, polinomios, exponentes, factorización, ecuaciones, cuadráticas, matrices/Cramer y logaritmos.',
    body: `DIAPOSITIVA 1 — Módulo 1: Conjuntos numéricos, leyes de signos y jerarquía (Desde Cero)
• Jerarquía numérica: Naturales (ℕ) ⊂ Enteros (ℤ) ⊂ Racionales (ℚ) y junto con los Irracionales (𝕀) forman los Reales (ℝ).
• Leyes de signos: en suma/resta domina el de mayor valor absoluto; en multiplicación/división signos iguales dan + y distintos dan −.
• Jerarquía PEMDAS: Paréntesis → Exponentes → Multiplicación/División (de izquierda a derecha) → Suma/Resta.
• Cuidado clásico: −3² = −9 (sin paréntesis), mientras que (−3)² = +9.

DIAPOSITIVA 2 — Módulo 2: Lenguaje algebraico, términos semejantes y polinomios
• Una variable (x, A, n) permite generalizar presupuestos y áreas para cualquier finca o cultivo.
• Solo se suman o restan términos semejantes (mismas letras con los mismos exponentes); al sumar el exponente NO cambia.
• Al restar polinomios cambia el signo de cada término del sustraendo y ordena de mayor a menor grado.
• Ejemplo aplicado: un invernadero de (2x + 5) por (x + 3) m tiene área A(x) = 2x² + 11x + 15.

DIAPOSITIVA 3 — Módulo 3: Leyes de exponentes, radicales y notación científica
• Producto de igual base suma exponentes (aᵐ·aⁿ = aᵐ⁺ⁿ); cociente resta (aᵐ÷aⁿ = aᵐ⁻ⁿ); potencia de potencia multiplica ((aᵐ)ⁿ = aᵐⁿ).
• Exponente cero a⁰ = 1 (a ≠ 0); exponente negativo invierte la base (a⁻ⁿ = 1/aⁿ).
• Exponente fraccionario equivale a radical: a^(m/n) = ⁿ√(aᵐ), por ejemplo 27^(2/3) = (∛27)² = 9.
• Notación científica a × 10ⁿ (1 ≤ a < 10) expresa poblaciones microbianas (2.4 × 10⁷ UFC/g) y concentraciones [H⁺].

DIAPOSITIVA 4 — Módulo 4: Productos notables, factorización y fracciones algebraicas
• Productos notables: (a ± b)² = a² ± 2ab + b²  y  (a + b)(a − b) = a² − b².
• Estrategia de 4 pasos: 1) Factor Común primero; 2) 2 términos (diferencia de cuadrados o cubos); 3) 3 términos (trinomios); 4) 4 términos (agrupación).
• En fracciones racionales factoriza arriba y abajo completos antes de simplificar; jamás canceles sumandos.
• Ejemplo: 6x³ − 24x = 6x(x² − 4) = 6x(x + 2)(x − 2).

DIAPOSITIVA 5 — Módulo 5: Ecuaciones lineales, despeje de fórmulas y desigualdades
• Con fracciones, multiplica TODA la ecuación por el MCM de los denominadores desde el primer paso.
• Despeja fórmulas científicas (como C₁·V₁ = C₂·V₂ o Ce = V·A·Ef/10) invirtiendo el orden de PEMDAS.
• Regla de oro en desigualdades: si multiplicas o divides por un número NEGATIVO, invierte el sentido (< pasa a >).
• Notación de intervalo: [5.5, 6.5] indica rango cerrado de pH óptimo.

DIAPOSITIVA 6 — Módulo 6: Ecuaciones cuadráticas, discriminante y optimización
• Lleva siempre a forma estándar ax² + bx + c = 0 antes de factorizar o aplicar x = (−b ± √(b² − 4ac)) ÷ (2a).
• Discriminante Δ = b² − 4ac: Δ > 0 (2 raíces reales), Δ = 0 (1 raíz doble), Δ < 0 (sin raíces reales).
• Relaciones de Vieta para comprobar al instante: x₁ + x₂ = −b/a  y  x₁ · x₂ = c/a.
• Vértice parabólico x_v = −b ÷ (2a): halla la dosis de nitrógeno que maximiza el rendimiento del cultivo.

DIAPOSITIVA 7 — Módulo 7: Sistemas de ecuaciones, matrices y Regla de Cramer
• Determinante 2×2: D = det([[a, b], [c, d]]) = a·d − b·c. Si D ≠ 0 existe solución única.
• Regla de Cramer: reemplaza la columna de la incógnita por el vector independiente y divide: x = Dx/D, y = Dy/D.
• Multiplicación matricial: fila × columna (no conmutativa: A·B ≠ B·A).
• Aplicación en campo: mezclar exactamente 110 kg N + 46 kg P₂O₅ usando DAP (18-46-0) y Urea (46-0-0) ⇒ 100 kg DAP + 200 kg Urea.

DIAPOSITIVA 8 — Módulo 8: Funciones, gráficas, exponenciales y logaritmos (escala pH)
• Función lineal: y = mx + b con pendiente m = (y₂ − y₁) ÷ (x₂ − x₁).
• Definición inversa: y = bˣ ⇔ x = log_b(y) (argumento siempre estrictamente positivo y > 0).
• Leyes logarítmicas: log(MN) = log M + log N, log(M/N) = log M − log N, log(Mᵏ) = k·log M.
• Escala de acidez en suelos: pH = −log₁₀[H⁺]. Bajar de pH 6.0 a 5.0 multiplica por 10 la concentración de H⁺.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Álgebra Superior',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-21T10:00:00.000Z',
    updatedAt: '2026-12-21T16:05:00.000Z'
  },
  {
    id: 'stem-alg-formulario',
    resourceType: 'documento',
    difficulty: 'Básico',
    resourceUrl: '/materials/stem-alg-formulario.pdf',
    solutionSteps: '',
    title: 'Manual y Formulario PDF Completo (4 páginas): Álgebra Superior — 8 Módulos',
    summary: 'Manual ilustrado de 4 páginas listo para leer en pantalla completa o descargar e imprimir con todas las fórmulas, leyes y ejemplos de los 8 módulos.',
    body: `MANUAL Y FORMULARIO COMPLETO DE ESTUDIO — ÁLGEBRA SUPERIOR (8 MÓDULOS)

1. CONJUNTOS NUMÉRICOS, SIGNOS Y JERARQUÍA (PEMDAS)
• ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ   |   a/b ± c/d = (ad ± bc)/(bd)   |   −(b − c) = −b + c.

2. POLINOMIOS Y TÉRMINOS SEMEJANTES
• axⁿ + bxⁿ = (a + b)xⁿ   |   (a + b)(c + d) = ac + ad + bc + bd.

3. LEYES DE EXPONENTES Y RADICALES
• aᵐ · aⁿ = aᵐ⁺ⁿ   |   aᵐ ÷ aⁿ = aᵐ⁻ⁿ   |   (aᵐ)ⁿ = aᵐ·ⁿ
• a⁰ = 1 (a ≠ 0)   |   a⁻ⁿ = 1 ÷ aⁿ   |   a^(m/n) = ⁿ√(aᵐ).

4. PRODUCTOS NOTABLES Y FACTORIZACIÓN
• (a ± b)² = a² ± 2ab + b²   |   a² − b² = (a + b)(a − b)   |   a³ ± b³ = (a ± b)(a² ∓ ab + b²).

5. ECUACIONES LINEALES Y DESIGUALDADES
• Multiplica toda la ecuación por el MCM para quitar fracciones; al dividir una desigualdad entre un negativo, invierte el signo.

6. ECUACIÓN CUADRÁTICA Y OPTIMIZACIÓN (ax² + bx + c = 0)
• Fórmula general: x = (−b ± √(b² − 4ac)) ÷ (2a)   |   Discriminante Δ = b² − 4ac
• Vértice de la parábola: x_v = −b ÷ (2a), y_v = f(x_v).

7. MATRICES, DETERMINANTES Y SISTEMAS LINEALES
• Determinante 2×2: det([[a, b], [c, d]]) = a·d − b·c
• Regla de Cramer: x = Dx/D, y = Dy/D, z = Dz/D (siempre que D ≠ 0).

8. FUNCIONES LINEALES, EXPONENCIALES Y LOGARÍTMICAS
• Pendiente: m = (y₂ − y₁) ÷ (x₂ − x₁)   |   y = bˣ ⇔ x = log_b(y)
• log(MN) = log M + log N   |   log(M/N) = log M − log N   |   log(Mᵏ) = k·log M
• pH del suelo = −log₁₀[H⁺]  ⇔  [H⁺] = 10^(−pH).`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Álgebra Superior',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-21T10:02:00.000Z',
    updatedAt: '2026-12-21T16:05:00.000Z'
  },
  {
    id: 'stem-alg-openstax-precalculo',
    resourceType: 'documento',
    difficulty: 'Básico',
    resourceUrl: 'https://assets.openstax.org/oscms-prodcms/media/documents/Precalculo_2ed-WEB_R2h7jtX.pdf',
    solutionSteps: '',
    title: 'Libro Universitario OpenStax (PDF): Precálculo 2.ª ed. — Funciones, Polinomios, Logaritmos y Matrices',
    summary: 'Libro de texto universitario completo y gratuito en español (Rice University / OpenStax) con cientos de ejemplos resueltos de funciones, ecuaciones, logaritmos y sistemas matriciales.',
    body: `LIBRO UNIVERSITARIO ABIERTO EN ESPAÑOL — OPENSTAX (RICE UNIVERSITY)

Guía de capítulos recomendados para Álgebra Superior (1.º Semestre):
• Capítulo 1: Funciones, dominio, rango y tasas de cambio.
• Capítulo 2: Funciones lineales, pendiente y modelos de datos reales.
• Capítulo 3: Funciones polinomiales, cuadráticas y racionales (división sintética y raíces).
• Capítulo 4: Funciones exponenciales y logarítmicas (propiedades, ecuaciones y modelos).
• Capítulo 9: Sistemas de ecuaciones lineales, matrices, eliminación gaussiana y determinantes.

Pulsa «Abrir PDF oficial» arriba para leer o descargar el libro completo de OpenStax en español.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Álgebra Superior',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'OpenStax · Agroestudiante',
    createdAt: '2026-12-21T10:04:00.000Z',
    updatedAt: '2026-12-21T10:04:00.000Z'
  },
  {
    id: 'stem-alg-libretexts',
    resourceType: 'guia',
    difficulty: 'Básico',
    resourceUrl: 'https://espanol.libretexts.org/Bookshelves/Matematicas/Algebra/Libro%3A_Algebra_y_Trigonometria_(OpenStax)',
    solutionSteps: '',
    title: 'Libro Interactivo en Línea (LibreTexts / OpenStax): Álgebra y Trigonometría en Español',
    summary: 'Edición abierta en español capítulo por capítulo: factorización (Cap. 1), ecuaciones lineales y cuadráticas (Cap. 2), logaritmos (Cap. 6) y matrices/Cramer (Cap. 11).',
    body: `TEXTO UNIVERSITARIO ABIERTO — LIBRETEXTS ESPAÑOL (CC BY 4.0)

Ideal para consultar un tema puntual sin descargar archivos pesados:
• Capítulo 1: Prerrequisitos algebraicos, exponentes, radicales y factorización paso a paso.
• Capítulo 2: Ecuaciones lineales, números complejos, ecuaciones cuadráticas y desigualdades.
• Capítulo 6: Funciones exponenciales y logarítmicas.
• Capítulo 11: Sistemas de ecuaciones, matrices, eliminación de Gauss-Jordan y Regla de Cramer.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Álgebra Superior',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'LibreTexts / OpenStax · Agroestudiante',
    createdAt: '2026-12-21T10:06:00.000Z',
    updatedAt: '2026-12-21T10:06:00.000Z'
  },
  {
    id: 'stem-alg-unam-matrices',
    resourceType: 'documento',
    difficulty: 'Intermedio',
    resourceUrl: 'https://repositorio.unam.mx/contenidos/5065839',
    solutionSteps: '',
    title: 'Recurso Universitario UNAM: Ecuaciones lineales, Vectores y Matrices',
    summary: 'Unidad de aprendizaje oficial de la UNAM en acceso abierto sobre sistemas de ecuaciones lineales, álgebra matricial y operaciones con vectores.',
    body: `RECURSO UNIVERSITARIO VERIFICADO — REPOSITORIO UNAM

Material universitario diseñado para estudiantes de primer año de ingeniería y ciencias:
• Planteamiento matricial A·X = B de sistemas lineales.
• Suma, resta y multiplicación de matrices.
• Interpretación práctica de soluciones únicas, infinitas o sistemas inconsistentes.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Álgebra Superior',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'UNAM · Agroestudiante',
    createdAt: '2026-12-21T10:08:00.000Z',
    updatedAt: '2026-12-21T10:08:00.000Z'
  },
  {
    id: 'stem-alg-vid-cuadratica',
    resourceType: 'video',
    difficulty: 'Básico',
    resourceUrl: 'https://www.youtube.com/watch?v=BxrJmKdPHRs',
    solutionSteps: '',
    title: 'Video clase: Ecuación cuadrática por fórmula general paso a paso',
    summary: 'Aprende a identificar coeficientes a, b, c, sustituir sin errores de signos y calcular las dos raíces reales usando la fórmula cuadrática.',
    body: `GUÍA DE LA VIDEOCLASE — ÁLGEBRA SUPERIOR

Qué dominarás con este video (Matemáticas profe Alex):
1. Ordenar cualquier ecuación de segundo grado a la forma estándar ax² + bx + c = 0.
2. Identificar correctamente los signos de a, b y c antes de sustituir en x = (−b ± √(b² − 4ac)) ÷ (2a).
3. Evaluar el discriminante y simplificar las dos soluciones x₁ y x₂.

Consejo de estudio: pausa el video antes de la comprobación e intenta resolver 2x² − 7x + 3 = 0 en tu cuaderno.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Álgebra Superior',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Matemáticas profe Alex · Agroestudiante',
    createdAt: '2026-12-21T10:10:00.000Z',
    updatedAt: '2026-12-21T10:10:00.000Z'
  },
  {
    id: 'stem-alg-vid-cramer',
    resourceType: 'video',
    difficulty: 'Intermedio',
    resourceUrl: 'https://www.youtube.com/watch?v=8Vx3KQj7bd0',
    solutionSteps: '',
    title: 'Video clase: Sistemas de ecuaciones 3×3 por Determinantes (Regla de Cramer)',
    summary: 'Tutorial claro paso a paso para armar la matriz de coeficientes, calcular determinantes 3×3 y hallar x, y, z con la Regla de Cramer.',
    body: `GUÍA DE LA VIDEOCLASE — ÁLGEBRA SUPERIOR (MATRICES Y DETERMINANTES)

En esta clase practicarás:
• Cómo pasar un sistema de 3 ecuaciones con 3 incógnitas a forma matricial.
• Cálculo del determinante general D y los determinantes Dx, Dy y Dz usando la Regla de Sarrus.
• Verificación de la solución sustituyendo x, y, z en las ecuaciones originales.

Este método es exactamente el que usarás más adelante para balancear mezclas de 3 fertilizantes (N, P₂O₅ y K₂O simultáneamente).`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Álgebra Superior',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Matemáticas profe Alex · Agroestudiante',
    createdAt: '2026-12-21T10:12:00.000Z',
    updatedAt: '2026-12-21T10:12:00.000Z'
  },
  {
    id: 'stem-alg-ej-parcial',
    resourceType: 'ejercicio',
    difficulty: 'Básico',
    resourceUrl: '',
    title: 'Ejercicios resueltos de Álgebra Superior: Factorización, Cuadrática, Determinante 2×2 y Logaritmos',
    summary: '4 ejercicios tipo examen parcial de Álgebra Superior con procedimiento matemático detallado paso a paso.',
    body: `PRÁCTICA TIPO PARCIAL — ÁLGEBRA SUPERIOR

Resuelve los siguientes 4 ejercicios en tu cuaderno antes de desplegar la solución paso a paso:

1. FACTORIZACIÓN:
   Factoriza completamente:  a) 16x² − 25     b) x² − 7x + 12

2. ECUACIÓN CUADRÁTICA (Fórmula General):
   Resuelve:  2x² − 5x − 3 = 0  e indica el valor de su discriminante Δ.

3. MATRIZ Y DETERMINANTE 2×2 (Regla de Cramer):
   Resuelve el sistema lineal:
   3x + 2y = 16
   2x − y = 6

4. ECUACIÓN LOGARÍTMICA:
   Despeja x en:  log₂(x − 1) = 4`,
    solutionSteps: `SOLUCIÓN PASO A PASO

1. FACTORIZACIÓN:
a) 16x² − 25 es diferencia de cuadrados (a² − b² con a = 4x, b = 5):
   16x² − 25 = (4x + 5)(4x − 5).
b) x² − 7x + 12: buscamos dos números que sumen −7 y multipliquen +12 → (−3) y (−4):
   x² − 7x + 12 = (x − 3)(x − 4).

2. ECUACIÓN CUADRÁTICA (2x² − 5x − 3 = 0):
Identificamos a = 2, b = −5, c = −3.
Discriminante: Δ = (−5)² − 4(2)(−3) = 25 + 24 = 49 (Δ > 0 → 2 raíces reales distintas).
Fórmula general: x = [−(−5) ± √49] ÷ (2·2) = (5 ± 7) ÷ 4.
• x₁ = (5 + 7) ÷ 4 = 12 ÷ 4 = 3
• x₂ = (5 − 7) ÷ 4 = −2 ÷ 4 = −1/2 (−0.5).

3. REGLA DE CRAMER (3x + 2y = 16 ; 2x − y = 6):
• D  = (3)(−1) − (2)(2) = −3 − 4 = −7
• Dx = (16)(−1) − (2)(6) = −16 − 12 = −28
• Dy = (3)(6) − (16)(2) = 18 − 32 = −14
Solución única:
• x = Dx ÷ D = (−28) ÷ (−7) = 4
• y = Dy ÷ D = (−14) ÷ (−7) = 2
Comprobación: 3(4) + 2(2) = 16 ✓  y  2(4) − 2 = 6 ✓.

4. ECUACIÓN LOGARÍTMICA (log₂(x − 1) = 4):
Pasamos a forma exponencial:
x − 1 = 2⁴
x − 1 = 16
x = 17. (Verificamos que x − 1 = 16 > 0 ✓).`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Álgebra Superior',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-21T10:14:00.000Z',
    updatedAt: '2026-12-21T10:14:00.000Z'
  },

  // =========================================================================
  // CÁLCULO I (2.º CICLO)
  // =========================================================================
  {
    id: 'stem-calc1-presentacion',
    resourceType: 'presentacion',
    difficulty: 'Intermedio',
    resourceUrl: '/materials/stem-calc1-presentacion.pptx',
    solutionSteps: '',
    title: 'Presentación: Cálculo I para Agronomía — 8 Módulos Completos (10 Diapositivas)',
    summary: 'Diapositivas 16:9 descargables (.pptx) sobre funciones agronómicas, límites 0/0, continuidad, derivada, reglas de derivación, regla de la cadena y optimización.',
    body: `DIAPOSITIVA 1 — Funciones reales y modelos agronómicos continuos
• Cada entrada x (dosis, tiempo, lámina) produce una salida única f(x) (rendimiento, biomasa, volumen).
• Dominio físico en campo acota x ≥ 0; modelos clave: C(x) lineal, Y(x) cuadrático y P(t) exponencial/logístico.
• La composición f(g(x)) enlaza procesos agrícolas acoplados como riego, humedad del suelo y rendimiento.

DIAPOSITIVA 2 — Límites, límites laterales e indeterminaciones 0/0
• lim(x→a) f(x) = L existe únicamente si los límites laterales izquierdo (a⁻) y derecho (a⁺) son iguales.
• Ante la indeterminación 0/0, factoriza o racionaliza antes de sustituir: lim(x→2) (x²−4)/(x−2) = 4.
• Límites al infinito determinan asíntotas horizontales como el rendimiento tope en la curva de Mitscherlich.

DIAPOSITIVA 3 — Continuidad, Teorema del Valor Intermedio y asíntotas
• Continuidad en a requiere: 1) f(a) definida, 2) existe lim(x→a) f(x), y 3) lim(x→a) f(x) = f(a).
• Distingue discontinuidades evitables (hueco), de salto (tarifas por tramo) e infinitas (asíntotas verticales).
• El TVI garantiza al menos una raíz en [a, b] cuando f es continua y cambia de signo entre f(a) y f(b).

DIAPOSITIVA 4 — La derivada como razón de cambio instantánea
• Razón promedio = pendiente de secante Δy/Δx; derivada f'(x) = lim(h→0) [f(x+h) − f(x)] ÷ h = pendiente de tangente.
• Toda función derivable en un punto es continua allí, pero esquinas o cúspides impiden la derivabilidad.
• En agronomía, Y'(x) representa la respuesta marginal: kg extra de cosecha por kg adicional de fertilizante.

DIAPOSITIVA 5 — Reglas algebraicas: potencias, producto y cociente
• Constante: d/dx(c) = 0; Potencias: d/dx(a·xⁿ) = a·n·xⁿ⁻¹ (para exponentes enteros, negativos o fraccionarios).
• Regla del producto: (u·v)' = u'·v + u·v'; Regla del cociente: (u/v)' = (u'·v − u·v') ÷ v².
• Permite derivar costos unitarios C̄(x) = C(x)/x para hallar el volumen de producción de costo mínimo.

DIAPOSITIVA 6 — Regla de la cadena, trascendentes y derivación implícita
• Regla de la cadena: d/dx[f(g(x))] = f'(g(x)) · g'(x) (derivada exterior evaluada por derivada interior).
• Exponenciales y logaritmos: d/dx(eᵘ) = eᵘ·u' y d/dx(ln u) = u'/u; trigonométricas: (sin x)' = cos x, (cos x)' = −sin x.
• Tasas relacionadas vinculan velocidades de cambio en llenado de reservorios y curvas de degradación C(t) = C₀·e^(−kt).

DIAPOSITIVA 7 — Análisis de curvas: máximos, mínimos e inflexión
• Los puntos críticos cumplen f'(c) = 0 o f'(c) indefinida dentro del dominio.
• Criterio de 2.ª derivada: f''(c) < 0 confirma MÁXIMO local (cóncava abajo); f''(c) > 0 confirma MÍNIMO local.
• El punto de inflexión (f'' = 0 con cambio de signo) señala el pico de velocidad de crecimiento en cultivos.

DIAPOSITIVA 8 — Optimización aplicada y dosis óptima económica
• Máximo agronómico en Y(x) = a + bx − cx²: Y'(x) = 0 ⇒ x*_agro = b ÷ (2c) (ej. 160 kg N/ha).
• Óptimo económico maximiza utilidad U(x) = P_y·Y(x) − P_x·x − CF ⇒ Y'(x) = P_x ÷ P_y (siempre x*_econ < x*_agro).
• También optimiza geometría de invernaderos, cercas y canales para ahorrar material y presupuesto.`,
    area: 'Ciencias Básicas',
    cycle: 2,
    courseName: 'Cálculo I',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-21T10:16:00.000Z',
    updatedAt: '2026-12-27T12:08:00.000Z'
  },
  {
    id: 'stem-calc1-formulario',
    resourceType: 'documento',
    difficulty: 'Intermedio',
    resourceUrl: '/materials/stem-calc1-formulario.pdf',
    solutionSteps: '',
    title: 'Manual y Formulario PDF: Cálculo I para Agronomía (4 páginas)',
    summary: 'Formulario universitario descargable de 4 páginas con límites, continuidad, tabla de derivadas, regla de la cadena y optimización agronómica de dosis.',
    body: `MANUAL Y FORMULARIO COMPLETO — CÁLCULO I PARA AGRONOMÍA (4 PÁGINAS)

1. Funciones y modelos continuos: dominio físico en campo, modelos lineales, cuadráticos, exponenciales y logísticos.
2. Límites y formas 0/0: límites laterales, factorización, conjugado y asíntotas horizontales (curva de Mitscherlich).
3. Continuidad y TVI: las 3 condiciones de continuidad, clasificación de discontinuidades y localización de raíces.
4. Definición de derivada: límite del cociente incremental, recta tangente y significado de respuesta marginal.
5. Reglas de derivación: tabla completa de potencias, suma, producto (u'v + uv') y cociente ((u'v − uv')/v²).
6. Regla de la cadena y trascendentes: derivadas de eᵘ, ln u, sin u, cos u y tasas relacionadas en hidráulica.
7. Análisis de curvas: puntos críticos, criterio de 1.ª y 2.ª derivada, concavidad y puntos de inflexión.
8. Optimización agronómica: dosis de máximo físico x* = b/(2c) vs. dosis óptima económica Y'(x) = P_x/P_y.`,
    area: 'Ciencias Básicas',
    cycle: 2,
    courseName: 'Cálculo I',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-27T12:09:00.000Z',
    updatedAt: '2026-12-27T12:09:00.000Z'
  },
  {
    id: 'stem-calc1-openstax',
    resourceType: 'documento',
    difficulty: 'Intermedio',
    resourceUrl: 'https://assets.openstax.org/oscms-prodcms/media/documents/Calculo_volumen_1_-_WEB_vGHB4xK.pdf',
    solutionSteps: '',
    title: 'Libro Universitario OpenStax (PDF): Cálculo Volumen 1 en Español',
    summary: 'Libro de texto universitario completo (OpenStax / Rice University) sobre límites, continuidad, reglas de derivación y aplicaciones de la derivada.',
    body: `LIBRO UNIVERSITARIO ABIERTO — OPENSTAX CÁLCULO VOLUMEN 1

Capítulos clave para Cálculo I (2.º Semestre):
• Capítulo 2: Límites, leyes de límites y continuidad.
• Capítulo 3: Derivadas, regla del producto, cociente y regla de la cadena.
• Capítulo 4: Aplicaciones de derivadas (tasas relacionadas, máximos, mínimos y optimización).`,
    area: 'Ciencias Básicas',
    cycle: 2,
    courseName: 'Cálculo I',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'OpenStax · Agroestudiante',
    createdAt: '2026-12-21T10:18:00.000Z',
    updatedAt: '2026-12-21T10:18:00.000Z'
  },
  {
    id: 'stem-calc1-video',
    resourceType: 'video',
    difficulty: 'Básico',
    resourceUrl: 'https://www.youtube.com/watch?v=uK4-s0ojHFg',
    solutionSteps: '',
    title: 'Video clase: ¿Qué es la derivada? Concepto geométrico e interpretación práctica',
    summary: 'Entiende desde cero el significado real de la derivada como pendiente de la tangente y razón instantánea de cambio.',
    body: `GUÍA DE LA VIDEOCLASE — CÁLCULO I

Antes de memorizar fórmulas, esta clase explica visualmente qué mide una derivada y por qué cuando la derivada vale cero encontramos el punto más alto (máximo rendimiento) o más bajo (mínimo costo) de una curva.`,
    area: 'Ciencias Básicas',
    cycle: 2,
    courseName: 'Cálculo I',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Matemáticas profe Alex · Agroestudiante',
    createdAt: '2026-12-21T10:20:00.000Z',
    updatedAt: '2026-12-21T10:20:00.000Z'
  },

  // =========================================================================
  // CÁLCULO II (3.º CICLO)
  // =========================================================================
  {
    id: 'stem-calc2-presentacion',
    resourceType: 'presentacion',
    difficulty: 'Intermedio',
    resourceUrl: '/materials/stem-calc2-presentacion.pptx',
    solutionSteps: '',
    title: 'Presentación: Cálculo II — Integrales Definidas, Técnicas y Volúmenes de Riego',
    summary: 'Diapositivas 16:9 descargables (.pptx) sobre antiderivadas, Teorema Fundamental del Cálculo, sustitución e integración por partes.',
    body: `DIAPOSITIVA 1 — Antiderivada e integral indefinida
• Integrar es el proceso inverso de derivar: ∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C (para n ≠ −1).
• Casos especiales clave: ∫ (1/x) dx = ln|x| + C   y   ∫ eˣ dx = eˣ + C.
• Siempre añade la constante de integración + C en integrales indefinidas.

DIAPOSITIVA 2 — Teorema Fundamental e integral definida
• ∫ₐᵇ f(x) dx = F(b) − F(a), donde F'(x) = f(x).
• Representa el área exacta bajo la curva f(x) entre x = a y x = b.
• En hidrología y riego: integrar el caudal Q(t) respecto al tiempo entrega el volumen acumulado V = ∫ Q(t) dt en m³.

DIAPOSITIVA 3 — Métodos de integración más usados
• Sustitución (cambio de variable u): transforma ∫ f(g(x))·g'(x) dx en ∫ f(u) du.
• Integración por partes: ∫ u dv = u·v − ∫ v du (regla ILATE para elegir u).
• Área entre dos curvas: A = ∫ₐᵇ [f(x) − g(x)] dx (función superior menos inferior).`,
    area: 'Ciencias Básicas',
    cycle: 3,
    courseName: 'Cálculo II',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-21T10:22:00.000Z',
    updatedAt: '2026-12-21T10:22:00.000Z'
  },
  {
    id: 'stem-calc2-openstax',
    resourceType: 'documento',
    difficulty: 'Intermedio',
    resourceUrl: 'https://assets.openstax.org/oscms-prodcms/media/documents/Calculo_volumen_2_-_WEB_8JoonWk.pdf',
    solutionSteps: '',
    title: 'Libro Universitario OpenStax (PDF): Cálculo Volumen 2 en Español',
    summary: 'Texto universitario completo en PDF (OpenStax) sobre integrales definidas, áreas, volúmenes y técnicas de integración.',
    body: `LIBRO UNIVERSITARIO ABIERTO — OPENSTAX CÁLCULO VOLUMEN 2

Capítulos recomendados para Cálculo II (3.º Semestre):
• Capítulo 1: Integración, sumas de Riemann y Teorema Fundamental del Cálculo.
• Capítulo 2: Aplicaciones de la integración (áreas entre curvas, volúmenes y trabajo).
• Capítulo 3: Técnicas de integración (sustitución, por partes y fracciones parciales).`,
    area: 'Ciencias Básicas',
    cycle: 3,
    courseName: 'Cálculo II',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'OpenStax · Agroestudiante',
    createdAt: '2026-12-21T10:24:00.000Z',
    updatedAt: '2026-12-21T10:24:00.000Z'
  },
  {
    id: 'stem-calc2-video',
    resourceType: 'video',
    difficulty: 'Intermedio',
    resourceUrl: 'https://www.youtube.com/watch?v=TocqVkBzDrA',
    solutionSteps: '',
    title: 'Video clase: Integrales definidas — Introducción y evaluación paso a paso',
    summary: 'Aprende a aplicar la Regla de Barrow F(b) − F(a) paso a paso en integrales definidas.',
    body: `GUÍA DE LA VIDEOCLASE — CÁLCULO II

Repasa cómo encontrar primero la antiderivada y evaluar cuidadosamente los límites superior e inferior cuidando los signos negativos.`,
    area: 'Ciencias Básicas',
    cycle: 3,
    courseName: 'Cálculo II',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Matemáticas profe Alex · Agroestudiante',
    createdAt: '2026-12-21T10:26:00.000Z',
    updatedAt: '2026-12-21T10:26:00.000Z'
  },

  // =========================================================================
  // FÍSICA I (3.º CICLO) Y FÍSICA II (4.º CICLO)
  // =========================================================================
  {
    id: 'stem-fis1-openstax',
    resourceType: 'documento',
    difficulty: 'Intermedio',
    resourceUrl: 'https://assets.openstax.org/oscms-prodcms/media/documents/FisicaUniversitariaVolumen1-WEB_JDl3rTk.pdf',
    solutionSteps: '',
    title: 'Libro Universitario OpenStax (PDF): Física Universitaria Volumen 1 (Mecánica y Fluidos)',
    summary: 'Libro de física universitaria en español con capítulos completos de vectores, Leyes de Newton, trabajo, potencia mecánica y mecánica de fluidos.',
    body: `LIBRO UNIVERSITARIO ABIERTO — OPENSTAX FÍSICA UNIVERSITARIA VOL. 1

Capítulos clave para Física I (3.º Ciclo) y Física II (4.º Ciclo):
• Capítulos 1–4: Unidades, vectores y cinemática.
• Capítulos 5–7: Leyes de Newton (F = m·a), fricción, trabajo (W = F·d), energía y potencia (P = F·v).
• Capítulo 14: Mecánica de fluidos, presión hidrostática (P = ρ·g·h), continuidad y Bernoulli.`,
    area: 'Ciencias Básicas',
    cycle: 3,
    courseName: 'Física I (General)',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'OpenStax · Agroestudiante',
    createdAt: '2026-12-21T10:28:00.000Z',
    updatedAt: '2026-12-21T10:28:00.000Z'
  },
  {
    id: 'stem-calc2-formulario',
    resourceType: 'documento',
    difficulty: 'Intermedio',
    resourceUrl: '/materials/stem-calc2-formulario.pdf',
    solutionSteps: '',
    title: 'Formulario PDF de Cálculo II: Integrales, Técnicas y Volúmenes de Riego (4 páginas)',
    summary: 'Formulario descargable en PDF con tablas de antiderivadas, Teorema Fundamental del Cálculo, sustitución, integración por partes y caudales.',
    body: `FORMULARIO DE ESTUDIO — CÁLCULO II

1. ANTIDERIVADAS FUNDAMENTALES
• ∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C  (n ≠ −1)   |   ∫ (1/x) dx = ln|x| + C
• ∫ eˣ dx = eˣ + C   |   ∫ sen(x) dx = −cos(x) + C   |   ∫ cos(x) dx = sen(x) + C

2. TEOREMA FUNDAMENTAL DEL CÁLCULO Y ÁREAS
• ∫ₐᵇ f(x) dx = F(b) − F(a), donde F'(x) = f(x).
• Área entre dos curvas: A = ∫ₐᵇ [f(x) − g(x)] dx.

3. TÉCNICAS DE INTEGRACIÓN
• Sustitución: ∫ f(g(x))·g'(x) dx = ∫ f(u) du.
• Integración por partes: ∫ u dv = u·v − ∫ v du (regla ILATE).

4. APLICACIÓN HIDROLÓGICA EN RIEGO
• Volumen acumulado de bombeo o lluvia: V = ∫ Q(t) dt (en m³).`,
    area: 'Ciencias Básicas',
    cycle: 3,
    courseName: 'Cálculo II',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-29T19:38:00.000Z',
    updatedAt: '2026-12-29T19:38:00.000Z'
  },
  {
    id: 'stem-fis1-presentacion',
    resourceType: 'presentacion',
    difficulty: 'Básico',
    resourceUrl: '/materials/stem-fis1-presentacion.pptx',
    solutionSteps: '',
    title: 'Presentación: Física I (General) — Mecánica Aplicada a Maquinaria Agrícola (10 Diapositivas)',
    summary: 'Diapositivas 16:9 descargables (.pptx) sobre unidades agrícolas, vectores de tiro, cinemática, Leyes de Newton, potencia en HP/kW y torque.',
    body: `DIAPOSITIVA 1 — Magnitudes y unidades agrícolas
Conversiones clave en campo: 1 ha = 10,000 m², 1 mz ≈ 0.70 ha, 1 HP = 745.7 W y 1 bar ≈ 14.5 PSI.

DIAPOSITIVA 2 — Vectores y fuerzas de tracción
Descomposición de fuerzas en el enganche de tres puntos del tractor: Fx = F·cos(θ) y Fy = F·sen(θ).

DIAPOSITIVA 3 — Cinemática en labores de campo
Relación v = d / t para calibrar velocidad de avance del tractor y dosificación de aspersores (L/ha).

DIAPOSITIVA 4 — Leyes de Newton y fricción en suelo
F = m·a y resistencia de tiro suelo-implemento; importancia del lastre para mantener el patinaje óptimo entre 10% y 15%.

DIAPOSITIVA 5 — Trabajo, energía y potencia mecánica
Trabajo W = F·d·cos(θ) y potencia útil P = F·v para dimensionar tractores en barra de tiro y toma de fuerza (TDF).

DIAPOSITIVA 6 — Torque, estática y centro de gravedad
Momento τ = r × F en mantenimiento mecánico y cálculo de estabilidad para evitar vuelcos en laderas.

DIAPOSITIVA 7 — Impulso, momento e inercia
Inercia rotacional en volantes de picadoras de pasto y fuerzas dinámicas al frenar remolques cargados.

DIAPOSITIVA 8 — Aplicación integral en finca
Cálculo completo de fuerza de tiro, potencia al motor (HP) y consumo estimado en una jornada de labranza.`,
    area: 'Ciencias Básicas',
    cycle: 3,
    courseName: 'Física I (General)',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-29T19:38:00.000Z',
    updatedAt: '2026-12-29T19:38:00.000Z'
  },
  {
    id: 'stem-fis1-formulario',
    resourceType: 'documento',
    difficulty: 'Básico',
    resourceUrl: '/materials/stem-fis1-formulario.pdf',
    solutionSteps: '',
    title: 'Formulario PDF de Física I (General): Vectores, Dinámica, Potencia y Torque (4 páginas)',
    summary: 'Formulario descargable en PDF con conversiones agrícolas, ecuaciones de cinemática, Leyes de Newton, potencia mecánica y estabilidad.',
    body: `FORMULARIO DE ESTUDIO — FÍSICA I (GENERAL)

1. CONVERSIONES AGRÍCOLAS Y MECÁNICAS
• 1 ha = 10,000 m² = 1.43 mz   |   1 HP = 745.7 W ≈ 0.746 kW   |   1 bar = 100 kPa ≈ 14.5 PSI

2. VECTORES Y CINEMÁTICA
• Fx = F·cos(θ),  Fy = F·sen(θ),  R = √(Rx² + Ry²)
• MRU: d = v·t   |   MRUA: v = v₀ + a·t,  d = v₀·t + ½·a·t²

3. DINÁMICA, TRABAJO Y POTENCIA
• ΣF = m·a   |   Fricción: fr = μ·N
• Trabajo: W = F·d·cos(θ)   |   Potencia: P = W ÷ t = F·v

4. TORQUE Y ESTÁTICA
• τ = r·F·sen(θ)   |   Equilibrio: ΣF = 0 y Στ = 0`,
    area: 'Ciencias Básicas',
    cycle: 3,
    courseName: 'Física I (General)',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-29T19:38:00.000Z',
    updatedAt: '2026-12-29T19:38:00.000Z'
  },
  {
    id: 'stem-fis2-formulario',
    resourceType: 'documento',
    difficulty: 'Intermedio',
    resourceUrl: '/materials/stem-fis2-formulario.pdf',
    solutionSteps: '',
    title: 'Formulario PDF de Física II (Aplicada): Fluidos, Presión, Bombeo, Calor y Electricidad',
    summary: 'Formulario descargable en PDF con las ecuaciones y conversiones clave de hidráulica básica, termodinámica de invernaderos y motores de riego.',
    body: `FORMULARIO DE ESTUDIO — FÍSICA II (APLICADA)

1. HIDROSTÁTICA Y PRESIÓN EN RIEGO
• Presión: P = F ÷ A (Pascales, N/m²)   |   Presión hidrostática: P = ρ · g · h
• Equivalencias rápidas: 10 mca ≈ 1 bar ≈ 14.5 PSI ≈ 100 kPa.

2. DINÁMICA DE FLUIDOS EN TUBERÍAS
• Caudal: Q = V ÷ t = A · v   |   Continuidad: A₁·v₁ = A₂·v₂
• Conversión rápida de caudal: L/s × 3.6 = m³/h.
• Potencia de bomba: P (kW) = (Q [L/s] × H [mca]) ÷ (102 × Eficiencia).

3. TERMODINÁMICA Y ELECTRICIDAD EN FINCA
• Calor sensible: Q = m · c · ΔT (enfriamiento poscosecha e invernaderos).
• Ley de Ohm: V = I · R   |   Potencia eléctrica: P = V · I (Watts).`,
    area: 'Ciencias Básicas',
    cycle: 4,
    courseName: 'Física II (Aplicada)',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-21T10:30:00.000Z',
    updatedAt: '2026-12-21T10:30:00.000Z'
  },
  {
    id: 'stem-fis2-video',
    resourceType: 'video',
    difficulty: 'Intermedio',
    resourceUrl: 'https://www.youtube.com/watch?v=gFkw5Zf7vz4',
    solutionSteps: '',
    title: 'Video clase: Presión hidrostática y mecánica de fluidos (P = ρ·g·h)',
    summary: 'Explicación visual del principio fundamental de la hidrostática, base para diseñar reservorios y redes de riego por gravedad.',
    body: `GUÍA DE LA VIDEOCLASE — FÍSICA II (APLICADA)

Observa cómo la presión en el fondo de un reservorio o tubería depende únicamente de la densidad del agua y la altura vertical h, no del ancho del tanque.`,
    area: 'Ciencias Básicas',
    cycle: 4,
    courseName: 'Física II (Aplicada)',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Profesor Sergio Llanos · Agroestudiante',
    createdAt: '2026-12-21T10:32:00.000Z',
    updatedAt: '2026-12-21T10:32:00.000Z'
  },

  // =========================================================================
  // QUÍMICA INORGÁNICA (1.º CICLO) Y QUÍMICA ORGÁNICA (2.º CICLO)
  // =========================================================================
  {
    id: 'stem-qi-presentacion',
    resourceType: 'presentacion',
    difficulty: 'Básico',
    resourceUrl: '/materials/stem-qi-presentacion.pptx',
    solutionSteps: '',
    title: 'Presentación Completa (10 Diapositivas): Química Inorgánica — De Átomos y Nutrientes a Fertirriego y pH',
    summary: 'Clase visual 16:9 descargable en PowerPoint (.pptx) con los 8 módulos completos: 17 elementos esenciales, nomenclatura de sales, mol/masa molar, estequiometría, ppm/diluciones, pH, tanques A/B y calidad de agua (CE/RAS).',
    body: `DIAPOSITIVA 1 — Módulo 1: Estructura Atómica, Tabla Periódica y los 17 Nutrientes Vegetales
• Protones = Z (identidad del elemento); Neutrones = A − Z; Electrones = Z − carga (cationes + pierden e⁻).
• 17 elementos esenciales: estructurales (C, H, O), macro primarios (N, P, K), secundarios (Ca, Mg, S) y 8 micros.
• Las arcillas y humus del suelo tienen carga NEGATIVA (−), reteniendo cationes (+) como K⁺, Ca²⁺, Mg²⁺ y NH₄⁺.
• Por carga negativa, el nitrato (NO₃⁻) se lixivia mucho más fácil con lluvias intensas.

DIAPOSITIVA 2 — Módulo 2: Enlaces Químicos, Estados de Oxidación y Nomenclatura de Sales
• Enlace iónico (sales fertilizantes como KCl, Ca(NO₃)₂): se disocian en agua elevando la Conductividad Eléctrica (CE).
• 6 iones poliatómicos clave: NH₄⁺, NO₃⁻, SO₄²⁻, PO₄³⁻, CO₃²⁻ y OH⁻.
• Neutralidad eléctrica: cruza cargas usando paréntesis cuando el ion poliatómico se repite (ej. Ca(NO₃)₂).
• Cal agrícola (CaCO₃) sube el pH neutralizando acidez; Yeso agrícola (CaSO₄·2H₂O) aporta Ca sin subir el pH.

DIAPOSITIVA 3 — Módulo 3: El Mol, Masa Molar y Composición Porcentual de Fertilizantes
• 1 mol = 6.022 × 10²³ partículas y pesa en gramos exactamente su Masa Molar (MM): n = m ÷ MM.
• En sales hidratadas (MgSO₄·7H₂O, MM = 246.4 g/mol) suma siempre las moléculas de agua cristalina (18 g/mol c/u).
• Composición porcentual demuestra por qué Urea CO(NH₂)₂ aporta 46.7 % N y (NH₄)₂SO₄ aporta 21.2 % N.
• Conversiones comerciales: P = P₂O₅ × 0.436  y  K = K₂O × 0.83.

DIAPOSITIVA 4 — Módulo 4: Reacciones Químicas, Balanceo y Estequiometría Agrícola
• Orden de balanceo por tanteo: Metales → No metales → Hidrógeno → Oxígeno (solo modificar coeficientes!).
• Puente estequiométrico universal: gramos A → moles A → moles B (ecuación balanceada) → gramos B.
• Neutralización de acidez: CaCO₃ + 2 H⁺ → Ca²⁺ + H₂O + CO₂↑ (100 g de cal neutralizan 2 moles de H⁺).
• El reactivo limitante se agota primero y define el rendimiento máximo teórico (%R = Real ÷ Teórico × 100).

DIAPOSITIVA 5 — Módulo 5: Soluciones Acuosas — Molaridad, ppm (mg/L) y Diluciones
• Molaridad M = n(mol) ÷ V(L) (convierte siempre mL a Litros dividiendo entre 1,000).
• Atajo maestro en fertirriego: 1 ppm = 1 mg/L = 1 gramo en 1,000 litros (1 m³).
• Dosis comercial: Producto (g) = (ppm × V_litros) ÷ (%Nutriente × 10). Diluciones: C₁ · V₁ = C₂ · V₂.
• Regla de seguridad obligatoria: verter SIEMPRE Ácido sobre Agua despacio, jamás agua sobre ácido concentrado.

DIAPOSITIVA 6 — Módulo 6: Ácidos, Bases, Escala de pH/pOH y Neutralización (Encalado)
• pH = −log₁₀[H⁺]  y  pH + pOH = 14 (bajar 1 punto de pH significa 10 veces más acidez H⁺).
• Rango óptimo general en suelos y soluciones nutritivas: pH 5.8 – 6.8.
• Debajo de pH 5.2 se libera Aluminio tóxico (Al³⁺) que quema raíces y bloquea el fósforo.
• En agua alcalina (> 7.5), ajusta el pH a 5.5–6.0 ANTES de agregar insecticidas para evitar hidrólisis alcalina.

DIAPOSITIVA 7 — Módulo 7: Equilibrio Químico, Solubilidad e Incompatibilidad de Tanques
• Todas las sales de Nitrato (NO₃⁻), Amonio (NH₄⁺) y Potasio (K⁺) son altamente solubles en agua.
• Calcio (Ca²⁺) concentrado precipita con Sulfatos (CaSO₄↓ yeso) y Fosfatos (Ca₃(PO₄)₂↓) taponando goteros.
• Separación obligatoria: Tanque A = Ca(NO₃)₂ (+ KNO₃); Tanque B = Fosfatos (MAP/MKP) + Sulfatos (MgSO₄, K₂SO₄).
• Al inyectarse diluidos 100× en la tubería quedan debajo del límite Kps y ya no precipitan.

DIAPOSITIVA 8 — Módulo 8: Reacciones Redox y Calidad Química del Agua de Riego (CE y RAS)
• Oxidación pierde electrones (sube estado de oxidación); Reducción gana electrones (baja estado).
• Conductividad Eléctrica (CE): < 0.7 dS/m excelente; > 3.0 dS/m restricción severa. STD (ppm) ≈ CE × 640.
• RAS = Na⁺ ÷ √((Ca²⁺ + Mg²⁺)/2) en meq/L: evalúa riesgo de sodicidad que sella la infiltración del suelo.
• Bicarbonatos altos (> 2 meq/L) se neutralizan con ácido; exceso de sodio se corrige con yeso (CaSO₄·2H₂O).`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Química Inorgánica',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-24T19:14:00.000Z',
    updatedAt: '2026-12-24T19:14:00.000Z'
  },
  {
    id: 'stem-qi-formulario',
    resourceType: 'documento',
    difficulty: 'Básico',
    resourceUrl: '/materials/stem-qi-formulario.pdf',
    solutionSteps: '',
    title: 'Manual y Formulario PDF Completo (4 páginas): Química Inorgánica — 8 Módulos',
    summary: 'Manual ilustrado de 4 páginas descargable en PDF con los 17 nutrientes, masas molares de fertilizantes, estequiometría, fertirriego en ppm, escala pH, tanques A/B y calidad de agua (CE/RAS).',
    body: `MANUAL Y FORMULARIO COMPLETO — QUÍMICA INORGÁNICA PARA AGRONOMÍA (8 MÓDULOS)

1. ÁTOMO Y 17 NUTRIENTES ESENCIALES: Z = p⁺, n⁰ = A − Z, e⁻ = Z − carga; C,H,O + N,P,K + Ca,Mg,S + 8 micros.
2. NOMENCLATURA DE SALES: NH₄⁺, NO₃⁻, SO₄²⁻, PO₄³⁻, CO₃²⁻; Cal (CaCO₃) sube pH vs. Yeso (CaSO₄·2H₂O) no sube pH.
3. MOL Y MASA MOLAR: n = m ÷ MM; P = P₂O₅ × 0.436; K = K₂O × 0.83; MM Urea = 60 g/mol, CaCO₃ = 100 g/mol.
4. ESTEQUIOMETRÍA: Balanceo M→NM→H→O; puente g A → mol A → mol B → g B.
5. SOLUCIONES Y FERTIRRIEGO: M = n/V(L); 1 ppm = 1 mg/L = 1 g/1,000 L; C₁V₁ = C₂V₂.
6. pH Y ENCALADO: pH = −log₁₀[H⁺]; pH + pOH = 14; óptimo 5.8–6.8; acidificar agua alcalina antes de mezclar.
7. COMPATIBILIDAD DE TANQUES: Tanque A = Ca(NO₃)₂; Tanque B = Fosfatos + Sulfatos (nunca mezclar concentrados).
8. REDOX Y AGUA DE RIEGO: STD (ppm) ≈ CE × 640; RAS = Na⁺ ÷ √((Ca²⁺ + Mg²⁺)/2) en meq/L.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Química Inorgánica',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-21T10:34:00.000Z',
    updatedAt: '2026-12-24T19:15:00.000Z'
  },
  {
    id: 'stem-qi-openstax',
    resourceType: 'documento',
    difficulty: 'Básico',
    resourceUrl: 'https://assets.openstax.org/oscms-prodcms/media/documents/Quimica-2ed-WEB.pdf',
    solutionSteps: '',
    title: 'Libro Universitario OpenStax (PDF): Química 2.ª ed. en Español',
    summary: 'Texto universitario completo en español (OpenStax) que cubre estequiometría, molaridad, ppm, equilibrio ácido-base/pH y química orgánica.',
    body: `LIBRO UNIVERSITARIO ABIERTO — OPENSTAX QUÍMICA 2.ª EDICIÓN

Capítulos recomendados:
• Capítulo 3 y 11: Composición de soluciones, molaridad (M), diluciones y ppm.
• Capítulo 14: Equilibrios ácido-base, cálculo de pH y soluciones amortiguadoras (buffer).
• Capítulo 20: Introducción a la Química Orgánica e hidrocarburos/grupos funcionales.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Química Inorgánica',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'OpenStax · Agroestudiante',
    createdAt: '2026-12-21T10:36:00.000Z',
    updatedAt: '2026-12-21T10:36:00.000Z'
  },
  {
    id: 'stem-qi-video',
    resourceType: 'video',
    difficulty: 'Básico',
    resourceUrl: 'https://www.youtube.com/watch?v=5JqRhjEuSek',
    solutionSteps: '',
    title: 'Video clase: Molaridad (M), molalidad y partes por millón (ppm) paso a paso',
    summary: 'Ejercicios resueltos en español para dominar el cálculo de concentraciones químicas aplicadas a soluciones nutritivas.',
    body: `GUÍA DE LA VIDEOCLASE — QUÍMICA INORGÁNICA

Aprende a convertir gramos a moles, calcular molaridad y expresar concentraciones bajas en partes por millón (ppm = mg/L), exactamente como se formulan soluciones en hidroponía y fertirriego.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Química Inorgánica',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Arriba la Ciencia · Agroestudiante',
    createdAt: '2026-12-21T10:38:00.000Z',
    updatedAt: '2026-12-21T10:38:00.000Z'
  },
  {
    id: 'stem-qo-video',
    resourceType: 'video',
    difficulty: 'Básico',
    resourceUrl: 'https://www.youtube.com/watch?v=MH5mp-rEvTY',
    solutionSteps: '',
    title: 'Video clase: Grupos funcionales en Química Orgánica — Cómo identificarlos rápido',
    summary: 'Guía visual para reconocer alcoholes, ácidos carboxílicos, aldehídos, cetonas, ésteres y aminas en moléculas orgánicas y agroquímicos.',
    body: `GUÍA DE LA VIDEOCLASE — QUÍMICA ORGÁNICA

Identificar los grupos funcionales (−OH, −COOH, −NH₂, −C=O) te permitirá comprender por qué los ácidos húmicos retienen cationes en el suelo y cómo actúan los ingredientes activos de herbicidas e insecticidas.`,
    area: 'Ciencias Básicas',
    cycle: 2,
    courseName: 'Química Orgánica',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Al fin entendí · Agroestudiante',
    createdAt: '2026-12-21T10:40:00.000Z',
    updatedAt: '2026-12-21T10:40:00.000Z'
  },
  {
    id: 'cur-c02-quimica-org',
    resourceType: 'presentacion',
    difficulty: 'Intermedio',
    resourceUrl: '/materials/stem-qo-presentacion.pptx',
    solutionSteps: '',
    title: 'Presentación: Química Orgánica para Agronomía — 8 Módulos (10 Diapositivas)',
    summary: 'Diapositivas 16:9 descargables (.pptx) sobre hibridación del carbono, hidrocarburos, grupos funcionales IUPAC, quiralidad, pKₐ/hidrólisis, polaridad y biomoléculas.',
    body: `DIAPOSITIVA 1 — El átomo de carbono, hibridación y enlaces covalentes
• El carbono es tetravalente (4 enlaces covalentes) formando cadenas lineales, ramificadas y anillos estables.
• Hibridación sp³ (C−C): tetraédrica 109.5°; sp² (C=C, C=O): trigonal plana 120°; sp (C≡C): lineal 180°.
• El etileno (CH₂=CH₂, carbonos sp²) actúa como fitohormona gaseosa que regula la maduración de frutos.

DIAPOSITIVA 2 — Hidrocarburos: alcanos, alquenos, alquinos y aromáticos
• Alcanos (CₙH₂ₙ₊₂) son saturados y apolares (ceras foliares y aceites minerales agrícolas).
• Alquenos (CₙH₂ₙ) presentan isomería cis/trans (E/Z); los anillos aromáticos (benceno) aportan estabilidad por resonancia.
• El grado de insaturación IHD = (2C + 2 + N − H − X) ÷ 2 revela anillos y enlaces múltiples.

DIAPOSITIVA 3 — Grupos funcionales y nomenclatura IUPAC aplicada
• Grupos oxigenados clave: alcohol (−OH), aldehído (−CHO), cetona (−CO−), ácido carboxílico (−COOH) y éster (−COOR).
• Grupos nitrogenados y fosforados: aminas (−NH₂), amidas (−CONH₂) y ésteres fosfóricos.
• Prioridad funcional IUPAC: −COOH > −COOR > −CONH₂ > −CHO > −CO− > −OH > −NH₂.

DIAPOSITIVA 4 — Estereoquímica, isomería cis/trans y quiralidad
• Un carbono con cuatro sustituyentes distintos es un centro quiral (configuración R/S), formando enantiómeros.
• Los receptores enzimáticos en plantas e insectos son quirales: normalmente solo un enantiómero es activo.
• Agroquímicos enriquecidos (S-metolacloro, lambda-cihalotrina) reducen hasta 50 % la carga química por hectárea.

DIAPOSITIVA 5 — Ácidos, bases orgánicas, pKₐ e hidrólisis alcalina
• Henderson-Hasselbalch: pH = pKₐ + log([A⁻] ÷ [HA]) predice la proporción neutra vs. ionizada de un ácido débil.
• En aguas alcalinas (pH > 7.5), los enlaces éster, carbamato y organofosforado sufren hidrólisis alcalina rápida.
• Acidificar el agua de aspersión a pH 5.5–6.5 antes de mezclar protege la eficacia de ingredientes activos sensibles.

DIAPOSITIVA 6 — Polaridad, log P, surfactantes y formulaciones
• El coeficiente log P mide lipofilia: compuestos polares (log P < 0) se formulan en agua (SL); apolares en EC, SC o WG.
• Surfactantes anfipáticos (cabeza polar + cola apolar) reducen tensión superficial para humectar hojas cerosas.
• Mejoran cobertura y penetración en repollo, brócoli, cebolla y banano sin aumentar dosis de ingrediente activo.

DIAPOSITIVA 7 — Reacciones orgánicas en el suelo y la planta
• Sustitución nucleofílica (SN1/SN2), eliminación (E1/E2), esterificación de Fischer (R−COOH + R′−OH ⇌ R−COOR′ + H₂O) e hidrólisis.
• Oxidación orgánica: alcohol 1.º → aldehído → ácido carboxílico; la reducción recorre el sentido inverso.
• Fotólisis UV y biodegradación microbiana determinan la vida media (DT₅₀) de los agroquímicos en el suelo.

DIAPOSITIVA 8 — Biomoléculas vegetales, humus y fitohormonas
• Carbohidratos (celulosa, almidón, sacarosa), lípidos/ceras (membranas y cutícula) y proteínas/enzimas (RuBisCO).
• Ácidos húmicos y fúlvicos ricos en grupos −COOH y −OH fenólicos incrementan la CIC y retienen cationes nutritivos.
• Fenoles, terpenos y lignina fortalecen la pared celular y constituyen defensas naturales frente a patógenos.`,
    area: 'Ciencias Básicas',
    cycle: 2,
    courseName: 'Química Orgánica',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-20T15:32:00.000Z',
    updatedAt: '2026-12-27T12:10:00.000Z'
  },
  {
    id: 'stem-qo-formulario',
    resourceType: 'documento',
    difficulty: 'Intermedio',
    resourceUrl: '/materials/stem-qo-formulario.pdf',
    solutionSteps: '',
    title: 'Manual y Formulario PDF: Química Orgánica para Agronomía (4 páginas)',
    summary: 'Formulario universitario descargable de 4 páginas sobre hibridación sp³/sp²/sp, grupos funcionales IUPAC, quiralidad, pKₐ, log P, formulaciones y biomoléculas.',
    body: `MANUAL Y FORMULARIO COMPLETO — QUÍMICA ORGÁNICA PARA AGRONOMÍA (4 PÁGINAS)

1. Hibridación del carbono: geometrías sp³ (109.5°), sp² (120°), sp (180°) y enlaces σ/π en moléculas orgánicas.
2. Hidrocarburos e insaturación: alcanos, alquenos, alquinos, anillos aromáticos e índice IHD.
3. Grupos funcionales y reglas IUPAC: alcoholes, aldehídos, cetonas, ácidos carboxílicos, ésteres, aminas y amidas.
4. Estereoquímica y quiralidad: isomería cis/trans, centros quirales (2ⁿ) y enantiómeros activos en agroquímicos modernos.
5. Equilibrio ácido-base orgánico: pKₐ, ecuación de Henderson-Hasselbalch y prevención de hidrólisis alcalina en caldos.
6. Polaridad y formulaciones: log P, surfactantes anfipáticos y selección práctica entre SL, EC, SC y WG.
7. Reacciones orgánicas clave: SN1/SN2, esterificación de Fischer, oxidación-reducción y degradación ambiental (DT₅₀).
8. Biomoléculas y humus: carbohidratos, lípidos, proteínas, fitohormonas y ácidos húmicos/fúlvicos en fertilidad del suelo.`,
    area: 'Ciencias Básicas',
    cycle: 2,
    courseName: 'Química Orgánica',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-27T12:11:00.000Z',
    updatedAt: '2026-12-27T12:11:00.000Z'
  },

  // =========================================================================
  // ESTADÍSTICA PARA LA TOMA DE DECISIONES (4.º CICLO)
  // =========================================================================
  {
    id: 'stem-est-presentacion',
    resourceType: 'presentacion',
    difficulty: 'Intermedio',
    resourceUrl: '/materials/stem-est-presentacion.pptx',
    solutionSteps: '',
    title: 'Presentación: Estadística Agrícola — Media, Desviación Estándar, CV% y ANOVA',
    summary: 'Diapositivas 16:9 descargables (.pptx) para analizar datos de rendimiento en campo, evaluar variabilidad y tomar decisiones con pruebas de hipótesis.',
    body: `DIAPOSITIVA 1 — Tendencia central y dispersión
• Media aritmética: x̄ = (Σ xᵢ) ÷ n (sensible a valores extremos).
• Mediana: valor central ordenado (robusta ante datos atípicos en campo).
• Desviación estándar muestral: s = √[Σ(xᵢ − x̄)² ÷ (n − 1)].

DIAPOSITIVA 2 — Coeficiente de Variación (CV%)
• Fórmula: CV(%) = (s ÷ x̄) × 100.
• Permite comparar la uniformidad de parcelas o ensayos con distintas unidades (kg/parcela, altura cm, grados Brix).
• Criterio agronómico: CV < 10% excelente precisión; 10–20% aceptable en campo; > 25% alta variabilidad.

DIAPOSITIVA 3 — Pruebas de hipótesis y ANOVA
• Hipótesis nula (H₀): todos los tratamientos rinden igual. Hipótesis alterna (H₁): al menos uno difiere.
• Regla de decisión: si valor-p < 0.05 (α = 5%), rechazamos H₀ y aplicamos prueba de comparación de medias (Tukey o Duncan).`,
    area: 'Gestión y Tecnología',
    cycle: 4,
    courseName: 'Estadística para la Toma de Decisiones',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-21T10:42:00.000Z',
    updatedAt: '2026-12-21T10:42:00.000Z'
  },
  {
    id: 'stem-est-openstax',
    resourceType: 'documento',
    difficulty: 'Intermedio',
    resourceUrl: 'https://assets.openstax.org/oscms-prodcms/media/documents/Introduccion_al_la_estadistica_-_WEB.pdf',
    solutionSteps: '',
    title: 'Libro Universitario OpenStax (PDF): Introducción a la Estadística en Español',
    summary: 'Manual universitario completo en PDF (OpenStax) sobre estadística descriptiva, distribución normal, intervalos de confianza, hipótesis y ANOVA.',
    body: `LIBRO UNIVERSITARIO ABIERTO — OPENSTAX INTRODUCCIÓN A LA ESTADÍSTICA

Capítulos recomendados para 4.º Semestre:
• Capítulo 2: Estadística descriptiva (media, mediana, varianza y desviación estándar).
• Capítulo 6: La distribución normal (Campana de Gauss y puntajes z).
• Capítulos 9 y 13: Pruebas de hipótesis y Análisis de Varianza (ANOVA de un factor).`,
    area: 'Gestión y Tecnología',
    cycle: 4,
    courseName: 'Estadística para la Toma de Decisiones',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'OpenStax · Agroestudiante',
    createdAt: '2026-12-21T10:44:00.000Z',
    updatedAt: '2026-12-21T10:44:00.000Z'
  },
  {
    id: 'stem-est-video',
    resourceType: 'video',
    difficulty: 'Básico',
    resourceUrl: 'https://www.youtube.com/watch?v=fzPBAp14R98',
    solutionSteps: '',
    title: 'Video clase: Varianza, Desviación Estándar y Coeficiente de Variación paso a paso',
    summary: 'Tutorial paso a paso en español para calcular medidas de dispersión y evaluar uniformidad en conjuntos de datos.',
    body: `GUÍA DE LA VIDEOCLASE — ESTADÍSTICA PARA LA TOMA DE DECISIONES

Sigue el cálculo tabla por tabla de la media, varianza, desviación estándar y coeficiente de variación (CV%) para aplicarlo directamente en tus reportes de laboratorio y ensayos agrícolas.`,
    area: 'Gestión y Tecnología',
    cycle: 4,
    courseName: 'Estadística para la Toma de Decisiones',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Matemáticas profe Alex · Agroestudiante',
    createdAt: '2026-12-21T10:46:00.000Z',
    updatedAt: '2026-12-21T10:46:00.000Z'
  },

  // =========================================================================
  // BIOLOGÍA GENERAL (1.º SEMESTRE — CURSO 2 COMPLETO)
  // =========================================================================
  {
    id: 'stem-bio-presentacion',
    resourceType: 'presentacion',
    difficulty: 'Básico',
    resourceUrl: '/materials/stem-bio-presentacion.pptx',
    solutionSteps: '',
    title: 'Presentación Completa (10 Diapositivas): Biología General — De la Célula a la Genética Agrícola',
    summary: 'Clase visual 16:9 descargable en PowerPoint (.pptx) que cubre los 8 módulos completos de Biología General: método científico, biomoléculas, célula vegetal, ósmosis, fotosíntesis C3/C4/CAM, respiración, ADN y genética mendeliana.',
    body: `DIAPOSITIVA 1 — Módulo 1: ¿Qué es la vida?, Método Científico y Niveles de Organización
• 7 propiedades universales: organización celular, metabolismo, homeostasis, crecimiento, irritabilidad, reproducción y adaptación.
• Niveles jerárquicos: Átomo → Molécula → Organelo → CÉLULA (primer nivel vivo) → Tejido → Órgano → Organismo → Población → Comunidad → Agroecosistema.
• Los virus carecen de células y metabolismo propio: necesitan una célula hospedera para replicarse.
• Método científico en campo: observación, hipótesis refutable, 1 variable independiente, variable dependiente, grupo testigo y repeticiones.

DIAPOSITIVA 2 — Módulo 2: Agua, pH y Biomoléculas Esenciales de la Vida
• El agua (H₂O) es polar y forma puentes de hidrógeno: cohesión y adhesión permiten subir savia por el xilema.
• Carbohidratos (glucosa): almidón reserva energía en papa y maíz; celulosa da rigidez a la pared celular.
• Lípidos: fosfolípidos construyen membranas; ceras de la cutícula reducen la pérdida de agua foliar.
• Proteínas (aminoácidos con N) forman enzimas como RuBisCO; ácidos nucleicos (ADN/ARN) almacenan y expresan información genética.

DIAPOSITIVA 3 — Módulo 3: Teoría Celular — Procariotas, Eucariotas y Célula Vegetal
• Procariotas (bacterias como Rhizobium): sin núcleo ni organelos membranosos, pared de peptidoglucano (1–5 µm).
• 3 estructuras exclusivas de la célula vegetal: pared celular de celulosa, gran vacuola central (turgencia) y cloroplastos.
• Las células vegetales tienen CLOROPLASTOS (fotosíntesis) y también MITOCONDRIAS (respiración celular 24 horas).
• Teoría endosimbiótica: mitocondrias y cloroplastos poseen doble membrana y ADN circular propio.

DIAPOSITIVA 4 — Módulo 4: Membrana Plasmática, Ósmosis y Relaciones Hídricas
• Modelo de Mosaico Fluido: bicapa fosfolipídica con permeabilidad selectiva y proteínas transportadoras.
• Transporte pasivo (difusión y ósmosis) no gasta ATP; el transporte activo bombea NO₃⁻ y K⁺ contra gradiente gastando ATP.
• Medio hipotónico (suelo regado) ⇒ entra agua ⇒ TURGENCIA (hojas firmes y erguidas).
• Medio hipertónico (exceso de fertilizante salino) ⇒ sale agua ⇒ PLASMÓLISIS y quemadura radicular.

DIAPOSITIVA 5 — Módulo 5: Fotosíntesis — Fase Luminosa, Ciclo de Calvin y C3 / C4 / CAM
• Ecuación global: 6 CO₂ + 6 H₂O + Luz → C₆H₁₂O₆ + 6 O₂ (el O₂ proviene de la fotólisis del agua, NO del CO₂).
• Fase luminosa en tilacoides produce O₂, ATP y NADPH; Ciclo de Calvin en el estroma fija CO₂ con RuBisCO.
• C3 (café, frijol, papa) sufren fotorrespiración con calor extremo; C4 (maíz, caña, sorgo) concentran CO₂ con anatomía Kranz.
• CAM (piña, pitahaya, sábila) abren estomas de noche para maximizar el ahorro de agua.

DIAPOSITIVA 6 — Módulo 6: Respiración Celular, Fermentación y Balance de ATP
• Crecimiento neto del cultivo = Fotosíntesis Bruta − Respiración Total (las plantas respiran día y noche).
• Glucólisis (citosol, sin O₂): 2 piruvatos + 2 ATP netos. Ciclo de Krebs (matriz) + Fosforilación oxidativa (crestas): ~30–32 ATP.
• El oxígeno (O₂) actúa como aceptor final de electrones formando H₂O.
• Suelos inundados sin O₂ fuerzan fermentación alcohólica (solo 2 ATP + etanol tóxico) ⇒ asfixia radicular.

DIAPOSITIVA 7 — Módulo 7: Ciclo Celular, Mitosis, Meiosis y Dogma Central
• Interfase (G1, fase S donde se duplica el ADN, G2) precede a toda división celular.
• Mitosis (PMAT): 2 células diploides (2n) idénticas ⇒ crecimiento en meristemos, estacas, injertos y cultivo in vitro.
• Meiosis: 4 gametos haploides (n) genéticamente distintos por entrecruzamiento ⇒ semilla sexual y mejoramiento híbrido.
• Dogma Central: ADN —(Transcripción A→U, T→A, C↔G)→ ARNm —(Traducción por codones en ribosomas)→ Proteína.

DIAPOSITIVA 8 — Módulo 8: Genética Mendeliana, Evolución y Biodiversidad Agrícola
• Cruce monohíbrido Aa × Aa (dominancia completa): genotipo 1 AA : 2 Aa : 1 aa; fenotipo 3 dominantes : 1 recesivo.
• Selección natural explica la resistencia de plagas cuando se repite el mismo modo de acción químico sin rotar.
• Nomenclatura binomial: Género en mayúscula + epíteto en minúscula en cursiva (Zea mays, Coffea arabica).
• Distinción crítica: Phytophthora infestans (tizón de papa) es un Oomiceto (no hongo Fungi), lo cual define su control.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Biología General',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-21T11:49:00.000Z',
    updatedAt: '2026-12-21T16:05:00.000Z'
  },
  {
    id: 'stem-bio-guia',
    resourceType: 'documento',
    difficulty: 'Básico',
    resourceUrl: '/materials/stem-bio-guia.pdf',
    solutionSteps: '',
    title: 'Manual de Estudio PDF Completo (4 páginas): Biología General — 8 Módulos',
    summary: 'Manual ilustrado de 4 páginas listo para leer en pantalla completa o descargar con los 8 módulos completos de Biología General aplicada a la agronomía.',
    body: `MANUAL COMPLETO DE ESTUDIO — BIOLOGÍA GENERAL (8 MÓDULOS · 1.º SEMESTRE)

1. ¿QUÉ ES LA VIDA?, MÉTODO CIENTÍFICO Y NIVELES DE ORGANIZACIÓN
• Átomo → Molécula → Organelo → CÉLULA (primer nivel vivo) → Tejido → Órgano → Organismo → Población → Comunidad → Agroecosistema.
• Diseño experimental: hipótesis comprobable, 1 variable independiente, variable dependiente, testigo y repeticiones.

2. AGUA Y BIOMOLÉCULAS ESENCIALES
• Puentes de hidrógeno del agua: cohesión, adhesión y capilaridad en el xilema.
• Carbohidratos (almidón y celulosa), Lípidos (fosfolípidos y cutícula), Proteínas (enzimas con N) y Ácidos Nucleicos (ADN/ARN).

3. TEORÍA CELULAR Y CÉLULA VEGETAL
• Procariotas (bacterias) vs. Eucariotas (plantas, hongos, animales).
• 3 rasgos vegetales: pared de celulosa, gran vacuola central (turgencia) y cloroplastos (+ mitocondrias activas 24 h).

4. MEMBRANA PLASMÁTICA, ÓSMOSIS Y POTENCIAL HÍDRICO
• Potencial hídrico Ψ = Ψs + Ψp (el agua fluye siempre de mayor Ψ a menor Ψ).
• Medio hipotónico → turgencia; medio hipertónico (exceso de sales) → plasmólisis y marchitez.

5. FOTOSÍNTESIS C3, C4 Y CAM
• 6 CO₂ + 6 H₂O + Luz → C₆H₁₂O₆ + 6 O₂ (el O₂ sale de la fotólisis del agua).
• C3 (café, frijol), C4 (maíz, caña, sorgo — anatomía Kranz) y CAM (piña, pitahaya — apertura estomática nocturna).

6. RESPIRACIÓN CELULAR Y FERMENTACIÓN
• Aeróbica (glucólisis + Krebs + cadena respiratoria con O₂): ~30–32 ATP por glucosa.
• Anaeróbica (suelos encharcados): fermentación alcohólica con solo 2 ATP + etanol tóxico.

7. MITOSIS, MEIOSIS Y DOGMA CENTRAL (ADN → ARN → PROTEÍNAS)
• Mitosis (2n → 2 clones: injertos/in vitro) vs. Meiosis (2n → 4 gametos n: variabilidad genética).
• Reglas de Chargaff (%A = %T, %C = %G) y transcripción ADN → ARNm (A→U, T→A, C↔G).

8. GENÉTICA MENDELIANA, EVOLUCIÓN Y TAXONOMÍA
• Cruce Aa × Aa → 1 AA : 2 Aa : 1 aa (fenotipo 3 : 1); selección natural en resistencia de plagas; nomenclatura binomial (Zea mays).`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Biología General',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-21T11:50:00.000Z',
    updatedAt: '2026-12-21T16:05:00.000Z'
  },
  {
    id: 'stem-bio-libretexts-general',
    resourceType: 'documento',
    difficulty: 'Básico',
    resourceUrl: 'https://espanol.libretexts.org/Bookshelves/Biologia/Biologia_introductoria_y_general/Libro%3A_Biologia_General_(OpenStax)',
    solutionSteps: '',
    title: 'Libro Abierto en Español (LibreTexts / OpenStax): Biología General Completa',
    summary: 'Edición universitaria abierta en español (CC BY 4.0) con capítulos ilustrados de biomoléculas, célula vegetal, ósmosis, respiración, fotosíntesis y genética.',
    body: `LIBRO UNIVERSITARIO ABIERTO EN ESPAÑOL — LIBRETEXTS / OPENSTAX

Capítulos clave recomendados para Biología General (1.º Semestre):
• Unidad I (Cap. 3): Macromoléculas biológicas (carbohidratos, lípidos, proteínas y ácidos nucleicos).
• Unidad II (Cap. 4 y 5): Estructura celular, célula vegetal, membrana plasmática y ósmosis.
• Unidad II (Cap. 7 y 8): Respiración celular y fotosíntesis.
• Unidad II y III (Cap. 10 y 11): Reproducción celular, mitosis y meiosis.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Biología General',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'LibreTexts / OpenStax · Agroestudiante',
    createdAt: '2026-12-21T11:51:00.000Z',
    updatedAt: '2026-12-21T11:51:00.000Z'
  },
  {
    id: 'stem-bio-libretexts-conceptos',
    resourceType: 'guia',
    difficulty: 'Básico',
    resourceUrl: 'https://espanol.libretexts.org/Bookshelves/Biologia/Biologia_introductoria_y_general/Libro%3A_Conceptos_en_Biolog%C3%ADa_(OpenStax)',
    solutionSteps: '',
    title: 'Libro Resumido en Español (LibreTexts / OpenStax): Conceptos en Biología',
    summary: 'Versión clara y directa para comenzar desde cero: química de la vida, estructura celular, fotosíntesis, mitosis y meiosis.',
    body: `TEXTO INTRODUCTORIO ABIERTO — LIBRETEXTS ESPAÑOL

Ideal si estás empezando desde cero en Biología General: explicaciones directas con diagramas limpios de célula vegetal (Cap. 3), respiración celular (Cap. 4), fotosíntesis (Cap. 5) y ciclo celular (Cap. 6 y 7).`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Biología General',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'LibreTexts / OpenStax · Agroestudiante',
    createdAt: '2026-12-21T11:52:00.000Z',
    updatedAt: '2026-12-21T11:52:00.000Z'
  },
  {
    id: 'stem-bio-vid-celula',
    resourceType: 'video',
    difficulty: 'Básico',
    resourceUrl: 'https://www.youtube.com/watch?v=EO2FfXR_sdQ',
    solutionSteps: '',
    title: 'Video clase: La célula vegetal explicada — organelos, pared celular y cloroplastos',
    summary: 'Recorrido visual en español por cada organelo de la célula vegetal y su función práctica en las plantas.',
    body: `GUÍA DE LA VIDEOCLASE — BIOLOGÍA GENERAL

Identifica visualmente la pared celular de celulosa, los cloroplastos, la vacuola central, el núcleo y las mitocondrias antes de pasar al módulo de ósmosis y fotosíntesis.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Biología General',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Astraway · Agroestudiante',
    createdAt: '2026-12-21T11:53:00.000Z',
    updatedAt: '2026-12-21T11:53:00.000Z'
  },
  {
    id: 'stem-bio-vid-osmosis',
    resourceType: 'video',
    difficulty: 'Básico',
    resourceUrl: 'https://www.youtube.com/watch?v=aMtdLsTKxiI',
    solutionSteps: '',
    title: 'Video clase: Ósmosis en células vegetales — Turgencia y Plasmólisis',
    summary: 'Comprende cómo reaccionan las células de la raíz ante medios hipotónicos, isotónicos e hipertónicos (salinidad).',
    body: `GUÍA DE LA VIDEOCLASE — BIOLOGÍA GENERAL

Clase esencial para entender por qué un riego equilibrado mantiene el cultivo erguido (turgencia) y por qué un exceso de fertilizante salino marchita la planta (plasmólisis).`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Biología General',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Clases Manuel de las Heras · Agroestudiante',
    createdAt: '2026-12-21T11:54:00.000Z',
    updatedAt: '2026-12-21T11:54:00.000Z'
  },
  {
    id: 'stem-bio-vid-fotosintesis',
    resourceType: 'video',
    difficulty: 'Básico',
    resourceUrl: 'https://www.youtube.com/watch?v=d2DB-kWxg-w',
    solutionSteps: '',
    title: 'Video clase: Fotosíntesis — Fase luminosa y Ciclo de Calvin fácil y rápido',
    summary: 'Aprende paso a paso cómo el cloroplasto convierte luz solar, agua y CO₂ en azúcares y oxígeno.',
    body: `GUÍA DE LA VIDEOCLASE — BIOLOGÍA GENERAL

Repasa de forma visual la fase luminosa en tilacoides y la fijación de carbono en el Ciclo de Calvin, base directa de la productividad de todos los cultivos agrícolas.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Biología General',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'A Cierta Ciencia · Agroestudiante',
    createdAt: '2026-12-21T11:55:00.000Z',
    updatedAt: '2026-12-21T11:55:00.000Z'
  },
  {
    id: 'stem-bio-ej-casos',
    resourceType: 'ejercicio',
    difficulty: 'Básico',
    resourceUrl: '',
    title: 'Casos prácticos de Biología General: Plasmólisis, Asfixia Radicular e Injertos (Mitosis vs. Meiosis)',
    summary: 'Resuelve 3 situaciones reales de campo usando conceptos de ósmosis, respiración celular y división celular.',
    body: `CASOS PRÁCTICOS — BIOLOGÍA GENERAL

Analiza cada caso y escribe tu respuesta técnica antes de desplegar la solución paso a paso:

1. CASO DE SALINIDAD (ÓSMOSIS):
   Un estudiante fertilizó pilones de tomate colocando un puñado de urea justo pegado al tallo. Al día siguiente las plantas se marchitaron aunque el suelo estaba húmedo. ¿Qué proceso celular ocurrió y por qué?

2. CASO DE ENCHARCAMIENTO (RESPIRACIÓN CELULAR):
   Tras tres días de lluvia intensa sin drenaje, un lote de frijol se amarilleó y marchitó. Si a la planta le sobra agua, ¿por qué se marchita y qué organelo quedó bloqueado?

3. CASO DE PROPAGACIÓN (MITOSIS VS. MEIOSIS):
   Un viverista quiere multiplicar un árbol de aguacate excepcional conservando exactamente la calidad del fruto. ¿Debe usar semilla o injerto, y qué tipo de división celular sustenta esa decisión?`,
    solutionSteps: `SOLUCIÓN PASO A PASO

1. CASO DE SALINIDAD:
• Proceso: Plasmólisis osmótica.
• Explicación: La concentración de sales alrededor de la raíz volvió hipertónico el medio externo. Por ósmosis, el agua salió de la vacuola central hacia el suelo, provocando pérdida de turgencia y "quemadura" radicular. Solución: aplicar fertilizante en banda a 5–10 cm y fraccionado.

2. CASO DE ENCHARCAMIENTO:
• Proceso afectado: Respiración celular aeróbica en las MITOCONDRIAS de las raíces.
• Explicación: El agua desplazó el oxígeno (O₂) de los poros del suelo. Sin oxígeno no hay respiración aeróbica ni producción de ATP; sin ATP las raíces dejan de absorber agua y minerales y mueren por anoxia.

3. CASO DE PROPAGACIÓN:
• Método correcto: Injerto (propagación vegetativa/clonal).
• División celular: MITOSIS, que produce células genéticamente idénticas (2n) conservando al 100% las cualidades de la planta madre. En cambio, la semilla proviene de MEIOSIS y fecundación sexual, generando variabilidad genética.`,
    area: 'Ciencias Básicas',
    cycle: 1,
    courseName: 'Biología General',
    instagramUrl: '',
    published: true,
    ownerId: 'system_seed',
    authorName: 'Equipo Agroestudiante',
    createdAt: '2026-12-21T11:56:00.000Z',
    updatedAt: '2026-12-21T11:56:00.000Z'
  }
];
