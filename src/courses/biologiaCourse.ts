import type { DeepProgressiveCourse } from '../progressiveCourses';

export const BIOLOGIA_GENERAL_COURSE: DeepProgressiveCourse = {
  courseName: 'Biología General',
  tagline:
    'Ruta universitaria completa en 8 módulos: desde qué es la vida y el método científico hasta fotosíntesis C3/C4/CAM, respiración celular, ADN, genética mendeliana y biodiversidad agrícola.',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [
    {
      id: 'bio-m1',
      number: 1,
      level: 'Desde Cero',
      readingTime: '18 min',
      accentHue: '#1f6b3e',
      title: '¿Qué es la Vida? Método Científico y Niveles de Organización',
      subtitle: 'Los conceptos fundamentales que distinguen a los seres vivos y cómo se investiga la biología con rigor.',
      objectives: [
        'Identificar las 7 propiedades universales que definen a todo ser vivo y distinguirlas en plantas cultivadas.',
        'Ordenar los niveles de organización biológica desde el átomo y la célula hasta el agroecosistema y la biosfera.',
        'Diseñar un experimento biológico correcto diferenciando hipótesis, variable independiente, dependiente y testigo.'
      ],
      fieldHook:
        'Un grano de maíz seco parece inerte en un silo, pero al entrar en contacto con agua y calor despierta su metabolismo, germina, responde a la gravedad y se reproduce. La agronomía es biología aplicada al servicio de producir alimentos.',
      keyTerms: [
        { term: 'Homeostasis', definition: 'Capacidad de un organismo para mantener estables sus condiciones internas (agua, temperatura, solutos) pese a los cambios del ambiente.' },
        { term: 'Metabolismo', definition: 'Conjunto de todas las reacciones químicas celulares: anabolismo (construcción con gasto de energía) y catabolismo (degradación que libera energía).' },
        { term: 'Hipótesis Científica', definition: 'Explicación tentativa y comprobable frente a un fenómeno observado; debe poder someterse a prueba y refutarse si es falsa.' },
        { term: 'Grupo Testigo (Control)', definition: 'Tratamiento de referencia sin el factor experimental que permite comprobar si el efecto se debe realmente a la variable evaluada.' }
      ],
      sections: [
        {
          heading: '1. Las características universales de los seres vivos',
          paragraphs: [
            'La biología es la ciencia que estudia la vida en todas sus escalas. Aunque un hongo microscópico, una abeja y un árbol de aguacate parezcan mundos aparte, todos comparten siete características fundamentales: organización celular, metabolismo, homeostasis, crecimiento y desarrollo, irritabilidad (respuesta a estímulos como la luz o el tacto), reproducción con herencia genética y adaptación evolutiva a lo largo de generaciones.',
            'En las plantas estas propiedades son sorprendentemente dinámicas: los tallos exhiben fototropismo positivo (crecen hacia la luz) y las raíces geotropismo positivo (buscan el suelo); cuando falta agua, la planta cierra sus estomas para conservar homeostasis hídrica.'
          ],
          highlight: 'Los virus NO se consideran seres vivos completos porque carecen de células y metabolismo propio: necesitan secuestrar la maquinaria de una célula hospedera para replicarse.'
        },
        {
          heading: '2. Niveles de organización biológica: de lo micro a la finca',
          paragraphs: [
            'La materia viva se estructura en niveles jerárquicos donde cada nivel adquiere "propiedades emergentes" que no existían en el nivel inferior. Un átomo de carbono no está vivo, ni una molécula de clorofila por sí sola; la vida emerge exactamente en el nivel de la CÉLULA.',
            'A partir de la célula los niveles ascienden así: Célula → Tejido (ej. xilema) → Órgano (hoja, raíz) → Sistema de órganos → Organismo (planta de café) → Población (todas las plantas de café de un lote) → Comunidad (plantas, insectos, hongos y bacterias juntas) → Ecosistema / Agroecosistema (comunidad + suelo, agua y clima) → Biosfera.'
          ]
        },
        {
          heading: '3. El Método Científico aplicado al laboratorio y al campo',
          paragraphs: [
            'En ciencia agronómica no tomamos decisiones por corazonadas: seguimos el método científico. Todo inicia con una observación precisa, seguida de una pregunta clara y una hipótesis verificable. Luego diseñamos un experimento controlado cambiando UNA sola variable independiente (por ejemplo, la dosis de biofertilizante) y midiendo la variable dependiente (peso fresco del cultivo).',
            'Todas las demás condiciones (riego, suelo, variedad, luz) deben mantenerse constantes y siempre debe incluirse un grupo testigo sin tratamiento para comparar con objetividad. Las repeticiones permiten confirmar que el resultado no fue casualidad.'
          ]
        }
      ],
      referenceTable: {
        title: 'Escala de niveles de organización biológica en agronomía',
        headers: ['Nivel', 'Definición breve', 'Ejemplo en un cafetal'],
        rows: [
          ['Molecular / Químico', 'Átomos y biomoléculas', 'Agua, glucosa, clorofila, ADN'],
          ['Celular', 'Unidad básica viva', 'Célula parenquimática de la hoja'],
          ['Tejido y Órgano', 'Células especializadas agrupadas', 'Xilema y floema dentro del tallo y la hoja'],
          ['Organismo', 'Individuo completo funcional', 'Un cafeto (Coffea arabica)'],
          ['Población', 'Individuos de la misma especie', '4,500 cafetos en una hectárea'],
          ['Agroecosistema', 'Comunidad viva + ambiente físico', 'Cafetal con sombra, insectos, hongos, suelo y lluvia']
        ]
      },
      formulas: [
        { label: 'Estructura experimental', expression: 'Variable Independiente (causa) → Variable Dependiente (efecto)', note: 'Mantén constantes todas las demás variables y usa siempre un testigo.' },
        { label: 'Jerarquía mínima de vida', expression: 'Átomo → Molécula → Organelo → CÉLULA (primer nivel vivo)', note: 'Por debajo de la célula la materia no tiene vida independiente.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Ordena de menor a mayor complejidad: tejido epidérmico, molécula de agua, ecosistema de bosque nuboso, célula vegetal, hoja.',
          steps: [
            'Nivel químico (no vivo): molécula de agua.',
            'Primer nivel vivo: célula vegetal.',
            'Conjunto de células similares: tejido epidérmico → órgano: hoja.',
            'Nivel superior con factores bióticos y abióticos: ecosistema de bosque nuboso.'
          ],
          answer: 'Molécula de agua → Célula vegetal → Tejido epidérmico → Hoja → Ecosistema de bosque nuboso'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un estudiante afirma que aplicar té de compost acelera la germinación de lechuga. Diseña las variables y el testigo de un experimento válido.',
          steps: [
            'Hipótesis: Las semillas regadas con té de compost al 10 % germinarán en menos días que las regadas solo con agua.',
            'Variable independiente (lo que manipulas): tipo de riego (agua pura vs. té de compost 10 %).',
            'Variable dependiente (lo que mides): porcentaje de germinación y días a emergencia.',
            'Testigo y constantes: lote control regado solo con agua; mismo sustrato, variedad, temperatura y 4 repeticiones de 50 semillas.'
          ],
          answer: 'Experimento controlado con testigo de agua pura, 1 variable manipulada y repeticiones'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Cambiar fertilizante, variedad de semilla y frecuencia de riego al mismo tiempo en una prueba.',
          correction: 'Si cambias varias variables a la vez jamás sabrás cuál causó el efecto. Varía un factor por experimento o usa un diseño factorial.'
        },
        {
          mistake: 'Confundir Población con Comunidad.',
          correction: 'Población = UNA sola especie en un lugar. Comunidad = TODAS las especies que conviven ahí.'
        }
      ],
      agronomyConnection:
        'Todo ensayo de campo, diagnóstico fitosanitario y trabajo de tesis se sostiene sobre el método científico y la comprensión de los niveles desde la célula hasta el agroecosistema.',
      masteryChecklist: [
        'Explico las 7 propiedades de la vida con ejemplos concretos de cultivos.',
        'Ordeno sin error los niveles desde átomo hasta biosfera y sé que la vida inicia en la célula.',
        'Distingo variable independiente, variable dependiente y grupo testigo en un experimento.'
      ],
      practiceChecks: [
        {
          id: 'bio-m1-c1',
          question: '¿Cuál es el nivel de organización biológica más pequeño que ya exhibe todas las propiedades de la vida?',
          options: ['La molécula de ADN', 'El cloroplasto', 'La célula', 'El tejido vegetal'],
          correctIndex: 2,
          explanation: 'La célula es la unidad estructural y funcional fundamental de la vida; organelos y moléculas no viven de forma autónoma.'
        },
        {
          id: 'bio-m1-c2',
          question: 'En un ensayo que compara tres dosis de nitrógeno sobre la altura de plantas de frijol, ¿cuál es la variable dependiente?',
          options: ['La dosis de nitrógeno aplicada', 'La altura alcanzada por las plantas de frijol', 'El tipo de suelo de la parcela', 'La variedad de semilla'],
          correctIndex: 1,
          explanation: 'La variable dependiente es la respuesta que medimos (altura); la dosis de nitrógeno es la variable independiente que manipulamos.'
        }
      ]
    },
    {
      id: 'bio-m2',
      number: 2,
      level: 'Introducción',
      readingTime: '20 min',
      accentHue: '#20636e',
      title: 'Agua, pH y Biomoléculas Esenciales de la Vida',
      subtitle: 'Por qué el agua hace posible la vida y cómo carbohidratos, lípidos, proteínas y ADN construyen una planta.',
      objectives: [
        'Explicar las propiedades físico-químicas del agua (polaridad, puentes de hidrógeno, cohesión y calor específico).',
        'Identificar los monómeros y funciones biológicas de carbohidratos, lípidos, proteínas y ácidos nucleicos.',
        'Comprender el papel de las enzimas como catalizadores biológicos y cómo el pH y la temperatura afectan su actividad.'
      ],
      fieldHook:
        '¿Cómo logra un árbol de ciprés de 30 metros subir agua desde sus raíces hasta la copa sin ninguna bomba mecánica? Gracias a los puentes de hidrógeno del agua (cohesión y adhesión). Y ¿de qué está hecha la madera que lo sostiene? De celulosa, un polisacárido de glucosa.',
      keyTerms: [
        { term: 'Puente de Hidrógeno', definition: 'Atracción eléctrica débil pero numerosa entre el hidrógeno parcialmente positivo de una molécula de agua y el oxígeno negativo de otra.' },
        { term: 'Monómero y Polímero', definition: 'Los monómeros son bloques individuales (glucosa, aminoácidos, nucleótidos) que se enlazan para formar grandes cadenas llamadas polímeros.' },
        { term: 'Enzima', definition: 'Proteína especializada que acelera miles de veces una reacción química celular reduciendo su energía de activación, sin consumirse.' },
        { term: 'Desnaturalización', definition: 'Pérdida de la estructura tridimensional (y de la función) de una proteína por calor excesivo o pH extremo.' }
      ],
      sections: [
        {
          heading: '1. El agua: la molécula extraordinaria de la biología',
          paragraphs: [
            'Entre el 75 % y el 95 % del peso fresco de una planta herbácea es agua. Su secreto está en que la molécula H₂O es POLAR: el oxígeno atrae más los electrones que los hidrógenos, creando un polo negativo y dos polos positivos. Esta polaridad permite formar millones de puentes de hidrógeno entre moléculas vecinas.',
            'De esos puentes nacen cuatro propiedades vitales: 1) Cohesión y adhesión (permiten la capilaridad y el ascenso continuo del agua por el xilema); 2) Alto calor específico (amortigua cambios bruscos de temperatura en tejidos y cuerpos de agua); 3) Gran poder disolvente (transporta nitratos, potasio y azúcares en la savia); 4) Menor densidad del hielo que el agua líquida.'
          ]
        },
        {
          heading: '2. Las 4 grandes familias de biomoléculas orgánicas',
          paragraphs: [
            'Toda célula se construye sobre el esqueleto versátil del átomo de carbono (capaz de formar 4 enlaces covalentes). Al combinarse con H, O, N, P y S forma cuatro familias: 1) Carbohidratos: hechos de monosacáridos como glucosa; aportan energía rápida (sacarosa), reserva (almidón en papa y maíz) y estructura rígida (celulosa de la pared celular).',
            '2) Lípidos: moléculas hidrofóbicas ricas en energía (aceites en aguacate y palma), impermeabilizantes (ceras de la cutícula foliar) y base estructural de toda membrana celular (fosfolípidos). 3) Proteínas: cadenas de 20 aminoácidos plegadas en 3D; actúan como enzimas (como la RuBisCO), canales de membrana, defensa y reserva en semillas (leguminosas). 4) Ácidos nucleicos (ADN y ARN): polímeros de nucleótidos que almacenan y expresan la información genética.'
          ],
          highlight: 'Diferencia clave en cultivos: Almidón y celulosa están hechos AMBOS de glucosa, pero su enlace químico distinto hace que el almidón sea reserva digerible y la celulosa fibra estructural resistente.'
        },
        {
          heading: '3. Enzimas: los motores químicos de la célula',
          paragraphs: [
            'Las reacciones metabólicas ocurrirían demasiado lento a temperatura ambiente sin enzimas. Cada enzima posee un "sitio activo" cuya forma encaja de manera altamente específica con su sustrato (modelo de ajuste inducido).',
            'Sin embargo, las enzimas son sensibles al ambiente: cada una tiene una temperatura óptima y un pH óptimo. Un golpe de calor extremo en invernadero (>42 °C) desnaturaliza las enzimas fotosintéticas y detiene el crecimiento del cultivo.'
          ]
        }
      ],
      referenceTable: {
        title: 'Cuadro comparativo de las 4 biomoléculas fundamentales',
        headers: ['Biomolécula', 'Monómero / Unidad', 'Elementos clave', 'Ejemplos y función en plantas'],
        rows: [
          ['Carbohidratos', 'Monosacáridos (glucosa)', 'C, H, O', 'Almidón (reserva), celulosa (pared), sacarosa (transporte)'],
          ['Lípidos', 'Ácidos grasos + glicerol', 'C, H, O (y P)', 'Fosfolípidos (membrana), cutina/ceras (evitan desecación)'],
          ['Proteínas', 'Aminoácidos (20 tipos)', 'C, H, O, N (S)', 'Enzima RuBisCO, bombas de protones, proteínas de reserva'],
          ['Ácidos Nucleicos', 'Nucleótidos (base+azúcar+P)', 'C, H, O, N, P', 'ADN (herencia genética), ARN (síntesis proteica); ATP (nucleótido libre de energía)']
        ]
      },
      formulas: [
        { label: 'Síntesis por deshidratación', expression: 'Monómero + Monómero → Dímero + H₂O', note: 'Construir polímeros libera agua; romperlos (hidrólisis) consume agua.' },
        { label: 'Catálisis enzimática', expression: 'E + S ⇌ ES → E + P', note: 'La enzima (E) transforma el sustrato (S) en producto (P) y sale intacta para reutilizarse.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: '¿Por qué las hojas de cultivos en zonas secas tienen una capa cerosa brillante llamada cutícula? ¿A qué biomolécula pertenece?',
          steps: [
            'Las ceras pertenecen al grupo de los LÍPIDOS.',
            'Los lípidos son apolares e hidrofóbicos (repelen el agua).',
            'Forman una barrera impermeable sobre la epidermis que reduce la pérdida excesiva de agua por evaporación.'
          ],
          answer: 'Lípidos (ceras hidrofóbicas) que previenen la deshidratación foliar'
        },
        {
          level: 'Aplicado al Campo',
          problem: '¿Por qué una semilla de frijol (leguminosa) requiere más nitrógeno que un tubérculo de papa para llenar su cosecha?',
          steps: [
            'La papa acumula mayormente ALMIDÓN (carbohidrato compuesto solo de C, H y O).',
            'El frijol acumula alto porcentaje de PROTEÍNAS de reserva (~22–25 %).',
            'Los aminoácidos que forman las proteínas contienen nitrógeno (grupo amino −NH₂); sin nitrógeno no hay síntesis proteica.'
          ],
          answer: 'Porque el nitrógeno es un componente estructural indispensable de los aminoácidos y proteínas del grano'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Pensar que las enzimas se consumen o desaparecen después de una reacción.',
          correction: 'Las enzimas son catalizadores reutilizables: aceleran miles de reacciones por segundo sin destruirse.'
        },
        {
          mistake: 'Creer que los lípidos solo sirven para almacenar grasa.',
          correction: 'Los fosfolípidos forman TODAS las membranas celulares y las ceras/cutina protegen hojas y frutos.'
        }
      ],
      agronomyConnection:
        'Explica directamente la nutrición mineral: el N construye proteínas y clorofila, el P forma ATP y ADN, y el agua sostiene la columna de transpiración en el xilema.',
      masteryChecklist: [
        'Relaciono los puentes de hidrógeno del agua con la capilaridad y el ascenso de savia.',
        'Identifico los monómeros y ejemplos vegetales de las 4 biomoléculas.',
        'Explico cómo la temperatura y el pH alteran la actividad enzimática.'
      ],
      practiceChecks: [
        {
          id: 'bio-m2-c1',
          question: '¿Cuál polisacárido vegetal cumple la función de dar rigidez estructural a la pared celular?',
          options: ['Glucógeno', 'Almidón', 'Celulosa', 'Sacarosa'],
          correctIndex: 2,
          explanation: 'La celulosa forma microfibrillas resistentes en la pared celular vegetal; el almidón es reserva energética.'
        },
        {
          id: 'bio-m2-c2',
          question: '¿Qué propiedad del agua permite que suba de manera continua por los finos conductos del xilema desde la raíz hasta las hojas?',
          options: ['Su carácter hidrofóbico', 'La cohesión y adhesión generadas por puentes de hidrógeno', 'Su baja capacidad térmica', 'La ausencia de carga polar'],
          correctIndex: 1,
          explanation: 'Los puentes de hidrógeno mantienen unidas las moléculas de agua entre sí (cohesión) y adheridas a las paredes del xilema (adhesión).'
        }
      ]
    },
    {
      id: 'bio-m3',
      number: 3,
      level: 'Fundamentos',
      readingTime: '22 min',
      accentHue: '#226939',
      title: 'Teoría Celular: Procariotas, Eucariotas y Célula Vegetal',
      subtitle: 'Anatomía microscópica de la célula y los 3 organelos exclusivos que hacen únicas a las plantas.',
      objectives: [
        'Enunciar los tres postulados de la Teoría Celular moderna.',
        'Comparar estructuralmente células procariotas (bacterias) con eucariotas (plantas, hongos y animales).',
        'Describir la función exacta de cada organelo de la célula vegetal: pared celular, vacuola central, cloroplastos, mitocondrias, núcleo y ribosomas.'
      ],
      fieldHook:
        'En una sola parcela agrícola conviven los tres grandes tipos celulares: bacterias fijadoras de nitrógeno como Rhizobium (procariotas), hongos micorrízicos y cultivos (eucariotas con pared) e insectos polinizadores (eucariotas animales sin pared). Conocer sus diferencias explica por qué un antibiótico ataca bacterias pero no hongos.',
      keyTerms: [
        { term: 'Célula Procariota', definition: 'Célula simple sin núcleo rodeado por membrana ni organelos membranosos (ej. bacterias y arqueas); su ADN circular está en el nucleoide.' },
        { term: 'Célula Eucariota', definition: 'Célula compleja con núcleo verdadero delimitado por membrana nuclear y compartimentos especializados llamados organelos.' },
        { term: 'Plasmodesmos', definition: 'Canales microscópicos que atraviesan las paredes celulares vegetales permitiendo el paso directo de agua, nutrientes y señales entre células vecinas.' },
        { term: 'Teoría Endosimbiótica', definition: 'Evidencia evolutiva de que mitocondrias y cloroplastos fueron bacterias libres absorbidas hace millones de años; por eso conservan su propio ADN circular y doble membrana.' }
      ],
      sections: [
        {
          heading: '1. La Teoría Celular y la gran división Procariota vs. Eucariota',
          paragraphs: [
            'La Teoría Celular establece tres pilares universales: 1) Todos los seres vivos están formados por una o más células; 2) La célula es la unidad básica de estructura y función biológica; 3) Toda célula proviene de otra célula preexistente mediante división celular.',
            'Todas las células comparten cuatro componentes básicos: membrana plasmática, citoplasma (citosol), ADN como material genético y ribosomas para fabricar proteínas. Sin embargo, las PROCARIOTAS (bacterias como Agrobacterium, Xanthomonas o Rhizobium) son pequeñas (1–5 µm) y carecen de núcleo verdadero; las EUCARIOTAS (plantas, hongos, animales) son 10 veces más grandes (10–100 µm) y organizan sus funciones en organelos rodeados de membrana.'
          ]
        },
        {
          heading: '2. Los 3 rasgos distintivos de la célula vegetal',
          paragraphs: [
            'Comparada con una célula animal, la célula vegetal posee tres estructuras exclusivas fundamentales para la agricultura: 1) Pared celular rígida de celulosa (y lignina en tejidos leñosos) que brinda soporte mecánico, evita que la célula estalle al absorber agua y protege contra patógenos.',
            '2) Gran Vacuola Central (rodeada por una membrana llamada tonoplasto), que ocupa hasta el 80–90 % del volumen celular; almacena agua, iones, pigmentos (antocianinas) y genera la presión de turgencia que mantiene erguidas a las hojas. 3) Plástidos, especialmente los CLOROPLASTOS verdes cargados de clorofila, donde ocurre la fotosíntesis.'
          ],
          highlight: 'Dato clave en examen: Las células vegetales tienen CLOROPLASTOS para fabricar glucosa Y TAMBIÉN TIENEN MITOCONDRIAS para quemar esa glucosa y obtener ATP día y noche.'
        },
        {
          heading: '3. Sistema endomembranoso y fábricas celulares',
          paragraphs: [
            'El Núcleo resguarda el ADN en cromosomas y coordina qué genes se expresan. El Retículo Endoplasmático Rugoso (con ribosomas adheridos) sintetiza proteínas, mientras que el Retículo Liso produce lípidos y detoxifica sustancias. El Aparato de Golgi empaca, modifica y envía vesículas hacia la membrana y la pared celular.',
            'Finalmente, las Mitocondrias (centrales energéticas) realizan la respiración celular aeróbica y los Peroxisomas degradan peróxido de hidrógeno tóxico y participan en la fotorrespiración vegetal.'
          ]
        }
      ],
      referenceTable: {
        title: 'Comparación directa: Procariota vs. Eucariota Vegetal vs. Eucariota Animal',
        headers: ['Característica', 'Procariota (Bacteria)', 'Eucariota Vegetal', 'Eucariota Animal'],
        rows: [
          ['Núcleo con membrana', 'Ausente (nucleoide)', 'Presente', 'Presente'],
          ['Pared celular', 'Sí (peptidoglucano)', 'Sí (celulosa)', 'Ausente'],
          ['Cloroplastos', 'Ausentes', 'Presentes (en tejidos verdes)', 'Ausentes'],
          ['Mitocondrias', 'Ausentes', 'Presentes', 'Presentes'],
          ['Vacuola central gigante', 'Ausente', 'Presente (hasta 90 % vol.)', 'Ausente (vacuolas pequeñas)'],
          ['Tamaño promedio', '1 – 5 µm', '20 – 100 µm', '10 – 30 µm']
        ]
      },
      formulas: [
        { label: 'Relación superficie / volumen', expression: 'S/V = 6/L (para un cubo de lado L)', note: 'Al crecer demasiado una célula, su relación S/V baja y el intercambio de nutrientes se vuelve lento; por eso las células son microscópicas.' },
        { label: 'Organelos semiautónomos', expression: 'Cloroplastos y Mitocondrias = Doble membrana + ADN circular propio', note: 'Evidencia directa de la teoría endosimbiótica.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Observas al microscopio un microorganismo de suelo sin núcleo definido, de 2 µm de largo y con pared de peptidoglucano. ¿Es un hongo o una bacteria?',
          steps: [
            'Los hongos son eucariotas (poseen núcleo verdadero y pared de quitina).',
            'La ausencia de núcleo y la pared de peptidoglucano confirman que es una célula PROCARIOTA.',
            'Por lo tanto, se trata de una BACTERIA.'
          ],
          answer: 'Es una bacteria (organismo procariota)'
        },
        {
          level: 'Aplicado al Campo',
          problem: '¿Por qué un fungicida diseñado para inhibir la síntesis de quitina frena hongos fitopatógenos sin dañar directamente la pared celular de la planta de tomate?',
          steps: [
            'La pared celular de los hongos verdaderos está hecha de QUITINA.',
            'La pared celular de las plantas (tomate) está hecha de CELULOSA y pectina, no de quitina.',
            'Al atacar una estructura molecular ausente en la planta, el compuesto logra selectividad biológica.'
          ],
          answer: 'Porque la pared vegetal es de celulosa mientras que la pared fúngica es de quitina'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Responder que las plantas solo tienen cloroplastos y no tienen mitocondrias.',
          correction: 'Falso: todas las células vegetales (incluidas raíces sin luz) poseen mitocondrias activas para respirar y producir ATP.'
        },
        {
          mistake: 'Confundir pared celular con membrana plasmática.',
          correction: 'La membrana plasmática es una bicapa lipídica flexible que regula qué entra y sale; la pared celular está POR FUERA de la membrana y da soporte mecánico.'
        }
      ],
      agronomyConnection:
        'Esencial para Fitopatología (distinguir bacterias, hongos y virus), Anatomía Vegetal y manejo de cultivos en invernadero y campo abierto.',
      masteryChecklist: [
        'Distingo al instante características de células procariotas, vegetales y animales.',
        'Explico la función de pared celular, vacuola central, cloroplastos, mitocondrias y plasmodesmos.',
        'Sustento por qué las plantas necesitan tanto cloroplastos como mitocondrias.'
      ],
      practiceChecks: [
        {
          id: 'bio-m3-c1',
          question: '¿Qué estructura rodea la gran vacuola central de la célula vegetal y almacena agua para mantener erguida la hoja?',
          options: ['El tonoplasto (vacuola central)', 'El aparato de Golgi', 'El nucleoide', 'El centríolo'],
          correctIndex: 0,
          explanation: 'La gran vacuola central (delimitada por el tonoplasto) acumula agua y solutos generando presión de turgencia.'
        },
        {
          id: 'bio-m3-c2',
          question: '¿Qué par de organelos poseen doble membrana y su propio ADN circular, respaldando la teoría endosimbiótica?',
          options: ['Ribosomas y lisosomas', 'Cloroplastos y mitocondrias', 'Vacuola y aparato de Golgi', 'Retículo liso y pared celular'],
          correctIndex: 1,
          explanation: 'Tanto mitocondrias como cloroplastos conservan doble membrana, ribosomas tipo procariota y ADN circular propio.'
        }
      ]
    },
    {
      id: 'bio-m4',
      number: 4,
      level: 'Intermedio',
      readingTime: '22 min',
      accentHue: '#165a73',
      title: 'Membrana Plasmática, Ósmosis y Relaciones Hídricas (Turgencia)',
      subtitle: 'Cómo absorben agua y fertilizantes las raíces y por qué el exceso de sales "quema" las plantas.',
      objectives: [
        'Describir el modelo de Mosaico Fluido de la membrana plasmática (fosfolípidos y proteínas transportadoras).',
        'Diferenciar transporte pasivo (difusión simple, facilitada y ósmosis) de transporte activo con gasto de ATP.',
        'Predecir el comportamiento de una célula vegetal en medios hipotónico (turgencia), isotónico (flácida) e hipertónico (plasmólisis).'
      ],
      fieldHook:
        'Cuando un agricultor aplica demasiado fertilizante pegado al tallo de un pilón de chile o tomate, la planta se marchita en horas aunque el suelo esté húmedo. No es falta de agua: es PLASMÓLISIS causada por ósmosis inversa hacia el suelo hipertónico.',
      keyTerms: [
        { term: 'Permeabilidad Selectiva', definition: 'Capacidad de la bicapa fosfolipídica de dejar pasar libremente moléculas pequeñas apolares (O₂, CO₂) y restringir iones cargados (K⁺, NO₃⁻).' },
        { term: 'Ósmosis', definition: 'Difusión neta del agua a través de una membrana semipermeable desde la zona de MENOR concentración de solutos (mayor potencial hídrico) hacia la de MAYOR concentración de solutos.' },
        { term: 'Presión de Turgencia', definition: 'Empuje del agua dentro de la vacuola contra la pared celular rígida; mantiene firmes hojas y tallos jóvenes.' },
        { term: 'Plasmólisis', definition: 'Desprendimiento de la membrana plasmática respecto a la pared celular cuando la célula pierde agua en un medio hipertónico.' }
      ],
      sections: [
        {
          heading: '1. El Modelo de Mosaico Fluido de la membrana',
          paragraphs: [
            'La membrana plasmática es una frontera viva y flexible formada por una doble capa de FOSFOLÍPIDOS: sus cabezas hidrofílicas miran hacia el agua exterior e interior, mientras sus colas de ácidos grasos hidrofóbicas se esconden en el centro. Incrustadas en esta bicapa flotan proteínas que actúan como canales, bombas y receptores de señales.',
            'Debido a ese interior aceitoso, gases pequeños como O₂ y CO₂ cruzan fácilmente por difusión simple, pero los nutrientes minerales con carga eléctrica (NO₃⁻, NH₄⁺, K⁺, Ca²⁺) no pueden cruzar solos y requieren proteínas transportadoras especializadas en la raíz.'
          ]
        },
        {
          heading: '2. Transporte pasivo vs. transporte activo en las raíces',
          paragraphs: [
            'El Transporte Pasivo mueve sustancias A FAVOR del gradiente (de mayor a menor concentración) sin gastar energía celular (ATP). Incluye la difusión simple, la difusión facilitada (por canales como las acuaporinas para agua) y la ósmosis.',
            'En cambio, los nutrientes del suelo suelen estar mucho más diluidos afuera que dentro de la raíz. Para absorber potasio o nitratos CONTRA el gradiente, la raíz realiza Transporte Activo gastando ATP (mediante bombas de protones H⁺-ATPasa). Por eso un suelo encharcado sin oxígeno mata la respiración radicular, agota el ATP y detiene la absorción de nutrientes.'
          ],
          highlight: 'Principio agronómico vital: Las raíces NECESITAN oxígeno en el suelo para producir ATP y bombear nutrientes por transporte activo; el encharcamiento asfixia la nutrición.'
        },
        {
          heading: '3. Tonicidad celular: Hipotónico, Isotónico e Hipertónico',
          paragraphs: [
            'El agua siempre se mueve hacia donde hay MÁS solutos disueltos (donde el potencial hídrico Ψ es más negativo). En un medio HIPOTÓNICO (suelo bien regado con baja salinidad), el agua entra a la célula vegetal, llena la vacuola y genera TURGENCIA: es el estado normal y saludable de una planta (la pared celular impide que explote).',
            'En un medio ISOTÓNICO no hay flujo neto y la célula queda flácida (la planta comienza a perder firmeza). En un medio HIPERTÓNICO (suelo salino o sobredosificado con fertilizante), el agua SALE de la célula vegetal hacia el suelo, provocando PLASMÓLISIS y marchitez severa.'
          ]
        }
      ],
      referenceTable: {
        title: 'Efecto de la concentración externa en células vegetales',
        headers: ['Tipo de medio externo', 'Movimiento neto del agua', 'Estado de la célula vegetal', 'Síntoma visible en el cultivo'],
        rows: [
          ['Hipotónico (menos solutos afuera)', 'Entra agua a la vacuola', 'Turgente (estado óptimo)', 'Hojas firmes, tallos erguidos y crecimiento activo'],
          ['Isotónico (igual concentración)', 'Equilibrio (flujo neto = 0)', 'Flácida (turgencia nula)', 'Hojas ligeramente caídas al mediodía'],
          ['Hipertónico (exceso de sales afuera)', 'Sale agua hacia el suelo', 'Plasmolizada', 'Marchitez rápida y "quemadura" por fertilizante']
        ]
      },
      formulas: [
        { label: 'Potencial Hídrico (Ψ)', expression: 'Ψ = Ψs + Ψp', note: 'Ψs = potencial osmótico (siempre ≤ 0 por solutos); Ψp = presión de turgencia (≥ 0 en células turgentes).' },
        { label: 'Dirección del flujo hídrico', expression: 'El agua fluye SIEMPRE de mayor Ψ (menos negativo) → menor Ψ (más negativo)', note: 'Ej: del suelo (−0.2 MPa) hacia la raíz (−0.6 MPa) y hoja (−1.2 MPa).' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Si colocas tiras frescas de papa en un vaso con agua muy salada (10 % NaCl), ¿se pondrán más duras o más blandas y por qué?',
          steps: [
            'El agua con 10 % de sal tiene mayor concentración de solutos que el interior de las células de la papa (medio hipertónico).',
            'Por ósmosis, el agua sale desde las vacuolas hacia el agua salada.',
            'Las células pierden presión de turgencia (plasmólisis) y las tiras se vuelven blandas y flexibles.'
          ],
          answer: 'Se vuelven blandas por pérdida de agua (plasmólisis en medio hipertónico)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un suelo agrícola tiene Ψ = −0.3 MPa y las células radiculares tienen Ψ = −0.8 MPa. ¿Entra o sale agua de la raíz? ¿Qué pasaría si la salinidad baja el Ψ del suelo a −1.4 MPa?',
          steps: [
            'Caso 1: −0.3 MPa es MAYOR (menos negativo) que −0.8 MPa ⇒ el agua ENTRA normalmente a la raíz.',
            'Caso 2: −1.4 MPa es MENOR (más negativo) que −0.8 MPa ⇒ el gradiente se invierte y el agua SALE de la raíz.',
            'La planta sufre sequía fisiológica y plasmólisis aunque el suelo esté mojado.'
          ],
          answer: 'Caso 1: entra agua normalmente; Caso 2: sale agua (sequía fisiológica por salinidad)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Decir que en la ósmosis los solutos (sal) cruzan la membrana para igualar concentraciones.',
          correction: 'En la ósmosis lo que cruza la membrana semipermeable es el AGUA (solvente), no el soluto.'
        },
        {
          mistake: 'Pensar que el transporte pasivo gasta ATP.',
          correction: 'El transporte pasivo NO gasta ATP; solo el transporte activo contra gradiente consume energía metabólica.'
        }
      ],
      agronomyConnection:
        'Explica la conductividad eléctrica (CE) en fertirriego, el fraccionamiento de fertilizantes para evitar quemaduras radiculares y por qué el drenaje salva los cultivos.',
      masteryChecklist: [
        'Diferencio transporte pasivo, difusión facilitada, ósmosis y transporte activo.',
        'Predigo el estado celular (turgencia, flacidez, plasmólisis) ante cualquier medio.',
        'Aplico el signo del potencial hídrico Ψ para determinar hacia dónde fluye el agua.'
      ],
      practiceChecks: [
        {
          id: 'bio-m4-c1',
          question: '¿Qué ocurre con una célula vegetal sumergida en una solución altamente concentrada de fertilizante (medio hipertónico)?',
          options: ['Se hincha y estalla por lisis', 'Pierde agua por ósmosis y sufre plasmólisis', 'Aumenta su turgencia al máximo', 'Absorbe agua mediante bombas de sodio'],
          correctIndex: 1,
          explanation: 'En un medio hipertónico el agua sale de la célula hacia la zona con más solutos, despegando la membrana de la pared (plasmólisis).'
        },
        {
          id: 'bio-m4-c2',
          question: '¿Por qué las raíces absorben nitrato (NO₃⁻) y potasio (K⁺) mediante transporte activo?',
          options: ['Porque el suelo tiene más concentración que la raíz', 'Porque deben moverlos contra su gradiente de concentración gastando ATP', 'Porque los iones cruzan libremente los fosfolípidos', 'Porque ocurre únicamente durante la noche'],
          correctIndex: 1,
          explanation: 'La concentración interna de nutrientes en la raíz es mayor que en la solución del suelo, por lo que bombearlos hacia adentro exige gasto de ATP.'
        }
      ]
    },
    {
      id: 'bio-m5',
      number: 5,
      level: 'Aplicado',
      readingTime: '24 min',
      accentHue: '#2d702a',
      title: 'Fotosíntesis: Fase Luminosa, Ciclo de Calvin y Plantas C3, C4 y CAM',
      subtitle: 'La fábrica solar que sostiene toda la producción agrícola del planeta.',
      objectives: [
        'Escribir y balancear la ecuación global de la fotosíntesis indicando de dónde proviene cada átomo.',
        'Diferenciar exactamente qué ocurre en los tilacoides (fase luminosa) y en el estroma (Ciclo de Calvin).',
        'Comparar la anatomía, eficiencia hídrica y cultivos típicos de las rutas fotosintéticas C3, C4 y CAM en Guatemala.'
      ],
      fieldHook:
        '¿Por qué la caña de azúcar y el maíz rinden tan bien bajo el sol intenso de la Costa Sur de Guatemala mientras el frijol o el café prefieren temperaturas más moderadas, y la piña sobrevive con muy poca agua? Todo se explica por las tres estrategias fotosintéticas: C3, C4 y CAM.',
      keyTerms: [
        { term: 'Tilacoides y Estroma', definition: 'Los tilacoides son sacos internos del cloroplasto con clorofila (fase luminosa); el estroma es el fluido circundante donde ocurre el Ciclo de Calvin.' },
        { term: 'Enzima RuBisCO', definition: 'Proteína más abundante de la Tierra; fija el CO₂ atmosférico en el Ciclo de Calvin, aunque en calor extremo también puede fijar O₂ (fotorrespiración).' },
        { term: 'Fotorrespiración', definition: 'Proceso derrochador en plantas C3 cuando hace mucho calor y se cierran los estomas: RuBisCO capta O₂ en vez de CO₂ y pierde energía.' },
        { term: 'Anatomía Kranz (C4)', definition: 'Estructura foliar especial de maíz y caña que concentra CO₂ alrededor de RuBisCO para eliminar casi por completo la fotorrespiración.' }
      ],
      sections: [
        {
          heading: '1. Ecuación global y el origen real del oxígeno que respiramos',
          paragraphs: [
            'La fotosíntesis convierte energía electromagnética de la luz solar en energía química almacenada en enlaces de glucosa: 6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ + 6 O₂. Un dato fascinante demostrado con isótopos marcados es que el oxígeno liberado a la atmósfera (O₂) proviene de la ruptura de la molécula de AGUA (fotólisis), NO del CO₂.',
            'Los pigmentos fotosintéticos (clorofila a, clorofila b y carotenoides) absorben principalmente luz azul y roja, y reflejan la luz verde —por eso vemos verdes a las plantas sanas.'
          ]
        },
        {
          heading: '2. Dos etapas coordinadas dentro del cloroplasto',
          paragraphs: [
            'Etapa 1 — Fase Luminosa (membrana de los tilacoides): La luz excita electrones en los fotosistemas II y I, rompe moléculas de agua liberando O₂, genera un gradiente de protones y produce dos monedas energéticas: ATP y NADPH.',
            'Etapa 2 — Ciclo de Calvin o fase biosintética (estroma del cloroplasto): Utiliza el ATP y NADPH de la fase luminosa para fijar CO₂ (mediante la enzima RuBisCO) y reducirlo hasta producir triosas fosfato (G3P), con las que la planta construye glucosa, sacarosa y almidón. Aunque no usa luz directamente, depende de los productos de la fase luminosa.'
          ],
          highlight: 'Resumen clave: Fase luminosa (tilacoides) entra H₂O + Luz → sale O₂ + ATP + NADPH. Ciclo de Calvin (estroma) entra CO₂ + ATP + NADPH → sale Glucosa (G3P).'
        },
        {
          heading: '3. Rutas C3, C4 y CAM en los cultivos de Guatemala',
          paragraphs: [
            'Las plantas C3 (café, frijol, arroz, trigo, tomate, papa) fijan el CO₂ directamente en un compuesto de 3 carbonos (3-PGA). Son muy eficientes en climas templados y húmedos, pero sufren fotorrespiración con calor extremo y sequía.',
            'Las plantas C4 (maíz, caña de azúcar, sorgo, pastos tropicales) separan el proceso en el ESPACIO: fijan CO₂ primero con la enzima PEP carboxilasa (que nunca confunde CO₂ con O₂) en un ácido de 4 carbonos y lo bombean a las células de la vaina (anatomía Kranz). Las plantas CAM (piña, pitahaya, agave, nopal) lo separan en el TIEMPO: abren sus estomas DE NOCHE para captar CO₂ sin perder agua y completan el Ciclo de Calvin de día con los estomas cerrados.'
          ]
        }
      ],
      referenceTable: {
        title: 'Comparación agronómica de las rutas C3, C4 y CAM',
        headers: ['Característica', 'Plantas C3', 'Plantas C4', 'Plantas CAM'],
        rows: [
          ['Separación del CO₂', 'Sin separación previa', 'Espacial (mesófilo → vaina)', 'Temporal (noche → día)'],
          ['Primera enzima fijadora', 'RuBisCO', 'PEP carboxilasa', 'PEP carboxilasa (nocturna)'],
          ['Fotorrespiración', 'Alta en calor/sequía', 'Casi nula', 'Muy baja'],
          ['Eficiencia uso de agua', 'Moderada (400–600 g H₂O/g MS)', 'Alta (250–350 g H₂O/g MS)', 'Máxima (50–100 g H₂O/g MS)'],
          ['Cultivos en Guatemala', 'Café, frijol, papa, tomate, arroz', 'Maíz, caña de azúcar, sorgo', 'Piña, pitahaya, sábila, maguey']
        ]
      },
      formulas: [
        { label: 'Ecuación global de la fotosíntesis', expression: '6 CO₂ + 6 H₂O + Energía luminosa → C₆H₁₂O₆ + 6 O₂', note: 'Proceso anabólico (endergónico) que construye materia orgánica.' },
        { label: 'Coste energético del Ciclo de Calvin', expression: '6 CO₂ + 18 ATP + 12 NADPH → 1 Glucosa (C₆H₁₂O₆)', note: 'Cada molécula de CO₂ fijada requiere 3 ATP y 2 NADPH.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: '¿Por qué si falta magnesio (Mg) o nitrógeno (N) en el suelo las hojas se tornan amarillas (clorosis) y cae la fotosíntesis?',
          steps: [
            'La molécula de clorofila tiene un átomo central de MAGNESIO (Mg) rodeado por un anillo de 4 átomos de NITRÓGENO (N).',
            'Sin N o Mg la planta no puede sintetizar clorofila nueva en sus tilacoides.',
            'Sin clorofila no se absorbe suficiente luz en la fase luminosa y la producción de azúcares se desploma.'
          ],
          answer: 'Porque el Mg y el N son átomos estructurales centrales de la molécula de clorofila'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En un verano seco en Zacapa (36 °C), comparas un lote de sorgo (C4) y uno de frijol (C3). ¿Cuál produce más biomasa por litro de agua transpirado y por qué?',
          steps: [
            'A 36 °C y estrés hídrico ambos cultivos cierran parcialmente sus estomas, bajando el CO₂ interno.',
            'En el frijol (C3), RuBisCO empieza a fijar O₂ (fotorrespiración), desperdiciando ATP y bajando el rendimiento.',
            'El sorgo (C4) usa PEP carboxilasa de altísima afinidad por CO₂, manteniendo la fotosíntesis activa con menor apertura estomática.'
          ],
          answer: 'El sorgo (C4), gracias a su mecanismo concentrador de CO₂ que evita la fotorrespiración'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Decir que el Ciclo de Calvin solo ocurre en la oscuridad de la noche.',
          correction: 'En realidad ocurre principalmente de DÍA porque necesita el suministro continuo de ATP y NADPH que genera la fase luminosa.'
        },
        {
          mistake: 'Pensar que el oxígeno liberado (O₂) sale del dióxido de carbono (CO₂).',
          correction: 'El O₂ proviene exclusivamente de la fotólisis del agua (H₂O) en el Fotosistema II.'
        }
      ],
      agronomyConnection:
        'Sustenta la elección de cultivos por zona climática, manejo de sombra en café (C3), nutrición con N-Mg-Fe y eficiencia de riego en el Corredor Seco.',
      masteryChecklist: [
        'Ubico exactamente qué entra y qué sale de la fase luminosa (tilacoides) y del Ciclo de Calvin (estroma).',
        'Explico de dónde proviene el oxígeno fotosintético y el papel de RuBisCO.',
        'Clasifico cultivos guatemaltecos en C3, C4 y CAM explicando su ventaja ecológica.'
      ],
      practiceChecks: [
        {
          id: 'bio-m5-c1',
          question: '¿En qué parte exacta del cloroplasto ocurre el Ciclo de Calvin donde se fija el CO₂?',
          options: ['En la membrana de los tilacoides', 'En el estroma del cloroplasto', 'En la matriz mitocondrial', 'En la vacuola central'],
          correctIndex: 1,
          explanation: 'La fase luminosa ocurre en los tilacoides y el Ciclo de Calvin ocurre en el estroma del cloroplasto.'
        },
        {
          id: 'bio-m5-c2',
          question: '¿Cuál de los siguientes cultivos utiliza metabolismo CAM abriendo sus estomas durante la noche para ahorrar agua?',
          options: ['Frijol negro', 'Maíz amarillo', 'Piña (Ananas comosus)', 'Café arábiga'],
          correctIndex: 2,
          explanation: 'La piña es un cultivo CAM típico; el frijol y el café son C3 y el maíz es C4.'
        }
      ]
    },
    {
      id: 'bio-m6',
      number: 6,
      level: 'Avanzado',
      readingTime: '22 min',
      accentHue: '#7a3b20',
      title: 'Respiración Celular, Fermentación y Balance de Energía (ATP)',
      subtitle: 'Cómo obtienen energía las células vegetales y raíces día y noche, y qué pasa cuando el suelo se inunda.',
      objectives: [
        'Relacionar la respiración celular aeróbica como proceso catabólico complementario a la fotosíntesis.',
        'Seguir las tres etapas aeróbicas (Glucólisis, Ciclo de Krebs y Cadena de Transporte de Electrones) y su rendimiento de ATP.',
        'Explicar la fermentación anaeróbica en raíces anegadas y la respiración poscosecha en frutos y granos.'
      ],
      fieldHook:
        'Después de cosechar fresas, aguacates o brócoli, el producto sigue VIVO y respirando: consume sus propios azúcares y libera calor y CO₂. Por eso la cadena de frío frena la respiración poscosecha y multiplica la vida útil de exportación.',
      keyTerms: [
        { term: 'ATP (Adenosín Trifosfato)', definition: 'Moneda energética universal de la célula; al romper su tercer enlace fosfato (ATP → ADP + Pi) libera energía inmediata para trabajo celular.' },
        { term: 'Glucólisis', definition: 'Primera etapa metabólica en el citosol (no requiere O₂): divide 1 glucosa (6C) en 2 piruvatos (3C) con ganancia neta de 2 ATP y 2 NADH.' },
        { term: 'Ciclo de Krebs', definition: 'Ruta cíclica en la matriz mitocondrial que oxida por completo el acetil-CoA liberando CO₂ y cargando transportadores de electrones (NADH y FADH₂).' },
        { term: 'Fermentación', definition: 'Vía anaeróbica de emergencia (sin O₂) que regenera NAD⁺ produciendo etanol o lactato, pero rinde apenas 2 ATP por glucosa.' }
      ],
      sections: [
        {
          heading: '1. ¿Las plantas también respiran? El balance neto de crecimiento',
          paragraphs: [
            'Un error común es creer que las plantas solo hacen fotosíntesis y los animales solo respiran. En realidad, las plantas respiran las 24 horas del día (en hojas, tallos, flores y raíces) para obtener el ATP necesario para crecer, absorber nutrientes y reparar tejidos.',
            'Para que un cultivo acumule biomasa y cosecha, la fotosíntesis bruta diurna debe superar claramente a la respiración total de 24 horas (Crecimiento Neto = Fotosíntesis − Respiración). Noches excesivamente calurosas disparan la respiración nocturna y reducen el llenado de grano o fruto.'
          ]
        },
        {
          heading: '2. Las 3 etapas de la respiración aeróbica',
          paragraphs: [
            '1) Glucólisis (en el citosol, sin O₂): parte 1 glucosa en 2 piruvatos, dejando una ganancia neta de 2 ATP y 2 NADH. Si hay oxígeno, el piruvato entra a la mitocondria y se convierte en Acetil-CoA.',
            '2) Ciclo de Krebs o del ácido cítrico (matriz mitocondrial): completa la oxidación del carbono liberando CO₂ y produciendo 2 ATP directos más gran cantidad de electrones de alta energía en 6 NADH y 2 FADH₂. 3) Fosforilación oxidativa / Cadena de transporte de electrones (crestas mitocondriales): los electrones fluyen hasta el aceptor final (el OXÍGENO, que forma H₂O), impulsando la enzima ATP sintasa que genera ~26–28 ATP. Total aeróbico: ~30–32 ATP por glucosa.'
          ],
          highlight: 'El papel exacto del oxígeno que respiramos (y del aire en los poros del suelo) es actuar como ACEPTOR FINAL DE ELECTRONES al terminar la cadena mitocondrial.'
        },
        {
          heading: '3. Anaerobiosis en suelos inundados y poscosecha',
          paragraphs: [
            'Cuando una lluvia torrencial satura el suelo y expulsa el aire de los poros, las raíces se quedan sin O₂. La cadena mitocondrial se detiene y la célula cambia a fermentación alcohólica: solo obtiene 2 ATP por glucosa (16 veces menos energía) y acumula etanol tóxico que pudre las raíces si el drenaje tarda más de 24–48 horas.',
            'En poscosecha, bajar la temperatura de almacenamiento reduce la velocidad enzimática respiratoria (regla Q₁₀: por cada 10 °C menos, la respiración baja entre 2 y 3 veces), preservando firmeza, azúcares y peso comercial.'
          ]
        }
      ],
      referenceTable: {
        title: 'Mapa energético de las etapas de respiración celular',
        headers: ['Etapa', 'Ubicación celular', '¿Requiere O₂?', 'Productos clave por glucosa'],
        rows: [
          ['Glucólisis', 'Citosol', 'No', '2 Piruvato + 2 ATP netos + 2 NADH'],
          ['Oxidación del Piruvato', 'Matriz mitocondrial', 'Sí (indirecto)', '2 Acetil-CoA + 2 CO₂ + 2 NADH'],
          ['Ciclo de Krebs', 'Matriz mitocondrial', 'Sí (indirecto)', '4 CO₂ + 2 ATP + 6 NADH + 2 FADH₂'],
          ['Fosforilación Oxidativa', 'Membrana interna (crestas)', 'Sí (aceptor final)', 'H₂O + ~26–28 ATP (total ~30–32 ATP)'],
          ['Fermentación (alternativa)', 'Citosol', 'No (anaerobia)', '2 Etanol + 2 CO₂ (o 2 Lactato) + solo 2 ATP']
        ]
      },
      formulas: [
        { label: 'Ecuación global aeróbica', expression: 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ~30–32 ATP + Calor', note: 'Proceso catabólico (exergónico) que libera la energía guardada en la glucosa.' },
        { label: 'Balance productivo del cultivo', expression: 'Fotosíntesis Neta = Fotosíntesis Bruta − Respiración Total', note: 'Altas temperaturas nocturnas elevan la respiración y bajan el rendimiento.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Compara el rendimiento energético de oxidar 5 moléculas de glucosa por vía aeróbica (32 ATP c/u) frente a fermentación anaeróbica (2 ATP c/u).',
          steps: [
            'Vía aeróbica (con oxígeno): 5 × 32 = 160 ATP.',
            'Fermentación (sin oxígeno): 5 × 2 = 10 ATP.',
            'Razón de eficiencia: 160 ÷ 10 = 16 veces más energía con oxígeno.'
          ],
          answer: '160 ATP en presencia de oxígeno vs. apenas 10 ATP en anaerobiosis (16× menos)'
        },
        {
          level: 'Aplicado al Campo',
          problem: '¿Por qué un lote de aguacate Hass en suelo arcilloso mal drenado muere rápidamente tras una semana de lluvias continuas?',
          steps: [
            'El agua llena los macroporos desplazando el O₂ del suelo.',
            'Las raíces del aguacate (muy demandantes de oxígeno) pierden la fosforilación oxidativa y caen a fermentación (2 ATP).',
            'Sin ATP falla la absorción de nutrientes, se acumula etanol tóxico en la raíz y se favorece la infección por Phytophthora.'
          ],
          answer: 'Asfixia radicular por falta de O₂ (caída a 2 ATP + toxicidad por etanol + ataque de oomicetos)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Creer que la glucólisis ocurre dentro de la mitocondria.',
          correction: 'La glucólisis ocurre siempre en el CITOSOL (citoplasma) y es común a todos los seres vivos, incluso bacterias sin mitocondrias.'
        },
        {
          mistake: 'Afirmar que las plantas solo respiran de noche.',
          correction: 'Las plantas respiran día y noche (24 h); de día la fotosíntesis es tan rápida que enmascara el CO₂ respirado.'
        }
      ],
      agronomyConnection:
        'Clave para drenaje agrícola, aireación de sustratos en vivero, calidad poscosecha (cadena de frío) y manejo de semillas almacenadas.',
      masteryChecklist: [
        'Ubico glucólisis (citosol), Ciclo de Krebs (matriz) y cadena respiratoria (crestas).',
        'Explico por qué el O₂ es vital y cuánta energía se pierde en la fermentación.',
        'Aplico el balance Fotosíntesis − Respiración a poscosecha y suelos encharcados.'
      ],
      practiceChecks: [
        {
          id: 'bio-m6-c1',
          question: '¿En cuál etapa de la respiración celular aeróbica se produce la mayor cantidad de ATP (~26–28 ATP)?',
          options: ['Glucólisis en el citosol', 'Ciclo de Krebs', 'Cadena de transporte de electrones y fosforilación oxidativa', 'Fermentación alcohólica'],
          correctIndex: 2,
          explanation: 'La fosforilación oxidativa en las crestas mitocondriales genera cerca del 85–90 % del ATP total.'
        },
        {
          id: 'bio-m6-c2',
          question: '¿Cuál es la función indispensable del oxígeno (O₂) durante la respiración aeróbica?',
          options: ['Romper la glucosa en el citosol', 'Actuar como aceptor final de electrones formando agua', 'Fijar carbono en el Ciclo de Calvin', 'Sustituir al ATP en la membrana'],
          correctIndex: 1,
          explanation: 'El O₂ recibe los electrones al final de la cadena respiratoria mitocondrial combinándose con H⁺ para formar H₂O.'
        }
      ]
    },
    {
      id: 'bio-m7',
      number: 7,
      level: 'Profundización',
      readingTime: '24 min',
      accentHue: '#44326e',
      title: 'Ciclo Celular, Mitosis, Meiosis y Dogma Central (ADN → ARN → Proteínas)',
      subtitle: 'Cómo crecen las plantas, cómo se forman polen y óvulos, y cómo se lee el código genético.',
      objectives: [
        'Distinguir las fases de la Interfase (G1, S, G2) y comparar el resultado biológico de la Mitosis frente a la Meiosis.',
        'Explicar la estructura en doble hélice del ADN y el apareamiento complementario de bases (A–T, C–G; A–U en ARN).',
        'Trazar paso a paso el flujo de información genética: Replicación, Transcripción (ADN → ARNm) y Traducción (ARNm → Proteína).'
      ],
      fieldHook:
        'Cuando injertas o propagas café o aguacate por estaca o cultivo in vitro, aprovechas la MITOSIS para obtener clones genéticamente idénticos a la planta madre. Cuando cruzas dos líneas parentales para crear semilla híbrida de maíz de alto rendimiento, entra en juego la MEIOSIS y la recombinación genética.',
      keyTerms: [
        { term: 'Mitosis', definition: 'División nuclear que genera 2 células hijas diploides (2n) genéticamente IDÉNTICAS; responsable del crecimiento de meristemos y propagación clonal.' },
        { term: 'Meiosis', definition: 'Doble división que genera 4 células haploides (n) genéticamente DISTINTAS (por entrecruzamiento y segregación); base de la reproducción sexual.' },
        { term: 'Transcripción', definition: 'Síntesis de una cadena de ARN mensajero (ARNm) complementaria a un gen del ADN, catalizada por la ARN polimerasa en el núcleo.' },
        { term: 'Traducción y Codón', definition: 'Lectura del ARNm en grupos de 3 bases (codones) por el ribosoma para ensamblar la secuencia exacta de aminoácidos de una proteína.' }
      ],
      sections: [
        {
          heading: '1. Ciclo celular: Interfase, Mitosis y Meristemos vegetales',
          paragraphs: [
            'Una célula pasa cerca del 90 % de su vida en INTERFASE preparándose para dividirse: en G1 crece y realiza sus funciones; en la fase S duplica exactamente todo su ADN; y en G2 revisa errores antes de dividirse. En las plantas la división activa se concentra en tejidos embrionarios llamados MERISTEMOS (puntas de raíces y brotes apicales).',
            'La MITOSIS consta de cuatro fases ordenadas (PMAT): Profase (se condensan los cromosomas), Metafase (se alinean en el ecuador celular), Anafase (se separan las cromátidas hermanas hacia polos opuestos) y Telofase (se forman dos núcleos). En plantas la citocinesis forma una placa celular en el centro que se convierte en la nueva pared celular.'
          ]
        },
        {
          heading: '2. Meiosis: el origen de la variabilidad genética',
          paragraphs: [
            'Si los gametos (polen y óvulo) no redujeran sus cromosomas a la mitad, cada generación duplicaría su ADN sin control. La MEIOSIS realiza una sola replicación del ADN seguida de DOS divisiones (Meiosis I y II), reduciendo la dotación de diploide (2n) a haploide (n).',
            'Durante la Profase I ocurre el entrecruzamiento (crossing-over), donde cromosomas homólogos intercambian segmentos de ADN. Junto con la distribución independiente en Metafase I, esto genera millones de combinaciones únicas que permiten seleccionar plantas resistentes a sequía o plagas.'
          ]
        },
        {
          heading: '3. Estructura del ADN y Dogma Central de la Biología Molecular',
          paragraphs: [
            'El ADN es una doble hélice antiparalela de nucleótidos donde las bases nitrogenadas se emparejan por reglas estrictas de Chargaff: Adenina con Timina (A=T) y Citosina con Guanina (C≡G). En el ARN el Uracilo (U) reemplaza a la Timina (A–U).',
            'El Dogma Central describe cómo un gen se convierte en una característica visible de la planta: el ADN se copia a sí mismo (Replicación), se transcribe en el núcleo a ARN mensajero (Transcripción: ADN → ARNm), y el ARNm viaja a los ribosomas donde el ARN de transferencia (ARNt) traduce cada triplete o codón en un aminoácido específico (Traducción: ARNm → Proteína).'
          ],
          highlight: 'Memoria rápida de bases: En ADN es A–T y C–G. Al transcribir a ARN cambia cada T esperada por U (si el molde ADN dice TAC, el ARNm es AUG, el codón de inicio Metionina).'
        }
      ],
      referenceTable: {
        title: 'Comparación clave: Mitosis vs. Meiosis',
        headers: ['Criterio', 'Mitosis', 'Meiosis'],
        rows: [
          ['Número de divisiones', '1 división nuclear', '2 divisiones sucesivas (Meiosis I y II)'],
          ['Células hijas producidas', '2 células', '4 células'],
          ['Carga cromosómica final', 'Igual a la madre (2n → 2n)', 'Reducida a la mitad (2n → n)'],
          ['Identidad genética', 'Idénticas (clones)', 'Genéticamente distintas (recombinación)'],
          ['Aplicación agronómica', 'Crecimiento, estacas, injertos, in vitro', 'Formación de polen/óvulos y cruces híbridos']
        ]
      },
      formulas: [
        { label: 'Regla de Chargaff (ADN)', expression: '%A = %T   |   %C = %G   |   A + T + C + G = 100 %', note: 'Si un ADN tiene 20 % de Guanina, tendrá 20 % de Citosina y 30 % de Adenina y 30 % de Timina.' },
        { label: 'Flujo del Dogma Central', expression: 'ADN —(Transcripción)→ ARNm —(Traducción)→ Proteína', note: 'Cada 3 bases del ARNm (1 codón) codifican 1 aminoácido.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'El maíz (Zea mays) tiene 2n = 20 cromosomas en las células de sus hojas. ¿Cuántos cromosomas tendrá una célula nueva tras mitosis y cuántos tendrá un grano de polen (meiosis)?',
          steps: [
            'La mitosis conserva el número diploide: 2n = 20 cromosomas.',
            'La meiosis reduce el número a la mitad (haploide n): n = 20 ÷ 2 = 10 cromosomas.',
            'Al fecundarse polen (10) + ovocélula (10), el embrión de la semilla recupera 2n = 20.'
          ],
          answer: '20 cromosomas por mitosis; 10 cromosomas en el gameto (meiosis)'
        },
        {
          level: 'Intermedio',
          problem: 'Dada la hebra molde de ADN 3\'-TAC GGA CTT-5\', escribe la secuencia de ARNm transcrita y calcula cuántos aminoácidos codifica.',
          steps: [
            'Aplica complementariedad hacia ARN (A→U, T→A, C→G, G→C):',
            'TAC → AUG   |   GGA → CCU   |   CTT → GAA.',
            'Hay 9 bases divididas en grupos de 3 (codones) ⇒ 9 ÷ 3 = 3 aminoácidos.'
          ],
          answer: 'ARNm: 5\'-AUG CCU GAA-3\' (codifica 3 aminoácidos)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un caficultor quiere multiplicar un cafeto sobresaliente con resistencia natural a la roya sin perder sus características exactas. ¿Debe multiplicarlo por semilla sexual o por cultivo in vitro / esqueje?',
          steps: [
            'La semilla sexual proviene de meiosis y recombinación, generando descendencia variable.',
            'El cultivo in vitro (embriogénesis somática) o esqueje enraizado se basa exclusivamente en MITOSIS.',
            'La mitosis produce clones genéticamente idénticos al cafeto élite.'
          ],
          answer: 'Por vía vegetativa (cultivo in vitro o esqueje), ya que usa mitosis y conserva el genotipo idéntico'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Escribir la letra T (Timina) dentro de una cadena de ARN mensajero.',
          correction: 'El ARN jamás contiene Timina: usa siempre Uracilo (U) frente a cada Adenina (A) del molde de ADN.'
        },
        {
          mistake: 'Confundir el momento en que se duplica el ADN.',
          correction: 'El ADN se duplica durante la fase S de la INTERFASE, ANTES de iniciar la mitosis o la meiosis.'
        }
      ],
      agronomyConnection:
        'Base directa de Propagación de Plantas (clonación por mitosis), Genética, Fitogenética y Biotecnología Agrícola (marcadores moleculares y cultivos resistentes).',
      masteryChecklist: [
        'Ordeno las fases PMAT de la mitosis y explico en qué difiere de la meiosis.',
        'Transcribo una secuencia de ADN a ARNm aplicando A→U, T→A, C→G, G→C.',
        'Relaciono la mitosis con la propagación clonal y la meiosis con el mejoramiento por semilla.'
      ],
      practiceChecks: [
        {
          id: 'bio-m7-c1',
          question: 'Si una muestra de ADN vegetal contiene 28 % de Adenina (A), ¿qué porcentaje de Citosina (C) contiene?',
          options: ['28 %', '22 %', '44 %', '72 %'],
          correctIndex: 1,
          explanation: 'A = T = 28 % (juntos suman 56 %). El 44 % restante se reparte igual entre C y G ⇒ C = 22 %.'
        },
        {
          id: 'bio-m7-c2',
          question: '¿Durante qué fase del ciclo celular se replica (duplica) el ADN antes de entrar a división?',
          options: ['Fase G1', 'Fase S de la interfase', 'Metafase', 'Citocinesis'],
          correctIndex: 1,
          explanation: 'La fase S (síntesis) de la interfase duplica todo el ADN para que cada célula hija reciba un juego completo.'
        }
      ]
    },
    {
      id: 'bio-m8',
      number: 8,
      level: 'Dominio',
      readingTime: '24 min',
      accentHue: '#2b5e36',
      title: 'Genética Mendeliana, Evolución y Biodiversidad Agrícola',
      subtitle: 'Leyes de la herencia con cuadros de Punnett, selección natural, taxonomía binomial y conservación.',
      objectives: [
        'Resolver cruces monohíbridos con cuadros de Punnett distinguiendo genotipo, fenotipo, homocigoto y heterocigoto.',
        'Explicar cómo la selección natural y la selección artificial (domesticación) moldean cultivos y resistencia de plagas.',
        'Aplicar la nomenclatura binomial científica y reconocer los grandes dominios y reinos presentes en un agroecosistema.'
      ],
      fieldHook:
        '¿Por qué tras aplicar el mismo insecticida 10 veces seguidas la mosca blanca deja de morir? Es Selección Natural en tiempo real: sobreviven los individuos que ya tenían una mutación de resistencia y heredan ese alelo a la siguiente generación.',
      keyTerms: [
        { term: 'Genotipo vs. Fenotipo', definition: 'Genotipo es la combinación de alelos que posee el organismo (AA, Aa, aa); Fenotipo es la característica observable (ej. resistente o susceptible).' },
        { term: 'Homocigoto vs. Heterocigoto', definition: 'Homocigoto tiene dos alelos iguales (AA o aa); heterocigoto tiene dos alelos distintos (Aa, donde se expresa el dominante A).' },
        { term: 'Selección Natural', definition: 'Mecanismo evolutivo propuesto por Darwin: los individuos con rasgos mejor adaptados al entorno sobreviven y dejan más descendencia fértil.' },
        { term: 'Nomenclatura Binomial', definition: 'Sistema de Linneo que nombra cada especie con dos palabras latinas: Género (mayúscula) + epíteto específico (minúscula), en cursiva (ej. Zea mays).' }
      ],
      sections: [
        {
          heading: '1. Las Leyes de Mendel y el Cuadro de Punnett',
          paragraphs: [
            'Gregor Mendel descubrió las reglas matemáticas de la herencia cruzando plantas de arveja (Pisum sativum). Su Primera Ley (Segregación) establece que cada individuo diploide posee dos alelos para cada gen y estos se separan al formar gametos (meiosis), de modo que cada polen u óvulo lleva solo uno.',
            'Su Segunda Ley (Distribución Independiente) indica que los alelos de genes situados en cromosomas distintos se heredan independientemente unos de otros. Al cruzar dos heterocigotos (Aa × Aa), el Cuadro de Punnett predice exactamente una proporción genotípica 1 AA : 2 Aa : 1 aa (25 % : 50 % : 25 %) y una proporción fenotípica 3 dominantes : 1 recesivo (75 % : 25 %).'
          ]
        },
        {
          heading: '2. Evolución, domesticación y resistencia de plagas',
          paragraphs: [
            'Las poblaciones evolucionan —NO los individuos aislados— cuando cambian las frecuencias de alelos a través de generaciones por mutación, selección natural, deriva genética o flujo génico. Durante milenios los pueblos mesoamericanos aplicaron selección artificial sobre el teocintle silvestre para originar el maíz moderno (Zea mays).',
            'Comprender la evolución es urgente en Sanidad Vegetal: si usas siempre el mismo modo de acción químico, seleccionas rápidamente biotipos de malezas, hongos o insectos resistentes. Rotar mecanismos de acción (códigos IRAC/FRAC/HRAC) frena esa presión evolutiva.'
          ],
          highlight: 'Regla evolutiva en MIP: El insecticida NO "crea" la resistencia por costumbre; selecciona y multiplica a los pocos individuos que ya nacieron con el gen resistente.'
        },
        {
          heading: '3. Taxonomía moderna: los 3 Dominios y el Agroecosistema vivo',
          paragraphs: [
            'La biología clasifica toda la vida en 3 Dominios (Bacteria, Archaea y Eukarya) y jerarquías anidadas: Dominio → Reino → Filo/División → Clase → Orden → Familia → Género → Especie. Conocer el nombre científico universal evita confusiones entre nombres locales: lo que en una región llaman "loroco", "güisquil" o "pata de gallina" tiene un único nombre binomial exacto en todo el mundo.',
            'Dentro de Eukarya interactúan cuatro grandes grupos clave en tu finca: Plantae (cultivos y arvenses), Fungi (hongos benéficos como Trichoderma y patógenos como Hemileia vastatrix), Animalia (polinizadores, depredadores y plagas) y Protistas/Oomicetos (como Phytophthora infestans, causante del tizón tardío).'
          ]
        }
      ],
      referenceTable: {
        title: 'Nomenclatura binomial y reinos clave en la agronomía guatemalteca',
        headers: ['Organismo', 'Nombre científico', 'Dominio / Grupo', 'Rol en el agroecosistema'],
        rows: [
          ['Maíz', 'Zea mays', 'Eukarya / Plantae', 'Cultivo básico C4, familia Poaceae'],
          ['Café arábiga', 'Coffea arabica', 'Eukarya / Plantae', 'Cultivo agroforestal C3, familia Rubiaceae'],
          ['Roya del café', 'Hemileia vastatrix', 'Eukarya / Fungi', 'Hongo patógeno foliar obligatorio'],
          ['Bacteria fijadora de N', 'Rhizobium phaseoli', 'Bacteria (Procariota)', 'Simbiosis en nódulos de frijol'],
          ['Tizón tardío de papa', 'Phytophthora infestans', 'Eukarya / Stramenopiles', 'Oomiceto (falso hongo, pared de celulosa)']
        ]
      },
      formulas: [
        { label: 'Cruce monohíbrido Aa × Aa', expression: 'Genotipo 1 AA : 2 Aa : 1 aa   |   Fenotipo 3 Dominante : 1 Recesivo', note: 'Aplica cuando existe dominancia completa de A sobre a.' },
        { label: 'Regla de escritura binomial', expression: 'Género especie  (ej. Phaseolus vulgaris)', note: 'Primera letra del Género en MAYÚSCULA, epíteto en minúscula, siempre en cursiva o subrayado.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'En tomate, la resistencia al hongo Fusarium (R) es dominante sobre la susceptibilidad (r). Si cruzas dos plantas heterocigotas (Rr × Rr), ¿qué porcentaje de la descendencia será susceptible (rr)?',
          steps: [
            'Gametos de cada progenitor: R y r (50 % cada uno).',
            'Construye el cuadro de Punnett 2×2: RR, Rr, Rr, rr.',
            'Solo 1 de cada 4 genotipos es homocigoto recesivo (rr): 1/4 = 25 % susceptible; 75 % resistente.'
          ],
          answer: '25 % susceptibles (rr) y 75 % resistentes (25 % RR + 50 % Rr)'
        },
        {
          level: 'Intermedio',
          problem: '¿Cómo puedes saber si una planta de tomate resistente es homocigota pura (RR) o heterocigota (Rr)?',
          steps: [
            'Realiza un CRUCE DE PRUEBA cruzándola con una planta homocigota recesiva (rr).',
            'Si la planta es RR: 100 % de los hijos salen Rr (todos resistentes).',
            'Si la planta es Rr: 50 % salen Rr (resistentes) y 50 % salen rr (susceptibles).'
          ],
          answer: 'Mediante un cruce de prueba con un homocigoto recesivo (rr)'
        },
        {
          level: 'Aplicado al Campo',
          problem: '¿Por qué un fungicida diseñado solo para hongos verdaderos suele fallar contra Phytophthora infestans en papa?',
          steps: [
            'Taxonómicamente, Phytophthora infestans NO es un hongo verdadero (Reino Fungi), sino un OOMICETO (grupo Stramenopiles).',
            'Su pared celular está compuesta de celulosa/glucanos en lugar de quitina y su metabolismo esterólico difiere.',
            'Por eso requiere oomiceticidas específicos y diagnóstico biológico preciso.'
          ],
          answer: 'Porque pertenece a los oomicetos (no a Fungi) y posee pared y bioquímica distintas'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Escribir el nombre científico con ambas palabras en mayúscula (Zea Mays) o sin cursiva.',
          correction: 'Solo el Género lleva mayúscula inicial; el epíteto específico SIEMPRE va en minúscula: Zea mays.'
        },
        {
          mistake: 'Confundir genotipo con fenotipo al leer un cuadro de Punnett.',
          correction: 'RR y Rr son DOS genotipos distintos, aunque expresen el MISMO fenotipo dominante.'
        }
      ],
      agronomyConnection:
        'Culmina Biología General conectando directamente con Botánica Sistemática, Entomología, Genética General, Fitopatología y Manejo Integrado de Plagas.',
      masteryChecklist: [
        'Resuelvo cruces mendelianos con cuadros de Punnett distinguiendo genotipo y fenotipo.',
        'Explico cómo surge la resistencia de plagas mediante selección natural.',
        'Escribo correctamente nombres científicos binomiales y ubico organismos en su dominio/reino.'
      ],
      practiceChecks: [
        {
          id: 'bio-m8-c1',
          question: 'Al cruzar una planta resistente heterocigota (Rr) con una planta susceptible homocigota recesiva (rr), ¿qué porcentaje de descendientes será resistente?',
          options: ['100 %', '75 %', '50 %', '25 %'],
          correctIndex: 2,
          explanation: 'El cruce Rr × rr produce 2 Rr (resistentes) y 2 rr (susceptibles), es decir exactamente 50 %.'
        },
        {
          id: 'bio-m8-c2',
          question: '¿Cuál de los siguientes nombres científicos está escrito siguiendo las reglas correctas de la nomenclatura binomial?',
          options: ['COFFEA ARABICA', 'Coffea Arabica', 'Coffea arabica', 'coffea Arabica'],
          correctIndex: 2,
          explanation: 'El género inicia con mayúscula (Coffea) y el epíteto específico va todo en minúscula (arabica).'
        }
      ]
    }
  ],
  approvalExam: [
    {
      id: 'ex-bio-1',
      question: '¿Cuál es la unidad estructural y funcional mínima que ya presenta todas las características de la vida?',
      options: ['La molécula de proteína', 'La célula', 'El órgano vegetal', 'El átomo de carbono'],
      correctIndex: 1,
      explanation: 'Según la Teoría Celular, la célula es la unidad fundamental de toda forma de vida.',
      courseName: 'Biología General'
    },
    {
      id: 'ex-bio-2',
      question: '¿Cuál polisacárido vegetal cumple función estructural rígida en la pared celular?',
      options: ['Almidón', 'Celulosa', 'Glucógeno', 'Sacarosa'],
      correctIndex: 1,
      explanation: 'La celulosa forma las fibras estructurales de la pared celular; el almidón es reserva energética.',
      courseName: 'Biología General'
    },
    {
      id: 'ex-bio-3',
      question: '¿Qué combinación de estructuras es exclusiva de la célula vegetal frente a la célula animal?',
      options: ['Mitocondrias y ribosomas', 'Pared celular de celulosa, cloroplastos y gran vacuola central', 'Núcleo y membrana plasmática', 'Retículo endoplasmático y Golgi'],
      correctIndex: 1,
      explanation: 'Pared de celulosa, plástidos (cloroplastos) y gran vacuola central distinguen a las células vegetales.',
      courseName: 'Biología General'
    },
    {
      id: 'ex-bio-4',
      question: '¿Qué sucede a una célula radicular expuesta a un suelo hipertónico por exceso de fertilizantes?',
      options: ['Aumenta su turgencia hasta explotar', 'Pierde agua por ósmosis y sufre plasmólisis', 'Absorbe agua por transporte pasivo', 'Detiene la ósmosis por completo'],
      correctIndex: 1,
      explanation: 'El agua sale hacia la solución externa más concentrada provocando plasmólisis y marchitez.',
      courseName: 'Biología General'
    },
    {
      id: 'ex-bio-5',
      question: '¿Dónde ocurre el Ciclo de Calvin dentro del cloroplasto y de qué molécula proviene el O₂ liberado?',
      options: ['En tilacoides; el O₂ viene del CO₂', 'En el estroma; el O₂ viene de la fotólisis del agua (H₂O)', 'En la mitocondria; el O₂ viene de la glucosa', 'En la vacuola; el O₂ viene del nitrato'],
      correctIndex: 1,
      explanation: 'El Ciclo de Calvin ocurre en el estroma y el O₂ fotosintético se libera al romperse el H₂O en la fase luminosa.',
      courseName: 'Biología General'
    },
    {
      id: 'ex-bio-6',
      question: '¿Aproximadamente cuántos ATP produce la respiración aeróbica por glucosa frente a la fermentación anaeróbica?',
      options: ['2 ATP aeróbica vs. 32 ATP fermentación', '30–32 ATP aeróbica vs. solo 2 ATP fermentación', '10 ATP en ambas vías', '100 ATP vs. 50 ATP'],
      correctIndex: 1,
      explanation: 'Con oxígeno la mitocondria genera ~30–32 ATP por glucosa; sin oxígeno la fermentación rinde solo 2 ATP.',
      courseName: 'Biología General'
    },
    {
      id: 'ex-bio-7',
      question: '¿Cuál es la secuencia de ARNm transcrita a partir del molde de ADN 3\'-TAC GCA-5\'?',
      options: ['5\'-ATG CGT-3\'', '5\'-AUG CGU-3\'', '5\'-UAC GCA-3\'', '5\'-TUC GCU-3\''],
      correctIndex: 1,
      explanation: 'En transcripción T→A, A→U, C→G, G→C: TAC GCA se transcribe a AUG CGU.',
      courseName: 'Biología General'
    },
    {
      id: 'ex-bio-8',
      question: 'En un cruce mendeliano Aa × Aa (dominancia completa), ¿cuál es la proporción fenotípica esperada?',
      options: ['1 : 1', '3 dominantes : 1 recesivo', '100 % recesivos', '2 : 2'],
      correctIndex: 1,
      explanation: 'El cuadro de Punnett genera 1 AA : 2 Aa : 1 aa, lo que corresponde a 3 dominantes : 1 recesivo (75 % : 25 %).',
      courseName: 'Biología General'
    }
  ]
};
