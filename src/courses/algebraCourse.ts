import type { DeepProgressiveCourse } from '../progressiveCourses';

export const ALGEBRA_SUPERIOR_COURSE: DeepProgressiveCourse = {
  courseName: 'Álgebra Superior',
  tagline:
    'Ruta universitaria completa en 8 módulos: desde los conjuntos numéricos y el lenguaje algebraico básico hasta sistemas matriciales, funciones cuadráticas y logaritmos aplicados al cálculo agrícola.',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [
    {
      id: 'alg-m1',
      number: 1,
      level: 'Desde Cero',
      readingTime: '18 min',
      accentHue: '#1f6b3e',
      title: 'Conjuntos Numéricos, Leyes de Signos y Jerarquía de Operaciones',
      subtitle: 'Los cimientos aritméticos que evitan el 80 % de los errores en exámenes universitarios.',
      objectives: [
        'Clasificar cualquier número real en natural, entero, racional o irracional y ubicarlo en la recta numérica.',
        'Operar con números positivos, negativos y fracciones aplicando con exactitud las leyes de los signos.',
        'Resolver expresiones combinadas con paréntesis, corchetes y potencias respetando la jerarquía de operaciones (PEMDAS).'
      ],
      fieldHook:
        'En una finca cafetalera de Sacatepéquez registras temperaturas nocturnas de −2 °C, dosis fraccionarias de 3/4 de saco por cuerda y porcentajes de humedad de 12.5 %. Sin dominar signos, fracciones y orden de operaciones, un solo cálculo equivocado puede quemar un cultivo o desperdiciar miles de quetzales en insumos.',
      keyTerms: [
        { term: 'Números Reales (ℝ)', definition: 'Conjunto completo de todos los números que pueden ubicarse en una recta continua: racionales (fracciones y decimales finitos/periódicos) e irracionales (como π o √2).' },
        { term: 'Valor Absoluto |x|', definition: 'Distancia de un número al cero en la recta numérica; siempre es mayor o igual que cero (por ejemplo, |−7| = 7).' },
        { term: 'Inverso Aditivo y Multiplicativo', definition: 'El inverso aditivo de a es −a (su suma da 0). El inverso multiplicativo o recíproco de a ≠ 0 es 1/a (su producto da 1).' },
        { term: 'Jerarquía (PEMDAS)', definition: 'Orden universal para evaluar operaciones: Paréntesis, Exponentes/Raíces, Multiplicación y División (de izquierda a derecha), y al final Suma y Resta.' }
      ],
      sections: [
        {
          heading: '1. ¿Cómo se organizan los números que usamos en ingeniería?',
          paragraphs: [
            'Antes de trabajar con letras y ecuaciones, el álgebra exige conocer el universo numérico donde viven las variables. Empezamos con los Números Naturales (ℕ = {1, 2, 3, ...}), que sirven para contar plantas, parcelas o jornales. Cuando incluimos el cero y los negativos obtenemos los Enteros (ℤ = {..., −3, −2, −1, 0, 1, 2, ...}), indispensables para expresar pérdidas económicas, descensos de temperatura o desniveles topográficos debajo de un punto de referencia.',
            'Sin embargo, la realidad rara vez es exacta en enteros: un caudal puede ser 3/4 L/s y una lámina de riego 4.25 mm. Ahí entran los Números Racionales (ℚ), definidos como todo número que puede escribirse como fracción a/b con b ≠ 0. Por último, existen magnitudes como la diagonal de un cuadrado de lado 1 (√2 ≈ 1.4142...) o la razón de la circunferencia (π ≈ 3.14159...) que tienen infinitos decimales no periódicos: son los Números Irracionales (𝕀). La unión ℚ ∪ 𝕀 forma los Números Reales (ℝ).'
          ],
          highlight: 'Regla clave: todo número natural es entero, todo entero es racional, y tanto racionales como irracionales forman los números reales (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ).'
        },
        {
          heading: '2. Leyes de los signos: suma/resta vs. multiplicación/división',
          paragraphs: [
            'La confusión más frecuente al iniciar la universidad es mezclar la regla de signos de la suma con la de la multiplicación. Son dos reglas distintas: al SUMAR números con el mismo signo, sumas sus magnitudes y conservas el signo (por ejemplo, −5 − 8 = −13). Al sumar números de signos opuestos, restas la magnitud menor de la mayor y conservas el signo del número con mayor valor absoluto (−9 + 4 = −5).',
            'En cambio, al MULTIPLICAR o DIVIDIR se aplica la regla de coincidencia: signos iguales siempre producen resultado positivo (+ · + = + y − · − = +), mientras que signos diferentes siempre producen resultado negativo (+ · − = − y − · + = −). Además, un signo menos delante de un paréntesis cambia el signo de cada término en su interior: −(a − b) = −a + b.'
          ]
        },
        {
          heading: '3. Jerarquía de operaciones y fracciones exactas',
          paragraphs: [
            'Si dos ingenieros evalúan 6 + 4 × 3 y uno obtiene 30 y el otro 18, solo el segundo tiene razón porque la multiplicación precede a la suma. Cuando hay varios signos de agrupación anidados —paréntesis ( ), corchetes [ ] y llaves { }— se resuelve siempre desde el interior hacia el exterior.',
            'En fracciones recuerda que para sumar o restar necesitas denominador común: a/b ± c/d = (ad ± bc)/(bd). Para multiplicar se opera en línea recta (a/b)(c/d) = ac/bd, y para dividir se multiplica por el recíproco de la segunda fracción: (a/b) ÷ (c/d) = (a/b)·(d/c).'
          ]
        },
        {
          heading: '4. Principios de resolución de problemas (Stewart, Redlin & Watson, 6.ª–8.ª ed.)',
          paragraphs: [
            'Siguiendo la metodología de "Precálculo: Matemáticas para el cálculo" (Stewart, Redlin & Watson, 6.ª, 7.ª y 8.ª edición, Cengage Learning), todo problema técnico se resuelve en 4 pasos sistemáticos: 1) Entender el problema: identificar qué se pide, qué datos existen y en qué unidades están; 2) Trazar un plan: dibujar un esquema de la parcela o tanque, definir variables claras y relacionarlas con una ecuación.',
            '3) Ejecutar el plan: resolver paso a paso conservando unidades consistentes; y 4) Mirar atrás y verificar: comprobar si la respuesta tiene sentido físico en campo (por ejemplo, una dosis negativa o 500 sacos por cuerda delatan un error de escala). Este hábito, avalado por la didáctica de Stewart y Polya, evita la mayoría de fallos en Física, Química y Cálculo.'
          ]
        }
      ],
      referenceTable: {
        title: 'Tabla resumen de conjuntos numéricos y propiedades de los reales',
        headers: ['Conjunto / Propiedad', 'Símbolo o Regla', 'Ejemplo numérico', 'Uso típico en agronomía'],
        rows: [
          ['Naturales', 'ℕ = {1, 2, 3, ...}', '4,500 plantas', 'Conteo de población por hectárea'],
          ['Enteros', 'ℤ = {..., −2, −1, 0, 1, 2...}', '−3 °C o −15 m', 'Heladas, balances de deuda y cotas'],
          ['Racionales', 'ℚ = {a/b : b ≠ 0}', '3/4, 0.25, −1.5', 'Fracciones de dosis, porcentajes y tasas'],
          ['Irracionales', '𝕀 (decimales infinitos)', 'π, √2, e', 'Áreas circulares de pivote y tasas continuas'],
          ['Propiedad Distributiva', 'a(b + c) = ab + ac', '5(2 + 3) = 10 + 15', 'Expandir costos o dosis compuestas']
        ]
      },
      formulas: [
        { label: 'Suma de fracciones', expression: 'a/b ± c/d = (a·d ± b·c) ÷ (b·d)', note: 'Con b ≠ 0 y d ≠ 0; simplifica siempre el resultado final.' },
        { label: 'División de fracciones', expression: '(a/b) ÷ (c/d) = (a·d) ÷ (b·c)', note: 'Equivale a multiplicar la primera fracción por el inverso de la segunda.' },
        { label: 'Propiedad distributiva', expression: 'a(b + c) = ab + ac   |   −(b − c) = −b + c', note: 'Indispensable para eliminar paréntesis sin errores de signo.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Evalúa respetando la jerarquía de operaciones: 18 − 3 × [4 + 2(5 − 8)] + 2²',
          steps: [
            'Resuelve primero el paréntesis interno: (5 − 8) = −3.',
            'Multiplica dentro del corchete antes de sumar: 2(−3) = −6, luego 4 + (−6) = −2.',
            'Evalúa la potencia: 2² = 4.',
            'Sustituye y realiza la multiplicación: 18 − 3(−2) + 4 = 18 + 6 + 4.',
            'Suma de izquierda a derecha: 18 + 6 + 4 = 28.'
          ],
          answer: '28'
        },
        {
          level: 'Intermedio',
          problem: 'Calcula y simplifica a su mínima expresión: (3/4 − 1/6) ÷ (5/8)',
          steps: [
            'Busca el mínimo común múltiplo de 4 y 6, que es 12: 3/4 = 9/12 y 1/6 = 2/12.',
            'Resta los numeradores: 9/12 − 2/12 = 7/12.',
            'Convierte la división en multiplicación por el recíproco: (7/12) × (8/5).',
            'Simplifica cruzado dividiendo 8 y 12 entre 4: (7/3) × (2/5) = 14/15.'
          ],
          answer: '14/15'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un tanque de fumigación de 200 L tiene 3/5 de su capacidad con agua. Se gastan 45 L en el lote A y se agregan 25 L más. ¿Qué fracción del tanque queda llena?',
          steps: [
            'Calcula los litros iniciales: (3/5) × 200 = 120 L.',
            'Aplica las variaciones con signos correctos: 120 − 45 + 25 = 100 L.',
            'Expresa como fracción del total: 100/200 = 1/2 del tanque.'
          ],
          answer: '100 L (equivalente a 1/2 o 50 % del tanque)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Calcular −3² como +9.',
          correction: 'Sin paréntesis, el exponente afecta SOLO al 3: −3² = −(3×3) = −9. En cambio (−3)² = (−3)(−3) = +9.'
        },
        {
          mistake: 'Sumar fracciones sumando numeradores y denominadores directamente (1/2 + 1/3 = 2/5).',
          correction: 'Nunca sumes denominadores. Convierte primero a común denominador: 3/6 + 2/6 = 5/6.'
        },
        {
          mistake: 'Olvidar cambiar el segundo signo en −(x − 5).',
          correction: 'El signo menos multiplica a TODOS los términos dentro del paréntesis: −(x − 5) = −x + 5.'
        }
      ],
      agronomyConnection:
        'Todo cálculo posterior en Edafología, Riego, Química y Economía Agrícola depende de operar fracciones, porcentajes, potencias y signos sin fallar en la calculadora.',
      masteryChecklist: [
        'Distingo sin dudar entre −4² = −16 y (−4)² = +16.',
        'Resuelvo operaciones combinadas con paréntesis, corchetes y fracciones en el orden exacto.',
        'Traduzco ganancias, pérdidas y proporciones de campo a números con signo y fracciones.'
      ],
      practiceChecks: [
        {
          id: 'alg-m1-c1',
          question: '¿Cuál es el valor exacto de 12 − 2 × (3 − 7) + (−2)²?',
          options: ['16', '24', '8', '44'],
          correctIndex: 1,
          explanation: 'Paréntesis: 3 − 7 = −4. Multiplicación: −2 × (−4) = +8. Potencia: (−2)² = +4. Suma: 12 + 8 + 4 = 24.'
        },
        {
          id: 'alg-m1-c2',
          question: 'Un agricultor aplica 2/3 de litro de bioestimulante por bomba y necesita preparar 9/4 bombas. ¿Cuántos litros totales usará?',
          options: ['1.5 litros (3/2 L)', '18/7 litros', '11/12 litros', '2.25 litros'],
          correctIndex: 0,
          explanation: 'Multiplicamos fracciones en línea: (2/3) × (9/4) = 18/12, que simplificado entre 6 da 3/2 = 1.5 litros.'
        }
      ]
    },
    {
      id: 'alg-m2',
      number: 2,
      level: 'Introducción',
      readingTime: '20 min',
      accentHue: '#236647',
      title: 'Lenguaje Algebraico, Términos Semejantes y Polinomios',
      subtitle: 'Cómo pasar de números fijos a variables generales y manipular polinomios con seguridad.',
      objectives: [
        'Traducir enunciados verbales de costos, áreas y mezclas a expresiones algebraicas precisas.',
        'Identificar coeficiente, parte literal, grado de un monomio y términos semejantes.',
        'Sumar, restar y multiplicar polinomios ordenados aplicando distributividad y leyes de exponentes.'
      ],
      fieldHook:
        'Cuando diseñas un plan de fertilización no calculas solo para una parcela de 2 manzanas; creas una fórmula general en función del área A y la dosis d para poder aplicarla a cualquier finca de Guatemala en segundos.',
      keyTerms: [
        { term: 'Variable e Incógnita', definition: 'Letra (x, y, A, n) que representa una cantidad que puede variar o cuyo valor buscamos determinar.' },
        { term: 'Término Algebraico (Monomio)', definition: 'Producto de un número (coeficiente) por una o más variables con exponentes enteros no negativos, por ejemplo −7x³y.' },
        { term: 'Términos Semejantes', definition: 'Términos que poseen EXACTAMENTE las mismas variables elevadas a los mismos exponentes; solo difieren en su coeficiente.' },
        { term: 'Polinomio de Grado n', definition: 'Suma finita de monomios cuyo grado es el mayor exponente de la variable (ej. 4x³ − 2x² + 5x − 1 tiene grado 3).' }
      ],
      sections: [
        {
          heading: '1. ¿Qué es el lenguaje algebraico y para qué sirve?',
          paragraphs: [
            'La aritmética responde casos particulares ("3 quintales × Q280 = Q840"). El álgebra eleva ese pensamiento a modelos universales: si cada quintal cuesta Q280 y compras x quintales con Q150 de flete fijo, el costo total es C(x) = 280x + 150. Esa pequeña expresión resume infinitos escenarios posibles.',
            'Dominar la traducción del español al lenguaje algebraico es esencial: "el doble de un número aumentado en 5" es 2x + 5; "el doble de la suma de un número y 5" es 2(x + 5); "el cuadrado de la diferencia de dos cantidades" es (a − b)². Nota cómo la coma o el orden de las palabras cambian los paréntesis.'
          ],
          highlight: 'Atención: "la suma de los cuadrados" es a² + b², mientras que "el cuadrado de la suma" es (a + b)². ¡Son expresiones diferentes!'
        },
        {
          heading: '2. Reducción de términos semejantes',
          paragraphs: [
            'Solo puedes sumar o restar términos que representen exactamente la misma "especie algebraica". Por ejemplo, 5x² y −2x² son semejantes y se reducen a 3x², igual que sumar 5 sacos de urea menos 2 sacos de urea. En cambio, 5x² y 5x NO son semejantes porque sus exponentes difieren (x² representa un área y x una longitud).',
            'Para restar un polinomio completo de otro, cambia el signo de cada término del polinomio que resta (el sustraendo) y luego agrupa términos semejantes ordenándolos de mayor a menor exponente (forma estándar).'
          ]
        },
        {
          heading: '3. Multiplicación de polinomios y división básica',
          paragraphs: [
            'Para multiplicar dos polinomios aplica la propiedad distributiva: cada término del primer polinomio multiplica a cada término del segundo. Al multiplicar dos monomios multiplicas los coeficientes numéricos y sumas los exponentes de las bases iguales: (3x²)(−4x³) = −12x⁵.',
            'Si divides un polinomio entre un monomio, divide CADA término del numerador por el monomio del denominador por separado: (6x⁴ − 9x² + 3x) ÷ (3x) = 2x³ − 3x + 1.'
          ]
        }
      ],
      referenceTable: {
        title: 'Diccionario rápido de traducción al lenguaje algebraico',
        headers: ['Frase en español', 'Expresión algebraica', 'Ejemplo si x = 4'],
        rows: [
          ['El triple de un número menos 7', '3x − 7', '3(4) − 7 = 5'],
          ['El triple de la diferencia de un número y 7', '3(x − 7)', '3(−3) = −9'],
          ['Un número aumentado en un 15 %', 'x + 0.15x = 1.15x', '1.15(4) = 4.6'],
          ['La mitad del cuadrado de un número', 'x² / 2', '16 / 2 = 8'],
          ['Dos números pares consecutivos', '2n y 2n + 2', 'Si n = 4: 8 y 10']
        ]
      },
      formulas: [
        { label: 'Reducción de semejantes', expression: 'a·xⁿ + b·xⁿ = (a + b)·xⁿ', note: 'La parte literal y el exponente permanecen idénticos.' },
        { label: 'Producto de binomios', expression: '(a + b)(c + d) = ac + ad + bc + bd', note: 'Cada término del primero multiplica a todos los del segundo.' },
        { label: 'Grado de un producto', expression: 'grado(P · Q) = grado(P) + grado(Q)', note: 'Un polinomio grado 2 por uno grado 3 produce uno de grado 5.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Resta el polinomio Q(x) = 2x² − 5x + 8 del polinomio P(x) = 6x² + 3x − 4.',
          steps: [
            'Plantea P(x) − Q(x): (6x² + 3x − 4) − (2x² − 5x + 8).',
            'Distribuye el signo negativo en Q(x): 6x² + 3x − 4 − 2x² + 5x − 8.',
            'Agrupa términos semejantes: (6 − 2)x² + (3 + 5)x + (−4 − 8).',
            'Simplifica: 4x² + 8x − 12.'
          ],
          answer: '4x² + 8x − 12'
        },
        {
          level: 'Intermedio',
          problem: 'Multiplica y simplifica: (2x − 3)(x² + 4x − 1)',
          steps: [
            'Multiplica 2x por cada término del trinomio: 2x³ + 8x² − 2x.',
            'Multiplica −3 por cada término del trinomio: −3x² − 12x + 3.',
            'Suma ambos resultados agrupando semejantes: 2x³ + (8 − 3)x² + (−2 − 12)x + 3.',
            'Resultado ordenado: 2x³ + 5x² − 14x + 3.'
          ],
          answer: '2x³ + 5x² − 14x + 3'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un invernadero rectangular mide (2x + 5) metros de largo y (x + 3) metros de ancho. Halla el polinomio que expresa su área total y evalúalo para x = 10 m.',
          steps: [
            'Área = largo × ancho = (2x + 5)(x + 3).',
            'Expande: 2x(x) + 2x(3) + 5(x) + 5(3) = 2x² + 6x + 5x + 15 = 2x² + 11x + 15.',
            'Evalúa en x = 10: A(10) = 2(10)² + 11(10) + 15 = 200 + 110 + 15 = 325 m².'
          ],
          answer: 'A(x) = 2x² + 11x + 15; para x = 10 m el área es 325 m²'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Sumar exponentes al sumar términos semejantes: 3x² + 2x² = 5x⁴.',
          correction: 'Al sumar solo cambian los coeficientes: 3x² + 2x² = 5x². Los exponentes solo se suman al MULTIPLICAR.'
        },
        {
          mistake: 'Simplificar solo un término al dividir un polinomio: (4x + 6) / 2 = 2x + 6.',
          correction: 'El divisor 2 divide a TODOS los términos: 4x/2 + 6/2 = 2x + 3.'
        }
      ],
      agronomyConnection:
        'Modelar áreas de camas, presupuestos por hectárea y funciones polinómicas de rendimiento (como la respuesta cuadrática al nitrógeno) comienza con dominar polinomios.',
      masteryChecklist: [
        'Traduzco problemas escritos a expresiones algebraicas usando paréntesis correctamente.',
        'Identifico y reduzco términos semejantes sin alterar sus exponentes.',
        'Multiplico binomios y polinomios ordenando la respuesta en forma estándar.'
      ],
      practiceChecks: [
        {
          id: 'alg-m2-c1',
          question: '¿Cuál es el resultado simplificado de 3(2x² − x + 4) − 2(x² + 3x − 1)?',
          options: ['4x² − 9x + 14', '4x² + 3x + 10', '4x² − 9x + 10', '8x² − 9x + 14'],
          correctIndex: 0,
          explanation: '6x² − 3x + 12 − 2x² − 6x + 2 = (6−2)x² + (−3−6)x + (12+2) = 4x² − 9x + 14.'
        },
        {
          id: 'alg-m2-c2',
          question: 'Al multiplicar (x + 5)(2x − 3), ¿cuál es el coeficiente del término lineal (en x)?',
          options: ['2', '7', '−15', '13'],
          correctIndex: 1,
          explanation: '2x² − 3x + 10x − 15 = 2x² + 7x − 15. El coeficiente de x es +7.'
        }
      ]
    },
    {
      id: 'alg-m3',
      number: 3,
      level: 'Fundamentos',
      readingTime: '22 min',
      accentHue: '#2b5f6e',
      title: 'Leyes de Exponentes, Radicales y Notación Científica',
      subtitle: 'Domina potencias negativas, exponentes fraccionarios, racionalización y escalas de laboratorio.',
      objectives: [
        'Aplicar las 7 leyes de los exponentes para simplificar expresiones algebraicas complejas sin dejar exponentes negativos.',
        'Convertir entre radicales y exponentes racionales (ⁿ√aᵐ = aᵐ/ⁿ) y racionalizar denominadores.',
        'Operar con notación científica para expresar concentraciones químicas y poblaciones microbianas.'
      ],
      fieldHook:
        'Un gramo de suelo fértil alberga alrededor de 4.5 × 10⁸ bacterias, mientras que una solución de pH 6 tiene 1 × 10⁻⁶ mol/L de iones H⁺. Además, las fórmulas hidráulicas de Manning y Hazen-Williams usan exponentes fraccionarios como R^(2/3) y Q^(1.852).',
      keyTerms: [
        { term: 'Base y Exponente', definition: 'En aⁿ, "a" es la base que se multiplica repetidamente y "n" indica cuántas veces aparece como factor.' },
        { term: 'Exponente Negativo', definition: 'Indica recíproco, NO signo negativo: a⁻ⁿ = 1/aⁿ (con a ≠ 0). Mueve la base al otro lado de la fracción.' },
        { term: 'Exponente Fraccionario', definition: 'El denominador del exponente es el índice de la raíz y el numerador es la potencia: a^(m/n) = ⁿ√(aᵐ).' },
        { term: 'Notación Científica', definition: 'Escritura compacta a × 10ⁿ donde 1 ≤ |a| < 10 y n es un entero.' }
      ],
      sections: [
        {
          heading: '1. Las leyes fundamentales de los exponentes',
          paragraphs: [
            'Las leyes de los exponentes no son trucos de memoria: nacen de contar factores. Si multiplicas x³ · x² tienes (x·x·x)(x·x) = x⁵, por eso al multiplicar potencias de la MISMA base se suman los exponentes. Al dividir x⁵ ÷ x² se cancelan dos factores y quedan x³, por eso se restan.',
            'De ahí se deduce por qué a⁰ = 1 (para a ≠ 0): porque aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰, y cualquier número no nulo dividido entre sí mismo es 1. De forma similar, a⁻ⁿ = a⁰ ÷ aⁿ = 1/aⁿ. Cuando elevas un producto o cociente a una potencia, el exponente se distribuye a CADA factor: (ab)ⁿ = aⁿbⁿ.'
          ],
          highlight: 'Cuidado: el exponente se distribuye sobre MULTIPLICACIÓN y DIVISIÓN (ab)ⁿ = aⁿbⁿ, pero JAMÁS sobre sumas o restas: (a + b)² ≠ a² + b².'
        },
        {
          heading: '2. Radicales, simplificación y racionalización',
          paragraphs: [
            'Toda raíz puede reescribirse como potencia fraccionaria: √x = x^(1/2) y ∛(x²) = x^(2/3). Esto permite aplicar exactamente las mismas leyes de exponentes a los radicales. Para simplificar una raíz cuadrada como √72, busca el mayor cuadrado perfecto que la divide: √72 = √(36 × 2) = 6√2.',
            'Racionalizar el denominador consiste en eliminar raíces del denominador sin cambiar el valor de la fracción. Si tienes 5/√3, multiplicas arriba y abajo por √3 para obtener (5√3)/3. Si el denominador es un binomio como 1/(√5 − 2), multiplicas por su conjugado (√5 + 2) aprovechando la diferencia de cuadrados.'
          ]
        },
        {
          heading: '3. Notación científica en ciencias agrarias',
          paragraphs: [
            'En notación científica corremos el punto decimal hasta dejar exactamente un dígito distinto de cero a la izquierda. Si moviste el punto a la izquierda (número grande), el exponente de 10 es positivo: 340,000 = 3.4 × 10⁵. Si lo moviste a la derecha (número pequeño), el exponente es negativo: 0.00042 = 4.2 × 10⁻⁴.',
            'Para multiplicar en notación científica multiplica los coeficientes y suma los exponentes de 10; para dividir, divide coeficientes y resta los exponentes. Al final reajusta el coeficiente si quedó fuera del rango [1, 10).'
          ]
        }
      ],
      referenceTable: {
        title: 'Formulario completo de leyes de exponentes y radicales',
        headers: ['Ley', 'Fórmula', 'Ejemplo paso a paso'],
        rows: [
          ['Producto igual base', 'aᵐ · aⁿ = aᵐ⁺ⁿ', 'x⁴ · x³ = x⁷'],
          ['Cociente igual base', 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ', 'x⁶ ÷ x² = x⁴'],
          ['Potencia de potencia', '(aᵐ)ⁿ = aᵐ·ⁿ', '(y³)⁴ = y¹²'],
          ['Exponente cero', 'a⁰ = 1 (a ≠ 0)', '(5xy²)⁰ = 1'],
          ['Exponente negativo', 'a⁻ⁿ = 1/aⁿ ; (a/b)⁻ⁿ = (b/a)ⁿ', '(2/3)⁻² = (3/2)² = 9/4'],
          ['Raíz como potencia', 'ⁿ√(aᵐ) = a^(m/n)', '8^(2/3) = (∛8)² = 2² = 4']
        ]
      },
      formulas: [
        { label: 'Exponentes combinados', expression: '(aᵐ · bⁿ)ᵖ = aᵐᵖ · bⁿᵖ', note: 'Distribuye el exponente exterior a cada factor y también al coeficiente numérico.' },
        { label: 'Raíz de producto/cociente', expression: '√(ab) = √a · √b   |   √(a/b) = √a / √b', note: 'Válido para a ≥ 0 y b > 0.' },
        { label: 'Racionalización con conjugado', expression: '1/(√a − b) · (√a + b)/(√a + b) = (√a + b)/(a − b²)', note: 'Elimina la raíz del denominador usando diferencia de cuadrados.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Simplifica dejando solo exponentes positivos: (3x⁻²y³)² ÷ (9x⁻⁵y⁴)',
          steps: [
            'Eleva cada factor del numerador al cuadrado: 3² · x^(−2×2) · y^(3×2) = 9x⁻⁴y⁶.',
            'Divide coeficientes: 9 ÷ 9 = 1.',
            'Resta exponentes de bases iguales: x^(−4 − (−5)) = x^(−4 + 5) = x¹ = x;  y^(6 − 4) = y².'
          ],
          answer: 'xy²'
        },
        {
          level: 'Intermedio',
          problem: 'Simplifica y racionaliza: √50 + 2√18 − 6/√2',
          steps: [
            'Descompón cada raíz: √50 = √(25·2) = 5√2;  2√18 = 2√(9·2) = 2(3√2) = 6√2.',
            'Racionaliza 6/√2 multiplicando por √2/√2: (6√2)/2 = 3√2.',
            'Combina radicales semejantes: 5√2 + 6√2 − 3√2 = 8√2.'
          ],
          answer: '8√2'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un laboratorio reporta 2.4 × 10⁷ bacterias/g en compost. ¿Cuántas bacterias hay en un saco de 25 kg (2.5 × 10⁴ g)?',
          steps: [
            'Multiplica concentración por masa en gramos: (2.4 × 10⁷) × (2.5 × 10⁴).',
            'Multiplica coeficientes: 2.4 × 2.5 = 6.0.',
            'Suma exponentes de 10: 10^(7 + 4) = 10¹¹.'
          ],
          answer: '6.0 × 10¹¹ bacterias por saco'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Escribir √(a² + b²) = a + b.',
          correction: 'La raíz NO se reparte sobre sumas. Comprueba con números: √(9 + 16) = √25 = 5, mientras que 3 + 4 = 7.'
        },
        {
          mistake: 'Pensar que 2⁻³ = −8.',
          correction: 'El exponente negativo invierte la base: 2⁻³ = 1 / 2³ = 1/8 = 0.125 (positivo).'
        }
      ],
      agronomyConnection:
        'Indispensable para manejar diluciones en Microbiología Agrícola, molaridad y [H⁺] en Química, y la ecuación de Manning v = (1/n)·R^(2/3)·S^(1/2) en Hidráulica.',
      masteryChecklist: [
        'Simplifico fracciones con exponentes negativos y potencias de potencias sin errores.',
        'Transformo cualquier radical en exponente fraccionario y simplifico raíces no exactas.',
        'Multiplico y divido cantidades grandes y pequeñas en notación científica.'
      ],
      practiceChecks: [
        {
          id: 'alg-m3-c1',
          question: '¿Cuál es el valor numérico exacto de 27^(2/3)?',
          options: ['18', '9', '3', '81'],
          correctIndex: 1,
          explanation: 'El denominador 3 indica raíz cúbica (∛27 = 3) y el numerador 2 eleva al cuadrado: 3² = 9.'
        },
        {
          id: 'alg-m3-c2',
          question: '¿A qué equivale la expresión simplificada (2x³y⁻¹)³ ÷ (4x⁵y⁻⁴)?',
          options: ['2x⁴y', '2x⁴/y', '4x⁴y', '2x⁴y⁻⁷'],
          correctIndex: 0,
          explanation: 'Numerador: 8x⁹y⁻³. Al dividir entre 4x⁵y⁻⁴: (8/4)·x^(9−5)·y^(−3−(−4)) = 2x⁴y¹ = 2x⁴y.'
        }
      ]
    },
    {
      id: 'alg-m4',
      number: 4,
      level: 'Intermedio',
      readingTime: '24 min',
      accentHue: '#5c4b23',
      title: 'Productos Notables, Factorización Completa y Fracciones Algebraicas',
      subtitle: 'La habilidad más importante del álgebra para despejar ecuaciones y dominar Cálculo I.',
      objectives: [
        'Desarrollar de memoria los productos notables clave (binomio al cuadrado, conjugados y binomio al cubo).',
        'Aplicar la estrategia ordenada de 4 pasos para factorizar cualquier polinomio universitario.',
        'Simplificar, multiplicar y sumar fracciones algebraicas restringiendo los valores que anulan el denominador.'
      ],
      fieldHook:
        'En Cálculo I (2.º Semestre) te enfrentarás a límites con forma 0/0 como (x² − 9)/(x − 3) para hallar tasas instantáneas de crecimiento vegetal. Sin factorizar al instante, el límite parece imposible; al factorizar se resuelve en 5 segundos.',
      keyTerms: [
        { term: 'Producto Notable', definition: 'Multiplicación algebraica frecuente cuyo resultado sigue un patrón fijo que puede escribirse directamente sin multiplicar término por término.' },
        { term: 'Factorizar', definition: 'Expresar una suma o resta de términos como un producto de factores más simples (proceso inverso a desarrollar).' },
        { term: 'Factor Común', definition: 'Máximo divisor numérico y de variables con menor exponente compartido por todos los términos del polinomio.' },
        { term: 'Expresión Racional', definition: 'Cociente P(x)/Q(x) de dos polinomios, válido únicamente para valores donde Q(x) ≠ 0.' }
      ],
      sections: [
        {
          heading: '1. Productos notables: patrones que debes reconocer al instante',
          paragraphs: [
            'Cuando elevas un binomio al cuadrado (a + b)², el error clásico es olvidar el doble producto del medio. Geométricamente, un cuadrado de lado (a + b) contiene un cuadrado a², otro b² y DOS rectángulos ab; por eso (a + b)² = a² + 2ab + b².',
            'El segundo patrón estrella es el producto de binomios conjugados (a + b)(a − b) = a² − b², donde los términos cruzados +ab y −ab se cancelan exactamente. También conviene dominar el binomio al cubo: (a ± b)³ = a³ ± 3a²b + 3ab² ± b³.'
          ]
        },
        {
          heading: '2. Estrategia maestra de 4 pasos para factorizar sin trabarte',
          paragraphs: [
            'Muchos estudiantes dudan qué caso de factorización usar. Sigue SIEMPRE esta ruta ordenada: Paso 1) Extrae primero el Factor Común (si existe). Paso 2) Cuenta cuántos términos quedaron dentro del paréntesis.',
            'Si tiene 2 términos: verifica si es Diferencia de Cuadrados (a² − b² = (a+b)(a−b)) o Suma/Diferencia de Cubos (a³ ± b³ = (a ± b)(a² ∓ ab + b²)). Si tiene 3 términos: verifica si es Trinomio Cuadrado Perfecto, trinomio x² + bx + c (busca dos números que sumen b y multipliquen c) o trinomio ax² + bx + c (método de agrupación o tijera). Si tiene 4 términos: aplica Factorización por Agrupación.'
          ],
          highlight: 'Regla de oro: NUNCA saltes el Paso 1 (Factor Común). Por ejemplo, 2x² − 18 no parece diferencia de cuadrados hasta que sacas el 2: 2(x² − 9) = 2(x + 3)(x − 3).'
        },
        {
          heading: '3. Simplificación y operaciones con fracciones algebraicas',
          paragraphs: [
            'En una fracción algebraica SOLO puedes cancelar FACTORES que estén multiplicando a todo el numerador y a todo el denominador; jamás canceles términos que estén sumando o restando. Por eso el primer paso para simplificar cualquier fracción racional es factorizar completamente arriba y abajo.',
            'Por ejemplo, en (x² − 4)/(x² − 5x + 6) factorizas como (x − 2)(x + 2) / [(x − 2)(x − 3)] y entonces sí cancelas el factor común (x − 2), obteniendo (x + 2)/(x − 3) para x ≠ 2 y x ≠ 3.'
          ]
        },
        {
          heading: '4. División sintética y ceros racionales de polinomios (Stewart, Cap. 3)',
          paragraphs: [
            'Para factorizar polinomios de grado 3 o superior —como los que aparecen en curvas de volumen o en fracciones parciales de Cálculo— Stewart, Redlin & Watson (6.ª–8.ª ed.) destacan tres herramientas clave: 1) Teorema del Residuo: el residuo de dividir P(x) entre (x − c) es exactamente P(c); 2) Teorema del Factor: (x − c) es factor de P(x) si y solo si P(c) = 0.',
            '3) División sintética y ceros racionales (±p/q, donde p divide al término independiente y q al coeficiente principal): permiten probar candidatos rápidos y reducir un polinomio cúbico a uno cuadrático en segundos, asegurando base sólida para asíntotas y límites indeterminados 0/0.'
          ]
        }
      ],
      referenceTable: {
        title: 'Guía de decisión rápida de los 6 casos de factorización',
        headers: ['N.º de términos', 'Nombre del caso', 'Forma', 'Resultado factorizado'],
        rows: [
          ['Cualquiera', 'Factor Común (siempre 1.º)', 'ab + ac', 'a(b + c)'],
          ['2 términos', 'Diferencia de Cuadrados', 'a² − b²', '(a + b)(a − b)'],
          ['2 términos', 'Suma / Diferencia de Cubos', 'a³ ± b³', '(a ± b)(a² ∓ ab + b²)'],
          ['3 términos', 'Trinomio Cuadrado Perfecto', 'a² ± 2ab + b²', '(a ± b)²'],
          ['3 términos', 'Trinomio simple (a = 1)', 'x² + (p+q)x + pq', '(x + p)(x + q)'],
          ['4 términos', 'Agrupación de términos', 'ax + ay + bx + by', '(a + b)(x + y)']
        ]
      },
      formulas: [
        { label: 'Binomio al cuadrado', expression: '(a ± b)² = a² ± 2ab + b²', note: 'Nunca omitas el término central ±2ab.' },
        { label: 'Diferencia de cuadrados', expression: 'a² − b² = (a + b)(a − b)', note: 'Nota: la suma de cuadrados a² + b² NO se factoriza en los reales.' },
        { label: 'Trinomio ax² + bx + c', expression: 'Busca m, n tales que m·n = a·c  y  m + n = b', note: 'Divide el término central bx en mx + nx y factoriza por agrupación.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Factoriza completamente: 6x³ − 24x',
          steps: [
            'Paso 1 (Factor común): ambos términos comparten 6x ⇒ 6x(x² − 4).',
            'Paso 2 (2 términos): x² − 4 es una diferencia de cuadrados (x² − 2²).',
            'Factoriza: 6x(x + 2)(x − 2).'
          ],
          answer: '6x(x + 2)(x − 2)'
        },
        {
          level: 'Intermedio',
          problem: 'Factoriza el trinomio con a ≠ 1:  3x² + 11x + 6',
          steps: [
            'Multiplica a·c = 3 × 6 = 18.',
            'Busca dos números que multipliquen 18 y sumen b = 11: son 9 y 2.',
            'Reescribe el término central: 3x² + 9x + 2x + 6.',
            'Agrupa de dos en dos: 3x(x + 3) + 2(x + 3) = (3x + 2)(x + 3).'
          ],
          answer: '(3x + 2)(x + 3)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Simplifica la razón de rendimiento neto sobre área efectiva: (x² − 9) ÷ (x² + x − 12)',
          steps: [
            'Factoriza el numerador (diferencia de cuadrados): (x − 3)(x + 3).',
            'Factoriza el denominador (dos números que sumen +1 y multipliquen −12 son +4 y −3): (x + 4)(x − 3).',
            'Cancela el factor común (x − 3) con restricción x ≠ 3, x ≠ −4.'
          ],
          answer: '(x + 3) ÷ (x + 4)   (con x ≠ 3, −4)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Cancelar sumandos en (x + 4)/x y escribir 4.',
          correction: '¡Prohibido! Solo se cancelan factores multiplicativos. (x + 4)/x = 1 + 4/x.'
        },
        {
          mistake: 'Intentar factorizar x² + 16 como (x + 4)(x + 4).',
          correction: '(x + 4)² da x² + 8x + 16, NO x² + 16. Una suma de cuadrados es irreducible en ℝ.'
        }
      ],
      agronomyConnection:
        'Factorizar agiliza la simplificación de fórmulas de física, hidráulica y economía, y es requisito indispensable para aprobar Cálculo I en el siguiente semestre.',
      masteryChecklist: [
        'Extraigo siempre el factor común antes de intentar otro caso.',
        'Factorizo diferencias de cuadrados y trinomios x² + bx + c y ax² + bx + c con rapidez.',
        'Simplifico fracciones algebraicas factorizando primero y nunca cancelando sumandos.'
      ],
      practiceChecks: [
        {
          id: 'alg-m4-c1',
          question: '¿Cuál es la factorización completa de 4x² − 36?',
          options: ['(2x − 6)²', '4(x + 3)(x − 3)', '4(x − 9)(x + 1)', '(4x − 6)(x + 6)'],
          correctIndex: 1,
          explanation: 'Primero factor común 4: 4(x² − 9). Luego diferencia de cuadrados: 4(x + 3)(x − 3).'
        },
        {
          id: 'alg-m4-c2',
          question: 'Al simplificar (x² − 5x + 6) ÷ (x² − 4), ¿qué expresión resulta?',
          options: ['(x − 3) / (x + 2)', '(x + 3) / (x + 2)', '(x − 3) / (x − 2)', '−5x + 6 / −4'],
          correctIndex: 0,
          explanation: 'Numerador: (x − 2)(x − 3). Denominador: (x − 2)(x + 2). Al cancelar (x − 2) queda (x − 3)/(x + 2).'
        }
      ]
    },
    {
      id: 'alg-m5',
      number: 5,
      level: 'Aplicado',
      readingTime: '20 min',
      accentHue: '#285478',
      title: 'Ecuaciones Lineales, Despeje de Fórmulas y Desigualdades',
      subtitle: 'Cómo despejar cualquier variable física o agronómica y resolver intervalos de operación segura.',
      objectives: [
        'Resolver ecuaciones lineales con paréntesis y fracciones verificando siempre la solución.',
        'Despejar una variable objetivo en fórmulas científicas reales (riego, fertilización, física y economía).',
        'Resolver inecuaciones lineales y expresar su conjunto solución en notación de intervalo y recta real.'
      ],
      fieldHook:
        'Un técnico de riego conoce la ecuación Q = A · v (caudal = área × velocidad) o la dilución C₁V₁ = C₂V₂, y necesita despejar el diámetro de tubería o el volumen de solución madre. A la vez, el pH del suelo para papa debe mantenerse en el intervalo 5.2 ≤ pH ≤ 6.0.',
      keyTerms: [
        { term: 'Ecuación Lineal', definition: 'Igualdad de primer grado de la forma ax + b = c (a ≠ 0), con una única solución real.' },
        { term: 'Despeje de Variable', definition: 'Aislar una letra específica aplicando operaciones inversas en ambos lados de la igualdad.' },
        { term: 'Desigualdad (Inecuación)', definition: 'Relación de orden (<, ≤, >, ≥) cuya solución suele ser un conjunto infinito de números llamado intervalo.' },
        { term: 'Intervalo Cerrado vs. Abierto', definition: '[a, b] incluye los extremos (≤, ≥); (a, b) excluye los extremos (<, >).' }
      ],
      sections: [
        {
          heading: '1. La ecuación como balanza y resolución con fracciones',
          paragraphs: [
            'Una ecuación es una balanza perfectamente equilibrada: cualquier operación que hagas al lado izquierdo debes hacerla idéntica al lado derecho. Para resolver una ecuación lineal con paréntesis y fracciones, el método más limpio es: 1) Multiplica TODA la ecuación por el mínimo común múltiplo (MCM) de los denominadores para eliminar fracciones desde el primer paso; 2) Expande paréntesis; 3) Reúne los términos con x en un lado y las constantes en el otro; 4) Divide entre el coeficiente de x.',
            'Siempre comprueba sustituyendo tu respuesta en la ecuación original: una verificación de 10 segundos te garantiza el 100 % de seguridad en el examen.'
          ]
        },
        {
          heading: '2. Despeje profesional de fórmulas de ingeniería',
          paragraphs: [
            'Despejar una variable en una fórmula con muchas letras (ecuación literal) sigue exactamente las mismas reglas que una ecuación con números: deshaz las operaciones en orden inverso a la jerarquía PEMDAS. Primero suma/resta términos sueltos, luego multiplica/divide factores que envuelven a tu incógnita, y por último elimina potencias o raíces.',
            'Si la variable que quieres despejar aparece en DOS términos (por ejemplo ax + c = bx + d), júntalos del mismo lado (ax − bx = d − c), saca factor común x(a − b) = d − c, y divide: x = (d − c)/(a − b).'
          ]
        },
        {
          heading: '3. Desigualdades e intervalos de tolerancia',
          paragraphs: [
            'Las desigualdades lineales se resuelven casi igual que las ecuaciones, con UNA regla de oro que jamás puedes olvidar: si multiplicas o divides ambos lados por un número NEGATIVO, el símbolo de desigualdad SE INVIERTE (< pasa a >, ≤ pasa a ≥).',
            'En desigualdades dobles como 5.5 ≤ 2x − 1 ≤ 7.5, realizas la misma operación simultáneamente en las tres partes (izquierda, centro y derecha) hasta dejar sola la x en el centro.'
          ],
          highlight: 'Regla de oro de desigualdades: Si −3x ≤ 12, al dividir entre −3 el signo gira ⇒ x ≥ −4. En notación de intervalo: [−4, +∞).'
        },
        {
          heading: '4. Desigualdades con valor absoluto y rectas en el plano (Stewart, Cap. 1)',
          paragraphs: [
            'En tolerancias de calidad agrícola o calibración de sensores aparece el valor absoluto: |x − c| ≤ δ significa que la distancia entre x y el valor ideal c es como máximo δ, lo que equivale exactamente al intervalo cerrado c − δ ≤ x ≤ c + δ. Por el contrario, |x − c| > δ indica que x está fuera de rango (x < c − δ o x > c + δ).',
            'En geometría de coordenadas, una recta que pasa por (x₁, y₁) con pendiente m = (y₂ − y₁)/(x₂ − x₁) se escribe en forma punto-pendiente como y − y₁ = m(x − x₁). Esta forma permite construir modelos lineales directos a partir de dos mediciones reales de campo (por ejemplo, altura de planta en dos fechas o costo de flete según distancia).'
          ]
        },
        {
          heading: '5. Modelado de variación directa, inversa y conjunta (puente a Física y Riego)',
          paragraphs: [
            'Las ediciones 6.ª, 7.ª y 8.ª de Stewart ("Enfoque sobre modelado", Cap. 1.12) muestran cómo traducir leyes físicas reales en ecuaciones proporcionales: 1) Variación directa (y = k·x): a mayor área sembrada, mayor cantidad de semilla requerida; 2) Variación inversa (y = k ÷ x): a mayor diámetro o número de aspersores para un mismo caudal fijo, menor velocidad o tiempo de llenado.',
            '3) Variación conjunta (y = k·x·z): la fuerza de arrastre, la potencia hidráulica o la presión hidrostática P = ρ·g·h crecen proporcionalmente con el producto de varias magnitudes. Identificar la constante k con un dato medido en campo te permite predecir escenarios nuevos en Física I, Hidráulica y Fertilización.'
          ]
        }
      ],
      referenceTable: {
        title: 'Notación de desigualdades e intervalos reales',
        headers: ['Desigualdad', 'Intervalo', 'Interpretación', 'Ejemplo agrícola'],
        rows: [
          ['x > a', '(a, +∞)', 'Estrictamente mayor que a', 'Pendiente > 15 % exige terrazas'],
          ['x ≤ b', '(−∞, b]', 'Menor o igual que b', 'Salinidad CE ≤ 2.0 dS/m'],
          ['a ≤ x ≤ b', '[a, b]', 'Entre a y b (incluidos)', 'Rango óptimo de pH: [5.5, 6.5]'],
          ['a < x < b', '(a, b)', 'Entre a y b (excluidos)', 'Temperatura ideal: (18 °C, 24 °C)']
        ]
      },
      formulas: [
        { label: 'Ecuación lineal general', expression: 'ax + b = c   ⇒   x = (c − b) ÷ a', note: 'Válido para todo a ≠ 0.' },
        { label: 'Dilución de soluciones', expression: 'C₁ · V₁ = C₂ · V₂   ⇒   V₁ = (C₂ · V₂) ÷ C₁', note: 'Despeje clave en fertirriego y laboratorio de suelos.' },
        { label: 'Inversión de desigualdad', expression: 'Si −a·x < b (a > 0)  ⇒  x > −b/a', note: 'Siempre cambia el sentido al multiplicar/dividir por un negativo.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Resuelve la ecuación con fracciones: (x + 2)/3 − (x − 1)/4 = 2',
          steps: [
            'El MCM de 3 y 4 es 12. Multiplica toda la ecuación por 12:',
            '4(x + 2) − 3(x − 1) = 24.',
            'Expande cuidando los signos: 4x + 8 − 3x + 3 = 24.',
            'Reduce términos semejantes: x + 11 = 24 ⇒ x = 13.',
            'Comprobación: (15)/3 − (12)/4 = 5 − 3 = 2 ✓.'
          ],
          answer: 'x = 13'
        },
        {
          level: 'Intermedio',
          problem: 'Resuelve la desigualdad y escríbela como intervalo: 5 − 2(x + 1) ≥ 11',
          steps: [
            'Expande el paréntesis: 5 − 2x − 2 ≥ 11 ⇒ 3 − 2x ≥ 11.',
            'Resta 3 en ambos lados: −2x ≥ 8.',
            'Divide entre −2 e INVIERTE la desigualdad: x ≤ −4.'
          ],
          answer: 'x ≤ −4  ó  (−∞, −4]'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'El costo de producir tomate en invernadero es C(x) = 18,000 + 45x quetzales (donde x son cajas vendidas). Si cada caja se vende a Q105, ¿cuántas cajas mínimas debes vender para obtener al menos Q12,000 de ganancia?',
          steps: [
            'Utilidad = Ingreso − Costo: U(x) = 105x − (18,000 + 45x) = 60x − 18,000.',
            'Plantea la condición de ganancia mínima: 60x − 18,000 ≥ 12,000.',
            'Suma 18,000: 60x ≥ 30,000 ⇒ x ≥ 500 cajas.'
          ],
          answer: 'Al menos 500 cajas de tomate ([500, +∞))'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Olvidar invertir el signo de la desigualdad al dividir entre un coeficiente negativo.',
          correction: 'Siempre revisa el signo del divisor. Si divides por −5, el signo < cambia inmediatamente a >.'
        },
        {
          mistake: 'Multiplicar solo las fracciones por el MCM y olvidar multiplicar los términos enteros (como el 2 del lado derecho).',
          correction: 'El MCM debe multiplicar a CADA término de ambos lados de la ecuación.'
        }
      ],
      agronomyConnection:
        'Resuelve puntos de equilibrio financiero en finca, diluciones químicas C₁V₁ = C₂V₂, dosis mínimas/máximas de plaguicidas y despeje de caudales en riego.',
      masteryChecklist: [
        'Elimino denominadores multiplicando toda la ecuación por el MCM.',
        'Despejo cualquier variable en una fórmula científica sin perder el orden inverso.',
        'Resuelvo desigualdades lineales aplicando la regla de inversión con signos negativos.'
      ],
      practiceChecks: [
        {
          id: 'alg-m5-c1',
          question: '¿Cuál es el conjunto solución de 7 − 3x < 22?',
          options: ['x < −5', 'x > −5', 'x > 5', 'x < 5'],
          correctIndex: 1,
          explanation: 'Restando 7 queda −3x < 15. Al dividir entre −3 invertimos el signo: x > −5.'
        },
        {
          id: 'alg-m5-c2',
          question: 'De la fórmula de capacidad efectiva de campo Ce = (V · A · Ef) / 10, ¿cómo queda despejado el ancho de trabajo A?',
          options: ['A = (10 · Ce) / (V · Ef)', 'A = (Ce · V · Ef) / 10', 'A = 10 / (Ce · V · Ef)', 'A = Ce − 10·V·Ef'],
          correctIndex: 0,
          explanation: 'Multiplicamos ambos lados por 10 (10·Ce = V·A·Ef) y dividimos entre (V·Ef): A = (10·Ce)/(V·Ef).'
        }
      ]
    },
    {
      id: 'alg-m6',
      number: 6,
      level: 'Avanzado',
      readingTime: '22 min',
      accentHue: '#7a4520',
      title: 'Ecuaciones Cuadráticas, Discriminante y Optimización de Campo',
      subtitle: 'Domina los 3 métodos de resolución cuadrática y maximiza áreas o rendimientos parabólicos.',
      objectives: [
        'Resolver cualquier ecuación ax² + bx + c = 0 por factorización, completación de cuadrados o Fórmula General.',
        'Interpretar el discriminante Δ = b² − 4ac para predecir el número y tipo de soluciones reales.',
        'Modelar y resolver problemas aplicados de áreas rectangulares, cercados y curvas de respuesta agrícola.'
      ],
      fieldHook:
        'La respuesta del maíz a la fertilización nitrogenada sigue una parábola Y(x) = a + bx − cx²: al principio el rendimiento sube rápido, alcanza un máximo en el vértice y si sobredosificas cae por toxicidad salina. Las cuadráticas describen esa realidad exacta.',
      keyTerms: [
        { term: 'Ecuación Cuadrática', definition: 'Ecuación polinómica de segundo grado en forma estándar ax² + bx + c = 0, con a ≠ 0.' },
        { term: 'Discriminante (Δ)', definition: 'Expresión Δ = b² − 4ac dentro de la raíz de la fórmula general; decide cuántas raíces reales existen.' },
        { term: 'Completación de Cuadrados', definition: 'Técnica que transforma x² + bx en un trinomio cuadrado perfecto sumando (b/2)².' },
        { term: 'Vértice de la Parábola', definition: 'Punto máximo (si a < 0) o mínimo (si a > 0) de y = ax² + bx + c, ubicado en x_v = −b/(2a).' }
      ],
      sections: [
        {
          heading: '1. Los tres caminos para resolver ax² + bx + c = 0',
          paragraphs: [
            'Antes de aplicar cualquier método, lleva TODOS los términos a un lado para igualar a cero (forma estándar ax² + bx + c = 0). Si el polinomio se factoriza rápido —por ejemplo x² − 7x + 12 = (x − 3)(x − 4) = 0— usa la Propiedad del Producto Cero: si A·B = 0, entonces A = 0 o B = 0, dando x = 3 y x = 4 en segundos.',
            'Cuando el trinomio no factoriza con enteros, la Fórmula General x = (−b ± √(b² − 4ac)) / (2a) resuelve el 100 % de los casos. Y la Completación de Cuadrados es especialmente útil para encontrar el vértice exacto de una parábola y deducir fórmulas en Cálculo II.'
          ]
        },
        {
          heading: '2. El poder diagnóstico del discriminante Δ = b² − 4ac',
          paragraphs: [
            'Antes de sacar raíces, evalúa Δ = b² − 4ac. Si Δ > 0 existen DOS soluciones reales distintas (la parábola corta el eje X en dos puntos). Si Δ = 0 existe UNA única solución real repetida (el vértice toca tangencialmente el eje X). Si Δ < 0 la raíz cuadrada de un negativo no existe en los reales: la ecuación tiene dos soluciones complejas conjugadas y la gráfica nunca cruza el eje X.',
            'Además, las relaciones de Vieta te permiten verificar mentalmente tus respuestas: la suma de las dos raíces siempre es x₁ + x₂ = −b/a y su producto siempre es x₁ · x₂ = c/a.'
          ],
          highlight: 'Verificación exprés (Vieta): en x² − 5x + 6 = 0, las raíces x = 2 y x = 3 cumplen 2 + 3 = 5 (= −b/a) y 2 × 3 = 6 (= c/a).'
        },
        {
          heading: '3. Optimización sin derivadas usando el vértice',
          paragraphs: [
            'Incluso antes de llevar Cálculo I, el álgebra te permite hallar máximos y mínimos exactos de cualquier función cuadrática f(x) = ax² + bx + c. Su vértice está exactamente en x_v = −b/(2a), y el valor óptimo es f(x_v).',
            'En problemas de cercado de potreros, diseño de viveros o dosis de fertilizante, descarta siempre las soluciones negativas que no tengan sentido físico (por ejemplo, una longitud de terreno no puede medir −8 metros).'
          ]
        }
      ],
      referenceTable: {
        title: 'Diagnóstico del discriminante Δ = b² − 4ac',
        headers: ['Valor de Δ', 'Tipo de soluciones', 'Gráfica respecto al eje X', 'Ejemplo'],
        rows: [
          ['Δ > 0 (cuadrado perfecto)', '2 raíces racionales distintas', 'Corta en 2 puntos', 'x² − 5x + 6 = 0 (Δ = 1)'],
          ['Δ > 0 (no cuadrado)', '2 raíces irracionales distintas', 'Corta en 2 puntos', 'x² − 4x + 1 = 0 (Δ = 12)'],
          ['Δ = 0', '1 raíz real doble (repetida)', 'Toca en 1 punto (vértice)', 'x² − 6x + 9 = 0 (Δ = 0)'],
          ['Δ < 0', 'Sin soluciones reales (complejas)', 'No corta el eje X', 'x² + 2x + 5 = 0 (Δ = −16)']
        ]
      },
      formulas: [
        { label: 'Fórmula Cuadrática General', expression: 'x = (−b ± √(b² − 4ac)) ÷ (2a)', note: 'La línea de división 2a divide a TODO el numerador, no solo a la raíz.' },
        { label: 'Vértice (Máximo / Mínimo)', expression: 'x_v = −b ÷ (2a)   |   y_v = f(x_v)', note: 'Si a < 0 es máximo; si a > 0 es mínimo.' },
        { label: 'Relaciones de Vieta', expression: 'x₁ + x₂ = −b/a   |   x₁ · x₂ = c/a', note: 'Sirven para comprobar raíces en 3 segundos.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Resuelve 3x² − 5x − 2 = 0 usando la fórmula general.',
          steps: [
            'Identifica a = 3, b = −5, c = −2.',
            'Calcula Δ = (−5)² − 4(3)(−2) = 25 + 24 = 49 ⇒ √Δ = 7.',
            'Aplica la fórmula: x = (5 ± 7) ÷ 6.',
            'Obtén ambas soluciones: x₁ = (5 + 7)/6 = 2  y  x₂ = (5 − 7)/6 = −1/3.'
          ],
          answer: 'x₁ = 2   y   x₂ = −1/3'
        },
        {
          level: 'Intermedio',
          problem: 'Un vivero rectangular tiene un área de 168 m² y su largo mide 2 metros más que su ancho. Halla las dimensiones del vivero.',
          steps: [
            'Sea x = ancho (m); entonces largo = x + 2.',
            'Plantea área: x(x + 2) = 168 ⇒ x² + 2x − 168 = 0.',
            'Factoriza buscando dos números que multipliquen −168 y sumen +2: (x + 14)(x − 12) = 0.',
            'Soluciones: x = −14 (se descarta por ser negativa) y x = 12 m. Largo = 14 m.'
          ],
          answer: 'Ancho = 12 m y Largo = 14 m'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En un ensayo de maíz el rendimiento (qq/mz) según la dosis x de nitrógeno (kg/mz) sigue Y(x) = 40 + 0.8x − 0.002x². ¿Qué dosis x maximiza el rendimiento y cuánto se cosecha?',
          steps: [
            'Identifica a = −0.002 (< 0, abre hacia abajo ⇒ tiene máximo) y b = 0.8.',
            'Calcula el vértice: x_v = −b / (2a) = −0.8 ÷ (2 × −0.002) = 0.8 ÷ 0.004 = 200 kg/mz.',
            'Evalúa el rendimiento máximo: Y(200) = 40 + 0.8(200) − 0.002(40,000) = 40 + 160 − 80 = 120 qq/mz.'
          ],
          answer: 'Dosis máxima biológica: 200 kg N/mz con un pico de 120 qq/mz'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Aplicar la fórmula general sin haber igualado primero la ecuación a cero (ej. tomar c = +5 en x² + 3x = 5).',
          correction: 'Reescribe siempre como x² + 3x − 5 = 0 antes de leer a, b y c (aquí c = −5).'
        },
        {
          mistake: 'Olvidar que (−b)² es positivo cuando b es negativo.',
          correction: 'Usa siempre paréntesis: si b = −5, entonces b² = (−5)² = +25 (nunca −25).'
        }
      ],
      agronomyConnection:
        'Las curvas cuadráticas modelan respuesta a fertilizantes (Mitscherlich/polinómicas), trayectorias de aspersores de riego y diseño óptimo de parcelas cercadas.',
      masteryChecklist: [
        'Resuelvo ecuaciones cuadráticas por factorización y por fórmula general sin fallar signos.',
        'Uso el discriminante Δ para saber si existen 2, 1 o 0 soluciones reales.',
        'Calculo el máximo o mínimo de una función cuadrática mediante su vértice x_v = −b/(2a).'
      ],
      practiceChecks: [
        {
          id: 'alg-m6-c1',
          question: '¿Cuántas soluciones reales distintas tiene la ecuación 2x² − 4x + 5 = 0?',
          options: ['Dos soluciones reales', 'Una solución real doble', 'Ninguna solución real (Δ < 0)', 'Infinitas soluciones'],
          correctIndex: 2,
          explanation: 'Δ = (−4)² − 4(2)(5) = 16 − 40 = −24 < 0, por lo tanto no tiene soluciones reales.'
        },
        {
          id: 'alg-m6-c2',
          question: 'Si la función de ganancia de un cultivo es G(x) = −2x² + 80x − 300, ¿en qué valor de x alcanza su máximo?',
          options: ['x = 40', 'x = 20', 'x = 80', 'x = 10'],
          correctIndex: 1,
          explanation: 'El vértice está en x_v = −b / (2a) = −80 / (2 × −2) = −80 / −4 = 20.'
        }
      ]
    },
    {
      id: 'alg-m7',
      number: 7,
      level: 'Profundización',
      readingTime: '24 min',
      accentHue: '#38466e',
      title: 'Sistemas de Ecuaciones Lineales, Matrices y Determinantes (Cramer)',
      subtitle: 'Resuelve problemas simultáneos de mezclas de fertilizantes, raciones y balance de nutrientes.',
      objectives: [
        'Resolver sistemas lineales 2×2 por reducción, sustitución y método gráfico identificando soluciones únicas, nulas o infinitas.',
        'Realizar operaciones básicas con matrices (suma, multiplicación por escalar y producto de matrices).',
        'Calcular determinantes 2×2 y 3×3 (Regla de Sarrus) y resolver sistemas exactos mediante la Regla de Cramer.'
      ],
      fieldHook:
        'Un suelo necesita exactamente 110 kg de N y 46 kg de P₂O₅ por hectárea usando DAP (18-46-0) y Urea (46-0-0). Como el DAP aporta tanto fósforo como nitrógeno, se forma un sistema de ecuaciones simultáneas que matrices y Cramer resuelven con precisión quirúrgica.',
      keyTerms: [
        { term: 'Sistema Lineal 2×2', definition: 'Conjunto de dos ecuaciones lineales con dos incógnitas que deben satisfacerse al mismo tiempo.' },
        { term: 'Matriz (m × n)', definition: 'Arreglo rectangular de números organizados en m filas y n columnas.' },
        { term: 'Determinante det(A)', definition: 'Número escalar único asociado a toda matriz cuadrada; si det(A) ≠ 0 el sistema tiene solución única.' },
        { term: 'Regla de Cramer', definition: 'Método matricial directo: cada incógnita es el cociente del determinante modificado entre el determinante principal (x = Dx/D).' }
      ],
      sections: [
        {
          heading: '1. Interpretación geométrica y métodos de sistemas 2×2',
          paragraphs: [
            'Cada ecuación lineal con dos incógnitas (ax + by = e) dibuja una línea recta en el plano cartesiano. Resolver un sistema 2×2 significa hallar el punto (x, y) donde ambas rectas se cruzan. Si se cruzan en un punto, el sistema es compatible determinado (solución única); si son paralelas nunca se tocan (sin solución); y si son la misma recta superpuesta hay infinitas soluciones.',
            'El método de reducción (eliminación) suele ser el más rápido a mano: multiplicas una o ambas ecuaciones para que una incógnita tenga coeficientes opuestos (como +6y y −6y), sumas las ecuaciones y esa incógnita desaparece instantáneamente.'
          ]
        },
        {
          heading: '2. Álgebra de matrices: suma y multiplicación fila × columna',
          paragraphs: [
            'Para sumar o restar matrices, ambas deben tener exactamente la misma dimensión (m × n) y se opera elemento a elemento. En cambio, para multiplicar una matriz A (m × p) por B (p × n), las columnas de A deben igualar las filas de B, y el resultado tendrá dimensión (m × n).',
            'Cada entrada (i, j) del producto AB se obtiene multiplicando la fila i de A por la columna j de B elemento a elemento y sumando. Recuerda que el producto matricial NO es conmutativo: en general A·B ≠ B·A.'
          ]
        },
        {
          heading: '3. Determinantes 2×2, 3×3 y la Regla de Cramer',
          paragraphs: [
            'Para una matriz 2×2 A = [[a, b], [c, d]], su determinante es el producto de la diagonal principal menos el de la diagonal secundaria: D = a·d − b·c. Para una matriz 3×3 puedes aplicar la Regla de Sarrus (repitiendo las dos primeras columnas a la derecha y sumando las 3 diagonales descendentes menos las 3 ascendentes).',
            'Con la Regla de Cramer, si D ≠ 0, obtienes Dx sustituyendo la primera columna de A por el vector de términos independientes, Dy sustituyendo la segunda columna, y así sucesivamente: x = Dx/D, y = Dy/D.'
          ],
          highlight: 'Si el determinante principal D = 0, NO puedes usar Cramer: el sistema no tiene solución única (es inconsistente o tiene infinitas soluciones).'
        }
      ],
      referenceTable: {
        title: 'Clasificación de sistemas lineales según su determinante',
        headers: ['Condición del sistema', 'Determinante D', 'Geometría (2×2)', 'Número de soluciones'],
        rows: [
          ['Compatible determinado', 'D ≠ 0', 'Dos rectas que se cruzan', '1 solución única (x, y)'],
          ['Incompatible (inconsistente)', 'D = 0 y (Dx ≠ 0 o Dy ≠ 0)', 'Dos rectas paralelas', '0 soluciones (∅)'],
          ['Compatible indeterminado', 'D = 0, Dx = 0 y Dy = 0', 'Rectas coincidentes', 'Infinitas soluciones']
        ]
      },
      formulas: [
        { label: 'Determinante 2×2', expression: 'D = |a  b ; c  d| = a·d − b·c', note: 'Diagonal principal menos diagonal secundaria.' },
        { label: 'Regla de Cramer 2×2', expression: 'x = Dx / D   |   y = Dy / D', note: 'Dx = e·d − b·f  y  Dy = a·f − e·c para ax + by = e, cx + dy = f.' },
        { label: 'Forma matricial', expression: 'A · X = B   ⇒   X = A⁻¹ · B', note: 'Base para resolver mezclas de 3, 4 o más fertilizantes en Excel/R.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Resuelve por reducción:  2x + 3y = 19  y  4x − 3y = 11',
          steps: [
            'Observa que +3y y −3y ya son opuestos. Suma ambas ecuaciones verticalmente:',
            '(2x + 4x) + (3y − 3y) = 19 + 11 ⇒ 6x = 30 ⇒ x = 5.',
            'Sustituye x = 5 en la primera ecuación: 2(5) + 3y = 19 ⇒ 10 + 3y = 19 ⇒ 3y = 9 ⇒ y = 3.'
          ],
          answer: 'x = 5,  y = 3'
        },
        {
          level: 'Intermedio',
          problem: 'Resuelve usando la Regla de Cramer:  3x − 2y = 7  y  2x + 4y = 10',
          steps: [
            'Determinante principal: D = (3)(4) − (−2)(2) = 12 − (−4) = 16.',
            'Determinante Dx (reemplaza columna de x): Dx = (7)(4) − (−2)(10) = 28 − (−20) = 48.',
            'Determinante Dy (reemplaza columna de y): Dy = (3)(10) − (7)(2) = 30 − 14 = 16.',
            'Divide por D: x = 48 ÷ 16 = 3  y  y = 16 ÷ 16 = 1.',
            'Comprobación: 3(3) − 2(1) = 7 ✓  y  2(3) + 4(1) = 10 ✓.'
          ],
          answer: 'x = 3,  y = 1'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Mezcla exactamente 110 kg de N y 46 kg de P₂O₅ usando x kg de DAP (18 % N, 46 % P₂O₅) y y kg de Urea (46 % N, 0 % P₂O₅).',
          steps: [
            'Plantea las dos ecuaciones de balance de nutrientes:',
            'Fósforo: 0.46x + 0y = 46  ⇒  x = 46 ÷ 0.46 = 100 kg de DAP.',
            'Nitrógeno: 0.18x + 0.46y = 110. Sustituye x = 100: 18 + 0.46y = 110.',
            'Despeja y: 0.46y = 92 ⇒ y = 92 ÷ 0.46 = 200 kg de Urea.'
          ],
          answer: '100 kg de DAP (2.2 sacos) + 200 kg de Urea (4.4 sacos)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Olvidar el signo menos en el determinante 2×2 cuando b o c son negativos.',
          correction: 'Usa siempre paréntesis: det([[5, −2], [3, 4]]) = (5)(4) − (−2)(3) = 20 − (−6) = 26 (NO 14).'
        },
        {
          mistake: 'Multiplicar matrices elemento a elemento como si fuera suma.',
          correction: 'La multiplicación matricial SIEMPRE es fila por columna (producto punto), nunca entrada con entrada.'
        }
      ],
      agronomyConnection:
        'Herramienta central en Fertilidad de Suelos (mezclas NPK físicas y fertirriego), nutrición animal (cuadrado de Pearson extendido) y estadística multivariada.',
      masteryChecklist: [
        'Resuelvo cualquier sistema 2×2 por eliminación y por Regla de Cramer.',
        'Calculo determinantes 2×2 sin errores de doble signo negativo.',
        'Traduzco problemas de mezclas de fertilizantes a un sistema de ecuaciones simultáneas.'
      ],
      practiceChecks: [
        {
          id: 'alg-m7-c1',
          question: '¿Cuál es el determinante exacto de la matriz A = [[3, −4], [2, 5]]?',
          options: ['7', '23', '−23', '15'],
          correctIndex: 1,
          explanation: 'det(A) = (3)(5) − (−4)(2) = 15 − (−8) = 15 + 8 = 23.'
        },
        {
          id: 'alg-m7-c2',
          question: 'Si en un sistema 2×2 el determinante principal D = 10, Dx = 40 y Dy = −30, ¿cuál es la solución (x, y)?',
          options: ['(4, −3)', '(−4, 3)', '(0.25, −0.33)', '(40, −30)'],
          correctIndex: 0,
          explanation: 'Por Regla de Cramer: x = Dx/D = 40/10 = 4 y y = Dy/D = −30/10 = −3.'
        }
      ]
    },
    {
      id: 'alg-m8',
      number: 8,
      level: 'Dominio',
      readingTime: '24 min',
      accentHue: '#4a2b63',
      title: 'Funciones, Gráficas, Exponenciales y Logaritmos (Escala pH)',
      subtitle: 'Integra todo el álgebra superior modelando curvas reales, crecimiento poblacional y acidez del suelo.',
      objectives: [
        'Determinar dominio, rango, pendiente e interceptos de funciones lineales, cuadráticas y racionales.',
        'Resolver ecuaciones exponenciales y logarítmicas aplicando las leyes de los logaritmos y el cambio de base.',
        'Interpretar escalas logarítmicas en campo (pH = −log₁₀[H⁺]) y curvas exponenciales de plagas y bacterias.'
      ],
      fieldHook:
        'Cuando un análisis de suelo indica que el pH bajó de 6.5 a 5.5, NO es solo "un puntito menos": como la escala de pH es logarítmica en base 10, ese suelo tiene exactamente DIEZ VECES más acidez libre (H⁺), bloqueando el fósforo y liberando aluminio tóxico.',
      keyTerms: [
        { term: 'Función f(x)', definition: 'Regla que asigna a cada valor de entrada x (dominio) EXACTAMENTE un único valor de salida y = f(x) (rango).' },
        { term: 'Pendiente (m)', definition: 'Tasa de cambio constante de una recta: cuántas unidades sube o baja y por cada unidad que avanza x.' },
        { term: 'Función Exponencial', definition: 'Función f(x) = C · bˣ (b > 0, b ≠ 1) donde la variable está en el exponente; modela crecimientos porcentuales continuos.' },
        { term: 'Logaritmo (log_b y)', definition: 'Función inversa de la exponencial: responde "¿a qué potencia debo elevar b para obtener y?" (y = bˣ ⇔ x = log_b y).' }
      ],
      sections: [
        {
          heading: '1. Dominio, rango y lectura profesional de gráficas',
          paragraphs: [
            'Una función es una máquina matemática confiable: metes un dato x (por ejemplo, días desde la siembra) y obtienes una sola respuesta f(x) (altura de la planta). El Dominio es el conjunto de entradas permitidas. En funciones algebraicas debes vigilar dos prohibiciones reales: 1) Nunca dividir entre cero (en f(x) = 1/(x − 4), x ≠ 4); 2) Nunca sacar raíz par de un número negativo (en √(x − 2), necesitas x ≥ 2).',
            'En la función lineal y = mx + b, m es la pendiente y b es el intercepto con el eje Y. Si m > 0 la recta crece; si m < 0 decrece; si m = 0 es horizontal. Dos rectas son paralelas si tienen la misma pendiente (m₁ = m₂) y perpendiculares si m₁ · m₂ = −1.'
          ]
        },
        {
          heading: '2. Funciones exponenciales y el número de Euler (e)',
          paragraphs: [
            'Mientras una función lineal suma una cantidad fija en cada paso, una función exponencial MULTIPLICA por un factor constante. Si una población de áfidos se duplica cada 3 días, sigue P(t) = P₀ · 2^(t/3). Al inicio parece crecer lento, pero en pocos ciclos explota verticalmente —por eso el monitoreo temprano en Manejo Integrado de Plagas (MIP) es vital.',
            'En ciencias naturales aparece constantemente la base natural e ≈ 2.71828 en crecimiento continuo P(t) = P₀ · e^(rt) y su logaritmo inverso, el logaritmo natural ln(x) = log_e(x).'
          ]
        },
        {
          heading: '3. Leyes de los logaritmos y cómo despejar incógnitas en exponentes',
          paragraphs: [
            'Los logaritmos tienen tres leyes magistrales heredadas de los exponentes: 1) Producto: log_b(M·N) = log_b(M) + log_b(N); 2) Cociente: log_b(M/N) = log_b(M) − log_b(N); 3) Potencia: log_b(Mᵏ) = k · log_b(M).',
            'Esta tercera ley es la llave maestra para bajar una incógnita del exponente: para resolver 3ˣ = 50, aplicas log a ambos lados ⇒ x · log(3) = log(50) ⇒ x = log(50)/log(3) ≈ 3.56. Recuerda siempre verificar que el argumento de todo logaritmo sea ESTRICTAMENTE POSITIVO (> 0).'
          ],
          highlight: 'En Química y Edafología: pH = −log₁₀[H⁺] equivale exactamente a [H⁺] = 10^(−pH). Un cambio de 2 unidades de pH equivale a 10² = 100 veces más acidez.'
        },
        {
          heading: '4. Tasa de cambio promedio, transformaciones y función inversa (puente a Cálculo I)',
          paragraphs: [
            'Siguiendo la progresión de Precálculo (Stewart, Redlin & Watson, 6.ª ed.), la tasa de cambio promedio de una función f entre x = a y x = b se calcula como Δf/Δx = [f(b) − f(a)] ÷ (b − a). En campo mide, por ejemplo, cuántos centímetros por día creció un cultivo entre el día 15 y el día 30, y es la antesala directa de la derivada en Cálculo I.',
            'Además, dominar desplazamientos verticales/horizontales —f(x) + k sube k unidades; f(x − h) mueve h unidades a la derecha— y funciones inversas f⁻¹(x) (despejar x en función de y e intercambiar variables cuando f es uno a uno) te prepara para invertir curvas de calibración de laboratorio y modelos exponenciales-logarítmicos sin dificultad.'
          ]
        }
      ],
      referenceTable: {
        title: 'Propiedades esenciales de logaritmos y exponenciales',
        headers: ['Propiedad', 'Fórmula', 'Ejemplo numérico'],
        rows: [
          ['Definición inversa', 'y = bˣ ⇔ x = log_b(y)', '2⁵ = 32 ⇔ log₂(32) = 5'],
          ['Logaritmo de 1 y de la base', 'log_b(1) = 0  |  log_b(b) = 1', 'log₁₀(1) = 0 ; ln(e) = 1'],
          ['Logaritmo de producto', 'log_b(MN) = log_b(M) + log_b(N)', 'log(20) = log(2) + log(10)'],
          ['Logaritmo de cociente', 'log_b(M/N) = log_b(M) − log_b(N)', 'log₂(16/2) = 4 − 1 = 3'],
          ['Logaritmo de potencia', 'log_b(Mᵏ) = k · log_b(M)', 'log₁₀(10⁻⁵) = −5'],
          ['Cambio de base', 'log_b(x) = ln(x) / ln(b)', 'log₂(10) = ln(10)/ln(2) ≈ 3.32']
        ]
      },
      formulas: [
        { label: 'Recta punto-pendiente', expression: 'm = (y₂ − y₁)/(x₂ − x₁)   |   y − y₁ = m(x − x₁)', note: 'Permite hallar la ecuación exacta de una recta a partir de dos datos de campo.' },
        { label: 'Crecimiento exponencial', expression: 'P(t) = P₀ · e^(r·t)   ⇔   t = ln(P / P₀) ÷ r', note: 'Modela bacterias, hongos, plagas e interés compuesto en proyectos agrícolas.' },
        { label: 'Definición química de pH', expression: 'pH = −log₁₀[H⁺]   ⇔   [H⁺] = 10^(−pH)', note: 'Cada unidad menos de pH multiplica por 10 la concentración de protones H⁺.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Resuelve la ecuación logarítmica: log₃(2x − 5) = 2',
          steps: [
            'Convierte a forma exponencial usando bˣ = y: 2x − 5 = 3².',
            'Evalúa la potencia: 2x − 5 = 9.',
            'Despeja: 2x = 14 ⇒ x = 7.',
            'Verifica que el argumento sea positivo: 2(7) − 5 = 9 > 0 ✓.'
          ],
          answer: 'x = 7'
        },
        {
          level: 'Intermedio',
          problem: 'Resuelve la ecuación exponencial: 5^(x − 1) = 125',
          steps: [
            'Expresa 125 como potencia de la misma base 5: 125 = 5³.',
            'Iguala exponentes: 5^(x − 1) = 5³ ⇒ x − 1 = 3.',
            'Despeja: x = 4.'
          ],
          answer: 'x = 4'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un suelo ácido de cafetal tiene una concentración [H⁺] = 1 × 10⁻⁵ mol/L, mientras que tras encalar bajó a 1 × 10⁻⁶ mol/L. Calcula ambos pH y cuántas veces disminuyó la acidez.',
          steps: [
            'pH inicial = −log₁₀(10⁻⁵) = −(−5) = 5.0.',
            'pH después de encalar = −log₁₀(10⁻⁶) = −(−6) = 6.0.',
            'Razón de acidez: (10⁻⁵) ÷ (10⁻⁶) = 10^(−5 − (−6)) = 10¹ = 10 veces menos acidez.'
          ],
          answer: 'Pasó de pH 5.0 a pH 6.0, reduciendo la acidez libre 10 veces'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Separar un logaritmo de una suma: log(a + b) = log(a) + log(b).',
          correction: 'Falso. La suma de logaritmos corresponde al PRODUCTO: log(a) + log(b) = log(a · b). log(a + b) no se separa.'
        },
        {
          mistake: 'Aceptar soluciones que hacen negativo el argumento del logaritmo.',
          correction: 'No existe log_b(x) en los reales para x ≤ 0. Comprueba siempre tu respuesta final.'
        }
      ],
      agronomyConnection:
        'Unifica Química (pH y pOH), Edafología (encalado), Fitopatología (curvas epidemiológicas), Entomología (crecimiento de plagas) y Cálculo I (funciones y límites).',
      masteryChecklist: [
        'Determino el dominio real de funciones racionales, radicales y logarítmicas.',
        'Resuelvo ecuaciones exponenciales y logarítmicas usando sus propiedades inversas.',
        'Explico cuantitativamente por qué 1 unidad de pH equivale a un factor de 10 en acidez.'
      ],
      practiceChecks: [
        {
          id: 'alg-m8-c1',
          question: '¿Cuál es el valor exacto de log₂(8) + log₁₀(100) − ln(1)?',
          options: ['5', '6', '4', '108'],
          correctIndex: 0,
          explanation: 'log₂(8) = 3 (porque 2³ = 8), log₁₀(100) = 2 (porque 10² = 100), y ln(1) = 0. Total: 3 + 2 − 0 = 5.'
        },
        {
          id: 'alg-m8-c2',
          question: '¿Cuántas veces mayor es la concentración de iones H⁺ en un suelo de pH 4.5 comparado con uno de pH 6.5?',
          options: ['2 veces mayor', '20 veces mayor', '100 veces mayor', '1,000 veces mayor'],
          correctIndex: 2,
          explanation: 'La diferencia es de 2 unidades de pH; al ser base 10, 10² = 100 veces mayor concentración de H⁺.'
        }
      ]
    }
  ],
  approvalExam: [
    {
      id: 'ex-alg-1',
      question: 'Evalúa respetando jerarquía de operaciones y signos: 10 − 3 × (2 − 6) + (−3)²',
      options: ['31', '13', '−11', '37'],
      correctIndex: 0,
      explanation: '2 − 6 = −4; −3(−4) = +12; (−3)² = +9. Suma: 10 + 12 + 9 = 31.',
      courseName: 'Álgebra Superior'
    },
    {
      id: 'ex-alg-2',
      question: 'Simplifica la expresión algebraica: 5(2x − 1) − 3(x + 2)',
      options: ['7x − 11', '7x + 1', '13x − 11', '7x − 7'],
      correctIndex: 0,
      explanation: '10x − 5 − 3x − 6 = 7x − 11.',
      courseName: 'Álgebra Superior'
    },
    {
      id: 'ex-alg-3',
      question: '¿Cuál es el resultado simplificado de (x⁵ · x⁻²)²?',
      options: ['x⁵', 'x⁶', 'x⁹', 'x¹⁴'],
      correctIndex: 1,
      explanation: 'Dentro del paréntesis x^(5−2) = x³; luego (x³)² = x⁶.',
      courseName: 'Álgebra Superior'
    },
    {
      id: 'ex-alg-4',
      question: 'Factoriza completamente la expresión 3x² − 12:',
      options: ['3(x − 2)²', '3(x + 2)(x − 2)', '(3x − 4)(x + 3)', '3(x − 4)(x + 1)'],
      correctIndex: 1,
      explanation: 'Primero factor común 3 ⇒ 3(x² − 4); luego diferencia de cuadrados ⇒ 3(x + 2)(x − 2).',
      courseName: 'Álgebra Superior'
    },
    {
      id: 'ex-alg-5',
      question: 'Resuelve la desigualdad 9 − 2x ≤ 15:',
      options: ['x ≤ −3', 'x ≥ −3', 'x ≥ 3', 'x ≤ 3'],
      correctIndex: 1,
      explanation: '−2x ≤ 6. Al dividir entre −2 se invierte el sentido de la desigualdad: x ≥ −3.',
      courseName: 'Álgebra Superior'
    },
    {
      id: 'ex-alg-6',
      question: '¿Cuáles son las raíces de la ecuación cuadrática x² − 7x + 12 = 0?',
      options: ['x = −3 y x = −4', 'x = 3 y x = 4', 'x = 2 y x = 6', 'x = 1 y x = 12'],
      correctIndex: 1,
      explanation: 'Factorizando: (x − 3)(x − 4) = 0 ⇒ x = 3 y x = 4.',
      courseName: 'Álgebra Superior'
    },
    {
      id: 'ex-alg-7',
      question: 'Calcula el determinante de la matriz A = [[5, −2], [3, 4]]:',
      options: ['14', '26', '−26', '20'],
      correctIndex: 1,
      explanation: 'det(A) = (5×4) − (−2×3) = 20 − (−6) = 26.',
      courseName: 'Álgebra Superior'
    },
    {
      id: 'ex-alg-8',
      question: 'Si el pH de una solución nutritiva es 6.0 (pH = −log₁₀[H⁺]), ¿cuál es [H⁺]?',
      options: ['6 × 10⁻¹ mol/L', '1 × 10⁻⁶ mol/L', '1 × 10⁶ mol/L', '0.6 mol/L'],
      correctIndex: 1,
      explanation: 'Despejando el logaritmo base 10: [H⁺] = 10^(−pH) = 1 × 10⁻⁶ mol/L.',
      courseName: 'Álgebra Superior'
    }
  ]
};
