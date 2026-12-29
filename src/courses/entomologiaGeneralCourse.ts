import type { DeepProgressiveCourse } from '../progressiveCourses';

export const ENTOMOLOGIA_GENERAL_COURSE: DeepProgressiveCourse = {
  courseName: 'Entomología General',
  tagline:
    'Ruta universitaria completa en 8 módulos: desde taxonomía de artrópodos, morfología externa y fisiología hasta metamorfosis, grados-día, plagas clave de Guatemala, enemigos naturales y manejo integrado (MIP).',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [
    {
      id: 'ent-m1',
      number: 1,
      level: 'Desde Cero',
      readingTime: '18 min',
      accentHue: '#1d5939',
      title: 'Introducción a la Entomología y Posición de los Insectos en Arthropoda',
      subtitle: 'Cómo diferenciar un insecto real de ácaros, arañas y miriápodos, y por qué dominan los agroecosistemas.',
      objectives: [
        'Diferenciar la clase Insecta (Hexapoda) de Arachnida, Myriapoda y Crustacea mediante criterios morfológicos diagnósticos en campo.',
        'Explicar los factores evolutivos del éxito de los insectos, destacando la arquitectura química y funciones del exoesqueleto de quitina.',
        'Clasificar los roles ecológicos de los artrópodos en agroecosistemas guatemaltecos (fitófagos, depredadores, parasitoides, polinizadores y descomponedores).'
      ],
      fieldHook:
        'En un macrotúnel de tomate en Sacatepéquez, un productor asperjó dos veces un insecticida convencional contra unos "bichos" diminutos que tejían telaraña fina en el envés y solo agravó el daño: al observarlos con lupa 20× tenían 8 patas y cero antenas. Distinguir insectos de arácnidos ahorra dinero y evita brotes secundarios.',
      keyTerms: [
        { term: 'Arthropoda', definition: 'Filo de animales invertebrados con cuerpo segmentado, apéndices articulados y exoesqueleto quitinoso que se renueva periódicamente por mudas.' },
        { term: 'Hexapoda (Insecta)', definition: 'Clase de artrópodos caracterizada por 3 tagmas (cabeza, tórax y abdomen), 3 pares de patas torácicas, 1 par de antenas y generalmente 2 pares de alas en adultos.' },
        { term: 'Quitina', definition: 'Polisacárido nitrogenado lineal (polímero de N-acetil-D-glucosamina) que, junto con proteínas esclerotizadas y ceras epicuticulares, forma el exoesqueleto impermeable del insecto.' },
        { term: 'Entomología Agrícola', definition: 'Rama aplicada que estudia la biología, ecología, diagnóstico y manejo racional de insectos plaga y benéficos asociados a cultivos y granos almacenados.' }
      ],
      sections: [
        {
          heading: '1. ¿Qué es un insecto y cómo separarlo de otros artrópodos en campo?',
          paragraphs: [
            'Antes de tomar cualquier decisión fitosanitaria, el agrónomo debe confirmar con una lupa 10×–20× si el organismo presente pertenece realmente a la clase INSECTA (subfilo Hexapoda). Todo insecto adulto típico reúne cuatro rasgos diagnósticos: 1) cuerpo dividido en TRES tagmas (cabeza, tórax y abdomen); 2) TRES pares de patas articuladas (6 patas) insertas exclusivamente en el tórax; 3) UN par de antenas sensoriales en la cabeza; y 4) comúnmente uno o dos pares de alas (únicos invertebrados capaces de volar activamente).',
            'En cambio, otros artrópodos frecuentes en fincas muestran planos corporales distintos: los ARÁCNIDOS (arañita roja Tetranychus urticae, ácaro blanco Polyphagotarsonemus latus y arañas depredadoras) poseen DOS tagmas (cefalotórax y abdomen, fusionados en ácaros), CUATRO pares de patas (8 patas) en adultos, CERO antenas y CERO alas (nota técnica: la larva recién eclosionada de ácaro nace con 6 patas, pero carece siempre de antenas y de división cabeza–tórax). Los MIRIÁPODOS (ciempiés Chilopoda con 1 par de patas por segmento y milpiés Diplopoda con 2 pares por segmento) presentan cabeza y tronco alargado, mientras los CRUSTÁCEOS terrestres (cochinillas de la humedad Armadillidium spp.) llevan 7 pares de patas y 2 pares de antenas.'
          ],
          highlight: 'Regla diagnóstica vital: Los ácaros fitófagos (como la arañita roja Tetranychus urticae) pertenecen a Arachnida y NO a Insecta: la mayoría de insecticidas convencionales no los controla y suele disparar brotes al eliminar a sus depredadores naturales.'
        },
        {
          heading: '2. El exoesqueleto de quitina y las razones del éxito evolutivo',
          paragraphs: [
            'Los insectos representan más de la mitad de todas las especies vivas descritas en el planeta. Su éxito radica en primer lugar en el EXOESQUELETO (tegumento o cutícula), una armadura ligera y resistente organizada en tres capas principales: la epicutícula externa ultradelgada cubierta de ceras hidrofóbicas que evita la deshidratación en climas secos; la exocutícula rígida y esclerotizada por enlaces entre proteínas y fenoles; y la endocutícula interna flexible rica en QUITINA y proteínas que absorbe tensiones mecánicas.',
            'Como esta armadura no se estira indefinidamente, el insecto crece renovándola mediante mudas (ecdisis). A esta ventaja estructural se suman su tamaño pequeño (explotan microhábitats como un solo grano de café o el parénquima de una hoja), la capacidad de vuelo para dispersarse y escapar de enemigos, altas tasas reproductivas, la metamorfosis (que evita competencia entre juveniles y adultos por el mismo alimento) y millones de años de coevolución con las plantas con flores.'
          ]
        },
        {
          heading: '3. Roles ecológicos en los agroecosistemas de Guatemala',
          paragraphs: [
            'Un error común al iniciar la carrera es asociar la palabra "insecto" únicamente con plaga. En realidad, menos del 1 % de las especies de insectos descritas causan daño económico a los cultivos; más del 99 % sostienen servicios ecosistémicos insustituibles en la agricultura guatemalteca.',
            'Dentro de un cafetal de Alta Verapaz, una milpa del Altiplano o un huerto de aguacate en Sacatepéquez conviven cinco grandes gremios funcionales: 1) polinizadores (abejas melíferas, abejas nativas Melipona spp., sírfidos) que multiplican el cuajado; 2) depredadores (mariquitas, crisopas, chinches piratas); 3) parasitoides (avispas Trichogramma y Aphidius) que regulan poblaciones plaga; 4) descomponedores y recicladores de materia orgánica (escarabajos estercoleros y detritívoros); y 5) fitófagos, que solo se convierten en plaga cuando superan un umbral económico.'
          ]
        }
      ],
      referenceTable: {
        title: 'Diagnóstico comparativo de los principales grupos de Arthropoda en campo',
        headers: ['Grupo taxonómico', 'Tagmas corporales', 'Patas y antenas', 'Ejemplos en fincas de Guatemala'],
        rows: [
          ['Insecta (Hexapoda)', '3 (cabeza, tórax y abdomen)', '3 pares de patas torácicas; 1 par de antenas', 'Cogollero, broca del café, abeja, mariquita'],
          ['Arachnida', '2 (cefalotórax y abdomen)', '4 pares de patas en adultos; 0 antenas; 0 alas', 'Arañita roja (Tetranychus urticae), arañas depredadoras'],
          ['Myriapoda (Chilopoda / Diplopoda)', '2 (cabeza y tronco segmentado)', '1 par/seg. (ciempiés) o 2 pares/seg. (milpiés); 1 par antenas', 'Ciempiés depredadores; milpiés en rastrojo húmedo'],
          ['Crustacea (Isopoda terrestres)', 'Cefalotórax y abdomen segmentado', '7 pares de patas; 2 pares de antenas', 'Cochinillas de la humedad (Armadillidium spp.) en vivero']
        ]
      },
      formulas: [
        { label: 'Proporción taxonómica de un grupo (%)', expression: '%Grupo = (Individuos del grupo ÷ Total de artrópodos) × 100', note: 'Cuantifica la composición relativa de la fauna capturada en trampas de suelo o follaje.' },
        { label: 'Razón Hexapoda : Arachnida', expression: 'Razón = N_insectos ÷ N_arácnidos', note: 'Indicador rápido de balance ecológico entre insectos y arácnidos (arañas/ácaros) en un lote.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Con lupa 20× inspeccionas tres ejemplares recolectados en un vivero de Sacatepéquez: Ejemplar A tiene cuerpo globoso con 2 regiones, 8 patas y sin antenas; Ejemplar B tiene cabeza, tórax y abdomen, 6 patas, 1 par de antenas y 2 pares de alas; Ejemplar C tiene cabeza con 1 par de antenas y tronco cilíndrico con 2 pares de patas en cada segmento. Clasifica cada ejemplar.',
          steps: [
            'Ejemplar A: 8 patas (4 pares), 2 tagmas y ausencia total de antenas corresponden inequívocamente a la clase Arachnida (ácaro o araña).',
            'Ejemplar B: 3 tagmas, 6 patas torácicas, 1 par de antenas y alas definen la clase Insecta (Hexapoda).',
            'Ejemplar C: tronco alargado con 2 pares de patas por segmento corporal identifica un milpiés de la clase Diplopoda (subfilo Myriapoda).',
            'Concluimos que únicamente el Ejemplar B es un insecto verdadero.'
          ],
          answer: 'A = Arachnida; B = Insecta (Hexapoda); C = Myriapoda (Diplopoda)'
        },
        {
          level: 'Intermedio',
          problem: 'En 10 trampas de caída (pitfall) instaladas en un cafetal bajo sombra en Antigua Guatemala se recolectan 250 artrópodos: 185 insectos, 45 arácnidos, 15 milpiés y 5 cochinillas de la humedad. Calcula el porcentaje de cada grupo y la razón Insecta : Arachnida.',
          steps: [
            'Verificamos el total: 185 + 45 + 15 + 5 = 250 artrópodos.',
            'Calculamos porcentajes: Insecta = (185 / 250) × 100 = 74.0 %; Arachnida = (45 / 250) × 100 = 18.0 %.',
            'Completamos el resto: Diplopoda = (15 / 250) × 100 = 6.0 %; Crustacea = (5 / 250) × 100 = 2.0 % (suma = 100.0 %).',
            'Calculamos la razón Insecta : Arachnida = 185 / 45 ≈ 4.11 : 1.'
          ],
          answer: 'Insecta 74.0 %, Arachnida 18.0 %, Diplopoda 6.0 %, Crustacea 2.0 %; razón 4.11 : 1'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En un macrotúnel de tomate en Sacatepéquez las hojas muestran punteado clorótico amarillento y telaraña fina en el envés; tras dos aplicaciones de un piretroide la infestación se duplicó. Diagnostica el organismo causal y explica la corrección técnica.',
          steps: [
            'Al revisar el envés con lupa 20× observamos artrópodos de ~0.5 mm con 4 pares de patas (8 patas) y sin antenas: es arañita roja (Tetranychus urticae, clase Arachnida).',
            'El piretroide es un insecticida neurotóxico con escasa eficacia sobre ácaros adultos/huevos, pero aniquiló a los ácaros depredadores (Phytoseiidae) y chinches benéficas.',
            'Sin enemigos naturales y con microclima cálido y seco dentro del macrotúnel, la población de T. urticae explotó (brote secundario).',
            'Corrección: suspender piretroides, mejorar humedad relativa/riego, usar acaricida específico rotado (o azufre/aceite agrícola según temperatura) y conservar depredadores.'
          ],
          answer: 'Diagnóstico: Tetranychus urticae (Arachnida); suspender insecticida no acaricida y cambiar a manejo acaricida específico y control biológico'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Llamar "insectos" a los ácaros fitófagos (Tetranychus urticae, Polyphagotarsonemus latus) y aplicar insecticidas de amplio espectro.',
          correction: 'Los ácaros pertenecen a Arachnida (8 patas en adultos, 0 antenas); los insecticidas comunes no los eliminan y suelen agravar la infestación al matar depredadores.'
        },
        {
          mistake: 'Asumir que todo insecto observado sobre un cultivo es plaga y ordenar fumigaciones inmediatas sin identificarlo.',
          correction: 'Más del 99 % de los insectos son benéficos o neutros; primero identifica el espécimen y verifica si está causando daño económico.'
        }
      ],
      agronomyConnection:
        'Sienta la base taxonómica y ecológica para Ecología General, Microbiología Agrícola y Manejo Integrado de Plagas (MIP).',
      masteryChecklist: [
        'Separo en campo con lupa la clase Insecta de Arachnida, Myriapoda y Crustacea sin cometer errores de diagnóstico.',
        'Explico la estructura de la cutícula quitinosa (epicutícula cerosa, exocutícula y endocutícula) y los factores del éxito de los insectos.',
        'Clasifico los gremios ecológicos de artrópodos en agroecosistemas de Guatemala y calculo proporciones taxonómicas de muestreo.'
      ],
      practiceChecks: [
        {
          id: 'ent-m1-c1',
          question: 'Al inspeccionar con lupa 20× el envés de hojas de tomate con telaraña fina, encuentras organismos adultos de 0.5 mm con 4 pares de patas, 2 regiones corporales y sin antenas. ¿A qué clase pertenecen y qué implica para su manejo?',
          options: [
            'Clase Insecta (orden Hemiptera); se controlan con Bacillus thuringiensis',
            'Clase Diplopoda (Myriapoda); requieren cebos molusquicidas al suelo',
            'Clase Arachnida (ácaros como Tetranychus urticae); los insecticidas comunes no los controlan y exigen manejo acaricida específico',
            'Clase Crustacea (Isopoda); se eliminan reduciendo la luz solar en el invernadero'
          ],
          correctIndex: 2,
          explanation: 'Cuatro pares de patas (8 patas) y ausencia de antenas son diagnósticos de Arachnida; aplicar insecticidas convencionales suele agravar el brote de ácaros.'
        },
        {
          id: 'ent-m1-c2',
          question: '¿Qué combinación de componentes confiere al exoesqueleto de los insectos su resistencia mecánica e impermeabilidad frente a la desecación en climas secos?',
          options: [
            'Polímero de quitina unido a proteínas esclerotizadas en la procutícula, recubierto por una epicutícula externa rica en ceras hidrofóbicas',
            'Microfibrillas de celulosa impregnadas de lignina y cubiertas por mucigel radicular',
            'Placas de carbonato de calcio sin capas lipídicas externas',
            'Fibras de colágeno vivo capaces de expandirse indefinidamente sin realizar mudas'
          ],
          correctIndex: 0,
          explanation: 'El tegumento combina quitina + proteínas esclerotizadas (resistencia) y una epicutícula cerosa hidrofóbica que reduce la pérdida de agua.'
        }
      ]
    },
    {
      id: 'ent-m2',
      number: 2,
      level: 'Introducción',
      readingTime: '22 min',
      accentHue: '#6e491d',
      title: 'Morfología Externa: Tagmosis, Apéndices y los 4 Aparatos Bucales Agrícolas',
      subtitle: 'Cómo la anatomía de cabeza, tórax, patas, alas y piezas bucales delata el tipo de daño en el cultivo.',
      objectives: [
        'Describir la organización de los tres tagmas (cabeza, tórax y abdomen) y las modificaciones funcionales de antenas, patas y alas.',
        'Distinguir los cuatro aparatos bucales agrícolas fundamentales (masticador, picador-chupador, raspador-chupador y chupador en sifón/lamedor) vinculándolos con sus síntomas en campo.',
        'Cuantificar el porcentaje de defoliación foliar y seleccionar tácticas de manejo compatibles con la mecánica de alimentación del insecto.'
      ],
      fieldHook:
        'En una parcela de frijol en Jutiapa conviven perforaciones redondas en hojas (tortuguilla Diabrotica balteata), encrespamiento clorótico por succión de savia (mosca blanca Bemisia tabaci) y cicatrices plateadas en flores (trips Frankliniella). Leer el aparato bucal te dice de inmediato qué plaga actúa y qué herramienta de control funciona.',
      keyTerms: [
        { term: 'Tagmosis', definition: 'Fusión especializada de segmentos corporales del insecto en tres regiones funcionales: cabeza (sensorial y alimenticia), tórax (locomotora) y abdomen (visceral y reproductiva).' },
        { term: 'Élitros y Hemiélitros', definition: 'Modificaciones del primer par de alas: élitros totalmente endurecidos y coriáceos en Coleoptera; hemiélitros mitad endurecidos en la base y mitad membranosos en el ápice en Hemiptera Heteroptera.' },
        { term: 'Estiletes Bucales', definition: 'Mandíbulas y maxilas modificadas en cuatro agujas perforantes alojadas dentro del rostro labial de Hemiptera, con canal alimenticio para succionar savia y canal salival para inyectar enzimas o virus.' },
        { term: 'Halterios (Balancines)', definition: 'Segundo par de alas reducido a pequeños órganos en forma de maza en el orden Diptera que vibran como giroscopios estabilizando el vuelo.' }
      ],
      sections: [
        {
          heading: '1. Cabeza, tórax y abdomen: mapa funcional de antenas, patas y alas',
          paragraphs: [
            'La CABEZA concentra ojos compuestos (formados por cientos de omatidios), ocelos simples, piezas bucales y un par de antenas divididas en escapo, pedicelo y flagelo. La forma antenal es clave taxonómica: antenas geniculadas (acodadas) en hormigas y picudos, lameladas (en abanico) en ronrones (Scarabaeidae) y plumosas en machos de polillas y mosquitos que detectan feromonas a distancia.',
            'El TÓRAX se divide en tres segmentos —protórax, mesotórax y metatórax— cada uno con un par de patas articuladas en seis artejos (coxa, trocánter, fémur, tibia, tarso y pretarso con uñas). Las patas se adaptan a funciones específicas: caminadora (cucarachas/chinches), saltadora con fémur engrosado (saltamontes), cavadora (grillo topo), raptora (mantis) y colectora con corbícula para polen (abejas). En mesotórax y metatórax se insertan las alas, cuya modificación separa órdenes completos: élitros (Coleoptera), hemiélitros (chinches), tegminas apergaminadas (Orthoptera), alas cubiertas de escamas (Lepidoptera), alas fimbriadas con flecos (Thysanoptera) y 1 par membranoso + halterios (Diptera). El ABDOMEN aloja espiráculos respiratorios, órganos internos, cercos y el ovipositor.'
          ]
        },
        {
          heading: '2. Los 4 aparatos bucales agrícolas y su firma de daño en campo',
          paragraphs: [
            'Reconocer el aparato bucal convierte síntomas de campo en diagnósticos inmediatos: 1) MASTICADOR (labro, mandíbulas fuertes dentadas, maxilas y labio): corta, rasga y tritura tejidos sólidos, dejando ventanas foliares, defoliación, tallos seccionados o galerías en frutos y raíces (larvas de Lepidoptera, Coleoptera adultos/larvas y Orthoptera). 2) PICADOR-CHUPADOR (cuatro estiletes perforantes en vaina labial): perfora células o vasos del floema/xilema sin dejar huecos visibles, produciendo clorosis, encrespamiento, excreción de mielecilla (fumagina) y transmisión de virus o bacterias vasculares (Hemiptera: Bemisia tabaci, Dalbulus maidis, áfidos y chinches).',
            '3) RASPADOR-CHUPADOR ASIMÉTRICO (cono bucal con una sola mandíbula izquierda funcional y dos estiletes maxilares): raspa y perfora células epidérmicas superficiales vaciando su contenido, lo que llena la célula de aire y produce manchas plateadas o bronceadas en hojas y "roña" cicatrizada en frutos de aguacate, chile y arveja china (Thysanoptera). 4) CHUPADOR EN SIFÓN / LAMEDOR-ESPONJOSO: la espiritrompa enrollada de mariposas y polillas adultas (Lepidoptera) succiona néctar sin dañar hojas; las abejas (Apis) poseen aparato masticador-lamedor para moldear cera y lamer néctar; y las moscas adultas (Ceratitis, mosca doméstica) emplean un labelo esponjoso para líquidos superficiales.'
          ],
          highlight: 'Principio clave de control: El aparato bucal dicta la vía de entrada del tratamiento: un bioinsecticida estrictamente de ingestión superficial como Bacillus thuringiensis controla larvas masticadoras, pero fracasa por completo contra chupadores de floema como Bemisia tabaci.'
        },
        {
          heading: '3. Lectura morfológica aplicada a la evaluación de daño foliar',
          paragraphs: [
            'En campo los insectos a menudo son nocturnos o huyen al acercarnos, pero su aparato bucal y biología dejan rastros inconfundibles llamados SIGNOS y SÍNTOMAS: perforaciones irregulares con excremento granular húmedo (aserrín) dentro del cogollo señalan larvas masticadoras de Spodoptera; hojas pegajosas cubiertas de hollín negro (fumagina) delatan Hemiptera chupadores de floema; cicatrices suberizadas en brotes y pétalos apuntan a trips.',
            'Cuantificar el porcentaje de área foliar consumida (defoliación %) sobre una muestra representativa de hojas permite decidir objetivamente si el cultivo tolera el daño (muchos cultivos compensan 15 %–20 % de defoliación en etapa vegetativa) o si requiere intervención inmediata.'
          ]
        }
      ],
      referenceTable: {
        title: 'Los 4 aparatos bucales agrícolas clave, órdenes y síntomas en campo',
        headers: ['Aparato bucal', 'Estructura diagnóstica', 'Órdenes y ejemplos', 'Síntoma típico en cultivo'],
        rows: [
          ['Masticador', 'Mandíbulas fuertes dentadas + maxilas', 'Larvas Lepidoptera, Coleoptera, Orthoptera (cogollero, gallina ciega)', 'Defoliación, ventanas foliares, cortes de cuello, galerías en fruto y raíz'],
          ['Picador-chupador', '4 estiletes perforantes dentro del rostro labial', 'Hemiptera (Bemisia tabaci, Dalbulus maidis, áfidos, chinches)', 'Clorosis, enrollamiento, mielecilla con fumagina, transmisión de virus'],
          ['Raspador-chupador asimétrico', 'Cono bucal con mandíbula izquierda + 2 estiletes maxilares', 'Thysanoptera (Frankliniella occidentalis, Thrips tabaci)', 'Plateado o bronceado foliar, roña en aguacate y chile, tospovirus'],
          ['Chupador en sifón / Lamedor-esponjoso', 'Espiritrompa (galeas), glosa lamedora o labelo esponjoso', 'Adultos Lepidoptera, Apis mellifera, Diptera adultos', 'Sin defoliación directa (polinización; oviposición origina larvas dañinas)']
        ]
      },
      formulas: [
        { label: 'Porcentaje de defoliación foliar', expression: 'Defoliación (%) = (Área foliar consumida ÷ Área foliar total) × 100', note: 'Evalúa pérdida de superficie fotosintética activa por insectos masticadores.' },
        { label: 'Índice de severidad ponderada (escala visual)', expression: 'Severidad (%) = [Σ(n_i × v_i) ÷ (N × V_max)] × 100', note: 'Integra frecuencias de plantas (n_i) en cada grado de daño (v_i) respecto al grado máximo de la escala (V_max).' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'En una parcela de frijol en Jutiapa observas dos insectos adultos: el Insecto 1 presenta primer par de alas totalmente rígido que se une en línea recta sobre el dorso (élitros) junto a hojas con agujeros redondos; el Insecto 2 muestra alas anteriores mitad coriáceas y mitad membranosas (hemiélitros) sobre vainas con manchas hundidas sin huecos. Identifica orden y aparato bucal de ambos.',
          steps: [
            'Insecto 1: la presencia de élitros totalmente endurecidos identifica el orden Coleoptera (por ejemplo, tortuguilla Diabrotica balteata).',
            'Los agujeros redondos confirman su aparato bucal MASTICADOR.',
            'Insecto 2: los hemiélitros identifican el orden Hemiptera (suborden Heteroptera, chinches verdaderas).',
            'Las manchas hundidas sin remoción de tejido confirman su aparato bucal PICADOR-CHUPADOR con estiletes.'
          ],
          answer: 'Insecto 1 = Coleoptera masticador; Insecto 2 = Hemiptera (Heteroptera) picador-chupador'
        },
        {
          level: 'Intermedio',
          problem: 'Al evaluar defoliación en maíz etapa V6 en Escuintla, una hoja muestreada tiene un área total de 160 cm² y presenta 36 cm² consumidos por larvas de Spodoptera frugiperda. Calcula el porcentaje de defoliación de esa hoja e indica cómo interpretar el dato.',
          steps: [
            'Aplicamos la fórmula: Defoliación (%) = (Área consumida ÷ Área total) × 100.',
            'Sustituimos valores: (36 cm² ÷ 160 cm²) × 100 = 0.225 × 100 = 22.5 %.',
            'Comparamos contra la referencia orientativa vegetativa (~20 %): esta hoja individual supera el 20 %.',
            'Sin embargo, nunca se decide con una sola hoja: debe promediarse sobre 25 a 50 plantas distribuidas en el lote verificando presencia de larva viva.'
          ],
          answer: '22.5 % de defoliación en la hoja muestra (verificar promedio en 25–50 plantas antes de decidir control)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un productor de chile pimiento bajo invernadero en Sacatepéquez aplicó Bacillus thuringiensis (Bt) para controlar brotes simultáneos de mosca blanca (Bemisia tabaci) y trips (Frankliniella occidentalis), pero a los 5 días no hubo reducción poblacional. Explica la causa morfológica exacta y la solución.',
          steps: [
            'Bt actúa exclusivamente por ingestión de cristales proteicos depositados sobre la superficie foliar que deben llegar al intestino alcalino de larvas masticadoras (especialmente Lepidoptera).',
            'Bemisia tabaci posee aparato picador-chupador que inserta sus estiletes directo al floema atravesando la superficie sin ingerir el Bt superficial.',
            'Frankliniella occidentalis posee aparato raspador-chupador asimétrico que succiona jugos subepidérmicos y carece de receptores específicos para toxinas Cry de Bt kurstaki.',
            'Solución: reservar Bt para orugas masticadoras y manejar mosca blanca y trips con mallas antiáfidos, trampas amarillas/azules, jabón potásico/aceite mineral, hongos entomopatógenos (Beauveria) o moléculas selectivas rotadas.'
          ],
          answer: 'Falla esperada por incompatibilidad del aparato bucal (chupadores/raspadores no ingieren Bt superficial); migrar a tácticas específicas para Hemiptera y Thysanoptera'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Pensar que las mariposas o polillas adultas mastican hojas y causan defoliación en los cultivos.',
          correction: 'Los adultos de Lepidoptera poseen aparato chupador en sifón (espiritrompa) y solo beben néctar o líquidos; la etapa masticadora que defolia es la LARVA.'
        },
        {
          mistake: 'Confundir élitros de escarabajos (Coleoptera) con hemiélitros de chinches (Hemiptera) o tegminas de saltamontes (Orthoptera).',
          correction: 'Élitros son totalmente duros sin venación visible; hemiélitros son duros en la base y membranosos en la punta; tegminas son flexibles, apergaminadas y conservan venación.'
        }
      ],
      agronomyConnection:
        'Se articula directamente con Anatomía y Morfología Vegetal, Botánica Sistemática, Producción Agrícola II (Hortalizas) y Fitopatología I.',
      masteryChecklist: [
        'Identifico los tres tagmas, los artejos de la pata y las modificaciones clave de antenas y alas para separar órdenes agrícolas.',
        'Vinculo los 4 aparatos bucales agrícolas con su firma de daño en campo y con la vía de acción de las tácticas de control.',
        'Calculo porcentajes de defoliación foliar y evito errores de selección de productos incompatibles con la alimentación de la plaga.'
      ],
      practiceChecks: [
        {
          id: 'ent-m2-c1',
          question: 'En flores y frutos tiernos de chile y aguacate aparecen manchas plateadas, bronceado superficial y cicatrices suberizadas ("roña") causadas por insectos de 1.5 mm con alas estrechas bordeadas de flecos. ¿Qué aparato bucal y orden producen este daño?',
          options: [
            'Aparato masticador típico de Coleoptera (Scarabaeidae)',
            'Aparato chupador en sifón (espiritrompa) de Lepidoptera adultos',
            'Aparato esponjoso labelar de Diptera (Tephritidae)',
            'Aparato raspador-chupador asimétrico característico del orden Thysanoptera (trips)'
          ],
          correctIndex: 3,
          explanation: 'Los trips (Thysanoptera) poseen alas fimbriadas y un cono bucal raspador-chupador asimétrico que vacía células epidérmicas generando aspecto plateado y roña.'
        },
        {
          id: 'ent-m2-c2',
          question: '¿Qué combinación correcta relaciona una modificación alar con su orden y explica por qué Bacillus thuringiensis (Bt) superficial no controla a los insectos picadores-chupadores?',
          options: [
            'Halterios pertenecen a Coleoptera; Bt falla porque evapora la savia antes de ser ingerida',
            'Élitros pertenecen a Coleoptera, hemiélitros a Hemiptera y halterios a Diptera; Bt falla en chupadores porque sus estiletes atraviesan la epidermis hacia el floema sin ingerir la toxina superficial',
            'Élitros pertenecen a Diptera y halterios a Lepidoptera; Bt falla porque solo mata arañas',
            'Hemiélitros pertenecen a Hymenoptera; Bt no actúa porque los chupadores carecen de intestino'
          ],
          correctIndex: 1,
          explanation: 'Élitros (Coleoptera), hemiélitros (Hemiptera) y halterios (Diptera) son diagnósticos; además, los estiletes de Hemiptera evitan el depósito superficial de Bt.'
        }
      ]
    },
    {
      id: 'ent-m3',
      number: 3,
      level: 'Fundamentos',
      readingTime: '22 min',
      accentHue: '#1c5d66',
      title: 'Anatomía Interna, Fisiología y Blancos de Acción de los Insecticidas',
      subtitle: 'Cómo funcionan la digestión, hemolinfa, tráqueas, sistema nervioso y hormonas de muda detrás del control selectivo.',
      objectives: [
        'Describir la estructura y función de los sistemas digestivo, circulatorio abierto, respiratorio traqueal y excretor (túbulos de Malpighi) del insecto.',
        'Relacionar los principales sitios sinápticos y neuromusculares del sistema nervioso del insecto con los grupos de modo de acción IRAC.',
        'Explicar el control endocrino de la muda (ecdisona y hormona juvenil) como fundamento de los reguladores de crecimiento (IGR) y calcular eficacia corregida con la fórmula de Abbott.'
      ],
      fieldHook:
        'En cultivos de brócoli y repollo en Patzún (Chimaltenango), entender por qué Bacillus thuringiensis exige pH alcalino en el intestino medio, por qué un aceite agrícola bloquea los espiráculos y cómo la hormona juvenil regula la muda permite elegir herramientas selectivas con base fisiológica real.',
      keyTerms: [
        { term: 'Mesenterón', definition: 'Intestino medio de origen endodérmico, desprovisto de cutícula y revestido por membrana peritrófica, donde ocurren digestión enzimática, absorción y activación de toxinas Cry de Bacillus thuringiensis.' },
        { term: 'Sistema Traqueal', definition: 'Red ramificada de tubos quitinosos (tráqueas reforzadas con tenidios y traqueolas) abiertos por espiráculos laterales que llevan O₂ directamente a cada célula sin usar hemoglobina.' },
        { term: 'Túbulos de Malpighi', definition: 'Órganos excretores tubulares que filtran desechos nitrogenados desde la hemolinfa y los precipitan como ácido úrico sólido para maximizar el ahorro de agua.' },
        { term: 'Ecdisona y Hormona Juvenil (HJ)', definition: 'Hormonas maestras de la muda: la ecdisona (glándula protorácica) dispara cada ecdisis, mientras el nivel de HJ (corpora allata) decide si el insecto muda a otra larva, a pupa o a adulto.' }
      ],
      sections: [
        {
          heading: '1. Digestión, circulación abierta, respiración traqueal y excreción',
          paragraphs: [
            'El tubo digestivo del insecto consta de tres tramos: estomodeo (intestino anterior revestido de cutícula, con buche y molleja), MESENTERÓN (intestino medio sin cutícula, protegido por membrana peritrófica, sede de la digestión química y absorción) y proctodeo (intestino posterior que reabsorbe agua en las papilas rectales). En larvas de Lepidoptera el mesenterón presenta pH fuertemente alcalino (9 a 11), indispensable para solubilizar y activar las protoxinas Cry de Bacillus thuringiensis (IRAC 11A) que perforan el epitelio intestinal sin afectar mamíferos cuyo estómago es ácido.',
            'El sistema circulatorio es ABIERTO: un vaso dorsal bombea la HEMOLINFA por el hemocele transportando nutrientes, hormonas y células inmunes (hemocitos), pero en insectos terrestres NO transporta oxígeno. El intercambio gaseoso depende del SISTEMA TRAQUEAL: el aire ingresa por válvulas laterales (espiráculos) y difunde por tráqueas y traqueolas directo a las mitocondrias; por ello, aceites agrícolas y jabones potásicos bien asperjados bloquean físicamente los espiráculos provocando asfixia. Los TÚBULOS DE MALPIGHI excretan ácido úrico casi seco, conservando agua incluso en ambientes áridos como Zacapa.'
          ]
        },
        {
          heading: '2. Sistema nervioso y blancos toxicológicos IRAC',
          paragraphs: [
            'El sistema nervioso se compone de un cerebro dorsal y un cordón nervioso ventral con ganglios segmentarios. Como los insectos emplean acetilcolina en sus sinapsis centrales y canales iónicos específicos en axones y músculos, la mayoría de los insecticidas modernos se clasifican internacionalmente según su sitio fisiológico exacto bajo el código IRAC (Insecticide Resistance Action Committee).',
            'Los grupos clave que todo agrónomo debe reconocer son: inhibidores de la acetilcolinesterasa (carbamatos IRAC 1A y organofosforados IRAC 1B), moduladores de canales de Na⁺ axonales (piretroides IRAC 3A), moduladores competitivos del receptor nicotínico nAChR (neonicotinoides IRAC 4A), moduladores alostéricos del nAChR (espinosinas IRAC 5 como spinosad y spinetoram), bloqueadores/activadores de canales de Cl⁻ (IRAC 2 y avermectinas IRAC 6) y moduladores de receptores de rianodina RyR musculares que liberan Ca²⁺ descontroladamente (diamidas IRAC 28 como clorantraniliprol, de altísima selectividad para mamíferos).'
          ]
        },
        {
          heading: '3. Sistema endocrino, muda (ecdisis) y reguladores de crecimiento (IGR)',
          paragraphs: [
            'Para crecer dentro de un exoesqueleto rígido, el cerebro libera hormona protoracicotrópica (PTTH) que estimula a la glándula protorácica a secretar ECDISONA. Esta hormona desencadena la apólisis (separación de la cutícula vieja), la digestión enzimática de la endocutícula antigua, la deposición de la nueva cutícula y el desprendimiento final (ecdisis). Sin embargo, el destino de cada muda lo determina la concentración de HORMONA JUVENIL (HJ), producida por los corpora allata.',
            'Sobre este eje hormonal operan los Reguladores de Crecimiento de Insectos (IGR): los inhibidores de la síntesis de quitina (IRAC 15, benzoilureas como novalurón o lufenurón) impiden formar la nueva cutícula haciendo que la larva muera al intentar mudar; los miméticos de HJ (IRAC 7, piriproxifén) bloquean la metamorfosis normal; y los agonistas de ecdisona (IRAC 18) inducen mudas prematuras letales. Como actúan durante la muda, los IGR NO producen derribo instantáneo a las pocas horas y deben evaluarse a los 3–5 días.'
          ],
          highlight: 'Clave endocrina: Alta Hormona Juvenil + Ecdisona mantiene la fase larval (larva → larva); la caída de HJ permite la transición a pupa y adulto. Interrumpir esta señal o bloquear la síntesis de quitina (IGR) ofrece elevada selectividad y mínima toxicidad en mamíferos.'
        }
      ],
      referenceTable: {
        title: 'Sistemas fisiológicos del insecto y su aplicación directa en sanidad vegetal',
        headers: ['Sistema fisiológico', 'Órgano o blanco clave', 'Función vital', 'Aplicación en control de plagas (IRAC)'],
        rows: [
          ['Digestivo (mesenterón)', 'Epitelio intestinal y pH alcalino (9–11)', 'Digestión enzimática y absorción', 'Toxinas Cry de Bacillus thuringiensis (IRAC 11A)'],
          ['Respiratorio traqueal', 'Espiráculos, tráqueas y traqueolas', 'Difusión directa de O₂ hacia células', 'Aceites agrícolas y jabones potásicos (obstrucción física)'],
          ['Nervioso (axón y sinapsis)', 'Canales Na⁺, AChE, nAChR y canales Cl⁻', 'Impulso nervioso y transmisión sináptica', 'IRAC 1A/1B, 3A, 4A, 5 y 6 (rotación obligatoria por grupo)'],
          ['Muscular', 'Receptores de rianodina (RyR)', 'Liberación controlada de Ca²⁺ muscular', 'Diamidas (IRAC 28: clorantraniliprol, alta selectividad)'],
          ['Endocrino y cutícula', 'Ecdisona, Hormona Juvenil y quitina sintasa', 'Muda (ecdisis) y metamorfosis', 'IGR: IRAC 7, IRAC 15 (benzoilureas) e IRAC 18']
        ]
      },
      formulas: [
        { label: 'Mortalidad corregida de Abbott (%)', expression: '%M_corr = [(%M_trat − %M_test) ÷ (100 − %M_test)] × 100', note: 'Descuenta la mortalidad natural del testigo (%M_test) para obtener la eficacia real de un tratamiento (%M_trat).' },
        { label: 'Mortalidad bruta (%)', expression: '%M_bruta = (Individuos muertos ÷ Total evaluados) × 100', note: 'Se calcula por separado para el lote tratado y para el grupo testigo sin aplicación.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Explica por qué un aceite agrícola emulsionable al 1 % y una suspensión de Bacillus thuringiensis (Bt) controlan plagas por rutas fisiológicas completamente distintas en un cultivo de repollo.',
          steps: [
            'El aceite agrícola cubre el cuerpo del insecto y tapona físicamente los espiráculos del sistema traqueal, bloqueando la difusión directa de O₂ (acción de contacto y asfixia).',
            'Bacillus thuringiensis (IRAC 11A) no asfixia ni actúa por contacto cuticular: debe ser ingerido con el tejido foliar por larvas masticadoras como Plutella xylostella.',
            'En el mesenterón alcalino (pH >9) de la larva, las proteínas Cry se solubilizan, se unen a receptores específicos del epitelio intestinal y abren poros que destruyen el intestino.',
            'Combinar criterios fisiológicos permite rotar mecanismos sin generar resistencia cruzada.'
          ],
          answer: 'Aceite agrícola = obstrucción física del sistema traqueal (espiráculos); Bt = lisis del mesenterón alcalino tras ingestión'
        },
        {
          level: 'Intermedio',
          problem: 'En un bioensayo con un regulador de crecimiento inhibidor de quitina (IRAC 15) sobre 100 larvas de Spodoptera frugiperda por tratamiento, a los 4 días mueren 82 larvas en el tratamiento (%M_trat = 82 %) y 10 larvas mueren naturalmente en el testigo (%M_test = 10 %). Calcula la eficacia real corregida mediante la fórmula de Abbott.',
          steps: [
            'Escribimos la fórmula de Abbott: %M_corr = [(%M_trat − %M_test) ÷ (100 − %M_test)] × 100.',
            'Restamos la mortalidad del testigo en el numerador: 82 − 10 = 72.',
            'Calculamos la supervivencia real del testigo en el denominador: 100 − 10 = 90.',
            'Dividimos y multiplicamos por 100: (72 ÷ 90) × 100 = 0.80 × 100 = 80.0 % de eficacia corregida.'
          ],
          answer: '80.0 % de mortalidad corregida de Abbott'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En Patzún (Chimaltenango), un productor de brócoli reporta que los piretroides (IRAC 3A) ya no controlan a la palomilla dorso de diamante (Plutella xylostella). Propón un cambio de blanco fisiológico y explica cuándo aplicar y cuándo evaluar un IGR (IRAC 15).',
          steps: [
            'La pérdida de eficacia de piretroides indica resistencia en los canales de Na⁺ (IRAC 3A), por lo que cambiar a otro piretroide fallará por resistencia cruzada.',
            'Debemos rotar hacia un blanco fisiológico totalmente distinto: por ejemplo, diamidas en receptores musculares RyR (IRAC 28), Bt en mesenterón (IRAC 11A) o inhibidores de quitina (IRAC 15).',
            'Si se selecciona un IGR (IRAC 15), debe aplicarse en estadios larvales tempranos (L1–L2) que aún realizarán varias mudas antes de dañar la cabeza del brócoli.',
            'La evaluación de mortalidad debe hacerse a los 3–4 días post-aplicación (al momento de la muda), nunca a las 6 horas.'
          ],
          answer: 'Migrar de IRAC 3A hacia blancos distintos (IRAC 11A, 15 o 28); aplicar IGR en L1–L2 y evaluar mortalidad tras la muda (3–4 días)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Creer que la hemolinfa transporta el oxígeno en los insectos terrestres igual que la sangre con hemoglobina en mamíferos.',
          correction: 'La hemolinfa transporta nutrientes, hormonas y hemocitos, pero el oxígeno difunde directamente hasta las células a través del sistema traqueal.'
        },
        {
          mistake: 'Evaluar un regulador de crecimiento (IGR) a las 6 horas de aplicado y declararlo "ineficaz" al ver larvas todavía vivas.',
          correction: 'Los IGR interrumpen la formación de cutícula o la señal hormonal durante la siguiente muda (ecdisis), por lo que su efecto letal se manifiesta entre 2 y 5 días después.'
        }
      ],
      agronomyConnection:
        'Conecta estrechamente con Bioquímica, Fisiología Vegetal, Mecanización Agrícola y Sistemas de Gestión de la Calidad Agroindustrial.',
      masteryChecklist: [
        'Explico cómo operan el mesenterón, la hemolinfa, el sistema traqueal y los túbulos de Malpighi en la fisiología del insecto.',
        'Relaciono los códigos IRAC clave con sus sitios de acción nerviosos, musculares, digestivos y endocrinos (ecdisona y HJ).',
        'Aplico correctamente la fórmula de Abbott para calcular eficacia real descontando la mortalidad natural del testigo.'
      ],
      practiceChecks: [
        {
          id: 'ent-m3-c1',
          question: '¿Cómo llega el oxígeno atmosférico hasta los músculos de vuelo y órganos internos de un insecto terrestre como un escarabajo o una langosta?',
          options: [
            'Por difusión directa a través de espiráculos laterales, tráqueas y traqueolas del sistema traqueal sin depender de hemoglobina en la hemolinfa',
            'Unido a hemoglobina dentro de glóbulos rojos bombeados por arterias cerradas',
            'Absorbido a través de los túbulos de Malpighi y almacenado en el mesenterón',
            'Transportado exclusivamente por las alas anteriores desde las antenas hacia el abdomen'
          ],
          correctIndex: 0,
          explanation: 'El sistema traqueal conduce el O₂ directamente desde los espiráculos hasta las células; la hemolinfa en insectos terrestres no cumple transporte respiratorio.'
        },
        {
          id: 'ent-m3-c2',
          question: 'En una prueba de campo sobre larvas de Plutella xylostella, el lote tratado con un IGR (IRAC 15) registra 76 % de mortalidad bruta y el testigo sin tratar registra 20 % de mortalidad natural. ¿Cuál es la eficacia corregida de Abbott?',
          options: [
            '56.0 %',
            '96.0 %',
            '70.0 %',
            '80.0 %'
          ],
          correctIndex: 2,
          explanation: 'Aplicando Abbott: [(76 − 20) ÷ (100 − 20)] × 100 = (56 ÷ 80) × 100 = 70.0 %.'
        }
      ]
    },
    {
      id: 'ent-m4',
      number: 4,
      level: 'Intermedio',
      readingTime: '24 min',
      accentHue: '#73342a',
      title: 'Metamorfosis, Tipos de Larvas y Pupas, y Ecología Térmica (Grados-Día)',
      subtitle: 'Cómo predecir brotes con grados-día y atacar cada plaga en su estadio más vulnerable.',
      objectives: [
        'Diferenciar la metamorfosis ametábola, hemimetábola/paurometábola y holometábola, reconociendo sus implicaciones sobre la ventana óptima de control.',
        'Clasificar los principales tipos morfológicos de larvas (eruciforme, escarabeiforme, vermiforme, elateriforme y campodeiforme) y pupas (obtecta, exarata y coarctata).',
        'Calcular grados-día diarios, duración del desarrollo y número de generaciones por ciclo agrícola en distintos pisos altitudinales de Guatemala.'
      ],
      fieldHook:
        'El mismo gusano cogollero que completa una generación en unos 35 días bajo el calor de Zacapa o Escuintla tarda más del doble en el clima frío de Quetzaltenango. Predecir ese reloj térmico mediante grados-día permite intervenir justo antes de que las larvas perforen el cogollo del maíz o la almendra del café.',
      keyTerms: [
        { term: 'Metamorfosis Hemimetábola', definition: 'Desarrollo incompleto o paurometábolo (Huevo → Ninfa → Adulto) sin fase de pupa; las ninfas comparten hábitat y aparato bucal con el adulto y desarrollan esbozos alares externos.' },
        { term: 'Metamorfosis Holometábola', definition: 'Desarrollo completo en cuatro estadios (Huevo → Larva → Pupa → Adulto) donde la larva difiere radicalmente del adulto en forma, dieta y aparato bucal.' },
        { term: 'Ínstar y Estadio', definition: 'El estadio designa cada etapa biológica (huevo, larva, pupa, adulto), mientras el ínstar es la forma que adopta el insecto entre dos mudas sucesivas (por ejemplo, L1 a L6).' },
        { term: 'Grados-Día (GD)', definition: 'Calor fisiológico acumulado por encima de la temperatura umbral inferior (T_b) de un insecto ectotermo que gobierna la velocidad de su ciclo biológico.' }
      ],
      sections: [
        {
          heading: '1. Ametábola, hemimetábola vs. holometábola y ventanas de control',
          paragraphs: [
            'Los insectos experimentan tres patrones principales de desarrollo postembrionario: 1) AMETÁBOLA (sin metamorfosis, en órdenes primitivos ápteros como pececillos de plata Zygentoma, sin relevancia agrícola mayor); 2) HEMIMETÁBOLA o PAUROMETÁBOLA (incompleta: Huevo → Ninfa → Adulto, sin pupa), propia de Hemiptera (mosca blanca, áfidos, chicharritas, chinches) y Orthoptera (saltamontes). Como ninfas y adultos comparten el mismo aparato bucal y planta hospedera, ambos causan daño simultáneo (nota académica: Thysanoptera presenta una metamorfosis intermedia o remetábola con estadios quiescentes llamados prepupa y pupa).',
            '3) HOLOMETÁBOLA (completa: Huevo → Larva → Pupa → Adulto), característica de los cuatro órdenes más diversos: Lepidoptera, Coleoptera, Diptera e Hymenoptera (además de Neuroptera). Durante la fase inmóvil de PUPA ocurren la histólisis de tejidos larvales y la histogénesis del adulto. Esta separación ecológica define la ventana crítica de control: en plagas barrenadoras (cogollero, broca del café, picudo del frijol, mosca de la fruta), las pupas en el suelo o las larvas grandes dentro del fruto están protegidas, por lo que la intervención debe apuntar a huevo y primeros ínstares larvales (L1–L2).'
          ],
          highlight: 'Regla crítica de campo: En plagas holometábolas barrenadoras (cogollero, broca del café, picudo del frijol y mosca de la fruta), el éxito del control se decide en huevo y primeros ínstares (L1–L2): una vez que la larva penetra el grano o la pulpa queda resguardada.'
        },
        {
          heading: '2. Catálogo práctico de larvas y pupas de importancia agrícola',
          paragraphs: [
            'En campo muchas veces encontramos únicamente la fase inmadura; clasificar su morfología revela el orden y si se trata de plaga o aliado. Las cinco larvas clave son: 1) ERUCIFORME (oruga cilíndrica con 3 pares de patas torácicas + pseudopatas abdominales con ganchillos, típica de Lepidoptera); 2) ESCARABEIFORME (cuerpo blando curvado en "C", cabeza esclerotizada y 3 pares de patas torácicas sin pseudopatas, típica de gallina ciega Phyllophaga spp.); 3) VERMIFORME o ÁPODA (sin patas; sin cabeza diferenciada en Diptera como Ceratitis y Liriomyza, o con cápsula cefálica en gorgojos y picudos Curculionidae/Brentidae); 4) ELATERIFORME (cuerpo alargado, cilíndrico y duro como el gusano alambre Elateridae); y 5) CAMPODEIFORME (aplanada, ágil, patas largas y mandíbulas hacia adelante, típica de larvas DEPREDADORAS benéficas como crisopas y mariquitas).',
            'Respecto a las pupas existen tres tipos diagnósticos: OBTECTA (patas y alas estrechamente adheridas al cuerpo formando una crisálida, típica de Lepidoptera), EXARATA (apéndices libres y visibles externamente, típica de Coleoptera, Hymenoptera y Neuroptera) y COARCTATA (pupa exarata encerrada dentro de un pupario en forma de barril hecho de la última exuvia larval, típica de moscas superiores Diptera Cyclorrhapha).'
          ]
        },
        {
          heading: '3. Ecología térmica y modelo de Grados-Día en los pisos altitudinales de Guatemala',
          paragraphs: [
            'Al ser organismos ectotermos (su temperatura corporal sigue al ambiente), los insectos no se rigen por días calendario sino por tiempo fisiológico acumulado llamado GRADOS-DÍA (GD o unidades calor, °C·día). Cada especie requiere acumular una constante térmica fija (K) por encima de su temperatura base inferior (T_b) para completar un estadio o una generación completa; por debajo de T_b el desarrollo se detiene (GD_diario = 0, nunca negativo), y por encima del umbral superior (T_sup) el desarrollo se frena por estrés térmico.',
            'En un país montañoso como Guatemala, este modelo explica por qué un cultivo sembrado en Costa Sur (28 °C promedio) sufre entre 3 y 4 veces más generaciones de plagas por ciclo agrícola que el mismo cultivo en el Altiplano Occidental (15 °C), obligando a ajustar la frecuencia de muestreo y la rotación de modos de acción según la altitud.'
          ]
        }
      ],
      referenceTable: {
        title: 'Tipos diagnósticos de larvas y pupas en insectos holometábolos agrícolas',
        headers: ['Tipo morfológico', 'Rasgos diagnósticos', 'Órdenes típicos', 'Ejemplo agrícola en Guatemala'],
        rows: [
          ['Larva eruciforme', 'Cilíndrica, 3 pares patas torácicas + pseudopatas con ganchillos', 'Lepidoptera', 'Spodoptera frugiperda, Plutella xylostella'],
          ['Larva escarabeiforme', 'Cuerpo blando en "C", cabeza dura, 3 pares patas, sin pseudopatas', 'Coleoptera (Scarabaeidae)', 'Phyllophaga spp. (gallina ciega en maíz y papa)'],
          ['Larva vermiforme / ápoda', 'Sin patas; acéfala (Diptera) o con cápsula cefálica (picudos)', 'Diptera y Coleoptera (Curculionidae/Brentidae)', 'Ceratitis capitata, Liriomyza spp., Trichapion godmani'],
          ['Larva campodeiforme', 'Cuerpo aplanado, patas largas, muy ágil, mandíbulas prognatas', 'Neuroptera y Coleoptera (Coccinellidae)', 'Larvas depredadoras benéficas de Chrysoperla e Hippodamia'],
          ['Pupa obtecta vs. exarata', 'Apéndices soldados al cuerpo (obtecta) vs. libres (exarata)', 'Lepidoptera (obtecta); Coleoptera/Hymenoptera (exarata)', 'Crisálida de cogollero vs. pupa libre de broca o mariquita'],
          ['Pupa coarctata', 'Pupa encerrada dentro de pupario en barril (última piel larval)', 'Diptera (Cyclorrhapha)', 'Ceratitis capitata, Anastrepha spp., Liriomyza spp.']
        ]
      },
      formulas: [
        { label: 'Grados-Día diarios (GD)', expression: 'GD_diario = máx(0, (T_max + T_min) ÷ 2 − T_b)', note: 'Si la temperatura media es menor o igual a T_b, el aporte térmico del día es 0 (nunca negativo).' },
        { label: 'Días estimados de desarrollo', expression: 'Días = K ÷ (T_media − T_b)', note: 'Donde K es la constante térmica del estadio o generación (°C·día) para T_media > T_b.' },
        { label: 'Generaciones por ciclo agrícola (N_gen)', expression: 'N_gen = GD_ciclo ÷ K_gen', note: 'Permite proyectar presión poblacional y ventanas de rotación IRAC por piso altitudinal.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'En un lote de maíz en Zacapa con T_max = 34 °C y T_min = 20 °C, calcula los grados-día diarios y los días que tarda Spodoptera frugiperda en completar una generación sabiendo que T_b = 12 °C y su constante térmica es K = 525 °C·día.',
          steps: [
            'Calculamos la temperatura media diaria: T_media = (34 + 20) ÷ 2 = 27.0 °C.',
            'Obtenemos los grados-día diarios: GD_diario = 27.0 − 12.0 = 15.0 °C·día.',
            'Dividimos la constante térmica entre el aporte diario: Días = 525 ÷ 15.0 = 35.0 días.',
            'Interpretamos: en el calor de Zacapa el cogollero completa una generación entera cada 5 semanas.'
          ],
          answer: '15.0 °C·día por día; duración de la generación = 35.0 días'
        },
        {
          level: 'Intermedio',
          problem: 'Una plaga agrícola tiene T_b = 10 °C y K = 400 °C·día por generación en un cultivo de ciclo de 120 días. Compara cuántas generaciones completas desarrolla en Quetzaltenango (T_media = 15 °C) frente a Escuintla (T_media = 28 °C).',
          steps: [
            'En Quetzaltenango: GD_diario = 15 − 10 = 5 °C·día → en 120 días acumula 5 × 120 = 600 °C·día → 600 ÷ 400 = 1.5 generaciones.',
            'En Escuintla: GD_diario = 28 − 10 = 18 °C·día → en 120 días acumula 18 × 120 = 2,160 °C·día → 2,160 ÷ 400 = 5.4 generaciones.',
            'Calculamos la razón entre pisos térmicos: 5.4 ÷ 1.5 = 3.6 veces más generaciones en Costa Sur.',
            'Concluimos que en tierras cálidas la presión de resistencia a insecticidas se multiplica más del triple en el mismo lapso.'
          ],
          answer: '1.5 generaciones en Quetzaltenango vs. 5.4 generaciones en Escuintla (3.6× más rápido)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En un cafetal de Santa Rosa (T_media = 21.5 °C), los huevos de la broca del café (Hypothenemus hampei) tienen T_b = 14 °C y requieren K_huevo = 75 °C·día para eclosionar. Calcula en cuántos días eclosionan tras la postura y cómo orienta esto el manejo.',
          steps: [
            'Calculamos los grados-día diarios efectivos: GD_diario = 21.5 − 14.0 = 7.5 °C·día.',
            'Estimamos el tiempo de incubación embrionaria: Días = 75 ÷ 7.5 = 10.0 días.',
            'Una vez que la hembra penetra a posición C–D dentro de la almendra y oviposita, en apenas 10 días las larvas ápodas estarán destruyendo el grano.',
            'Por ello, el monitoreo de posición A–B, trampas y aplicación de Beauveria bassiana debe ejecutarse antes de que la hembra colonice el endospermo.'
          ],
          answer: 'Eclosión en 10.0 días; actuar preventivamente en posición A–B antes de la penetración al endospermo'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Llamar "larva" a los estadios juveniles de mosca blanca, pulgones o saltamontes.',
          correction: 'Hemiptera y Orthoptera son hemimetábolos (paurometábolos) y carecen de pupa: sus estadios juveniles se denominan NINFAS, no larvas.'
        },
        {
          mistake: 'Restar grados-día acumulados cuando un día frío presenta T_media inferior a T_b.',
          correction: 'El desarrollo biológico no retrocede con el frío: si T_media ≤ T_b, el aporte térmico diario es exactamente 0 °C·día.'
        }
      ],
      agronomyConnection:
        'Fundamenta la modelación climática y poblacional en Climatología y Zonas de Vida, Ecología General y Agricultura Sostenible y Climáticamente Inteligente.',
      masteryChecklist: [
        'Diferencio metamorfosis ametábola, hemimetábola y holometábola e identifico la ventana vulnerable de cada plaga.',
        'Reconozco en campo larvas eruciformes, escarabeiformes, vermiformes y campodeiformes (benéficas) así como pupas obtecta, exarata y coarctata.',
        'Calculo grados-día diarios, duración de desarrollo y generaciones por ciclo en distintas altitudes de Guatemala.'
      ],
      practiceChecks: [
        {
          id: 'ent-m4-c1',
          question: '¿Cuál diferencia estructural y biológica separa la metamorfosis hemimetábola (paurometábola) de la metamorfosis holometábola?',
          options: [
            'La hemimetábola incluye pupa coarctata; la holometábola carece de fase adulta alada',
            'La hemimetábola transita Huevo → Ninfa → Adulto sin pupa (mismo aparato bucal); la holometábola pasa por Huevo → Larva → Pupa → Adulto con drástico cambio morfológico',
            'En la hemimetábola las ninfas viven bajo el agua obligatoriamente; en la holometábola no existe etapa de huevo',
            'Ambas presentan larvas eruciformes y pupas obtectas idénticas'
          ],
          correctIndex: 1,
          explanation: 'Los hemimetábolos (ej. Hemiptera, Orthoptera) se desarrollan mediante ninfas sin pupa; los holometábolos (Lepidoptera, Coleoptera, Diptera, Hymenoptera) pasan por larva y pupa.'
        },
        {
          id: 'ent-m4-c2',
          question: 'En una zona maicera con T_max = 32 °C y T_min = 18 °C, una plaga con temperatura base T_b = 11 °C requiere K = 420 °C·día para completar su generación. ¿Cuántos grados-día acumula al día y cuántos días tardará?',
          options: [
            '11 °C·día/día y 38.2 días',
            '25 °C·día/día y 16.8 días',
            '7 °C·día/día y 60.0 días',
            '14 °C·día/día y 30.0 días'
          ],
          correctIndex: 3,
          explanation: 'T_media = (32 + 18) ÷ 2 = 25 °C; GD_diario = 25 − 11 = 14 °C·día; duración = 420 ÷ 14 = 30.0 días.'
        }
      ]
    },
    {
      id: 'ent-m5',
      number: 5,
      level: 'Aplicado',
      readingTime: '22 min',
      accentHue: '#2c5e3a',
      title: 'Principales Órdenes Plaga Masticadores y Barrenadores en Guatemala',
      subtitle: 'Biología, diagnóstico en campo y puntos débiles de Lepidoptera, Coleoptera y Orthoptera en cultivos clave.',
      objectives: [
        'Reconocer caracteres taxonómicos, ciclo biológico y daños de plagas clave de Lepidoptera (Spodoptera frugiperda, Plutella xylostella y Manduca sexta) en maíz y hortalizas.',
        'Identificar biología y ventanas críticas de manejo de Coleoptera barrenadores y rizófagos (Hypothenemus hampei, Trichapion godmani y Phyllophaga spp.) en café, frijol y granos básicos.',
        'Cuantificar porcentajes de infestación en frutos, cogollos y vainas para orientar decisiones técnicas oportunas en campo.'
      ],
      fieldHook:
        'Desde la broca del café (Hypothenemus hampei) en Alta Verapaz y Boca Costa hasta el picudo de la vaina del frijol (Trichapion godmani) en Oriente y el gusano cogollero (Spodoptera frugiperda) en Petén, los masticadores y barrenadores causan pérdidas directas de rendimiento cuando se muestrean tarde.',
      keyTerms: [
        { term: 'Lepidoptera', definition: 'Orden holometábolo de alas cubiertas de escamas microscópicas; adultos chupadores en sifón y larvas eruciformes masticadoras que actúan como defoliadores, cortadores y barrenadores.' },
        { term: 'Coleoptera', definition: 'Orden más diverso de insectos (holometábolos, aparato masticador en larva y adulto, primer par de alas transformado en élitros rígidos protectores).' },
        { term: 'Posición A–B vs. C–D (Broca)', definition: 'Escala de penetración de Hypothenemus hampei en el fruto de café: A–B indica hembra iniciando el canal en el ombligo (vulnerable); C–D indica hembra dentro del endospermo ovipositando (protegida).' },
        { term: 'Pepena y Repela', definition: 'Labores culturales sanitarias en cafetales al finalizar la cosecha: recolección de frutos caídos del suelo (pepena) y remanentes en el arbusto (repela) para cortar el refugio de la broca entre ciclos.' }
      ],
      sections: [
        {
          heading: '1. Orden Lepidoptera: defoliadores, cortadores y barrenadores',
          paragraphs: [
            'Lepidoptera agrupa mariposas diurnas y polillas nocturnas cuyas larvas eruciformes causan daños severos en granos básicos y hortalizas de Guatemala. El GUSANO COGOLLERO (Spodoptera frugiperda, Noctuidae) es la plaga principal del maíz en Costa Sur, Petén y Oriente: las hembras depositan masas de huevos cubiertas de escamas; las larvas L1–L2 raspan la epidermis creando "ventanitas" translúcidas (ventana óptima de control con Bt o parasitoides), mientras L3–L6 penetran el cartucho del cogollo llenándolo de excremento granular y destruyendo el meristemo.',
            'En las hortalizas crucíferas de Chimaltenango y Sacatepéquez (repollo y brócoli), la PALOMILLA DORSO DE DIAMANTE (Plutella xylostella, Plutellidae) desarrolla larvas pequeñas verde pálido que se descuelgan por un hilo de seda al ser molestadas y exhibe una de las tasas de resistencia a insecticidas más altas del mundo. Completan el complejo el gusano cachón del tomate (Manduca sexta, Sphingidae) y los gusanos cortadores nocturnos (Agrotis ipsilon, Noctuidae) que seccionan el cuello de plántulas recién trasplantadas.'
          ]
        },
        {
          heading: '2. Orden Coleoptera: broca del café, picudo del frijol y gallina ciega',
          paragraphs: [
            'Coleoptera reúne barrenadores de altísimo impacto económico. La BROCA DEL CAFÉ (Hypothenemus hampei, Curculionidae: Scolytinae) ataca frutos de Coffea arabica desde que alcanzan ≥20 % de materia seca (90–120 días post-floración): la hembra fecundada (proporción aproximada 10 hembras por 1 macho áptero) perfora el disco apical ("ombligo") del fruto; su manejo racional pivota sobre pepena y repela post-cosecha, trampeo masivo con atrayente etanol:metanol (1:1 o 1:3) y aspersiones dirigidas de Beauveria bassiana cuando el muestreo confirma mayoría de brocas en posición A–B.',
            'En el cultivo de frijol del Altiplano y Oriente, el PICUDO DE LA VAINA (Trichapion godmani, sin. Apion godmani; Brentidae: Apioninae, documentado por el ICTA Guatemala) perfora las vainas tiernas (R6–R7) para ovipositar y sus larvas ápodas consumen el grano en formación, por lo que el monitoreo debe iniciar desde prefloración y floración (R5–R6). En suelos agrícolas destacan además la GALLINA CIEGA (Phyllophaga spp., Scarabaeidae, larva escarabeiforme rizófaga cuyo adulto es el "ronrón de mayo") y la tortuguilla verde (Diabrotica balteata, Chrysomelidae, defoliadora en adulto y rizófaga en larva).'
          ],
          highlight: 'Principio clave en café y frijol: El control cultural y el monitoreo temprano superan cualquier aspersión tardía: la pepena y repela eliminan el inóculo de broca del ciclo siguiente, y vigilar el frijol desde prefloración frena a Trichapion godmani antes de que oviposite en la vaina.'
        },
        {
          heading: '3. Orden Orthoptera: defoliadores gregarios y de suelo',
          paragraphs: [
            'Los insectos del orden ORTHOPTERA (saltamontes, langostas y grillos) son paurometábolos masticadores caracterizados por su primer par de alas tipo tegminas, segundo par membranoso plegado en abanico y fémures posteriores fuertemente engrosados para el salto.',
            'En Guatemala reviste vigilancia sanitaria permanente (MAGA y OIRSA) la langosta centroamericana (Schistocerca piceifrons, Acrididae) en Petén, Izabal y Oriente, capaz de pasar de fase solitaria a mangas gregarias altamente voraces sobre maíz y pasturas si no se detectan tempranamente los focos de ninfas ("saltonas"). En semilleros y hortalizas también causan daños los chapulines (Melanoplus spp.) y el grillo topo (Neocurtilla spp., Gryllotalpidae), dotado de patas anteriores cavadoras que cortan raíces tiernas.'
          ]
        }
      ],
      referenceTable: {
        title: 'Plagas masticadoras y barrenadoras prioritarias en Guatemala',
        headers: ['Especie (Orden / Familia)', 'Cultivo y región clave', 'Estadio dañino y órgano', 'Ventana crítica de manejo'],
        rows: [
          ['Spodoptera frugiperda (Lepidoptera / Noctuidae)', 'Maíz (Costa Sur, Petén, Oriente)', 'Larva eruciforme en cogollo y mazorca', 'L1–L2 ("ventanitas") antes de profundizar en el cartucho'],
          ['Plutella xylostella (Lepidoptera / Plutellidae)', 'Repollo y brócoli (Chimaltenango, Sacatepéquez)', 'Larva eruciforme en envés y cabeza', 'Bt en L1–L2, feromonas y rotación estricta IRAC'],
          ['Hypothenemus hampei (Coleoptera / Curculionidae)', 'Café (Alta Verapaz, Boca Costa, Oriente)', 'Hembra adulta y larva ápoda en almendra', 'Pepena/repela + trampeo + posición A–B (90–120 dpf)'],
          ['Trichapion godmani (Coleoptera / Brentidae)', 'Frijol (Altiplano, Oriente)', 'Larva ápoda dentro de la vaina y grano', 'Prefloración y floración (R5–R6) antes de ovipositar'],
          ['Phyllophaga spp. (Coleoptera / Scarabaeidae)', 'Maíz, papa, hortalizas, café joven', 'Larva escarabeiforme en raíces', 'Preparación de suelo, trampas luz mayo y Metarhizium'],
          ['Schistocerca piceifrons (Orthoptera / Acrididae)', 'Granos básicos y pastos (Petén, Oriente)', 'Ninfas ("saltonas") y adultos defoliadores', 'Detección temprana de focos de ninfas (alerta MAGA)']
        ]
      },
      formulas: [
        { label: 'Porcentaje de infestación de broca del café', expression: '%Infestación = (Frutos brocados ÷ Total de frutos evaluados) × 100', note: 'Se complementa siempre disecando frutos brocados para determinar el porcentaje en posición A–B vs. C–D.' },
        { label: 'Incidencia en cogollo de maíz (%)', expression: '%Incidencia = (Plantas con daño fresco y larva ÷ Total evaluadas) × 100', note: 'Solo se cuentan daños frescos activos (no agujeros viejos en hojas desplegadas).' },
        { label: 'Porcentaje de daño en grano de frijol', expression: '%Daño = (Granos dañados ÷ Total de granos revisados) × 100', note: 'Evalúa pérdidas directas causadas por larvas de Trichapion godmani en cosecha.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'En un cafetal de Cobán (Alta Verapaz) a los 100 días post-floración se muestrean 20 árboles (100 frutos por árbol = 2,000 frutos), encontrando 70 frutos brocados. Al disecarlos, 49 presentan la hembra de Hypothenemus hampei en posición A–B y 21 en C–D. Calcula % infestación y % en posición vulnerable A–B.',
          steps: [
            'Calculamos el porcentaje de infestación total: (70 ÷ 2,000) × 100 = 3.5 %.',
            'Calculamos la proporción de brocas aún vulnerables (posición A–B): (49 ÷ 70) × 100 = 70.0 %.',
            'Como el 70 % de la población aún no ha penetrado al endospermo, la ventana biológica está abierta.',
            'Recomendación: reforzar trampas etanol:metanol y aplicar Beauveria bassiana en focos con buena humedad ambiental.'
          ],
          answer: '3.5 % de infestación total; 70.0 % en posición A–B (ventana óptima de control)'
        },
        {
          level: 'Intermedio',
          problem: 'En un lote de frijol en Jalapa se revisan al azar 40 vainas secas con 5 granos promedio cada una (200 granos totales) y se hallan 36 granos perforados por larvas de Trichapion godmani. Calcula el porcentaje de daño y la lección técnica para el ciclo siguiente.',
          steps: [
            'Confirmamos el total de granos inspeccionados: 40 vainas × 5 granos = 200 granos.',
            'Calculamos el daño en grano: (36 ÷ 200) × 100 = 18.0 % de pérdida comercial.',
            'En esta etapa de grano seco ninguna aspersión sirve porque el daño ocurrió semanas atrás dentro de la vaina.',
            'Lección técnica (Manual ICTA): en el próximo ciclo iniciar muestreo de adultos y manejo desde prefloración–floración (R5–R6) y usar variedades tolerantes.'
          ],
          answer: '18.0 % de daño en grano; establecer monitoreo preventivo desde prefloración R5–R6 en el próximo ciclo'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En una milpa de Petén (etapa V5) se revisan 50 plantas en recorrido en "W": 14 plantas muestran daño fresco y larva viva de Spodoptera frugiperda (10 larvas en L1–L2 y 4 en L4–L5). Calcula la incidencia, el porcentaje en L1–L2 y define el manejo.',
          steps: [
            'Calculamos la incidencia activa: (14 ÷ 50) × 100 = 28.0 % (supera el umbral orientativo del 20 % en etapa vegetativa).',
            'Calculamos la proporción en estadios tempranos L1–L2: (10 ÷ 14) × 100 = 71.4 %.',
            'Como más de dos tercios de la población está en L1–L2 alimentándose superficialmente, el cultivo responde excelentemente a control biológico.',
            'Decisión: aplicación dirigida directamente al cogollo con Bacillus thuringiensis (IRAC 11A) o nucleopoliedrovirus específico, conservando enemigos naturales.'
          ],
          answer: '28.0 % de incidencia activa con 71.4 % en L1–L2 → intervención dirigida al cogollo con Bt o bioinsumo selectivo'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Aplicar insecticidas de contacto cuando la broca del café ya está en posición C–D dentro de la almendra o cuando el picudo del frijol ya está dentro de la vaina.',
          correction: 'Una vez dentro del grano o la vaina la plaga queda protegida del contacto externo; el manejo eficaz se basa en pepena/repela y monitoreo temprano (A–B en café; R5–R6 en frijol).'
        },
        {
          mistake: 'Contar daños viejos de cogollero (hileras simétricas de agujeros en hojas ya abiertas sin larva viva) como infestación activa.',
          correction: 'Las hojas viejas perforadas son "cicatrices del pasado"; el umbral se decide únicamente sobre plantas con daño fresco en el cogollo y larva viva.'
        }
      ],
      agronomyConnection:
        'Prepara directamente para Cultivos Agroforestales (Café, Cacao y Cardamomo), Cultivos Extensivos (Caña, Hule, Palma y Banano) y Producción Agrícola II (Hortalizas).',
      masteryChecklist: [
        'Identifico caracteres morfológicos y biología de las plagas clave de Lepidoptera, Coleoptera y Orthoptera en Guatemala.',
        'Reconozco la ventana crítica de intervención de broca del café (A–B), picudo del frijol (R5–R6) y cogollero (L1–L2).',
        'Calculo porcentajes de infestación en frutos, cogollos y granos para sustentar decisiones técnicas en campo.'
      ],
      practiceChecks: [
        {
          id: 'ent-m5-c1',
          question: 'En el manejo integrado de la broca del café (Hypothenemus hampei), ¿qué práctica cultural corta el inóculo entre cosechas y en qué posición del fruto resulta efectiva la aspersión de Beauveria bassiana?',
          options: [
            'Riego por inundación en verano y aplicación cuando la broca está en posición D dentro de la almendra',
            'Fumigación semanal con piretroides al suelo después de la floración en posición C–D',
            'Pepena y repela al cierre de cosecha para eliminar refugios, y aplicación biológica cuando la mayoría de hembras está en posición A–B',
            'Poda total de raíces secundarias acompañada de fertilización foliar con nitrógeno'
          ],
          correctIndex: 2,
          explanation: 'La pepena y repela eliminan frutos remanentes donde sobrevive la broca, y Beauveria bassiana logra contacto eficaz cuando las hembras están en posición A–B.'
        },
        {
          id: 'ent-m5-c2',
          question: '¿En qué etapa fenológica del frijol debe iniciarse el monitoreo y control preventivo del picudo de la vaina (Trichapion godmani) para evitar pérdidas de grano?',
          options: [
            'Únicamente durante el secado del grano en bodega post-trilla',
            'Desde prefloración y floración (R5–R6), antes de que las hembras ovipositen dentro de las vainas tiernas',
            'Antes de la germinación aplicando cebos en el surco de siembra',
            'Cuando las vainas ya están secas y maduras listas para cosecha'
          ],
          correctIndex: 1,
          explanation: 'Una vez que la hembra oviposita y la larva ápoda crece dentro de la vaina, los productos de contacto no la alcanzan; el control debe orientarse desde R5–R6.'
        }
      ]
    },
    {
      id: 'ent-m6',
      number: 6,
      level: 'Avanzado',
      readingTime: '23 min',
      accentHue: '#6b3a2e',
      title: 'Órdenes Chupadores, Raspadores y Minadores/Vectores en Guatemala',
      subtitle: 'Hemiptera, Thysanoptera y Diptera: por qué unos pocos vectores pueden arruinar una cosecha entera.',
      objectives: [
        'Explicar la biología y capacidad vectorial de Hemiptera críticos en Guatemala (Bemisia tabaci, Dalbulus maidis, Aphis gossypii, Myzus persicae, Diaphorina citri y Bactericera cockerelli).',
        'Diferenciar morfología, síntomas y transmisión viral en Thysanoptera (Frankliniella occidentalis, Thrips tabaci) frente a Diptera minadores y moscas de la fruta (Liriomyza spp., Ceratitis capitata, Anastrepha spp.).',
        'Calcular densidad de vectores por hoja, incidencia sintomática y el índice cuarentenario MTD (Moscas por Trampa por Día).'
      ],
      fieldHook:
        'En un lote de tomate en Zacapa o de maíz en la Costa Sur, apenas 1 o 2 chicharritas (Dalbulus maidis) o moscas blancas (Bemisia tabaci) por planta bastan para inocular patógenos incurables como begomovirus o el complejo del achaparramiento del maíz. Aquí el umbral económico se vuelve extremadamente estricto.',
      keyTerms: [
        { term: 'Insecto Vector', definition: 'Artrópodo capaz de adquirir, transportar e inocular un fitopatógeno (virus, fitoplasma, espiroplasma o bacteria vascular) desde una planta infectada hacia una sana.' },
        { term: 'Transmisión Persistente vs. No Persistente', definition: 'En la no persistente el virus se adhiere segundos o minutos al estilete (ej. potyvirus en áfidos); en la persistente circula o se multiplica dentro del vector y se transmite durante días o toda la vida.' },
        { term: 'Fumagina', definition: 'Película negruzca de hongos saprófitos superficiales (ej. Capnodium spp.) que crece sobre la mielecilla azucarada excretada por Hemiptera, reduciendo fotosíntesis y depreciando frutos.' },
        { term: 'Índice MTD (Moscas/Trampa/Día)', definition: 'Indicador internacional de vigilancia fitosanitaria (Moscamed / MAGA) que cuantifica la abundancia relativa de moscas de la fruta para detonar medidas cuarentenarias.' }
      ],
      sections: [
        {
          heading: '1. Orden Hemiptera: los grandes vectores vasculares de Guatemala',
          paragraphs: [
            'Hemiptera (paurometábolos picadores-chupadores) concentra los vectores fitopatológicos más costosos del país. La CHICHARRITA DEL MAÍZ (Dalbulus maidis, Cicadellidae) transmite de modo persistente-propagativo el complejo del achaparramiento del maíz (Spiroplasma kunkelii, fitoplasma MBSP y virus MRFV), causando enanismo, enrojecimiento foliar y mazorcas vanas. La MOSCA BLANCA (Bemisia tabaci, Aleyrodidae) —que pese a su nombre común NO es una mosca Diptera sino un hemíptero— inocula begomovirus devastadores (TYLCV en tomate y BGYMV en frijol) y excreta abundante mielecilla que induce fumagina.',
            'Se suman los ÁFIDOS o pulgones (Aphis gossypii y Myzus persicae, Aphididae), capaces de multiplicarse explosivamente por partenogénesis vivípara y transmitir cientos de virus no persistentes y persistentes; el psílido asiático de los cítricos (Diaphorina citri, Psyllidae), vector de la bacteria Candidatus Liberibacter asiaticus causante del Huanglongbing (HLB); y el psílido de la papa (Bactericera cockerelli, Triozidae), vector de Ca. Liberibacter solanacearum ("punta morada" y "zebra chip") en el Altiplano.'
          ],
          highlight: 'Principio sanitario de vectores: Con insectos vectores no basta esperar daño físico por succión: el umbral económico se vuelve muy bajo en etapas vegetativas tempranas, y la exclusión física (mallas antiáfidos en vivero, eliminar malezas hospederas y siembras sincronizadas) es indispensable.'
        },
        {
          heading: '2. Orden Thysanoptera: raspadores-chupadores de flores y frutos',
          paragraphs: [
            'Los TRIPS (Frankliniella occidentalis y Thrips tabaci, familia Thripidae) miden apenas 1 a 2 mm, tienen cuerpo alargado y dos pares de alas sumamente angostas bordeadas de largos flecos (alas fimbriadas). Su metamorfosis intermedia incluye dos estadios ninfales activos en el follaje y dos fases quiescentes (prepupa y pupa) que con frecuencia transcurren en el suelo o rastrojo.',
            'Con su cono bucal raspador-chupador asimétrico raspan flores, brotes y frutos jóvenes causando manchas plateadas, deformación de ápices y cicatrices ("roña") que provocan rechazo de exportación en aguacate Hass, arveja china y chile pimiento; además transmiten tospovirus incurables (como TSWV). Su monitoreo combina trampas adhesivas AZULES (preferidas por trips frente al amarillo) y el golpeteo suave de flores sobre cartulina blanca.'
          ]
        },
        {
          heading: '3. Orden Diptera: minadores foliares y moscas de la fruta cuarentenarias',
          paragraphs: [
            'Diptera (holometábolos con un solo par de alas membranosas + halterios, larvas vermiformes ápodas y pupa coarctata) engloba dos complejos críticos para la agroexportación guatemalteca: 1) los MINADORES DE LA HOJA (Liriomyza huidobrensis y L. trifolii, Agromyzidae) en papa, tomate, apio y arveja china, donde las hembras hacen picaduras de alimentación y oviposición y las larvas excavan minas serpentinas dentro del mesófilo reduciendo la fotosíntesis.',
            '2) Las MOSCAS DE LA FRUTA (Ceratitis capitata o mosca del Mediterráneo, y especies nativas como Anastrepha obliqua y A. ludens, familia Tephritidae), que ovipositan bajo la cáscara de café, mango, cítricos y durazno para que sus larvas consuman la pulpa. Al ser plagas cuarentenarias que pueden cerrar mercados internacionales, su vigilancia oficial (programa Moscamed / MAGA) utiliza redes de trampas Jackson (con atrayente trimedlure) y McPhail, el cálculo continuo del índice MTD, cebos selectivos y la Técnica del Insecto Estéril (TIE).'
          ]
        }
      ],
      referenceTable: {
        title: 'Complejo de vectores, raspadores y dípteros clave en cultivos de Guatemala',
        headers: ['Especie (Orden / Familia)', 'Cultivos afectados', 'Patógeno o daño principal', 'Herramienta clave de monitoreo'],
        rows: [
          ['Dalbulus maidis (Hemiptera / Cicadellidae)', 'Maíz', 'Achaparramiento (Spiroplasma kunkelii, MBSP, MRFV)', 'Revisión de cogollo al amanecer (6:30 a.m.) y trampas amarillas'],
          ['Bemisia tabaci (Hemiptera / Aleyrodidae)', 'Tomate, chile, frijol, melón', 'Begomovirus (TYLCV, BGYMV) y fumagina', 'Envés de hojas medias temprano y trampas adhesivas amarillas'],
          ['Diaphorina citri (Hemiptera / Psyllidae)', 'Cítricos (limón, naranja)', 'Huanglongbing (Ca. Liberibacter asiaticus)', 'Inspección de brotes tiernos y trampas amarillas'],
          ['Frankliniella occidentalis (Thysanoptera / Thripidae)', 'Chile, tomate, aguacate, arveja china', 'Plateado, roña de fruto y tospovirus (TSWV)', 'Golpeteo de flores sobre cartulina blanca y trampas azules'],
          ['Liriomyza huidobrensis (Diptera / Agromyzidae)', 'Papa, tomate, apio, arveja china', 'Minas serpentinas en el parénquima foliar', 'Trampas amarillas y conteo de minas con larva viva'],
          ['Ceratitis capitata (Diptera / Tephritidae)', 'Café, cítricos, mango, durazno', 'Larvas en pulpa (plaga cuarentenaria)', 'Trampas Jackson (trimedlure) y cálculo de índice MTD']
        ]
      },
      formulas: [
        { label: 'Índice cuarentenario MTD', expression: 'MTD = Total de moscas capturadas ÷ (Número de trampas × Días de exposición)', note: 'Moscas por Trampa por Día; referencia operativa en programas de vigilancia y exportación frutícola.' },
        { label: 'Densidad media de vector por hoja', expression: 'Densidad = Total de individuos contados ÷ Total de hojas revisadas', note: 'Evalúa presión directa de Bemisia tabaci, áfidos o trips por unidad muestral.' },
        { label: 'Incidencia sintomática viral (%)', expression: '%Incidencia = (Plantas sintomáticas ÷ Total de plantas evaluadas) × 100', note: 'Cuantifica el avance epidemiológico de virosis o bacterias transmitidas por vectores.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'En una finca frutícola de Retalhuleu se revisan 8 trampas Jackson con trimedlure expuestas durante 7 días, recolectando un total de 28 machos de Ceratitis capitata. Calcula el índice MTD e interpreta el nivel de alerta.',
          steps: [
            'Calculamos el esfuerzo de trampeo (trampa-días): 8 trampas × 7 días = 56 trampa-días.',
            'Dividimos las capturas entre el esfuerzo: MTD = 28 ÷ 56 = 0.50 moscas/trampa/día.',
            'Comparamos contra niveles de alerta cuarentenaria (usualmente >0.10 MTD en huertos comerciales de exportación).',
            'Acción: intensificar recolección sanitaria de fruta caída, aplicar estaciones cebo selectivas y notificar seguimiento fitosanitario.'
          ],
          answer: 'MTD = 0.50 moscas/trampa/día (supera alerta cuarentenaria; requiere acción sanitaria inmediata)'
        },
        {
          level: 'Intermedio',
          problem: 'En un lote de tomate en Zacapa se muestrean 25 plantas al amanecer revisando 2 hojas medias por planta (50 hojas totales). Se cuentan 175 adultos de Bemisia tabaci y 4 plantas muestran síntomas claros de begomovirus (TYLCV). Calcula la densidad por hoja y la incidencia viral.',
          steps: [
            'Calculamos la densidad del vector: 175 adultos ÷ 50 hojas = 3.5 adultos de Bemisia tabaci/hoja.',
            'Calculamos la incidencia sintomática viral: (4 ÷ 25) × 100 = 16.0 % de plantas afectadas.',
            'Interpretamos: las 4 plantas con TYLCV son incurables y actúan como focos de inóculo para que las moscas blancas contagien el resto del lote.',
            'Manejo: erradicar cuidadosamente (roguing) plantas viróticas en bolsa cerrada, controlar vector con productos selectivos rotados y exigir mallas antiáfidos en vivero.'
          ],
          answer: '3.5 adultos/hoja y 16.0 % de incidencia viral (roguing inmediato + control selectivo del vector)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En una gira técnica por Chimaltenango y Chiquimula observas tres cuadros distintos: Caso 1) hojas de arveja china con galerías blancas serpentinas internas; Caso 2) flores de aguacate bronceadas con diminutos insectos de alas con flecos; Caso 3) plantas de maíz enanas con bordes rojizos y pequeños insectos saltarines color crema en el cogollo. Identifica orden y especie probable de cada caso.',
          steps: [
            'Caso 1: las minas serpentinas dentro del mesófilo de arveja china son causadas por larvas vermiformes de Liriomyza spp. (orden Diptera, familia Agromyzidae).',
            'Caso 2: el bronceado y las alas fimbriadas diagnostican trips como Frankliniella occidentalis (orden Thysanoptera, familia Thripidae).',
            'Caso 3: el enanismo con enrojecimiento foliar y los insectos saltarines crema en el cogollo corresponden a la chicharrita Dalbulus maidis (orden Hemiptera, familia Cicadellidae), vector del achaparramiento.',
            'Cada caso exige una estrategia distinta de trampeo (amarillo para Liriomyza/Dalbulus, azul para trips) y manejo del vector.'
          ],
          answer: 'Caso 1 = Diptera (Liriomyza spp.); Caso 2 = Thysanoptera (Frankliniella occidentalis); Caso 3 = Hemiptera (Dalbulus maidis)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Aplicar fungicidas sobre plantas de tomate o maíz intentando "curar" virus o espiroplasmas transmitidos por Bemisia tabaci o Dalbulus maidis.',
          correction: 'Los virus y patógenos vasculares transmitidos por insectos NO se curan con fungicidas; el manejo es preventivo sobre el vector, semilla/pilón sano y exclusión física.'
        },
        {
          mistake: 'Muestrear mosca blanca o chicharritas al mediodía bajo sol intenso.',
          correction: 'A horas cálidas los adultos están muy activos y vuelan al tocar la hoja, subestimando gravemente la densidad real; muestrea entre 6:30 y 9:00 a.m.'
        }
      ],
      agronomyConnection:
        'Conecta directamente con Fitopatología I, Fitopatología II, Producción Agrícola I (Flores y Frutos) y Comercio Internacional de Productos Agrícolas.',
      masteryChecklist: [
        'Identifico los vectores clave de Hemiptera, los raspadores de Thysanoptera y los dípteros minadores y cuarentenarios de Guatemala.',
        'Diferencio transmisión persistente de no persistente y justifico el papel de las barreras físicas en vivero.',
        'Calculo con precisión el índice MTD, la densidad de vectores por hoja y el porcentaje de incidencia viral.'
      ],
      practiceChecks: [
        {
          id: 'ent-m6-c1',
          question: '¿Qué pareja vector–patógeno–orden corresponde con exactitud a un problema sanitario prioritario en cultivos de Guatemala?',
          options: [
            'Bemisia tabaci (Diptera) transmite hongos de la roya del café por aparato masticador',
            'Ceratitis capitata (Hemiptera) transmite begomovirus TYLCV por estiletes floemáticos',
            'Liriomyza huidobrensis (Thysanoptera) transmite el achaparramiento del maíz',
            'Dalbulus maidis (Hemiptera: Cicadellidae) transmite de modo persistente-propagativo el complejo del achaparramiento del maíz (Spiroplasma kunkelii, MBSP y MRFV)'
          ],
          correctIndex: 3,
          explanation: 'Dalbulus maidis pertenece a Hemiptera (Cicadellidae) y es el vector clave del complejo del achaparramiento del maíz; Bemisia tabaci también es Hemiptera (no Diptera).'
        },
        {
          id: 'ent-m6-c2',
          question: 'En una red de vigilancia de mosca del Mediterráneo (Ceratitis capitata) se inspeccionan 10 trampas Jackson expuestas durante 7 días y se capturan 21 moscas en total. ¿Cuál es el índice MTD?',
          options: [
            '0.30 moscas/trampa/día',
            '3.00 moscas/trampa/día',
            '0.70 moscas/trampa/día',
            '2.10 moscas/trampa/día'
          ],
          correctIndex: 0,
          explanation: 'MTD = 21 ÷ (10 trampas × 7 días) = 21 ÷ 70 = 0.30 moscas/trampa/día.'
        }
      ]
    },
    {
      id: 'ent-m7',
      number: 7,
      level: 'Profundización',
      readingTime: '22 min',
      accentHue: '#264b68',
      title: 'Entomología Benéfica, Enemigos Naturales y Control Biológico',
      subtitle: 'Depredadores, parasitoides y polinizadores: cómo convertir al agroecosistema en tu aliado más rentable.',
      objectives: [
        'Distinguir los roles ecológicos, ciclos y señales en campo de depredadores, parasitoides y polinizadores en agroecosistemas de Guatemala.',
        'Identificar géneros clave de insectos benéficos en los órdenes Hymenoptera, Neuroptera, Coleoptera, Hemiptera y Diptera.',
        'Aplicar las tres estrategias de control biológico (clásico, aumentativo y por conservación) y calcular tasas de parasitismo y dosis de liberación.'
      ],
      fieldHook:
        'En una parcela de brócoli en Patzicía, cuatro de cada diez pulgones estaban convertidos en "momias" doradas por avispas parasitoides Aphidius, mientras larvas de crisopa y mariquitas limpiaban los brotes. Una sola aspersión innecesaria de piretroide habría destruido ese ejército gratuito y disparado un rebrote masivo.',
      keyTerms: [
        { term: 'Parasitoide', definition: 'Insecto (principalmente avispa Hymenoptera o mosca Tachinidae) cuya larva se desarrolla dentro o sobre un único insecto hospedero y termina matándolo al completar su ciclo.' },
        { term: 'Depredador Entomófago', definition: 'Organismo de vida libre que caza y consume múltiples presas plaga a lo largo de su desarrollo (ej. mariquitas, crisopas, chinche pirata Orius y larvas de sírfidos).' },
        { term: 'Resurgencia de Plagas', definition: 'Rebrote explosivo de una plaga primaria (o aparición de una plaga secundaria) tras aplicar un insecticida de amplio espectro que elimina a sus enemigos naturales más rápido que a la plaga.' },
        { term: 'Control Biológico por Conservación', definition: 'Conjunto de prácticas culturales (bandas florales, refugios, moléculas selectivas y horarios seguros) que protegen y potencian a los enemigos naturales y polinizadores residentes.' }
      ],
      sections: [
        {
          heading: '1. Principales familias y géneros de insectos benéficos en campo',
          paragraphs: [
            'Reconocer a los aliados en campo evita fumigar a quienes trabajan gratis por el agricultor. En HYMENOPTERA destacan dos gremios gigantes: 1) PARASITOIDES, como Trichogramma spp. (Trichogrammatidae, microavispas que parasitan huevos de cogollero y barrenadores volviéndolos negros), Aphidius colemani y Cotesia spp. (Braconidae, que forman "momias" doradas de pulgones o capullos sedosos blancos sobre orugas) y Cephalonomia stephanoderis (Bethylidae, parasitoide de broca del café); y 2) POLINIZADORES, como la abeja melífera (Apis mellifera) y las abejas nativas sin aguijón (Melipona spp. y Scaptotrigona spp., Apidae), vitales para incrementar cuajado y calidad en aguacate, café y cucurbitáceas.',
            'Entre los DEPREDADORES sobresalen: en NEUROPTERA las crisopas (Chrysoperla externa y C. carnea, Chrysopidae), reconocibles por sus huevos blancos montados sobre un fino filamento (pedicelo) y sus voraces larvas campodeiformes; en COLEOPTERA las mariquitas (Hippodamia convergens y Cycloneda sanguinea, Coccinellidae) y escarabajos de suelo (Carabidae); en HEMIPTERA la diminuta chinche pirata de las flores (Orius insidiosus, Anthocoridae, depredadora clave de trips) y Podisus spp. (Pentatomidae); y en DIPTERA las moscas sírfidas (Syrphidae, adultos polinizadores y larvas comedoras de pulgones) y taquínidas (Tachinidae, parasitoides de orugas).'
          ]
        },
        {
          heading: '2. Las 3 modalidades del control biológico y sinergia con entomopatógenos',
          paragraphs: [
            'El control biológico aplicado opera mediante tres estrategias complementarias: 1) CLÁSICO (introducción y establecimiento permanente de un enemigo natural coevolucionado para regular una plaga exótica invasora); 2) AUMENTATIVO (cría masiva en laboratorio y liberación periódica en campo, sea inundativa para choque rápido como cartoncillos de Trichogramma spp. en maíz y caña, o inoculativa al inicio del ciclo); y 3) POR CONSERVACIÓN (modificación del hábitat y uso selectivo de insumos para multiplicar la fauna benéfica nativa).',
            'Los artrópodos benéficos actúan en sinergia directa con agentes microbianos entomopatógenos ampliamente producidos en la región: los hongos Beauveria bassiana (broca del café, picudos, mosca blanca) y Metarhizium anisopliae (gallina ciega y salivazo de la caña), la bacteria Bacillus thuringiensis (larvas de Lepidoptera) y los baculovirus (VPN específicos de Spodoptera), los cuales respetan a abejas, mariquitas y parasitoides.'
          ]
        },
        {
          heading: '3. Selectividad, bandas florales y prevención de resurgencia',
          paragraphs: [
            'Aunque sus larvas sean carnívoras o parasitoides, los adultos de avispas parasitoides, crisopas y moscas sírfidas necesitan néctar y polen para vivir más días y multiplicar su fecundidad. Establecer bandas florales perimetrales con especies de flor abierta (cilantro, eneldo, cempasúchil, girasol o frijol de borde) provee alimento y refugio permanente alrededor de hortalizas y frutales.',
            'Por el contrario, aplicar insecticidas neurotóxicos de amplio espectro (como piretroides u organofosforados) durante la floración o cuando existe alto parasitismo destruye a los polinizadores y desencadena RESURGENCIA: la plaga —dotada de mayor tasa reproductiva y menor dependencia de presas— rebota sin freno pocos días después en densidades mayores a las iniciales.'
          ],
          highlight: 'Principio económico del control biológico: Antes de autorizar una aplicación química, cuantifica siempre los enemigos naturales presentes: conservar depredadores y parasitoides nativos evita la resurgencia de plagas y recorta drásticamente los costos por ciclo.'
        }
      ],
      referenceTable: {
        title: 'Guía de identificación de aliados benéficos en cultivos de Guatemala',
        headers: ['Enemigo natural / Polinizador', 'Orden / Familia', 'Gremio y blanco principal', 'Señal diagnóstica en campo'],
        rows: [
          ['Trichogramma spp.', 'Hymenoptera / Trichogrammatidae', 'Parasitoide de huevos de Lepidoptera', 'Huevos de cogollero o barrenador tornándose negros'],
          ['Aphidius spp. y Cotesia spp.', 'Hymenoptera / Braconidae', 'Parasitoides de áfidos y larvas de Lepidoptera', 'Áfidos "momificados" dorados o capullos sedosos blancos'],
          ['Chrysoperla externa / C. carnea', 'Neuroptera / Chrysopidae', 'Depredador (larva) de áfidos, mosca blanca y trips', 'Huevos blancos sobre fino pedicelo en el envés foliar'],
          ['Hippodamia convergens / Cycloneda', 'Coleoptera / Coccinellidae', 'Depredador (larva y adulto) de áfidos y huevos', 'Escarabajo convexo rojo/naranja; larva negra-naranja ágil'],
          ['Orius insidiosus', 'Hemiptera / Anthocoridae', 'Depredador de trips, ácaros y huevos pequeños', 'Chinche diminuta (2 mm) blanco y negro dentro de flores'],
          ['Apis mellifera y Melipona spp.', 'Hymenoptera / Apidae', 'Polinizadores de café, aguacate y cucurbitáceas', 'Visitas florales diurnas; corbículas cargadas de polen']
        ]
      },
      formulas: [
        { label: 'Tasa de parasitismo (%)', expression: '%Parasitismo = (Hospederos parasitados ÷ Total de hospederos evaluados) × 100', note: 'Tasas ≥35 %–40 % indican regulación biológica activa que suele desaconsejar aplicaciones no selectivas.' },
        { label: 'Relación Depredador : Presa', expression: 'Relación = N_depredadores ÷ N_presas', note: 'Evalúa si la densidad de depredadores presentes es suficiente para contener el crecimiento de la plaga.' },
        { label: 'Dosis de liberación aumentativa', expression: 'Individuos_lote = Dosis (ind./ha) × Área (ha)  [1 mz = 0.70 ha]', note: 'Convierte manzanas a hectáreas para calcular exactamente el número de cartoncillos o frascos requeridos.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'En un muestreo de brócoli en Patzicía (Chimaltenango) se revisan 80 pulgones en el envés de hojas y se observan 32 pulgones hinchados de color dorado-pajizo ("momias" de Aphidius spp.). Calcula la tasa de parasitismo y define la decisión de manejo.',
          steps: [
            'Aplicamos la fórmula: %Parasitismo = (32 ÷ 80) × 100.',
            'Dividimos: 32 ÷ 80 = 0.40 → 0.40 × 100 = 40.0 % de parasitismo visible (sin contar larvas parasitoides jóvenes aún no momificadas).',
            'Con 40 % de parasitismo activo, la población de avispas está colapsando la colonia de pulgones de forma gratuita.',
            'Decisión: NO aplicar insecticidas de amplio espectro; monitorear nuevamente en 3 a 5 días para confirmar el descenso de la plaga.'
          ],
          answer: '40.0 % de parasitismo activo; no fumigar con amplio espectro y reevaluar en 3–5 días'
        },
        {
          level: 'Intermedio',
          problem: 'Se programa una liberación aumentativa de Trichogramma spp. en 3.5 manzanas de maíz en Escuintla a razón de 60,000 avispas/ha, usando cartoncillos comerciales de 2,500 pupas parasitadas cada uno. Calcula el área en hectáreas, el total de avispas y los cartoncillos necesarios.',
          steps: [
            'Convertimos manzanas a hectáreas: 3.5 mz × 0.70 ha/mz = 2.45 ha.',
            'Calculamos el total de avispas requeridas: 60,000 avispas/ha × 2.45 ha = 147,000 avispas.',
            'Dividimos entre la carga por cartoncillo: 147,000 ÷ 2,500 = 58.8 cartoncillos.',
            'Redondeamos hacia arriba a 59 cartoncillos, colocándolos en sombra dentro del follaje al amanecer o atardecer para proteger las avispas del sol directo y hormigas.'
          ],
          answer: '2.45 ha; 147,000 avispas = 59 cartoncillos de Trichogramma spp.'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un huerto de aguacate Hass en Sacatepéquez inicia plena floración con intensa actividad de Apis mellifera, Melipona spp., Chrysoperla externa e Hippodamia convergens, pero aparecen brotes moderados de trips en flores. Diseña un protocolo de 3 medidas operativas que proteja a los benéficos.',
          steps: [
            'Medida 1 (Evaluación previa): muestrear flores sobre cartulina blanca cuantificando simultáneamente trips y depredadores (Orius, Chrysoperla) antes de autorizar cualquier aplicación.',
            'Medida 2 (Selectividad y horario): si se supera el umbral económico, emplear únicamente tácticas compatibles (ej. jabón potásico/aceite selectivo o Beauveria) aplicadas estrictamente al atardecer (>5:30 p.m.) cuando las abejas ya regresaron a sus colmenas.',
            'Medida 3 (Conservación): mantener cobertura vegetal con bandas florales en callejones y prohibir piretroides, neonicotinoides y organofosforados durante todo el periodo de floración.',
            'Resultado: se protege el cuajado por polinización y se previene la resurgencia secundaria de ácaros y escamas.'
          ],
          answer: 'Protocolo en 3 pilares: conteo simultáneo plaga/benéficos, insumos selectivos solo al atardecer fuera de forrajeo y cero neurotóxicos de amplio espectro en floración'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Aplastar o fumigar larvas campodeiformes de mariquita (negras con manchas naranjas) o de crisopa confundiéndolas con "gusanos plaga".',
          correction: 'Las larvas de Coccinellidae y Chrysopidae son voraces depredadoras que consumen cientos de pulgones y huevos de plagas; aprender su morfología salva aliados valiosísimos.'
        },
        {
          mistake: 'Liberar Trichogramma o crisopas al día siguiente de haber aplicado un insecticida residual de amplio espectro.',
          correction: 'Los residuos tóxicos eliminan de inmediato a los enemigos naturales liberados; siempre respeta el periodo de incompatibilidad o usa únicamente bioinsumos selectivos.'
        }
      ],
      agronomyConnection:
        'Articula la transición hacia Ecología General, Microbiología Agrícola, Agricultura Sostenible y Climáticamente Inteligente y Sistemas de Certificación Agrícola e Industrial.',
      masteryChecklist: [
        'Diferencio en campo depredadores (Coccinellidae, Chrysoperla, Orius), parasitoides (Trichogramma, Aphidius) y polinizadores (Apis, Melipona).',
        'Explico cómo la eliminación de enemigos naturales desencadena la resurgencia de plagas y cómo prevenirla mediante conservación.',
        'Calculo tasas de parasitismo (%) y dosis exactas de liberación aumentativa convirtiendo manzanas a hectáreas.'
      ],
      practiceChecks: [
        {
          id: 'ent-m7-c1',
          question: '¿Qué rasgo ecológico distingue rigurosamente a un parasitoide (como Trichogramma spp. o Aphidius colemani) frente a un depredador entomófago (como Chrysoperla externa o Hippodamia convergens)?',
          options: [
            'El parasitoide consume decenas de presas diferentes durante su fase larval; el depredador vive siempre dentro de un solo huevo',
            'La larva del parasitoide se desarrolla dentro o sobre un único hospedero y termina matándolo, mientras el depredador de vida libre caza y consume múltiples presas',
            'Los parasitoides son exclusivamente hongos y bacterias; los depredadores son únicamente abejas polinizadoras',
            'Los parasitoides solo existen en laboratorio y nunca aparecen de manera natural en cultivos de Guatemala'
          ],
          correctIndex: 1,
          explanation: 'Cada larva parasitoide completa su desarrollo en un solo individuo hospedero causándole la muerte; los depredadores cazan múltiples presas activamente.'
        },
        {
          id: 'ent-m7-c2',
          question: 'En un lote de repollo se inspeccionan 125 pulgones y se encuentran 45 momias doradas parasitadas por Aphidius spp. ¿Cuál es la tasa de parasitismo y qué fenómeno ocurre si se asperja innecesariamente un piretroide de amplio espectro?',
          options: [
            '28.0 % de parasitismo; erradicación definitiva de la plaga para todo el ciclo',
            '45.0 % de parasitismo; aumento inmediato de polinización por abejas Melipona',
            '36.0 % de parasitismo; resurgencia explosiva de la plaga por eliminación de sus enemigos naturales',
            '64.0 % de parasitismo; conversión de los pulgones en insectos holometábolos'
          ],
          correctIndex: 2,
          explanation: '45 ÷ 125 × 100 = 36.0 % de parasitismo activo; aplicar un piretroide elimina a las avispas parasitoides y desencadena la resurgencia de los pulgones.'
        }
      ]
    },
    {
      id: 'ent-m8',
      number: 8,
      level: 'Dominio',
      readingTime: '24 min',
      accentHue: '#5e2938',
      title: 'Muestreo Entomológico, Umbrales Económicos y Manejo Integrado de Plagas (MIP)',
      subtitle: 'Decisiones basadas en datos: muestreo en "W", cálculo de NDE/UE, pirámide MIP y rotación IRAC.',
      objectives: [
        'Ejecutar protocolos sistemáticos de muestreo entomológico en "W", cinco de oros y estratificado calculando incidencia (%) y densidad media.',
        'Calcular el Nivel de Daño Económico (NDE) y el Umbral Económico (UE) integrando costos de manejo, precio del cultivo, daño por insecto y eficiencia.',
        'Diseñar un programa completo de Manejo Integrado de Plagas (MIP) siguiendo los cuatro peldaños de la pirámide MIP y la rotación real de códigos IRAC.'
      ],
      fieldHook:
        'En fincas hortícolas de Jutiapa y Chimaltenango, pasar de "fumigar por calendario cada lunes" a muestrear en "W" a las 7:00 a.m., comparar contra el Umbral Económico y rotar grupos IRAC reduce entre 30 % y 50 % las aplicaciones sin sacrificar rendimiento ni inocuidad de exportación.',
      keyTerms: [
        { term: 'Nivel de Daño Económico (NDE)', definition: 'Densidad poblacional mínima de una plaga que provoca una pérdida económica igual al costo de aplicar la medida de control: NDE = C ÷ (V × I × D × K).' },
        { term: 'Umbral Económico (UE)', definition: 'Densidad poblacional operativa (usualmente 70 %–80 % del NDE) a la cual debe ejecutarse el control para frenar la plaga antes de que alcance el NDE.' },
        { term: 'Pirámide MIP', definition: 'Jerarquía de decisiones sanitarias: 1) Base preventiva/cultural → 2) Monitoreo y control físico/etológico → 3) Control biológico → 4) Control químico selectivo como último recurso.' },
        { term: 'Rotación IRAC', definition: 'Alternancia planificada entre insecticidas de distintos códigos numéricos de modo de acción (IRAC) por ventanas generacionales para retrasar la evolución de resistencia.' }
      ],
      sections: [
        {
          heading: '1. Diseño de muestreo entomológico en campo: el protocolo semanal en "W"',
          paragraphs: [
            'En entomología moderna no se fumiga "por si acaso": toda intervención nace de un muestreo representativo. El recorrido estándar en "W" (o cinco de oros) cubre uniformemente bordes y centro del lote evitando sesgos. En hortalizas se evalúan típicamente 5 estaciones × 5 plantas = 25 plantas por lote (o 5 × 10 = 50 plantas en extensivos como maíz), entre las 6:30 y las 9:30 a.m. cuando chupadores y vectores están poco móviles.',
            'Cada planta se inspecciona de forma estratificada en tres niveles: 1) brotes y flores (trips, pulgones, larvas L1–L2 y ácaros); 2) envés de hojas medias (Bemisia tabaci, minadores y posturas de huevos); y 3) cuello y zona radicular (cortadores Agrotis y gallina ciega). Simultáneamente se registran enemigos naturales (mariquitas, crisopas, momias y arañas) para calcular incidencia (%) y densidad media (x̄).'
          ]
        },
        {
          heading: '2. Fundamento económico: NDE, UE y análisis de sensibilidad',
          paragraphs: [
            'El Manejo Integrado de Plagas no busca "exterminar el último insecto" (meta ecológicamente imposible y ruinosamente cara), sino mantener la población por debajo del NIVEL DE DAÑO ECONÓMICO (NDE = C ÷ [V × I × D × K]), donde C es el costo de control por hectárea (Q/ha), V es el valor comercial de la cosecha (Q/qq), I es el daño físico por insecto, D es la pérdida de rendimiento por unidad de daño y K es la eficacia proporcional del tratamiento (ej. 0.80 para 80 %).',
            'El NDE es dinámico: si sube el precio del cultivo (V) en el mercado, el NDE baja (se toleran menos insectos porque cada quintal perdido vale más); si aumenta el costo de la aplicación (C) o sembramos una variedad más tolerante (menor D), el NDE sube. Como la población sigue creciendo mientras organizamos la aplicación, siempre se actúa al alcanzar el UMBRAL ECONÓMICO (UE), fijado operativamente en 70 %–80 % del NDE.'
          ],
          highlight: 'Principio decisorio MIP: Nunca esperes a alcanzar el Nivel de Daño Económico (NDE) para actuar: se interviene al cruzar el Umbral Económico (UE), situado por debajo del NDE, dando margen para frenar el crecimiento poblacional antes de sufrir pérdida neta.'
        },
        {
          heading: '3. La Pirámide MIP y el Manejo de Resistencia a Insecticidas (IRAC)',
          paragraphs: [
            'La PIRÁMIDE MIP integra cuatro peldaños en estricto orden de prioridad: 1) Base Preventiva y Cultural (rotación de cultivos, semilla sana, mallas antiáfidos en pilón, pepena/repela y nutrición balanceada); 2) Monitoreo en "W" y Control Físico/Etológico (trampas amarillas, azules, de feromonas y cebos selectivos); 3) Control Biológico (conservación de benéficos, liberaciones de Trichogramma y entomopatógenos como Beauveria y Bt); y 4) Control Químico Racional en el ápice, únicamente al superar el UE.',
            'Cuando el último peldaño es necesario, el ingeniero agrónomo garantiza tres normas innegociables: calibración precisa del equipo de aspersión, respeto riguroso del Período de Carencia (PC) y Límites Máximos de Residuos (LMR) para inocuidad y exportación, y ROTACIÓN REAL POR CÓDIGO IRAC entre generaciones sucesivas (rotar el número de modo de acción, jamás solo el nombre comercial de dos moléculas del mismo grupo).'
          ]
        }
      ],
      referenceTable: {
        title: 'Los 4 peldaños de la Pirámide MIP y criterios técnicos de decisión',
        headers: ['Nivel MIP', 'Tácticas concretas en Guatemala', 'Momento de aplicación', 'Indicador de éxito'],
        rows: [
          ['1. Base Preventiva / Cultural', 'Rotación de cultivos, semilla sana, mallas antiáfidos, pepena/repela, nutrición balanceada', 'Antes de siembra y durante todo el ciclo', 'Menor inóculo inicial y menor arribo de vectores'],
          ['2. Monitoreo y Control Etológico', 'Recorrido semanal en "W" (25 plantas), trampas amarillas/azules, feromonas, cebos', 'Semanal entre 6:30 y 9:30 a.m.', 'Detección temprana bajo UE y captura masiva'],
          ['3. Control Biológico', 'Conservación de mariquitas/crisopas/parasitoides, Trichogramma, Beauveria y Bt', 'Al iniciar focos en huevo y L1–L2', 'Parasitismo creciente sin resurgencia ni brotes'],
          ['4. Control Químico Racional', 'Molécula selectiva al cruzar UE, calibración, respeto PC/LMR y rotación IRAC', 'Únicamente al alcanzar o superar el UE', 'Eficacia ≥80 % sin resistencia ni residuos fuera de LMR']
        ]
      },
      formulas: [
        { label: 'Nivel de Daño Económico (NDE)', expression: 'NDE = C ÷ (V × I × D × K)', note: 'C = costo de control (Q/ha); V = valor cosecha (Q/qq); I × D = pérdida en qq/ha por insecto/planta; K = eficiencia (0–1).' },
        { label: 'Umbral Económico (UE)', expression: 'UE = (0.75 a 0.80) × NDE', note: 'Densidad de acción oportuna situada por debajo del NDE para detener la plaga antes de perder rentabilidad.' },
        { label: 'Incidencia (%) y Densidad media (x̄)', expression: 'Incidencia = (Positivas ÷ n) × 100  |  x̄ = Σ x_i ÷ n', note: 'Métricas esenciales generadas cada semana a partir del muestreo en "W".' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'En un monitoreo semanal en "W" (5 estaciones × 5 plantas = 25 plantas) en tomate en Jutiapa, los conteos totales de adultos de Bemisia tabaci por estación son 12, 8, 15, 10 y 5, registrándose presencia en 18 de las 25 plantas. Calcula la densidad media por planta y la incidencia (%).',
          steps: [
            'Sumamos los adultos captados en las 5 estaciones: 12 + 8 + 15 + 10 + 5 = 50 adultos totales.',
            'Calculamos la densidad media por planta: x̄ = 50 ÷ 25 = 2.0 adultos/planta.',
            'Calculamos la incidencia porcentual: (18 ÷ 25) × 100 = 72.0 % de plantas positivas.',
            'Conclusión: aunque la densidad media es moderada, la dispersión espacial ya cubre el 72 % del lote y exige acción inmediata por riesgo de begomovirus.'
          ],
          answer: 'Densidad media = 2.0 adultos/planta; incidencia = 72.0 %'
        },
        {
          level: 'Intermedio',
          problem: 'En maíz comercial de Escuintla, controlar cogollero cuesta C = Q 480/ha, el maíz se vende a V = Q 160/qq, cada larva/planta provoca I = 5 % de defoliación, cada 1 % de defoliación reduce D = 0.50 qq/ha (I × D = 2.5 qq/ha por larva/planta) y el tratamiento logra K = 0.80. Calcula NDE, UE (al 80 % del NDE) y recalcula el NDE si el precio sube a Q 240/qq.',
          steps: [
            'Calculamos el denominador inicial: V × I × D × K = 160 × 5 × 0.50 × 0.80 = 320 Q/ha por cada larva/planta.',
            'Calculamos el NDE: 480 ÷ 320 = 1.50 larvas/planta.',
            'Calculamos el Umbral Económico (80 % del NDE): UE = 0.80 × 1.50 = 1.20 larvas/planta.',
            'Análisis de sensibilidad con V = Q 240/qq: nuevo denominador = 240 × 5 × 0.50 × 0.80 = 480 → nuevo NDE = 480 ÷ 480 = 1.00 larva/planta (al subir el precio, toleramos menos plaga).'
          ],
          answer: 'NDE = 1.50 larvas/planta; UE = 1.20 larvas/planta (si V = Q 240/qq, el NDE baja a 1.00 larva/planta)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un productor de brócoli en Chimaltenango afirma estar rotando insecticidas contra Plutella xylostella porque alterna cada semana lambdacialotrina, cipermetrina y deltametrina. Diagnostica el error técnico y diseña un esquema real de rotación IRAC en 3 ventanas generacionales.',
          steps: [
            'Verificamos el código IRAC de los tres ingredientes activos: lambdacialotrina, cipermetrina y deltametrina son TODOS piretroides pertenecientes al mismo grupo IRAC 3A.',
            'Por lo tanto, el productor NO está rotando modo de acción y está acelerando una resistencia severa en canales de sodio.',
            'Diseño correcto por ventanas generacionales (cada ventana dura ~1 generación según grados-día) apoyado en base preventiva y monitoreo en "W": Ventana 1 → IRAC 11A (Bacillus thuringiensis en L1–L2).',
            'Ventana 2 → IRAC 5 (spinosad o spinetoram); Ventana 3 → IRAC 28 (clorantraniliprol) o IRAC 15 (benzoilurea IGR), sin repetir un mismo grupo en generaciones consecutivas.'
          ],
          answer: 'Error: los 3 son IRAC 3A (falsa rotación); rotación real sugerida: Ventana 1 IRAC 11A → Ventana 2 IRAC 5 → Ventana 3 IRAC 28 o IRAC 15'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Cambiar únicamente de marca comercial usando dos moléculas con el mismo código IRAC (ej. dos piretroides 3A distintos) creyendo que se previene la resistencia.',
          correction: 'La resistencia cruzada afecta a todo el grupo de modo de acción: la rotación verdadera se verifica SIEMPRE en el código numérico IRAC de la etiqueta.'
        },
        {
          mistake: 'Fumigar "por calendario" cada 7 días sin muestrear el lote ni comparar contra el Umbral Económico.',
          correction: 'Las aplicaciones por calendario desperdician hasta 40 % del presupuesto fitosanitario, eliminan enemigos naturales, aceleran resistencia y ponen en riesgo los LMR de exportación.'
        }
      ],
      agronomyConnection:
        'Cierra el puente hacia Estadística para la Toma de Decisiones, Economía Agrícola, Diseños Experimentales para la Agricultura, Manejo Integrado de Plagas (MIP) y Tecnología de Producción Agrícola (Agricultura de Precisión).',
      masteryChecklist: [
        'Ejecuto muestreos semanales en "W" en horario óptimo (6:30–9:30 a.m.) registrando incidencia, densidad media y benéficos.',
        'Calculo el Nivel de Daño Económico (NDE) y el Umbral Económico (UE) e interpreto cambios ante variaciones de precio o costo.',
        'Estructuro un programa completo siguiendo los 4 peldaños de la pirámide MIP con rotación genuina por códigos IRAC.'
      ],
      practiceChecks: [
        {
          id: 'ent-m8-c1',
          question: 'En un lote agrícola el costo de control es C = Q 600/ha, el precio del grano es V = Q 200/qq, cada larva/planta reduce el rendimiento en I × D = 2.0 qq/ha y la eficacia del control es K = 0.75. ¿Cuáles son el NDE y el UE (al 80 % del NDE)?',
          options: [
            'NDE = 2.00 larvas/planta y UE = 1.60 larvas/planta',
            'NDE = 1.50 larvas/planta y UE = 1.88 larvas/planta',
            'NDE = 3.00 larvas/planta y UE = 2.40 larvas/planta',
            'NDE = 0.50 larvas/planta y UE = 0.40 larvas/planta'
          ],
          correctIndex: 0,
          explanation: 'NDE = 600 ÷ (200 × 2.0 × 0.75) = 600 ÷ 300 = 2.00 larvas/planta; UE (80 %) = 0.80 × 2.00 = 1.60 larvas/planta.'
        },
        {
          id: 'ent-m8-c2',
          question: '¿Cuál práctica cumple fielmente con los cuatro peldaños de la Pirámide MIP y el manejo de resistencia IRAC?',
          options: [
            'Fumigar por calendario cada lunes alternando tres marcas diferentes de piretroides (IRAC 3A)',
            'Iniciar directamente con el químico de mayor residualidad antes de instalar trampas o muestrear',
            'Esperar a superar el doble del NDE antes de revisar el cultivo en campo',
            'Sostener base preventiva/cultural, muestrear semanalmente en "W", priorizar control biológico y usar químicos selectivos solo al cruzar el UE rotando códigos IRAC distintos entre generaciones'
          ],
          correctIndex: 3,
          explanation: 'La Pirámide MIP prioriza prevención, monitoreo con umbrales y control biológico, reservando el control químico rotado por códigos IRAC distintos como último recurso.'
        }
      ]
    }
  ],
  approvalExam: [
    {
      id: 'ex-ent-1',
      question: 'En un invernadero de tomate encuentras plagas microscópicas adultas con 8 patas, 2 regiones corporales y sin antenas tejiendo telaraña en el envés. ¿Cuál diagnóstico y decisión son correctos?',
      options: [
        'Son insectos de la clase Hexapoda (orden Thysanoptera); aplicar Bacillus thuringiensis',
        'Son arácnidos de la clase Arachnida (como Tetranychus urticae); suspender insecticidas convencionales y aplicar manejo acaricida específico',
        'Son larvas de Lepidoptera en estadio L1; esperar a que formen pupa coarctata',
        'Son crustáceos terrestres; aumentar aplicaciones semanales de piretroides'
      ],
      correctIndex: 1,
      explanation: 'Los adultos con 4 pares de patas y sin antenas son Arachnida (ácaros), no Insecta; requieren manejo acaricida y conservación de depredadores.',
      courseName: 'Entomología General'
    },
    {
      id: 'ex-ent-2',
      question: '¿Qué correspondencia entre orden, modificación alar, aparato bucal y daño en campo es 100 % correcta?',
      options: [
        'Hemiptera → élitros duros → aparato masticador → defoliación en ventanas',
        'Diptera → hemiélitros → aparato raspador-chupador → plateado foliar',
        'Lepidoptera adulto → halterios → aparato masticador → barrenado de tallos',
        'Coleoptera → élitros y masticador (defoliación/barrenado); Hemiptera Heteroptera → hemiélitros y picador-chupador (succión/vectores); Diptera → 1 par alas + halterios'
      ],
      correctIndex: 3,
      explanation: 'Coleoptera porta élitros y aparato masticador; Hemiptera Heteroptera porta hemiélitros y estiletes picadores-chupadores; Diptera conserva un par de alas y halterios.',
      courseName: 'Entomología General'
    },
    {
      id: 'ex-ent-3',
      question: '¿Por qué Bacillus thuringiensis (IRAC 11A) es seguro para mamíferos pero letal en larvas de Lepidoptera, y cómo actúan los IGR inhibidores de quitina (IRAC 15)?',
      options: [
        'Las toxinas Cry de Bt requieren el pH alcalino y receptores del mesenterón larval; los IGR (IRAC 15) bloquean la síntesis de nueva cutícula causando la muerte durante la muda',
        'Bt asfixia los espiráculos traqueales; los IGR paralizan el cerebro en menos de 10 minutos',
        'Bt requiere pH ácido en la hemolinfa; los IGR disuelven la celulosa de la planta',
        'Ambos actúan exclusivamente sobre los receptores de rianodina musculares de los adultos'
      ],
      correctIndex: 0,
      explanation: 'Bt se activa en el mesenterón alcalino (pH 9–11) de larvas masticadoras, mientras los IGR del grupo IRAC 15 impiden depositar quitina nueva al mudar.',
      courseName: 'Entomología General'
    },
    {
      id: 'ex-ent-4',
      question: 'Una plaga agrícola (T_b = 10 °C, K = 360 °C·día) evoluciona durante un ciclo de 100 días en Costa Sur (T_media = 28 °C) frente al Altiplano (T_media = 16 °C). ¿Cuántas generaciones completa en cada zona?',
      options: [
        '1.0 generación en Costa Sur y 5.0 generaciones en el Altiplano',
        '2.5 generaciones en ambas regiones por ser la misma especie',
        '5.0 generaciones en Costa Sur (1,800 °C·día) frente a 1.67 generaciones en el Altiplano (600 °C·día)',
        '18.0 generaciones en Costa Sur frente a 6.0 generaciones en el Altiplano'
      ],
      correctIndex: 2,
      explanation: 'Costa Sur: (28 − 10) × 100 = 1,800 ÷ 360 = 5.0 generaciones; Altiplano: (16 − 10) × 100 = 600 ÷ 360 = 1.67 generaciones.',
      courseName: 'Entomología General'
    },
    {
      id: 'ex-ent-5',
      question: '¿A qué orden pertenecen la broca del café (Hypothenemus hampei) y el picudo de la vaina del frijol (Trichapion godmani), y cuál es la ventana clave para controlarlos?',
      options: [
        'Orden Coleoptera (holometábolos); broca mediante pepena/repela y posición A–B, y picudo desde prefloración–floración (R5–R6) antes de la oviposición en vaina',
        'Orden Lepidoptera (hemimetábolos); ambos se controlan exclusivamente en bodega tras la trilla',
        'Orden Hemiptera (paurometábolos); se controlan cuando la larva ya penetró la almendra o la vaina madura',
        'Orden Diptera (holometábolos); se monitorean con trampas Jackson con trimedlure'
      ],
      correctIndex: 0,
      explanation: 'Tanto H. hampei (Curculionidae) como T. godmani (Brentidae) son Coleoptera barrenadores cuyo control eficaz exige intervenir antes de que entren al grano o vaina.',
      courseName: 'Entomología General'
    },
    {
      id: 'ex-ent-6',
      question: '¿Qué pareja de herramientas de monitoreo y diagnóstico distingue adecuadamente a los vectores Hemiptera (Bemisia tabaci / Dalbulus maidis) de la plaga cuarentenaria Ceratitis capitata (Diptera)?',
      options: [
        'Trampas azules para Ceratitis capitata y conteo de pupas obtectas para Bemisia tabaci',
        'Golpeteo de raíces para Dalbulus maidis y prueba de flujo bacteriano para Ceratitis capitata',
        'Revisión temprana del envés/cogollo y trampas amarillas para Bemisia y Dalbulus (vectores vasculares), frente a trampas Jackson con trimedlure e índice MTD para Ceratitis capitata',
        'Trampas de luz nocturna para Bemisia tabaci y pepena de vainas secas para Dalbulus maidis'
      ],
      correctIndex: 2,
      explanation: 'Los vectores hemípteros se evalúan al amanecer en follaje/cogollo y con trampas amarillas, mientras Ceratitis capitata se vigila con trampas Jackson y el índice MTD.',
      courseName: 'Entomología General'
    },
    {
      id: 'ex-ent-7',
      question: 'Un productor necesita liberar Trichogramma spp. a 50,000 avispas/ha en 2.0 manzanas (1 mz = 0.70 ha) y además conservar Chrysoperla y abejas Melipona en el lote. ¿Cuántas avispas requiere y qué medida de conservación es esencial?',
      options: [
        '50,000 avispas; aplicar piretroides al mediodía para limpiar el lote antes de liberar',
        '100,000 avispas; eliminar toda floración perimetral alrededor del cultivo',
        '35,000 avispas; mezclar los cartoncillos con un organofosforado en el tanque de aspersión',
        '70,000 avispas (1.40 ha × 50,000); mantener bandas florales y evitar neurotóxicos de amplio espectro durante floración y post-liberación'
      ],
      correctIndex: 3,
      explanation: '2.0 mz × 0.70 ha/mz = 1.40 ha; 1.40 × 50,000 = 70,000 avispas, protegiendo a parasitoides, crisopas y abejas mediante selectividad y bandas florales.',
      courseName: 'Entomología General'
    },
    {
      id: 'ex-ent-8',
      question: 'En un programa MIP basado en muestreo semanal en "W", ¿por qué se interviene al alcanzar el Umbral Económico (UE) y cómo se ejecuta una rotación IRAC válida?',
      options: [
        'El UE siempre es mayor que el NDE; la rotación válida consiste en cambiar de marca comercial dentro del grupo IRAC 3A',
        'El UE (70 %–80 % del NDE) permite frenar la plaga antes de sufrir pérdida neta; la rotación válida alterna códigos numéricos IRAC distintos entre generaciones sucesivas (ej. 11A → 5 → 28)',
        'El UE se calcula ignorando el precio del cultivo; la rotación IRAC consiste en mezclar tres piretroides en la misma bomba',
        'En la pirámide MIP el control químico ocupa la base preventiva y el muestreo en "W" es opcional'
      ],
      correctIndex: 1,
      explanation: 'Actuar al cruzar el UE evita que la población creciente alcance el NDE, y rotar grupos IRAC distintos entre generaciones frena la resistencia cruzada.',
      courseName: 'Entomología General'
    }
  ]
};
