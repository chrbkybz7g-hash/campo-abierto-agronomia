import type { FlashcardItem, QuizQuestionItem } from './types';

export interface CuratedCourseStudyBank {
  cards: FlashcardItem[];
  quiz: QuizQuestionItem[];
  formulas: string[];
  summaryPoints: string[];
}

export const COURSE_STUDY_BANKS: Record<string, CuratedCourseStudyBank> = {
  'álgebra superior': {
    cards: [
      {
        id: 'alg-1',
        front: '¿Cuál es la fórmula general para resolver una ecuación cuadrática ax² + bx + c = 0 y qué indica el discriminante Δ?',
        back: 'x = (−b ± √(b² − 4ac)) ÷ (2a). El discriminante Δ = b² − 4ac indica: si Δ > 0 hay 2 raíces reales distintas; si Δ = 0 hay 1 raíz real doble; si Δ < 0 las raíces son complejas conjugadas.',
        hint: 'Incluye el término dentro de la raíz cuadrada (b² − 4ac).',
        tag: 'Álgebra Superior'
      },
      {
        id: 'alg-2',
        front: '¿Cómo se calcula el determinante de una matriz 2×2 A = [[a, b], [c, d]] y cuándo tiene inversa?',
        back: 'det(A) = a·d − b·c. Una matriz cuadrada tiene inversa (A⁻¹) únicamente si su determinante es distinto de cero (det(A) ≠ 0), es decir, es una matriz no singular.',
        hint: 'Producto de la diagonal principal menos la diagonal secundaria.',
        tag: 'Álgebra Superior'
      },
      {
        id: 'alg-3',
        front: '¿Cómo funciona la Regla de Cramer para resolver un sistema lineal 2×2: ax + by = e, cx + dy = f?',
        back: 'Se calcula D = ad − bc, Dx = ed − bf y Dy = af − ec. Si D ≠ 0, la solución única es x = Dx ÷ D y y = Dy ÷ D. Es ideal para calcular mezclas exactas de dos fertilizantes.',
        hint: 'Sustituye la columna de la incógnita por el vector de términos independientes.',
        tag: 'Álgebra Superior'
      },
      {
        id: 'alg-4',
        front: '¿Cuáles son los 3 productos notables y reglas de factorización más usados en álgebra universitaria?',
        back: '1) Binomio al cuadrado: (a ± b)² = a² ± 2ab + b². 2) Diferencia de cuadrados: a² − b² = (a + b)(a − b). 3) Trinomio x² + (p+q)x + pq = (x + p)(x + q).',
        hint: 'Binomio al cuadrado, diferencia de cuadrados y trinomio.',
        tag: 'Álgebra Superior'
      },
      {
        id: 'alg-5',
        front: '¿Cuál es la relación fundamental entre potencias y logaritmos, y las 3 leyes básicas de los logaritmos?',
        back: 'y = bˣ ⇔ x = log_b(y) (con b > 0, b ≠ 1, y > 0). Leyes: log(MN) = log M + log N; log(M/N) = log M − log N; log(Mᵏ) = k·log M. En agronomía se usa directamente en pH = −log₁₀[H⁺].',
        hint: 'Producto pasa a suma, cociente a resta y exponente a multiplicación.',
        tag: 'Álgebra Superior'
      },
      {
        id: 'alg-6',
        front: 'En una función lineal y = mx + b, ¿qué representan m y b y cómo se calcula m a partir de dos puntos?',
        back: 'm es la pendiente o tasa de cambio constante: m = (y₂ − y₁) ÷ (x₂ − x₁). b es el intercepto con el eje Y (valor cuando x = 0). En costos agrícolas: C(x) = Costo fijo (b) + Costo variable (m)·x.',
        hint: 'Cociente entre cambio vertical (Δy) y cambio horizontal (Δx).',
        tag: 'Álgebra Superior'
      }
    ],
    quiz: [
      {
        id: 'q-alg-1',
        question: 'Resuelve la ecuación cuadrática x² − 5x + 6 = 0 usando factorización o fórmula general:',
        options: ['x = −2 y x = −3', 'x = 2 y x = 3', 'x = 1 y x = 6', 'x = −1 y x = 6'],
        correctIndex: 1,
        explanation: 'Factorizando: (x − 2)(x − 3) = 0, por lo que las raíces son x₁ = 2 y x₂ = 3 (suman 5 y multiplican 6).',
        courseName: 'Álgebra Superior'
      },
      {
        id: 'q-alg-2',
        question: '¿Cuál es el determinante de la matriz 2×2 A = [[4, 3], [2, 5]]?',
        options: ['14', '26', '−14', '11'],
        correctIndex: 0,
        explanation: 'det(A) = (4 × 5) − (3 × 2) = 20 − 6 = 14. Como det(A) ≠ 0, la matriz es invertible.',
        courseName: 'Álgebra Superior'
      },
      {
        id: 'q-alg-3',
        question: 'Factoriza completamente la diferencia de cuadrados 9x² − 16:',
        options: ['(3x − 4)²', '(9x − 4)(x + 4)', '(3x + 4)(3x − 4)', '(3x − 8)(3x + 2)'],
        correctIndex: 2,
        explanation: 'Aplicando a² − b² = (a + b)(a − b) con a = 3x y b = 4: 9x² − 16 = (3x + 4)(3x − 4).',
        courseName: 'Álgebra Superior'
      },
      {
        id: 'q-alg-4',
        question: 'Resuelve el sistema lineal: 2x + y = 10 y x − y = 2. ¿Cuáles son los valores de x e y?',
        options: ['x = 4, y = 2', 'x = 3, y = 4', 'x = 5, y = 0', 'x = 2, y = 6'],
        correctIndex: 0,
        explanation: 'Sumando ambas ecuaciones: 3x = 12 ⇒ x = 4. Sustituyendo en x − y = 2: 4 − y = 2 ⇒ y = 2.',
        courseName: 'Álgebra Superior'
      },
      {
        id: 'q-alg-5',
        question: 'Si log₁₀(x) = 3, ¿cuál es el valor de x?',
        options: ['30', '100', '1,000', '0.001'],
        correctIndex: 2,
        explanation: 'Por definición de logaritmo: log₁₀(x) = 3 ⇔ x = 10³ = 1,000.',
        courseName: 'Álgebra Superior'
      }
    ],
    formulas: [
      'Fórmula cuadrática: x = (−b ± √(b² − 4ac)) ÷ (2a)   |   Discriminante Δ = b² − 4ac',
      'Productos notables: (a ± b)² = a² ± 2ab + b²   |   a² − b² = (a + b)(a − b)',
      'Determinante 2×2: det(A) = a·d − b·c   |   Cramer: x = Dx/D, y = Dy/D',
      'Leyes de exponentes: aᵐ·aⁿ = aᵐ⁺ⁿ   |   (aᵐ)ⁿ = aᵐⁿ   |   a⁻ⁿ = 1/aⁿ',
      'Logaritmos: y = bˣ ⇔ x = log_b(y)   |   log(xy) = log x + log y   |   pH = −log₁₀[H⁺]',
      'Recta y pendiente: y = mx + b   |   m = (y₂ − y₁) ÷ (x₂ − x₁)'
    ],
    summaryPoints: [
      'Factorización y productos notables simplifican expresiones algebraicas y resuelven ecuaciones polinómicas.',
      'La fórmula cuadrática y el discriminante Δ = b² − 4ac determinan el tipo y valor de las raíces de ax² + bx + c = 0.',
      'Los sistemas de ecuaciones 2×2 y 3×3 (sustitución, reducción, Cramer y Gauss-Jordan) resuelven mezclas exactas de fertilizantes.',
      'Las funciones exponenciales y logarítmicas modelan pH del suelo, diluciones y tasas de crecimiento de poblaciones.'
    ]
  },

  'cálculo i': {
    cards: [
      {
        id: 'calc1-1',
        front: '¿Cuál es la regla básica de derivación para una potencia f(x) = a·xⁿ?',
        back: 'f\'(x) = a·n·xⁿ⁻¹. Además, la derivada de cualquier constante es 0 y la derivada de una suma es la suma de las derivadas.',
        hint: 'Baja el exponente a multiplicar y réstale 1.',
        tag: 'Cálculo I'
      },
      {
        id: 'calc1-2',
        front: '¿Qué representa geométricamente y físicamente la primera derivada f\'(x)?',
        back: 'Geométricamente es la pendiente de la recta tangente a la curva en x. En agronomía representa la tasa instantánea de cambio (por ejemplo, kg adicionales de cosecha por cada kg extra de nitrógeno).',
        hint: 'Pendiente de la recta tangente y razón de cambio instantánea.',
        tag: 'Cálculo I'
      },
      {
        id: 'calc1-3',
        front: '¿Cómo se encuentran máximos y mínimos locales usando la primera y segunda derivada?',
        back: '1) Se halla el punto crítico resolviendo f\'(x) = 0. 2) Se evalúa f\'\'(x): si f\'\'(x) < 0 es un MÁXIMO local; si f\'\'(x) > 0 es un MÍNIMO local.',
        hint: 'Primera derivada igual a cero y signo de la segunda derivada.',
        tag: 'Cálculo I'
      },
      {
        id: 'calc1-4',
        front: '¿Qué establece la Regla de la Cadena para derivar una función compuesta y = f(g(x))?',
        back: 'dy/dx = f\'(g(x)) · g\'(x). Se deriva la función exterior evaluada en la interior y se multiplica por la derivada de la función interior.',
        hint: 'Derivada de afuera por derivada de adentro.',
        tag: 'Cálculo I'
      },
      {
        id: 'calc1-5',
        front: '¿Cuál es la regla del producto y la regla del cociente para derivadas?',
        back: 'Producto: (u·v)\' = u\'·v + u·v\'. Cociente: (u/v)\' = (u\'·v − u·v\') ÷ v² (con v ≠ 0).',
        hint: 'En el cociente se resta en el numerador y se divide por v².',
        tag: 'Cálculo I'
      },
      {
        id: 'calc1-6',
        front: 'En Y(x) = 45 + 0.64x − 0.002x², ¿cómo se calcula la dosis x que maximiza el rendimiento?',
        back: 'Derivando: Y\'(x) = 0.64 − 0.004x = 0 ⇒ x = 0.64 ÷ 0.004 = 160 kg/ha. Como Y\'\'(x) = −0.004 < 0, es un máximo garantizado.',
        hint: 'Iguala Y\'(x) a cero y despeja x.',
        tag: 'Cálculo I'
      }
    ],
    quiz: [
      {
        id: 'q-c1-1',
        question: '¿Cuál es la primera derivada de f(x) = 5x³ − 4x² + 7x − 9?',
        options: ['15x² − 8x + 7', '15x³ − 8x² + 7', '5x² − 4x + 7', '15x² − 4x + 7'],
        correctIndex: 0,
        explanation: 'Aplicando la regla de potencias término a término: 3(5)x² − 2(4)x + 7 − 0 = 15x² − 8x + 7.',
        courseName: 'Cálculo I'
      },
      {
        id: 'q-c1-2',
        question: 'Si la curva de rendimiento es Y(x) = 45 + 0.64x − 0.002x², ¿qué dosis x maximiza el rendimiento?',
        options: ['80 kg/ha', '120 kg/ha', '160 kg/ha', '320 kg/ha'],
        correctIndex: 2,
        explanation: 'Y\'(x) = 0.64 − 0.004x = 0 ⇒ x = 0.64 ÷ 0.004 = 160 kg/ha.',
        courseName: 'Cálculo I'
      },
      {
        id: 'q-c1-3',
        question: 'Si en un punto crítico c se cumple f\'(c) = 0 y f\'\'(c) < 0, ¿qué tipo de punto es c?',
        options: ['Un mínimo local', 'Un máximo local', 'Una asíntota vertical', 'Un punto sin pendiente'],
        correctIndex: 1,
        explanation: 'Segunda derivada negativa (f\'\'(c) < 0) indica concavidad hacia abajo, confirmando un máximo local.',
        courseName: 'Cálculo I'
      },
      {
        id: 'q-c1-4',
        question: 'Calcula el límite lim(x→2) de (x² − 4) ÷ (x − 2):',
        options: ['0', '2', 'No existe', '4'],
        correctIndex: 3,
        explanation: 'Factorizando el numerador: (x − 2)(x + 2) ÷ (x − 2) = x + 2. Evaluando en x = 2 se obtiene 2 + 2 = 4.',
        courseName: 'Cálculo I'
      }
    ],
    formulas: [
      'Regla de potencias: d/dx(xⁿ) = n·xⁿ⁻¹   |   d/dx(c) = 0',
      'Producto: (u·v)\' = u\'v + uv\'   |   Cociente: (u/v)\' = (u\'v − uv\') ÷ v²',
      'Regla de la cadena: d/dx[f(g(x))] = f\'(g(x))·g\'(x)',
      'Exponencial y logaritmo: d/dx(eˣ) = eˣ   |   d/dx(ln x) = 1/x',
      'Máximo agronómico en Y(x) = a + bx − cx²: x* = b ÷ (2c)'
    ],
    summaryPoints: [
      'Los límites definen la continuidad y el concepto formal de derivada como razón de cambio instantánea.',
      'Las derivadas permiten optimizar dosis de fertilizantes, minimizar costos y analizar tasas de crecimiento vegetal.',
      'El criterio de la primera y segunda derivada identifica máximos, mínimos y puntos de inflexión.'
    ]
  },

  'cálculo ii': {
    cards: [
      {
        id: 'calc2-1',
        front: '¿Cuál es la fórmula básica de integración para potencias ∫ xⁿ dx (con n ≠ −1)?',
        back: '∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C. Para n = −1 se cumple ∫ (1/x) dx = ln|x| + C.',
        hint: 'Suma 1 al exponente y divide por el nuevo exponente.',
        tag: 'Cálculo II'
      },
      {
        id: 'calc2-2',
        front: '¿Qué establece el Teorema Fundamental del Cálculo para evaluar una integral definida ∫ₐᵇ f(x) dx?',
        back: 'Si F(x) es una antiderivada de f(x), entonces ∫ₐᵇ f(x) dx = F(b) − F(a). Representa el área neta bajo la curva entre a y b.',
        hint: 'Evalúa la antiderivada en el límite superior menos el inferior.',
        tag: 'Cálculo II'
      },
      {
        id: 'calc2-3',
        front: '¿Cómo se usa la integral definida para hallar el volumen acumulado de agua a partir del caudal Q(t)?',
        back: 'V = ∫ₜ₁ᵗ² Q(t) dt. Si Q(t) está en m³/h y t en horas, el resultado de la integral definida es el volumen total bombeado en m³.',
        hint: 'Integra el caudal respecto al tiempo.',
        tag: 'Cálculo II'
      },
      {
        id: 'calc2-4',
        front: '¿En qué consiste el método de integración por sustitución (cambio de variable u)?',
        back: 'Se elige u = g(x) y du = g\'(x) dx para transformar una integral compleja ∫ f(g(x))·g\'(x) dx en una integral directa ∫ f(u) du.',
        hint: 'Es el inverso directo de la regla de la cadena.',
        tag: 'Cálculo II'
      },
      {
        id: 'calc2-5',
        front: '¿Cuál es la fórmula de integración por partes?',
        back: '∫ u dv = u·v − ∫ v du. Es útil para integrar productos como ∫ x·eˣ dx o ∫ x·ln(x) dx.',
        hint: 'u·v menos integral de v·du.',
        tag: 'Cálculo II'
      },
      {
        id: 'calc2-6',
        question: '',
        front: '¿Cómo se calcula el área encerrada entre dos curvas f(x) ≥ g(x) en el intervalo [a, b]?',
        back: 'Área = ∫ₐᵇ [f(x) − g(x)] dx, restando la función superior menos la inferior en el intervalo de integración.',
        hint: 'Integral de la curva de arriba menos la de abajo.',
        tag: 'Cálculo II'
      }
    ].map(({ front, back, hint, tag, id }) => ({ id, front, back, hint, tag })),
    quiz: [
      {
        id: 'q-c2-1',
        question: 'Evalúa la integral definida ∫₀² 3x² dx:',
        options: ['4', '6', '8', '12'],
        correctIndex: 2,
        explanation: 'La antiderivada de 3x² es x³. Evaluando de 0 a 2: 2³ − 0³ = 8.',
        courseName: 'Cálculo II'
      },
      {
        id: 'q-c2-2',
        question: '¿Cuál es la integral indefinida ∫ (1/x) dx?',
        options: ['x⁰ + C', 'ln|x| + C', '−1/x² + C', 'eˣ + C'],
        correctIndex: 1,
        explanation: 'Para n = −1, la antiderivada de 1/x es el logaritmo natural ln|x| + C.',
        courseName: 'Cálculo II'
      },
      {
        id: 'q-c2-3',
        question: 'Una bomba entrega Q(t) = 1.2t − 0.1t² (m³/h) durante t = 0 a 10 h. ¿Cuál es el volumen total ∫₀¹⁰ Q(t) dt?',
        options: ['16.7 m³', '26.7 m³', '40.0 m³', '60.0 m³'],
        correctIndex: 1,
        explanation: 'F(t) = 0.6t² − (0.1/3)t³. En t = 10: 0.6(100) − 100/3 = 60 − 33.33 = 26.67 m³.',
        courseName: 'Cálculo II'
      },
      {
        id: 'q-c2-4',
        question: '¿Cuál es la fórmula correcta de integración por partes?',
        options: [
          '∫ u dv = u·v + ∫ v du',
          '∫ u dv = u·v − ∫ v du',
          '∫ u dv = u\'·v + u·v\'',
          '∫ u dv = (u·v) ÷ 2'
        ],
        correctIndex: 1,
        explanation: 'La integración por partes proviene de la derivada de un producto: ∫ u dv = u·v − ∫ v du.',
        courseName: 'Cálculo II'
      }
    ],
    formulas: [
      'Potencia: ∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C  (n ≠ −1)',
      'Logaritmo y exponencial: ∫ (1/x) dx = ln|x| + C   |   ∫ eˣ dx = eˣ + C',
      'Teorema Fundamental: ∫ₐᵇ f(x) dx = F(b) − F(a)',
      'Integración por partes: ∫ u dv = u·v − ∫ v du',
      'Volumen acumulado de caudal: V = ∫ₜ₁ᵗ² Q(t) dt'
    ],
    summaryPoints: [
      'La integral indefinida recupera una función a partir de su tasa de cambio (antiderivada).',
      'La integral definida calcula áreas de parcelas irregulares, volúmenes acumulados de riego y trabajo mecánico variable.',
      'Sustitución e integración por partes permiten resolver integrales compuestas y productos.'
    ]
  },

  'física i (general)': {
    cards: [
      {
        id: 'fis1-1',
        front: '¿Cómo se relacionan Fuerza (F), Trabajo Mecánico (W) y Potencia (P) en maquinaria agrícola?',
        back: 'F = m·a (Newtons), W = F·d (Joules) y P = W ÷ t = F·v (Watts). Para un tractor que tira con fuerza F a velocidad v, la potencia útil en la barra de tiro es P = F·v.',
        hint: 'Potencia equivale a fuerza multiplicada por velocidad.',
        tag: 'Física I'
      },
      {
        id: 'fis1-2',
        front: '¿Cómo se convierte una velocidad en km/h a m/s y Watts (W) a caballos de fuerza (HP)?',
        back: 'Velocidad: m/s = (km/h) ÷ 3.6. Potencia: 1 kW = 1,000 W y 1 HP ≈ 746 W (por tanto HP = W ÷ 746).',
        hint: 'Divide entre 3.6 para m/s y entre 746 para HP.',
        tag: 'Física I'
      },
      {
        id: 'fis1-3',
        front: '¿Qué enuncian las tres Leyes de Newton del movimiento?',
        back: '1.ª Inercia (sin fuerza neta, velocidad constante). 2.ª Dinámica (ΣF = m·a). 3.ª Acción y reacción (toda fuerza genera otra igual y opuesta).',
        hint: 'Inercia, F = m·a, y acción-reacción.',
        tag: 'Física I'
      },
      {
        id: 'fis1-4',
        front: '¿Cuál es la diferencia entre energía cinética (Ec) y energía potencial gravitacional (Ep)?',
        back: 'Ec = ½·m·v² (energía debida al movimiento). Ep = m·g·h (energía almacenada por la altura h, con g ≈ 9.81 m/s²).',
        hint: 'Velocidad al cuadrado vs. altura gravitacional.',
        tag: 'Física I'
      },
      {
        id: 'fis1-5',
        front: '¿Qué es el torque o momento de fuerza (τ) en un eje o toma de fuerza (TDF) de tractor?',
        back: 'τ = F × r (en N·m), donde r es el brazo de palanca perpendicular a la fuerza. Un mayor torque permite arrastrar implementos pesados a bajas revoluciones.',
        hint: 'Producto de la fuerza por la distancia radial.',
        tag: 'Física I'
      }
    ],
    quiz: [
      {
        id: 'q-f1-1',
        question: 'Un tractor avanza a 5.4 km/h jalando un arado con fuerza de 12,000 N. ¿Cuál es la potencia útil en kW?',
        options: ['12 kW', '18 kW', '64.8 kW', '9 kW'],
        correctIndex: 1,
        explanation: 'v = 5.4 ÷ 3.6 = 1.5 m/s. P = F·v = 12,000 N × 1.5 m/s = 18,000 W = 18 kW (≈ 24.1 HP).',
        courseName: 'Física I (General)'
      },
      {
        id: 'q-f1-2',
        question: '¿A cuántos Watts equivale aproximadamente 1 caballo de fuerza (HP)?',
        options: ['100 W', '500 W', '746 W', '1,000 W'],
        correctIndex: 2,
        explanation: '1 HP mecánico equivale a 745.7 W (prácticamente 746 W).',
        courseName: 'Física I (General)'
      },
      {
        id: 'q-f1-3',
        question: '¿A cuántos metros por segundo (m/s) equivalen 7.2 km/h?',
        options: ['1.0 m/s', '2.0 m/s', '3.6 m/s', '25.9 m/s'],
        correctIndex: 1,
        explanation: '7.2 ÷ 3.6 = 2.0 m/s.',
        courseName: 'Física I (General)'
      },
      {
        id: 'q-f1-4',
        question: 'Si una masa de 50 kg acelera a 2 m/s², ¿cuál es la fuerza neta aplicada según la 2.ª Ley de Newton?',
        options: ['25 N', '52 N', '100 N', '490 N'],
        correctIndex: 2,
        explanation: 'F = m·a = 50 kg × 2 m/s² = 100 Newtons.',
        courseName: 'Física I (General)'
      }
    ],
    formulas: [
      '2.ª Ley de Newton: ΣF = m · a   (1 N = 1 kg·m/s²)',
      'Trabajo y Potencia: W = F · d   |   P = W ÷ t = F · v',
      'Conversiones clave: m/s = (km/h) ÷ 3.6   |   1 HP ≈ 746 W   |   1 kW = 1,000 W',
      'Energía mecánica: Ec = ½·m·v²   |   Ep = m·g·h   (g = 9.81 m/s²)',
      'Torque: τ = F · r  (N·m)'
    ],
    summaryPoints: [
      'La mecánica clásica permite dimensionar la potencia real de tractores, implementos y estructuras rurales.',
      'Convertir correctamente entre km/h, m/s, Watts, kW y HP evita sobredimensionar o subestimar maquinaria.',
      'F = m·a, W = F·d y P = F·v son la base directa de Mecanización Agrícola.'
    ]
  },

  'física ii (aplicada)': {
    cards: [
      {
        id: 'fis2-1',
        front: '¿Cómo se calcula la presión hidrostática P de una columna de agua y cuál es la regla rápida en bares y PSI?',
        back: 'P = ρ·g·h (con ρ = 1,000 kg/m³ y g = 9.81 m/s²). Regla práctica en riego: 10 metros de columna de agua (mca) ≈ 1 bar ≈ 14.5 PSI ≈ 100 kPa.',
        hint: 'Cada 10 metros de desnivel vertical aportan ~1 bar.',
        tag: 'Física II'
      },
      {
        id: 'fis2-2',
        front: '¿Qué establece la Ecuación de Continuidad en una tubería de riego presurizado?',
        back: 'Q = A₁·v₁ = A₂·v₂. Si el diámetro (y área A) de la tubería se reduce, la velocidad del agua v aumenta proporcionalmente para mantener constante el caudal Q.',
        hint: 'Caudal = Área transversal × velocidad.',
        tag: 'Física II'
      },
      {
        id: 'fis2-3',
        front: '¿Qué describe el principio de Bernoulli en fluidos en movimiento?',
        back: 'P₁/(ρg) + v₁²/(2g) + z₁ = P₂/(ρg) + v₂²/(2g) + z₂ + hf. Relaciona presión, velocidad, elevación y pérdidas por fricción (hf) en sistemas de riego.',
        hint: 'Conservación de energía hidráulica a lo largo de una conducción.',
        tag: 'Física II'
      },
      {
        id: 'fis2-4',
        front: '¿Cómo se calcula la potencia hidráulica y eléctrica de una bomba (Ley de Ohm y Potencia)?',
        back: 'Electricidad: V = I·R y P = V·I (Watts). Hidráulica: P_hid (kW) = (Q[L/s] × H[mca]) ÷ (102 × Eficiencia).',
        hint: 'Combina caudal, altura dinámica total y eficiencia de la bomba.',
        tag: 'Física II'
      },
      {
        id: 'fis2-5',
        front: '¿Qué mide la ecuación de calor sensible Q = m·c·ΔT en poscosecha e invernaderos?',
        back: 'Calcula la energía térmica necesaria para enfriar o calentar una masa m de producto agrícola (con calor específico c) cambiando su temperatura en ΔT.',
        hint: 'Masa por calor específico por cambio de temperatura.',
        tag: 'Física II'
      }
    ],
    quiz: [
      {
        id: 'q-f2-1',
        question: 'Un reservorio de riego está 15 metros arriba del cultivo. ¿Qué presión estática aproximada entrega por gravedad?',
        options: ['0.5 bar (7.2 PSI)', '1.5 bar (21.7 PSI)', '5.0 bar (72.5 PSI)', '15 bar (217 PSI)'],
        correctIndex: 1,
        explanation: 'Cada 10 mca ≈ 1 bar (14.5 PSI). Por tanto, 15 mca ≈ 1.5 bar ≈ 21.75 PSI.',
        courseName: 'Física II (Aplicada)'
      },
      {
        id: 'q-f2-2',
        question: 'Según la ecuación de continuidad Q = A·v, si el área de una tubería se reduce a la mitad manteniendo el caudal constante, ¿qué pasa con la velocidad del agua?',
        options: ['Se reduce a la mitad', 'Se mantiene igual', 'Se duplica', 'Se cuadruplica'],
        correctIndex: 2,
        explanation: 'Como A₁·v₁ = A₂·v₂, si A₂ = A₁/2 entonces v₂ = 2·v₁ (la velocidad se duplica).',
        courseName: 'Física II (Aplicada)'
      },
      {
        id: 'q-f2-3',
        question: 'Un motor eléctrico de bomba trabaja a 220 V consumiendo 5 A (factor de potencia ~1). ¿Qué potencia eléctrica demanda?',
        options: ['44 W', '225 W', '1,100 W (1.1 kW)', '2,200 W'],
        correctIndex: 2,
        explanation: 'P = V × I = 220 V × 5 A = 1,100 W = 1.1 kW.',
        courseName: 'Física II (Aplicada)'
      }
    ],
    formulas: [
      'Presión hidrostática: P = ρ · g · h   |   10 mca ≈ 1 bar ≈ 14.5 PSI',
      'Continuidad: Q = A₁·v₁ = A₂·v₂',
      'Potencia de bomba: P(kW) = (Q[L/s] × H[mca]) ÷ (102 × Ef)',
      'Electricidad básica: V = I · R   |   P = V · I',
      'Calor sensible: Q = m · c · ΔT'
    ],
    summaryPoints: [
      'La presión hidrostática por gravedad (10 mca ≈ 1 bar) permite diseñar sistemas de riego sin bombeo en zonas montañosas.',
      'Continuidad y Bernoulli explican el comportamiento del caudal y pérdidas por fricción en tuberías.',
      'Termodinámica y electricidad respaldan el manejo de invernaderos, cuartos fríos y equipos de bombeo.'
    ]
  },

  'química inorgánica': {
    cards: [
      {
        id: 'qi-1',
        front: '¿Cómo se define el pH químicamente y qué rango es óptimo para la mayoría de cultivos?',
        back: 'pH = −log₁₀[H⁺]. Es una escala logarítmica de 0 a 14: pH < 7 es ácido, 7 es neutro y > 7 es alcalino. El rango óptimo agrícola general es pH 5.5 a 6.8.',
        hint: 'Cada unidad de pH cambia 10 veces la acidez.',
        tag: 'Química Inorgánica'
      },
      {
        id: 'qi-2',
        front: '¿A qué equivale 1 ppm en soluciones nutritivas y cómo se calcula el fertilizante necesario para un tanque?',
        back: '1 ppm = 1 mg/L = 1 g por cada 1,000 L. Para preparar C ppm en V litros con un fertilizante de pureza P%: gramos = (C × V ÷ 1,000) ÷ (P / 100).',
        hint: '1 ppm es 1 miligramo por litro.',
        tag: 'Química Inorgánica'
      },
      {
        id: 'qi-3',
        front: '¿Cuál es la fórmula de dilución de soluciones y la fórmula de Molaridad (M)?',
        back: 'Dilución: C₁·V₁ = C₂·V₂. Molaridad: M = moles de soluto ÷ Litros de solución (donde moles = masa en gramos ÷ masa molar g/mol).',
        hint: 'Concentración inicial por volumen inicial igual a final.',
        tag: 'Química Inorgánica'
      },
      {
        id: 'qi-4',
        front: '¿En qué formas iónicas absorben principalmente las raíces el Nitrógeno, Fósforo y Potasio?',
        back: 'Nitrógeno como nitrato (NO₃⁻) y amonio (NH₄⁺); Fósforo como fosfatos (H₂PO₄⁻ y HPO₄²⁻); Potasio como catión K⁺.',
        hint: 'Aniones y cationes disueltos en la solución del suelo.',
        tag: 'Química Inorgánica'
      },
      {
        id: 'qi-5',
        front: '¿Por qué nunca se mezclan en el mismo tanque concentrado Nitrato de Calcio con sulfatos o fosfatos?',
        back: 'Porque el calcio (Ca²⁺) reacciona con sulfato (SO₄²⁻) o fosfato (PO₄³⁻) formando precipitados insolubles (yeso o fosfato de calcio) que tapan los goteros.',
        hint: 'Formación de sales insolubles (precipitados).',
        tag: 'Química Inorgánica'
      }
    ],
    quiz: [
      {
        id: 'q-qi-1',
        question: 'Para preparar 1,000 L de solución nutritiva a 150 ppm de Nitrógeno puro, ¿cuántos gramos de N puro se requieren?',
        options: ['15 g', '150 g', '1,500 g', '0.15 g'],
        correctIndex: 1,
        explanation: '1 ppm = 1 mg/L. Entonces 150 mg/L × 1,000 L = 150,000 mg = 150 gramos de N puro.',
        courseName: 'Química Inorgánica'
      },
      {
        id: 'q-qi-2',
        question: '¿Cuántas veces más ácido es un suelo con pH 5.0 comparado con uno de pH 6.0?',
        options: ['1 vez más ácido', '2 veces más ácido', '10 veces más ácido', '100 veces más ácido'],
        correctIndex: 2,
        explanation: 'La escala de pH es logarítmica base 10: cada unidad menos implica 10 veces mayor concentración de iones H⁺.',
        courseName: 'Química Inorgánica'
      },
      {
        id: 'q-qi-3',
        question: 'Usando C₁·V₁ = C₂·V₂, ¿cuántos mL de una solución madre al 10% necesitas para preparar 1,000 mL al 2%?',
        options: ['50 mL', '100 mL', '200 mL', '500 mL'],
        correctIndex: 2,
        explanation: 'V₁ = (C₂·V₂) ÷ C₁ = (2 × 1,000) ÷ 10 = 200 mL.',
        courseName: 'Química Inorgánica'
      }
    ],
    formulas: [
      'pH = −log₁₀[H⁺]   |   pH + pOH = 14',
      'Concentración ppm: 1 ppm = 1 mg/L = 1 g / 1,000 L',
      'Dilución: C₁ · V₁ = C₂ · V₂',
      'Molaridad: M = n ÷ V(L)   |   n = masa(g) ÷ Peso Molecular(g/mol)'
    ],
    summaryPoints: [
      'El pH controla la disponibilidad química de nutrientes y la estabilidad de agroquímicos en agua.',
      'El manejo de ppm, molaridad y C₁V₁ = C₂V₂ es indispensable para preparar tanques de fertirriego.',
      'Conocer la compatibilidad iónica evita precipitados que obstruyen goteros.'
    ]
  },

  'estadística para la toma de decisiones': {
    cards: [
      {
        id: 'est-1',
        front: '¿Cómo se calcula la media aritmética (x̄), la desviación estándar (s) y el Coeficiente de Variación (CV%)?',
        back: 'x̄ = (Σxᵢ) ÷ n; s = √[Σ(xᵢ − x̄)² ÷ (n − 1)]; CV(%) = (s ÷ x̄) × 100. El CV permite comparar dispersión entre variables con distintas unidades.',
        hint: 'CV relaciona la desviación estándar con la media en porcentaje.',
        tag: 'Estadística'
      },
      {
        id: 'est-2',
        front: 'En la distribución normal (Campana de Gauss), ¿qué porcentaje de datos cae dentro de ±1σ y ±2σ?',
        back: 'Aproximadamente 68% de los datos cae dentro de μ ± 1σ, 95% dentro de μ ± 2σ y 99.7% dentro de μ ± 3σ.',
        hint: 'Regla empírica 68 - 95 - 99.7.',
        tag: 'Estadística'
      },
      {
        id: 'est-3',
        front: '¿Qué significa un valor-p (p-value) menor a 0.05 en una prueba estadística o ANOVA agrícola?',
        back: 'Indica que existe evidencia estadísticamente significativa (con 95% de confianza) para rechazar la hipótesis nula (H₀) y concluir que hay diferencia real entre tratamientos.',
        hint: 'Nivel de significancia α = 0.05.',
        tag: 'Estadística'
      },
      {
        id: 'est-4',
        front: '¿Cómo se interpreta el Coeficiente de Variación (CV%) en ensayos de campo agronómicos?',
        back: 'CV < 10% indica precisión excelente; 10–20% es aceptable para ensayos a campo abierto; CV > 25–30% alerta alta heterogeneidad del lote o error experimental.',
        hint: 'Menor CV significa mayor uniformidad y precisión.',
        tag: 'Estadística'
      }
    ],
    quiz: [
      {
        id: 'q-est-1',
        question: 'Un ensayo de maíz tuvo media x̄ = 80 qq/mz y desviación estándar s = 8 qq/mz. ¿Cuál es su Coeficiente de Variación (CV%)?',
        options: ['5%', '10%', '16%', '80%'],
        correctIndex: 1,
        explanation: 'CV(%) = (s ÷ x̄) × 100 = (8 ÷ 80) × 100 = 10% (excelente uniformidad).',
        courseName: 'Estadística para la Toma de Decisiones'
      },
      {
        id: 'q-est-2',
        question: 'En un ANOVA de 4 fertilizantes obtienes p = 0.012 (con α = 0.05). ¿Qué concluyes?',
        options: [
          'No hay diferencia entre tratamientos',
          'Se rechaza H₀: al menos un fertilizante difiere significativamente en rendimiento',
          'El ensayo falló y debe repetirse',
          'Todos los tratamientos produjeron exactamente lo mismo'
        ],
        correctIndex: 1,
        explanation: 'Como p = 0.012 < 0.05, existe diferencia estadísticamente significativa y procede una prueba de medias (Tukey o Duncan).',
        courseName: 'Estadística para la Toma de Decisiones'
      }
    ],
    formulas: [
      'Media aritmética: x̄ = (Σ xᵢ) ÷ n',
      'Varianza muestral: s² = Σ(xᵢ − x̄)² ÷ (n − 1)   |   Desv. estándar: s = √s²',
      'Coeficiente de Variación: CV(%) = (s ÷ x̄) × 100',
      'Error estándar de la media: EE = s ÷ √n'
    ],
    summaryPoints: [
      'La estadística descriptiva resume lotes de campo mediante tendencia central (media/mediana) y dispersión (s, CV%).',
      'Las pruebas de hipótesis y el valor-p respaldan decisiones técnicas con rigor científico.'
    ]
  },

  'biología general': {
    cards: [
      {
        id: 'bio-1',
        front: '¿Qué tres organelos distinguen a la célula vegetal y cuál es su papel en los cultivos?',
        back: 'Pared celular de celulosa (rigidez y soporte), cloroplastos (fotosíntesis) y gran vacuola central (almacenamiento de agua y presión de turgencia).',
        hint: 'Pared, cloroplastos y vacuola.',
        tag: 'Biología General'
      },
      {
        id: 'bio-2',
        front: '¿Qué ocurre en la célula vegetal durante la turgencia vs. la plasmólisis?',
        back: 'En turgencia entra agua por ósmosis y la célula permanece firme; en plasmólisis (exceso de sales o sequía) el agua sale de la vacuola y el tejido se marchita.',
        hint: 'Flujo osmótico del agua hacia dentro o hacia fuera.',
        tag: 'Biología General'
      },
      {
        id: 'bio-3',
        front: '¿Cuál es la diferencia fundamental entre mitosis y meiosis en plantas?',
        back: 'La mitosis produce 2 células genéticamente idénticas (crecimiento de raíces, tallos y hojas); la meiosis produce 4 células haploides (gametos en polen y óvulos) con recombinación genética.',
        hint: 'Crecimiento somático vs. reproducción sexual.',
        tag: 'Biología General'
      }
    ],
    quiz: [
      {
        id: 'q-bio-1',
        question: '¿Qué fenómeno celular ocurre cuando un exceso de fertilizante salino junto a la raíz extrae agua de la vacuola?',
        options: ['Fotosíntesis', 'Plasmólisis', 'Mitosis', 'Transpiración estomática'],
        correctIndex: 1,
        explanation: 'El medio hipertónico extrae agua por ósmosis desde la vacuola, provocando plasmólisis y marchitez.',
        courseName: 'Biología General'
      }
    ],
    formulas: [
      'Fotosíntesis: 6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂',
      'Respiración celular: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ATP'
    ],
    summaryPoints: [
      'La célula vegetal explica la turgencia, absorción de agua, fotosíntesis y respuesta a salinidad.',
      'Mitosis impulsa el crecimiento vegetativo y meiosis genera variabilidad genética.'
    ]
  },
  'desarrollo humano y profesional': {
    cards: [
      {
        id: 'dhp-1',
        front: '¿Cuáles son los 5 pilares de la Inteligencia Emocional según Daniel Goleman?',
        back: 'Tres competencias personales (Autoconciencia, Autorregulación y Automotivación) y dos competencias sociales (Empatía y Habilidades Sociales).',
        hint: '3 personales + 2 sociales.',
        tag: 'Desarrollo Humano y Profesional'
      },
      {
        id: 'dhp-2',
        front: '¿Cómo se construye un mensaje de comunicación asertiva (estructura HIP)?',
        back: 'Hecho observable (sin etiquetas) + Impacto concreto + Propuesta respetuosa de solución. Permite corregir errores técnicos sin agredir a la persona.',
        hint: 'Hecho + Impacto + Propuesta.',
        tag: 'Desarrollo Humano y Profesional'
      },
      {
        id: 'dhp-3',
        front: '¿Por qué el Cuadrante II de la Matriz de Eisenhower es clave para el éxito universitario y rural?',
        back: 'Agrupa actividades Importantes pero No Urgentes (estudio semanal, planificación, mantenimiento preventivo), evitando que exploten después como crisis del Cuadrante I.',
        hint: 'Prevenir vs. apagar incendios.',
        tag: 'Desarrollo Humano y Profesional'
      },
      {
        id: 'dhp-4',
        front: '¿Cuáles son los 4 estilos del Liderazgo Situacional (Hersey & Blanchard)?',
        back: 'E1 Dirigir (novato entusiasta), E2 Entrenar (aprendiz con dudas), E3 Participar (capaz cauteloso) y E4 Delegar (experto autónomo con meta clara).',
        hint: 'Se adaptan a competencia y compromiso.',
        tag: 'Desarrollo Humano y Profesional'
      },
      {
        id: 'dhp-5',
        front: '¿Qué es el MAAN (BATNA) en el Método de Negociación de Harvard?',
        back: 'Mejor Alternativa a un Acuerdo Negociado: tu plan B real si no hay acuerdo justo. Conocerlo te protege de aceptar tratos desfavorables.',
        hint: 'Plan B antes de sentarse a negociar.',
        tag: 'Desarrollo Humano y Profesional'
      },
      {
        id: 'dhp-6',
        front: '¿Qué enseñan los principios de Dale Carnegie ("Cómo ganar amigos e influir sobre las personas") para el trabajo con productores?',
        back: 'Evitar criticar o humillar, dar aprecio sincero, recordar el nombre de cada persona, escuchar activamente, hablar desde los intereses del productor y guiar con preguntas en lugar de órdenes secas.',
        hint: 'Empatía, escucha, aprecio honesto y liderazgo sin resentimiento.',
        tag: 'Desarrollo Humano y Profesional'
      },
      {
        id: 'dhp-7',
        front: '¿Cuáles son las claves prácticas de "¿Cómo llego a fin de mes?" (Andrés Panasiuk) y la sabiduría de Proverbios para el profesional?',
        back: 'Vivir dentro de tus posibilidades con presupuesto escrito, evitar deudas de consumo, ahorrar para emergencias, separar finanzas personales de la finca y actuar con integridad, diligencia y buen consejo.',
        hint: 'Control del gasto, ahorro, integridad y diligencia.',
        tag: 'Desarrollo Humano y Profesional'
      }
    ],
    quiz: [
      {
        id: 'q-dhp-1',
        question: '¿En qué cuadrante de Eisenhower se clasifica planificar el calendario semanal de riego y estudiar antes de parciales?',
        options: ['Cuadrante I', 'Cuadrante II (Importante, No Urgente)', 'Cuadrante III', 'Cuadrante IV'],
        correctIndex: 1,
        explanation: 'Son tareas estratégicas y preventivas (Cuadrante II) que reducen emergencias futuras.',
        courseName: 'Desarrollo Humano y Profesional'
      },
      {
        id: 'q-dhp-2',
        question: '¿Qué estilo de liderazgo situacional conviene usar con un caporal experto y comprometido en una labor que domina?',
        options: ['E1 Dirigir paso a paso', 'E4 Delegar con metas claras y autonomía', 'Microgestión constante', 'Evitar darle objetivos'],
        correctIndex: 1,
        explanation: 'Los colaboradores M4 (alta competencia y compromiso) rinden mejor cuando se delegan metas claras con autonomía.',
        courseName: 'Desarrollo Humano y Profesional'
      },
      {
        id: 'q-dhp-3',
        question: 'Según los principios de relaciones humanas de Dale Carnegie, ¿qué estrategia logra mayor cooperación al corregir un error en campo?',
        options: [
          'Reconocer primero lo que el equipo hace bien, hablar con respeto y hacer preguntas que inviten a mejorar sin humillar',
          'Criticar en público frente a toda la finca para dar ejemplo',
          'Decir directamente "usted está completamente equivocado"',
          'Ignorar el error aunque afecte la cosecha'
        ],
        correctIndex: 0,
        explanation: 'Carnegie demuestra que la crítica humillante genera defensiva, mientras el aprecio sincero y las preguntas respetuosas motivan cambios duraderos.',
        courseName: 'Desarrollo Humano y Profesional'
      },
      {
        id: 'q-dhp-4',
        question: 'De acuerdo con Andrés Panasiuk ("¿Cómo llego a fin de mes?"), ¿de qué depende principalmente la tranquilidad financiera?',
        options: [
          'De usar tarjetas de crédito para mantener un estilo de vida superior al ingreso',
          'De esperar a ganar el triple antes de empezar a ahorrar',
          'De mezclar el dinero personal con la caja del emprendimiento',
          'De administrar con presupuesto escrito, gastar menos de lo que se gana y evitar deudas de consumo'
        ],
        correctIndex: 3,
        explanation: 'La prosperidad integral se construye con planificación, control de gastos, ahorro constante y decisiones financieras prudentes.',
        courseName: 'Desarrollo Humano y Profesional'
      }
    ],
    formulas: [
      'Meta SMART = Específica + Medible + Alcanzable + Relevante + Plazo',
      'Asertividad (HIP) = Hecho observable + Impacto concreto + Propuesta',
      'Método Harvard = Personas ≠ Problema + Intereses + Opciones + Criterios Objetivos',
      'Presupuesto Panasiuk = Ingreso Real − Ahorro Planificado − Gastos Priorizados ≥ 0'
    ],
    summaryPoints: [
      'La integridad ética, la sabiduría práctica (Proverbios) y la ausencia de conflictos de interés sostienen la credibilidad del agrónomo.',
      'Los principios de Dale Carnegie, el liderazgo situacional y el diálogo horizontal multiplican los resultados en equipos de campo.',
      'Aplicar un presupuesto real (Panasiuk) protege tus estudios y la rentabilidad de tus futuros proyectos agrícolas.'
    ]
  },
  'dibujo asistido por computadora para agronomía': {
    cards: [
      {
        id: 'cad-1',
        front: '¿A qué escala debes dibujar siempre en el Espacio Modelo (Model Space) y dónde aplicas la escala de impresión?',
        back: 'En Espacio Modelo se dibuja SIEMPRE a escala real 1:1 (en metros). La escala de reducción (1:100, 1:500) se aplica únicamente en los Viewports del Espacio Papel (Layout).',
        hint: '1:1 en Modelo; escala en Layout.',
        tag: 'Dibujo Asistido por Computadora para Agronomía'
      },
      {
        id: 'cad-2',
        front: '¿Qué diferencia hay entre coordenadas absolutas (X,Y), relativas (@ΔX,ΔY) y polares (@d<θ)?',
        back: 'Absolutas miden desde el origen (0,0); relativas miden desplazamientos desde el último punto; polares indican distancia y ángulo desde el último punto.',
        hint: 'El símbolo @ indica referencia desde el punto anterior.',
        tag: 'Dibujo Asistido por Computadora para Agronomía'
      },
      {
        id: 'cad-3',
        front: '¿Por qué debes usar DIMALIGNED (DAL) en lugar de DIMLINEAR (DLI) sobre linderos inclinados?',
        back: 'Porque DIMLINEAR solo mide proyecciones horizontal o vertical (reporta una medida falsa más corta), mientras DIMALIGNED mide la longitud real inclinada.',
        hint: 'Proyección vs. longitud real inclinada.',
        tag: 'Dibujo Asistido por Computadora para Agronomía'
      },
      {
        id: 'cad-4',
        front: '¿Cuál es la fórmula para calcular el factor ZOOM XP en un Layout (Modelo en metros, Papel en milímetros)?',
        back: 'Factor XP = 1000 ÷ Escala. Ejemplos: 1:100 → 10XP; 1:250 → 4XP; 1:500 → 2XP; 1:1,000 → 1XP. Luego bloquea siempre el Viewport.',
        hint: '1 metro = 1,000 milímetros.',
        tag: 'Dibujo Asistido por Computadora para Agronomía'
      },
      {
        id: 'cad-5',
        front: '¿Cómo se ingresan coordenadas UTM/topográficas en CAD y cuál es el formato ideal para intercambiar con QGIS?',
        back: 'En CAD siempre X = Este y Y = Norte. El formato universal de intercambio vectorial entre CAD, QGIS y GPS es .DXF.',
        hint: 'X=Este, Y=Norte · formato .DXF.',
        tag: 'Dibujo Asistido por Computadora para Agronomía'
      }
    ],
    quiz: [
      {
        id: 'q-cad-1',
        question: 'En un plano a escala 1:500, ¿cuántos metros reales mide una tubería que mide 14 cm en papel?',
        options: ['7 m', '70 m', '700 m', '14 m'],
        correctIndex: 1,
        explanation: '1 cm en 1:500 equivale a 5 m reales: 14 × 5 = 70 metros.',
        courseName: 'Dibujo Asistido por Computadora para Agronomía'
      },
      {
        id: 'q-cad-2',
        question: 'Con Espacio Modelo en metros y Layout en milímetros, ¿qué factor ZOOM XP fija exactamente la escala 1:250?',
        options: ['2.5XP', '4XP (1000/250)', '25XP', '0.4XP'],
        correctIndex: 1,
        explanation: '1000 ÷ 250 = 4XP; después bloquea el Viewport para conservar la escala exacta.',
        courseName: 'Dibujo Asistido por Computadora para Agronomía'
      }
    ],
    formulas: [
      'Escala: E = Dibujo (D) ÷ Realidad (R)   |   1 ha = 10,000 m² ≈ 1.431 mz',
      'Polares → Cartesianas: ΔX = d·cos(θ)   |   ΔY = d·sin(θ)',
      'Viewport Layout (m → mm): Factor XP = 1000 ÷ Escala'
    ],
    summaryPoints: [
      'Dibuja a escala real 1:1 con PLINE cerrada, OSNAP (F3) y capas ordenadas en ByLayer.',
      'Plotea siempre en Layout a 1:1 (sin Fit to Paper) y exporta a .DXF para enlazar con SIG.'
    ]
  },

  'anatomía y morfología vegetal': {
    cards: [
      {
        id: 'ana-1',
        front: '¿Qué diferencia estructural y funcional existe entre los tejidos meristemáticos apicales y los laterales (cámbium)?',
        back: 'Los meristemos apicales (caulinar y radicular) producen crecimiento primario en longitud; el cámbium vascular y el felógeno producen crecimiento secundario en grosor (xilema y floema secundarios y peridermis).',
        hint: 'Longitud (primario) vs. grosor en tallos y raíces leñosas (secundario).',
        tag: 'Anatomía y Morfología Vegetal'
      },
      {
        id: 'ana-2',
        front: '¿Cómo se diferencian el parénquima, el colénquima y el esclerénquima en la estructura vegetal?',
        back: 'Parénquima: células vivas de pared delgada (fotosíntesis, reserva). Colénquima: células vivas con pared primaria engrosada de pectina/celulosa (sostén flexible). Esclerénquima: células muertas con pared secundaria lignificada (sostén rígido).',
        hint: 'Pared delgada viva, pared primaria flexible viva y pared lignificada rígida.',
        tag: 'Anatomía y Morfología Vegetal'
      },
      {
        id: 'ana-3',
        front: '¿Cuál es la función del xilema y del floema, y por qué es vital alinear el cámbium al injertar?',
        back: 'El xilema (traqueidas y vasos lignificados muertos) transporta agua y sales minerales en sentido ascendente; el floema (tubos cribosos vivos y células acompañantes) moviliza fotoasimilados bidireccionalmente. El contacto cambial permite formar puente vascular en injertos.',
        hint: 'Agua/minerales hacia arriba vs. sacarosa fuente-sumidero.',
        tag: 'Anatomía y Morfología Vegetal'
      },
      {
        id: 'ana-4',
        front: '¿Qué diferencias anatómicas distinguen a una monocotiledónea (maíz) de una dicotiledónea (frijol, café)?',
        back: 'Monocotiledónea: 1 cotiledón, raíz fasciculada, haces vasculares dispersos sin cámbium, nervadura paralela y flores trímeras. Dicotiledónea: 2 cotiledones, raíz pivotante, haces en anillo con cámbium, nervadura reticulada y flores tetra/pentámeras.',
        hint: 'Cotiledones, raíz, disposición de haces vasculares y nervadura foliar.',
        tag: 'Anatomía y Morfología Vegetal'
      },
      {
        id: 'ana-5',
        front: '¿Qué función cumple la banda de Caspari en la endodermis de la raíz?',
        back: 'Es un depósito impermeable de suberina y lignina en las paredes radiales y transversales de la endodermis que bloquea el paso apoplástico libre y obliga al agua e iones a cruzar selectivamente la membrana plasmática (vía simplástica).',
        hint: 'Filtro selectivo suberizado entre el córtex y el cilindro vascular.',
        tag: 'Anatomía y Morfología Vegetal'
      },
      {
        id: 'ana-6',
        front: '¿Cómo difiere la anatomía foliar C3 (frijol, café) de la anatomía Kranz en plantas C4 (maíz, caña)?',
        back: 'Las hojas C3 presentan parénquima en empalizada y esponjoso sin vaina cloroplástica prominente; las C4 poseen anatomía Kranz con una corona compacta de células de la vaina del haz ricas en cloroplastos que concentran CO₂ alrededor de la RuBisCO.',
        hint: 'Vaina del haz en corona que reduce la fotorrespiración.',
        tag: 'Anatomía y Morfología Vegetal'
      }
    ],
    quiz: [
      {
        id: 'ana-q1',
        question: '¿Qué tejido vegetal vivo proporciona sostén flexible a pecíolos y tallos jóvenes en crecimiento?',
        options: ['Colénquima', 'Esclerénquima', 'Xilema secundario', 'Súber o corcho'],
        correctIndex: 0,
        explanation: 'El colénquima está formado por células vivas con paredes primarias engrosadas de forma irregular sin lignina, lo que brinda resistencia sin impedir el alargamiento.',
        courseName: 'Anatomía y Morfología Vegetal'
      },
      {
        id: 'ana-q2',
        question: 'Al hacer un corte transversal del tallo de maíz (monocotiledónea), ¿cómo se observan los haces vasculares?',
        options: [
          'En un anillo único con cámbium continuo',
          'Dispersos en el parénquima fundamental y sin cámbium vascular',
          'Concentrados únicamente en la epidermis',
          'Formando anillos anuales de crecimiento leñoso'
        ],
        correctIndex: 1,
        explanation: 'Los tallos de monocotiledóneas poseen haces vasculares cerrados (sin cámbium) distribuidos en atactostela por todo el tejido fundamental.',
        courseName: 'Anatomía y Morfología Vegetal'
      },
      {
        id: 'ana-q3',
        question: '¿Cuál es el papel principal de la banda de Caspari ubicada en la endodermis radicular?',
        options: [
          'Realizar la fotosíntesis en raíces subterráneas',
          'Almacenar almidón en el córtex externo',
          'Impedir el paso apoplástico sin control y forzar la absorción selectiva por membrana',
          'Producir pelos radicales en la zona de maduración'
        ],
        correctIndex: 2,
        explanation: 'La impregnación de suberina en la banda de Caspari sella el espacio intercelular y garantiza que los solutos pasen por transportadores de membrana antes de entrar al xilema.',
        courseName: 'Anatomía y Morfología Vegetal'
      },
      {
        id: 'ana-q4',
        question: '¿Qué estructura anatómica controla el intercambio de CO₂ y la transpiración foliar mediante cambios de turgencia?',
        options: ['Las lenticelas suberosas', 'Los tricomas glandulares', 'Las esclereidas del mesófilo', 'Las células oclusivas de los estomas'],
        correctIndex: 3,
        explanation: 'Las células oclusivas abren o cierran el ostíolo estomático al ganar o perder agua (K⁺ y turgencia), regulando la entrada de CO₂ y la pérdida de vapor.',
        courseName: 'Anatomía y Morfología Vegetal'
      }
    ],
    formulas: [
      'Índice estomático: IE (%) = [N.º estomas ÷ (N.º estomas + N.º células epidérmicas)] × 100',
      'Densidad estomática: DE = N.º estomas ÷ Área del campo visual (mm²)',
      'Área foliar estimada: AF = Largo (L) × Ancho máximo (A) × factor k (maíz ≈ 0.75)',
      'Índice de Área Foliar: IAF = Área foliar total de la planta (m²) ÷ Área de suelo asignada (m²)',
      'Área foliar específica: AFE = Área foliar (cm²) ÷ Masa seca foliar (g)'
    ],
    summaryPoints: [
      'Meristemos apicales y laterales explican cómo podar, enraizar estacas y alinear el cámbium en injertos frutales.',
      'Xilema y floema tienen direcciones y presiones opuestas; su obstrucción por hongos vasculares provoca marchitez severa.',
      'Distinguir anatomía monocotiledónea vs. dicotiledónea orienta el uso de herbicidas selectivos y prácticas de labranza.',
      'La anatomía foliar (estomas, cutícula, Kranz C4) explica la eficiencia en el uso del agua en climas secos de Guatemala.'
    ]
  },

  'comunicación científica': {
    cards: [
      {
        id: 'com-1',
        front: '¿Qué significa la estructura IMRyD en un artículo científico agronómico y qué responde cada sección?',
        back: 'Introducción (qué problema y objetivo se investigó), Materiales y Métodos (cómo se ejecutó para que sea replicable), Resultados (qué datos se hallaron sin opinar) y Discusión (qué significan comparados con la literatura).',
        hint: 'Cuatro pilares estándar de la publicación científica.',
        tag: 'Comunicación Científica'
      },
      {
        id: 'com-2',
        front: '¿Qué características debe cumplir un título científico y un resumen (abstract) efectivo?',
        back: 'El título debe ser preciso, informativo (12–15 palabras), sin abreviaturas oscuras y reflejar cultivo, factor y variable. El resumen sintetiza en 150–250 palabras objetivo, diseño, resultados cuantitativos clave y conclusión sin citas.',
        hint: 'Concisión, datos numéricos clave y ausencia de citas en el resumen.',
        tag: 'Comunicación Científica'
      },
      {
        id: 'com-3',
        front: '¿Cómo se emplean los operadores booleanos AND, OR y NOT en bases de datos científicas como SciELO o AGRIS?',
        back: 'AND intersecta términos (restringe y enfoca la búsqueda), OR une sinónimos (amplía la cobertura) y NOT excluye términos irrelevantes. Las comillas ("") buscan frases exactas.',
        hint: 'AND acota, OR amplía, NOT excluye.',
        tag: 'Comunicación Científica'
      },
      {
        id: 'com-4',
        front: '¿Cuál es la regla básica de citación en texto y en lista de referencias bajo norma APA 7.ª edición?',
        back: 'En texto: (Apellido, año) para 1 autor, (A & B, año) para 2, y (Primer autor et al., año) desde 3 autores. Cada cita en texto debe coincidir exactamente con una entrada en Referencias ordenada alfabéticamente con DOI o URL activa.',
        hint: 'Correspondencia 1 a 1 entre citas en el cuerpo y la lista final.',
        tag: 'Comunicación Científica'
      },
      {
        id: 'com-5',
        front: '¿Qué diferencia existe entre una tabla científica y una figura, y dónde se coloca el título de cada una?',
        back: 'Las tablas muestran valores numéricos exactos (medias, CV %, letras de Tukey) con título ARRIBA y solo líneas horizontales. Las figuras muestran tendencias visuales o mapas con título/pie ABAJO (o arriba según norma APA 7) y ejes con unidades SI.',
        hint: 'Exactitud numérica vs. tendencia visual; sin duplicar los mismos datos.',
        tag: 'Comunicación Científica'
      },
      {
        id: 'com-6',
        front: '¿Qué constituyen el plagio, el autoplagio y la fabricación de datos en ética de la publicación científica?',
        back: 'Plagio es apropiarse de texto o ideas ajenas sin cita ni paráfrasis real; autoplagio es reciclar trabajos propios previos como inéditos; fabricación o falsificación es inventar o alterar mediciones de campo, faltas graves que invalidan un informe o tesis.',
        hint: 'Integridad académica y trazabilidad de datos primarios.',
        tag: 'Comunicación Científica'
      }
    ],
    quiz: [
      {
        id: 'com-q1',
        question: 'En la estructura IMRyD, ¿en qué sección deben describirse el diseño experimental, la ubicación y el análisis estadístico?',
        options: ['Materiales y Métodos', 'Resultados', 'Discusión', 'Resumen únicamente'],
        correctIndex: 0,
        explanation: 'Materiales y Métodos detalla el sitio, material vegetal, tratamientos, diseño (DCA/DBCA) y software estadístico para garantizar la reproducibilidad.',
        courseName: 'Comunicación Científica'
      },
      {
        id: 'com-q2',
        question: '¿Qué ecuación de búsqueda en bases científicas recupera artículos sobre roya en café en español o inglés?',
        options: [
          'café NOT roya NOT Hemileia',
          '("Coffea arabica" OR café) AND ("Hemileia vastatrix" OR roya)',
          'café OR agua OR suelo',
          'roya NOT Coffea'
        ],
        correctIndex: 1,
        explanation: 'OR agrupa sinónimos de cultivo y patógeno entre paréntesis, mientras AND exige que aparezcan ambos conceptos en el artículo.',
        courseName: 'Comunicación Científica'
      },
      {
        id: 'com-q3',
        question: 'Según APA 7.ª edición, ¿cómo se cita entre paréntesis desde la primera mención un artículo con cuatro autores (Morales, López, Pérez y Ruiz, 2024)?',
        options: [
          '(Morales, López, Pérez y Ruiz, 2024)',
          '(Morales & López, 2024)',
          '(Morales et al., 2024)',
          '(Morales, 2024, p. 1-10)'
        ],
        correctIndex: 2,
        explanation: 'En APA 7.ª edición, las obras con tres o más autores se abrevian con el primer apellido seguido de "et al." desde la primera cita en el texto.',
        courseName: 'Comunicación Científica'
      },
      {
        id: 'com-q4',
        question: '¿Cuál es el error más común al redactar la sección de Resultados de un ensayo agronómico?',
        options: [
          'Indicar el coeficiente de variación y las unidades en el Sistema Internacional',
          'Reportar medias con letras de separación de Tukey',
          'Resumir los hallazgos principales en prosa objetiva',
          'Duplicar exactamente los mismos datos en una tabla y un gráfico, e incluir opiniones sin base'
        ],
        correctIndex: 3,
        explanation: 'Resultados debe ser conciso y objetivo: cada conjunto de datos se presenta una sola vez (tabla o figura) y la interpretación profunda corresponde a la Discusión.',
        courseName: 'Comunicación Científica'
      }
    ],
    formulas: [
      'Ecuación booleana: ("término A" OR sinónimo) AND ("término B" OR nombre científico) NOT ruido',
      'Regla SI en redacción: espacio entre valor y unidad (120 kg/ha, 25 °C), sin punto ni plural en símbolos',
      'Criterio de citación APA 7: 1 autor (A, año) · 2 autores (A & B, año) · 3+ autores (A et al., año)',
      'Proporción de presentación oral 10-20-30 / regla 6×6: máximo 6 viñetas cortas por diapositiva',
      'Conversión de referencias: Autor(es). (Año). Título. Revista, volumen(número), páginas. https://doi.org/...'
    ],
    summaryPoints: [
      'La estructura IMRyD ordena protocolos, informes de campo y tesis bajo un estándar universal reproducible.',
      'Las búsquedas booleanas en Google Scholar, SciELO, AGRIS y Dialnet filtran literatura arbitrada de alta calidad.',
      'Citar correctamente en APA 7 o IICA-CATIE previene el plagio y respalda cada recomendación técnica.',
      'Comunicar ciencia implica adaptar el mensaje tanto a jurados académicos como a productores en días de campo.'
    ]
  },

  'entomología general': {
    cards: [
      {
        id: 'ent-1',
        front: '¿Cuáles son las tres regiones corporales (tagmas) de un insecto adulto y qué apéndices se insertan en el tórax?',
        back: 'Cabeza (ojos, antenas, aparato bucal), tórax (protórax, mesotórax y metatórax, portando 3 pares de patas articuladas y generalmente 2 pares de alas) y abdomen (órganos digestivos, respiratorios y reproductores).',
        hint: 'Cabeza-tórax-abdomen; 6 patas en el tórax.',
        tag: 'Entomología General'
      },
      {
        id: 'ent-2',
        front: '¿Cómo se relaciona el tipo de aparato bucal con el daño en campo y el insecticida adecuado?',
        back: 'Masticadores (larvas de cogollero, gallina ciega) devoran follaje o raíces y responden a ingestión/contacto (ej. Bt); picadores-chupadores (áfidos, mosca blanca, trips) succionan savia, transmiten virus y requieren control selectivo o sistémico.',
        hint: 'Defoliación/barrenado vs. succión de floema y virosis.',
        tag: 'Entomología General'
      },
      {
        id: 'ent-3',
        front: '¿Cuál es la diferencia entre metamorfosis hemimetábola (incompleta) y holometábola (completa)?',
        back: 'Hemimetábola: huevo → ninfa → adulto (sin pupa; las ninfas se parecen al adulto y comen igual, ej. pulgones, chinches, saltamontes). Holometábola: huevo → larva → pupa → adulto (estados con hábitos muy distintos, ej. lepidópteros, coleópteros, dípteros).',
        hint: 'Presencia o ausencia del estadio de pupa.',
        tag: 'Entomología General'
      },
      {
        id: 'ent-4',
        front: '¿Cuáles son los 5 órdenes de insectos de mayor importancia agrícola en Guatemala?',
        back: 'Lepidoptera (gusano cogollero, plutella), Coleoptera (broca del café, picudo, gallina ciega), Hemiptera (mosca blanca, pulgones, psílido), Diptera (mosca de la fruta, minador) y Thysanoptera (trips). Hymenoptera destaca además por parasitoides y polinizadores.',
        hint: 'Mariposas/polillas, escarabajos, chinches/homópteros, moscas y trips.',
        tag: 'Entomología General'
      },
      {
        id: 'ent-5',
        front: '¿Qué función cumplen la cutícula quitinosa y las hormonas ecdisona y hormona juvenil (JH) en la muda?',
        back: 'La cutícula protege contra desecación y patógenos pero limita el crecimiento, por lo que el insecto muda (ecdisis). La ecdisona dispara la muda y la concentración de hormona juvenil (JH) decide si muda a otra larva/ninfa o pasa a pupa/adulto.',
        hint: 'Ecdisona inicia muda; JH controla el estadio resultante.',
        tag: 'Entomología General'
      },
      {
        id: 'ent-6',
        front: '¿Qué diferencia existe entre Umbral Económico (UE) y Nivel de Daño Económico (NDE) en monitoreo entomológico?',
        back: 'El NDE es la densidad de plaga cuyo daño económico iguala el costo del control. El UE es una densidad inferior al NDE en la que se debe actuar oportunamente para impedir que la población alcance el NDE.',
        hint: 'Se actúa en el UE para no llegar nunca al NDE.',
        tag: 'Entomología General'
      }
    ],
    quiz: [
      {
        id: 'ent-q1',
        question: '¿Qué par de características define inequívocamente a un insecto adulto de la clase Insecta frente a un ácaro (Arachnida)?',
        options: [
          'Cuerpo en 3 tagmas (cabeza, tórax, abdomen), 3 pares de patas y 1 par de antenas',
          'Cuerpo en 2 regiones, 4 pares de patas y ausencia de antenas',
          'Más de 10 pares de patas y respiración branquial',
          'Esqueleto interno óseo y simetría radial'
        ],
        correctIndex: 0,
        explanation: 'Los insectos adultos poseen cabeza, tórax y abdomen, 6 patas y un par de antenas; los ácaros tienen 8 patas y carecen de antenas.',
        courseName: 'Entomología General'
      },
      {
        id: 'ent-q2',
        question: '¿A qué tipo de metamorfosis y orden pertenece el gusano cogollero del maíz (Spodoptera frugiperda)?',
        options: [
          'Hemimetábola · Hemiptera',
          'Holometábola (huevo–larva–pupa–adulto) · Lepidoptera',
          'Ametábola · Orthoptera',
          'Hemimetábola · Thysanoptera'
        ],
        correctIndex: 1,
        explanation: 'Spodoptera frugiperda es una polilla del orden Lepidoptera con metamorfosis completa; su larva masticadora daña el cogollo del maíz.',
        courseName: 'Entomología General'
      },
      {
        id: 'ent-q3',
        question: '¿Por qué los insectos del orden Hemiptera (mosca blanca Bemisia tabaci y áfidos) son plagas críticas en tomate y chile?',
        options: [
          'Porque sus larvas cortan tallos a ras del suelo de noche',
          'Porque únicamente dañan semillas secas almacenadas',
          'Porque su aparato picador-chupador extrae floema, excreta mielecilla y transmite virus vegetales',
          'Porque carecen de alas y solo viven en raíces lignificadas'
        ],
        correctIndex: 2,
        explanation: 'Los hemípteros chupadores perforan el floema con estiletes, debilitan la planta, favorecen fumagina y vectorizan begomovirus como TYLCV.',
        courseName: 'Entomología General'
      },
      {
        id: 'ent-q4',
        question: '¿Por qué es clave reconocer enemigos naturales (Coccinellidae, Chrysopidae, Trichogramma) antes de asperjar un insecticida de amplio espectro?',
        options: [
          'Porque todos los depredadores son plagas secundarias del grano',
          'Porque los parasitoides aumentan el costo de fertilización foliar',
          'Porque solo existen en laboratorios y nunca en parcelas agrícolas',
          'Porque eliminarlos provoca resurgencia de la plaga y brotes de plagas secundarias'
        ],
        correctIndex: 3,
        explanation: 'Conservar depredadores y parasitoides mantiene el control biológico natural y evita desequilibrios poblacionales y resistencia a insecticidas.',
        courseName: 'Entomología General'
      }
    ],
    formulas: [
      'Grados-día acumulados: GD = [(T_máx + T_mín) ÷ 2] − T_base (si GD < 0, GD = 0)',
      'Incidencia de plaga: I (%) = (Plantas o frutos infestados ÷ Total evaluados) × 100',
      'Nivel de Daño Económico: NDE = C ÷ (V × I × D × K)',
      'Porcentaje de parasitismo: P (%) = (Individuos parasitados ÷ Total colectados vivos) × 100',
      'Fórmula de Abbott (eficacia corregida): E (%) = [(Testigo − Tratado) ÷ Testigo] × 100'
    ],
    summaryPoints: [
      'Identificar tagmas, antenas, alas y aparato bucal permite diagnosticar con certeza el agente causal del daño.',
      'El tipo de metamorfosis (hemimetábola vs. holometábola) define el estadio vulnerable para intervenir con menor impacto.',
      'Diferenciar plagas clave de insectos benéficos (polinizadores, depredadores y parasitoides) es la base del MIP.',
      'El muestreo sistemático en "W", grados-día y umbrales económicos sustituyen las aplicaciones calendario innecesarias.'
    ]
  },

  'prácticas agronómicas ii': {
    cards: [
      {
        id: 'pa2-1',
        front: '¿Cómo se define la densidad de siembra y qué fórmula permite calcular plantas por hectárea en marco rectangular?',
        back: 'Es el número de plantas establecidas por unidad de superficie. En marco rectangular: N (plantas/ha) = 10,000 m² ÷ (distancia entre surcos en m × distancia entre plantas en m).',
        hint: 'Divide 10,000 m² por el área individual de cada planta.',
        tag: 'Prácticas Agronómicas II'
      },
      {
        id: 'pa2-2',
        front: '¿Qué diferencia práctica hay entre sembrar en marco rectangular y en tresbolillo (triángulo equilátero) en frutales o café?',
        back: 'El tresbolillo acomoda aproximadamente 15.5% más plantas por hectárea que el marco cuadrado a igual distancia (factor 0.866), distribuye mejor la copa y reduce la escorrentía en laderas.',
        hint: 'N_tresbolillo = 10,000 ÷ (d² × 0.866).',
        tag: 'Prácticas Agronómicas II'
      },
      {
        id: 'pa2-3',
        front: '¿Cuáles son los objetivos agronómicos de la poda de formación, desbrote y raleo de frutos en tomate y frutales?',
        back: 'Formar una arquitectura ventilada y luminosa, eliminar chupones axilares improductivos, equilibrar la relación fuente-sumidero para obtener frutos de calibre comercial y reducir la humedad relativa que favorece hongos.',
        hint: 'Luz, ventilación, sanidad y calibre comercial.',
        tag: 'Prácticas Agronómicas II'
      },
      {
        id: 'pa2-4',
        front: '¿Cómo se calibran el gasto y el volumen de aplicación (L/ha) de una bomba de mochila manual en campo?',
        back: 'Se mide el agua descargada en un área de prueba conocida (ej. 50 o 100 m²) a velocidad y presión constantes: Volumen (L/ha) = (Litros aplicados en parcela de prueba ÷ Área en m²) × 10,000.',
        hint: 'Escala los litros descargados en un área medida a 10,000 m².',
        tag: 'Prácticas Agronómicas II'
      },
      {
        id: 'pa2-5',
        front: '¿Qué es el período crítico de competencia de malezas y por qué define el calendario de limpias?',
        back: 'Es la ventana inicial del ciclo del cultivo (usualmente los primeros 25–45 días en maíz o frijol) en la que la presencia de malezas reduce drásticamente el rendimiento final por competencia de luz, agua y nutrientes.',
        hint: 'Ventana temprana donde desmalezar protege el potencial productivo.',
        tag: 'Prácticas Agronómicas II'
      },
      {
        id: 'pa2-6',
        front: '¿Cómo se realiza un aforo de cosecha en granos básicos y cómo se expresa en qq/mz en Guatemala?',
        back: 'Se cosechan y pesan 5–10 subparcelas representativas (ej. 10 m² cada una), se ajusta la humedad del grano a 14% estándar y se extrapola a hectárea (10,000 m²) o manzana (6,987.4 m², 1 qq = 45.36 kg).',
        hint: 'Submuestreo en área conocida + ajuste a 14% de humedad.',
        tag: 'Prácticas Agronómicas II'
      }
    ],
    quiz: [
      {
        id: 'pa2-q1',
        question: 'Si siembras maíz a 0.80 m entre surcos y 0.25 m entre posturas (1 planta/postura), ¿cuál es la densidad teórica por hectárea?',
        options: ['50,000 plantas/ha', '25,000 plantas/ha', '40,000 plantas/ha', '80,000 plantas/ha'],
        correctIndex: 0,
        explanation: 'Área por planta = 0.80 × 0.25 = 0.20 m². Densidad = 10,000 ÷ 0.20 = 50,000 plantas/ha.',
        courseName: 'Prácticas Agronómicas II'
      },
      {
        id: 'pa2-q2',
        question: 'Al calibrar una bomba de mochila, aplicas 2.5 litros en una franja de 100 m². ¿Cuál es tu volumen de aplicación por hectárea?',
        options: ['125 L/ha', '250 L/ha', '500 L/ha', '25 L/ha'],
        correctIndex: 1,
        explanation: 'V = (2.5 L ÷ 100 m²) × 10,000 m²/ha = 250 L/ha, lo que equivale a 12.5 bombas de 20 L por hectárea.',
        courseName: 'Prácticas Agronómicas II'
      },
      {
        id: 'pa2-q3',
        question: 'En el manejo de tomate indeterminado tutorado, ¿cuál es el propósito principal del desbrote (eliminación de chupones axilares)?',
        options: [
          'Impedir la formación de raíces secundarias en el camellón',
          'Retrasar la floración hasta el final de la época lluviosa',
          'Dirigir los fotoasimilados a los racimos principales y mejorar la ventilación del dosel',
          'Aumentar el sombreado interno para retener rocío en las hojas'
        ],
        correctIndex: 2,
        explanation: 'Retirar brotes axilares tiernos evita un dosel denso y húmedo, reduce enfermedades foliares y concentra energía en frutos de mejor calibre.',
        courseName: 'Prácticas Agronómicas II'
      },
      {
        id: 'pa2-q4',
        question: '¿Qué parámetro es indispensable corregir al calcular el aforo real de rendimiento de maíz cosechado en campo?',
        options: [
          'El color de la tuza al momento del corte',
          'La hora solar exacta de la pesada',
          'El número de hojas secas en el suelo',
          'El porcentaje de humedad del grano llevándolo a humedad comercial estándar (14%)'
        ],
        correctIndex: 3,
        explanation: 'El grano recién cosechado puede tener 20–26% de humedad; sin ajustar a 14% (Peso seco comercial) el rendimiento queda artificialmente inflado.',
        courseName: 'Prácticas Agronómicas II'
      }
    ],
    formulas: [
      'Densidad rectangular: N (plantas/ha) = 10,000 ÷ (d_surco × d_planta)',
      'Densidad en tresbolillo: N (plantas/ha) = 10,000 ÷ (d² × 0.866)',
      'Calibración de aspersora: Vol (L/ha) = (Litros descargados ÷ Área m²) × 10,000',
      'Ajuste de peso a 14% humedad: P₁₄ = P_campo × (100 − %H_campo) ÷ (100 − 14)',
      'Conversión Guatemala: 1 manzana (mz) = 6,987.4 m² ≈ 0.70 ha   |   1 quintal (qq) = 45.36 kg'
    ],
    summaryPoints: [
      'Calcular densidades, porcentajes de germinación y resiembra asegura la población objetivo desde el arranque del ciclo.',
      'Tutorado, aporque, poda de formación y desbrote optimizan la arquitectura del dosel y previenen enfermedades.',
      'Calibrar bombas de mochila y respetar boquillas, presión y EPP evita sobredosificación, fitotoxicidad y deriva.',
      'Llevar bitácoras fenológicas, aforos ajustados a humedad estándar y costos por tarea profesionaliza la gestión de campo.'
    ]
  },

  'química orgánica': {
    cards: [
      {
        id: 'qo-1',
        front: '¿Qué geometría y ángulos de enlace presentan los carbonos con hibridación sp³, sp² y sp?',
        back: 'sp³ (enlace simple C−C): tetraédrica, 109.5°. sp² (doble enlace C=C o C=O): trigonal plana, 120°. sp (triple enlace C≡C): lineal, 180°. La hibridación dicta la forma tridimensional y reactividad de las moléculas orgánicas.',
        hint: 'Tetraédrica (109.5°), trigonal plana (120°) y lineal (180°).',
        tag: 'Química Orgánica'
      },
      {
        id: 'qo-2',
        front: '¿Cómo se identifican los grupos funcionales alcohol, aldehído, cetona, ácido carboxílico, éster y amina?',
        back: 'Alcohol (−OH), aldehído (−CHO terminal), cetona (R−CO−R′), ácido carboxílico (−COOH), éster (−COOR) y amina (−NH₂/R₃N). El grupo funcional determina polaridad, solubilidad y actividad biológica.',
        hint: 'Reconoce el patrón de oxígeno y nitrógeno unido al carbono.',
        tag: 'Química Orgánica'
      },
      {
        id: 'qo-3',
        front: '¿Qué es la isomería estructural y la estereoisomería (cis/trans y enantiómeros quirales) en agroquímicos?',
        back: 'Los isómeros tienen la misma fórmula molecular pero distinta conectividad o disposición espacial. En agroquímicos quirales, a menudo solo un enantiómero es biológicamente activo frente a la plaga o maleza (ej. S-metolacloro).',
        hint: 'Misma fórmula, distinta estructura o simetría 3D.',
        tag: 'Química Orgánica'
      },
      {
        id: 'qo-4',
        front: '¿Cómo afecta la relación entre grupos polares y cadenas hidrocarbonadas a la solubilidad y formulación (EC, SC, SL)?',
        back: 'Moléculas con grupos polares/ionizables (−OH, −COOH, −NH₂) forman puentes de hidrógeno y se disuelven en agua (SL); moléculas lipofílicas con cadenas largas o anillos aromáticos se formulan como concentrados emulsionables (EC) o suspensiones (SC).',
        hint: 'Lo semejante disuelve a lo semejante (hidrofílico vs. lipofílico).',
        tag: 'Química Orgánica'
      },
      {
        id: 'qo-5',
        front: '¿Por qué el pH del agua de aspersión puede degradar agroquímicos orgánicos como organofosforados o carbamatos?',
        back: 'En aguas alcalinas (pH > 7.5), los enlaces éster y carbamato sufren hidrólisis alcalina acelerada, rompiendo el ingrediente activo antes de llegar al cultivo; por eso se corrige el pH del caldo con acidificantes.',
        hint: 'Ruptura del enlace éster por iones OH⁻ en agua alcalina.',
        tag: 'Química Orgánica'
      },
      {
        id: 'qo-6',
        front: '¿Qué función química cumplen los carbohidratos, lípidos, aminoácidos y compuestos fenólicos en las plantas?',
        back: 'Carbohidratos (celulosa, almidón, sacarosa): estructura y energía. Lípidos (fosfolípidos, ceras cuticulares): membranas e impermeabilización. Aminoácidos/proteínas: enzimas. Fenoles y terpenos: lignina, defensa y alelopatía.',
        hint: 'Las cuatro grandes familias bioorgánicas del metabolismo vegetal.',
        tag: 'Química Orgánica'
      }
    ],
    quiz: [
      {
        id: 'qo-q1',
        question: '¿Qué hibridación y geometría posee el átomo de carbono del grupo carbonilo (C=O) en el ácido indolacético (auxina)?',
        options: [
          'Hibridación sp² con geometría trigonal plana (~120°)',
          'Hibridación sp³ con geometría tetraédrica (109.5°)',
          'Hibridación sp con geometría lineal (180°)',
          'Carbono iónico sin hibridación'
        ],
        correctIndex: 0,
        explanation: 'Un carbono unido mediante un doble enlace (C=O) forma tres enlaces sigma y uno pi, correspondiendo a hibridación sp² y geometría trigonal plana.',
        courseName: 'Química Orgánica'
      },
      {
        id: 'qo-q2',
        question: '¿Qué grupo funcional caracteriza al ácido 2,4-diclorofenoxiacético (2,4-D) y al ácido giberélico, otorgándoles carácter ácido débil?',
        options: [
          'Grupo alcano (−CH₃)',
          'Grupo ácido carboxílico (−COOH)',
          'Grupo alquino (−C≡C−)',
          'Grupo éter (−O−)'
        ],
        correctIndex: 1,
        explanation: 'El grupo carboxilo (−COOH) puede donar un protón (H⁺) formando un anión carboxilato estabilizado por resonancia, clave en su absorción vegetal.',
        courseName: 'Química Orgánica'
      },
      {
        id: 'qo-q3',
        question: '¿Por qué un coadyuvante surfactante (tensoactivo) mejora la cobertura de un fungicida sobre hojas cerosas de repollo o banano?',
        options: [
          'Porque oxida la clorofila de la epidermis',
          'Porque convierte el agua en un ácido fuerte de pH 1',
          'Porque es anfipático (cabeza polar y cola apolar), reduce la tensión superficial y une el agua con la cutícula cerosa',
          'Porque precipita el ingrediente activo en el fondo del tanque'
        ],
        correctIndex: 2,
        explanation: 'La estructura anfipática de los surfactantes disminuye el ángulo de contacto de la gota y facilita la humectación sobre ceras epicuticulares apolares.',
        courseName: 'Química Orgánica'
      },
      {
        id: 'qo-q4',
        question: '¿Qué reacción orgánica degrada rápidamente ciertos insecticidas con enlaces éster cuando se mezclan con agua alcalina (pH 8.5)?',
        options: [
          'Polimerización radicalaria',
          'Hidrogenación catalítica',
          'Halogenación fotoquímica',
          'Hidrólisis alcalina'
        ],
        correctIndex: 3,
        explanation: 'Los iones hidróxido (OH⁻) atacan el carbono carbonílico del éster y escinden la molécula, reduciendo drásticamente su vida media en el tanque.',
        courseName: 'Química Orgánica'
      }
    ],
    formulas: [
      'Alcanos acíclicos: CₙH₂ₙ₊₂   |   Alquenos (1 doble enlace): CₙH₂ₙ   |   Alquinos: CₙH₂ₙ₋₂',
      'Grado de insaturación (IHD): IHD = (2C + 2 + N − H − X) ÷ 2',
      'Equilibrio ácido-base (Henderson-Hasselbalch): pH = pKₐ + log([A⁻] ÷ [HA])',
      'Coeficiente de partición octanol-agua: log P = log([Soluto]_octanol ÷ [Soluto]_agua)',
      'Esterificación de Fischer: R−COOH + R′−OH ⇌ R−COOR′ + H₂O (catalizada por H⁺)'
    ],
    summaryPoints: [
      'La tetravalencia e hibridación del carbono (sp³, sp², sp) explica la estructura 3D de fitohormonas, biomoléculas y plaguicidas.',
      'Reconocer grupos funcionales y nomenclatura IUPAC permite leer etiquetas técnicas y hojas de seguridad con rigor.',
      'Polaridad, log P y pKₐ predicen si una molécula penetra la cutícula cerosa, se mueve por xilema o se adsorbe a la materia orgánica.',
      'Controlar el pH y la dureza del agua evita la hidrólisis alcalina y protege la eficacia de las aplicaciones en campo.'
    ]
  }
};
