import type { DeepProgressiveCourse } from '../progressiveCourses';

export const QUIMICA_INORGANICA_COURSE: DeepProgressiveCourse = {
  courseName: 'Química Inorgánica',
  tagline:
    'Ruta universitaria completa en 8 módulos: desde estructura atómica y los 17 nutrientes esenciales hasta nomenclatura de fertilizantes, estequiometría, soluciones (M y ppm), pH, encalado y química del agua de riego.',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [
    {
      id: 'qi-m1',
      number: 1,
      level: 'Desde Cero',
      readingTime: '19 min',
      accentHue: '#1a5f70',
      title: 'Materia, Estructura Atómica, Tabla Periódica y Nutrientes Vegetales',
      subtitle: 'De los protones y electrones a los 17 elementos químicos indispensables para que un cultivo crezca.',
      objectives: [
        'Identificar número atómico (Z), número másico (A), protones, neutrones, electrones e isótopos de cualquier elemento.',
        'Interpretar grupos, períodos, electrones de valencia y propiedades periódicas en la Tabla Periódica.',
        'Clasificar los 17 elementos esenciales para las plantas en estructurales, macronutrientes primarios, secundarios y micronutrientes.'
      ],
      fieldHook:
        'Todo saco de fertilizante que ves en una agrotienda —Urea, DAP, KCl, Sulfato de Magnesio, Bórax— es Química Inorgánica pura. Entender cómo funciona cada átomo y su carga iónica te permite comprender exactamente cómo "comen" las raíces en el suelo.',
      keyTerms: [
        { term: 'Número Atómico (Z)', definition: 'Cantidad de PROTONES en el núcleo; define de manera única la identidad del elemento (ej. Nitrógeno siempre tiene Z = 7).' },
        { term: 'Número Másico (A)', definition: 'Suma total de protones + neutrones en el núcleo (A = Z + n⁰); determina la masa atómica aproximada.' },
        { term: 'Electrones de Valencia', definition: 'Electrones de la capa externa del átomo; son los responsables de formar enlaces químicos y definir la carga de los iones.' },
        { term: 'Nutriente Esencial', definition: 'Elemento químico sin el cual una planta no puede completar su ciclo de vida ni ser sustituido por otro (son 17 elementos en total).' }
      ],
      sections: [
        {
          heading: '1. El átomo por dentro y cómo leer la Tabla Periódica',
          paragraphs: [
            'Toda materia está formada por átomos compuestos por un núcleo diminuto con PROTONES (carga +1) y NEUTRONES (carga 0), rodeado por una nube de ELECTRONES (carga −1). En un átomo neutro, el número de electrones iguala al de protones (Z). Si un átomo pierde electrones queda con carga positiva (CATIÓN, ej. K⁺, Ca²⁺, Mg²⁺); si gana electrones queda con carga negativa (ANIÓN, ej. Cl⁻, S²⁻).',
            'La Tabla Periódica ordena los elementos por Z creciente en 7 filas horizontales (PERÍODOS, que indican el número de niveles de energía) y 18 columnas verticales (GRUPOS, donde los elementos comparten igual número de electrones de valencia y propiedades químicas similares —por ejemplo, Grupo 1 forma cationes +1 como Na⁺ y K⁺; Grupo 2 forma +2 como Mg²⁺ y Ca²⁺).'
          ],
          highlight: 'Conexión directa con Edafología: las arcillas del suelo tienen carga NEGATIVA, por eso retienen firmemente cationes positivos (K⁺, Ca²⁺, Mg²⁺, NH₄⁺) y dejan escapar más fácil los aniones negativos (como el nitrato NO₃⁻).'
        },
        {
          heading: '2. Los 17 elementos esenciales de la nutrición vegetal',
          paragraphs: [
            'De los 118 elementos de la tabla periódica, las plantas necesitan exactamente 17: 3 estructurales tomados del aire y agua (C, H, O — forman ~95 % del peso seco), 3 macronutrientes primarios (N, P, K), 3 macronutrientes secundarios (Ca, Mg, S) y 8 micronutrientes requeridos en trazas pero igual de indispensables (Fe, Mn, Zn, Cu, B, Mo, Cl, Ni).'
          ]
        }
      ],
      referenceTable: {
        title: 'Clasificación química de los 17 elementos esenciales en agronomía',
        headers: ['Categoría', 'Elementos (símbolos)', 'Forma iónica absorbida por la raíz', 'Función clave'],
        rows: [
          ['Estructurales', 'C, H, O', 'CO₂, H₂O', 'Esqueleto de carbohidratos y biomasa'],
          ['Macro primarios', 'N, P, K', 'NO₃⁻, NH₄⁺, H₂PO₄⁻, K⁺', 'Proteínas/clorofila (N), ATP (P), estomas (K)'],
          ['Macro secundarios', 'Ca, Mg, S', 'Ca²⁺, Mg²⁺, SO₄²⁻', 'Pared celular (Ca), clorofila (Mg), aminoácidos (S)'],
          ['Micronutrientes', 'Fe, Mn, Zn, Cu, B, Mo, Cl, Ni', 'Fe²⁺, Zn²⁺, H₃BO₃, MoO₄²⁻, etc.', 'Cofactores enzimáticos, polinización (B) y auxinas (Zn)']
        ]
      },
      formulas: [
        { label: 'Conteo subatómico', expression: 'Protones = Z   |   Neutrones = A − Z   |   Electrones = Z − carga', note: 'Para Ca²⁺ (Z=20, A=40): 20 protones, 20 neutrones y 18 electrones.' },
        { label: 'Regla del Octeto', expression: 'Los átomos tienden a completar 8 electrones en su capa de valencia', note: 'Explica por qué K (Grupo 1) pierde 1 e⁻ formando K⁺ y Cl (Grupo 17) gana 1 e⁻ formando Cl⁻.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Determina protones, neutrones y electrones del catión Magnesio ²⁴₁₂Mg²⁺ (átomo central de la clorofila).',
          steps: [
            'Número atómico Z = 12 ⇒ 12 protones.',
            'Neutrones = A − Z = 24 − 12 = 12 neutrones.',
            'Como tiene carga +2 (perdió 2 electrones): electrones = 12 − 2 = 10 electrones.'
          ],
          answer: '12 protones, 12 neutrones y 10 electrones'
        },
        {
          level: 'Aplicado al Campo',
          problem: '¿Por qué después de una lluvia fuerte el nitrógeno en forma de nitrato (NO₃⁻) se lava mucho más rápido hacia el subsuelo que el amonio (NH₄⁺) o el potasio (K⁺)?',
          steps: [
            'Las partículas de arcilla y humus del suelo poseen carga eléctrica superficial NEGATIVA.',
            'NH₄⁺ y K⁺ son CATIONES (+), por lo que quedan atraídos electrostáticamente (cargas opuestas se atraen).',
            'NO₃⁻ es un ANIÓN (−), por lo que es repelido por las arcillas y arrastrado libremente por el agua de lluvia (lixiviación).'
          ],
          answer: 'Porque NO₃⁻ tiene carga negativa y es repelido por las arcillas del suelo, mientras NH₄⁺ y K⁺ (+) quedan retenidos'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Pensar que un catión como Ca²⁺ ganó 2 electrones por tener signo "+".',
          correction: 'Los electrones son NEGATIVOS; perder 2 cargas negativas deja al átomo con carga neta +2.'
        },
        {
          mistake: 'Creer que los micronutrientes (como Boro o Zinc) son "menos importantes" porque se aplican en gramos/ha.',
          correction: 'Por la Ley del Mínimo, la falta de 1 kg/ha de Boro puede arruinar el cuaje floral igual que la falta de Nitrógeno.'
        }
      ],
      agronomyConnection:
        'Explica la tabla de nutrientes de Fertilidad de Suelos, el intercambio catiónico (CIC) en Edafología II y la nutrición mineral en Fisiología Vegetal.',
      masteryChecklist: [
        'Calculo protones, neutrones y electrones de átomos neutros, cationes y aniones.',
        'Ubico los metales alcalinos (+1) y alcalinotérreos (+2) en la Tabla Periódica.',
        'Clasifico los 17 elementos esenciales y sus formas iónicas absorbidas por la raíz.'
      ],
      practiceChecks: [
        {
          id: 'qi-m1-c1',
          question: '¿Cuántos protones y electrones posee el ion Potasio ³⁹₁₉K⁺?',
          options: ['19 protones y 20 electrones', '19 protones y 18 electrones', '20 protones y 19 electrones', '39 protones y 19 electrones'],
          correctIndex: 1,
          explanation: 'Z = 19 indica 19 protones. Al tener carga +1 perdió 1 electrón ⇒ 19 − 1 = 18 electrones.'
        },
        {
          id: 'qi-m1-c2',
          question: '¿Cuál de los siguientes grupos corresponde a los tres macronutrientes SECUNDARIOS para las plantas?',
          options: ['Ca, Mg, S', 'Fe, Zn, B', 'C, H, O', 'N, P, K'],
          correctIndex: 0,
          explanation: 'Calcio (Ca), Magnesio (Mg) y Azufre (S) son los macronutrientes secundarios; N, P, K son los primarios.'
        }
      ]
    },
    {
      id: 'qi-m2',
      number: 2,
      level: 'Introducción',
      readingTime: '22 min',
      accentHue: '#205675',
      title: 'Enlaces Químicos, Estados de Oxidación y Nomenclatura de Sales Agrícolas',
      subtitle: 'Lee e interpreta cualquier fórmula química de fertilizantes, enmiendas y ácidos sin memorizar a ciegas.',
      objectives: [
        'Diferenciar enlace iónico (sales fertilizantes), covalente polar/apolar (agua, CO₂, urea) y metálico.',
        'Asignar números de oxidación y formular compuestos neutros cruzando cargas de cationes y aniones.',
        'Nombrar y formular óxidos, hidróxidos, ácidos y sales inorgánicas de uso diario en agronomía.'
      ],
      fieldHook:
        'En las etiquetas de laboratorio y fertirriego aparecen nombres como Ca(NO₃)₂, KH₂PO₄, K₂SO₄, MgSO₄·7H₂O y Ca(OH)₂. Dominar la nomenclatura inorgánica te permite reconocer al instante qué nutriente aporta cada producto y si es ácido, base o sal.',
      keyTerms: [
        { term: 'Enlace Iónico', definition: 'Atracción electrostática entre un catión metálico (o NH₄⁺) y un anión no metálico (ej. K⁺Cl⁻); forma sales cristalinas solubles en agua.' },
        { term: 'Enlace Covalente', definition: 'Compartición de pares de electrones entre no metales (ej. H₂O, CO₂, NH₃, urea CO(NH₂)₂).' },
        { term: 'Ion Poliatómico', definition: 'Grupo de átomos unidos covalentemente que actúan como un solo ion con carga neta: NO₃⁻ (nitrato), SO₄²⁻ (sulfato), PO₄³⁻ (fosfato), CO₃²⁻ (carbonato), NH₄⁺ (amonio).' },
        { term: 'Neutralidad Eléctrica', definition: 'En toda fórmula química neutra, la suma total de cargas positivas y negativas siempre debe ser exactamente CERO.' }
      ],
      sections: [
        {
          heading: '1. Enlaces químicos: por qué las sales se disuelven y conducen electricidad',
          paragraphs: [
            'Cuando un metal (baja electronegatividad) se combina con un no metal (alta electronegatividad) ocurre transferencia de electrones formando un ENLACE IÓNICO: por ejemplo, KCl (Muriato de Potasio) o Ca(NO₃)₂ (Nitrato de Calcio). Al caer en el agua de riego, estas sales se disocian en iones libres que conducen electricidad —por eso medimos la salinidad del fertirriego con la Conductividad Eléctrica (CE)!',
            'Cuando dos no metales comparten electrones forman un ENLACE COVALENTE (agua H₂O, amoníaco NH₃, urea). La urea es covalente y NO conduce electricidad al disolverse inicialmente hasta que la enzima ureasa del suelo la transforma en amonio.'
          ]
        },
        {
          heading: '2. Las 4 familias inorgánicas y cómo formular sales sin fallar',
          paragraphs: [
            '1) Óxidos (elemento + O²⁻): CaO (óxido de calcio / cal viva), P₂O₅ (pentóxido de fósforo, unidad comercial de fósforo). 2) Hidróxidos o Bases (metal + OH⁻): Ca(OH)₂ (hidróxido de calcio / cal apagada), KOH. 3) Ácidos (H⁺ + anión): H₃PO₄ (ácido fosfórico), HNO₃ (ácido nítrico), H₂SO₄ (ácido sulfúrico, usados para acidificar aguas alcalinas). 4) Sales (catión + anión): se forman al neutralizar ácido + base.',
            'Para escribir la fórmula neutra de cualquier sal, cruza las cargas (sin signo) como subíndices y simplifica si son divisibles: Ca²⁺ con NO₃⁻ ⇒ Ca(NO₃)₂; Ca²⁺ con SO₄²⁻ ⇒ Ca₂(SO₄)₂ se simplifica a CaSO₄ (yeso agrícola).'
          ],
          highlight: 'Memoriza los 6 iones poliatómicos reyes de la agronomía: NH₄⁺ (amonio), NO₃⁻ (nitrato), SO₄²⁻ (sulfato), PO₄³⁻ (fosfato), CO₃²⁻ (carbonato) y OH⁻ (hidróxido).'
        }
      ],
      referenceTable: {
        title: 'Diccionario de compuestos inorgánicos más usados en agronomía',
        headers: ['Fórmula', 'Nombre químico (IUPAC)', 'Nombre comercial agrícola', 'Nutrientes / Uso'],
        rows: [
          ['KCl', 'Cloruro de potasio', 'Muriato de potasio (0-0-60)', 'Fuente económica de K'],
          ['K₂SO₄', 'Sulfato de potasio', 'SOP (0-0-50 + 18 % S)', 'K sin cloro para papa y frutales'],
          ['Ca(NO₃)₂', 'Nitrato de calcio', 'Nitrato de calcio (15.5 % N)', 'Ca soluble y N para fertirriego'],
          ['(NH₄)₂HPO₄', 'Fosfato diamónico', 'DAP (18-46-0)', 'Arrancador rico en P y N'],
          ['CaCO₃', 'Carbonato de calcio', 'Cal agrícola (calcita)', 'Neutraliza acidez del suelo'],
          ['CaSO₄·2H₂O', 'Sulfato de calcio dihidratado', 'Yeso agrícola', 'Aporta Ca y S sin subir el pH']
        ]
      },
      formulas: [
        { label: 'Regla de neutralidad', expression: '∑(Cargas positivas) + ∑(Cargas negativas) = 0', note: 'Ejemplo: en Al₂(SO₄)₃ → 2(+3) + 3(−2) = +6 − 6 = 0.' },
        { label: 'Reglas de estados de oxidación', expression: 'H = +1 (en ácidos/agua)  |  O = −2 (en óxidos/oxianiones)  |  Grupo 1 = +1  |  Grupo 2 = +2', note: 'Permite hallar el estado de oxidación del átomo central (ej. N en NO₃⁻ es +5).' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Escribe la fórmula química neutra de: a) Sulfato de amonio (NH₄⁺ y SO₄²⁻)   b) Fosfato de calcio (Ca²⁺ y PO₄³⁻).',
          steps: [
            'a) NH₄ tiene carga +1 y SO₄ tiene carga −2. Cruzando se necesitan dos NH₄⁺ por cada SO₄²⁻ ⇒ (NH₄)₂SO₄.',
            'b) Ca tiene +2 y PO₄ tiene −3. Cruzando se requieren 3 Ca²⁺ (+6) y 2 PO₄³⁻ (−6) ⇒ Ca₃(PO₄)₂.'
          ],
          answer: 'a) (NH₄)₂SO₄   |   b) Ca₃(PO₄)₂'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Determina el número de oxidación del Nitrógeno en el amonio (NH₄⁺) y en el nitrato (NO₃⁻). ¿Qué proceso ocurre cuando las bacterias del suelo convierten NH₄⁺ en NO₃⁻?',
          steps: [
            'En NH₄⁺: x + 4(+1) = +1 ⇒ x = −3.',
            'En NO₃⁻: x + 3(−2) = −1 ⇒ x − 6 = −1 ⇒ x = +5.',
            'Como el estado de oxidación sube de −3 a +5 (pierde electrones), la nitrificación es una OXIDACIÓN biológica.'
          ],
          answer: 'N = −3 en NH₄⁺ y N = +5 en NO₃⁻ (proceso de oxidación llamado nitrificación)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Escribir CaNO₃₂ sin paréntesis alrededor del ion poliatómico.',
          correction: 'Siempre usa paréntesis cuando un ion poliatómico se repite más de una vez: Ca(NO₃)₂.'
        },
        {
          mistake: 'Confundir Cal agrícola (CaCO₃, sube el pH) con Yeso agrícola (CaSO₄·2H₂O, NO sube el pH).',
          correction: 'Ambos aportan Calcio, pero solo el carbonato (CO₃²⁻) neutraliza acidez H⁺; el yeso sirve para aportar Ca sin alcalinizar y para desplazar exceso de sodio en suelos sódicos.'
        }
      ],
      agronomyConnection:
        'Te permite leer fichas técnicas de fertirriego, distinguir fuentes de nutrientes y evitar mezclas químicas erróneas.',
      masteryChecklist: [
        'Formulo sales neutras correctamente usando paréntesis con iones poliatómicos.',
        'Reconozco por su fórmula si un compuesto es óxido, hidróxido, ácido o sal.',
        'Calculo el estado de oxidación de cualquier átomo en fertilizantes y iones del suelo.'
      ],
      practiceChecks: [
        {
          id: 'qi-m2-c1',
          question: '¿Cuál es la fórmula química correcta del Nitrato de Magnesio (formado por Mg²⁺ y NO₃⁻)?',
          options: ['Mg(NO₂)₃', 'MgNO₃', 'Mg₂NO₃', 'Mg(NO₃)₂'],
          correctIndex: 3,
          explanation: 'El Mg²⁺ requiere dos iones nitrato NO₃⁻ para alcanzar carga neta cero: Mg(NO₃)₂.'
        },
        {
          id: 'qi-m2-c2',
          question: '¿Cuál es el estado de oxidación del Azufre (S) en el ion sulfato SO₄²⁻?',
          options: ['+2', '+4', '+6', '−2'],
          correctIndex: 2,
          explanation: 'x + 4(−2) = −2 ⇒ x − 8 = −2 ⇒ x = +6.'
        }
      ]
    },
    {
      id: 'qi-m3',
      number: 3,
      level: 'Fundamentos',
      readingTime: '22 min',
      accentHue: '#2b4d6e',
      title: 'El Mol, Masa Molar y Composición Porcentual de Fertilizantes',
      subtitle: 'Cómo traducir fórmulas químicas a gramos, kilogramos y porcentajes reales de N, P₂O₅ y K₂O en un saco.',
      objectives: [
        'Calcular la Masa Molar (g/mol) de cualquier compuesto inorgánico o hidratado a partir de la Tabla Periódica.',
        'Convertir con fluidez entre gramos, moles y número de partículas (Número de Avogadro = 6.022 × 10²³).',
        'Calcular la composición porcentual exacta de nutrientes en fertilizantes comerciales (ej. por qué la Urea es 46 % N).'
      ],
      fieldHook:
        '¿Alguna vez te preguntaste por qué la Urea tiene exactamente 46 % de Nitrógeno y el Sulfato de Amonio solo 21 %? No es un capricho del fabricante: sale directamente de dividir la masa atómica del Nitrógeno entre la Masa Molar de cada molécula!',
      keyTerms: [
        { term: 'Mol', definition: 'Unidad de cantidad de sustancia del Sistema Internacional: 1 mol contiene exactamente 6.022 × 10²³ átomos, moléculas o iones (Número de Avogadro).' },
        { term: 'Masa Molar (MM)', definition: 'Masa en gramos de 1 mol de una sustancia (g/mol); se calcula sumando las masas atómicas de todos los átomos de la fórmula.' },
        { term: 'Composición Porcentual', definition: 'Porcentaje en masa que representa cada elemento dentro de un compuesto: %Elemento = (Masa del elemento ÷ Masa Molar total) × 100.' },
        { term: 'Sal Hidratada', definition: 'Sal que incorpora moléculas de agua en su cristal (ej. MgSO₄·7H₂O); el peso de esa agua SIEMPRE se suma en la masa molar.' }
      ],
      sections: [
        {
          heading: '1. ¿Qué es el mol y cómo calcular la Masa Molar?',
          paragraphs: [
            'Como los átomos son diminutos, en química no contamos moléculas individuales sino "docenas gigantes" llamadas MOLES (1 mol = 6.022 × 10²³ unidades). La genialidad del mol es que 1 mol de cualquier sustancia pesa en gramos exactamente su masa atómica o molecular de la Tabla Periódica: 1 mol de Carbono pesa 12.0 g; 1 mol de agua (H₂O = 2×1 + 16) pesa 18.0 g; 1 mol de Carbonato de Calcio (CaCO₃ = 40 + 12 + 3×16) pesa exactamente 100.0 g.',
            'Para pasar de gramos (m) a moles (n) divides entre la masa molar: n = m ÷ MM. Para pasar de moles a gramos multiplicas: m = n × MM.'
          ]
        },
        {
          heading: '2. Composición porcentual y conversión comercial P₂O₅ / K₂O',
          paragraphs: [
            'La composición porcentual explica la riqueza de todo fertilizante. En la Urea CO(NH₂)₂: MM = 12 + 16 + 2(14 + 2) = 60 g/mol, de los cuales 28 g son Nitrógeno (2 × 14). Entonces %N = (28 ÷ 60) × 100 = 46.67 % (por eso comercialmente se vende como 46-0-0 con ~98.5 % de pureza).',
            'Atención en agronomía: el Nitrógeno se reporta elemental (%N), pero el Fósforo se reporta como óxido (%P₂O₅) y el Potasio como óxido (%K₂O). Con la masa molar demostramos exactamente que P₂O₅ contiene 43.6 % de P elemental (factor 0.436) y K₂O contiene 83.0 % de K elemental (factor 0.83).'
          ],
          highlight: 'Factores universales de fertilización deducidos de la Masa Molar: P = P₂O₅ × 0.436  (y P₂O₅ = P × 2.29)  |  K = K₂O × 0.83  (y K₂O = K × 1.20).'
        }
      ],
      referenceTable: {
        title: 'Masas molares y riqueza teórica de fertilizantes clave',
        headers: ['Compuesto', 'Fórmula', 'Masa Molar (g/mol)', 'Porcentaje teórico clave'],
        rows: [
          ['Urea', 'CO(NH₂)₂', '60.0', '46.7 % N'],
          ['Sulfato de amonio', '(NH₄)₂SO₄', '132.1', '21.2 % N y 24.3 % S'],
          ['Cloruro de potasio', 'KCl', '74.55', '52.4 % K (= 63.2 % K₂O)'],
          ['Carbonato de calcio', 'CaCO₃', '100.1', '40.0 % Ca'],
          ['Sulfato de magnesio heptahidratado', 'MgSO₄·7H₂O', '246.5', '9.9 % Mg y 13.0 % S']
        ]
      },
      formulas: [
        { label: 'Conversión Masa ↔ Moles', expression: 'n (mol) = m (g) ÷ MM (g/mol)   |   m = n × MM', note: 'La fórmula más usada de toda la química cuantitativa.' },
        { label: 'Composición porcentual', expression: '% Elemento = (n_átomos × Masa_atómica ÷ MM_total) × 100', note: 'En sales hidratadas recuerda sumar el peso de las moléculas de H₂O (18 g/mol c/u).' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Calcula la Masa Molar y el porcentaje de Magnesio (Mg) en la sal de Epsom fertilizante MgSO₄·7H₂O (Mg=24.3, S=32.1, O=16.0, H=1.0).',
          steps: [
            'Parte anhidra MgSO₄: 24.3 + 32.1 + 4(16.0) = 120.4 g/mol.',
            'Agua de hidratación 7 H₂O: 7 × 18.0 = 126.0 g/mol.',
            'Masa Molar total: 120.4 + 126.0 = 246.4 g/mol.',
            '%Mg = (24.3 ÷ 246.4) × 100 = 9.86 % de Mg.'
          ],
          answer: 'MM = 246.4 g/mol y 9.86 % de Mg'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un saco de 45 kg de Urea (46 % N) se aplica en un lote de maíz. ¿Cuántos kilogramos de Nitrógeno puro y cuántos moles de Urea (MM = 60 g/mol) contiene ese saco?',
          steps: [
            'Nitrógeno puro: 45 kg × 0.46 = 20.7 kg de N.',
            'Convierte 45 kg a gramos: 45,000 g.',
            'Moles de Urea: n = 45,000 g ÷ 60 g/mol = 750 moles de Urea.'
          ],
          answer: '20.7 kg de N puro y 750 moles de Urea'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Olvidar sumar las moléculas de agua de cristalización (·7H₂O) al calcular la masa molar de MgSO₄·7H₂O o CaSO₄·2H₂O.',
          correction: 'El agua forma parte del peso real que compras en el saco: ¡en MgSO₄·7H₂O más de la mitad del peso del saco es agua cristalina!'
        },
        {
          mistake: 'Confundir K₂O con K elemental al calcular soluciones nutritivas de fertirriego.',
          correction: 'Multiplica siempre %K₂O × 0.83 para obtener %K elemental real.'
        }
      ],
      agronomyConnection:
        'Todo cálculo de fertirriego, interpretación de etiquetas NPK y encalado agrícola se basa directamente en la Masa Molar y composición porcentual.',
      masteryChecklist: [
        'Calculo la masa molar exacta incluyendo sales hidratadas y paréntesis.',
        'Convierto gramos a moles y moles a gramos con total seguridad.',
        'Deduzco el porcentaje real de nutrientes en un fertilizante y convierto P₂O₅↔P y K₂O↔K.'
      ],
      practiceChecks: [
        {
          id: 'qi-m3-c1',
          question: '¿Cuántos moles de Carbonato de Calcio (CaCO₃, MM = 100 g/mol) hay en 250 gramos de cal agrícola pura?',
          options: ['0.4 moles', '2.5 moles', '25 moles', '25,000 moles'],
          correctIndex: 1,
          explanation: 'n = m ÷ MM = 250 g ÷ 100 g/mol = 2.5 moles.'
        },
        {
          id: 'qi-m3-c2',
          question: '¿Cuál es el porcentaje teórico de Nitrógeno en el Sulfato de Amonio (NH₄)₂SO₄ (MM = 132 g/mol; N = 14 g/mol)?',
          options: ['21.2 %', '46.7 %', '33.0 %', '10.6 %'],
          correctIndex: 0,
          explanation: 'Hay 2 átomos de N (2 × 14 = 28 g/mol). %N = (28 ÷ 132) × 100 = 21.2 %.'
        }
      ]
    },
    {
      id: 'qi-m4',
      number: 4,
      level: 'Intermedio',
      readingTime: '22 min',
      accentHue: '#5c4b23',
      title: 'Reacciones Químicas, Balanceo y Estequiometría Agrícola',
      subtitle: 'Conservación de la masa: calcula cuánto reactivo se consume y cuánto producto se forma en reacciones reales.',
      objectives: [
        'Balancear ecuaciones químicas inorgánicas por tanteo respetando la Ley de Conservación de la Masa (Lavoisier).',
        'Ejecutar cálculos estequiométricos mol–mol y masa–masa a partir de ecuaciones balanceadas.',
        'Identificar el reactivo limitante y el rendimiento porcentual de una reacción química.'
      ],
      fieldHook:
        'Cuando aplicas cal agrícola (CaCO₃) a un suelo ácido o preparas caldo bordelés (CuSO₄ + Ca(OH)₂), ocurre una reacción química con proporciones exactas. La estequiometría te indica exactamente cuántos kilogramos de cada compuesto reaccionan sin desperdiciar producto.',
      keyTerms: [
        { term: 'Ley de Conservación de la Masa', definition: 'La materia no se crea ni se destruye en una reacción química: debe existir el mismo número de átomos de cada elemento en reactivos y productos.' },
        { term: 'Coeficiente Estequiométrico', definition: 'Número entero grande colocado DELANTE de una fórmula para balancear la ecuación (jamás cambies los subíndices internos de una fórmula!).' },
        { term: 'Reactivo Limitante', definition: 'Reactivo que se consume por completo primero y detiene la reacción, determinando la cantidad máxima de producto formado.' },
        { term: 'Rendimiento Porcentual', definition: 'Relación entre el producto real obtenido y el máximo teórico calculado: %R = (Real ÷ Teórico) × 100.' }
      ],
      sections: [
        {
          heading: '1. Balanceo por tanteo: orden infalible (M – NM – H – O)',
          paragraphs: [
            'Para balancear cualquier ecuación química sin enredarte, sigue este orden estricto: 1) Primero balancea los METALES (Ca, K, Mg, Al); 2) Luego los NO METALES distintos de H y O (N, P, S, C, Cl); 3) Después el HIDRÓGENO (H); 4) Por último verifica el OXÍGENO (O) —si hiciste bien los pasos 1–3, el oxígeno casi siempre cuadra solo.',
            'Regla inviolable: SOLO puedes modificar los coeficientes delante de las fórmulas, NUNCA los subíndices (cambiar H₂O a H₂O₂ transforma agua en agua oxigenada!).'
          ]
        },
        {
          heading: '2. El puente estequiométrico de 3 pasos (g A → mol A → mol B → g B)',
          paragraphs: [
            'Los coeficientes de una ecuación balanceada expresan razones en MOLES, nunca directamente en gramos. Por eso todo problema de estequiometría sigue el mismo puente de 3 pasos: 1) Convierte los gramos conocidos de A a moles (÷ MM_A); 2) Usa la razón molar de la ecuación balanceada para pasar de moles de A a moles de B; 3) Multiplica por MM_B para obtener los gramos de B.'
          ],
          highlight: 'Puente universal: Gramos A —(÷ MM_A)→ Moles A —(razón coeficientes)→ Moles B —(× MM_B)→ Gramos B.'
        }
      ],
      referenceTable: {
        title: 'Tipos de reacciones inorgánicas clave en agricultura',
        headers: ['Tipo de reacción', 'Esquema general', 'Ejemplo real en agronomía'],
        rows: [
          ['Síntesis / Combinación', 'A + B → AB', 'N₂ + 3 H₂ → 2 NH₃ (síntesis industrial de amoníaco)'],
          ['Descomposición', 'AB → A + B', 'CaCO₃ + calor → CaO + CO₂ (producción de cal viva)'],
          ['Neutralización ácido-base', 'Ácido + Base → Sal + H₂O', 'H₂SO₄ + Ca(OH)₂ → CaSO₄ + 2 H₂O'],
          ['Precipitación (doble desp.)', 'AB + CD → AD↓ + CB', 'Ca(NO₃)₂ + K₂SO₄ → CaSO₄↓ + 2 KNO₃ (tapona goteros!)']
        ]
      },
      formulas: [
        { label: 'Neutralización de acidez con cal', expression: 'CaCO₃ + 2 H⁺ → Ca²⁺ + H₂O + CO₂↑', note: '1 mol de CaCO₃ (100 g) neutraliza exactamente 2 moles de iones H⁺.' },
        { label: 'Rendimiento porcentual', expression: '% Rendimiento = (Masa real ÷ Masa teórica) × 100', note: 'En procesos industriales y de campo el rendimiento real suele ser < 100 %.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Balancea la ecuación de síntesis de amoníaco (base de todos los fertilizantes nitrogenados): N₂ + H₂ → NH₃',
          steps: [
            'Balancea el no metal N: hay 2 N a la izquierda, coloca un 2 delante de NH₃ ⇒ N₂ + H₂ → 2 NH₃.',
            'Balancea el H: ahora hay 2 × 3 = 6 átomos de H a la derecha, coloca un 3 delante de H₂ ⇒ N₂ + 3 H₂ → 2 NH₃.',
            'Verificación: 2 N y 6 H en ambos lados ✓.'
          ],
          answer: 'N₂ + 3 H₂ → 2 NH₃'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Según CaO + H₂O → Ca(OH)₂ (apagado de cal viva; MM CaO = 56 g/mol, MM Ca(OH)₂ = 74 g/mol), ¿cuántos kilogramos de cal apagada Ca(OH)₂ se producen a partir de 28 kg de cal viva CaO pura?',
          steps: [
            'Verifica balanceo: 1 Ca, 2 O, 2 H en ambos lados ✓ (razón molar 1 : 1).',
            'Paso 1 (a moles/kmol): 28 kg ÷ 56 kg/kmol = 0.50 kmol de CaO.',
            'Paso 2 (razón 1:1): se forman 0.50 kmol de Ca(OH)₂.',
            'Paso 3 (a masa): 0.50 kmol × 74 kg/kmol = 37 kg de Ca(OH)₂.'
          ],
          answer: '37 kg de hidróxido de calcio Ca(OH)₂'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Aplicar la razón estequiométrica directamente a gramos sin pasar primero por moles.',
          correction: 'La ecuación balanceada compara MOLES, jamás gramos; divide siempre por la Masa Molar primero.'
        },
        {
          mistake: 'Cambiar subíndices de las fórmulas para "hacer que cuadre" el balanceo.',
          correction: 'Los subíndices son fijos por valencia; solo coloca coeficientes delante de cada compuesto.'
        }
      ],
      agronomyConnection:
        'Explica reacciones de encalado, fabricación de fertilizantes (Haber-Bosch), neutralización de bicarbonatos en riego y precipitación de sales.',
      masteryChecklist: [
        'Balanceo ecuaciones químicas inorgánicas siguiendo el orden Metales → No metales → H → O.',
        'Resuelvo cálculos masa–masa siguiendo el puente g → mol → mol → g.',
        'Identifico el reactivo limitante y calculo el rendimiento porcentual.'
      ],
      practiceChecks: [
        {
          id: 'qi-m4-c1',
          question: 'Al balancear la neutralización H₃PO₄ + Ca(OH)₂ → Ca₃(PO₄)₂ + H₂O, ¿qué coeficiente lleva el agua (H₂O)?',
          options: ['1', '2', '3', '6'],
          correctIndex: 3,
          explanation: 'La ecuación balanceada es 2 H₃PO₄ + 3 Ca(OH)₂ → Ca₃(PO₄)₂ + 6 H₂O (12 H y 14 O en ambos lados).'
        },
        {
          id: 'qi-m4-c2',
          question: 'En la reacción N₂ + 3 H₂ → 2 NH₃, ¿cuántos moles de NH₃ se producen si reaccionan completamente 6 moles de H₂ con exceso de N₂?',
          options: ['9 moles', '2 moles', '4 moles', '6 moles'],
          correctIndex: 2,
          explanation: 'Por cada 3 moles de H₂ se forman 2 moles de NH₃: 6 × (2 ÷ 3) = 4 moles de NH₃.'
        }
      ]
    },
    {
      id: 'qi-m5',
      number: 5,
      level: 'Aplicado',
      readingTime: '22 min',
      accentHue: '#165a73',
      title: 'Soluciones Acuosas: Molaridad, ppm (mg/L) y Diluciones (C₁V₁ = C₂V₂)',
      subtitle: 'Prepara con precisión quirúrgica soluciones nutritivas de fertirriego, hidroponía y reactivos de laboratorio.',
      objectives: [
        'Calcular concentración de soluciones en Molaridad (mol/L), porcentaje masa/volumen (% m/v) y partes por millón (ppm = mg/L).',
        'Preparar soluciones diluidas a partir de soluciones madre concentradas usando C₁ · V₁ = C₂ · V₂.',
        'Calcular exactamente los gramos de fertilizante necesarios para alcanzar una meta de ppm de N, K o Ca en un tanque.'
      ],
      fieldHook:
        'En fertirriego e hidroponía las recetas se expresan en partes por millón (ppm): por ejemplo, 150 ppm de Nitrógeno y 200 ppm de Potasio en un tanque de 1,000 litros. Saber convertir ppm a gramos exactos de fertilizante es la competencia diaria de todo técnico en invernaderos.',
      keyTerms: [
        { term: 'Soluto y Solvente', definition: 'El soluto es la sustancia que se disuelve (sal/fertilizante) en menor proporción; el solvente es el medio que disuelve (agua en soluciones acuosas).' },
        { term: 'Molaridad (M)', definition: 'Número de moles de soluto disueltos por cada Litro total de solución: M = n (mol) ÷ V (L).' },
        { term: 'Partes por Millón (ppm)', definition: 'En soluciones acuosas diluidas, 1 ppm equivale exactamente a 1 miligramo de soluto por cada Litro de agua (1 ppm = 1 mg/L = 1 g / 1,000 L).' },
        { term: 'Solución Madre y Dilución', definition: 'Tanque concentrado (ej. 100×) que se inyecta con Venturi en la línea de riego siguiendo la ley de conservación C₁ · V₁ = C₂ · V₂.' }
      ],
      sections: [
        {
          heading: '1. Molaridad (M) y Partes por Millón (ppm): las dos unidades reinas',
          paragraphs: [
            'En laboratorio de suelos y química analítica la unidad estrella es la MOLARIDAD (M = moles de soluto ÷ litros de solución). Como n = m ÷ MM, para preparar un volumen V (en litros) de concentración M necesitas exactamente m = M × V × MM gramos de soluto.',
            'En campo y fertirriego la unidad reina es ppm (partes por millón). Memoriza esta equivalencia de oro que simplifica todo: en agua, 1 ppm = 1 mg/L = 1 gramo en 1,000 litros (1 m³). Es decir, si quieres 150 ppm de un nutriente puro en 1,000 L de agua, necesitas exactamente 150 gramos de nutriente puro!'
          ],
          highlight: 'Atajo maestro en fertirriego: 1 ppm = 1 mg/L = 1 g / m³. Luego divide los gramos de nutriente puro entre el porcentaje decimal del fertilizante para obtener los gramos de producto comercial.'
        },
        {
          heading: '2. Ley de Diluciones: C₁ · V₁ = C₂ · V₂',
          paragraphs: [
            'Cuando agregas agua pura para diluir una solución concentrada, la cantidad total de soluto no cambia —solo aumenta el volumen. Por eso C₁ · V₁ = C₂ · V₂ funciona con cualquier unidad consistente (M con M, ppm con ppm, % con %, y mL con mL o L con L).'
          ]
        }
      ],
      referenceTable: {
        title: 'Equivalencias prácticas de unidades de concentración',
        headers: ['Unidad', 'Definición', 'Equivalencia rápida en agua'],
        rows: [
          ['Molaridad (M)', 'mol soluto / L solución', 'g = M × V(L) × MM'],
          ['ppm', 'mg soluto / L solución', '1 ppm = 1 mg/L = 1 g en 1,000 L'],
          ['% m/v', 'g soluto / 100 mL solución', '1 % = 10 g/L = 10,000 ppm'],
          ['meq/L (análisis de agua)', 'mmol_carga / L', 'meq/L = (mg/L × valencia) ÷ Masa atómica']
        ]
      },
      formulas: [
        { label: 'Molaridad', expression: 'M = n ÷ V(L) = m(g) ÷ (MM × V(L))', note: 'V debe expresarse SIEMPRE en Litros (divide mL entre 1,000).' },
        { label: 'Dosis en fertirriego (ppm)', expression: 'Producto (g) = (ppm × V_litros) ÷ (%Nutriente × 10)', note: 'Deducción: ppm × L = mg; ÷ 1,000 = g puro; ÷ (% / 100) = g producto.' },
        { label: 'Ecuación de dilución', expression: 'C₁ · V₁ = C₂ · V₂', note: 'Despeja V₁ para saber cuántos mL de solución madre tomar.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: '¿Cuántos gramos de KCl (MM = 74.5 g/mol) necesitas para preparar 500 mL (0.5 L) de una solución 0.2 M?',
          steps: [
            'Calcula los moles requeridos: n = M × V = 0.2 mol/L × 0.5 L = 0.10 mol.',
            'Multiplica por la masa molar: m = 0.10 mol × 74.5 g/mol = 7.45 g de KCl.',
            'Disuelve en ~300 mL de agua y afora con matraz volumétrico exactamente hasta 500 mL.'
          ],
          answer: '7.45 gramos de KCl aforados a 500 mL'
        },
        {
          level: 'Intermedio',
          problem: 'Tienes una solución madre de ácido fosfórico al 85 % v/v y deseas preparar 1,000 mL de una solución diluida al 1.7 % v/v. ¿Qué volumen V₁ debes medir?',
          steps: [
            'Aplica C₁ · V₁ = C₂ · V₂ (ambas en % v/v): (85 %) × V₁ = (1.7 %) × (1,000 mL).',
            'Despeja V₁ = 1,700 ÷ 85 = 20 mL de la solución madre.',
            'Regla de seguridad: agrega SIEMPRE el ácido lentamente sobre el agua, nunca agua sobre ácido.'
          ],
          answer: '20 mL de ácido al 85 % v/v añadidos cuidadosamente sobre agua hasta completar 1,000 mL'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Deseas aportar 150 ppm de Nitrógeno en un tanque de 1,000 L de fertirriego usando Nitrato de Calcio (15.5 % N). ¿Cuántos gramos de fertilizante disuelves?',
          steps: [
            'Nitrógeno puro necesario en 1,000 L: 150 mg/L × 1,000 L = 150,000 mg = 150 g de N puro.',
            'Divide entre el porcentaje decimal de N (0.155): 150 ÷ 0.155 = 967.7 g.',
            'Verificación con atajo: (150 × 1,000) ÷ (15.5 × 10) = 150,000 ÷ 155 = 967.7 g.'
          ],
          answer: '967.7 gramos (~0.97 kg) de Nitrato de Calcio en el tanque de 1,000 L'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Verter agua directamente sobre un ácido concentrado (H₂SO₄ o H₃PO₄).',
          correction: 'La reacción exotérmica puede hervir y salpicar ácido a la cara. Regla de laboratorio: siempre ÁCIDO SOBRE AGUA (A sobre A, despacio).'
        },
        {
          mistake: 'Usar mililitros en lugar de litros en la fórmula de Molaridad M = n/V.',
          correction: 'Convierte siempre mL a Litros dividiendo entre 1,000 (250 mL = 0.25 L).'
        }
      ],
      agronomyConnection:
        'Es el cálculo central del fertirriego moderno, hidroponía, nutrición foliar y análisis de laboratorio de suelos.',
      masteryChecklist: [
        'Preparo soluciones molares (M) convirtiendo gramos, moles y litros con precisión.',
        'Resuelvo diluciones de soluciones madre con C₁V₁ = C₂V₂ respetando seguridad con ácidos.',
        'Calculo gramos exactos de fertilizante comercial para lograr cualquier concentración en ppm.'
      ],
      practiceChecks: [
        {
          id: 'qi-m5-c1',
          question: 'En agua de riego, ¿a cuántos gramos de nutriente puro por cada 1,000 litros (1 m³) equivale exactamente una concentración de 200 ppm?',
          options: ['20 gramos', '200 gramos', '2,000 gramos', '2 gramos'],
          correctIndex: 1,
          explanation: '1 ppm = 1 mg/L = 1 g/1,000 L; por lo tanto 200 ppm equivalen exactamente a 200 gramos en 1,000 litros.'
        },
        {
          id: 'qi-m5-c2',
          question: '¿Cuántos mililitros de una solución madre 4 M necesitas para preparar 200 mL de solución 0.5 M?',
          options: ['25 mL', '40 mL', '50 mL', '10 mL'],
          correctIndex: 0,
          explanation: 'C₁V₁ = C₂V₂ ⇒ 4 × V₁ = 0.5 × 200 = 100 ⇒ V₁ = 100 ÷ 4 = 25 mL.'
        }
      ]
    },
    {
      id: 'qi-m6',
      number: 6,
      level: 'Avanzado',
      readingTime: '22 min',
      accentHue: '#7a4520',
      title: 'Ácidos, Bases, Escala de pH/pOH y Neutralización (Encalado)',
      subtitle: 'Por qué el pH controla la disponibilidad de casi todos los nutrientes en el suelo y la eficacia de las fumigaciones.',
      objectives: [
        'Diferenciar ácidos y bases fuertes vs. débiles según Arrhenius y Brønsted-Lowry (donadores vs. aceptores de H⁺).',
        'Calcular pH, pOH, [H⁺] y [OH⁻] usando pH = −log₁₀[H⁺] y pH + pOH = 14.',
        'Explicar el efecto del pH en la disponibilidad de nutrientes del suelo (fósforo, aluminio, hierro) y la hidrólisis alcalina de agroquímicos.'
      ],
      fieldHook:
        'Un cafetal con pH 4.6 puede estar lleno de fertilizante fosforado y aun así mostrar plantas raquíticas: a pH tan bajo se libera Aluminio tóxico (Al³⁺) que quema las raíces e inmoviliza el Fósforo. A su vez, fumigar con agua alcalina (pH 8.5) destruye insecticidas en 30 minutos por hidrólisis alcalina.',
      keyTerms: [
        { term: 'Ácido y Base (Brønsted-Lowry)', definition: 'Ácido es toda especie capaz de donar un protón (H⁺); Base es toda especie capaz de aceptar un protón (ej. OH⁻, CO₃²⁻, HCO₃⁻).' },
        { term: 'Escala de pH (0 a 14)', definition: 'Logaritmo negativo base 10 de la concentración molar de protones: pH < 7 ácido, pH = 7 neutro, pH > 7 alcalino/básico.' },
        { term: 'Solución Amortiguadora (Buffer)', definition: 'Sistema químico (como humus/arcillas o ácido débil + su sal) que resiste cambios bruscos de pH al añadir ácidos o bases.' },
        { term: 'Hidrólisis Alcalina', definition: 'Degradación química acelerada de muchos plaguicidas cuando se mezclan en aguas con pH > 7.5, perdiendo su eficacia en el tanque.' }
      ],
      sections: [
        {
          heading: '1. Escala logarítmica de pH y relación con pOH',
          paragraphs: [
            'El agua pura se autoioniza ligeramente cumpliendo siempre Kw = [H⁺][OH⁻] = 1 × 10⁻¹⁴ (a 25 °C). Aplicando logaritmos obtenemos la relación fundamental pH + pOH = 14. Si una solución tiene [H⁺] = 1 × 10⁻⁵ M, su pH es 5.0 y su pOH es 9.0.',
            'Como la escala es logarítmica base 10, un suelo de pH 5.0 es 10 veces más ácido que uno de pH 6.0 y 100 veces más ácido que uno de pH 7.0. La mayoría de cultivos agrícolas prosperan en el rango óptimo de pH 5.8 a 6.8.'
          ],
          highlight: 'Rango de oro en agronomía: pH 5.5–6.5 en suelo y agua de aspersión/fertirriego. Debajo de 5.2 aparece toxicidad por Aluminio (Al³⁺); arriba de 7.5 se bloquean Hierro, Zinc, Manganeso y Fósforo.'
        },
        {
          heading: '2. Química del encalado y regulación de pH del agua',
          paragraphs: [
            'Para corregir suelos ácidos se aplica cal agrícola (CaCO₃) o dolomita (CaMg(CO₃)₂): el ion carbonato CO₃²⁻ reacciona con el H⁺ formando agua y CO₂ gas, mientras el Ca²⁺ desplaza el Al³⁺ tóxico precipitándolo como Al(OH)₃ inofensivo. A la inversa, para bajar el pH de aguas alcalinas de riego (pH 8.0) hasta 6.0, se inyectan dosis calculadas de ácido fosfórico (H₃PO₄), nítrico (HNO₃) o sulfúrico (H₂SO₄).'
          ]
        }
      ],
      referenceTable: {
        title: 'Efecto del pH del suelo sobre la nutrición y manejo agronómico',
        headers: ['Rango de pH', 'Clasificación', 'Problema químico principal', 'Corrección agronómica'],
        rows: [
          ['< 5.2', 'Fuertemente ácido', 'Toxicidad de Al³⁺ y Mn²⁺; bloqueo de P y Ca', 'Encalado con CaCO₃ o dolomita'],
          ['5.8 – 6.8', 'Óptimo general', 'Máxima disponibilidad simultánea de NPK y micros', 'Mantener con materia orgánica y monitoreo'],
          ['7.5 – 8.5', 'Alcalino / Calcáreo', 'Precipitación de Fe, Zn, Mn, B y P (clorosis férrica)', 'Fertilizantes ácidos, azufre elemental y quelatos'],
          ['Agua > 7.5', 'Agua alcalina de mezcla', 'Hidrólisis alcalina de insecticidas y taponamiento', 'Acidificar agua a pH 5.5–6.2 antes de mezclar']
        ]
      },
      formulas: [
        { label: 'pH y pOH', expression: 'pH = −log₁₀[H⁺]   |   pOH = −log₁₀[OH⁻]   |   pH + pOH = 14', note: 'De forma inversa: [H⁺] = 10^(−pH) mol/L.' },
        { label: 'Constante del agua (25 °C)', expression: 'Kw = [H⁺] · [OH⁻] = 1 × 10⁻¹⁴', note: 'A pH 7 (neutro), [H⁺] = [OH⁻] = 1 × 10⁻⁷ M.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Una solución diluida de ácido nítrico (ácido fuerte, se disocia 100 %) tiene [H⁺] = 1 × 10⁻³ M. Calcula su pH, su pOH y [OH⁻].',
          steps: [
            'pH = −log₁₀(10⁻³) = 3.0 (fuertemente ácida).',
            'pOH = 14 − pH = 14 − 3.0 = 11.0.',
            '[OH⁻] = 10^(−11) M.'
          ],
          answer: 'pH = 3.0, pOH = 11.0, [OH⁻] = 1 × 10⁻¹¹ M'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Vas a fumigar un insecticida sensible a hidrólisis alcalina usando agua de pozo con pH 8.3. ¿Qué paso químico debes realizar ANTES de agregar el insecticida al tanque?',
          steps: [
            'Mide el pH del agua con potenciómetro o tiras reactivas (8.3 es alcalino).',
            'Agrega primero un regulador/acidificante (ácido cítrico o ácido fosfórico) hasta bajar el agua a pH 5.5–6.0.',
            'Solo cuando el pH ya esté ajustado añade el insecticida y agita. (Si lo echas después, la hidrólisis ya comenzó!).'
          ],
          answer: 'Acidificar el agua a pH 5.5–6.0 ANTES de agregar el agroquímico al tanque'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Agregar el corrector de pH al tanque DESPUÉS de haber disuelto el insecticida.',
          correction: 'La hidrólisis alcalina comienza al instante; el pH del agua SIEMPRE se corrige como paso número 1 antes de añadir cualquier ingrediente activo.'
        },
        {
          mistake: 'Aplicar cal agrícola el mismo día que se siembra esperando cambio inmediato de pH.',
          correction: 'El CaCO₃ es poco soluble y requiere humedad y 30 a 60 días antes de la siembra para reaccionar por completo en el suelo.'
        }
      ],
      agronomyConnection:
        'Directamente conectado con Edafología II (encalado y acidez), Fertilidad de Suelos, Fertirriego y Sanidad Vegetal.',
      masteryChecklist: [
        'Calculo pH, pOH, [H⁺] y [OH⁻] usando logaritmos y la relación pH + pOH = 14.',
        'Explico cómo el pH < 5.2 libera Al³⁺ tóxico y el pH > 7.5 bloquea Fe, Zn y P.',
        'Aplico la corrección de pH del agua antes de mezclar agroquímicos o fertirriego.'
      ],
      practiceChecks: [
        {
          id: 'qi-m6-c1',
          question: 'Si una solución nutritiva tiene pH = 6.0, ¿cuál es su valor de pOH y su concentración [H⁺]?',
          options: ['pOH = 6.0 y [H⁺] = 6 M', 'pOH = 14 y [H⁺] = 10⁶ M', 'pOH = 4.0 y [H⁺] = 1 × 10⁻⁸ M', 'pOH = 8.0 y [H⁺] = 1 × 10⁻⁶ M'],
          correctIndex: 3,
          explanation: 'pOH = 14 − 6.0 = 8.0, y [H⁺] = 10^(−pH) = 1 × 10⁻⁶ M.'
        },
        {
          id: 'qi-m6-c2',
          question: '¿Qué problema químico ocurre en suelos muy ácidos (pH < 5.2) afectando severamente a las raíces y al fósforo?',
          options: [
            'Precipitación de nitrato de potasio',
            'Exceso de carbonato de calcio',
            'Solubilización de Aluminio tóxico (Al³⁺) que daña raíces e inmoviliza el Fósforo',
            'Aumento de la actividad de bacterias Rhizobium'
          ],
          correctIndex: 2,
          explanation: 'Debajo de pH 5.2 el aluminio se vuelve soluble (Al³⁺), atrofia las raíces y fija el fósforo en formas insolubles.'
        }
      ]
    },
    {
      id: 'qi-m7',
      number: 7,
      level: 'Profundización',
      readingTime: '21 min',
      accentHue: '#38466e',
      title: 'Equilibrio Químico, Solubilidad e Incompatibilidad de Fertilizantes',
      subtitle: 'Evita taponar miles de goteros aprendiendo qué sales precipitan al mezclarse en un mismo tanque.',
      objectives: [
        'Comprender el equilibrio químico dinámico y el Principio de Le Chatelier frente a cambios de concentración o temperatura.',
        'Aplicar las reglas básicas de solubilidad en agua para predecir reacciones de precipitación.',
        'Diseñar sistemas de doble tanque (Tanque A y Tanque B) en fertirriego evitando precipitados insolubles de calcio.'
      ],
      fieldHook:
        'Un error de 30 segundos en un invernadero —mezclar Nitrato de Calcio con Sulfato de Magnesio o Fosfato Monoamónico en el mismo tanque madre— forma yeso (CaSO₄) y fosfato de calcio (Ca₃(PO₄)₂) sólidos blancos que tapan por completo todos los goteros de la finca.',
      keyTerms: [
        { term: 'Equilibrio Químico (⇌)', definition: 'Estado dinámico en una reacción reversible donde la velocidad directa iguala a la inversa y las concentraciones permanecen constantes.' },
        { term: 'Principio de Le Chatelier', definition: 'Si un sistema en equilibrio es perturbado (por concentración, presión o temperatura), se desplaza en el sentido que contrarresta dicha perturbación.' },
        { term: 'Precipitado (↓)', definition: 'Sólido insoluble que se forma súbitamente al mezclar dos soluciones acuosas cuyos iones forman una sal de bajísima solubilidad (Kps bajo).' },
        { term: 'Regla de Tanques A y B', definition: 'Separación obligatoria en fertirriego concentrado: Tanque A lleva Calcio (Ca²⁺) y quelatos; Tanque B lleva Fosfatos (PO₄³⁻) y Sulfatos (SO₄²⁻).' }
      ],
      sections: [
        {
          heading: '1. Reglas de solubilidad que salvan tus sistemas de riego',
          paragraphs: [
            'Algunas reglas químicas simples predicen al instante si una mezcla se disuelve limpia o forma lodo sólido: 1) Todas las sales de Nitrato (NO₃⁻), Amonio (NH₄⁺), Sodio (Na⁺) y Potasio (K⁺) son ALTAMENTE SOLUBLES (nunca precipitan); 2) Casi todos los Fosfatos (PO₄³⁻) y Carbonatos (CO₃²⁻) son INSOLUBLES (excepto los de Na⁺, K⁺ y NH₄⁺); 3) Los Sulfatos (SO₄²⁻) son solubles, EXCEPTO con Calcio (CaSO₄, yeso poco soluble) y Bario.',
            'De aquí nace la ley suprema del fertirriego: jamás mezcles Calcio concentrado con Sulfatos ni con Fosfatos en el mismo tanque!'
          ],
          highlight: 'Ley de Oro de Compatibilidad: Tanque A = Nitrato de Calcio (y Nitrato de Potasio / Hierro). Tanque B = Fosfatos (MAP/MKP) + Sulfatos (MgSO₄, K₂SO₄) + Micronutrientes. Tanque C = Ácido.'
        },
        {
          heading: '2. Efecto de la temperatura en la solubilidad y Le Chatelier',
          paragraphs: [
            'La solubilidad de la mayoría de fertilizantes sólidos AUMENTA con la temperatura del agua. Además, fertilizantes como la Urea y el Nitrato de Potasio tienen disolución ENDOTÉRMICA (enfrían el agua del tanque al disolverse), lo que hace más lenta la disolución si echas todo el saco de golpe en agua fría. Disolver con agitación constante y sin rebasar el límite de solubilidad (g/L) evita cristales en el fondo.'
          ]
        }
      ],
      referenceTable: {
        title: 'Matriz de compatibilidad química en tanques concentrados de fertirriego',
        headers: ['Mezcla concentrada en el mismo tanque', '¿Compatible?', 'Resultado químico'],
        rows: [
          ['Ca(NO₃)₂ + KNO₃', 'SÍ ✓', 'Todos los nitratos y sales de K son 100 % solubles'],
          ['Ca(NO₃)₂ + MgSO₄', 'NO ✗ (Precipita)', 'Forma sulfato de calcio insoluble (CaSO₄↓ — yeso)'],
          ['Ca(NO₃)₂ + KH₂PO₄ (MKP)', 'NO ✗ (Precipita)', 'Forma fosfato de calcio insoluble (Ca₃(PO₄)₂↓)'],
          ['MgSO₄ + KH₂PO₄ + K₂SO₄', 'SÍ ✓', 'Compatibles juntos en el Tanque B'],
          ['Agua con HCO₃⁻ + Ca²⁺ a pH > 7.5', 'NO ✗ (Incrusta)', 'Forma sarro de CaCO₃↓ que obstruye goteros']
        ]
      },
      formulas: [
        { label: 'Reacción indeseada en tanque', expression: 'Ca²⁺(ac) + SO₄²⁻(ac) → CaSO₄(s)↓   (Precipitado blanco)', note: 'Solución: separar Ca(NO₃)₂ en Tanque A y sulfatos/fosfatos en Tanque B.' },
        { label: 'Constante de equilibrio', expression: 'aA + bB ⇌ cC + dD   ⇒   K_eq = ([C]^c · [D]^d) ÷ ([A]^a · [B]^b)', note: 'Indica hacia qué lado está favorecida la reacción en equilibrio.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Tienes 4 fertilizantes solubles para preparar soluciones madre concentradas: Nitrato de Calcio Ca(NO₃)₂, Sulfato de Magnesio MgSO₄, Fosfato Monopotásico KH₂PO₄ y Nitrato de Potasio KNO₃. Distribúyelos correctamente en Tanque A y Tanque B.',
          steps: [
            'Coloca el Nitrato de Calcio Ca(NO₃)₂ en el Tanque A.',
            'Coloca todos los Fosfatos (KH₂PO₄) y Sulfatos (MgSO₄) juntos en el Tanque B (así jamás tocan al Ca²⁺ en alta concentración).',
            'El Nitrato de Potasio (KNO₃) es compatible con ambos tanques: suele ponerse en el A o repartirse para equilibrar el peso de sales.'
          ],
          answer: 'Tanque A: Ca(NO₃)₂ (+ KNO₃)   |   Tanque B: KH₂PO₄ + MgSO₄'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Al inyectar los tanques A y B por separado en la línea principal de riego (diluidos 100 veces), ¿por qué YA NO precipitan al encontrarse dentro de la tubería?',
          steps: [
            'La precipitación ocurre únicamente cuando el producto de concentraciones [Ca²⁺][SO₄²⁻] supera la constante del producto de solubilidad (Kps).',
            'Al diluirse 100 veces en el caudal de riego, las concentraciones quedan muy por debajo del Kps y todos los iones permanecen disueltos llegando limpios a la raíz.'
          ],
          answer: 'Porque tras la dilución 100× en la tubería sus concentraciones quedan por debajo del límite de saturación (Kps)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Ahorrar comprando un solo tanque madre y mezclar Calcio con Sulfato de Magnesio para "ver si se disuelve".',
          correction: 'La química no negocia: siempre formará precipitado blanco CaSO₄↓ tapando filtros y goteros.'
        },
        {
          mistake: 'Olvidar que los fertilizantes de fósforo también precipitan fuertemente con el calcio.',
          correction: 'Separa siempre el Calcio de TANTO fosfatos COMO sulfatos.'
        }
      ],
      agronomyConnection:
        'Ahorra miles de quetzales en mantenimiento de riego por goteo, hidroponía y preparación segura de mezclas foliares.',
      masteryChecklist: [
        'Aplico las reglas de solubilidad para identificar pares de iones que precipitan.',
        'Distribuyo cualquier receta de fertirriego en Tanque A y Tanque B sin incompatibilidades.',
        'Explico por qué las sales no precipitan al diluirse 100× en la línea de riego.'
      ],
      practiceChecks: [
        {
          id: 'qi-m7-c1',
          question: '¿Qué par de fertilizantes NO debes mezclar jamás en un mismo tanque madre concentrado porque precipitan formando yeso sólido?',
          options: [
            'Nitrato de Calcio + Nitrato de Potasio',
            'Nitrato de Calcio + Sulfato de Magnesio',
            'Sulfato de Magnesio + Sulfato de Potasio',
            'Urea + Nitrato de Potasio'
          ],
          correctIndex: 1,
          explanation: 'El Ca²⁺ y el SO₄²⁻ en alta concentración forman CaSO₄↓ insoluble, tapando filtros y goteros.'
        },
        {
          id: 'qi-m7-c2',
          question: '¿Cuál familia de sales es SIEMPRE altamente soluble en agua (sin excepciones comunes en fertirriego)?',
          options: ['Los nitratos (NO₃⁻)', 'Los hidróxidos de hierro', 'Los carbonatos (CO₃²⁻)', 'Los fosfatos de calcio'],
          correctIndex: 0,
          explanation: 'Todas las sales de nitrato (NO₃⁻) son completamente solubles en agua.'
        }
      ]
    },
    {
      id: 'qi-m8',
      number: 8,
      level: 'Dominio',
      readingTime: '22 min',
      accentHue: '#1f5e3e',
      title: 'Reacciones Redox, Calidad Química del Agua de Riego y Suelo',
      subtitle: 'Integra toda la química inorgánica interpretando análisis de agua (CE, RAS, bicarbonatos) y procesos redox del suelo.',
      objectives: [
        'Distinguir oxidación (pérdida de electrones) y reducción (ganancia de electrones) en ciclos del nitrógeno y hierro del suelo.',
        'Interpretar los parámetros químicos clave de un análisis de agua de riego: CE (salinidad), pH, bicarbonatos (HCO₃⁻) y RAS (sodicidad).',
        'Integrar estequiometría, pH y solubilidad para diagnosticar problemas reales de calidad de agua y suelo.'
      ],
      fieldHook:
        'Un productor riega su invernadero con agua de pozo que se ve "cristalina", pero a los 3 meses las hojas se queman por los bordes y el suelo se vuelve duro e impermeable. El análisis químico revela alta Conductividad Eléctrica (sales) y exceso de Sodio (RAS alto): la química inorgánica diagnostica lo que el ojo no ve.',
      keyTerms: [
        { term: 'Oxidación y Reducción (Redox)', definition: 'Oxidación es pérdida de electrones (aumenta estado de oxidación); Reducción es ganancia de electrones (disminuye estado de oxidación). Siempre ocurren juntas.' },
        { term: 'Conductividad Eléctrica (CE)', definition: 'Medida en dS/m (o mS/cm) de la concentración total de sales disueltas en agua o suelo; a mayor CE, mayor riesgo de estrés osmótico.' },
        { term: 'RAS (Relación de Adsorción de Sodio)', definition: 'Índice que compara el Sodio (Na⁺) frente al Calcio y Magnesio del agua; un RAS alto dispersa arcillas y sella la infiltración del suelo.' },
        { term: 'Bicarbonatos (HCO₃⁻)', definition: 'Aniones que elevan el pH del agua y precipitan el Calcio como sarro (CaCO₃), bloqueando emisores de riego y hierro foliar.' }
      ],
      sections: [
        {
          heading: '1. Procesos Redox en el suelo: nitrificación y disponibilidad de Hierro',
          paragraphs: [
            'En un suelo bien aireado (con O₂) dominan las reacciones de OXIDACIÓN: las bacterias oxidan el amonio (NH₄⁺, N = −3) a nitrato (NO₃⁻, N = +5), y el Hierro se oxida a Fe³⁺ (poco soluble, color rojizo-anaranjado en suelos bien drenados).',
            'En un suelo inundado sin oxígeno dominan las REDUCCIONES: el Fe³⁺ se reduce a Fe²⁺ (soluble, dando color gris/azulado a suelos mal drenados) y las bacterias desnitrificantes reducen el NO₃⁻ hasta gas N₂ que se pierde a la atmósfera.'
          ]
        },
        {
          heading: '2. Cómo leer un análisis químico de agua de riego (CE, RAS y HCO₃⁻)',
          paragraphs: [
            'Cuatro cifras resumen la aptitud química del agua agrícola: 1) CE < 0.75 dS/m = agua excelente sin restricción; 0.75–2.0 dS/m = precaución en cultivos sensibles (fresa, frijol); > 3.0 dS/m = restricción severa. 2) pH ideal 6.0–7.0.',
            '3) Bicarbonatos (HCO₃⁻) > 1.5–2.0 meq/L exigen neutralización con ácido para evitar incrustaciones de sarro en goteros. 4) RAS = Na⁺ ÷ √((Ca²⁺ + Mg²⁺)/2) (todo en meq/L): si el sodio domina demasiado (RAS > 6–9), destruye la estructura del suelo; se corrige aplicando YESO AGRÍCOLA (CaSO₄·2H₂O) para aportar Ca²⁺ que desplace al Na⁺.'
          ],
          highlight: 'Aproximación rápida en campo: Sales Totales Disueltas (STD en mg/L o ppm) ≈ CE (en dS/m) × 640.'
        }
      ],
      referenceTable: {
        title: 'Guía FAO de interpretación rápida de calidad química del agua de riego',
        headers: ['Parámetro', 'Sin restricción', 'Restricción moderada', 'Restricción severa'],
        rows: [
          ['Salinidad CE (dS/m)', '< 0.7', '0.7 – 3.0', '> 3.0'],
          ['Sales Totales STD (ppm)', '< 450', '450 – 2,000', '> 2,000'],
          ['Sodicidad (RAS)', '< 3', '3 – 9', '> 9 (requiere yeso CaSO₄)'],
          ['Bicarbonatos HCO₃⁻ (meq/L)', '< 1.5', '1.5 – 8.5', '> 8.5 (requiere acidificación)'],
          ['Cloruros Cl⁻ (meq/L)', '< 4', '4 – 10', '> 10 (toxicidad en aguacate/fresa)']
        ]
      },
      formulas: [
        { label: 'Relación de Adsorción de Sodio (RAS)', expression: 'RAS = [Na⁺] ÷ √( ([Ca²⁺] + [Mg²⁺]) ÷ 2 )', note: 'Todas las concentraciones deben ingresarse en meq/L.' },
        { label: 'Estimación de Sales Totales', expression: 'STD (ppm o mg/L) ≈ CE (dS/m) × 640', note: 'Permite estimar gramos de sales que aporta cada metro cúbico de agua de riego.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Un agua de pozo reporta Na⁺ = 6 meq/L, Ca²⁺ = 5 meq/L y Mg²⁺ = 3 meq/L. Calcula su índice RAS.',
          steps: [
            'Promedia Ca²⁺ + Mg²⁺: (5 + 3) ÷ 2 = 4.',
            'Saca la raíz cuadrada: √4 = 2.',
            'Divide Na⁺ entre esa raíz: RAS = 6 ÷ 2 = 3.0 (límite entre sin restricción y moderado).'
          ],
          answer: 'RAS = 3.0'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un análisis de agua de riego reporta CE = 1.5 dS/m. Estima las sales totales disueltas (ppm) y cuántos kilogramos de sales entran al suelo al aplicar un riego de 500 m³ en una hectárea.',
          steps: [
            'Sales disueltas: STD ≈ 1.5 × 640 = 960 ppm (= 960 mg/L = 0.96 kg/m³).',
            'Sales aportadas en 500 m³: 500 m³ × 0.96 kg/m³ = 480 kg de sales por hectárea en ese riego.',
            'Conclusión: con CE = 1.5 dS/m es indispensable incluir fracción de lavado y drenaje para no salinizar la parcela.'
          ],
          answer: '960 ppm de STD (≈ 480 kg de sales aportados en 500 m³)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Confundir los signos de oxidación y reducción (pensar que "reducirse" significa perder electrones).',
          correction: 'Regla mnemotécnica: REDUCCIÓN reduce el número de oxidación porque GANA electrones (cargas negativas); OXIDACIÓN pierde electrones y sube el número.'
        },
        {
          mistake: 'Aplicar cal (CaCO₃) en un suelo sódico alcalino (pH 8.5) en lugar de yeso (CaSO₄·2H₂O).',
          correction: 'La cal no se disuelve a pH 8.5 y empeora la alcalinidad; para desplazar sodio en suelos alcalinos se usa YESO agrícola.'
        }
      ],
      agronomyConnection:
        'Conecta Química Inorgánica directamente con Química Orgánica (2.º), Edafología II (5.º), Fertilidad de Suelos (8.º) y Gestión del Agua de Riego (9.º).',
      masteryChecklist: [
        'Identifico oxidación y reducción en reacciones del nitrógeno y hierro del suelo.',
        'Calculo el RAS y estimo STD (ppm) a partir de la Conductividad Eléctrica (CE).',
        'Recomiendo acidificación para bicarbonatos altos y yeso agrícola para exceso de sodio.'
      ],
      practiceChecks: [
        {
          id: 'qi-m8-c1',
          question: 'Si un agua de riego tiene Na⁺ = 9 meq/L, Ca²⁺ = 10 meq/L y Mg²⁺ = 8 meq/L, ¿cuál es su índice RAS?',
          options: ['9.0', '0.5', '1.0', '3.0'],
          correctIndex: 3,
          explanation: '(Ca + Mg)/2 = (10 + 8)/2 = 9; √9 = 3; RAS = 9 ÷ 3 = 3.0.'
        },
        {
          id: 'qi-m8-c2',
          question: '¿Qué enmienda química se aplica para aportar Ca²⁺ y desplazar exceso de Sodio en un suelo alcalino sin subir más el pH?',
          options: ['Bicarbonato de sodio', 'Cal viva (CaO)', 'Yeso agrícola (CaSO₄·2H₂O)', 'Hidróxido de sodio (NaOH)'],
          correctIndex: 2,
          explanation: 'El yeso agrícola aporta calcio soluble que desplaza el sodio intercambiable sin elevar el pH.'
        }
      ]
    }
  ],
  approvalExam: [
    {
      id: 'ex-qi-1',
      question: '¿Cuántos protones, neutrones y electrones tiene el ion Calcio ⁴⁰₂₀Ca²⁺?',
      options: ['20 p⁺, 20 n⁰, 22 e⁻', '20 p⁺, 20 n⁰, 18 e⁻', '18 p⁺, 22 n⁰, 20 e⁻', '40 p⁺, 20 n⁰, 18 e⁻'],
      correctIndex: 1,
      explanation: 'Z = 20 (20 p⁺), A − Z = 20 n⁰, y carga +2 significa que perdió 2 electrones ⇒ 18 e⁻.',
      courseName: 'Química Inorgánica'
    },
    {
      id: 'ex-qi-2',
      question: '¿Cuál es la fórmula química correcta del Nitrato de Calcio usado en fertirriego?',
      options: ['Ca(NO₃)₂', 'Ca(NO₂)₂', 'CaNO₃', 'Ca₂NO₃'],
      correctIndex: 0,
      explanation: 'Ca²⁺ requiere dos aniones nitrato NO₃⁻ para neutralidad eléctrica: Ca(NO₃)₂.',
      courseName: 'Química Inorgánica'
    },
    {
      id: 'ex-qi-3',
      question: '¿Cuántos moles de Urea CO(NH₂)₂ (MM = 60 g/mol) están contenidos en 300 gramos?',
      options: ['50 moles', '180 moles', '0.2 moles', '5 moles'],
      correctIndex: 3,
      explanation: 'n = 300 g ÷ 60 g/mol = 5 moles.',
      courseName: 'Química Inorgánica'
    },
    {
      id: 'ex-qi-4',
      question: 'En la ecuación balanceada N₂ + 3 H₂ → 2 NH₃, ¿cuántos moles de NH₃ se obtienen a partir de 9 moles de H₂?',
      options: ['13.5 moles', '3 moles', '6 moles', '9 moles'],
      correctIndex: 2,
      explanation: '9 × (2 ÷ 3) = 6 moles de NH₃.',
      courseName: 'Química Inorgánica'
    },
    {
      id: 'ex-qi-5',
      question: 'En un tanque de 1,000 L de agua, ¿cuántos gramos de nitrógeno puro equivalen a 120 ppm?',
      options: ['12 gramos', '120 gramos', '1,200 gramos', '0.12 gramos'],
      correctIndex: 1,
      explanation: '1 ppm = 1 mg/L = 1 g/1,000 L ⇒ 120 ppm equivalen a 120 g en 1,000 L.',
      courseName: 'Química Inorgánica'
    },
    {
      id: 'ex-qi-6',
      question: 'Si una solución tiene [H⁺] = 1 × 10⁻⁵ M, ¿cuál es su pH y su pOH?',
      options: ['pH = 5 y pOH = 9', 'pH = 9 y pOH = 5', 'pH = 5 y pOH = 5', 'pH = −5 y pOH = 19'],
      correctIndex: 0,
      explanation: 'pH = −log₁₀(10⁻⁵) = 5; pOH = 14 − 5 = 9.',
      courseName: 'Química Inorgánica'
    },
    {
      id: 'ex-qi-7',
      question: '¿Por qué NO se deben mezclar Nitrato de Calcio y Sulfato de Magnesio en el mismo tanque madre concentrado?',
      options: [
            'Porque se evapora el nitrógeno en segundos',
            'Porque bajan el pH a cero',
            'Porque explotan al contacto con el aire',
            'Porque Ca²⁺ y SO₄²⁻ forman sulfato de calcio (yeso) insoluble que tapa goteros y filtros'
          ],
      correctIndex: 3,
      explanation: 'Ca²⁺ + SO₄²⁻ → CaSO₄↓ precipitado blanco; siempre deben separarse en Tanque A y Tanque B.',
      courseName: 'Química Inorgánica'
    },
    {
      id: 'ex-qi-8',
      question: 'Un agua de riego tiene Na⁺ = 8 meq/L, Ca²⁺ = 4 meq/L y Mg²⁺ = 4 meq/L. ¿Cuál es su índice RAS?',
      options: ['1.0', '2.0', '4.0', '8.0'],
      correctIndex: 2,
      explanation: '(4 + 4)/2 = 4; √4 = 2; RAS = 8 ÷ 2 = 4.0.',
      courseName: 'Química Inorgánica'
    }
  ]
};
