import type { DeepProgressiveCourse } from '../progressiveCourses';

export const CALCULO_1_COURSE: DeepProgressiveCourse = {
  courseName: 'Cálculo I',
  tagline:
    'Ruta universitaria completa en 8 módulos: desde funciones y modelos agronómicos, límites y continuidad, hasta reglas de derivación, regla de la cadena, tasas relacionadas y optimización de dosis en campo.',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [
    {
      id: 'calc1-m1',
      number: 1,
      level: 'Desde Cero',
      readingTime: '19 min',
      accentHue: '#1e5c45',
      title: 'Funciones Reales, Modelos Agronómicos y Tasa de Cambio Promedio',
      subtitle:
        'Traduce fenómenos biológicos y productivos del campo a funciones matemáticas antes de dar el salto a límites y derivadas.',
      objectives: [
        'Determinar el dominio natural, el rango y la composición de funciones algebraicas, racionales y con radicales.',
        'Seleccionar el modelo funcional apropiado (lineal, cuadrático, exponencial o logístico) para representar datos de crecimiento y respuesta agronómica.',
        'Calcular e interpretar la tasa de cambio promedio Δy/Δx como pendiente de la recta secante entre dos momentos de un cultivo.'
      ],
      fieldHook:
        'En lotes de maíz híbrido en Jutiapa (Oriente), cuando mides la altura de las plantas cada 10 días o evalúas el rendimiento ante distintas dosis de nitrógeno, no trabajas con números sueltos sino con relaciones funcionales y = f(x) que predicen velocidad de crecimiento y cosecha.',
      keyTerms: [
        {
          term: 'Función Real f(x)',
          definition:
            'Regla matemática que asigna a cada valor x del dominio exactamente un único valor real de salida y = f(x) en el rango.'
        },
        {
          term: 'Dominio y Rango',
          definition:
            'El dominio reúne todos los valores permitidos de entrada x (sin dividir entre cero ni sacar raíz par de negativos); el rango reúne los valores de salida producidos.'
        },
        {
          term: 'Composición (f ∘ g)(x)',
          definition:
            'Encadenamiento f(g(x)) donde la salida de una función interna g(x) alimenta la entrada de una función externa f; es la base directa de la regla de la cadena.'
        },
        {
          term: 'Tasa de Cambio Promedio',
          definition:
            'Cociente incremental Δy/Δx = [f(x₂) − f(x₁)] ÷ (x₂ − x₁), equivalente a la pendiente de la recta secante que une dos puntos de la curva.'
        }
      ],
      sections: [
        {
          heading: '1. De tablas de campo a funciones reales: dominio natural y restricciones',
          paragraphs: [
            'En ingeniería agronómica medimos constantemente pares de variables acopladas: días desde siembra frente a altura de tallo, dosis de nitrógeno frente a quintales cosechados, o temperatura ambiente frente a evapotranspiración. Cuando cada valor de entrada x produce un único valor de salida y, decimos que y es función de x y escribimos y = f(x). Gráficamente, cualquier recta vertical solo puede cortar la curva en un punto como máximo.',
            'Antes de operar una expresión algebraica debemos determinar su dominio natural, es decir, el conjunto más amplio de números reales donde la fórmula produce un resultado real válido. Existen tres restricciones clásicas que nunca debemos perder de vista: ningún denominador puede valer cero, el radicando de una raíz de índice par debe ser mayor o igual que cero, y el argumento de cualquier logaritmo debe ser estrictamente positivo.'
          ],
          highlight:
            'En agronomía existe además el dominio físico o práctico: aunque un polinomio admita valores negativos de x en abstracto, una dosis de fertilizante, una densidad de siembra o un tiempo t desde la emergencia siempre exigen x ≥ 0.'
        },
        {
          heading: '2. Familias de funciones clave y modelado (Stewart, Redlin & Watson, 6.ª–8.ª ed.)',
          paragraphs: [
            'No todos los procesos biológicos ni económicos responden de la misma manera. Los costos totales de producción suelen ajustarse a modelos lineales C(x) = CF + cv·x, mientras que la respuesta del rendimiento a dosis crecientes de fertilizante se modela con parábolas cóncavas hacia abajo Y(x) = a + bx − cx², capaces de capturar el incremento inicial y la caída por toxicidad o acame en exceso.',
            'Por su parte, las funciones racionales describen costos unitarios promedio que disminuyen con el volumen cosechado y curvas de saturación enzimática. Cuando el cambio es proporcional a la población presente —como en el brote inicial de plagas o la degradación de fungicidas— surgen funciones exponenciales A·e^(kt), y cuando el entorno impone un techo biológico K aparece la curva logística sigmoidal.',
            'Como destacan las secciones "Enfoque sobre modelado" de "Precálculo: Matemáticas para el cálculo" (Stewart, Redlin & Watson, 6.ª–8.ª ed., Cengage Learning) y OpenStax Cálculo Vol. 1, los modelos matemáticos sirven también para medir terrenos y fuerzas en Física: mediante razones trigonométricas, Ley de Senos (sin A / a = sin B / b) y Ley de Cosenos (c² = a² + b² − 2ab·cos C) se calculan distancias inaccesibles en laderas, canales y polígonos de finca, y al descomponer vectores (Fx = F·cos θ, Fy = F·sin θ) se conecta el Precálculo con Física I y el Cálculo diferencial.'
          ]
        },
        {
          heading: '3. Composición de funciones y tasa de cambio promedio (recta secante)',
          paragraphs: [
            'Muchos fenómenos reales dependen de cadenas de causas: la humedad del suelo depende del tiempo t, y la absorción radical depende de esa humedad. Matemáticamente esto se expresa como una composición (f ∘ g)(x) = f(g(x)), que siempre se lee y evalúa de adentro hacia afuera: primero actúa la función interior g sobre x y luego la función exterior f transforma el resultado obtenido.',
            'Para cuantificar qué tan rápido cambia un cultivo entre dos fechas x₁ y x₂ calculamos la tasa de cambio promedio Δy/Δx = [f(x₂) − f(x₁)] ÷ (x₂ − x₁). Geométricamente este cociente es la pendiente de la recta secante que atraviesa los puntos (x₁, f(x₁)) y (x₂, f(x₂)), y constituye el puente exacto hacia el concepto de límite y derivada instantánea.'
          ]
        }
      ],
      referenceTable: {
        title: 'Familias funcionales usadas en modelado agronómico',
        headers: ['Familia funcional', 'Forma general', 'Dominio natural', 'Aplicación típica en campo'],
        rows: [
          ['Lineal', 'f(x) = mx + b', 'ℝ', 'Costos totales, depreciación y caudales constantes'],
          ['Cuadrática', 'f(x) = a + bx − cx²', 'ℝ', 'Curva de rendimiento vs. dosis de N, P o K'],
          ['Racional', 'f(x) = P(x) / Q(x)', '{x ∈ ℝ : Q(x) ≠ 0}', 'Costo promedio por quintal y curvas de saturación'],
          ['Exponencial', 'f(x) = A · e^(kt)', 'ℝ', 'Degradación de plaguicidas y brote inicial de plagas'],
          ['Logística', 'f(t) = K / (1 + A·e^(−rt))', 'ℝ', 'Crecimiento sigmoidal de biomasa y epidemias foliares']
        ]
      },
      formulas: [
        {
          label: 'Tasa de cambio promedio',
          expression: 'm_sec = Δy / Δx = [f(x₂) − f(x₁)] ÷ (x₂ − x₁)',
          note: 'Representa la pendiente de la recta secante en el intervalo [x₁, x₂] con unidades de y sobre x.'
        },
        {
          label: 'Composición de funciones',
          expression: '(f ∘ g)(x) = f(g(x))',
          note: 'Evalúa primero la función interna g(x) y sustituye esa salida dentro de la función externa f.'
        },
        {
          label: 'Restricciones de dominio real',
          expression: 'Denominador ≠ 0  |  Radicando par ≥ 0  |  Argumento de ln > 0',
          note: 'Todo valor de x que viole cualquiera de estas tres condiciones queda excluido del dominio natural.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Determina el dominio natural de la función f(x) = √(2x − 6) ÷ (x − 5) y exprésalo en notación de intervalos.',
          steps: [
            'Exigimos que el radicando de la raíz cuadrada sea no negativo: 2x − 6 ≥ 0 ⇒ 2x ≥ 6 ⇒ x ≥ 3.',
            'Exigimos que el denominador sea distinto de cero: x − 5 ≠ 0 ⇒ x ≠ 5.',
            'Interceptamos ambas condiciones: todos los números reales desde 3 (incluido) hacia el infinito, saltando exactamente el valor 5.',
            'Escribimos la intersección como unión de dos intervalos: [3, 5) ∪ (5, ∞).'
          ],
          answer: 'Dominio = [3, 5) ∪ (5, ∞)'
        },
        {
          level: 'Intermedio',
          problem: 'Si f(u) = u² + 2u y g(x) = 3x − 1, encuentra la expresión simplificada de (f ∘ g)(x) y evalúa (f ∘ g)(2).',
          steps: [
            'Sustituimos la función interna u = g(x) = 3x − 1 en cada aparición de u dentro de f(u): (f ∘ g)(x) = (3x − 1)² + 2(3x − 1).',
            'Desarrollamos el binomio al cuadrado y distribuimos el segundo término: (9x² − 6x + 1) + (6x − 2).',
            'Agrupamos términos semejantes: 9x² + (−6x + 6x) + (1 − 2) = 9x² − 1.',
            'Evaluamos en x = 2: 9(2²) − 1 = 9(4) − 1 = 35 (verificación directa: g(2) = 5 y f(5) = 25 + 10 = 35).'
          ],
          answer: '(f ∘ g)(x) = 9x² − 1  |  (f ∘ g)(2) = 35'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'En un lote de maíz híbrido en Jutiapa, la altura promedio de planta sigue el modelo H(t) = 0.04t² + 0.6t (en cm, con t en días desde la emergencia). Calcula la tasa de cambio promedio entre t₁ = 10 y t₂ = 30 días.',
          steps: [
            'Evaluamos la altura a los 10 días: H(10) = 0.04(10²) + 0.6(10) = 0.04(100) + 6 = 4 + 6 = 10 cm.',
            'Evaluamos la altura a los 30 días: H(30) = 0.04(30²) + 0.6(30) = 0.04(900) + 18 = 36 + 18 = 54 cm.',
            'Aplicamos el cociente incremental: ΔH/Δt = (54 − 10) ÷ (30 − 10) = 44 ÷ 20 = 2.2 cm/día.'
          ],
          answer: '2.2 cm/día de elongación promedio durante ese período'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Excluir el extremo x = 3 en √(2x − 6) escribiendo (3, ∞) por confundir ≥ 0 con > 0.',
          correction:
            'La raíz cuadrada de 0 sí existe (√0 = 0), por lo que x = 3 pertenece al dominio; solo un denominador o un logaritmo exige desigualdad estricta.'
        },
        {
          mistake: 'Confundir la composición (f ∘ g)(x) con la multiplicación f(x)·g(x) o invertir el orden calculando g(f(x)).',
          correction:
            'En f(g(x)) sustituyes la fórmula completa de g(x) dentro de las variables de f; en general f(g(x)) ≠ g(f(x)) y tampoco equivale al producto.'
        }
      ],
      agronomyConnection:
        'Sienta el lenguaje funcional para analizar curvas de crecimiento en Fisiología Vegetal, modelos de respuesta en Fertilidad de Suelos y presupuestos en Economía Agrícola.',
      masteryChecklist: [
        'Determino con precisión el dominio natural de funciones con radicales, cocientes y restricciones combinadas.',
        'Compongo y simplifico funciones (f ∘ g)(x) distinguiendo claramente la capa interna y la externa.',
        'Calculo e interpreto tasas de cambio promedio Δy/Δx con unidades agronómicas correctas.'
      ],
      practiceChecks: [
        {
          id: 'calc1-m1-c1',
          question: '¿Cuál es el dominio natural de la función f(x) = √(x + 4) ÷ (x − 3)?',
          options: ['(−4, 3) ∪ (3, ∞)', '[−4, ∞)', '[−4, 3) ∪ (3, ∞)', '[3, ∞)'],
          correctIndex: 2,
          explanation:
            'El radicando exige x + 4 ≥ 0 ⇒ x ≥ −4 (incluyendo −4) y el denominador exige x − 3 ≠ 0 ⇒ x ≠ 3, resultando [−4, 3) ∪ (3, ∞).'
        },
        {
          id: 'calc1-m1-c2',
          question:
            'La biomasa seca de un lote de maíz en Jutiapa crece según B(t) = 0.5t² + 2t (en g/planta, t en semanas). ¿Cuál es la tasa de cambio promedio entre t = 2 y t = 6 semanas?',
          options: ['6 g/semana', '4 g/semana', '8 g/semana', '24 g/semana'],
          correctIndex: 0,
          explanation:
            'B(2) = 0.5(4) + 4 = 6 g y B(6) = 0.5(36) + 12 = 30 g. Entonces ΔB/Δt = (30 − 6) ÷ (6 − 2) = 24 ÷ 4 = 6 g/semana.'
        }
      ]
    },
    {
      id: 'calc1-m2',
      number: 2,
      level: 'Introducción',
      readingTime: '21 min',
      accentHue: '#1b6273',
      title: 'Límites, Formas Indeterminadas, Asíntotas y Continuidad',
      subtitle:
        'Domina el comportamiento de las funciones cerca de puntos críticos, resuelve indeterminaciones 0/0 e ∞/∞ y verifica continuidad.',
      objectives: [
        'Evaluar límites numéricos, gráficos y algebraicos comprobando la coincidencia de los límites laterales por izquierda y derecha.',
        'Resolver formas indeterminadas 0/0 mediante factorización o racionalización, y límites al infinito ∞/∞ para identificar asíntotas horizontales.',
        'Verificar las tres condiciones de continuidad en un punto y ajustar parámetros en funciones a tramos para eliminar discontinuidades de salto.'
      ],
      fieldHook:
        'En un macrotúnel de tomate en Chimaltenango, los controladores automáticos de ventilación y riego cambian de régimen cerca de umbrales térmicos como 25 °C, mientras la producción acumulada se aproxima a un techo asintótico. Los límites y la continuidad garantizan transiciones suaves sin saltos bruscos que estresen al cultivo.',
      keyTerms: [
        {
          term: 'Límite lim(x→c) f(x) = L',
          definition:
            'Valor único L al que se aproximan las salidas f(x) cuando x se acerca arbitrariamente a c por ambos lados, sin importar si f(c) existe.'
        },
        {
          term: 'Límites Laterales',
          definition:
            'Aproximación por la izquierda (x → c⁻) y por la derecha (x → c⁺); el límite bilateral existe si y solo si ambos laterales son finitos e iguales.'
        },
        {
          term: 'Indeterminación 0/0',
          definition:
            'Resultado algebraico al sustituir directamente que no decide aún el límite y exige simplificar el factor común (x − c) por factorización o conjugado.'
        },
        {
          term: 'Continuidad en x = c',
          definition:
            'Propiedad que exige tres requisitos simultáneos: f(c) está definida, lim(x→c) f(x) existe y ambos valores coinciden exactamente.'
        }
      ],
      sections: [
        {
          heading: '1. Qué significa un límite y cuándo existe (límites laterales)',
          paragraphs: [
            'El límite describe la tendencia de una función en el vecindario inmediato de un punto c, sin exigir que evaluemos exactamente en c. Podemos imaginar que caminamos sobre la gráfica acercándonos a x = c desde valores ligeramente menores (límite izquierdo, x → c⁻) y desde valores ligeramente mayores (límite derecho, x → c⁺). Si ambos caminos apuntan a la misma altura finita L, entonces el límite bilateral existe y vale L.',
            'Para funciones polinomiales y racionales bien comportadas donde el denominador no se anula, las leyes de los límites (suma, resta, producto, cociente y potencia) permiten evaluar por sustitución directa. Sin embargo, los casos realmente interesantes del cálculo —incluyendo la propia definición de derivada— ocurren precisamente cuando la sustitución directa se bloquea.'
          ]
        },
        {
          heading: '2. Cómo destrabar indeterminaciones 0/0 y límites al infinito (∞/∞)',
          paragraphs: [
            'Cuando al sustituir x = c aparecen ceros simultáneos en numerador y denominador (0/0), significa que ambos comparten una raíz común en c. Si la función es racional, factorizamos polinomios para cancelar el factor problemático (x − c); si contiene raíces cuadradas, multiplicamos numerador y denominador por el conjugado para aplicar diferencia de cuadrados y despejar el factor oculto.',
            'Por otro lado, para conocer el comportamiento a largo plazo de un cultivo o una curva de saturación evaluamos límites al infinito (x → ∞). En funciones racionales de la forma ∞/∞, dividimos cada término entre la mayor potencia de x del denominador: los términos de la forma k/xⁿ tienden a cero, revelando inmediatamente la asíntota horizontal y = L que marca el techo productivo.'
          ],
          highlight:
            'Nunca respondas "no existe" apenas veas 0/0: una forma 0/0 es una señal de que numerador y denominador comparten el factor (x − c) y puede simplificarse algebraicamente antes de evaluar.'
        },
        {
          heading: '3. Continuidad en un punto y tipos de discontinuidad',
          paragraphs: [
            'Una función es continua en x = c cuando su gráfica puede trazarse pasando por c sin levantar el lápiz. Formalmente deben cumplirse tres condiciones: 1) f(c) está definida, 2) el límite lim(x→c) f(x) existe (L⁻ = L⁺), y 3) lim(x→c) f(x) = f(c). En controladores de invernadero y curvas por tramos, ajustar un parámetro para igualar los dos tramos en la frontera asegura continuidad operativa.',
            'Cuando falla alguna condición clasificamos la discontinuidad en tres tipos: removible (o hueco, donde el límite existe pero f(c) falta o está desplazado), de salto finito (cuando L⁻ ≠ L⁺, típico de tarifas o válvulas mal calibradas) e infinita (asíntota vertical donde f(x) crece hacia +∞ o −∞ al anularse únicamente el denominador).'
          ]
        }
      ],
      referenceTable: {
        title: 'Guía de diagnóstico y resolución de límites y discontinuidades',
        headers: ['Situación al sustituir x = c', 'Interpretación', 'Estrategia algebraica', 'Ejemplo rápido'],
        rows: [
          ['k / m (m ≠ 0)', 'Sustitución directa válida', 'Evaluar directamente', 'lim(x→2) (3x + 1) = 7'],
          ['0 / 0 (polinomios)', 'Indeterminación removible', 'Factorizar y cancelar (x − c)', 'lim(x→2) (x² − 4)/(x − 2) = 4'],
          ['0 / 0 (radicales)', 'Indeterminación removible', 'Multiplicar por el conjugado', 'lim(x→4) (√x − 2)/(x − 4) = 1/4'],
          ['k / 0 (k ≠ 0)', 'Asíntota vertical (±∞)', 'Analizar signo lateral (c⁻, c⁺)', 'lim(x→0⁺) 1/x = +∞'],
          ['∞ / ∞ (x → ∞)', 'Comportamiento asintótico', 'Dividir entre mayor potencia de x', 'lim(x→∞) 84t²/(t² + 16t) = 84']
        ]
      },
      formulas: [
        {
          label: 'Existencia del límite bilateral',
          expression: 'lim(x→c) f(x) = L  ⇔  lim(x→c⁻) f(x) = lim(x→c⁺) f(x) = L',
          note: 'Si los límites laterales son distintos o alguno diverge a ±∞, el límite bilateral en c no existe.'
        },
        {
          label: 'Criterio de continuidad en c',
          expression: '1) f(c) definida  ·  2) lim(x→c) f(x) existe  ·  3) lim(x→c) f(x) = f(c)',
          note: 'Basta que falle una sola de las tres condiciones para que la función sea discontinua en x = c.'
        },
        {
          label: 'Límite racional al infinito',
          expression: 'lim(x→∞) (aₙxⁿ + …) ÷ (bₘxᵐ + …) = aₙ/bₘ (si n = m)  |  0 (si n < m)',
          note: 'Determina la asíntota horizontal y = L, fundamental para identificar techos de saturación biológica.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Calcula el valor exacto del límite lim(x→3) (x² − 9) ÷ (x² − x − 6).',
          steps: [
            'Probamos sustitución directa en x = 3: (9 − 9) ÷ (9 − 3 − 6) = 0/0 (indeterminación removible).',
            'Factorizamos numerador (diferencia de cuadrados) y denominador (trinomio): [(x − 3)(x + 3)] ÷ [(x − 3)(x + 2)].',
            'Cancelamos el factor común (x − 3), paso válido porque en el límite x se acerca a 3 pero x ≠ 3.',
            'Evaluamos el cociente simplificado en x = 3: (3 + 3) ÷ (3 + 2) = 6/5.'
          ],
          answer: '6/5 (o 1.2)'
        },
        {
          level: 'Intermedio',
          problem: 'Evalúa el límite con radical lim(x→4) (√x − 2) ÷ (x − 4).',
          steps: [
            'Al sustituir x = 4 obtenemos (2 − 2) ÷ (4 − 4) = 0/0.',
            'Multiplicamos numerador y denominador por el conjugado (√x + 2): [(√x − 2)(√x + 2)] ÷ [(x − 4)(√x + 2)].',
            'Aplicamos diferencia de cuadrados en el numerador: (x − 4) ÷ [(x − 4)(√x + 2)] = 1 ÷ (√x + 2).',
            'Sustituimos x = 4 en la expresión reducida: 1 ÷ (√4 + 2) = 1 ÷ 4 = 1/4.'
          ],
          answer: '1/4 (o 0.25)'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'En un macrotúnel de tomate en Chimaltenango, la biomasa acumulada sigue M(t) = 84t² ÷ (t² + 16t + 40) (t/ha, t en semanas), y el controlador de riego opera según R(T) = 2T + 4 si T < 25 y R(T) = k·T − 21 si T ≥ 25. Halla el techo asintótico lim(t→∞) M(t) y el valor de k que vuelve continua a R(T) en T = 25 °C.',
          steps: [
            'Para el techo asintótico dividimos numerador y denominador de M(t) entre t²: 84 ÷ (1 + 16/t + 40/t²).',
            'Cuando t → ∞, tanto 16/t como 40/t² tienden a 0, por lo que lim(t→∞) M(t) = 84 ÷ 1 = 84 t/ha.',
            'Para continuidad de R(T) en T = 25 °C evaluamos el límite izquierdo: lim(T→25⁻) (2T + 4) = 2(25) + 4 = 54.',
            'Igualamos con el valor derecho R(25) = 25k − 21: 25k − 21 = 54 ⇒ 25k = 75 ⇒ k = 3.'
          ],
          answer: 'Techo asintótico = 84 t/ha  |  Continuidad en T = 25 °C con k = 3'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Concluir que 0/0 equivale a 0 o a 1 sin factorizar ni racionalizar la expresión.',
          correction:
            'La forma 0/0 es indeterminada: puede valer 0, 1, 6/5, 1/4 o incluso divergir; siempre simplifica el factor (x − c) primero.'
        },
        {
          mistake: 'Creer que si f(c) no está definida, entonces el límite cuando x → c tampoco existe.',
          correction:
            'El límite depende exclusivamente del comportamiento alrededor de c; una gráfica con un hueco en x = c sí tiene límite finito aunque sea discontinua.'
        }
      ],
      agronomyConnection:
        'Fundamenta las curvas de saturación enzimática (Michaelis-Menten en Bioquímica), la capacidad de carga en Ecología y la definición formal de derivada en el Módulo 3.',
      masteryChecklist: [
        'Resuelvo indeterminaciones 0/0 mediante factorización algebraica y multiplicación por el conjugado.',
        'Calculo asíntotas horizontales con límites al infinito para interpretar techos productivos.',
        'Determino parámetros desconocidos para garantizar continuidad en funciones definidas a tramos.'
      ],
      practiceChecks: [
        {
          id: 'calc1-m2-c1',
          question: '¿Cuál es el valor exacto del límite lim(x→5) (x² − 25) ÷ (x − 5)?',
          options: ['0', '10', '5', 'No existe (tiende a ∞)'],
          correctIndex: 1,
          explanation:
            'Factorizando la diferencia de cuadrados: (x − 5)(x + 5) ÷ (x − 5) = x + 5. Al evaluar en x = 5 se obtiene 5 + 5 = 10.'
        },
        {
          id: 'calc1-m2-c2',
          question:
            'Para que la función de lámina de riego f(x) = 3x + 2 (si x < 4) y f(x) = a·x − 6 (si x ≥ 4) sea continua en x = 4, ¿cuánto debe valer a?',
          options: ['a = 2', 'a = 3', 'a = 4', 'a = 5'],
          correctIndex: 3,
          explanation:
            'El límite izquierdo en x = 4 es 3(4) + 2 = 14. Igualando con f(4) = 4a − 6 = 14 ⇒ 4a = 20 ⇒ a = 5.'
        }
      ]
    },
    {
      id: 'calc1-m3',
      number: 3,
      level: 'Fundamentos',
      readingTime: '20 min',
      accentHue: '#2b5c80',
      title: 'Concepto de Derivada, Recta Tangente y Derivabilidad',
      subtitle:
        'Pasa de la tasa promedio a la tasa instantánea mediante el límite del cociente incremental y construye rectas tangentes exactas.',
      objectives: [
        'Calcular derivadas a partir de la definición formal f\'(x) = lim(h→0) [f(x + h) − f(x)] ÷ h.',
        'Interpretar f\'(c) geométricamente (pendiente de la recta tangente) y agronómicamente (tasa instantánea o marginal de cambio) y hallar la ecuación de la recta tangente.',
        'Distinguir con rigor entre derivabilidad y continuidad identificando esquinas, cúspides y tangentes verticales donde falla la derivada.'
      ],
      fieldHook:
        'En los cafetales de altura de Sacatepéquez (Antigua Guatemala), saber cuánto engrosó la cereza en promedio durante un mes oculta el día exacto en que el llenado de grano alcanza máxima velocidad o comienza a frenarse. La derivada mide esa tasa instantánea día por día con precisión matemática.',
      keyTerms: [
        {
          term: 'Derivada f\'(x)',
          definition:
            'Límite del cociente incremental lim(h→0) [f(x + h) − f(x)] ÷ h, siempre que dicho límite finito exista.'
        },
        {
          term: 'Recta Tangente',
          definition:
            'Recta que roza suavemente la curva en el punto (c, f(c)) con pendiente exacta m = f\'(c), dada por y − f(c) = f\'(c)·(x − c).'
        },
        {
          term: 'Tasa Marginal / Instantánea',
          definition:
            'Razón de cambio por unidad adicional en un instante o dosis precisa, como g/día de llenado o quintales extra por kilogramo de nitrógeno.'
        },
        {
          term: 'Notación de Leibniz (dy/dx)',
          definition:
            'Escritura diferencial que exhibe explícitamente las unidades de la derivada (unidades de y divididas por unidades de x), clave en física y agronomía.'
        }
      ],
      sections: [
        {
          heading: '1. De la recta secante a la tangente: el nacimiento de la derivada',
          paragraphs: [
            'En el Módulo 1 calculamos tasas promedio con la pendiente de una recta secante entre x y x + h. Cuando reducimos el paso h cada vez más hasta hacerlo tender a cero (h → 0), el segundo punto se desliza sobre la curva acercándose al primero y la secante gira hasta transformarse en la recta tangente exacta en x. Ese límite recibe el nombre de derivada de f en x.',
            'En la literatura universitaria encontrarás cuatro notaciones equivalentes para el mismo objeto: f\'(x) (Lagrange), y\', dy/dx (Leibniz) y d/dx[f(x)] (operador diferencial). La notación de Leibniz es especialmente valiosa en ciencias agropecuarias porque preserva la trazabilidad dimensional de cada problema real.'
          ],
          highlight:
            'La derivada dy/dx SIEMPRE hereda las unidades de y divididas por las unidades de x: si el peso seco P está en gramos y el tiempo t en días, entonces dP/dt se mide obligatoriamente en g/día.'
        },
        {
          heading: '2. Cálculo por definición formal y ecuación de la recta tangente',
          paragraphs: [
            'Todo cálculo de derivada por definición inicia como una indeterminación 0/0, pues al hacer h = 0 en [f(x + h) − f(x)] ÷ h ambos términos se anulan. El protocolo algebraico en cuatro pasos consiste en: 1) evaluar f(x + h) reemplazando cada x por (x + h), 2) restar f(x) cancelando los términos sin h, 3) factorizar y cancelar h del denominador, y 4) tomar el límite h → 0.',
            'Una vez obtenida la función derivada f\'(x), evaluar en un valor concreto x = c nos entrega un número real m = f\'(c), que es la pendiente de la recta tangente en (c, f(c)). Sustituyendo en la forma punto-pendiente y − f(c) = m(x − c) obtenemos la mejor aproximación lineal local a la curva; si además necesitamos la recta normal perpendicular, su pendiente es −1/f\'(c) cuando f\'(c) ≠ 0.'
          ]
        },
        {
          heading: '3. Derivabilidad implica continuidad (pero no al revés)',
          paragraphs: [
            'Un teorema central del Cálculo I establece que si una función f es derivable en x = c, entonces necesariamente es continua en x = c. En consecuencia, cualquier hueco, salto o asíntota vertical en c destruye automáticamente la existencia de la derivada en ese punto.',
            'Sin embargo, el recíproco es falso: una curva puede ser perfectamente continua en c y aun así carecer de derivada allí. Esto ocurre en tres escenarios clásicos: una esquina o pico agudo donde las pendientes laterales no coinciden (como f(x) = |x| en x = 0, donde la pendiente salta de −1 a +1), una tangente vertical de pendiente infinita (como x^(1/3) en x = 0), o una oscilación infinita cerca del punto.'
          ]
        }
      ],
      referenceTable: {
        title: 'Interpretaciones equivalentes de la derivada en matemáticas y agronomía',
        headers: ['Contexto', 'Símbolo', 'Unidades típicas', 'Significado práctico'],
        rows: [
          ['Geometría', 'm_tan = f\'(c)', 'Adimensional (Δy/Δx)', 'Pendiente exacta de la recta tangente en x = c'],
          ['Crecimiento vegetal', 'dH/dt', 'cm/día', 'Velocidad instantánea de elongación del tallo'],
          ['Fertilización', 'dY/dx', 'qq / (kg N)', 'Respuesta marginal del último kilogramo de nitrógeno'],
          ['Hidráulica', 'dV/dt', 'L/s o m³/h', 'Caudal instantáneo de entrada o salida en reservorio'],
          ['Economía agrícola', 'dC/dq', 'Q / quintal', 'Costo marginal de producir un quintal adicional']
        ]
      },
      formulas: [
        {
          label: 'Definición formal de derivada',
          expression: 'f\'(x) = lim(h→0) [f(x + h) − f(x)] ÷ h',
          note: 'Es el límite del cociente incremental; siempre comienza en forma 0/0 hasta cancelar el factor h.'
        },
        {
          label: 'Ecuación de la recta tangente',
          expression: 'y − f(c) = f\'(c) · (x − c)',
          note: 'Recuerda evaluar f\'(c) como número antes de multiplicar por (x − c).'
        },
        {
          label: 'Relación lógica derivabilidad–continuidad',
          expression: 'f derivable en c  ⇒  f continua en c',
          note: 'El recíproco no se cumple: |x| es continua en x = 0 pero no es derivable debido a la esquina aguda.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Usando la definición formal por límite, encuentra f\'(x) para la función cuadrática f(x) = 3x² − 4x + 1.',
          steps: [
            'Calculamos f(x + h) = 3(x + h)² − 4(x + h) + 1 = 3x² + 6xh + 3h² − 4x − 4h + 1.',
            'Restamos f(x) = 3x² − 4x + 1 para obtener el numerador: 6xh + 3h² − 4h.',
            'Factorizamos h y dividimos entre h: [h(6x + 3h − 4)] ÷ h = 6x + 3h − 4 (con h ≠ 0).',
            'Aplicamos el límite cuando h → 0: f\'(x) = 6x + 3(0) − 4 = 6x − 4.'
          ],
          answer: 'f\'(x) = 6x − 4'
        },
        {
          level: 'Intermedio',
          problem: 'Encuentra la ecuación de la recta tangente a la parábola f(x) = x² − 2x + 5 en el punto donde x = 3.',
          steps: [
            'Calculamos la coordenada y del punto de tangencia: f(3) = 3² − 2(3) + 5 = 9 − 6 + 5 = 8, dando el punto (3, 8).',
            'Obtenemos la derivada f\'(x) = 2x − 2 y la evaluamos en x = 3 para hallar la pendiente: m = f\'(3) = 2(3) − 2 = 4.',
            'Sustituimos (3, 8) y m = 4 en la ecuación punto-pendiente: y − 8 = 4(x − 3).',
            'Despejamos y en forma pendiente-ordenada: y = 4x − 12 + 8 = 4x − 4.'
          ],
          answer: 'y = 4x − 4'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'En café arábica de Sacatepéquez, el peso seco de fruto (en g por cada 100 cerezas) entre los días 60 y 150 postfloración se aproxima por P(t) = −0.002t² + 0.6t − 10. Calcula la tasa instantánea de llenado en t = 100 días y en t = 140 días.',
          steps: [
            'Aplicando el límite del cociente incremental se obtiene la función derivada P\'(t) = −0.004t + 0.6.',
            'Evaluamos en t = 100 días: P\'(100) = −0.004(100) + 0.6 = −0.4 + 0.6 = +0.20 g/(100 cerezas·día).',
            'Evaluamos en t = 140 días: P\'(140) = −0.004(140) + 0.6 = −0.56 + 0.6 = +0.04 g/(100 cerezas·día).',
            'Interpretamos: el grano sigue ganando peso, pero su velocidad se ha reducido a la quinta parte conforme se acerca la madurez fisiológica.'
          ],
          answer: 'P\'(100) = 0.20 g/día y P\'(140) = 0.04 g/día (por cada 100 cerezas)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Escribir f\'(x) sin evaluar dentro de la ecuación de la recta tangente, como y − 8 = (2x − 2)(x − 3).',
          correction:
            'La pendiente m de una recta es un número constante: evalúa primero f\'(c) = 4 y recién entonces sustituye y − 8 = 4(x − 3).'
        },
        {
          mistake: 'Expandir f(x + h) como f(x) + h en vez de reemplazar cada aparición de x por el paréntesis (x + h).',
          correction:
            'Si f(x) = x², entonces f(x + h) = (x + h)² = x² + 2xh + h², nunca x² + h.'
        }
      ],
      agronomyConnection:
        'Es la piedra angular para definir velocidad y aceleración en Física I, tasas de crecimiento relativo en Fisiología Vegetal y costo marginal en Economía Agrícola.',
      masteryChecklist: [
        'Calculo derivadas polinómicas desde el límite del cociente incremental sin errores algebraicos.',
        'Construyo la ecuación de la recta tangente a una curva en cualquier punto dado.',
        'Distingo continuidad de derivabilidad y reconozco esquinas o tangentes verticales donde f\' no existe.'
      ],
      practiceChecks: [
        {
          id: 'calc1-m3-c1',
          question: '¿Cuál es la ecuación de la recta tangente a la curva f(x) = x² + 3x en el punto (2, 10)?',
          options: ['y = 7x − 4', 'y = 5x', 'y = 7x + 10', 'y = 4x + 2'],
          correctIndex: 0,
          explanation:
            'La derivada es f\'(x) = 2x + 3, por lo que la pendiente en x = 2 es m = f\'(2) = 7. Luego y − 10 = 7(x − 2) ⇒ y = 7x − 4.'
        },
        {
          id: 'calc1-m3-c2',
          question: '¿Qué afirmación describe con exactitud la relación entre derivabilidad y continuidad en x = c?',
          options: [
            'Toda función continua en c es automáticamente derivable en c.',
            'Una función puede ser derivable en c aunque presente un salto discontinuo en c.',
            'Toda función derivable en c es necesariamente continua en c, pero una función continua puede no ser derivable (como |x| en x = 0).',
            'Derivabilidad y continuidad no guardan ninguna relación matemática entre sí.'
          ],
          correctIndex: 2,
          explanation:
            'La derivabilidad garantiza continuidad en c, pero una esquina aguda como f(x) = |x| en x = 0 es continua sin poseer derivada allí.'
        }
      ]
    },
    {
      id: 'calc1-m4',
      number: 4,
      level: 'Intermedio',
      readingTime: '22 min',
      accentHue: '#3d4f8a',
      title: 'Reglas Básicas de Derivación: Potencia, Producto y Cociente',
      subtitle:
        'Deriva polinomios, radicales, expresiones racionales y productos de variables con rapidez y cero errores de signo.',
      objectives: [
        'Aplicar con fluidez las reglas de la constante, múltiplo constante, suma/resta y potencia para exponentes enteros, negativos y fraccionarios.',
        'Derivar productos de funciones con (u·v)\' = u\'v + uv\' y cocientes con (u/v)\' = (u\'v − uv\') ÷ v².',
        'Reescribir radicales y fracciones algebraicas en forma de potencias antes de derivar para simplificar el cálculo en modelos de costos y densidad de siembra.'
      ],
      fieldHook:
        'En el cultivo de papa en Huehuetenango (Altiplano Occidental), el rendimiento por hectárea es el PRODUCTO de la densidad de plantas por el peso promedio por planta (que cae con la competencia), mientras el costo unitario por quintal es un COCIENTE entre costo total y producción. Las reglas del producto y cociente permiten derivar ambos indicadores al instante.',
      keyTerms: [
        {
          term: 'Regla de la Potencia',
          definition:
            'Fórmula d/dx(xⁿ) = n·xⁿ⁻¹, válida para todo exponente real n, ya sea entero positivo, negativo o fraccionario.'
        },
        {
          term: 'Linealidad de la Derivada',
          definition:
            'Propiedad (a·f ± b·g)\' = a·f\' ± b·g\', que permite derivar polinomios término a término conservando las constantes multiplicativas.'
        },
        {
          term: 'Regla del Producto',
          definition:
            'Fórmula (u·v)\' = u\'·v + u·v\'; demuestra que la derivada de un producto nunca es el producto directo de las derivadas.'
        },
        {
          term: 'Regla del Cociente',
          definition:
            'Fórmula (u/v)\' = (u\'·v − u·v\') ÷ v² (para v ≠ 0); el orden estricto de la resta en el numerador define el signo correcto.'
        }
      ],
      sections: [
        {
          heading: '1. Regla de la potencia y el truco de reescribir antes de derivar',
          paragraphs: [
            'Usar el límite formal en cada ejercicio sería demasiado lento para problemas reales de ingeniería. Por eso demostramos reglas operativas exactas: la derivada de cualquier constante aislada es cero (una constante no cambia), la derivada de x es 1, y para toda potencia d/dx(xⁿ) = n·xⁿ⁻¹. Gracias a la linealidad, derivar un polinomio se reduce a derivar cada monomio por separado.',
            'El secreto para derivar radicales y recíprocos sin sufrir es reescribir primero usando leyes de exponentes: √x = x^(1/2), ∛x = x^(1/3) y a/xⁿ = a·x⁻ⁿ. Después aplicamos la regla de la potencia cuidando el signo al restar 1 al exponente (por ejemplo, −2 − 1 = −3) y al final devolvemos el resultado a forma limpia de raíz o fracción positiva.'
          ]
        },
        {
          heading: '2. Regla del producto: por qué (u·v)\' ≠ u\'·v\'',
          paragraphs: [
            'Imagina una parcela rectangular de lados u(t) y v(t) que crecen simultáneamente. El incremento del área u·v no es solo el producto de los incrementos: consiste en una franja horizontal u\'·v más una franja vertical u·v\'. De ahí surge la regla del producto: (u·v)\' = u\'·v + u·v\', donde derivamos un factor cada vez manteniendo el otro intacto.',
            'Esta regla es indispensable cuando una magnitud agronómica nace de multiplicar dos variables dependientes de la misma entrada, como los ingresos totales I(q) = precio(q) × cantidad(q) o el rendimiento de papa Y(x) = densidad(x) × peso por planta(x).'
          ],
          highlight:
            'Regla de oro para evitar el error más frecuente en exámenes: NUNCA derives un producto como u\'·v\' ni un cociente como u\'/v\'. Aplica siempre u\'v + uv\' para productos y (u\'v − uv\')/v² para cocientes.'
        },
        {
          heading: '3. Regla del cociente y cuándo conviene simplificar primero',
          paragraphs: [
            'Al derivar un cociente u(x) ÷ v(x) aplicamos (u\'·v − u·v\') ÷ v². El término u\'·v debe escribirse siempre primero, y es recomendable encerrar u·v\' entre paréntesis para distribuir correctamente el signo negativo al simplificar el numerador. El denominador v² casi siempre conviene dejarlo factorizado.',
            'Un buen ingeniero también sabe cuándo evitar trabajo innecesario: si el denominador es un solo monomio —por ejemplo en el costo promedio C̄(q) = (12,000 + 85q) ÷ q—, dividir término a término produce 12,000q⁻¹ + 85, cuya derivada −12,000/q² sale en un solo renglón usando únicamente la regla de la potencia.'
          ]
        }
      ],
      referenceTable: {
        title: 'Formulario maestro de reglas básicas de derivación',
        headers: ['Regla', 'Función f(x)', 'Derivada f\'(x)', 'Ejemplo verificado'],
        rows: [
          ['Constante', 'c', '0', 'd/dx(45) = 0'],
          ['Potencia', 'a·xⁿ', 'a·n·xⁿ⁻¹', 'd/dx(4x³) = 12x²'],
          ['Raíz cuadrada', '√x = x^(1/2)', '1 / (2√x)', 'd/dx(6√x) = 3/√x'],
          ['Recíproco', 'a / xⁿ = a·x⁻ⁿ', '−a·n / xⁿ⁺¹', 'd/dx(8/x²) = −16/x³'],
          ['Producto', 'u · v', 'u\'v + uv\'', '[x(1.8 − 0.015x)]\' = 1.8 − 0.03x'],
          ['Cociente', 'u / v', '(u\'v − uv\') / v²', '[(3x − 1)/(x + 2)]\' = 7/(x + 2)²']
        ]
      },
      formulas: [
        {
          label: 'Potencia y linealidad',
          expression: 'd/dx(a·xⁿ ± b·xᵐ) = a·n·xⁿ⁻¹ ± b·m·xᵐ⁻¹',
          note: 'Válida para exponentes enteros, negativos y fraccionarios tras reescribir raíces y cocientes simples.'
        },
        {
          label: 'Regla del producto',
          expression: '(u · v)\' = u\'·v + u·v\'',
          note: 'Cada factor se deriva una vez mientras el otro permanece sin cambios.'
        },
        {
          label: 'Regla del cociente',
          expression: '(u ÷ v)\' = (u\'·v − u·v\') ÷ v²',
          note: 'El producto u\'·v va siempre al inicio del numerador; usa paréntesis tras el signo menos.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Deriva y expresa sin exponentes negativos la función f(x) = 4x³ − 6√x + 8/x² + 15.',
          steps: [
            'Reescribimos la raíz y la fracción en forma de potencias: f(x) = 4x³ − 6x^(1/2) + 8x⁻² + 15.',
            'Aplicamos las reglas de potencia y constante término a término: f\'(x) = 4(3)x² − 6(1/2)x^(−1/2) + 8(−2)x⁻³ + 0.',
            'Multiplicamos coeficientes: f\'(x) = 12x² − 3x^(−1/2) − 16x⁻³.',
            'Devolvemos a notación estándar con radical y fracción: f\'(x) = 12x² − 3/√x − 16/x³.'
          ],
          answer: 'f\'(x) = 12x² − 3/√x − 16/x³'
        },
        {
          level: 'Intermedio',
          problem: 'Usa la regla del cociente para derivar g(x) = (2x + 3) ÷ (x² + 1) y calcula el valor exacto de g\'(1).',
          steps: [
            'Identificamos u = 2x + 3 (con u\' = 2) y v = x² + 1 (con v\' = 2x).',
            'Aplicamos (u\'v − uv\') ÷ v²: g\'(x) = [2(x² + 1) − (2x + 3)(2x)] ÷ (x² + 1)².',
            'Expandimos el numerador respetando el signo menos: (2x² + 2 − 4x² − 6x) ÷ (x² + 1)² = (−2x² − 6x + 2) ÷ (x² + 1)².',
            'Evaluamos en x = 1: g\'(1) = (−2(1) − 6(1) + 2) ÷ (1 + 1)² = −6 ÷ 4 = −3/2.'
          ],
          answer: 'g\'(x) = (−2x² − 6x + 2) ÷ (x² + 1)²  |  g\'(1) = −3/2 (−1.5)'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'En papa de Huehuetenango, el rendimiento total (t/ha) según la densidad x (en miles de plantas/ha) es Y(x) = x(1.8 − 0.015x), y el costo promedio por quintal para q quintales es C̄(q) = (12,000 + 85q) ÷ q. Calcula Y\'(40) y C̄\'(200).',
          steps: [
            'Aplicamos regla del producto a Y(x): Y\'(x) = (1)(1.8 − 0.015x) + x(−0.015) = 1.8 − 0.03x.',
            'Evaluamos en x = 40 mil plantas/ha: Y\'(40) = 1.8 − 0.03(40) = 1.8 − 1.2 = +0.6 t/ha por cada mil plantas/ha adicionales.',
            'Aplicamos regla del cociente a C̄(q): C̄\'(q) = [85·q − (12,000 + 85q)(1)] ÷ q² = −12,000 ÷ q².',
            'Evaluamos en q = 200 qq: C̄\'(200) = −12,000 ÷ 40,000 = −0.30 Q/qq por quintal adicional (confirma economía de escala).'
          ],
          answer: 'Y\'(40) = +0.6 t/(ha·mil plantas)  |  C̄\'(200) = −0.30 Q/qq por quintal adicional'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Invertir la resta en la regla del cociente escribiendo (u·v\' − u\'·v) ÷ v².',
          correction:
            'Cambiar el orden de la resta invierte el signo de toda la derivada; memoriza siempre "derivada del de arriba por el de abajo menos el de arriba por la derivada del de abajo".'
        },
        {
          mistake: 'Restar mal exponentes negativos y derivar x⁻² como −2x⁻¹.',
          correction:
            'Restar 1 a un número negativo lo vuelve más negativo: −2 − 1 = −3, por lo que d/dx(x⁻²) = −2x⁻³ = −2/x³.'
        }
      ],
      agronomyConnection:
        'Agiliza todo el cálculo operativo requerido en optimización de dosis, análisis de costos medios y marginales en Economía Agrícola y cinemática en Física I.',
      masteryChecklist: [
        'Reescribo raíces y recíprocos como potencias para derivarlos sin errores de exponente.',
        'Aplico la regla del producto (u\'v + uv\') en modelos de densidad, área e ingresos.',
        'Derivo funciones racionales con la regla del cociente cuidando signos, paréntesis y simplificación.'
      ],
      practiceChecks: [
        {
          id: 'calc1-m4-c1',
          question: '¿Cuál es la derivada de la función f(x) = 6√x − 4/x?',
          options: ['3/√x − 4/x²', '6/√x + 4/x²', '3√x + 4/x²', '3/√x + 4/x²'],
          correctIndex: 3,
          explanation:
            'Reescribiendo f(x) = 6x^(1/2) − 4x⁻¹, su derivada es 6(1/2)x^(−1/2) − 4(−1)x⁻² = 3/√x + 4/x².'
        },
        {
          id: 'calc1-m4-c2',
          question: 'Aplicando la regla del cociente a h(x) = (3x − 1) ÷ (x + 2), ¿cuál es el valor exacto de h\'(0)?',
          options: ['5/4', '7/4', '3/2', '−7/4'],
          correctIndex: 1,
          explanation:
            'h\'(x) = [3(x + 2) − (3x − 1)(1)] ÷ (x + 2)² = (3x + 6 − 3x + 1) ÷ (x + 2)² = 7 ÷ (x + 2)². En x = 0: h\'(0) = 7/4.'
        }
      ]
    },
    {
      id: 'calc1-m5',
      number: 5,
      level: 'Aplicado',
      readingTime: '23 min',
      accentHue: '#5c437d',
      title: 'Regla de la Cadena y Derivadas de Funciones Trascendentes',
      subtitle:
        'Deriva funciones compuestas, exponenciales, logarítmicas y trigonométricas que gobiernan la biología y el clima agrícola.',
      objectives: [
        'Identificar la función exterior f y la función interior g en expresiones compuestas y aplicar la regla de la cadena f\'(g(x))·g\'(x).',
        'Derivar funciones exponenciales (eᵘ, aᵘ) y logarítmicas (ln u, logₐ u) aplicadas a degradación de agroquímicos y crecimiento exponencial.',
        'Derivar funciones trigonométricas (sen u, cos u, tan u) para analizar oscilaciones diarias de temperatura, radiación solar y fotoperiodo.'
      ],
      fieldHook:
        'En plantaciones de cardamomo en Cobán, Alta Verapaz, la degradación de residuos de fungicidas sigue un decaimiento exponencial C(t) = C₀·e^(−kt), mientras la temperatura diurna y la humedad relativa oscilan como ondas sinusoidales sen(ωt). Ninguna de estas curvas se deriva solo con polinomios: todas exigen regla de la cadena y derivadas trascendentes.',
      keyTerms: [
        {
          term: 'Regla de la Cadena',
          definition:
            'Fórmula dy/dx = (dy/du)·(du/dx) = f\'(g(x))·g\'(x) que multiplica la tasa externa por la tasa interna como engranajes acoplados.'
        },
        {
          term: 'Función Exponencial Natural (eˣ)',
          definition:
            'Única familia funcional cuya derivada es proporcional a sí misma: d/dx(eˣ) = eˣ; en forma compuesta, d/dx(eᵘ) = eᵘ·u\'.'
        },
        {
          term: 'Logaritmo Natural (ln x)',
          definition:
            'Inversa de eˣ definida para x > 0 cuya derivada es 1/x; combinada con la regla de la cadena produce d/dx[ln(u)] = u\'/u.'
        },
        {
          term: 'Derivadas Trigonométricas (en radianes)',
          definition:
            'Reglas d/dx(sen x) = cos x, d/dx(cos x) = −sen x y d/dx(tan x) = sec²x, válidas estrictamente cuando el ángulo se mide en radianes.'
        }
      ],
      sections: [
        {
          heading: '1. Regla de la cadena: derivar por capas de afuera hacia adentro',
          paragraphs: [
            'Cuando una función está anidada dentro de otra —como (4x² − 3x + 1)⁵ o √(3x + 7)— expandir el paréntesis resulta impráctico o imposible. La regla de la cadena descompone el cálculo como capas de una cebolla: primero derivamos la función externa manteniendo intacto su interior u = g(x), y luego multiplicamos ese resultado por la derivada del interior u\' = g\'(x).',
            'En notación de Leibniz, dy/dx = (dy/du)·(du/dx), resulta muy intuitivo: si y cambia a razón de 5 unidades por cada unidad de u, y u cambia a razón de 8 unidades por cada unidad de x, el cambio total de y respecto a x es el producto de ambas tasas. En potencias compuestas esto genera la regla generalizada d/dx(uⁿ) = n·uⁿ⁻¹·u\'.'
          ],
          highlight:
            'Regla práctica universal: cada vez que el argumento NO sea simplemente "x" (sino 4x, 3x² + 5 o πt/12), al terminar de derivar la función externa SIEMPRE multiplica por la derivada de lo de adentro (u\').'
        },
        {
          heading: '2. Exponenciales y logaritmos: crecimiento, decaimiento y escalas',
          paragraphs: [
            'La base natural e ≈ 2.71828 ocupa el trono del cálculo biológico porque d/dx(eˣ) = eˣ. Al combinarla con la regla de la cadena obtenemos d/dx(eᵘ) = eᵘ·u\', y para cualquier otra base positiva a ≠ 1 aparece el factor de escala ln(a): d/dx(aᵘ) = aᵘ·ln(a)·u\'. En decaimiento de residuos C(t) = C₀·e^(−kt), la derivada C\'(t) = −k·C(t) muestra que la velocidad de degradación es proporcional a la concentración remanente.',
            'A su vez, el logaritmo natural ln(u) transforma productos en sumas y tiene la derivada más limpia del análisis: d/dx[ln(u)] = u\' ÷ u (para u > 0). Esta fórmula aparece en elasticidades económicas, curvas de respuesta logarítmica y escalas químicas como el pH (donde log₁₀ u = ln(u) ÷ ln(10)).'
          ]
        },
        {
          heading: '3. Funciones trigonométricas en ciclos climáticos y agroclimatología',
          paragraphs: [
            'Los fenómenos periódicos del agroecosistema —radiación solar, temperatura diaria, horas luz a lo largo del año— se modelan con ondas de seno y coseno. Sus derivadas fundamentales son d/dx[sen(u)] = cos(u)·u\', d/dx[cos(u)] = −sen(u)·u\' y d/dx[tan(u)] = sec²(u)·u\'. Observa que todas las cofunciones (coseno, cotangente, cosecante) llevan signo negativo en su derivada.',
            'Un detalle técnico innegociable en cálculo diferencial es que los ángulos deben estar expresados en radianes (2π rad = 360°), nunca en grados sexagesimales. Por eso un ciclo térmico de 24 horas se escribe con frecuencia angular ω = 2π/24 = π/12 rad/h, garantizando que T\'(t) arroje directamente °C/hora.'
          ]
        }
      ],
      referenceTable: {
        title: 'Tabla completa de derivadas trascendentes con regla de la cadena',
        headers: ['Función y = f(u)', 'Derivada dy/dx', 'Condición', 'Uso en agronomía'],
        rows: [
          ['uⁿ', 'n·uⁿ⁻¹ · u\'', 'n ∈ ℝ', 'Polinomios compuestos y potencias hidráulicas'],
          ['eᵘ', 'eᵘ · u\'', 'Ninguna', 'Degradación de plaguicidas y crecimiento microbiano'],
          ['aᵘ', 'aᵘ · ln(a) · u\'', 'a > 0, a ≠ 1', 'Duplicación poblacional 2^(t/T)'],
          ['ln(u)', 'u\' / u', 'u > 0', 'Escalas logarítmicas, elasticidades y pH'],
          ['sen(u)', 'cos(u) · u\'', 'u en radianes', 'Oscilación diaria de temperatura y fotoperiodo'],
          ['cos(u) / tan(u)', '−sen(u)·u\' / sec²(u)·u\'', 'u en radianes', 'Radiación solar y pendientes topográficas']
        ]
      },
      formulas: [
        {
          label: 'Regla de la cadena',
          expression: 'd/dx[f(g(x))] = f\'(g(x)) · g\'(x)   |   dy/dx = (dy/du)·(du/dx)',
          note: 'Si existen tres o más funciones anidadas, encadena los factores de afuera hacia adentro hasta llegar a dx.'
        },
        {
          label: 'Exponencial y logaritmo compuestos',
          expression: 'd/dx(eᵘ) = eᵘ · u\'   |   d/dx[ln(u)] = u\' ÷ u',
          note: 'En eᵘ el exponente nunca baja restando 1; la exponencial se repite completa y solo se multiplica por u\'.'
        },
        {
          label: 'Trigonométricas compuestas',
          expression: 'd/dx[sen(u)] = cos(u)·u\'   |   d/dx[cos(u)] = −sen(u)·u\'',
          note: 'Expresa siempre u en radianes para preservar los coeficientes exactos sin factores π/180.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Aplica la regla de la cadena para derivar f(x) = (4x² − 3x + 1)⁵ y g(t) = 120·e^(−0.05t).',
          steps: [
            'En f(x), identificamos la capa interna u = 4x² − 3x + 1 cuya derivada es u\' = 8x − 3.',
            'Aplicamos d/dx(u⁵) = 5u⁴·u\': f\'(x) = 5(4x² − 3x + 1)⁴ · (8x − 3) = 5(8x − 3)(4x² − 3x + 1)⁴.',
            'En g(t), identificamos el exponente u = −0.05t con derivada u\' = −0.05.',
            'Aplicamos d/dt(120·eᵘ) = 120·eᵘ·u\': g\'(t) = 120·(−0.05)·e^(−0.05t) = −6·e^(−0.05t).'
          ],
          answer: 'f\'(x) = 5(8x − 3)(4x² − 3x + 1)⁴  |  g\'(t) = −6·e^(−0.05t)'
        },
        {
          level: 'Intermedio',
          problem:
            'Deriva h(x) = ln(3x² + 5) y el modelo térmico diurno T(t) = 20 + 6·sen(πt / 12) (en °C, con t en horas desde las 06:00). Evalúa T\'(0).',
          steps: [
            'Para h(x), tomamos u = 3x² + 5 (u\' = 6x) y aplicamos u\'/u: h\'(x) = 6x ÷ (3x² + 5).',
            'Para T(t), la constante 20 deriva en 0; en 6·sen(πt/12) el interior es u = πt/12 con u\' = π/12.',
            'Aplicamos regla de la cadena: T\'(t) = 6·cos(πt/12)·(π/12) = (π/2)·cos(πt/12).',
            'Evaluamos a las 06:00 (t = 0): T\'(0) = (π/2)·cos(0) = π/2 ≈ +1.57 °C/hora de calentamiento.'
          ],
          answer: 'h\'(x) = 6x ÷ (3x² + 5)  |  T\'(t) = (π/2)·cos(πt/12), con T\'(0) ≈ 1.57 °C/h'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'En un lote de cardamomo en Cobán, Alta Verapaz, el residuo foliar de un fungicida sigue C(t) = 80·e^(−0.2t) (en ppm tras t días). Calcula la velocidad instantánea de degradación en t = 0 y t = 5 días (usa e⁻¹ ≈ 0.3679).',
          steps: [
            'Derivamos usando regla de la cadena con u = −0.2t (u\' = −0.2): C\'(t) = 80·(−0.2)·e^(−0.2t) = −16·e^(−0.2t).',
            'Evaluamos en t = 0 días: C\'(0) = −16·e⁰ = −16 ppm/día (degradación más rápida justo tras aplicar).',
            'Evaluamos en t = 5 días: C\'(5) = −16·e^(−1) ≈ −16(0.3679) ≈ −5.89 ppm/día.',
            'El signo negativo confirma que el residuo disminuye con el tiempo, pero cada día más lentamente.'
          ],
          answer: 'C\'(0) = −16 ppm/día  |  C\'(5) ≈ −5.89 ppm/día'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Derivar e^(4x) como 4x·e^(4x−1) aplicando por costumbre la regla de las potencias.',
          correction:
            'La regla de potencia aplica solo cuando la variable está en la BASE (xⁿ); cuando la variable está en el EXPONENTE (eᵘ), la derivada es siempre eᵘ·u\' = 4·e^(4x).'
        },
        {
          mistake: 'Olvidar el signo negativo al derivar cos(u) o escribir d/dx[ln(5x² + 2)] = 1/(5x² + 2) omitiendo u\'.',
          correction:
            'Revisa siempre dos detalles al terminar: el signo menos en derivadas de cofunciones y el factor multiplicativo u\' de la regla de la cadena.'
        }
      ],
      agronomyConnection:
        'Imprescindible para cinética de degradación en Fitopatología y Toxicología, ciclos de radiación en Agroclimatología e integración por sustitución en Cálculo II.',
      masteryChecklist: [
        'Identifico capa externa e interna en expresiones compuestas y aplico la regla de la cadena sin omitir u\'.',
        'Derivo funciones exponenciales (eᵘ, aᵘ) y logarítmicas (ln u) en modelos de residuos y crecimiento.',
        'Derivo ondas trigonométricas en radianes para analizar tasas térmicas y climáticas en campo.'
      ],
      practiceChecks: [
        {
          id: 'calc1-m5-c1',
          question: '¿Cuál es la derivada correcta de la función f(x) = ln(5x² + 2)?',
          options: ['10x ÷ (5x² + 2)', '1 ÷ (5x² + 2)', '5x ÷ (5x² + 2)', '10x · ln(5x² + 2)'],
          correctIndex: 0,
          explanation:
            'Con u = 5x² + 2 y u\' = 10x, la fórmula d/dx[ln(u)] = u\' ÷ u produce exactamente 10x ÷ (5x² + 2).'
        },
        {
          id: 'calc1-m5-c2',
          question:
            'Una población inicial de esporas fúngicas en un lote húmedo crece según N(t) = 500·e^(0.3t) (con t en días). ¿Cuál es la tasa instantánea de crecimiento en t = 0?',
          options: ['500 esporas/día', '150 esporas/día', '0.3 esporas/día', '1,500 esporas/día'],
          correctIndex: 1,
          explanation:
            'Derivando con regla de la cadena: N\'(t) = 500·(0.3)·e^(0.3t) = 150·e^(0.3t). En t = 0, e⁰ = 1, por lo que N\'(0) = 150 esporas/día.'
        }
      ]
    },
    {
      id: 'calc1-m6',
      number: 6,
      level: 'Avanzado',
      readingTime: '22 min',
      accentHue: '#874636',
      title: 'Derivación Implícita, Orden Superior, Diferenciales y Tasas Relacionadas',
      subtitle:
        'Analiza ecuaciones donde y no está despejada, estima errores de medición con diferenciales y vincula velocidades en sistemas hidráulicos.',
      objectives: [
        'Calcular dy/dx por derivación implícita en ecuaciones donde x e y están acopladas y obtener derivadas de segundo orden f\'\'(x).',
        'Aplicar diferenciales dy = f\'(x)·dx para aproximar variaciones y propagar errores de medición en diámetros, áreas y volúmenes de frutos o parcelas.',
        'Resolver problemas de tasas relacionadas vinculando dV/dt, dh/dt y dr/dt en reservorios y sistemas de riego agrícola.'
      ],
      fieldHook:
        'En una finca de aguacate Hass en Sololá, el agua de fertirriego llena un reservorio cónico a caudal constante dV/dt, pero el nivel h NO sube a velocidad constante porque el espejo de agua se ensancha al subir. Las tasas relacionadas y la derivación implícita conectan exactamente ambas velocidades en cualquier instante.',
      keyTerms: [
        {
          term: 'Derivación Implícita',
          definition:
            'Técnica para derivar ecuaciones F(x, y) = c respecto a x tratando y como función de x y multiplicando por dy/dx cada término que contenga y.'
        },
        {
          term: 'Derivada de Orden Superior (f\'\'(x))',
          definition:
            'Derivada de la primera derivada (d²y/dx²); mide la aceleración del cambio y determina la concavidad de una curva.'
        },
        {
          term: 'Diferencial (dy)',
          definition:
            'Aproximación lineal dy = f\'(x)·dx del incremento real Δy ante una variación o error pequeño dx en la variable de entrada.'
        },
        {
          term: 'Tasas Relacionadas',
          definition:
            'Derivación implícita respecto al tiempo t de una relación geométrica o física que conecta las velocidades de cambio de dos o más variables.'
        }
      ],
      sections: [
        {
          heading: '1. Derivación implícita y derivadas de segundo orden',
          paragraphs: [
            'Muchas curvas geométricas y ecuaciones físicas vinculan x e y sin permitir un despeje sencillo de y, como x² + y² = 25 o x² + 3xy + y² = 11. Para hallar dy/dx derivamos ambos miembros respecto a x aplicando la regla de la cadena en cada término con y: así d/dx(y²) = 2y·(dy/dx) y un término mixto como 3xy requiere la regla del producto: 3y + 3x·(dy/dx). Luego agrupamos los términos con dy/dx y despejamos.',
            'Si derivamos nuevamente una primera derivada f\'(x) obtenemos la segunda derivada f\'\'(x) = d²y/dx². En mecánica representa la aceleración (m/s²), y en agronomía nos indica si el crecimiento del cultivo está acelerándose (f\'\' > 0) o frenándose hacia su techo productivo (f\'\' < 0), herramienta clave para la optimización del Módulo 7.'
          ]
        },
        {
          heading: '2. Diferenciales y propagación de error en mediciones de campo',
          paragraphs: [
            'Al observar la curva muy cerca de un punto x, la recta tangente se pega casi exactamente a ella. De ahí surge el diferencial dy = f\'(x)·dx, que aproxima el cambio real Δy = f(x + dx) − f(x) sin necesidad de recalcular potencias o raíces complicadas.',
            'En poscosecha e ingeniería forestal los diferenciales permiten estimar la propagación de errores de instrumento: si medimos el radio r de un fruto esférico (V = (4/3)πr³) con un calibrador que tiene 2 % de error relativo (dr/r = 0.02), entonces el error relativo en el volumen es dV/V = 3·(dr/r) = 6 %, tres veces mayor que el error lineal original.'
          ]
        },
        {
          heading: '3. Método en 5 pasos para tasas relacionadas en hidráulica agrícola',
          paragraphs: [
            'Cuando el agua entra a un reservorio o una sombra se alarga al atardecer, varias dimensiones cambian juntas como funciones del tiempo t. El protocolo infalible consta de cinco pasos: 1) dibujar la geometría e identificar qué tasas conocemos y cuál buscamos; 2) escribir una ecuación geométrica que conecte las variables (usando semejanza de triángulos en conos para dejar una sola variable espacial); 3) derivar implícitamente respecto a t; 4) sustituir los datos instantáneos; y 5) despejar la tasa desconocida con sus unidades.',
            'En un reservorio cónico de razón fija r/h = k, el volumen es proporcional a h³ y por tanto dV/dt = πk²h²·(dh/dt). Esto explica matemáticamente por qué a caudal constante el nivel sube rapidísimo cuando el reservorio está casi vacío (h pequeño) y cada vez más lento conforme se llena.'
          ],
          highlight:
            'Regla crítica en tasas relacionadas: NUNCA sustituyas el valor instantáneo (como h = 3 m o r = 10 m) ANTES de derivar; si lo haces, la variable se convierte en constante y su derivada daría erróneamente cero.'
        }
      ],
      referenceTable: {
        title: 'Fórmulas geométricas y sus tasas relacionadas respecto al tiempo t',
        headers: ['Geometría agrícola', 'Fórmula base', 'Derivada respecto a t', 'Aplicación en finca'],
        rows: [
          ['Círculo (pivote / copa)', 'A = πr²', 'dA/dt = 2πr · (dr/dt)', 'Expansión de área regada o dosel foliar'],
          ['Esfera (fruto / gota)', 'V = (4/3)πr³', 'dV/dt = 4πr² · (dr/dt)', 'Crecimiento volumétrico de melón o cítricos'],
          ['Cilindro (tanque vertical)', 'V = πr²h (r fijo)', 'dV/dt = πr² · (dh/dt)', 'Llenado de tanque cilíndrico de almacenamiento'],
          ['Cono (r = k·h)', 'V = (πk²/3)h³', 'dV/dt = πk²h² · (dh/dt)', 'Reservorio cónico o tolva de granos'],
          ['Triángulo rectángulo', 'x² + y² = L²', '2x(dx/dt) + 2y(dy/dt) = 2L(dL/dt)', 'Desplazamiento de brazos mecánicos o escaleras']
        ]
      },
      formulas: [
        {
          label: 'Derivación implícita de yⁿ',
          expression: 'd/dx(yⁿ) = n·yⁿ⁻¹ · (dy/dx)',
          note: 'Se aplica la regla de la cadena porque y representa implícitamente una función de x.'
        },
        {
          label: 'Aproximación por diferenciales',
          expression: 'Δy ≈ dy = f\'(x) · dx   |   Error relativo ≈ dy / y',
          note: 'Permite estimar variaciones pequeñas y propagar errores de calibrador o cinta métrica.'
        },
        {
          label: 'Tasa relacionada en cono (r/h = k)',
          expression: 'V = (π/3)·k²·h³  ⇒  dV/dt = π·k²·h² · (dh/dt)',
          note: 'A caudal constante dV/dt, dh/dt disminuye inversamente con el cuadrado de la altura h.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Encuentra dy/dx por derivación implícita para x² + 3xy + y² = 11 y evalúa la pendiente en el punto (1, 2). Además calcula f\'\'(x) para f(x) = 2x⁴ − 5x³ + 6x.',
          steps: [
            'Verificamos que (1, 2) pertenece a la curva: 1² + 3(1)(2) + 2² = 1 + 6 + 4 = 11.',
            'Derivamos ambos lados respecto a x usando regla del producto en 3xy: 2x + 3y + 3x(dy/dx) + 2y(dy/dx) = 0.',
            'Factorizamos dy/dx y despejamos: (3x + 2y)(dy/dx) = −(2x + 3y) ⇒ dy/dx = −(2x + 3y) ÷ (3x + 2y). En (1, 2): −(2 + 6) ÷ (3 + 4) = −8/7.',
            'Para f(x) = 2x⁴ − 5x³ + 6x: f\'(x) = 8x³ − 15x² + 6, y derivando otra vez obtenemos f\'\'(x) = 24x² − 30x.'
          ],
          answer: 'dy/dx = −(2x + 3y) ÷ (3x + 2y), en (1, 2) vale −8/7  |  f\'\'(x) = 24x² − 30x'
        },
        {
          level: 'Intermedio',
          problem:
            'El radio de un fruto esférico (V = (4/3)πr³) aumenta de r = 5 cm a r = 5.1 cm (dr = 0.1 cm). Usa diferenciales para estimar el incremento de volumen dV.',
          steps: [
            'Derivamos el volumen respecto al radio: V\'(r) = (4/3)π·(3r²) = 4πr².',
            'Planteamos el diferencial de volumen: dV = V\'(r)·dr = 4πr²·dr.',
            'Sustituimos r = 5 cm y dr = 0.1 cm: dV = 4π(5²)(0.1) = 4π(25)(0.1) = 10π cm³.',
            'Aproximamos numéricamente: 10π ≈ 31.42 cm³ de volumen adicional.'
          ],
          answer: 'dV = 10π ≈ 31.42 cm³'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Un reservorio cónico invertido en Sololá para riego de aguacate Hass tiene radio superior R = 2 m y profundidad H = 6 m (por semejanza, r = h/3). Si recibe agua a razón de dV/dt = 0.8 m³/min, ¿a qué velocidad sube el nivel dh/dt cuando h = 3 m?',
          steps: [
            'Sustituimos la relación de semejanza r = h/3 dentro de V = (1/3)πr²h: V = (1/3)π(h/3)²h = (π/27)h³.',
            'Derivamos ambos lados implícitamente respecto al tiempo t: dV/dt = (3π/27)h²·(dh/dt) = (π/9)h²·(dh/dt).',
            'Recién ahora sustituimos los valores instantáneos dV/dt = 0.8 y h = 3: 0.8 = (π/9)(3²)·(dh/dt) = π·(dh/dt).',
            'Despejamos la velocidad vertical: dh/dt = 0.8 ÷ π ≈ 0.255 m/min (25.5 cm/min).'
          ],
          answer: 'dh/dt = 0.8/π ≈ 0.255 m/min (25.5 cm/min)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Olvidar multiplicar por dy/dx al derivar términos con y, o derivar 3xy como simplemente 3(dy/dx).',
          correction:
            'Todo término con y exige regla de la cadena (factor dy/dx), y todo producto x·y exige obligatoriamente la regla del producto: d/dx(3xy) = 3y + 3x(dy/dx).'
        },
        {
          mistake: 'Reemplazar h = 3 m en la fórmula del volumen antes de derivar respecto al tiempo t.',
          correction:
            'Deriva primero la ecuación general en función de las variables cambiantes y sustituye el instante concreto únicamente al final.'
        }
      ],
      agronomyConnection:
        'Conecta directamente con cinemática y fluidos en Física I–II, diseño de reservorios en Riego y Drenaje, y criterios de segunda derivada en el Módulo 7.',
      masteryChecklist: [
        'Calculo dy/dx por derivación implícita incluyendo términos mixtos x·y y obtengo segundas derivadas f\'\'(x).',
        'Uso diferenciales dy = f\'(x)·dx para estimar variaciones y propagación de error en mediciones agrícolas.',
        'Resuelvo tasas relacionadas en tanques, reservorios cónicos y áreas de riego sin sustituir antes de derivar.'
      ],
      practiceChecks: [
        {
          id: 'calc1-m6-c1',
          question:
            'Para la circunferencia x² + y² = 25, ¿cuál es el valor exacto de dy/dx en el punto (3, 4) usando derivación implícita?',
          options: ['4/3', '3/4', '−4/3', '−3/4'],
          correctIndex: 3,
          explanation:
            'Derivando respecto a x: 2x + 2y(dy/dx) = 0 ⇒ dy/dx = −x/y. Evaluando en (3, 4) se obtiene dy/dx = −3/4.'
        },
        {
          id: 'calc1-m6-c2',
          question:
            'El radio de un área circular regada por aspersión (A = πr²) aumenta a razón de dr/dt = 0.5 m/s. ¿A qué razón cambia el área cubierta dA/dt cuando r = 10 m?',
          options: ['5π m²/s', '20π m²/s', '10π m²/s', '50π m²/s'],
          correctIndex: 2,
          explanation:
            'Derivando respecto a t: dA/dt = 2πr·(dr/dt). Sustituyendo r = 10 y dr/dt = 0.5: dA/dt = 2π(10)(0.5) = 10π m²/s (≈ 31.42 m²/s).'
        }
      ]
    },
    {
      id: 'calc1-m7',
      number: 7,
      level: 'Profundización',
      readingTime: '24 min',
      accentHue: '#9c561e',
      title: 'Análisis de Curvas, Concavidad y Optimización de Dosis Agronómicas',
      subtitle:
        'Encuentra máximos de rendimiento, mínimos de costo, puntos de inflexión y la dosis óptima física y económica de fertilización.',
      objectives: [
        'Determinar intervalos de crecimiento/decrecimiento y números críticos aplicando el criterio de la primera derivada.',
        'Clasificar extremos locales, concavidad y puntos de inflexión mediante el criterio de la segunda derivada f\'\'(x).',
        'Calcular y comparar la dosis óptima física (x* = b/(2c)) frente a la dosis óptima económica (Y\'(x) = Pₓ/Pᵧ) en curvas cuadráticas de fertilización.'
      ],
      fieldHook:
        'En ensayos de maíz y caña de azúcar en la Costa Sur (Escuintla), aplicar demasiado nitrógeno no solo desperdicia dinero sino que induce acame, toxicidad salina y menor rendimiento. El Cálculo Diferencial determina con exactitud tanto el pico físico de cosecha como la dosis que maximiza la ganancia neta por hectárea.',
      keyTerms: [
        {
          term: 'Número Crítico (c)',
          definition:
            'Valor c dentro del dominio de f donde f\'(c) = 0 o donde f\'(c) no existe; todo máximo o mínimo local ocurre necesariamente en un número crítico.'
        },
        {
          term: 'Criterio de la Segunda Derivada',
          definition:
            'Cuando f\'(c) = 0, si f\'\'(c) < 0 la curva es cóncava hacia abajo y hay un MÁXIMO local; si f\'\'(c) > 0 es cóncava hacia arriba y hay un MÍNIMO local.'
        },
        {
          term: 'Punto de Inflexión',
          definition:
            'Punto de la gráfica donde cambia el sentido de la concavidad (f\'\' cambia de signo); en agronomía marca la transición a rendimientos marginales decrecientes.'
        },
        {
          term: 'Dosis Óptima Económica (xₑ)',
          definition:
            'Dosis donde el valor del producto marginal iguala el precio del insumo (Pᵧ·Y\'(x) = Pₓ, es decir Y\'(x) = Pₓ/Pᵧ); siempre resulta menor que el máximo físico x*.'
        }
      ],
      sections: [
        {
          heading: '1. Números críticos, monotonía y criterio de la primera derivada',
          paragraphs: [
            'El signo de la primera derivada revela la dirección exacta de una curva: en los intervalos donde f\'(x) > 0 la función es creciente, y donde f\'(x) < 0 es decreciente. Los puntos donde la pendiente se anula (f\'(c) = 0, tangente horizontal) o no existe se denominan números críticos y son los únicos candidatos interiores para albergar extremos locales.',
            'Para clasificar cada número crítico construimos una tabla de signos de f\'(x) alrededor de c. Si f\' cambia de positivo a negativo (+ → −), la curva sube y luego baja formando un máximo local; si cambia de negativo a positivo (− → +), baja y luego sube formando un mínimo local; si conserva el mismo signo, no existe extremo en ese punto.'
          ]
        },
        {
          heading: '2. Concavidad, criterio de la segunda derivada y puntos de inflexión',
          paragraphs: [
            'Mientras f\' controla si la gráfica sube o baja, f\'\' controla cómo se curva: si f\'\'(x) > 0 la gráfica es cóncava hacia arriba (en forma de valle ∪), y si f\'\'(x) < 0 es cóncava hacia abajo (en forma de arco ∩). De ahí nace el rápido criterio de la segunda derivada: en un punto estacionario f\'(c) = 0, tener f\'\'(c) < 0 confirma máximo local y f\'\'(c) > 0 confirma mínimo local.',
            'Los puntos donde cambia la concavidad se llaman puntos de inflexión y se buscan resolviendo f\'\'(x) = 0 (o donde f\'\' no existe). Ojo: igualar f\'\'(x) = 0 no basta por sí solo —por ejemplo f(x) = x⁴ tiene f\'\'(0) = 0 pero sigue siendo cóncava arriba a ambos lados—; siempre debemos verificar que f\'\' efectivamente cambie de signo al cruzar x = c.'
          ]
        },
        {
          heading: '3. Optimización agronómica: máximo físico x* = b/(2c) vs. óptimo económico Y\'(x) = Pₓ/Pᵧ',
          paragraphs: [
            'En fertilización mineral, la respuesta del cultivo se ajusta clásicamente a una cuadrática Y(x) = a + bx − cx² (con c > 0). Derivando obtenemos Y\'(x) = b − 2cx = 0 ⇒ x* = b ÷ (2c), y como Y\'\'(x) = −2c < 0 se garantiza un máximo absoluto. Esa dosis x* entrega el mayor volumen físico posible de cosecha, pero ignora cuánto cuesta el fertilizante.',
            'Al plantear la utilidad neta por hectárea π(x) = Pᵧ·Y(x) − Pₓ·x − CF (asegurando que Y y x compartan la misma base de superficie, por ejemplo qq/ha y kg/ha) y derivar respecto a x obtenemos π\'(x) = Pᵧ·Y\'(x) − Pₓ = 0 ⇒ Y\'(xₑ) = Pₓ ÷ Pᵧ. Despejando resulta xₑ = (b − Pₓ/Pᵧ) ÷ (2c), probando con rigor que el óptimo económico siempre precede al máximo físico.'
          ],
          highlight:
            'Regla de oro de la economía agraria: NUNCA conviene fertilizar hasta el máximo físico x* = b/(2c), porque los últimos kilogramos de nitrógeno rinden menos dinero de lo que cuestan. La máxima ganancia ocurre siempre antes, donde Y\'(x) = Pₓ / Pᵧ.'
        }
      ],
      referenceTable: {
        title: 'Resumen de criterios de 1.ª y 2.ª derivada para trazado y optimización',
        headers: ['Condición en f\' y f\'\'', 'Geometría de la curva', 'Clasificación', 'Interpretación agronómica'],
        rows: [
          ['f\'(x) > 0', 'Sube de izquierda a derecha', 'Creciente', 'Más dosis aún incrementa la cosecha'],
          ['f\'(x) < 0', 'Baja de izquierda a derecha', 'Decreciente', 'Exceso de insumo reduce rendimiento (toxicidad/acame)'],
          ['f\'(c) = 0 y f\'\'(c) < 0', 'Tangente horizontal, cóncava abajo', 'Máximo local', 'Pico máximo de rendimiento físico o utilidad'],
          ['f\'(c) = 0 y f\'\'(c) > 0', 'Tangente horizontal, cóncava arriba', 'Mínimo local', 'Costo unitario mínimo o mínimo de pérdidas'],
          ['f\'\' cambia de signo en c', 'Cambia concavidad (∪ ↔ ∩)', 'Punto de inflexión', 'Transición a rendimientos marginales decrecientes']
        ]
      },
      formulas: [
        {
          label: 'Máximo físico cuadrático',
          expression: 'Y(x) = a + bx − cx²  ⇒  x* = b ÷ (2c)',
          note: 'Con c > 0, Y\'\'(x) = −2c < 0 confirma que x* corresponde a un máximo absoluto.'
        },
        {
          label: 'Dosis óptima económica',
          expression: 'Y\'(xₑ) = Pₓ ÷ Pᵧ  ⇒  xₑ = (b − Pₓ/Pᵧ) ÷ (2c)',
          note: 'Exige consistencia de área: Y en qq/ha, x en kg/ha, Pₓ en Q/kg y Pᵧ en Q/qq (o todos por manzana).'
        },
        {
          label: 'Criterio de la 2.ª derivada',
          expression: 'f\'(c) = 0 y f\'\'(c) < 0 ⇒ Máx  |  f\'(c) = 0 y f\'\'(c) > 0 ⇒ Mín',
          note: 'Si f\'\'(c) = 0, el criterio no decide y se aplica el cambio de signo de la primera derivada.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Analiza la función cúbica f(x) = x³ − 6x² + 9x + 2 determinando sus números críticos, máximo local, mínimo local y punto de inflexión.',
          steps: [
            'Derivamos e igualamos a cero: f\'(x) = 3x² − 12x + 9 = 3(x² − 4x + 3) = 3(x − 1)(x − 3) = 0 ⇒ críticos en x = 1 y x = 3.',
            'Calculamos la segunda derivada: f\'\'(x) = 6x − 12.',
            'Evaluamos los críticos: f\'\'(1) = −6 < 0 ⇒ máximo local en (1, f(1)) = (1, 6); f\'\'(3) = +6 > 0 ⇒ mínimo local en (3, f(3)) = (3, 2).',
            'Para inflexión resolvemos 6x − 12 = 0 ⇒ x = 2; f\'\' cambia de negativo (x < 2) a positivo (x > 2), confirmando inflexión en (2, 4).'
          ],
          answer: 'Máximo local (1, 6), mínimo local (3, 2) y punto de inflexión (2, 4)'
        },
        {
          level: 'Intermedio',
          problem:
            'Un ensayo de fertilización de maíz en la Costa Sur arrojó la curva Y(x) = 45 + 0.64x − 0.002x² (Y en qq/ha, x en kg N/ha; la misma expresión algebraica aplica si ambos se calibran por manzana). Halla la dosis de máximo físico y el rendimiento máximo.',
          steps: [
            'Derivamos respecto a x: Y\'(x) = 0.64 − 0.004x.',
            'Igualamos a cero: 0.64 − 0.004x = 0 ⇒ x* = 0.64 ÷ 0.004 = 160 kg N/ha (coincide con b/(2c)).',
            'Confirmamos con la segunda derivada: Y\'\'(x) = −0.004 < 0 (cóncava hacia abajo ⇒ máximo absoluto).',
            'Calculamos el rendimiento pico: Y(160) = 45 + 0.64(160) − 0.002(160²) = 45 + 102.4 − 51.2 = 96.2 qq/ha.'
          ],
          answer: 'x* = 160 kg N/ha  |  Yₘₐₓ = 96.2 qq/ha'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Con la misma curva de maíz Y(x) = 45 + 0.64x − 0.002x² (qq/ha vs. kg N/ha), si el nitrógeno cuesta Pₓ = Q12/kg N y el maíz se vende a Pᵧ = Q150/qq, halla la dosis óptima económica xₑ y la ganancia neta adicional frente a aplicar los 160 kg N/ha del máximo físico.',
          steps: [
            'Calculamos la razón de precios: Pₓ ÷ Pᵧ = 12 ÷ 150 = 0.08 qq/kg N.',
            'Igualamos la derivada marginal a la razón de precios: 0.64 − 0.004x = 0.08 ⇒ 0.004x = 0.56 ⇒ xₑ = 140 kg N/ha.',
            'Evaluamos el rendimiento en xₑ: Y(140) = 45 + 0.64(140) − 0.002(140²) = 45 + 89.6 − 39.2 = 95.4 qq/ha.',
            'Comparamos margen neto (Ingreso − Costo de N): en 140 kg es 150(95.4) − 12(140) = Q12,630/ha; en 160 kg es 150(96.2) − 12(160) = Q12,510/ha ⇒ +Q120/ha extra.'
          ],
          answer: 'xₑ = 140 kg N/ha, Y(140) = 95.4 qq/ha (+Q120/ha de beneficio neto sobre el máximo físico)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Confundir el signo del criterio de la segunda derivada pensando que f\'\'(c) > 0 indica un máximo.',
          correction:
            'Visualiza la forma geométrica: f\'\'(c) < 0 forma un arco (∩) cuyo punto más alto es un MÁXIMO; f\'\'(c) > 0 forma un valle (∪) cuyo fondo es un MÍNIMO.'
        },
        {
          mistake: 'Mezclar unidades de superficie (por ejemplo qq/mz con kg N/ha) dentro de Y\'(x) = Pₓ/Pᵧ sin homologar primero.',
          correction:
            'Convierte siempre rendimiento y dosis a la misma unidad de área (1 mz ≈ 0.70 ha) antes de derivar o comparar márgenes económicos.'
        }
      ],
      agronomyConnection:
        'Es la herramienta central de Fertilidad de Suelos (curvas de respuesta NPK), Economía Agrícola (maximización de beneficios) y Diseños Experimentales (superficies de respuesta).',
      masteryChecklist: [
        'Clasifico extremos locales, concavidad y puntos de inflexión combinando la primera y la segunda derivada.',
        'Calculo la dosis de rendimiento máximo físico x* = b/(2c) en curvas cuadráticas de fertilización.',
        'Determino la dosis óptima económica Y\'(xₑ) = Pₓ/Pᵧ verificando consistencia dimensional y margen neto.'
      ],
      practiceChecks: [
        {
          id: 'calc1-m7-c1',
          question:
            'Dada la curva de respuesta de café Y(x) = 20 + 0.48x − 0.0012x² (Y en qq/ha, x en kg N/ha), ¿qué dosis x* maximiza el rendimiento físico?',
          options: ['200 kg N/ha', '100 kg N/ha', '400 kg N/ha', '240 kg N/ha'],
          correctIndex: 0,
          explanation:
            'Y\'(x) = 0.48 − 0.0024x = 0 ⇒ x* = 0.48 ÷ 0.0024 = 200 kg N/ha, y Y\'\'(x) = −0.0024 < 0 confirma máximo absoluto.'
        },
        {
          id: 'calc1-m7-c2',
          question: 'En la función cúbica f(x) = x³ − 9x² + 24x, ¿en qué valor de x ocurre el punto de inflexión?',
          options: ['x = 2', 'x = 4', 'x = 0', 'x = 3'],
          correctIndex: 3,
          explanation:
            'f\'(x) = 3x² − 18x + 24 y f\'\'(x) = 6x − 18 = 0 ⇒ x = 3, donde f\'\' cambia de signo negativo a positivo.'
        }
      ]
    },
    {
      id: 'calc1-m8',
      number: 8,
      level: 'Dominio',
      readingTime: '24 min',
      accentHue: '#1c4f3d',
      title: 'Optimización Restringida, Curva Logística y Síntesis del Cálculo Diferencial',
      subtitle:
        'Integra todas las herramientas del curso para diseñar cercos, reservorios de costo mínimo y predecir el pico de avance en curvas logísticas.',
      objectives: [
        'Plantear y resolver problemas de optimización restringida eliminando variables mediante ecuaciones de enlace (perímetro, volumen o presupuesto fijo).',
        'Minimizar costos geométricos de reservorios, tuberías y estructuras agrícolas verificando extremos en el dominio físico.',
        'Analizar por derivación completa la curva logística P(t) = K ÷ (1 + A·e^(−rt)) demostrando que su máxima tasa de crecimiento ocurre en P = K/2.'
      ],
      fieldHook:
        'Desde trazar potreros con cerca eléctrica apoyada en un río en Petén y construir reservorios cilíndricos de mínimo costo en Chimaltenango, hasta detectar la semana exacta en que el área foliar de frijol o una epidemia acelera al máximo, el agrónomo integra límites, regla de la cadena y optimización en decisiones reales de ingeniería.',
      keyTerms: [
        {
          term: 'Función Objetivo',
          definition:
            'Expresión matemática de la magnitud que buscamos maximizar (área, volumen, utilidad) o minimizar (costo, lámina de material, longitud).'
        },
        {
          term: 'Ecuación de Restricción',
          definition:
            'Condición física o presupuestaria fija (como 2x + y = 240 m o πr²h = V) que permite reducir la función objetivo a una sola variable independiente.'
        },
        {
          term: 'Curva Logística (Sigmoidal)',
          definition:
            'Modelo P(t) = K ÷ (1 + A·e^(−rt)) que describe crecimiento biológico o epidémico acotado por una capacidad de carga máxima K.'
        },
        {
          term: 'Extremo Absoluto en Dominio Práctico',
          definition:
            'Solución globalmente óptima dentro del intervalo factible tras verificar números críticos, concavidad y comportamiento en las fronteras.'
        }
      ],
      sections: [
        {
          heading: '1. Protocolo maestro de optimización restringida en ingeniería agrícola',
          paragraphs: [
            'En la práctica profesional casi nunca nos dan una función lista para derivar: nosotros debemos construirla desde un problema real con recursos limitados. El protocolo universal de cinco pasos empieza por dibujar el sistema y nombrar las variables; después escribimos la función objetivo (lo que queremos maximizar o minimizar) y la ecuación de restricción (el recurso fijo como metros de malla o metros cúbicos de volumen).',
            'En el tercer paso despejamos una variable de la restricción y la sustituimos en la función objetivo para dejar todo en términos de una sola variable x con su dominio físico claro. Finalmente derivamos, igualamos a cero para hallar el punto crítico y comprobamos con f\'\'(x) o los extremos del intervalo que efectivamente se trata del máximo o mínimo absoluto buscado.'
          ]
        },
        {
          heading: '2. Diseño económico de infraestructura: cercos y reservorios',
          paragraphs: [
            'La optimización con derivadas corrige intuiciones engañosas. Al cercar un potrero rectangular de cuatro lados, el área máxima la da un cuadrado; sin embargo, si un río o muro sustituye uno de los lados (restricción 2x + y = L), la derivada demuestra que el lado paralelo al río debe medir exactamente el doble del ancho (y = 2x), ganando un 12.5 % más de superficie útil con el mismo alambre.',
            'Un resultado igual de elegante aparece al construir tanques cilíndricos abiertos (sin tapa) de volumen fijo V = πr²h con lámina de costo uniforme: al minimizar el área total S(r) = πr² + 2V/r, la condición S\'(r) = 0 conduce siempre a r = h = ∛(V/π). Así el ingeniero ahorra acero o geomembrana sin sacrificar un solo litro de almacenamiento.'
          ],
          highlight:
            'Conclusión de ingeniería verificada por cálculo: en un tanque cilíndrico abierto de costo uniforme, la mínima superficie de lámina ocurre SIEMPRE cuando la altura iguala al radio (h = r), y en un cerco rectangular de 3 lados contra un río, el lado paralelo al río mide exactamente el doble del ancho (y = 2x).'
        },
        {
          heading: '3. Análisis completo de la curva logística y puente hacia Cálculo II',
          paragraphs: [
            'La curva logística P(t) = K ÷ (1 + A·e^(−rt)) reúne todo lo aprendido en Cálculo I: su límite cuando t → ∞ es la asíntota horizontal K (capacidad de carga), su primera derivada por regla de la cadena cumple P\'(t) = r·P·(1 − P/K) > 0, y al anular la segunda derivada P\'\'(t) = 0 descubrimos que el punto de inflexión ocurre exactamente en P = K/2, donde la velocidad alcanza su pico máximo r·K/4.',
            'En fitopatología y monitoreo de cultivos, conocer ese instante t* = ln(A) ÷ r permite intervenir antes de la fase explosiva de una plaga o programar el pico de demanda nutricional. Con este dominio completo de la derivada como tasa instantánea de cambio quedas listo para dar el salto a Cálculo II, donde la integral invierte el proceso para reconstruir volúmenes acumulados y áreas totales.'
          ]
        }
      ],
      referenceTable: {
        title: 'Catálogo de problemas integradores de optimización y modelado',
        headers: ['Problema de campo', 'Función objetivo', 'Restricción', 'Condición óptima'],
        rows: [
          ['Potrero junto a río (3 lados)', 'Max A = x·y', '2x + y = L', 'x = L/4, y = L/2 (y = 2x)'],
          ['Vivero cerrado (4 lados)', 'Max A = x·y', '2x + 2y = L', 'Cuadrado x = y = L/4'],
          ['Tanque cilíndrico abierto', 'Min S = πr² + 2πrh', 'πr²h = V', 'r = h = ∛(V/π)'],
          ['Dosis económica de N', 'Max π = PᵧY(x) − Pₓx', 'x ≥ 0', 'Y\'(xₑ) = Pₓ/Pᵧ'],
          ['Curva logística biológica', 'Max velocidad P\'(t)', '0 < P < K', 'Inflexión en P = K/2, P\'ₘₐₓ = rK/4']
        ]
      },
      formulas: [
        {
          label: 'Tanque cilíndrico abierto óptimo',
          expression: 'S(r) = πr² + 2V/r  ⇒  S\'(r) = 2πr − 2V/r² = 0  ⇒  r = h = ∛(V/π)',
          note: 'Como S\'\'(r) = 2π + 4V/r³ > 0 para todo r > 0, se garantiza un mínimo absoluto global.'
        },
        {
          label: 'Modelo logístico y tasa máxima',
          expression: 'P(t) = K ÷ (1 + A·e^(−rt))   |   t* = ln(A) ÷ r   |   P(t*) = K/2',
          note: 'En t* ocurre el punto de inflexión y la tasa instantánea alcanza su máximo P\'(t*) = r·K ÷ 4.'
        },
        {
          label: 'Esquema de optimización restringida',
          expression: 'Objetivo F(x, y) + Restricción g(x, y) = C  ⇒  f(x)  ⇒  f\'(x) = 0',
          note: 'Verifica siempre el signo de f\'\'(x) y la coherencia física y dimensional de la solución.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'En Petén se dispone de 240 m de cerca eléctrica para cercar un potrero rectangular apoyado contra un río recto (solo se cercan tres lados: 2x + y = 240). Halla las dimensiones y el área máxima.',
          steps: [
            'Despejamos y de la restricción de perímetro: y = 240 − 2x (con dominio físico 0 < x < 120).',
            'Sustituimos en la función objetivo de área: A(x) = x(240 − 2x) = 240x − 2x².',
            'Derivamos e igualamos a cero: A\'(x) = 240 − 4x = 0 ⇒ x = 60 m, y luego y = 240 − 2(60) = 120 m.',
            'Verificamos A\'\'(x) = −4 < 0 (máximo absoluto) y calculamos Aₘₐₓ = 60 × 120 = 7,200 m².'
          ],
          answer: 'Dimensiones 60 m × 120 m  |  Área máxima = 7,200 m²'
        },
        {
          level: 'Intermedio',
          problem:
            'Se construye un reservorio cilíndrico abierto (sin tapa) en Chimaltenango con volumen fijo V = 64π m³ (≈ 201.1 m³). Encuentra el radio r y la altura h que minimizan la superficie total de lámina S = πr² + 2πrh.',
          steps: [
            'De la restricción de volumen πr²h = 64π despejamos h = 64 ÷ r² (para r > 0).',
            'Sustituimos h en el área total: S(r) = πr² + 2πr(64/r²) = πr² + 128π/r.',
            'Derivamos e igualamos a cero: S\'(r) = 2πr − 128π/r² = 0 ⇒ 2r³ = 128 ⇒ r³ = 64 ⇒ r = 4 m, y h = 64 ÷ 16 = 4 m.',
            'Confirmamos S\'\'(4) = 2π + 256π/64 = 6π > 0 (mínimo absoluto) y calculamos Sₘᵢₙ = π(16) + 2π(4)(4) = 48π ≈ 150.80 m².'
          ],
          answer: 'r = 4 m, h = 4 m  |  Superficie mínima = 48π ≈ 150.80 m²'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'El desarrollo de cobertura foliar (%) de un lote de frijol negro sigue P(t) = 100 ÷ (1 + 9·e^(−0.5t)) (t en semanas). Determina en qué porcentaje P y en qué semana t* ocurre la máxima velocidad de crecimiento, y calcula esa velocidad máxima.',
          steps: [
            'Identificamos los parámetros logísticos: capacidad K = 100 %, constante A = 9 y tasa intrínseca r = 0.5 semana⁻¹.',
            'Por el criterio del punto de inflexión (P\'\'(t) = 0), la máxima velocidad ocurre cuando 9·e^(−0.5t) = 1, es decir en P = 100/2 = 50 %.',
            'Despejamos la semana t*: e^(0.5t) = 9 ⇒ 0.5t = ln(9) ⇒ t* = 2·ln(9) ≈ 2(2.1972) ≈ 4.39 semanas.',
            'Calculamos la velocidad pico: P\'(t*) = r·(K/4) = 0.5 × (100/4) = 0.5 × 25 = 12.5 %/semana.'
          ],
          answer: 'P = 50 % en t* = 2·ln(9) ≈ 4.39 semanas, con tasa máxima de 12.5 %/semana'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Suponer por intuición que el óptimo de un rectángulo de 3 lados sigue siendo un cuadrado (80 m × 80 m).',
          correction:
            'Un cuadrado de 80 × 80 m rinde solo 6,400 m², perdiendo 800 m² respecto al rectángulo óptimo 60 × 120 m (7,200 m²) que demuestra la derivada.'
        },
        {
          mistake: 'Intentar derivar la función objetivo F(x, y) antes de sustituir la ecuación de restricción.',
          correction:
            'En Cálculo I de una variable debes usar la restricción primero para expresar la función objetivo únicamente en términos de x (o r) antes de derivar.'
        }
      ],
      agronomyConnection:
        'Prepara directamente para Cálculo II (integración de caudales y áreas), Hidráulica Agrícola, Manejo Integrado de Plagas (curvas logísticas epidémicas) y Evaluación de Proyectos.',
      masteryChecklist: [
        'Planteo función objetivo y ecuación de restricción para reducir problemas de campo a una sola variable.',
        'Optimizo dimensiones de cercos y reservorios cilíndricos confirmando máximos o mínimos con la 2.ª derivada.',
        'Determino capacidad de carga, punto de inflexión (P = K/2) y velocidad pico en modelos logísticos.'
      ],
      practiceChecks: [
        {
          id: 'calc1-m8-c1',
          question:
            'Con 160 m de malla se cerca un vivero rectangular apoyado contra un muro existente (solo 3 lados: 2x + y = 160). ¿Cuál es el área máxima posible?',
          options: ['1,600 m²', '2,400 m²', '3,200 m²', '6,400 m²'],
          correctIndex: 2,
          explanation:
            'A(x) = x(160 − 2x) = 160x − 2x² ⇒ A\'(x) = 160 − 4x = 0 ⇒ x = 40 m, y = 80 m. El área máxima es 40 × 80 = 3,200 m².'
        },
        {
          id: 'calc1-m8-c2',
          question:
            'En un modelo logístico P(t) = K ÷ (1 + A·e^(−rt)), ¿en qué nivel P ocurre el punto de inflexión donde la velocidad de crecimiento o avance epidémico es máxima?',
          options: [
            'Cuando P = K (en el techo máximo)',
            'Cuando P = K/2 (a la mitad de la capacidad de carga)',
            'Cuando P = 0 (al inicio exacto del ciclo)',
            'Cuando P = K/4 (al primer cuarto de la capacidad)'
          ],
          correctIndex: 1,
          explanation:
            'En toda curva logística, P\'\'(t) = 0 ocurre exactamente en P = K/2, punto donde P\'(t) alcanza su valor máximo rK/4.'
        }
      ]
    }
  ],
  approvalExam: [
    {
      id: 'ex-calc1-1',
      question:
        'La altura de un cultivo sigue H(t) = t² + 4t (en cm, con t en semanas). ¿Cuál es la tasa de cambio promedio entre t = 1 y t = 5 semanas?',
      options: ['8 cm/semana', '10 cm/semana', '12 cm/semana', '40 cm/semana'],
      correctIndex: 1,
      explanation: 'H(1) = 1 + 4 = 5 cm y H(5) = 25 + 20 = 45 cm. Luego ΔH/Δt = (45 − 5) ÷ (5 − 1) = 40 ÷ 4 = 10 cm/semana.',
      courseName: 'Cálculo I'
    },
    {
      id: 'ex-calc1-2',
      question: 'Calcula el valor exacto del límite lim(x→3) (x² − 9) ÷ (x − 3):',
      options: ['0', '3', '9', '6'],
      correctIndex: 3,
      explanation: 'Factorizando el numerador: (x − 3)(x + 3) ÷ (x − 3) = x + 3. Al evaluar en x = 3 resulta 3 + 3 = 6.',
      courseName: 'Cálculo I'
    },
    {
      id: 'ex-calc1-3',
      question: '¿Cuál es la pendiente de la recta tangente a la curva f(x) = 2x² − 5x + 3 en x = 4?',
      options: ['11', '15', '16', '3'],
      correctIndex: 0,
      explanation: 'La derivada es f\'(x) = 4x − 5; evaluando en x = 4 se obtiene m = 4(4) − 5 = 11.',
      courseName: 'Cálculo I'
    },
    {
      id: 'ex-calc1-4',
      question: '¿Cuál es la primera derivada de la función polinomial f(x) = 4x³ − 3x² + 8x − 12?',
      options: ['12x² − 3x + 8', '4x² − 6x + 8', '12x² − 6x + 8', '12x³ − 6x² + 8'],
      correctIndex: 2,
      explanation: 'Aplicando la regla de la potencia y constante término a término: 12x² − 6x + 8 − 0 = 12x² − 6x + 8.',
      courseName: 'Cálculo I'
    },
    {
      id: 'ex-calc1-5',
      question: 'Aplicando la regla de la cadena a f(x) = e^(4x), ¿cuál es la expresión correcta de f\'(x)?',
      options: ['e^(4x)', '4x·e^(4x−1)', '(1/4)·e^(4x)', '4·e^(4x)'],
      correctIndex: 3,
      explanation: 'Por la regla d/dx(eᵘ) = eᵘ·u\', con u = 4x y u\' = 4 se obtiene f\'(x) = 4·e^(4x).',
      courseName: 'Cálculo I'
    },
    {
      id: 'ex-calc1-6',
      question: 'Si f(x) = 3x⁴ − 2x³ + 5x, ¿cuál es su segunda derivada f\'\'(x)?',
      options: ['12x³ − 6x² + 5', '36x² − 12x', '36x² − 6x', '12x² − 12x'],
      correctIndex: 1,
      explanation: 'Primero f\'(x) = 12x³ − 6x² + 5; derivando una segunda vez resulta f\'\'(x) = 36x² − 12x.',
      courseName: 'Cálculo I'
    },
    {
      id: 'ex-calc1-7',
      question:
        'En la curva de respuesta Y(x) = 30 + 0.80x − 0.0025x² (Y en qq/ha, x en kg N/ha), ¿qué dosis x* maximiza el rendimiento físico?',
      options: ['160 kg N/ha', '320 kg N/ha', '80 kg N/ha', '200 kg N/ha'],
      correctIndex: 0,
      explanation: 'Y\'(x) = 0.80 − 0.005x = 0 ⇒ x* = 0.80 ÷ 0.005 = 160 kg N/ha, confirmado como máximo pues Y\'\' = −0.005 < 0.',
      courseName: 'Cálculo I'
    },
    {
      id: 'ex-calc1-8',
      question:
        'Un depósito cilíndrico abierto (sin tapa) de volumen fijo V = 27π m³ minimiza su área total de lámina S = πr² + 2πrh cuando el radio r vale:',
      options: ['r = 9 m', 'r = 6 m', 'r = 3 m', 'r = 1.5 m'],
      correctIndex: 2,
      explanation:
        'De πr²h = 27π sale h = 27/r² y S(r) = πr² + 54π/r. Derivando S\'(r) = 2πr − 54π/r² = 0 ⇒ r³ = 27 ⇒ r = 3 m (con h = 3 m).',
      courseName: 'Cálculo I'
    }
  ]
};
