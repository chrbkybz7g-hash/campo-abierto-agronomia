import type { DeepProgressiveCourse } from '../progressiveCourses';

export const QUIMICA_ORGANICA_COURSE: DeepProgressiveCourse = {
  courseName: 'Química Orgánica',
  tagline:
    'Ruta universitaria completa en 8 módulos: desde hibridación del carbono, hidrocarburos y grupos funcionales hasta ácidos húmicos/CIC, reacciones, formulaciones agroquímicas, biomoléculas y química agrícola sostenible.',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [
    {
      id: 'qo-m1',
      number: 1,
      level: 'Desde Cero',
      readingTime: '20 min',
      accentHue: '#0e6b6b',
      title: 'El Átomo de Carbono, Tetravalencia, Hibridación y Fórmulas Estructurales',
      subtitle:
        'De la Química Inorgánica al mundo orgánico: cómo 4 electrones de valencia construyen toda la biomasa vegetal y los agroquímicos.',
      objectives: [
        'Explicar la tetravalencia del carbono (Z = 6) y su capacidad de concatenación para formar cadenas lineales, ramificadas y cíclicas.',
        'Determinar la hibridación (sp³, sp², sp), la geometría molecular, los ángulos de enlace y el conteo de enlaces σ y π de cualquier átomo de carbono.',
        'Representar e interpretar moléculas orgánicas mediante fórmulas moleculares, desarrolladas, semidesarrolladas y esqueléticas, calculando su grado de insaturación (GI).'
      ],
      fieldHook:
        'Cerca del 95 % de la materia seca de cualquier cultivo es carbono, hidrógeno y oxígeno enlazados covalentemente: desde la cutícula cerosa que protege hojas de aguacate Hass y café en Sacatepéquez hasta los aceites parafínicos agrícolas aplicados contra escamas, toda su función nace de la geometría 3D del carbono.',
      keyTerms: [
        {
          term: 'Tetravalencia del Carbono',
          definition:
            'Capacidad del carbono (Z = 6, configuración 1s² 2s² 2p²) de formar exactamente cuatro enlaces covalentes en moléculas neutras para completar su octeto.'
        },
        {
          term: 'Hibridación (sp³, sp², sp)',
          definition:
            'Combinación de orbitales atómicos 2s y 2p del carbono que produce orbitales híbridos equivalentes responsables de las geometrías tetraédrica (109.5°), trigonal plana (120°) y lineal (180°).'
        },
        {
          term: 'Enlace Sigma (σ) y Pi (π)',
          definition:
            'El enlace σ surge del traslape frontal de orbitales (fuerte, permite rotación en enlaces simples); el enlace π surge del traslape lateral de orbitales p paralelos y restringe la rotación en dobles y triples enlaces.'
        },
        {
          term: 'Fórmula Esquelética (Zig-Zag)',
          definition:
            'Representación condensada donde cada vértice y extremo simboliza un átomo de carbono con sus hidrógenos implícitos para sumar 4 enlaces, mientras heteroátomos (O, N, P, S) y sus H se escriben siempre explícitos.'
        }
      ],
      sections: [
        {
          heading: '1. Del enlace covalente a la arquitectura del carbono (concatenación)',
          paragraphs: [
            'En Química Inorgánica estudiamos cómo los metales transfieren electrones a los no metales formando sales iónicas y cómo la urea CO(NH₂)₂ une no metales mediante enlaces covalentes. La Química Orgánica profundiza en el protagonista de los enlaces covalentes: el carbono (Z = 6), situado en el centro de la Tabla Periódica con electronegatividad intermedia (2.5) y cuatro electrones de valencia.',
            'En lugar de ganar o perder cuatro electrones, el carbono los comparte formando enlaces C−C extraordinariamente estables (~347 kJ/mol). Esta propiedad —llamada concatenación— le permite construir esqueletos lineales, ramificados y anillos de cientos de átomos que forman azúcares, celulosa, hormonas vegetales, humus del suelo y moléculas sintéticas de protección de cultivos.'
          ]
        },
        {
          heading: '2. Hibridación sp³, sp² y sp: geometría y conteo de enlaces σ y π',
          paragraphs: [
            'Para explicar por qué el metano CH₄ tiene cuatro enlaces idénticos orientados a 109.5°, el carbono mezcla sus orbitales 2s y 2p mediante hibridación. Cuando se enlaza a cuatro átomos por enlaces simples adopta hibridación sp³ (geometría tetraédrica, presente en ceras foliares y aceites minerales); cuando forma un doble enlace adopta sp² (geometría trigonal plana de 120°, como en la fitohormona etileno H₂C=CH₂ o el grupo carbonilo C=O).',
            'Cuando el carbono participa en un triple enlace (como en el acetileno HC≡CH o en grupos nitrilo −C≡N) o en dos dobles enlaces acumulados (como el CO₂ fijado en fotosíntesis), emplea hibridación sp con geometría lineal de 180°. Identificar la hibridación predice de inmediato si una molécula es rígida y plana o flexible en tres dimensiones.'
          ],
          highlight:
            'Regla rápida de conteo: enlace simple = 1 σ; enlace doble = 1 σ + 1 π; enlace triple = 1 σ + 2 π. Para saber la hibridación de un carbono cuenta los átomos unidos a él (regiones electrónicas): 4 → sp³, 3 → sp², 2 → sp.'
        },
        {
          heading: '3. Fórmulas estructurales y Grado de Insaturación (GI)',
          paragraphs: [
            'Una fórmula molecular como C₃H₈O solo indica cuántos átomos hay, pero en agronomía necesitamos conocer su conectividad exacta. Por eso las fichas técnicas de agroquímicos y textos de bioquímica usan fórmulas semidesarrolladas (CH₃−CH(OH)−CH₃) y fórmulas esqueléticas en zig-zag que muestran rápidamente anillos, dobles enlaces y grupos reactivos sin saturar el dibujo con letras C y H.',
            'Una herramienta poderosa para deducir la arquitectura a partir de una fórmula molecular es el Grado de Insaturación (GI o DBE): GI = C − H/2 + N/2 − X/2 + 1 (donde X son halógenos F, Cl, Br, I, y el oxígeno o azufre no se incluyen). Cada unidad entera de GI equivale exactamente a un anillo cerrado o a un enlace π presente en la molécula.'
          ]
        }
      ],
      referenceTable: {
        title: 'Resumen de hibridación del carbono en moléculas orgánicas agrícolas',
        headers: ['Hibridación', 'Enlaces del C', 'Geometría y ángulo', 'Ejemplo agronómico'],
        rows: [
          ['sp³', '4 simples (4 σ, 0 π)', 'Tetraédrica (~109.5°)', 'Metano (CH₄), aceites parafínicos, ceras foliares'],
          ['sp²', '1 doble + 2 simples (3 σ, 1 π)', 'Trigonal plana (~120°)', 'Etileno (H₂C=CH₂, maduración), urea CO(NH₂)₂'],
          ['sp', '1 triple + 1 simple (2 σ, 2 π)', 'Lineal (180°)', 'Acetileno (HC≡CH), grupo nitrilo (−C≡N)'],
          ['sp (acumulado)', '2 dobles (2 σ, 2 π)', 'Lineal (180°)', 'CO₂ atmosférico fijado en la fotosíntesis']
        ]
      },
      formulas: [
        {
          label: 'Grado de Insaturación (GI / DBE)',
          expression: 'GI = C − (H ÷ 2) + (N ÷ 2) − (X ÷ 2) + 1',
          note: 'Cada unidad de GI equivale a 1 anillo o 1 enlace π; el oxígeno (O) y el azufre (S) no alteran el cálculo.'
        },
        {
          label: 'Regla de valencia covalente neutra',
          expression: 'C = 4  |  N = 3  |  O = 2  |  H y halógenos (X) = 1',
          note: 'Verifica siempre que ningún carbono exceda 4 enlaces covalentes en tus estructuras.'
        },
        {
          label: 'Conteo de enlaces σ y π',
          expression: 'Simple (C−C) = 1 σ  |  Doble (C=C) = 1 σ + 1 π  |  Triple (C≡C) = 1 σ + 2 π',
          note: 'En la molécula completa de etileno (C₂H₄) hay 4 enlaces C−H y 1 doble enlace C=C ⇒ 5 σ y 1 π.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'En el etileno (H₂C=CH₂, fitohormona maduradora de banano y tomate) y en el ácido acético (CH₃−COOH), determina la hibridación de cada carbono y el conteo total de enlaces σ y π.',
          steps: [
            'En el etileno (H₂C=CH₂), cada carbono se une a 3 átomos (2 H y 1 C) con un doble enlace ⇒ ambos carbonos son sp² (trigonal plana, ~120°).',
            'Contamos enlaces en etileno: 4 enlaces simples C−H (4 σ) + 1 enlace doble C=C (1 σ + 1 π) = 5 enlaces σ y 1 enlace π.',
            'En el ácido acético (CH₃−COOH), el carbono C2 (−CH₃) forma 4 enlaces simples ⇒ es sp³ (~109.5°); el carbono C1 (−COOH) forma 1 doble enlace C=O y 2 simples ⇒ es sp² (~120°).',
            'Contamos enlaces en ácido acético: 3 C−H + 1 C−C + 1 C−O + 1 O−H (6 σ) + 1 C=O (1 σ + 1 π) = 7 enlaces σ y 1 enlace π.'
          ],
          answer: 'Etileno: ambos C sp² (5 σ, 1 π)  |  Ácido acético: C2 sp³, C1 sp² (7 σ, 1 π)'
        },
        {
          level: 'Intermedio',
          problem:
            'Convierte la fórmula semidesarrollada del propan-2-ol (CH₃−CH(OH)−CH₃, alcohol isopropílico usado para desinfectar tijeras de poda) en fórmula molecular y esquelética, y calcula su Grado de Insaturación (GI).',
          steps: [
            'Contamos todos los átomos: 3 carbonos, 3 + 1 + 1 + 3 = 8 hidrógenos y 1 oxígeno ⇒ fórmula molecular C₃H₈O.',
            'Para la fórmula esquelética dibujamos una "V" de dos segmentos (3 vértices/extremos = 3 C) y unimos el vértice central mediante un trazo explícito al grupo −OH.',
            'Calculamos GI ignorando el oxígeno: GI = 3 − (8 ÷ 2) + 1 = 3 − 4 + 1 = 0.',
            'Un GI = 0 confirma que el compuesto es completamente saturado (sin anillos ni enlaces π).'
          ],
          answer: 'Fórmula molecular C₃H₈O, esquelética en "V" con −OH central, GI = 0'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'El ácido indol-3-acético (AIA), principal auxina natural que estimula el enraizamiento en viveros de café y aguacate, posee fórmula molecular C₁₀H₉NO₂. Calcula su Masa Molar (C=12, H=1, N=14, O=16) y su Grado de Insaturación (GI).',
          steps: [
            'Calculamos la masa molar: MM = 10(12) + 9(1) + 1(14) + 2(16) = 120 + 9 + 14 + 32 = 175 g/mol (valor IUPAC exacto: 175.18 g/mol).',
            'Aplicamos la fórmula de GI incluyendo el nitrógeno e ignorando los dos oxígenos: GI = 10 − (9 ÷ 2) + (1 ÷ 2) + 1.',
            'Resolvemos aritméticamente: GI = 10 − 4.5 + 0.5 + 1 = 7.',
            'Interpretamos: los 7 grados de insaturación corresponden a los 2 anillos fusionados del sistema indol + 4 enlaces π C=C + 1 enlace π C=O del ácido carboxílico.'
          ],
          answer: 'MM = 175 g/mol (175.18 g/mol exacto)  |  GI = 7'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Escribir carbonos pentavalentes (5 enlaces) al colocar dobles enlaces, como CH₃=CH₂−CH₃.',
          correction:
            'Cada carbono neutro suma exactamente 4 enlaces; al introducir un doble enlace debes restar hidrógenos (CH₂=CH−CH₃).'
        },
        {
          mistake: 'Incluir átomos de oxígeno en la fórmula de GI o contar el átomo de O como un carbono en fórmulas esqueléticas.',
          correction:
            'El oxígeno es divalente y no altera el GI; además, un segmento que termina en la letra OH representa un enlace C−O, no un carbono adicional.'
        }
      ],
      agronomyConnection:
        'Cimenta la lectura de estructuras moleculares en Bioquímica (3.º), Fisiología Vegetal (5.º) y hojas técnicas de ingredientes activos en Manejo Integrado de Plagas (10.º).',
      masteryChecklist: [
        'Determino la hibridación (sp³, sp², sp), geometría y conteo de enlaces σ y π de moléculas orgánicas.',
        'Traduzco sin errores entre fórmulas moleculares, semidesarrolladas y esqueléticas en zig-zag.',
        'Calculo e interpreto el Grado de Insaturación (GI) de fitohormonas y agroquímicos.'
      ],
      practiceChecks: [
        {
          id: 'qo-m1-c1',
          question:
            'Para la fitohormona etileno (H₂C=CH₂), ¿cuál es la hibridación de sus carbonos, su geometría y el total de enlaces σ y π en toda la molécula?',
          options: [
            'sp³, tetraédrica (~109.5°), 6 enlaces σ y 0 π',
            'sp, lineal (180°), 3 enlaces σ y 2 π',
            'sp², trigonal plana (~120°), 5 enlaces σ y 1 enlace π',
            'sp², trigonal plana (~120°), 4 enlaces σ y 2 enlaces π'
          ],
          correctIndex: 2,
          explanation:
            'Cada carbono del etileno está unido a 3 átomos (sp², ~120°). La molécula suma 4 enlaces simples C−H (4 σ) y 1 enlace doble C=C (1 σ + 1 π) = 5 σ y 1 π.'
        },
        {
          id: 'qo-m1-c2',
          question:
            'El ácido salicílico (C₇H₆O₃) actúa como señal de defensa vegetal contra patógenos. ¿Cuál es su Grado de Insaturación (GI)?',
          options: ['5', '4', '3', '7'],
          correctIndex: 0,
          explanation:
            'GI = 7 − (6 ÷ 2) + 1 = 7 − 3 + 1 = 5 (el oxígeno no altera el GI; corresponde al anillo bencénico = 4 más el carbonilo C=O = 1).'
        }
      ]
    },
    {
      id: 'qo-m2',
      number: 2,
      level: 'Introducción',
      readingTime: '22 min',
      accentHue: '#1d5c78',
      title: 'Hidrocarburos, Nomenclatura IUPAC e Isomería (Constitucional, Geométrica y Óptica)',
      subtitle:
        'Domina las reglas internacionales para nombrar cadenas y comprende por qué la geometría 3D cambia la eficacia de un herbicida o aceite esencial.',
      objectives: [
        'Clasificar alcanos, cicloalcanos, alquenos, alquinos e hidrocarburos aromáticos (benceno) según su fórmula general, saturación y reactividad.',
        'Aplicar sistemáticamente las reglas IUPAC para nombrar y formular hidrocarburos ramificados e insaturados.',
        'Distinguir isomería constitucional, isomería geométrica (cis/trans y E/Z) y estereoisomería óptica (quiralidad y enantiómeros) con sus consecuencias biológicas en agronomía.'
      ],
      fieldHook:
        'Los aceites esenciales del cardamomo de Alta Verapaz (Cobán y Cahabón) son mezclas de hidrocarburos terpénicos e isómeros, mientras en maíz de Petén y Costa Sur el herbicida preemergente S-metolacloro logra controlar malezas con ~35 % menos dosis/ha que la mezcla racémica gracias a la quiralidad molecular.',
      keyTerms: [
        {
          term: 'Hidrocarburo Saturado vs. Insaturado',
          definition:
            'Los alcanos (CₙH₂ₙ₊₂) son saturados porque solo poseen enlaces simples C−C; alquenos (C=C), alquinos (C≡C) y aromáticos son insaturados por contener enlaces π.'
        },
        {
          term: 'Aromaticidad (Anillo Bencénico)',
          definition:
            'Sistema cíclico plano y conjugado que cumple la regla de Hückel (4n + 2 electrones π; benceno C₆H₆ tiene 6 e⁻ π deslocalizados), otorgando notable estabilidad química.'
        },
        {
          term: 'Isomería Geométrica (cis/trans y E/Z)',
          definition:
            'Estereoisomería debida a la rotación restringida en C=C o anillos cuando cada carbono del doble enlace tiene dos sustituyentes distintos (Z = mayor prioridad al mismo lado; E = lados opuestos).'
        },
        {
          term: 'Carbono Quiral (C*) y Enantiómeros',
          definition:
            'Carbono sp³ unido a cuatro sustituyentes diferentes; origina pares de imágenes especulares no superponibles (R/S) con actividad biológica distinta ante enzimas quirales.'
        }
      ],
      sections: [
        {
          heading: '1. Familias de hidrocarburos y reglas IUPAC paso a paso',
          paragraphs: [
            'Los hidrocarburos contienen exclusivamente carbono e hidrógeno y conforman la columna vertebral de toda la química orgánica. Se agrupan en alcanos acíclicos (CₙH₂ₙ₊₂, sufijo -ano), cicloalcanos (CₙH₂ₙ, prefijo ciclo-), alquenos (CₙH₂ₙ con un doble enlace, sufijo -eno), alquinos (CₙH₂ₙ₋₂ con un triple enlace, sufijo -ino) e hidrocarburos aromáticos derivados del benceno.',
            'Para nombrar cualquier hidrocarburo sin ambigüedades aplicamos el protocolo IUPAC en cuatro pasos: 1) localizar la cadena carbonada más larga que contenga el enlace múltiple (raíz met-, et-, prop-, but-, pent-, hex-, hept-, oct-, non-, dec-); 2) numerar desde el extremo que asigne el localizador más bajo al enlace múltiple o primer sustituyente; 3) ordenar sustituyentes alfabéticamente ignorando prefijos multiplicativos di-, tri-, tetra-; y 4) separar números con comas y números de letras con guiones.'
          ]
        },
        {
          heading: '2. El anillo bencénico y los esqueletos aromáticos en agroquímicos',
          paragraphs: [
            'El benceno (C₆H₆, GI = 4) no es un ciclohexatrieno común: sus seis electrones π están completamente deslocalizados sobre el anillo plano, haciendo que los seis enlaces C−C tengan exactamente la misma longitud (1.39 Å) y que el anillo resista reacciones de adición que romperían su estabilidad aromática (prefiere reacciones de sustitución aromática).',
            'En derivados disustituidos del benceno se emplean los localizadores 1,2- (orto), 1,3- (meta) y 1,4- (para), como en el p-cimeno de aceites esenciales. Este núcleo aromático aparece en la lignina que da rigidez a los tallos, en el ácido salicílico y en herbicidas e insecticidas clave como el 2,4-D y los piretroides.'
          ]
        },
        {
          heading: '3. Isomería constitucional, geométrica (E/Z) y quiralidad en campo',
          paragraphs: [
            'Los isómeros comparten la misma fórmula molecular pero difieren en estructura o disposición 3D. Los isómeros constitucionales cambian la conectividad de sus átomos (como butano y 2-metilpropano, ambos C₄H₁₀). Los estereoisómeros conservan igual conectividad pero cambian su orientación espacial: en los alquenos, la rigidez del enlace π genera isómeros cis/trans (o el sistema universal E/Z basado en prioridades atómicas CIP), vital en aceites vegetales y feromonas de insectos.',
            'Cuando un carbono sp³ enlaza cuatro grupos distintos nace un centro quiral (C*), capaz de generar hasta 2ⁿ estereoisómeros. Las enzimas vegetales y de malezas son también quirales (como un guante derecho que solo ajusta a la mano derecha), por lo que un enantiómero puede ser altamente bioactivo mientras su imagen especular resulta inactiva.'
          ],
          highlight:
            'Los enantiómeros comparten idéntica masa molar y punto de ebullición, pero sus efectos biológicos difieren radicalmente: en S-metolacloro el enantiómero (1S) concentra > 95 % de la actividad herbicida, reduciendo ~35 % la carga química ambiental por hectárea.'
        }
      ],
      referenceTable: {
        title: 'Familias de hidrocarburos: fórmula, enlaces y presencia agrícola',
        headers: ['Familia', 'Fórmula general', 'Enlace clave (GI)', 'Ejemplo / Uso agrícola'],
        rows: [
          ['Alcanos acíclicos', 'CₙH₂ₙ₊₂', 'Solo C−C simple (GI = 0)', 'Hexadecano (C₁₆H₃₄) en aceites agrícolas parafínicos'],
          ['Cicloalcanos', 'CₙH₂ₙ', 'Anillo simple (GI = 1)', 'Ciclohexano (C₆H₁₂), esqueletos cíclicos de terpenos'],
          ['Alquenos (1 C=C)', 'CₙH₂ₙ', 'Doble enlace C=C (GI = 1)', 'Etileno (C₂H₄), limoneno (C₁₀H₁₆, GI = 3)'],
          ['Alquinos (1 C≡C)', 'CₙH₂ₙ₋₂', 'Triple enlace C≡C (GI = 2)', 'Acetileno (C₂H₂), intermedios de síntesis'],
          ['Aromáticos', 'Anillo C₆H₅−R', '6 e⁻ π deslocalizados (GI ≥ 4)', 'p-Cimeno (C₁₀H₁₄) en aceites esenciales; anillo en 2,4-D']
        ]
      },
      formulas: [
        {
          label: 'Fórmulas generales de hidrocarburos',
          expression: 'Alcano: CₙH₂ₙ₊₂  |  Alqueno/Cicloalcano: CₙH₂ₙ  |  Alquino: CₙH₂ₙ₋₂',
          note: 'Aplican para hidrocarburos acíclicos con un único enlace múltiple (o un ciclo simple saturado).'
        },
        {
          label: 'Regla de Hückel (aromaticidad)',
          expression: 'Electrones π = 4n + 2   (n = 0, 1, 2, …)',
          note: 'Para el benceno (n = 1): 4(1) + 2 = 6 electrones π conjugados en un anillo plano cerrado.'
        },
        {
          label: 'Número máximo de estereoisómeros',
          expression: 'N_máx = 2ⁿ',
          note: 'Donde n es el número de centros quirales (C*) en moléculas sin planos internos de simetría (compuestos meso).'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Determina el nombre IUPAC correcto de la cadena ramificada CH₃−CH(CH₃)−CH₂−CH(CH₃)−CH₂−CH₃ y verifica su fórmula molecular.',
          steps: [
            'Buscamos la cadena continua más larga de carbonos: contiene 6 carbonos (raíz hexano).',
            'Numeramos desde ambos extremos para comparar localizadores de los dos grupos metilo (−CH₃): de izquierda a derecha quedan en C2 y C4; de derecha a izquierda quedarían en C3 y C5.',
            'Elegimos la numeración más baja (2,4 < 3,5) y agrupamos ambos metilos con el prefijo di-: 2,4-dimetilhexano.',
            'Comprobamos la fórmula molecular: 6 + 2 = 8 carbonos saturados ⇒ C₈H₁₈ (2(8) + 2 = 18, isómero constitucional del octano).'
          ],
          answer: '2,4-dimetilhexano (fórmula molecular C₈H₁₈)'
        },
        {
          level: 'Intermedio',
          problem:
            'Nombra por IUPAC el alqueno CH₃−CH=C(CH₃)−CH₂−CH₃ y determina si presenta isomería geométrica E/Z, comparándolo con (CH₃)₂C=CH−CH₃.',
          steps: [
            'La cadena más larga que contiene el doble enlace tiene 5 carbonos (penteno). Numerando desde la izquierda el doble enlace queda en C2 y el sustituyente metilo en C3 ⇒ 3-metilpent-2-eno (C₆H₁₂).',
            'Analizamos los sustituyentes de cada carbono del C=C en 3-metilpent-2-eno: C2 porta −CH₃ (prioridad 1) y −H (2); C3 porta −CH₂CH₃ (prioridad 1) y −CH₃ (2).',
            'Como ambos carbonos tienen dos grupos distintos entre sí, el 3-metilpent-2-eno SÍ presenta isómeros geométricos E y Z.',
            'En cambio, en (CH₃)₂C=CH−CH₃ (2-metilbut-2-eno), el carbono C2 porta dos grupos −CH₃ idénticos ⇒ NO existe isomería geométrica.'
          ],
          answer: '3-metilpent-2-eno SÍ tiene isomería E/Z  |  2-metilbut-2-eno NO tiene isomería geométrica'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'El ácido láctico (CH₃−CH(OH)−COOH, producido en ensilajes para ganado y fermentación de café) posee un carbono central C2 unido a −H, −OH, −CH₃ y −COOH. Determina si es quiral y compara su número máximo de estereoisómeros con la D-glucosa acíclica (4 centros quirales).',
          steps: [
            'Examinamos los cuatro sustituyentes enlazados al carbono sp³ C2 del ácido láctico: −H, −OH, −CH₃ y −COOH son todos diferentes entre sí.',
            'Por tanto C2 es 1 centro quiral (n = 1), originando 2¹ = 2 enantiómeros (ácido D-láctico y L-láctico).',
            'Para la forma abierta de la aldohexosa (n = 4 centros quirales sin plano de simetría): N_máx = 2⁴ = 16 estereoisómeros posibles.'
          ],
          answer: 'Ácido láctico: sí es quiral (1 C*, 2 enantiómeros)  |  Aldohexosa abierta: 16 estereoisómeros'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Elegir siempre la fila horizontal como cadena principal sin comprobar si una ramificación forma una cadena más larga.',
          correction:
            'Recorre todas las trayectorias continuas posibles: un supuesto "2-etilpentano" en realidad tiene una cadena principal de 6 carbonos y se llama 3-metilhexano.'
        },
        {
          mistake: 'Suponer que cualquier alqueno con doble enlace presenta automáticamente isomería cis/trans o E/Z.',
          correction:
            'Verifica que CADA UNO de los dos carbonos del C=C porte dos grupos distintos; si uno lleva dos −H o dos −CH₃ iguales, no hay isomería geométrica.'
        }
      ],
      agronomyConnection:
        'Fundamental para comprender aceites esenciales en Cultivos Agroforestales (7.º), selectividad quiral en Manejo de Malezas (8.º) y estereoquímica enzimática en Bioquímica (3.º).',
      masteryChecklist: [
        'Clasifico alcanos, cicloalcanos, alquenos, alquinos y aromáticos por su estructura y fórmula general.',
        'Aplico las reglas IUPAC para nombrar hidrocarburos ramificados e insaturados sin errores de numeración.',
        'Distingo isómeros constitucionales, geométricos (E/Z) y centros quirales con relevancia agronómica.'
      ],
      practiceChecks: [
        {
          id: 'qo-m2-c1',
          question: '¿Cuál es el nombre IUPAC correcto para la molécula CH₃−CH(CH₃)−CH₂−CH(CH₃)−CH₂−CH₃?',
          options: ['3,5-dimetilhexano', '2-metil-4-etilpentano', 'octano normal', '2,4-dimetilhexano'],
          correctIndex: 3,
          explanation:
            'La cadena continua más larga es de 6 carbonos (hexano) y numerando desde la izquierda los grupos metilo reciben los localizadores mínimos 2 y 4: 2,4-dimetilhexano.'
        },
        {
          id: 'qo-m2-c2',
          question: '¿Cuál de los siguientes alquenos SÍ presenta isomería geométrica (cis/trans o E/Z)?',
          options: [
            'Eteno (H₂C=CH₂)',
            'But-2-eno (CH₃−CH=CH−CH₃)',
            'Propeno (CH₂=CH−CH₃)',
            '2-metilpropeno ((CH₃)₂C=CH₂)'
          ],
          correctIndex: 1,
          explanation:
            'En el but-2-eno cada carbono del doble enlace C=C tiene dos grupos distintos (−H y −CH₃), permitiendo configuraciones cis (Z) y trans (E).'
        }
      ]
    },
    {
      id: 'qo-m3',
      number: 3,
      level: 'Fundamentos',
      readingTime: '22 min',
      accentHue: '#276348',
      title: 'Grupos Funcionales Oxigenados y Nitrogenados: Estructura, Prioridad IUPAC y Reactividad',
      subtitle:
        'Reconoce los grupos que deciden la solubilidad, el aroma, la acidez y la acción biológica de toda molécula orgánica.',
      objectives: [
        'Identificar y diferenciar alcoholes (−OH), fenoles (Ar−OH), éteres (−O−), aldehídos (−CHO), cetonas (−CO−), ácidos carboxílicos (−COOH), ésteres (−COOR), aminas (−NH₂) y amidas (−CONH₂).',
        'Aplicar la tabla de prioridad IUPAC (sufijos y prefijos) para nombrar compuestos orgánicos monofuncionales y polifuncionales.',
        'Relacionar los grupos funcionales presentes en fitohormonas, fertilizantes orgánicos (urea) y fermentaciones agrícolas con su reactividad química básica.'
      ],
      fieldHook:
        'En los beneficios húmedos de café en Antigua Guatemala y Huehuetenango, la fermentación controlada del mucílago transforma azúcares en etanol (−OH), aldehídos (−CHO), ácido acético (−COOH) y ésteres aromáticos (−COOR) que definen la puntuación de taza; pasarse de tiempo sobre-oxida los alcoholes y avinagra todo el lote.',
      keyTerms: [
        {
          term: 'Grupo Funcional',
          definition:
            'Átomo o conjunto de átomos (usualmente con O, N, S o P) unido a una cadena hidrocarbonada que determina la reactividad característica y la familia del compuesto.'
        },
        {
          term: 'Grupo Carbonilo (C=O)',
          definition:
            'Carbono sp² unido por doble enlace a un oxígeno electronegativo (δ⁺C=Oδ⁻); constituye el núcleo reactivo de aldehídos, cetonas, ácidos carboxílicos, ésteres y amidas.'
        },
        {
          term: 'Alcohol Primario, Secundario y Terciario',
          definition:
            'Clasificación basada en el número de carbonos unidos al carbono que porta el −OH (1, 2 o 3 respectivamente); predice su comportamiento frente a oxidantes.'
        },
        {
          term: 'Isomería de Función',
          definition:
            'Compuestos que comparten la misma fórmula molecular pero poseen grupos funcionales distintos y propiedades diferentes, como propanal y propanona (C₃H₆O).'
        }
      ],
      sections: [
        {
          heading: '1. Grupos funcionales oxigenados: de alcoholes y fenoles a ésteres',
          paragraphs: [
            'Introducir oxígeno en un esqueleto hidrocarbonado transforma por completo su comportamiento químico. Cuando el grupo hidroxilo (−OH) se enlaza a un carbono sp³ alifático forma un alcohol (R−OH, primario, secundario o terciario); si se enlaza directamente a un anillo aromático forma un fenol (Ar−OH, típico de taninos, lignina y ácidos húmicos). Los éteres (R−O−R\') presentan un puente de oxígeno entre dos carbonos.',
            'Por encima aparecen las familias del grupo carbonilo (C=O): en un aldehído (R−CHO) el carbonilo está en un extremo de la cadena unido a un H; en una cetona (R−CO−R\') se ubica en un carbono interno entre dos carbonos. Cuando el carbonilo se une a −OH nace el ácido carboxílico (R−COOH), y al reemplazar ese H por otra cadena carbonada nace el éster (R−COOR\'), protagonista de aromas frutales, aceites, ceras foliares e insecticidas piretroides.'
          ]
        },
        {
          heading: '2. Grupos nitrogenados (aminas y amidas) y jerarquía de prioridad IUPAC',
          paragraphs: [
            'Los compuestos orgánicos con nitrógeno se dividen en dos familias cruciales que jamás deben confundirse. Las aminas (R−NH₂, R₂NH, R₃N) derivan orgánicamente del amoníaco y conservan un par solitario básico en el nitrógeno (presentes en aminoácidos y alcaloides como la cafeína). Las amidas (R−CONH₂) enlazan el nitrógeno directamente al carbono de un carbonilo C=O, volviéndolas casi neutras por resonancia; dos ejemplos estelares son la urea (H₂N−CO−NH₂) y el enlace peptídico de las proteínas.',
            'Cuando una misma molécula contiene dos o más grupos funcionales —como ocurre en casi todas las biomoléculas y fitohormonas— la IUPAC establece una jerarquía estricta: el grupo de mayor prioridad determina el sufijo final y el extremo de numeración (C1), mientras los grupos subordinados se nombran como prefijos (hidroxi-, oxo-, amino-).'
          ],
          highlight:
            'Jerarquía de prioridad IUPAC (de mayor a menor): Ácido carboxílico (−COOH) > Éster (−COOR) > Amida (−CONH₂) > Aldehído (−CHO) > Cetona (−CO−) > Alcohol (−OH) > Amina (−NH₂) > Alqueno/Alquino > Éter. El grupo principal fija el sufijo y el carbono 1.'
        },
        {
          heading: '3. Identificación rápida en moléculas agronómicas reales',
          paragraphs: [
            'Aprender a "escanear" grupos funcionales te permite diagnosticar al instante cualquier ingrediente activo. Por ejemplo, el ácido indol-3-acético (AIA) combina un anillo indol nitrogenado con un grupo −COOH; el ácido salicílico une un fenol (Ar−OH) con un −COOH; la urea es la diamida del ácido carbónico; y el malatión combina dos grupos éster carboxílico con un éster tiofosfórico sensible al pH alcalino.'
          ]
        }
      ],
      referenceTable: {
        title: 'Catálogo de grupos funcionales clave en Química Orgánica Agrícola',
        headers: ['Familia', 'Estructura', 'Sufijo / Prefijo IUPAC', 'Presencia en agronomía'],
        rows: [
          ['Alcohol / Fenol', 'R−OH / Ar−OH', '-ol / hidroxi-', 'Etanol de fermentación; fenoles en humus y taninos'],
          ['Aldehído', 'R−CHO', '-al / formil- (oxo-)', 'Acetaldehído en frutos; glucosa en forma abierta'],
          ['Cetona', 'R−CO−R\'', '-ona / oxo-', 'Fructosa; propanona (solvente); feromonas'],
          ['Ácido carboxílico', 'R−COOH', 'ácido …-oico', 'Ácido acético, AIA (auxina), ácidos húmicos (CIC)'],
          ['Éster', 'R−COOR\'', '…-oato de …ilo', 'Aromas de café y frutos, grasas, ceras, piretroides'],
          ['Amina / Amida', 'R−NH₂ / R−CONH₂', '-amina / -amida', 'Aminoácidos, alcaloides (cafeína); urea y proteínas']
        ]
      },
      formulas: [
        {
          label: 'Escritura condensada de familias carbonílicas',
          expression: 'Aldehído: R−CHO  |  Cetona: R−CO−R\'  |  Ácido: R−COOH  |  Éster: R−COOR\'',
          note: 'En R−CHO el hidrógeno está unido al carbono (C=O con H), nunca al oxígeno; no lo confundas con un alcohol.'
        },
        {
          label: 'Isómeros de función de C₃H₆O (MM = 58.0 g/mol)',
          expression: 'CH₃−CH₂−CHO (Propanal, aldehído)  ↔  CH₃−CO−CH₃ (Propanona, cetona)',
          note: 'Comparten fórmula y masa molar pero exhiben reactividad química diferente.'
        },
        {
          label: 'Estructura de la Urea (diamida carbónica)',
          expression: 'H₂N−CO−NH₂   (CH₄N₂O, MM = 60.0 g/mol)',
          note: 'Sus dos enlaces amida son hidrolizados por la enzima ureasa del suelo liberando NH₃ y CO₂.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Clasifica el grupo funcional y calcula la masa molar (C=12, H=1, O=16) de tres compuestos hallados en la fermentación del mucílago de café: CH₃−CH₂−OH, CH₃−COOH y CH₃−COO−CH₂−CH₃.',
          steps: [
            'CH₃−CH₂−OH (etanol, C₂H₆O): el −OH está unido a un carbono sp³ ligado a un solo carbono ⇒ alcohol primario; MM = 2(12) + 6(1) + 16 = 46.0 g/mol.',
            'CH₃−COOH (ácido acético/etanoico, C₂H₄O₂): posee grupo carboxilo terminal −COOH ⇒ ácido carboxílico; MM = 2(12) + 4(1) + 2(16) = 60.0 g/mol.',
            'CH₃−COO−CH₂−CH₃ (acetato/etanoato de etilo, C₄H₈O₂): posee −COO− entre dos cadenas ⇒ éster; MM = 4(12) + 8(1) + 2(16) = 88.0 g/mol.'
          ],
          answer: 'Alcohol primario (46.0 g/mol), ácido carboxílico (60.0 g/mol) y éster (88.0 g/mol)'
        },
        {
          level: 'Intermedio',
          problem:
            'Nombra aplicando la prioridad IUPAC las siguientes moléculas bifuncionales: a) CH₃−CH(OH)−CH₂−COOH   b) CH₃−CO−CH₂−CH₂−OH.',
          steps: [
            'En a) coexisten ácido carboxílico (−COOH) y alcohol (−OH). Por jerarquía, −COOH tiene mayor prioridad y define C1 y el sufijo "-oico".',
            'Numerando desde −COOH (C1), el −OH queda en C3 y se nombra con el prefijo "hidroxi-" sobre cadena de 4 C ⇒ Ácido 3-hidroxibutanoico.',
            'En b) coexisten cetona (−CO−) y alcohol (−OH). La cetona domina y fija el sufijo "-ona"; numerando desde la izquierda recibe el localizador C2 y el −OH queda en C4.',
            'Ensamblamos prefijo + raíz + sufijo ⇒ 4-hidroxibutan-2-ona.'
          ],
          answer: 'a) Ácido 3-hidroxibutanoico  |  b) 4-hidroxibutan-2-ona'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Compara estructuralmente el fenol (C₆H₅−OH, presente en lignina y humus) con el ciclohexanol (C₆H₁₁−OH), y la acetamida (CH₃−CONH₂) con la etilamina (CH₃−CH₂−NH₂). ¿Por qué pertenecen a familias distintas?',
          steps: [
            'En el fenol el −OH se une directamente a un carbono sp² del anillo bencénico; la resonancia del anillo lo vuelve débilmente ácido (pKa ≈ 10), mientras el ciclohexanol es un alcohol alifático prácticamente neutro (pKa ≈ 16).',
            'En la acetamida el grupo −NH₂ está unido directamente al carbono carbonílico C=O, deslocalizando el par libre del N ⇒ es una amida neutra.',
            'En la etilamina el −NH₂ se une a un carbono saturado sp³ sin carbonilo adyacente, conservando el par libre disponible para aceptar protones ⇒ es una amina básica.'
          ],
          answer: 'Fenol (Ar−OH, ácido débil) ≠ alcohol alifático (R−OH); amida (R−CONH₂, neutra) ≠ amina (R−NH₂, básica)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Confundir un aldehído escrito como R−CHO con un alcohol R−CH₂OH.',
          correction:
            'En la notación condensada internacional, −CHO representa siempre un carbono doblemente enlazado a oxígeno y enlazado a H (−CH=O), nunca un enlace O−H.'
        },
        {
          mistake: 'Identificar una amida (R−CONH₂) como si fueran dos grupos independientes ("cetona + amina").',
          correction:
            'Cuando el nitrógeno se enlaza directamente al carbono del carbonilo C=O forman un único grupo funcional llamado amida, con reactividad y basicidad muy distintas.'
        }
      ],
      agronomyConnection:
        'Permite interpretar rutas metabólicas en Bioquímica (3.º), carga superficial de ácidos húmicos en Edafología II (5.º) y familias químicas en Manejo Integrado de Plagas (10.º).',
      masteryChecklist: [
        'Identifico con precisión los 9 grupos funcionales orgánicos clave en fórmulas semidesarrolladas y esqueléticas.',
        'Aplico la jerarquía de prioridad IUPAC para nombrar moléculas orgánicas polifuncionales.',
        'Diferencio alcoholes 1.º/2.º/3.º, fenoles, aldehídos, cetonas, ésteres, aminas y amidas en insumos agrícolas.'
      ],
      practiceChecks: [
        {
          id: 'qo-m3-c1',
          question: 'Según la prioridad IUPAC, ¿cuál es el nombre correcto de la molécula bifuncional CH₃−CH(OH)−CH₂−COOH?',
          options: [
            'Ácido 3-hidroxibutanoico',
            '3-hidroxibutanol',
            'Ácido 2-hidroxibutanoico',
            '1-carboxipropan-2-ol'
          ],
          correctIndex: 0,
          explanation:
            'El ácido carboxílico (−COOH) tiene prioridad sobre el alcohol (−OH), fija C1 y el sufijo "-oico", dejando al −OH en C3 como "3-hidroxi-": ácido 3-hidroxibutanoico.'
        },
        {
          id: 'qo-m3-c2',
          question:
            'Durante la fermentación del café se detectan etanol (CH₃CH₂OH), ácido acético (CH₃COOH) y acetato de etilo (CH₃COOCH₂CH₃). ¿A qué familias pertenecen en ese orden?',
          options: [
            'Aldehído, cetona y éter',
            'Alcohol, cetona y amida',
            'Fenol, ácido carboxílico y amina',
            'Alcohol, ácido carboxílico y éster'
          ],
          correctIndex: 3,
          explanation:
            'CH₃CH₂OH es un alcohol (−OH), CH₃COOH es un ácido carboxílico (−COOH) y CH₃COOCH₂CH₃ es un éster (−COOR).'
        }
      ]
    },
    {
      id: 'qo-m4',
      number: 4,
      level: 'Intermedio',
      readingTime: '22 min',
      accentHue: '#6e4b1f',
      title: 'Acidez y Basicidad Orgánica (pKa), Ácidos Húmicos, Carga Variable y CIC del Suelo',
      subtitle:
        'Descubre por qué la materia orgánica del suelo retiene más nutrientes que la arcilla y cómo el pH activa o apaga su carga eléctrica.',
      objectives: [
        'Explicar la fuerza ácida (pKa) de ácidos carboxílicos, fenoles y alcoholes mediante estabilidad por resonancia y efecto inductivo (−I), así como la basicidad de aminas frente a amidas.',
        'Calcular la relación [A⁻] ÷ [HA] y el porcentaje de ionización de un grupo orgánico a cualquier pH mediante la ecuación de Henderson-Hasselbalch.',
        'Cuantificar la contribución de los ácidos húmicos y fúlvicos a la Capacidad de Intercambio Catiónico (CIC en cmol(+)/kg) dependiente del pH y a la quelación de micronutrientes.'
      ],
      fieldHook:
        'Los suelos volcánicos Andisoles de Chimaltenango y Sacatepéquez —donde se producen papa, brócoli y arveja china— deben gran parte de su fertilidad a su alto contenido de materia orgánica (4–8 %): al encalar de pH 4.5 a 6.5, los grupos −COOH del humus se desprotonan a −COO⁻, multiplicando los sitios negativos que retienen Ca²⁺, Mg²⁺ y K⁺.',
      keyTerms: [
        {
          term: 'Constante pKa',
          definition:
            'Logaritmo negativo de la constante de acidez (pKa = −log₁₀ Ka); cuanto MENOR es el pKa, MAYOR es la fuerza ácida del grupo orgánico para ceder H⁺.'
        },
        {
          term: 'Estabilización por Resonancia y Efecto Inductivo',
          definition:
            'Deslocalización de la carga negativa entre dos oxígenos equivalentes en R−COO⁻ (resonancia) y atracción de electrones σ por átomos electronegativos como Cl (−I); ambos estabilizan la base conjugada y elevan la acidez.'
        },
        {
          term: 'Ácidos Húmicos y Fúlvicos',
          definition:
            'Fracciones estables del humus ricas en grupos carboxilo (−COOH, pKa ≈ 4–5) y fenólicos (Ar−OH, pKa ≈ 9–10); los ácidos fúlvicos son más pequeños, oxigenados y solubles en todo rango de pH.'
        },
        {
          term: 'Quelación (Complejo Organometálico)',
          definition:
            'Unión múltiple (en "pinza") de grupos donadores (−COO⁻, −OH, −NH₂) de un ligando orgánico (ácido fúlvico, EDTA, EDDHA) a un metal (Fe²⁺/³⁺, Zn²⁺, Cu²⁺) para mantenerlo soluble y asimilable.'
        }
      ],
      sections: [
        {
          heading: '1. ¿Por qué −COOH es ácido, −OH es casi neutro y −NH₂ es básico?',
          paragraphs: [
            'La fuerza de un ácido orgánico depende de cuán estable queda su base conjugada tras perder H⁺. En un ácido carboxílico (R−COOH, pKa ≈ 4–5), el anión carboxilato R−COO⁻ reparte la carga negativa por resonancia entre dos átomos de oxígeno equivalentes. En un fenol (Ar−OH, pKa ≈ 9.5–10) la carga se reparte parcialmente sobre carbonos menos electronegativos del anillo, mientras en un alcohol alifático (R−OH, pKa ≈ 16) queda concentrada en un solo oxígeno sin resonancia.',
            'Además actúa el efecto inductivo (−I): introducir átomos muy electronegativos como cloro cerca del carboxilo —por ejemplo en el herbicida 2,4-D (ácido 2,4-diclorofenoxiacético)— atrae densidad electrónica y desploma el pKa hasta ~2.8 (casi 100 veces más ácido que el ácido acético, pKa 4.76). En el lado básico, las aminas aceptan protones gracias a su par solitario disponible, mientras en las amidas ese par está ocupado en resonancia con el C=O.'
          ]
        },
        {
          heading: '2. Ecuación de Henderson-Hasselbalch y carga dependiente del pH en el suelo',
          paragraphs: [
            'La ecuación de Henderson-Hasselbalch, pH = pKa + log₁₀([A⁻] ÷ [HA]), permite calcular exactamente qué fracción de los grupos orgánicos del suelo está cargada negativamente a un pH dado. Si pH = pKa, exactamente el 50 % está ionizado ([A⁻]/[HA] = 1); si el pH supera al pKa en 1 unidad, la razón sube a 10:1 (90.9 % ionizado); si lo supera en 2 unidades, alcanza 100:1 (99.0 % ionizado).',
            'Esta relación explica la llamada "carga variable" de la materia orgánica del suelo (MOS). Mientras las arcillas 2:1 tienen carga permanente por sustitución isomórfica, la carga del humus se enciende o apaga según el pH del suelo: los carboxilos (−COOH) se activan desde pH 5–7, mientras los fenoles (Ar−OH) recién aportan carga apreciable en suelos alcalinos (pH > 8).'
          ],
          highlight:
            'En suelos agrícolas (pH 5.5–7.0), casi toda la carga negativa del humus (CIC de 200–300 cmol(+)/kg) proviene de la desprotonación de sus grupos carboxilo (−COOH → −COO⁻ + H⁺). Por eso encalar un suelo ácido no solo neutraliza Al³⁺ tóxico, ¡también desbloquea la CIC orgánica!'
        },
        {
          heading: '3. Aporte cuantitativo a la CIC y quelación de micronutrientes',
          paragraphs: [
            'Un kilogramo de humus humificado aporta entre 200 y 300 cmol(+)/kg de CIC, superando ampliamente a la arcilla caolinita (3–15 cmol(+)/kg) e incluso a la montmorillonita (80–120 cmol(+)/kg). Por ello, incrementar apenas 1 % la materia orgánica del suelo suma alrededor de 2.0 cmol(+)/kg de capacidad real para retener potasio, calcio, magnesio y amonio frente a la lluvia.',
            'Simultáneamente, los grupos −COO⁻ y fenólicos de los ácidos fúlvicos y quelatos sintéticos (Fe-EDTA estable hasta pH ~6.5; Fe-EDDHA estable incluso en suelos calcáreos hasta pH 8.5) envuelven cationes metálicos como Fe³⁺ y Zn²⁺ formando anillos estables que impiden su precipitación como hidróxidos insolubles y corrigen la clorosis férrica.'
          ]
        }
      ],
      referenceTable: {
        title: 'Escala de pKa de grupos orgánicos clave y su estado a pH agrícola (6.5)',
        headers: ['Grupo / Compuesto', 'pKa típico', 'Forma dominante a pH 6.5', 'Impacto agronómico'],
        rows: [
          ['Herbicida 2,4-D (R−COOH + Cl)', '~2.8', 'Anión 2,4-D⁻ (> 99.9 %)', 'Efecto inductivo −I del Cl eleva acidez y movilidad'],
          ['Carboxilo húmico (−COOH)', '4.0 – 5.0', 'Carboxilato −COO⁻ (~97–99 %)', 'Genera la mayor parte de la CIC del humus del suelo'],
          ['Ácido acético (CH₃COOH)', '4.76', 'Acetato CH₃COO⁻ (~98 %)', 'Referencia clásica de ácido carboxílico débil'],
          ['Fenol húmico (Ar−OH)', '9.0 – 10.0', 'Neutro Ar−OH (> 99 %)', 'Solo aporta carga negativa importante a pH > 8'],
          ['Alcohol alifático (R−OH)', '~16.0', 'Neutro R−OH (100 %)', 'No se desprotona en suelos ni soluciones agrícolas']
        ]
      },
      formulas: [
        {
          label: 'Ecuación de Henderson-Hasselbalch',
          expression: 'pH = pKa + log₁₀([A⁻] ÷ [HA])   ⇒   [A⁻] ÷ [HA] = 10^(pH − pKa)',
          note: 'Si pH > pKa domina la forma aniónica desprotonada (A⁻); si pH < pKa domina la forma ácida neutra (HA).'
        },
        {
          label: 'Porcentaje de ionización orgánica',
          expression: '% Ionizado = [10^(pH − pKa) ÷ (1 + 10^(pH − pKa))] × 100',
          note: 'A pH = pKa resulta 50.0 %; a pH = pKa + 1 resulta 90.9 %; a pH = pKa + 2 resulta 99.0 %.'
        },
        {
          label: 'CIC total estimada por fracciones',
          expression: 'CIC_total = (%MOS ÷ 100) × CIC_MOS + (%Arcilla ÷ 100) × CIC_arcilla',
          note: 'Con CIC_MOS ≈ 200 cmol(+)/kg, cada 1 % adicional de materia orgánica aporta ~2.0 cmol(+)/kg.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Para el ácido acético (pKa = 4.76) en una solución amortiguada a pH = 5.76, calcula la razón [CH₃COO⁻] ÷ [CH₃COOH] y el porcentaje disociado.',
          steps: [
            'Calculamos la diferencia pH − pKa = 5.76 − 4.76 = 1.00.',
            'Aplicamos Henderson-Hasselbalch: [CH₃COO⁻] ÷ [CH₃COOH] = 10^(1.00) = 10 (razón 10 : 1).',
            'Calculamos el porcentaje disociado: [10 ÷ (1 + 10)] × 100 = (10 ÷ 11) × 100 = 90.9 %.'
          ],
          answer: 'Razón [A⁻]/[HA] = 10 : 1  |  90.9 % disociado'
        },
        {
          level: 'Intermedio',
          problem:
            'Los grupos carboxilo (−COOH) de un ácido húmico tienen pKa = 4.5. Compara su porcentaje de ionización a −COO⁻ en un suelo ácido sin encalar (pH = 4.5) frente al mismo suelo encalado (pH = 6.5).',
          steps: [
            'A pH = 4.5: pH − pKa = 0 ⇒ [−COO⁻]/[−COOH] = 10⁰ = 1 ⇒ (1 ÷ 2) × 100 = 50.0 % ionizado.',
            'A pH = 6.5: pH − pKa = 2.0 ⇒ [−COO⁻]/[−COOH] = 10² = 100 ⇒ (100 ÷ 101) × 100 = 99.0 % ionizado.',
            'Conclusión: subir el pH con cal agrícola casi duplica la densidad de sitios negativos activos del humus.'
          ],
          answer: '50.0 % ionizado a pH 4.5 vs. 99.0 % ionizado a pH 6.5'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Un análisis de suelo Andisol en Chimaltenango reporta 6.0 % de materia orgánica (CIC_MOS = 200 cmol(+)/kg) y 30 % de arcilla (CIC_arcilla = 30 cmol(+)/kg). Calcula la CIC total y el porcentaje aportado por la materia orgánica.',
          steps: [
            'Aporte orgánico: CIC_org = (6.0 ÷ 100) × 200 = 0.06 × 200 = 12.0 cmol(+)/kg.',
            'Aporte mineral: CIC_min = (30 ÷ 100) × 30 = 0.30 × 30 = 9.0 cmol(+)/kg.',
            'Sumamos ambas contribuciones: CIC_total = 12.0 + 9.0 = 21.0 cmol(+)/kg.',
            'Fracción orgánica de la CIC: (12.0 ÷ 21.0) × 100 = 57.1 % (más de la mitad de la retención depende del humus).'
          ],
          answer: 'CIC_total = 21.0 cmol(+)/kg (57.1 % aportado por la materia orgánica)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Pensar que un valor de pKa más grande indica un ácido orgánico más fuerte.',
          correction:
            'La escala pKa es logarítmica negativa (como el pH): a MENOR pKa, MÁS fuerte el ácido (2,4-D con pKa 2.8 es mucho más ácido que el fenol con pKa 10).'
        },
        {
          mistake: 'Asumir que la materia orgánica del suelo posee una CIC fija independiente del pH.',
          correction:
            'La CIC orgánica es carga variable dependiente del pH; en suelos fuertemente ácidos (pH < 4.5) los −COO⁻ se protonan a −COOH neutro y pierden capacidad de retener cationes.'
        }
      ],
      agronomyConnection:
        'Base química directa de Edafología II (5.º, carga variable y acidez), Fertilidad de Suelos y Nutrición Vegetal (8.º, quelatos) y Manejo de Malezas (8.º, pKa y adsorción de herbicidas).',
      masteryChecklist: [
        'Explico diferencias de pKa y basicidad orgánica usando estabilización por resonancia y efecto inductivo (−I).',
        'Calculo razones [A⁻]/[HA] y porcentajes de ionización con Henderson-Hasselbalch a cualquier pH.',
        'Cuantifico la contribución de los ácidos húmicos a la CIC dependiente del pH y el rol de los quelatos.'
      ],
      practiceChecks: [
        {
          id: 'qo-m4-c1',
          question:
            '¿Por qué los ácidos carboxílicos (R−COOH, pKa ≈ 4.5) son millones de veces más ácidos que los alcoholes alifáticos (R−OH, pKa ≈ 16)?',
          options: [
            'Porque los alcoholes carecen de átomos de oxígeno electronegativos',
            'Porque el anión carboxilato (R−COO⁻) estabiliza su carga negativa por resonancia entre dos átomos de oxígeno equivalentes',
            'Porque los ácidos carboxílicos poseen enlace iónico puro con el hidrógeno',
            'Porque el grupo −OH de los alcoholes tiene carga positiva permanente'
          ],
          correctIndex: 1,
          explanation:
            'Al perder H⁺, R−COO⁻ deslocaliza la carga negativa por resonancia entre ambos oxígenos del carboxilo, estabilizando enormemente la base conjugada frente a R−O⁻.'
        },
        {
          id: 'qo-m4-c2',
          question:
            'Los grupos carboxilo (−COOH) de un ácido húmico tienen pKa = 4.5. Si el suelo se encala a pH = 6.5, ¿cuál es su razón [−COO⁻]/[−COOH] y efecto sobre la CIC?',
          options: [
            'Razón 1 : 1 (50 % ionizado), la CIC se reduce a la mitad',
            'Razón 1 : 100 (1 % ionizado), desaparece la carga negativa',
            'Razón 100 : 1 (~99 % ionizado), aumenta fuertemente la carga negativa y la CIC',
            'Razón 10 : 1 (~91 % ionizado), sin cambio alguno en la carga del humus'
          ],
          correctIndex: 2,
          explanation:
            'pH − pKa = 6.5 − 4.5 = 2.0 ⇒ [−COO⁻]/[−COOH] = 10² = 100 : 1 (~99.0 % desprotonado), activando al máximo los sitios negativos del humus.'
        }
      ]
    },
    {
      id: 'qo-m5',
      number: 5,
      level: 'Aplicado',
      readingTime: '22 min',
      accentHue: '#8a4420',
      title: 'Reacciones Orgánicas en Agroecosistemas: Esterificación, Hidrólisis Alcalina y Degradación',
      subtitle:
        'Entiende cómo se sintetizan y se degradan los agroquímicos y biomoléculas en el tanque de mezcla, la hoja y el suelo.',
      objectives: [
        'Clasificar las reacciones orgánicas fundamentales: sustitución, adición, eliminación, esterificación/hidrólisis y oxidación-reducción biológica.',
        'Ejecutar cálculos estequiométricos de esterificación de Fischer (rendimiento porcentual) y predecir productos de oxidación de alcoholes 1.º, 2.º y 3.º.',
        'Modelar la degradación por hidrólisis alcalina (cinética de primer orden y vida media t½), fotólisis UV y biodegradación microbiana de plaguicidas en campo.'
      ],
      fieldHook:
        'En el Oriente de Guatemala (Zacapa y Jutiapa), muchos productores de tomate y chile pimiento mezclan insecticidas organofosforados o piretroides en agua de pozo con pH 8.2–8.8; si una lluvia retrasa la aspersión 4 a 6 horas, la hidrólisis alcalina rompe los enlaces éster del ingrediente activo antes de que toque una sola plaga.',
      keyTerms: [
        {
          term: 'Sustitución, Adición y Eliminación',
          definition:
            'Sustitución cambia un grupo por otro en un carbono; Adición rompe un enlace π sumando átomos a C=C o C=O; Eliminación remueve átomos vecinos creando un doble enlace.'
        },
        {
          term: 'Esterificación de Fischer',
          definition:
            'Reacción reversible catalizada por ácido (H⁺) entre un ácido carboxílico y un alcohol para formar un éster y agua: R−COOH + R\'−OH ⇌ R−COOR\' + H₂O.'
        },
        {
          term: 'Hidrólisis Alcalina (Saponificación)',
          definition:
            'Ruptura irreversible de un enlace éster o fosfoéster por ataque nucleofílico de OH⁻, generando un anión carboxilato (R−COO⁻) y un alcohol (R\'−OH) inactivos.'
        },
        {
          term: 'Vida Media (t½)',
          definition:
            'Tiempo necesario para que se degrade exactamente la mitad (50 %) de la concentración inicial de un compuesto orgánico en agua, follaje o suelo.'
        }
      ],
      sections: [
        {
          heading: '1. Cinco mecanismos esenciales en química orgánica agrícola',
          paragraphs: [
            'Aunque existen miles de transformaciones orgánicas, en agronomía dominan cinco tipos maestros: sustitución nucleofílica (clave en la ruptura de plaguicidas), adición sobre enlaces π (como la hidrogenación de aceites vegetales y pasos del ciclo de Krebs), eliminación (deshidratación de alcoholes a alquenos), condensación/esterificación y reacciones redox orgánicas.',
            'En química orgánica, oxidar significa aumentar los enlaces C−O (o perder átomos de H) y reducir significa ganar H (o perder O). Así, al oxidar de forma controlada un alcohol primario se obtiene primero un aldehído y luego un ácido carboxílico (como cuando el etanol del café se avinagra a ácido acético); un alcohol secundario se oxida solo hasta cetona; y un alcohol terciario resiste la oxidación suave por carecer de H en el carbono del −OH.'
          ]
        },
        {
          heading: '2. Esterificación vs. Hidrólisis alcalina: la química que salva tu fumigación',
          paragraphs: [
            'En la esterificación de Fischer (catálisis ácida), un ácido carboxílico y un alcohol condensan reversiblemente en un éster más agua. Por el contrario, cuando un éster —incluidos insecticidas organofosforados como malatión o clorpirifos, carbamatos y piretroides— entra en contacto con agua alcalina (pH > 7.5), los iones hidróxido (OH⁻) atacan el carbono electrófilo δ⁺ del carbonilo o fósforo, rompiendo irreversiblemente la molécula.',
            'Esta descomposición sigue cinética de primer orden descrita por su vida media t½: cada vez que transcurre un intervalo t½ se destruye el 50 % de lo que quedaba activo. En aguas duras y alcalinas, un producto que a pH 5.5 dura semanas puede degradarse en apenas 1 a 3 horas dentro de la bomba o tanque de mezcla.'
          ],
          highlight:
            'Regla operativa en campo: cada vida media (t½) destruye el 50 % del ingrediente activo restante (1 t½ → 50 %, 2 t½ → 25 %, 3 t½ → 12.5 %). Ajusta SIEMPRE el agua a pH 5.5–6.0 antes de agregar ésteres organofosforados, carbamatos o piretroides.'
        },
        {
          heading: '3. Fotólisis UV y biodegradación microbiana en el agroecosistema',
          paragraphs: [
            'Una vez depositada sobre la hoja o el suelo, toda molécula orgánica enfrenta dos rutas naturales de degradación adicionales. La fotólisis ocurre cuando fotones ultravioleta del sol tropical excitan enlaces π o débiles C−O/P−O rompiendo el agroquímico (por eso las aplicaciones foliares rinden mejor temprano en la mañana o al final de la tarde).',
            'En el suelo, bacterias y hongos heterótrofos emplean enzimas hidrolasas y oxigenasas para fragmentar residuos orgánicos y plaguicidas hasta mineralizarlos completamente en CO₂, H₂O y sales inorgánicas, proceso favorecido por buena humedad, aireación y materia orgánica activa.'
          ]
        }
      ],
      referenceTable: {
        title: 'Principales reacciones orgánicas y su manifestación en la agricultura',
        headers: ['Tipo de reacción', 'Transformación química', 'Condición clave', 'Ejemplo en agroecosistemas'],
        rows: [
          ['Adición', 'C=C + H₂ → C−C (saturación)', 'Catalizador / enlace π', 'Hidrogenación de aceites; hidratación en ciclo de Krebs'],
          ['Eliminación', 'R−CH₂−CH₂OH → R−CH=CH₂ + H₂O', 'Calor / ácido o enzima', 'Deshidratación de alcoholes; síntesis de etileno'],
          ['Esterificación', 'R−COOH + R\'−OH ⇌ R−COOR\' + H₂O', 'Catálisis ácida (H⁺)', 'Aromas de frutos, triglicéridos y ceras foliares'],
          ['Hidrólisis alcalina', 'R−COOR\' + OH⁻ → R−COO⁻ + R\'−OH', 'Agua alcalina (pH > 7.5)', 'Degradación rápida de malatión y piretroides en tanque'],
          ['Oxidación orgánica', 'Alcohol 1.º → Aldehído → Ácido', 'Agente oxidante / O₂', 'Avinagramiento de etanol a ácido acético en café']
        ]
      },
      formulas: [
        {
          label: 'Esterificación de Fischer (balance molar 1 : 1)',
          expression: 'R−COOH + R\'−OH ⇌(H⁺) R−COOR\' + H₂O',
          note: 'Conservación de masa: CH₃COOH (60) + CH₃CH₂OH (46) = 106 g/mol = CH₃COOCH₂CH₃ (88) + H₂O (18).'
        },
        {
          label: 'Hidrólisis alcalina de ésteres',
          expression: 'R−COOR\' + OH⁻ → R−COO⁻ + R\'−OH',
          note: 'Reacción irreversible cuya velocidad se dispara al elevar el pH del agua por encima de 7.5.'
        },
        {
          label: 'Cinética de degradación de primer orden',
          expression: 'C(t) = C₀ · (1/2)^(t ÷ t½)   |   % Degradado = 100 % − % Remanente',
          note: 'Para n = t ÷ t½ vidas medias: n = 1 → 50 %, n = 2 → 25 %, n = 3 → 12.5 % activo remanente.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Predice el producto de oxidación controlada para los siguientes alcoholes: a) butan-1-ol (primario), b) butan-2-ol (secundario) y c) 2-metilpropan-2-ol (terciario).',
          steps: [
            'a) El butan-1-ol es alcohol primario (2 H en el carbono del −OH): primero se oxida a aldehído (butanal) y si continúa la oxidación forma ácido butanoico.',
            'b) El butan-2-ol es alcohol secundario (1 H en el carbono del −OH): se oxida a una cetona (butanona) y allí se detiene bajo condiciones suaves.',
            'c) El 2-metilpropan-2-ol es alcohol terciario (0 H en el carbono del −OH): no reacciona frente a oxidantes suaves.'
          ],
          answer: 'a) Butanal → ácido butanoico  |  b) Butanona  |  c) Sin oxidación suave'
        },
        {
          level: 'Intermedio',
          problem:
            'En la esterificación de Fischer del acetato de etilo (CH₃COOH + CH₃CH₂OH ⇌ CH₃COOCH₂CH₃ + H₂O; MM ácido = 60 g/mol, MM éster = 88 g/mol), reaccionan 120 g de ácido acético con exceso de etanol logrando un rendimiento del 75 %. ¿Cuántos gramos de éster se obtienen?',
          steps: [
            'Convertimos la masa del reactivo limitante (ácido acético) a moles: n = 120 g ÷ 60 g/mol = 2.0 mol.',
            'Por estequiometría 1 : 1, los moles teóricos de acetato de etilo son también 2.0 mol.',
            'Calculamos el rendimiento teórico en gramos: 2.0 mol × 88 g/mol = 176 g de éster.',
            'Aplicamos el rendimiento real del 75 %: 176 g × 0.75 = 132 g de acetato de etilo.'
          ],
          answer: '132 g de acetato de etilo'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Un insecticida organofosforado preparado en Zacapa con agua de pozo alcalina (pH 8.5) tiene vida media t½ = 2.0 horas. Si una tormenta detiene la fumigación durante 6.0 horas, ¿qué porcentaje queda activo y cuánto se destruyó?',
          steps: [
            'Calculamos cuántas vidas medias transcurrieron: n = t ÷ t½ = 6.0 h ÷ 2.0 h = 3 vidas medias.',
            'Aplicamos la ecuación de decaimiento: % activo = 100 % × (1/2)³ = 100 % ÷ 8 = 12.5 %.',
            'Calculamos el porcentaje destruido por hidrólisis: 100 % − 12.5 % = 87.5 %.',
            'Decisión técnica: la mezcla perdió casi 9/10 de su potencia; para evitarlo se debe acidificar el agua antes de disolver el insecticida.'
          ],
          answer: 'Queda 12.5 % activo y se destruyó el 87.5 % por hidrólisis alcalina'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Pensar que si la vida media es 2 horas, en 4 horas (el doble) se habrá degradado el 100 % del producto.',
          correction:
            'En cinética de primer orden cada vida media reduce a la mitad lo que queda: en 2 h queda 50 %, en 4 h queda 25 % y en 6 h queda 12.5 %.'
        },
        {
          mistake: 'Suponer que un alcohol secundario se oxida fácilmente hasta ácido carboxílico.',
          correction:
            'Los alcoholes secundarios solo se oxidan hasta cetona; convertirlos en ácido exigiría condiciones drásticas que rompen enlaces carbono-carbono.'
        }
      ],
      agronomyConnection:
        'Conecta directamente con el metabolismo redox en Bioquímica (3.º), biodegradación en Microbiología Agrícola (6.º) y tecnología de aplicación en MIP (10.º).',
      masteryChecklist: [
        'Clasifico reacciones de sustitución, adición, eliminación, esterificación, hidrólisis y redox orgánica.',
        'Resuelvo problemas estequiométricos de esterificación y predigo oxidación de alcoholes 1.º, 2.º y 3.º.',
        'Cuantifico la pérdida de ingredientes activos por hidrólisis alcalina usando vidas medias (t½).'
      ],
      practiceChecks: [
        {
          id: 'qo-m5-c1',
          question:
            'Un insecticida organofosforado presenta vida media t½ = 2.0 h en agua alcalina (pH 8.5). Si la mezcla permanece 6.0 h en el tanque antes de asperjarse, ¿qué porcentaje del ingrediente activo permanece intacto?',
          options: ['0 %', '25.0 %', '33.3 %', '12.5 %'],
          correctIndex: 3,
          explanation:
            'Transcurren n = 6.0 ÷ 2.0 = 3 vidas medias; la fracción remanente es (1/2)³ = 1/8 = 12.5 % (se perdió 87.5 %).'
        },
        {
          id: 'qo-m5-c2',
          question:
            '¿Qué productos se obtienen al someter el propan-1-ol (alcohol primario) y el propan-2-ol (alcohol secundario) a oxidación orgánica controlada?',
          options: [
            'Propan-1-ol → propanal (y luego ácido propanoico); propan-2-ol → propanona (cetona)',
            'Propan-1-ol → propanona; propan-2-ol → ácido propanoico',
            'Ambos alcoholes producen exclusivamente propeno y agua',
            'Ninguno de los dos alcoholes puede oxidarse en presencia de oxidantes suaves'
          ],
          correctIndex: 0,
          explanation:
            'Los alcoholes primarios se oxidan secuencialmente a aldehído y ácido carboxílico, mientras los secundarios se oxidan únicamente hasta cetona.'
        }
      ]
    },
    {
      id: 'qo-m6',
      number: 6,
      level: 'Avanzado',
      readingTime: '23 min',
      accentHue: '#244d73',
      title: 'Polaridad Molecular, Fuerzas Intermoleculares, log P (Kow), Tensoactivos y Formulaciones Agroquímicas',
      subtitle:
        'Domina la química de la solubilidad, las emulsiones y las membranas para mezclar agroquímicos sin cortes ni pérdidas.',
      objectives: [
        'Predecir la polaridad molecular y las fuerzas intermoleculares (puentes de hidrógeno, dipolo–dipolo, dispersión de London) para explicar puntos de ebullición y solubilidad en agua o lípidos.',
        'Interpretar el coeficiente de partición octanol-agua (Kow y log P) para predecir penetración en la cutícula cerosa foliar, movilidad en suelo y tipo de formulación adecuada.',
        'Explicar el papel anfipático de tensoactivos/coadyuvantes (y su paralelismo con fosfolípidos biológicos) y aplicar el orden correcto de mezcla en tanque de formulaciones WG, WP, SC, EC y SL.'
      ],
      fieldHook:
        'En plantaciones de banano, palma de aceite y caña en Costa Sur (Escuintla y Retalhuleu) y en brócoli del Altiplano, las gotas de agua pura rebotan sobre las hojas cerosas como esferas de mercurio; elegir bien entre formulaciones EC, SC, WG o SL y añadir el tensoactivo correcto depende 100 % de la polaridad molecular.',
      keyTerms: [
        {
          term: 'Puente de Hidrógeno',
          definition:
            'Atracción intermolecular fuerte entre un H enlazado a O, N o F (δ⁺) y un par libre de otro O, N o F; eleva drásticamente la solubilidad acuosa y los puntos de ebullición.'
        },
        {
          term: 'Coeficiente Octanol-Agua (Kow / log P)',
          definition:
            'Relación de equilibrio [C]_octanol ÷ [C]_agua (log P = log₁₀ Kow); cuantifica lipofilia: log P > 3 indica afinidad por ceras/grasas y log P < 0 indica alta hidrofilia.'
        },
        {
          term: 'Molécula Anfipática (Tensoactivo / Fosfolípido)',
          definition:
            'Molécula con cabeza polar hidrofílica y cola apolar lipofílica; forma micelas para estabilizar emulsiones aceite-en-agua y bicapas en las membranas celulares.'
        },
        {
          term: 'Formulaciones Agroquímicas (SL, EC, SC, WP, WG)',
          definition:
            'Presentaciones tecnológicas que adaptan la polaridad y estado físico de un ingrediente activo para dispersarlo uniformemente en el agua de aspersión.'
        }
      ],
      sections: [
        {
          heading: '1. Polaridad, geometría y fuerzas intermoleculares ("lo semejante disuelve a lo semejante")',
          paragraphs: [
            'La polaridad de una molécula depende tanto de la diferencia de electronegatividad de sus enlaces como de su geometría 3D: el CO₂ posee enlaces polares C=O pero al ser lineal (180°) los dipolos se cancelan y resulta apolar, mientras el agua y los alcoholes son fuertemente polares. Entre moléculas neutras actúan tres fuerzas en orden decreciente: puentes de hidrógeno (O−H, N−H) > interacciones dipolo–dipolo (C=O) > fuerzas de dispersión de London (presentes en toda cadena C−H).',
            'El principio "lo semejante disuelve a lo semejante" rige la química de campo: los solutos polares capaces de formar puentes de hidrógeno se disuelven en agua, mientras las cadenas hidrocarbonadas largas (como las ceras epicuticulares C₂₆–C₃₄ de las hojas) interactúan solo por fuerzas de London y repelen el agua pura.'
          ]
        },
        {
          heading: '2. Coeficiente Kow (log P), tensoactivos y puente hacia las biomoléculas',
          paragraphs: [
            'Para predecir si un compuesto prefiere la fase acuosa (savia, agua de riego) o la fase lipídica (cutícula cerosa, membranas, humus) medimos Kow = [C]_octanol ÷ [C]_agua y su logaritmo log P. El glifosato (log P ≈ −3.2) es altamente polar y se formula como concentrado soluble (SL); la atrazina (log P ≈ 2.6) suele ir como SC o WG; y la cipermetrina (log P > 5) es lipofílica y se formula como concentrado emulsionable (EC).',
            'Aquí entran las moléculas anfipáticas: los tensoactivos reducen la tensión superficial del agua (permitiendo que la gota se extienda sobre la hoja cerosa) y forman micelas que dispersan gotículas de aceite (EC) en el tanque. Exactamente ese mismo principio anfipático es el que organiza los fosfolípidos en bicapas celulares, tendiendo el puente directo hacia las biomoléculas del Módulo 7.'
          ],
          highlight:
            'Orden de oro en mezcla de tanque (sin cortes ni obstrucciones): 1) Agua + Corrector de pH/dureza → 2) Sólidos dispersables (WP, WG/WDG) → 3) Suspensiones concentradas (SC) → 4) Emulsionables (EC) → 5) Solubles en agua (SL) → 6) Coadyuvante/tensoactivo al final.'
        },
        {
          heading: '3. Selección de formulaciones (EC, WP, SC, SL, WG) y prevención de incompatibilidad física',
          paragraphs: [
            'Cada formulación equilibra eficacia y seguridad operativa. Los EC penetran muy bien la cutícula foliar, pero sus solventes orgánicos pueden provocar fitotoxicidad si se aplican bajo calor intenso. Los WP son económicos pero liberan polvo inhalable y erosionan boquillas; por eso la agronomía moderna privilegia gránulos dispersables (WG) y suspensiones base agua (SC).',
            'Antes de mezclar dos o más formulaciones distintas en un tanque de 200 o 1,000 L conviene realizar la prueba de la jarra (jar test) en 1 L de agua manteniendo el orden exacto de adición para verificar que no aparezcan flóculos, espuma excesiva ni separación de fases.'
          ]
        }
      ],
      referenceTable: {
        title: 'Guía técnica de formulaciones agroquímicas según polaridad del ingrediente activo',
        headers: ['Código y nombre', 'Perfil polar (log P)', 'Fase en tanque de agua', 'Ventaja / Precaución clave'],
        rows: [
          ['SL (Concentrado soluble)', 'Muy polar (log P < 0, ej. glifosato)', 'Solución verdadera transparente', 'No sedimenta; suele requerir coadyuvante en hoja cerosa'],
          ['EC (Concentrado emulsionable)', 'Lipofílico (log P > 3, ej. piretroides)', 'Emulsión lechosa (micelas aceite/agua)', 'Gran penetración foliar; solventes pueden quemar con calor'],
          ['SC (Suspensión concentrada)', 'Baja solubilidad (sólido fino)', 'Suspensión fluida base agua', 'Sin polvo ni solventes agresivos; agitar antes de medir'],
          ['WP (Polvo mojable)', 'Insoluble en agua (polvo seco)', 'Suspensión (requiere agitación)', 'Económico, pero genera polvo inhalable y desgasta boquillas'],
          ['WG / WDG (Gránulos dispersables)', 'Insoluble en agua (gránulo seco)', 'Suspensión fina al desintegrarse', 'Más seguro y limpio que WP; pre-dispersar primero']
        ]
      },
      formulas: [
        {
          label: 'Coeficiente de partición octanol-agua',
          expression: 'Kow = [C]_octanol ÷ [C]_agua   |   log P = log₁₀(Kow)',
          note: 'log P < 0 = hidrofílico (SL); log P entre 1 y 3 = intermedio; log P > 3.5 = lipofílico (EC, alta adsorción a MOS).'
        },
        {
          label: 'Dosificación comercial desde i.a.',
          expression: 'Dosis comercial (L/ha) = Dosis i.a. (g/ha) ÷ Concentración (g i.a./L)',
          note: 'Para bomba de mochila de 20 L: mL/bomba = (mL/ha ÷ Volumen de caldo L/ha) × 20 L.'
        },
        {
          label: 'Escala de fuerzas intermoleculares (neutras)',
          expression: 'Puentes de H (O−H, N−H)  >  Dipolo–Dipolo (C=O)  >  Dispersión de London (C−H)',
          note: 'A mayor fuerza intermolecular a igual masa molar, mayor punto de ebullición.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Ordena de menor a mayor punto de ebullición cuatro compuestos orgánicos de masa molar casi igual (58–60 g/mol): butano (C₄H₁₀), propanona (C₃H₆O), propan-1-ol (C₃H₈O) y ácido acético (C₂H₄O₂).',
          steps: [
            'Butano (58 g/mol, alcano apolar): solo presenta fuerzas débiles de London ⇒ punto de ebullición más bajo (~0 °C) e insoluble en agua.',
            'Propanona (58 g/mol, cetona polar): posee dipolo–dipolo en C=O pero no forma puentes de H consigo misma ⇒ ~56 °C.',
            'Propan-1-ol (60 g/mol, alcohol): forma puentes de hidrógeno intermoleculares por su −OH ⇒ ~97 °C.',
            'Ácido acético (60 g/mol, ácido carboxílico): forma dímeros por doble puente de hidrógeno ⇒ punto de ebullición más alto (~118 °C).'
          ],
          answer: 'Butano (0 °C) < Propanona (56 °C) < Propan-1-ol (97 °C) < Ácido acético (118 °C)'
        },
        {
          level: 'Intermedio',
          problem:
            'En una prueba de partición en equilibrio, un fungicida alcanza 400 mg/L en 1-octanol y 0.4 mg/L en agua. Calcula Kow y log P, e interpreta su comportamiento en follaje y suelo.',
          steps: [
            'Calculamos Kow = [C]_octanol ÷ [C]_agua = 400 ÷ 0.4 = 1,000.',
            'Calculamos log P = log₁₀(1,000) = 3.0.',
            'Interpretación foliar: al ser lipofílico (1,000 veces más afín a fase grasa), se adhiere y penetra bien la cutícula cerosa (candidato a formulación EC o SC).',
            'Interpretación edáfica: queda fuertemente retenido por la materia orgánica del suelo, presentando bajo riesgo de lixiviación hacia agua subterránea.'
          ],
          answer: 'Kow = 1,000  |  log P = 3.0 (lipofílico, buena penetración cuticular y baja lixiviación)'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Debes aplicar 125 g i.a./ha de un piretroide EC 25 % (250 g i.a./L) mezclado con un fungicida WG y un coadyuvante no iónico usando 200 L/ha de agua. Calcula los mL de EC por bomba de 20 L e indica el orden exacto de mezcla.',
          steps: [
            'Calculamos dosis comercial por hectárea: 125 g i.a./ha ÷ 250 g i.a./L = 0.50 L/ha = 500 mL/ha.',
            'Convertimos a bomba de mochila de 20 L: (500 mL/ha ÷ 200 L/ha) × 20 L = 2.5 mL/L × 20 L = 50 mL de EC por bomba.',
            'Establecemos el orden correcto de mezcla: 1) Agua + acidificante (pH 5.5–6.0) → 2) Fungicida WG (pre-dispersado) → 3) Piretroide EC (50 mL) → 4) Coadyuvante no iónico al final.'
          ],
          answer: '50 mL de EC por bomba de 20 L  |  Orden: Agua + pH → WG → EC → Coadyuvante'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Agregar un concentrado emulsionable (EC) o aceite antes de disolver un polvo mojable (WP) o gránulo (WG).',
          correction:
            'El solvente aceitoso del EC envuelve los gránulos sólidos del WP/WG creando grumos pegajosos que obstruyen filtros y boquillas; los sólidos dispersables siempre van antes que los EC.'
        },
        {
          mistake: 'Creer que un plaguicida con log P = 5 se lixiviará rápidamente hacia los mantos freáticos.',
          correction:
            'Es lo opuesto: moléculas muy lipofílicas (log P alto) son hidrofóbicas y quedan adsorbidas firmemente en el humus (alto Koc); el mayor riesgo de lixiviación ocurre con moléculas muy polares o aniónicas de log P bajo.'
        }
      ],
      agronomyConnection:
        'Se aplica directamente en tecnología de aspersión de Cultivos Extensivos (8.º), Fitopatología II (8.º), Manejo de Malezas (8.º) y MIP (10.º), y enlaza con membranas en Bioquímica (3.º).',
      masteryChecklist: [
        'Predigo solubilidad y puntos de ebullición a partir de puentes de hidrógeno, dipolo–dipolo y fuerzas de London.',
        'Calculo e interpreto Kow y log P para vincular polaridad con penetración foliar, lixiviación y formulación.',
        'Calculo dosis comerciales de agroquímicos y aplico el orden de mezcla en tanque sin cortes ni taponamientos.'
      ],
      practiceChecks: [
        {
          id: 'qo-m6-c1',
          question:
            'En equilibrio octanol-agua, un agroquímico registra 400 mg/L en octanol y 0.4 mg/L en agua. ¿Cuáles son su Kow, su log P y su perfil predominante?',
          options: [
            'Kow = 0.001, log P = −3.0; altamente hidrofílico (formulación SL)',
            'Kow = 100, log P = 2.0; soluble en agua pura sin coadyuvante',
            'Kow = 1,000, log P = 3.0; lipofílico con afinidad por ceras cuticulares (candidato a EC o SC)',
            'Kow = 400, log P = 4.0; compuesto iónico inorgánico'
          ],
          correctIndex: 2,
          explanation:
            'Kow = 400 ÷ 0.4 = 1,000 y log P = log₁₀(1,000) = 3.0, indicando carácter lipofílico afín a la cutícula cerosa foliar y a formulaciones EC o SC.'
        },
        {
          id: 'qo-m6-c2',
          question:
            'Al preparar en tanque una mezcla que contiene corrector de pH, fungicida en gránulos dispersables (WG), insecticida emulsionable (EC) y coadyuvante, ¿cuál es el orden correcto de adición?',
          options: [
            'EC → coadyuvante → WG → agua con corrector de pH',
            'Agua + corrector de pH → WG → EC → coadyuvante al final',
            'Coadyuvante → agua → EC → WG sin agitación',
            'WG seco directo en EC puro y luego agregar agua'
          ],
          correctIndex: 1,
          explanation:
            'Siempre se acondiciona primero el agua (pH/dureza), se dispersan los sólidos (WP/WG), luego se incorporan los emulsionables (EC) y se cierra con el coadyuvante para evitar cortes y espuma.'
        }
      ]
    },
    {
      id: 'qo-m7',
      number: 7,
      level: 'Profundización',
      readingTime: '23 min',
      accentHue: '#5c3d6e',
      title: 'Biomoléculas Vegetales: Carbohidratos, Lípidos, Aminoácidos y Proteínas',
      subtitle:
        'Descubre la arquitectura orgánica detrás del almidón del maíz, la rigidez de la celulosa, los aceites vegetales y las enzimas de la planta.',
      objectives: [
        'Diferenciar monosacáridos (glucosa, fructosa), disacáridos (sacarosa) y polisacáridos vegetales, explicando el impacto estructural del enlace glucosídico α-1,4 (almidón) frente a β-1,4 (celulosa).',
        'Analizar la estructura química de ácidos grasos saturados e insaturados cis, triglicéridos, fosfolípidos de membrana y ceras cuticulares.',
        'Determinar la estructura de α-aminoácidos, su forma zwitteriónica, el cálculo del punto isoeléctrico (pI) y la formación del enlace peptídico en proteínas vegetales.'
      ],
      fieldHook:
        'Durante el llenado de grano de maíz y frijol en Oriente y Petén, la planta transporta sacarosa por el floema para polimerizarla en almidón (α-1,4) en el grano y celulosa (β-1,4) en el tallo; mientras en palma de aceite y aguacate la saturación de los ácidos grasos define la fluidez del aceite, y en hortalizas del Altiplano los bioestimulantes de L-aminoácidos mitigan el estrés.',
      keyTerms: [
        {
          term: 'Enlace O-Glucosídico (α-1,4 vs. β-1,4)',
          definition:
            'Unión covalente por condensación (libera H₂O) entre monosacáridos; la orientación α-1,4 origina hélices digeribles (almidón) y la β-1,4 origina microfibrillas lineales rígidas (celulosa).'
        },
        {
          term: 'Ácido Graso Saturado vs. Insaturado cis',
          definition:
            'Ácido carboxílico de cadena larga (C₁₂–C₂₂): los saturados (palmítico 16:0) son rectos y sólidos; los insaturados cis (oleico 18:1) presentan codos rígidos que bajan el punto de fusión.'
        },
        {
          term: 'Zwitterión y Punto Isoeléctrico (pI)',
          definition:
            'Especie dipolar eléctricamente neutra de un aminoácido (⁺H₃N−CH(R)−COO⁻) cuya concentración máxima ocurre al pH específico denominado punto isoeléctrico (pI).'
        },
        {
          term: 'Enlace Peptídico',
          definition:
            'Enlace tipo amida (−CO−NH−) formado por condensación entre el −COOH de un aminoácido y el −NH₂ del siguiente (liberando 1 H₂O por enlace); tiene carácter parcial de doble enlace y geometría plana.'
        }
      ],
      sections: [
        {
          heading: '1. Carbohidratos vegetales: energía (almidón), transporte (sacarosa) y sostén (celulosa)',
          paragraphs: [
            'Los carbohidratos nacen directamente de la fotosíntesis. La D-glucosa (aldohexosa, C₆H₁₂O₆, MM = 180 g/mol) y la D-fructosa (cetohexosa) se unen por condensación liberando una molécula de agua para formar sacarosa (C₁₂H₂₂O₁₁, MM = 342 g/mol). Al bloquear ambos carbonos anoméricos, la sacarosa es un azúcar no reductor: el vehículo ideal y químicamente estable que circula por el floema desde las hojas hasta frutos y raíces.',
            'Polimerizando miles de unidades de D-glucosa, las plantas fabrican dos polímeros opuestos con una sola variación estereoquímica. El almidón (amilosa α-1,4 y amilopectina ramificada α-1,6) almacena energía compacta en maíz, frijol y papa; la celulosa enlaza las mismas glucosas en configuración β-1,4, formando cadenas totalmente extendidas unidas por densos puentes de hidrógeno en la pared celular.'
          ],
          highlight:
            'Una sola diferencia estereoquímica transforma todo el reino vegetal: los enlaces α-1,4 del almidón se enrollan en hélices accesibles a las enzimas amilasas (reserva alimenticia), mientras los enlaces β-1,4 de la celulosa forman microfibrillas rectas cristalinas capaces de sostener árboles de 40 metros.'
        },
        {
          heading: '2. Lípidos agrícolas: aceites de palma y aguacate, bicapas y ceras cuticulares',
          paragraphs: [
            'Los lípidos son biomoléculas predominantemente apolares solubles en solventes orgánicos. Los triacilgliceroles (aceites y grasas) son triésteres de glicerol con tres ácidos grasos: cuando abundan ácidos grasos saturados como el palmítico (16:0 en palma de aceite), las cadenas rectas se empaquetan bien y suben el punto de fusión; cuando predominan ácidos grasos insaturados cis como el oleico (18:1 cis en aguacate Hass), el doble enlace cis introduce un ángulo de ~120° que impide el empaquetamiento y mantiene el aceite fluido.',
            'Otras dos clases lipídicas sostienen la vida de la planta: los fosfolípidos anfipáticos (dos colas de ácido graso + cabeza fosfato polar) que ensamblan la bicapa fluida de las membranas celulares, y las ceras epicuticulares (ésteres de cadenas muy largas C₄₀–C₆₀) que impermeabilizan hojas y frutos contra la desecación.'
          ]
        },
        {
          heading: '3. L-Aminoácidos, punto isoeléctrico (pI) y enlace peptídico',
          paragraphs: [
            'Las proteínas y enzimas vegetales (como la RuBisCO que fija el CO₂) son polímeros de 20 L-α-aminoácidos unidos por enlaces peptídicos (−CO−NH−). Un detalle clave para agrónomos al evaluar bioestimulantes foliares es su quiralidad: los ribosomas vegetales incorporan únicamente L-aminoácidos libres (obtenidos por hidrólisis enzimática), mientras la hidrólisis química fuerte racemiza parte a D-aminoácidos de baja asimilación.',
            'Como cada aminoácido posee un grupo ácido (−COOH, pKa₁ ≈ 2) y uno básico (−NH₂, pKa₂ ≈ 9–10), su carga neta cambia con el pH: es catión (+1) a pH < pI, zwitterión neutro (0) en el punto isoeléctrico pI = (pKa₁ + pKa₂)/2 (para cadenas laterales neutras) y anión (−1) a pH > pI. Además, al unir n aminoácidos se forman exactamente n − 1 enlaces peptídicos y se liberan n − 1 moléculas de agua.'
          ]
        }
      ],
      referenceTable: {
        title: 'Comparativa química de las grandes biomoléculas vegetales',
        headers: ['Biomolécula', 'Monómero / Unidad', 'Enlace covalente clave', 'Función agronómica principal'],
        rows: [
          ['Sacarosa (C₁₂H₂₂O₁₁)', 'Glucosa + Fructosa', 'O-glucosídico α-1,β-2', 'Principal carbohidrato transportado por el floema (caña)'],
          ['Almidón', 'D-Glucosa', 'α-1,4 y ramificación α-1,6', 'Reserva energética en granos (maíz, frijol) y tubérculos'],
          ['Celulosa', 'D-Glucosa', 'β-1,4 (cadenas lineales)', 'Armazón rígido de la pared celular y rastrojo agrícola'],
          ['Triacilgliceroles / Ceras', 'Glicerol/Alcohol + Ác. grasos', 'Enlace éster (−COOR)', 'Reserva oleosa (palma, aguacate) y cutícula foliar'],
          ['Proteínas / Enzimas', '20 L-α-Aminoácidos', 'Enlace peptídico (−CO−NH−)', 'Catálisis enzimática (RuBisCO), proteína en grano de frijol']
        ]
      },
      formulas: [
        {
          label: 'Condensación de oligómeros de glucosa',
          expression: 'MM_oligómero = n × 180 − (n − 1) × 18',
          note: 'Cada enlace O-glucosídico libera 1 H₂O (18 g/mol); para un disacárido (n = 2): 360 − 18 = 342 g/mol.'
        },
        {
          label: 'Punto Isoeléctrico (cadena lateral neutra)',
          expression: 'pI = (pKa₁ + pKa₂) ÷ 2',
          note: 'A pH < pI domina la forma positiva (+); a pH = pI el zwitterión neutro (0); a pH > pI la forma negativa (−).'
        },
        {
          label: 'Estequiometría de enlaces peptídicos',
          expression: 'Enlaces peptídicos = n_aminoácidos − 1 = moléculas de H₂O liberadas',
          note: 'Un tripéptido (3 aminoácidos) contiene 2 enlaces peptídicos y libera 2 moléculas de agua al formarse.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Calcula la masa molar de la sacarosa (C₁₂H₂₂O₁₁) y de un oligómero lineal de 10 unidades de glucosa (glucosa = 180 g/mol, H₂O = 18 g/mol).',
          steps: [
            'Para la sacarosa se unen n = 2 hexosas formando 1 enlace glucosídico (libera 1 H₂O): MM = 2(180) − 1(18) = 360 − 18 = 342 g/mol.',
            'Comprobación directa desde C₁₂H₂₂O₁₁: 12(12) + 22(1) + 11(16) = 144 + 22 + 176 = 342 g/mol.',
            'Para el oligómero de n = 10 glucosas se forman 9 enlaces glucosídicos (libera 9 H₂O): MM = 10(180) − 9(18) = 1,800 − 162 = 1,638 g/mol.'
          ],
          answer: 'Sacarosa = 342 g/mol  |  Oligómero de 10 glucosas = 1,638 g/mol'
        },
        {
          level: 'Intermedio',
          problem:
            'La glicina (cadena lateral neutra −H) tiene pKa₁ (−COOH) = 2.34 y pKa₂ (−NH₃⁺) = 9.60. Calcula su punto isoeléctrico (pI) e indica su carga neta predominante a pH 2.0, pH 6.0 y pH 11.0.',
          steps: [
            'Aplicamos pI = (pKa₁ + pKa₂) ÷ 2 = (2.34 + 9.60) ÷ 2 = 11.94 ÷ 2 = 5.97.',
            'A pH 2.0 (menor que pKa₁ y pI): ambos grupos están protonados (⁺H₃N−CH₂−COOH) ⇒ carga neta +1.',
            'A pH 6.0 (prácticamente igual al pI = 5.97): predomina el zwitterión (⁺H₃N−CH₂−COO⁻) ⇒ carga neta 0.',
            'A pH 11.0 (mayor que pKa₂ y pI): ambos grupos están desprotonados (H₂N−CH₂−COO⁻) ⇒ carga neta −1.'
          ],
          answer: 'pI = 5.97  |  Carga neta: +1 (pH 2.0), 0 zwitterión (pH 6.0), −1 (pH 11.0)'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Compara el Grado de Insaturación (GI) del ácido palmítico (C₁₆H₃₂O₂, saturado 16:0, principal en palma de aceite) y del ácido oleico (C₁₈H₃₄O₂, monoinsaturado 18:1 cis, abundante en aguacate Hass). ¿Por qué el aceite de aguacate permanece fluido en clima frío del Altiplano?',
          steps: [
            'Ácido palmítico (C₁₆H₃₂O₂): GI = 16 − (32 ÷ 2) + 1 = 1 (únicamente el enlace π del grupo carboxilo C=O; su cadena de 16 C es totalmente saturada y recta).',
            'Ácido oleico (C₁₈H₃₄O₂): GI = 18 − (34 ÷ 2) + 1 = 2 (1 enlace π del C=O más 1 doble enlace C=C en configuración cis).',
            'Las cadenas rectas del palmítico maximizan fuerzas de London y solidifican fácil (~63 °C puro), mientras el codo rígido cis del oleico impide el empaquetamiento estrecho bajando el punto de fusión (~13 °C).'
          ],
          answer: 'Palmítico GI = 1 (cadena recta, mayor punto de fusión) vs. Oleico GI = 2 (codo cis que mantiene fluido el aceite)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Sumar 2 × 180 = 360 g/mol como masa molar de la sacarosa o maltosa olvidando la pérdida de agua.',
          correction:
            'Toda condensación glucosídica o peptídica libera exactamente 1 H₂O (18 g/mol) por enlace formado, por eso el disacárido pesa 342 g/mol.'
        },
        {
          mistake: 'Adquirir bioestimulantes de aminoácidos sin verificar en ficha técnica el porcentaje de L-aminoácidos libres.',
          correction:
            'La hidrólisis ácida fuerte genera mezclas racémicas D/L parcialmente inaprovechables; exige hidrólisis enzimática rica en L-aminoácidos biológicamente activos.'
        }
      ],
      agronomyConnection:
        'Puente inmediato hacia Bioquímica (3.º, glucólisis, fotosíntesis y enzimas), Fisiología Vegetal (5.º, transporte floemático) y Calidad Agroindustrial (9.º, aceites, granos y poscosecha).',
      masteryChecklist: [
        'Explico las diferencias estructurales y funcionales entre sacarosa, almidón (α-1,4) y celulosa (β-1,4).',
        'Relaciono saturación e isomería cis de ácidos grasos con la fluidez de aceites vegetales y membranas.',
        'Calculo el punto isoeléctrico (pI), la carga de aminoácidos según pH y la estequiometría de enlaces peptídicos.'
      ],
      practiceChecks: [
        {
          id: 'qo-m7-c1',
          question:
            '¿Cuál es la diferencia química fundamental que hace al almidón del maíz digerible como reserva energética mientras la celulosa del rastrojo forma fibras rígidas indigeribles para humanos?',
          options: [
            'El almidón une glucosas mediante enlaces α-1,4 (estructura helicoidal accesible), mientras la celulosa usa enlaces β-1,4 (cadenas lineales rígidas con puentes de H)',
            'El almidón está formado por fructosa y la celulosa está formada por aminoácidos',
            'La celulosa contiene nitrógeno en su anillo mientras el almidón contiene fósforo',
            'El almidón es un lípido saturado y la celulosa es un polímero aromático'
          ],
          correctIndex: 0,
          explanation:
            'Ambos son homopolímeros de D-glucosa, pero la configuración α-1,4 del almidón forma hélices digeribles por amilasas, mientras la β-1,4 de la celulosa forma microfibrillas cristalinas lineales.'
        },
        {
          id: 'qo-m7-c2',
          question:
            'La glicina posee pKa₁ = 2.34 y pKa₂ = 9.60. ¿Cuál es su punto isoeléctrico (pI) y qué especie predomina en una solución a pH = 6.0?',
          options: [
            'pI = 7.26; predomina el catión con carga +1',
            'pI = 4.68; predomina el anión con carga −1',
            'pI = 11.94; predomina la forma totalmente protonada',
            'pI = 5.97; predomina el zwitterión eléctricamente neutro (carga neta 0)'
          ],
          correctIndex: 3,
          explanation:
            'pI = (2.34 + 9.60) ÷ 2 = 5.97. Como pH 6.0 coincide prácticamente con el pI, la molécula existe como zwitterión (⁺H₃N−CH₂−COO⁻) de carga neta cero.'
        }
      ]
    },
    {
      id: 'qo-m8',
      number: 8,
      level: 'Dominio',
      readingTime: '24 min',
      accentHue: '#1f593b',
      title: 'Química Orgánica Aplicada: Metabolitos Secundarios, Clases de Plaguicidas y Carbono Sostenible',
      subtitle:
        'Integra todo el curso comprendiendo compuestos bioactivos de cultivos de Guatemala, modos de acción química, LMR y captura de carbono.',
      objectives: [
        'Clasificar los tres grandes grupos de metabolitos secundarios vegetales (alcaloides, terpenoides y compuestos fenólicos) con ejemplos emblemáticos de cultivos guatemaltecos.',
        'Diferenciar la estructura química y el modo de acción molecular de organofosforados, carbamatos, piretroides y glifosato para sustentar la rotación de ingredientes activos.',
        'Calcular períodos de carencia para cumplir Límites Máximos de Residuos (LMR) y cuantificar reservas de Carbono Orgánico del Suelo (t C/ha y t CO₂e/ha) en agroecosistemas sostenibles.'
      ],
      fieldHook:
        'El valor exportador de Guatemala está escrito en Química Orgánica: la cafeína y los ácidos clorogénicos del café de Huehuetenango y San Marcos, el 1,8-cineol y acetato de α-terpinilo del cardamomo de Alta Verapaz, el cumplimiento estricto de LMR en arveja china y tomate de exportación, y el carbono secuestrado bajo sombra agroforestal.',
      keyTerms: [
        {
          term: 'Metabolito Secundario',
          definition:
            'Compuesto orgánico especializado (alcaloide, terpenoide o fenólico) que la planta sintetiza para defensa contra herbívoros/patógenos, aroma, alelopatía o atracción de polinizadores.'
        },
        {
          term: 'Inhibición de Acetilcolinesterasa (AChE)',
          definition:
            'Modo de acción neurotóxico de organofosforados (fosforilación) y carbamatos (carbamilación) que bloquea la degradación de acetilcolina en las sinapsis nerviosas de los insectos.'
        },
        {
          term: 'LMR y Período de Carencia',
          definition:
            'El Límite Máximo de Residuos (mg/kg o ppm) fija el tope legal de residuo permitido en el alimento cosechado; el período de carencia son los días mínimos obligatorios entre aplicación y cosecha.'
        },
        {
          term: 'Factor de Van Bemmelen (1.724) y Stock de Carbono',
          definition:
            'Relación MOS (%) = COS (%) × 1.724 (asumiendo ~58 % C en el humus) y cálculo de reservas edáficas de carbono (t C/ha) convertibles a CO₂ atmosférico equivalente (× 44/12).'
        }
      ],
      sections: [
        {
          heading: '1. Metabolitos secundarios emblemáticos de la agricultura guatemalteca',
          paragraphs: [
            'Además de los metabolitos primarios del Módulo 7, las plantas sintetizan tres grandes familias de metabolitos secundarios que sostienen tanto su defensa natural como el valor comercial de las cosechas. Los alcaloides son compuestos nitrogenados heterocíclicos básicos: la cafeína (C₈H₁₀N₄O₂, 194.2 g/mol) protege al cafeto actuando como insecticida natural y alelopático.',
            'Los terpenoides se construyen a partir de unidades de isopreno (C₅H₈): en el cardamomo de Alta Verapaz destacan los monoterpenoides 1,8-cineol (C₁₀H₁₈O, éter bicíclico) y acetato de α-terpinilo, responsables de su aroma de exportación; y en el crisantemo nacen las piretrinas naturales. Por último, los compuestos fenólicos abarcan los taninos del cacao y sorgo (que precipitan proteínas digestivas de herbívoros), los ácidos clorogénicos del café, los flavonoides antioxidantes y la lignina.'
          ]
        },
        {
          heading: '2. Estructura química y modo de acción molecular de familias de plaguicidas',
          paragraphs: [
            'Conocer la estructura orgánica de los fitosanitarios permite diseñar rotaciones científicas contra la resistencia. Los organofosforados (ésteres fosfóricos/tiofosfóricos como malatión y clorpirifos) y los carbamatos (ésteres carbámicos como metomilo) comparten la misma diana bioquímica: inhiben la enzima acetilcolinesterasa (AChE) y ambos sufren rápida hidrólisis alcalina.',
            'En cambio, los piretroides sintéticos (ésteres ciclopropanocarboxílicos muy lipofílicos, log P > 5, como cipermetrina o deltametrina) actúan sobre una diana diferente: mantienen abiertos los canales de Na⁺ axonales provocando parálisis rápida (knockdown). En herbicidas, el glifosato (N-(fosfonometil)glicina, C₃H₈NO₅P, MM = 169.1 g/mol, log P ≈ −3.2) es un derivado muy polar de la glicina que inhibe la enzima EPSPS de la ruta del ácido shikímico, exclusiva de plantas y microorganismos.'
          ],
          highlight:
            'Rotar marcas comerciales de la misma familia química NO evita resistencia: alternar malatión con clorpirifos sigue presionando exactamente la misma enzima (AChE). El manejo antirresistencia (IRAC/HRAC) exige rotar grupos con distinto modo de acción molecular.'
        },
        {
          heading: '3. Inocuidad química (LMR), manejo de residuos y carbono orgánico del suelo (COS)',
          paragraphs: [
            'Para acceder a mercados exigentes (GlobalG.A.P. en arveja china, tomate o aguacate), el residuo remanente al momento de cosechar debe estar siempre por debajo del Límite Máximo de Residuos (LMR). La degradación en campo por vidas medias (t½) explica la base científica de los períodos de carencia impresos en la etiqueta.',
            'Finalmente, la Química Orgánica cierra el ciclo conectando la finca con el clima global: los suelos agroforestales y las prácticas de conservación acumulan Carbono Orgánico del Suelo (COS). Con el factor de Van Bemmelen (MOS = COS × 1.724), la densidad aparente y la profundidad del horizonte cuantificamos exactamente cuántas toneladas de carbono (y de CO₂ equivalente, multiplicando por 44/12 = 3.667) captura cada hectárea.'
          ]
        }
      ],
      referenceTable: {
        title: 'Familias orgánicas bioactivas: estructura clave, diana molecular y manejo',
        headers: ['Clase química', 'Grupo funcional clave', 'Diana / Función biológica', 'Criterio técnico en campo'],
        rows: [
          ['Alcaloides / Terpenoides', 'Heterociclos N / Isopreno (C₅)ₙ', 'Defensa natural y aroma (cafeína, 1,8-cineol)', 'Determinan calidad sensorial y valor comercial'],
          ['Organofosforados', 'Éster fosfórico / tiofosfórico', 'Inhibición de AChE (sistema nervioso)', 'Acidificar agua (< pH 6.5); respetar LMR y EPP'],
          ['Carbamatos', 'Éster carbámico (−O−CO−NH−)', 'Inhibición reversible de AChE', 'Sensibles a pH alcalino; rotar con otro modo de acción'],
          ['Piretroides', 'Éster ciclopropanocarboxílico', 'Canales de Na⁺ axonales (knockdown)', 'Muy lipofílicos (EC); proteger abejas y cuerpos de agua'],
          ['Glifosato (organofosfonado)', '−PO₃H₂ + −NH− + −COOH', 'Inhibe enzima EPSPS (ruta del shikímico)', 'Muy polar (SL); agua blanda/ácida evita bloqueo por Ca²⁺']
        ]
      },
      formulas: [
        {
          label: 'Conversión Carbono Orgánico ↔ Materia Orgánica',
          expression: 'MOS (%) = COS (%) × 1.724',
          note: 'Factor de Van Bemmelen basado en ~58 % de carbono promedio en la materia orgánica humificada (100 ÷ 58 = 1.724).'
        },
        {
          label: 'Stock de Carbono Orgánico y CO₂ equivalente',
          expression: 'Stock C (t C/ha) = COS (%) × dₐ (g/cm³) × prof (cm)   |   t CO₂e/ha = Stock C × (44 ÷ 12)',
          note: 'Cada tonelada de carbono orgánico almacenado en el suelo equivale a 3.667 toneladas de CO₂ atmosférico retirado.'
        },
        {
          label: 'Verificación de LMR por vidas medias',
          expression: 'Residuo(t) = Residuo₀ · (1/2)^(t ÷ t½) ≤ LMR',
          note: 'Cumple siempre el período de carencia oficial de la etiqueta para garantizar inocuidad alimentaria.'
        }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem:
            'Calcula la Masa Molar y el Grado de Insaturación (GI) de la cafeína (C₈H₁₀N₄O₂) y del 1,8-cineol del aceite esencial de cardamomo (C₁₀H₁₈O), usando C=12, H=1, N=14, O=16.',
          steps: [
            'Cafeína (C₈H₁₀N₄O₂): MM = 8(12) + 10(1) + 4(14) + 2(16) = 96 + 10 + 56 + 32 = 194 g/mol (IUPAC: 194.2 g/mol).',
            'GI de cafeína = 8 − (10 ÷ 2) + (4 ÷ 2) + 1 = 8 − 5 + 2 + 1 = 6 (2 anillos fusionados + 4 enlaces π).',
            '1,8-cineol (C₁₀H₁₈O): MM = 10(12) + 18(1) + 16 = 120 + 18 + 16 = 154 g/mol.',
            'GI de 1,8-cineol = 10 − (18 ÷ 2) + 1 = 10 − 9 + 1 = 2 (corresponde a sus 2 anillos bicíclicos saturados, 0 enlaces π).'
          ],
          answer: 'Cafeína: MM = 194 g/mol, GI = 6  |  1,8-cineol: MM = 154 g/mol, GI = 2'
        },
        {
          level: 'Intermedio',
          problem:
            'Tras asperjar un insecticida en tomate de exportación, el residuo inicial en el fruto es 1.6 mg/kg y su vida media en campo es t½ = 3 días. Si el LMR permitido es 0.2 mg/kg, ¿cuántos días mínimos deben transcurrir antes de cosechar?',
          steps: [
            'Dividimos sucesivamente entre 2 por cada vida media (3 días): t = 0 d → 1.6 mg/kg; t = 3 d (1 t½) → 0.8 mg/kg.',
            'A t = 6 d (2 t½) → 0.4 mg/kg; a t = 9 d (3 t½) → 0.2 mg/kg (alcanza exactamente el LMR).',
            'Verificación directa con fórmula: 1.6 × (1/2)³ = 1.6 ÷ 8 = 0.2 mg/kg ⇒ mínimo 9 días (en operación se respeta el período de carencia oficial con margen de seguridad).'
          ],
          answer: 'Mínimo 9 días (3 vidas medias)'
        },
        {
          level: 'Aplicado al Campo',
          problem:
            'Un cafetal bajo sombra en Huehuetenango (capa 0–20 cm, densidad aparente dₐ = 1.0 g/cm³) registra COS = 3.5 %. Calcula: a) % MOS, b) Stock de Carbono (t C/ha) y c) toneladas de CO₂ equivalente almacenadas por hectárea.',
          steps: [
            'a) Aplicamos el factor de Van Bemmelen: MOS (%) = 3.5 × 1.724 = 6.03 %.',
            'b) Calculamos el stock en la capa de 20 cm: Stock C = COS (%) × dₐ × prof = 3.5 × 1.0 × 20 = 70.0 t C/ha.',
            'c) Convertimos carbono elemental a CO₂ equivalente (MM CO₂ = 44, C = 12): 70.0 × (44 ÷ 12) = 70.0 × 3.667 = 256.7 t CO₂e/ha.'
          ],
          answer: 'a) 6.03 % MOS  |  b) 70.0 t C/ha  |  c) 256.7 t CO₂e/ha'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Confundir el porcentaje de Carbono Orgánico del Suelo (COS) con el porcentaje de Materia Orgánica (MOS) en un reporte de laboratorio.',
          correction:
            'El humus contiene alrededor de 58 % de carbono: multiplica siempre COS × 1.724 para obtener MOS (o divide MOS ÷ 1.724 para hallar COS).'
        },
        {
          mistake: 'Mezclar glifosato (SL) en agua muy dura rica en Ca²⁺ y Mg²⁺ sin acondicionador.',
          correction:
            'Los cationes divalentes quelan los grupos fosfonato y carboxilato del glifosato inactivándolo; usar agua limpia y acondicionar con sulfato de amonio evita la pérdida de control.'
        }
      ],
      agronomyConnection:
        'Integra Química Orgánica con Cultivos Agroforestales (7.º), Sistemas de Gestión de la Calidad Agroindustrial (9.º), Agricultura Sostenible (10.º) y MIP (10.º).',
      masteryChecklist: [
        'Identifico alcaloides, terpenoides y compuestos fenólicos en cultivos estratégicos de Guatemala.',
        'Diferencio la estructura y modo de acción de organofosforados, carbamatos, piretroides y glifosato para rotar moléculas.',
        'Calculo días mínimos para cumplir LMR y cuantifico reservas de carbono del suelo (MOS, t C/ha y t CO₂e/ha).'
      ],
      practiceChecks: [
        {
          id: 'qo-m8-c1',
          question:
            '¿Cuál es la diferencia fundamental en el modo de acción molecular entre los insecticidas organofosforados/carbamatos y los piretroides?',
          options: [
            'Los organofosforados inhiben la fotosíntesis y los piretroides inhiben la enzima EPSPS',
            'Los organofosforados y carbamatos inhiben la enzima acetilcolinesterasa (AChE), mientras los piretroides alteran los canales de sodio (Na⁺) axonales',
            'Ambos grupos inhiben exclusivamente la síntesis de celulosa en la cutícula del insecto',
            'Los piretroides son alcaloides hidrofílicos mientras los organofosforados son terpenos volátiles'
          ],
          correctIndex: 1,
          explanation:
            'Organofosforados y carbamatos inhiben la enzima AChE en la sinapsis, mientras los piretroides mantienen abiertos los canales de Na⁺ neuronales (efecto knockdown), permitiendo rotarlos contra resistencia.'
        },
        {
          id: 'qo-m8-c2',
          question:
            'Un suelo cafetalero bajo sombra (capa 0–20 cm, densidad aparente dₐ = 1.0 g/cm³) presenta 3.5 % de Carbono Orgánico (COS). ¿Cuáles son su % MOS y su Stock de Carbono por hectárea?',
          options: [
            '3.50 % MOS y 35.0 t C/ha',
            '2.03 % MOS y 120.7 t C/ha',
            '6.03 % MOS y 70.0 t C/ha',
            '7.00 % MOS y 140.0 t C/ha'
          ],
          correctIndex: 2,
          explanation:
            'MOS = 3.5 × 1.724 = 6.03 % y Stock C = COS (%) × dₐ × prof = 3.5 × 1.0 × 20 = 70.0 t C/ha.'
        }
      ]
    }
  ],
  approvalExam: [
    {
      id: 'ex-qo-1',
      question:
        'En el ácido acético (CH₃−COOH), ¿cuál es la hibridación del carbono del grupo metilo (C2) y del carbono del grupo carboxilo (C1)?',
      options: [
        'Ambos carbonos tienen hibridación sp³',
        'C2 (metilo) es sp³ y C1 (carboxilo) es sp²',
        'C2 (metilo) es sp² y C1 (carboxilo) es sp',
        'Ambos carbonos tienen hibridación sp²'
      ],
      correctIndex: 1,
      explanation:
        'El carbono C2 (−CH₃) forma 4 enlaces simples (hibridación sp³, ~109.5°), mientras C1 (−COOH) posee un doble enlace C=O y 2 simples (hibridación sp², ~120°).',
      courseName: 'Química Orgánica'
    },
    {
      id: 'ex-qo-2',
      question:
        '¿Por qué el herbicida quiral S-metolacloro permite controlar malezas en maíz con ~35 % menos dosis/ha que la mezcla racémica tradicional?',
      options: [
        'Porque el isómero (1S) tiene mayor masa molar que el isómero (1R)',
        'Porque los enantiómeros poseen distintos grupos funcionales químicos',
        'Porque el isómero (1S) carece de enlaces covalentes carbono-carbono',
        'Porque los sitios activos enzimáticos de las malezas son quirales y reconocen selectivamente la configuración espacial (1S)'
      ],
      correctIndex: 3,
      explanation:
        'Los enantiómeros tienen idéntica fórmula y masa molar, pero su geometría 3D determina el encaje selectivo en las enzimas quirales de las malezas.',
      courseName: 'Química Orgánica'
    },
    {
      id: 'ex-qo-3',
      question: '¿Cuál de los siguientes pares constituye un ejemplo clásico de isómeros de función con fórmula molecular C₃H₆O?',
      options: [
        'Propanal (aldehído, CH₃CH₂CHO) y propanona (cetona, CH₃COCH₃)',
        'Etanol (CH₃CH₂OH) y ácido acético (CH₃COOH)',
        'Butano (C₄H₁₀) y 2-metilpropano (C₄H₁₀)',
        'Urea (CO(NH₂)₂) y metano (CH₄)'
      ],
      correctIndex: 0,
      explanation:
        'Tanto el propanal (aldehído) como la propanona (cetona) tienen fórmula C₃H₆O (MM = 58.0 g/mol) pero distinto grupo funcional.',
      courseName: 'Química Orgánica'
    },
    {
      id: 'ex-qo-4',
      question:
        'Un suelo Andisol de Chimaltenango tiene 6.0 % de materia orgánica (CIC_MOS = 200 cmol(+)/kg) y 30 % de arcilla (CIC_arcilla = 30 cmol(+)/kg). ¿Cuál es su CIC total estimada?',
      options: [
        '12.0 cmol(+)/kg (100 % proveniente de la arcilla)',
        '9.0 cmol(+)/kg (aportado únicamente por el humus)',
        '21.0 cmol(+)/kg (con 12.0 cmol(+)/kg provenientes de la MOS)',
        '36.0 cmol(+)/kg (con 30.0 cmol(+)/kg provenientes de la arcilla)'
      ],
      correctIndex: 2,
      explanation:
        'CIC_MOS = 0.06 × 200 = 12.0 cmol(+)/kg; CIC_arcilla = 0.30 × 30 = 9.0 cmol(+)/kg; CIC_total = 12.0 + 9.0 = 21.0 cmol(+)/kg.',
      courseName: 'Química Orgánica'
    },
    {
      id: 'ex-qo-5',
      question:
        'Al esterificar 120 g de ácido acético (MM = 60 g/mol) con exceso de etanol para obtener acetato de etilo (MM = 88 g/mol) con un rendimiento del 75 %, ¿cuántos gramos de éster se producen?',
      options: [
        '132 g de acetato de etilo',
        '176 g de acetato de etilo',
        '88 g de acetato de etilo',
        '90 g de acetato de etilo'
      ],
      correctIndex: 0,
      explanation:
        'Moles de ácido = 120 ÷ 60 = 2.0 mol; masa teórica de éster (1 : 1) = 2.0 × 88 = 176 g; al 75 % de rendimiento: 176 × 0.75 = 132 g.',
      courseName: 'Química Orgánica'
    },
    {
      id: 'ex-qo-6',
      question:
        '¿Por qué el glifosato (log P ≈ −3.2) se formula comercialmente como concentrado soluble en agua (SL) mientras un piretroide (log P > 5) se formula como concentrado emulsionable (EC)?',
      options: [
        'Porque los compuestos con log P negativo son insolubles en agua y requieren solventes derivados del petróleo',
        'Porque el coeficiente log P mide únicamente el color del producto comercial',
        'Porque todos los herbicidas deben ser líquidos y todos los insecticidas deben ser polvos',
        'Porque "lo semejante disuelve a lo semejante": moléculas muy polares (log P < 0) se disuelven directo en agua (SL), mientras moléculas lipofílicas (log P alto) requieren solvente orgánico y emulsificante (EC)'
      ],
      correctIndex: 3,
      explanation:
        'La polaridad cuantificada por log P define la compatibilidad con el agua o fases orgánicas y dicta la elección entre SL, SC/WG y EC.',
      courseName: 'Química Orgánica'
    },
    {
      id: 'ex-qo-7',
      question:
        'Si la glucosa y la fructosa tienen masa molar de 180 g/mol cada una, ¿por qué el disacárido sacarosa (C₁₂H₂₂O₁₁) pesa 342 g/mol y no 360 g/mol?',
      options: [
        'Porque durante la unión se pierde un átomo de carbono en forma de CO₂',
        'Porque la formación del enlace O-glucosídico es una condensación que libera una molécula de agua (H₂O, 18 g/mol)',
        'Porque la sacarosa solo contiene un monosacárido y medio',
        'Porque la fructosa pierde 18 electrones de valencia al unirse con la glucosa'
      ],
      correctIndex: 1,
      explanation:
        'Cada enlace O-glucosídico se forma por deshidratación (condensación), restando exactamente 18 g/mol de H₂O: 2(180) − 18 = 342 g/mol.',
      courseName: 'Química Orgánica'
    },
    {
      id: 'ex-qo-8',
      question:
        'Un insecticida deja un residuo inicial de 1.6 mg/kg en fruto de tomate con vida media en campo t½ = 3 días. Si el LMR legal es 0.2 mg/kg, ¿cuántos días mínimos deben pasar para alcanzar el LMR?',
      options: [
        '3 días (1 vida media)',
        '6 días (2 vidas medias)',
        '9 días (3 vidas medias)',
        '15 días (5 vidas medias)'
      ],
      correctIndex: 2,
      explanation:
        '1.6 × (1/2)³ = 1.6 ÷ 8 = 0.2 mg/kg, lo que corresponde exactamente a 3 vidas medias: 3 × 3 días = 9 días.',
      courseName: 'Química Orgánica'
    }
  ]
};
