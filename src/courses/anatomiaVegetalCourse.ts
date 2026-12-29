import type { DeepProgressiveCourse } from '../progressiveCourses';

export const ANATOMIA_VEGETAL_COURSE: DeepProgressiveCourse = {
  courseName: 'Anatomía y Morfología Vegetal',
  tagline:
    'Ruta universitaria en 8 módulos: de la célula vegetal y meristemos hasta xilema, floema, raíz, tallo, monocotiledóneas vs. dicotiledóneas, anatomía foliar C3/C4/CAM, flor, fruto e injertos.',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [
    {
      id: 'ana-m1',
      number: 1,
      level: 'Desde Cero',
      readingTime: '18 min',
      accentHue: '#1f6b3e',
      title: 'La Célula Vegetal Especializada, Pared Celular y Organización Tisular',
      subtitle: 'Cómo la arquitectura de la pared primaria, la pared secundaria lignificada, las vacuolas y los plasmodesmos construye los tejidos vegetales.',
      objectives: [
        'Diferenciar la composición química y función mecánica de la lámina media, la pared primaria y la pared secundaria lignificada en órganos cultivados.',
        'Explicar el papel de los plasmodesmos, las punteaduras y la gran vacuola central en el transporte simplástico, apoplástico y la presión de turgencia.',
        'Relacionar la proporción superficie/volumen celular y el potencial hídrico con el crecimiento, la absorción y la firmeza de hortalizas y brotes jóvenes.'
      ],
      fieldHook:
        'En los invernaderos de tomate (Solanum lycopersicum) de Chimaltenango y Sacatepéquez, una falta puntual de calcio debilita la lámina media de pectato de calcio y desata la pudrición apical del fruto; mientras tanto, un tallo joven de ejote se dobla sin romperse gracias a su pared primaria flexible y un cafeto adulto resiste vientos fuertes gracias a la lignina de su pared secundaria.',
      keyTerms: [
        { term: 'Pared Celular Primaria', definition: 'Capa delgada y elástica de microfibrillas de celulosa, hemicelulosa y pectinas depositada mientras la célula crece y se expande.' },
        { term: 'Pared Celular Secundaria', definition: 'Capa gruesa y rígida depositada por dentro de la pared primaria al cesar el crecimiento, impregnada con lignina en tejidos de sostén y conducción.' },
        { term: 'Lámina Media', definition: 'Capa cementante rica en pectatos de calcio y magnesio que une firmemente las paredes primarias de dos células vegetales adyacentes.' },
        { term: 'Plasmodesmos', definition: 'Canales citoplasmáticos microscópicos que atraviesan las paredes celulares y conectan células vecinas formando la vía continua del simplasto.' }
      ],
      sections: [
        {
          heading: '1. Arquitectura de la pared celular: lámina media, pared primaria y secundaria',
          paragraphs: [
            'La diferencia anatómica más profunda entre una célula vegetal y una animal es la presencia de una PARED CELULAR estructurada en capas sucesivas. Entre dos células vecinas se forma primero la lámina media, un cemento péctico rico en pectatos de calcio (Ca²⁺) y magnesio (Mg²⁺) que mantiene cohesionado el tejido. Hacia adentro de la lámina media cada célula secreta su pared primaria, compuesta por microfibrillas de celulosa (polímero β-1,4 de glucosa) embebidas en una matriz hidratada de hemicelulosas, pectinas y proteínas estructurales que permite el alargamiento controlado durante el crecimiento.',
            'Cuando ciertas células especializadas (como fibras del esclerénquima o vasos del xilema) concluyen su expansión, depositan por dentro de la pared primaria una PARED SECUNDARIA mucho más gruesa organizada en tres subcapas (S1, S2 y S3) con orientación cruzada de celulosa. Esta pared suele impregnarse con lignina (un polímero fenólico hidrofóbico extremadamente resistente a la compresión y a la degradación microbiana), o bien con suberina en el súber y cutina en la epidermis para impermeabilizar el órgano.'
          ],
          highlight: 'Principio agronómico clave: Sin calcio disponible en la solución del suelo ni transpiración regular, la lámina media no forma puentes estables de pectato de calcio y los tejidos en expansión colapsan (pudrición apical en tomate y chile pimiento).'
        },
        {
          heading: '2. Comunicación intercelular: punteaduras, plasmodesmos, simplasto y apoplasto',
          paragraphs: [
            'Aunque la pared celular otorga soporte mecánico, las células vegetales nunca viven aisladas. En zonas delgadas de la pared llamadas campos primarios de punteaduras —y en pares de punteaduras simples o areoladas en paredes secundarias— se concentran miles de PLASMODESMOS, finos puentes de membrana plasmática y retículo endoplasmático (desmotúbulo) que enlazan directamente el citoplasma de células contiguas.',
            'Esta arquitectura define dos grandes rutas de transporte a través de los órganos vegetales: 1) la vía del SIMPLASTO, donde agua, azúcares, iones, hormonas y señales moleculares viajan de citoplasma en citoplasma a través de plasmodesmos; y 2) la vía del APOPLASTO, formada por el continuo de paredes celulares porosas y espacios intercelulares sin atravesar membranas plasmáticas. Ambos circuitos explican cómo se mueven nutrientes minerales, reguladores de crecimiento y agroquímicos sistémicos dentro del cultivo.'
          ]
        },
        {
          heading: '3. Protoplasto especializado y transición hacia la organización tisular',
          paragraphs: [
            'En el interior de una célula parenquimática madura, la GRAN VACUOLA CENTRAL rodeada por su membrana (tonoplasto) ocupa entre el 80 % y el 90 % del volumen total. Al acumular agua y solutos osmóticos genera la presión de turgencia (Ψp) que mantiene erguidos los tallos herbáceos, expande las hojas jóvenes y almacena pigmentos antociánicos, ácidos orgánicos y metabolitos defensivos.',
            'Complementan el protoplasto los plástidos interconvertibles: cloroplastos fotosintéticos en tejidos verdes, cromoplastos ricos en carotenoides y licopeno en frutos maduros de tomate y chile, y amiloplastos cargados de almidón en tubérculos de papa y semillas de maíz. Cuando células con origen, pared y función común se agrupan forman tejidos simples (un solo tipo celular, como el parénquima) o tejidos complejos (varios tipos celulares coordinados, como el xilema y el floema), que a su vez ensamblan raíces, tallos, hojas, flores y frutos.'
          ]
        }
      ],
      referenceTable: {
        title: 'Comparación estructural de las capas de la pared celular y conexiones intercelulares',
        headers: ['Estructura', 'Composición principal', 'Propiedad clave', 'Importancia en cultivos'],
        rows: [
          ['Lámina media', 'Pectinas y pectatos de Ca²⁺ y Mg²⁺', 'Adhesión intercelular cementante', 'Firmeza de frutos; su déficit causa pudrición apical en tomate y chile'],
          ['Pared primaria', 'Celulosa (25–30 %), hemicelulosa, pectinas y agua', 'Delgada, elástica y extensible', 'Permite expansión celular en brotes, hojas tiernas y hortalizas crujientes'],
          ['Pared secundaria (S1–S3)', 'Alta celulosa (45–60 %) impregnada con lignina', 'Gruesa, rígida, impermeable y resistente', 'Sostén de cafetos y frutales; evita el colapso del xilema bajo tensión'],
          ['Plasmodesmos y punteaduras', 'Canales citoplasmáticos y adelgazamientos de pared', 'Comunicación simplástica rápida', 'Transporte de sacarosa, hormonas y señales; ruta también usada por virus vegetales']
        ]
      },
      formulas: [
        { label: 'Relación superficie / volumen (célula cúbica)', expression: 'S / V = (6 · L²) / L³ = 6 / L', note: 'Al crecer la longitud de arista L, disminuye el área de intercambio disponible por unidad de volumen.' },
        { label: 'Potencial hídrico celular', expression: 'Ψw = Ψs + Ψp', note: 'Suma del potencial osmótico (Ψs ≤ 0) y la presión de turgencia (Ψp ≥ 0, en MPa); el agua fluye siempre de mayor a menor Ψw.' },
        { label: 'Volumen vacuolar en célula parenquimática', expression: 'V_vacuola = f_vac · V_célula', note: 'En células maduras la vacuola ocupa típicamente 80 %–90 % del volumen total (f_vac = 0.80–0.90).' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Compara la relación superficie/volumen (S/V) entre una célula meristemática cúbica de L₁ = 10 µm y una célula parenquimática cúbica de L₂ = 100 µm.',
          steps: [
            'Aplicamos la fórmula geométrica S / V = 6 / L para cada célula.',
            'Para la célula meristemática (L₁ = 10 µm): S / V₁ = 6 / 10 = 0.60 µm⁻¹.',
            'Para la célula parenquimática (L₂ = 100 µm): S / V₂ = 6 / 100 = 0.06 µm⁻¹.',
            'Dividimos ambos valores: 0.60 / 0.06 = 10. La célula pequeña posee diez veces más superficie relativa para intercambio metabólico.'
          ],
          answer: '0.60 µm⁻¹ vs. 0.06 µm⁻¹ (la célula meristemática tiene 10 veces mayor área de intercambio por unidad de volumen)'
        },
        {
          level: 'Intermedio',
          problem: 'Una célula foliar de café presenta Ψs = −1.15 MPa y Ψp = +0.75 MPa. Calcula su potencial hídrico (Ψw) y predice hacia dónde fluirá el agua si se sumerge en una solución salina de Ψw_ext = −0.85 MPa.',
          steps: [
            'Calculamos el potencial hídrico interno: Ψw = Ψs + Ψp = −1.15 + 0.75 = −0.40 MPa.',
            'Comparamos el potencial interno (−0.40 MPa) con el externo (−0.85 MPa).',
            'Como −0.40 MPa es MAYOR (menos negativo) que −0.85 MPa, el gradiente empuja el agua desde el interior celular hacia la solución salina.',
            'Al salir el agua, disminuye la presión de turgencia Ψp y sobreviene pérdida de firmeza (plasmólisis incipiente al llegar a Ψp = 0).'
          ],
          answer: 'Ψw = −0.40 MPa; el agua sale de la célula hacia la solución externa provocando pérdida de turgencia'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Una célula parenquimática cilíndrica de pulpa de tomate mide r = 50 µm y h = 120 µm, con una fracción vacuolar f_vac = 0.85. Calcula el volumen celular total, el volumen de la vacuola y el volumen restante ocupado por citoplasma, núcleo, plástidos y pared.',
          steps: [
            'Calculamos el volumen del cilindro celular: V_célula = π · r² · h = π × (50)² × 120 = 300,000 · π ≈ 942,478 µm³.',
            'Obtenemos el volumen de la vacuola central: V_vacuola = 0.85 × 942,478 ≈ 801,106 µm³.',
            'Calculamos el volumen remanente (15 %): V_resto = 942,478 − 801,106 = 141,372 µm³.',
            'Interpretamos el resultado: al concentrar el 85 % del volumen en agua y solutos vacuolares, la célula expande rápidamente el fruto con bajo gasto metabólico de citoplasma.'
          ],
          answer: 'V_célula ≈ 942,478 µm³; V_vacuola ≈ 801,106 µm³ (85 %); resto ≈ 141,372 µm³ (15 %)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Creer que todas las células vegetales desarrollan pared secundaria lignificada al madurar.',
          correction: 'Solo las células de sostén rígido y conducción hídrica (esclerénquima y xilema) depositan pared secundaria lignificada; el parénquima y el colénquima conservan únicamente pared primaria.'
        },
        {
          mistake: 'Confundir la vía apoplástica con la vía simplástica en el movimiento interno de agua y nutrientes.',
          correction: 'El apoplasto circula por paredes celulares y espacios intercelulares sin cruzar membranas; el simplasto viaja por el citoplasma conectado a través de los plasmodesmos.'
        }
      ],
      agronomyConnection:
        'Sienta las bases celulares y estructurales para comprender Bioquímica, Fisiología Vegetal y Producción Agrícola II (Hortalizas).',
      masteryChecklist: [
        'Diferencio lámina media, pared primaria y pared secundaria según su composición química y rol mecánico en los cultivos.',
        'Explico la diferencia entre transporte simplástico (plasmodesmos) y apoplástico (paredes celulares) dentro de un órgano vegetal.',
        'Calculo el potencial hídrico celular (Ψw = Ψs + Ψp) y la relación S/V para interpretar la turgencia y el crecimiento tisular.'
      ],
      practiceChecks: [
        {
          id: 'ana-m1-c1',
          question: 'En frutos de tomate bajo invernadero, una deficiencia localizada de calcio provoca pudrición apical porque se debilita directamente una capa cementante intercelular. ¿Cuál es esa estructura y su componente principal?',
          options: [
            'La lámina media, rica en pectatos de calcio que cohesionan las paredes de células vecinas',
            'La subcapa S3 de la pared secundaria, compuesta exclusivamente de lignina hidrofóbica',
            'La membrana del tonoplasto, responsable de sintetizar microfibrillas de celulosa pura',
            'La cutícula epidérmica, encargada de unir los cloroplastos dentro del citoplasma'
          ],
          correctIndex: 0,
          explanation: 'La lámina media une células adyacentes mediante pectatos de calcio; sin suficiente Ca²⁺ los tejidos en rápida expansión colapsan.'
        },
        {
          id: 'ana-m1-c2',
          question: '¿Qué estructura anatómica conecta directamente el citoplasma de dos células vegetales adyacentes a través de sus paredes, haciendo posible la vía del simplasto?',
          options: [
            'Los estomas de la epidermis abaxial',
            'Las microfibrillas de lignina de la capa S2',
            'Los plasmodesmos dispuestos en campos de punteaduras',
            'Los amiloplastos de reserva del parénquima'
          ],
          correctIndex: 2,
          explanation: 'Los plasmodesmos son puentes citoplasmáticos que atraviesan la pared celular y constituyen el circuito continuo del simplasto.'
        }
      ]
    },
    {
      id: 'ana-m2',
      number: 2,
      level: 'Introducción',
      readingTime: '20 min',
      accentHue: '#2d6a36',
      title: 'Meristemos, Tejidos Fundamentales y Sistema Dérmico',
      subtitle: 'Dónde nace el crecimiento continuo de las plantas y cómo se especializan parénquima, colénquima, esclerénquima, epidermis y peridermis.',
      objectives: [
        'Distinguir los meristemos apicales, intercalares y laterales (cámbium vascular y felógeno) según su ubicación y tipo de crecimiento primario o secundario.',
        'Comparar la estructura celular, tipo de pared y función mecánica del parénquima, colénquima y esclerénquima en órganos herbáceos y leñosos.',
        'Analizar el papel protector de la epidermis (cutícula y tricomas) y de la peridermis (súber) frente a desecación, radiación y patógenos.'
      ],
      fieldHook:
        'En cafetales de Alta Verapaz y Huehuetenango, la poda de recepa activa yemas axilares con meristemos latentes que renuevan toda la copa; en la Costa Sur, los meristemos intercalares en la base de los entrenudos de caña de azúcar permiten que un tallo encamado vuelva a erguirse, mientras la peridermis suberizada de la papa en San Marcos protege al tubérculo tras la cosecha.',
      keyTerms: [
        { term: 'Meristemo Apical', definition: 'Tejido embrionario indiferenciado en los extremos de tallos y raíces (protodermis, meristemo fundamental y procámbium) que genera el crecimiento primario en longitud.' },
        { term: 'Meristemos Laterales', definition: 'Cilindros meristemáticos secundarios que engrosan el órgano: el cámbium vascular forma xilema y floema secundarios y el felógeno produce la peridermis.' },
        { term: 'Parénquima', definition: 'Tejido fundamental vivo de paredes primarias delgadas y alta totipotencia; ejecuta fotosíntesis (clorénquima), almacenamiento, aireación (aerénquima) y cicatrización.' },
        { term: 'Colénquima y Esclerénquima', definition: 'Tejidos de sostén complementarios: el colénquima es vivo y flexible (pared primaria celulósico-péctica), mientras el esclerénquima es muerto en madurez y rígido (lignificado).' }
      ],
      sections: [
        {
          heading: '1. Meristemos: los motores del crecimiento indeterminado',
          paragraphs: [
            'A diferencia de los animales, las plantas conservan poblaciones permanentes de células embrionarias en activa división mitótica llamadas MERISTEMOS. Los meristemos apicales del brote y de la raíz originan tres meristemos primarios —protodermis (epidermis), meristemo fundamental (córtex y médula) y procámbium (tejidos vasculares primarios)— que impulsan la elongación y el desarrollo de hojas y flores.',
            'En gramíneas estratégicas como maíz, caña de azúcar y pastos forrajeros, además actúan los MERISTEMOS INTERCALARES situados en la base de entrenudos y láminas foliares, lo que permite que el pasto rebrote tras el pastoreo o que un tallo encamado se enderece por crecimiento diferencial. Por su parte, las plantas leñosas dicotiledóneas activan dos meristemos laterales secundarios: el cámbium vascular (conducción y madera) y el felógeno o cámbium suberoso (corteza externa protectora).'
          ],
          highlight: 'Dato clave en agronomía: El crecimiento indeterminado sostenido por meristemos y la totipotencia del parénquima permiten podar, recepar, acodar, injertar y propagar plantas por esquejes o cultivo in vitro.'
        },
        {
          heading: '2. Sistema fundamental: parénquima, colénquima y esclerénquima',
          paragraphs: [
            'El PARÉNQUIMA es el tejido más abundante y metabólicamente activo de la planta. Según el órgano, se especializa en clorénquima (rico en cloroplastos en hojas y tallos verdes), parénquima de reserva (almidón en papa, aceites en aguacate, sacarosa en caña), aerénquima (grandes espacios intercelulares que conducen O₂ hacia raíces sumergidas de arroz) y parénquima cicatrizante que origina callo tras heridas o injertos.',
            'Para sostener su arquitectura, la planta combina dos tejidos mecánicos distintos: 1) el COLÉNQUIMA (angular, laminar o lagunar), formado por células vivas con paredes primarias irregularmente engrosadas en celulosa y pectinas que brindan resistencia flexible en órganos aún en crecimiento (los "hilos" crujientes del pecíolo de apio y brotes jóvenes); y 2) el ESCLERÉNQUIMA, cuyas células mueren al madurar dejando gruesas paredes secundarias lignificadas, sea como fibras alargadas (maguey, cáñamo, vainas maduras) o como esclereidas isodiamétricas (la textura arenosa de la pera y el hueso del durazno).'
          ]
        },
        {
          heading: '3. Sistema dérmico: epidermis primaria y peridermis secundaria',
          paragraphs: [
            'La EPIDERMIS recubre todos los órganos con crecimiento primario formando usualmente una sola capa de células vivas sin cloroplastos (excepto las células oclusivas estomáticas). Secreta hacia el exterior una cutícula hidrofóbica de cutina y ceras epicuticulares que limita la pérdida no controlada de agua, y a menudo proyecta tricomas (pelos epidérmicos) unicelulares o glandulares que reflejan radiación solar excesiva y disuaden insectos plaga en tomate, frijol y tabaco.',
            'Cuando un tallo, raíz o tubérculo experimenta crecimiento secundario, la epidermis se fisura y es reemplazada por la PERIDERMIS, un tejido dérmico complejo de tres capas generadas por el felógeno: hacia afuera produce súber o corcho (células muertas impregnadas de suberina impermeable) y hacia adentro forma una fina capa viva llamada felodermis. En papa, el curado poscosecha estimula la actividad del felógeno para sellar raspones con súber de herida.'
          ]
        }
      ],
      referenceTable: {
        title: 'Clasificación comparativa de tejidos fundamentales y dérmicos',
        headers: ['Tejido', 'Estado en madurez', 'Tipo de pared celular', 'Función y ejemplo agrícola'],
        rows: [
          ['Parénquima', 'Vivo y totipotente', 'Primaria delgada (celulosa)', 'Fotosíntesis, reserva (papa, maíz), aerénquima (arroz) y cicatrización'],
          ['Colénquima', 'Vivo y elástico', 'Primaria gruesa (celulosa y pectina)', 'Sostén flexible de brotes jóvenes y pecíolos (apio, tallo de tomate tierno)'],
          ['Esclerénquima', 'Muerto en madurez', 'Secundaria gruesa lignificada', 'Sostén rígido permanente: fibras (henequén) y esclereidas (hueso de durazno)'],
          ['Epidermis', 'Vivo (1 capa típica)', 'Primaria + cutícula cerosa externa', 'Protección primaria, estomas y tricomas defensivos en hojas y frutos jóvenes'],
          ['Peridermis', 'Súber muerto; felógeno y felodermis vivos', 'Pared impregnada con suberina', 'Corteza protectora secundaria en troncos de café/aguacate y piel de tubérculo de papa']
        ]
      },
      formulas: [
        { label: 'Tasa absoluta de elongación meristemática (TAE)', expression: 'TAE = (L₂ − L₁) / (t₂ − t₁)', note: 'Cuantifica el ritmo de crecimiento primario de un brote o raíz en cm/día o mm/día.' },
        { label: 'Proliferación celular mitótica', expression: 'N(t) = N₀ · 2^(t / g)', note: 'Estima el número de células generadas tras un tiempo t con duración de ciclo mitótico g.' },
        { label: 'Peso comercial salvado por suberización', expression: 'ΔM_ahorrada = M_lote · (%Pérdida_sin_curar − %Pérdida_curada) / 100', note: 'Evalúa el beneficio directo del curado de peridermis en almacenamiento de papa y camote.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Un brote de café recepado (meristemo apical en crecimiento activo) mide L₁ = 4.5 cm a los 15 días de brotación y alcanza L₂ = 28.5 cm a los 45 días. Calcula su tasa absoluta de elongación (TAE).',
          steps: [
            'Calculamos el incremento de longitud: ΔL = L₂ − L₁ = 28.5 − 4.5 = 24.0 cm.',
            'Calculamos el intervalo de tiempo transcurrido: Δt = 45 − 15 = 30 días.',
            'Aplicamos la fórmula: TAE = 24.0 cm / 30 días = 0.80 cm/día.',
            'Convertimos a milímetros por día multiplicando por 10: 0.80 × 10 = 8.0 mm/día.'
          ],
          answer: '0.80 cm/día (equivalente a 8.0 mm/día)'
        },
        {
          level: 'Intermedio',
          problem: 'En el meristemo apical radicular de frijol, N₀ = 250 células inician divisiones mitóticas sincrónicas con un ciclo celular de g = 12 h. ¿Cuántas células existirán tras t = 48 h?',
          steps: [
            'Determinamos el número de rondas mitóticas: t / g = 48 h / 12 h = 4 generaciones.',
            'Calculamos el factor de multiplicación exponencial: 2⁴ = 16.',
            'Multiplicamos por la población inicial: N(48) = 250 × 16 = 4,000 células.',
            'Concluimos que una rápida división meristemática explica el vigor inicial de la radícula en suelos bien aireados.'
          ],
          answer: '4,000 células generadas en 48 horas'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En San Marcos se almacenan dos lotes de 500 kg de papa (Solanum tuberosum). El lote A (sin curado de peridermis) pierde 8.5 % de peso en 30 días; el lote B (curado 12 días a 16 °C y 88 % HR para activar el felógeno y formar súber de herida) pierde solo 2.0 %. ¿Cuántos kilogramos comerciales salva la suberización?',
          steps: [
            'Calculamos la pérdida del lote A sin curar: 500 kg × 0.085 = 42.5 kg perdidos por deshidratación y podredumbres.',
            'Calculamos la pérdida del lote B curado: 500 kg × 0.020 = 10.0 kg.',
            'Obtenemos el ahorro neto: ΔM_ahorrada = 42.5 − 10.0 = 32.5 kg.',
            'Verificamos el porcentaje salvado: (32.5 / 500) × 100 = 6.5 % del peso comercial del lote.'
          ],
          answer: '32.5 kg comerciales salvados por cada 500 kg almacenados (6.5 % neto)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Confundir colénquima con esclerénquima únicamente porque ambos desempeñan función de sostén.',
          correction: 'El colénquima consta de células vivas con pared primaria flexible (permite crecimiento); el esclerénquima consta de células muertas con pared secundaria lignificada y rígida.'
        },
        {
          mistake: 'Pensar que el felógeno genera xilema y floema secundarios en el tronco de un frutal.',
          correction: 'El felógeno origina exclusivamente la peridermis (súber externo y felodermis interna); el tejido que forma xilema y floema secundarios es el cámbium vascular.'
        }
      ],
      agronomyConnection:
        'Fundamenta la identificación tisular y el manejo de podas, cicatrización y viveros en Botánica Sistemática, Propagación de Plantas y Producción Agrícola I (Flores y Frutos).',
      masteryChecklist: [
        'Distingo meristemos apicales, intercalares y laterales (cámbium vascular y felógeno) según su ubicación y función.',
        'Diferencio en campo y microscopio parénquima, colénquima y esclerénquima por el tipo de pared y viabilidad celular.',
        'Explico cómo la cutícula epidérmica y el súber de la peridermis protegen cultivos y cosechas frente a deshidratación.'
      ],
      practiceChecks: [
        {
          id: 'ana-m2-c1',
          question: 'Cuando un viento fuerte acama una plantación joven de caña de azúcar en la Costa Sur, los tallos logran curvarse y volver a erguirse por crecimiento diferencial en la base de los entrenudos. ¿Qué tipo de meristemo hace posible esta respuesta?',
          options: [
            'El felógeno suberoso de la peridermis',
            'El cámbium vascular interfascicular',
            'El meristemo apical de la caliptra radicular',
            'El meristemo intercalar característico de las gramíneas'
          ],
          correctIndex: 3,
          explanation: 'Las gramíneas (maíz, caña, pastos) poseen meristemos intercalares en la base de entrenudos y hojas que permiten elongación rápida y enderezamiento.'
        },
        {
          id: 'ana-m2-c2',
          question: '¿Qué pareja de características distingue correctamente al colénquima del esclerénquima en órganos vegetales?',
          options: [
            'El colénquima está muerto en madurez y lignificado; el esclerénquima está vivo y carece de lignina',
            'El colénquima posee células vivas con pared primaria flexible; el esclerénquima posee células muertas con pared secundaria lignificada y rígida',
            'El colénquima conduce agua bajo tensión negativa; el esclerénquima trasloca sacarosa por flujo de presión',
            'Ambos tejidos carecen de pared celular y se ubican exclusivamente en el ápice de la raíz'
          ],
          correctIndex: 1,
          explanation: 'El colénquima brinda sostén flexible con células vivas de pared primaria gruesa, mientras el esclerénquima da rigidez permanente mediante células muertas lignificadas.'
        }
      ]
    },
    {
      id: 'ana-m3',
      number: 3,
      level: 'Fundamentos',
      readingTime: '22 min',
      accentHue: '#215e52',
      title: 'Tejidos Vasculares Complejos: Xilema, Floema y Cámbium Vascular',
      subtitle: 'La red hidráulica y energética de la planta: transporte de agua por cohesión-tensión, traslocación de fotoasimilados por flujo de presión y crecimiento secundario.',
      objectives: [
        'Describir los tipos celulares del xilema (traqueidas, elementos de vaso, fibras y parénquima) y el mecanismo físico de cohesión-tensión.',
        'Explicar la estructura funcional del floema (elementos de tubo criboso y células acompañantes) y la hipótesis del flujo de presión de Münch.',
        'Aplicar la ley de Hagen-Poiseuille y la polaridad del cámbium vascular para evaluar vulnerabilidad a cavitación, anillado y taponamientos vasculares.'
      ],
      fieldHook:
        'En huertos de aguacate Hass de Sacatepéquez y cafetales de Antigua, un corte anular profundo que retira la corteza (floema) bloquea el envío de azúcares a las raíces y mata el árbol lentamente aunque la copa luzca verde semanas; en cambio, si una embolia o patógeno tapona los vasos del xilema, la planta se marchita en cuestión de horas bajo el sol del mediodía.',
      keyTerms: [
        { term: 'Xilema', definition: 'Tejido conductor complejo con células conductoras muertas y lignificadas en madurez (traqueidas y elementos de vaso) que transporta agua y minerales de raíz a hoja.' },
        { term: 'Floema', definition: 'Tejido conductor vivo integrado por elementos de tubo criboso anucleados y células acompañantes nucleadas que traslocan sacarosa, aminoácidos y hormonas entre fuentes y sumideros.' },
        { term: 'Teoría de Cohesión-Tensión', definition: 'Mecanismo pasivo que eleva la savia xilemática impulsado por la transpiración foliar, la cohesión por puentes de hidrógeno entre moléculas de agua y su adhesión a paredes lignificadas.' },
        { term: 'Flujo de Presión (Münch)', definition: 'Mecanismo mediante el cual la carga activa de sacarosa en hojas fuente atrae agua osmóticamente desde el xilema, eleva la turgencia y empuja el flujo másico hacia frutos y raíces sumidero.' }
      ],
      sections: [
        {
          heading: '1. Xilema: ingeniería hidráulica bajo tensión negativa',
          paragraphs: [
            'El XILEMA es un tejido complejo formado por elementos traqueales conductores, fibras de sostén y parénquima axial y radial. Sus células conductoras pierden el protoplasto al madurar y quedan como conductos huecos reforzados con anillos, hélices o paredes reticuladas de lignina capaces de resistir el colapso bajo fuerte succión. Existen dos tipos: 1) TRAQUEIDAS, células largas y estrechas con extremos cerrados comunicadas por punteaduras areoladas (únicas en gimnospermas como pinos y cipreses, y también presentes en angiospermas); y 2) ELEMENTOS DE VASO, tubos cortos y anchos con placas de perforación abiertas en sus extremos que forman vasos continuos de altísima conductividad en angiospermas.',
            'El ascenso de la savia bruta (agua e iones minerales) no consume ATP celular: es impulsado por la evaporación en las hojas (transpiración), que crea tensión negativa transmitida por toda la columna continua de agua gracias a los puentes de hidrógeno (cohesión). Existe un compromiso evolutivo clave: vasos más anchos multiplican el caudal a la cuarta potencia del radio (r⁴), pero ante sequía extrema o heladas sufren más fácilmente cavitación (burbujas de aire o embolias que interrumpen la columna hídrica).'
          ]
        },
        {
          heading: '2. Floema: autopista viva bidireccional de fotoasimilados',
          paragraphs: [
            'El FLOEMA trasloca la savia elaborada (sacarosa, aminoácidos, ácidos orgánicos, potasio y señales hormonales) desde los órganos FUENTE (hojas fotosintéticamente maduras o reservas movilizables) hacia los órganos SUMIDERO (frutos en llenado, raíces en expansión, meristemos y tubérculos). En angiospermas sus células conductoras son los elementos de tubo criboso: células VIVAS que pierden núcleo y vacuola para reducir la resistencia interna, comunicadas por placas cribosas perforadas y mantenidas metabólicamente por CÉLULAS ACOMPAÑANTES nucleadas unidas por abundantes plasmodesmos.',
            'Según la hipótesis del flujo de presión de Münch, la carga activa de sacarosa en el floema de la hoja fuente vuelve muy negativo su potencial osmótico (Ψs), atrae agua desde el xilema adyacente y genera una alta presión positiva de turgencia (Ψp). En el fruto o raíz sumidero la sacarosa se descarga y consume, el agua regresa al xilema y cae la presión, manteniendo un flujo másico continuo. Ante picaduras de insectos chupadores o cortes mecánicos, las placas cribosas se sellan velozmente con proteínas P y calosa para evitar fugas de savia.'
          ],
          highlight: 'Regla clave en examen: El xilema opera bajo PRESIÓN NEGATIVA (tensión) en células conductoras MUERTAS lignificadas; el floema opera bajo PRESIÓN POSITIVA (turgencia) en células conductoras VIVAS asistidas por células acompañantes.'
        },
        {
          heading: '3. El cámbium vascular: polaridad del crecimiento secundario',
          paragraphs: [
            'En tallos y raíces de dicotiledóneas leñosas y gimnospermas, entre el xilema primario y el floema primario se organiza un anillo meristemático lateral continuo llamado CÁMBIUM VASCULAR, compuesto por células iniciales fusiformes (originan el sistema axial conductor) e iniciales radiales (forman radios parenquimáticos de almacenamiento y transporte lateral).',
            'El cámbium vascular divide sus células con polaridad estricta: produce XILEMA SECUNDARIO (madera) hacia el INTERIOR del tallo y FLOEMA SECUNDARIO (corteza interna) hacia el EXTERIOR. Como el xilema se acumula año tras año en el centro y el floema activo permanece como una franja delgada justo debajo de la corteza externa, cualquier herida profunda de machete, roedor o anillado completo interrumpe primero el floema y priva de carbohidratos al sistema radicular.'
          ]
        }
      ],
      referenceTable: {
        title: 'Comparación anatómica y funcional entre Xilema y Floema',
        headers: ['Criterio', 'Xilema', 'Floema', 'Implicación agronómica'],
        rows: [
          ['Células conductoras', 'Traqueidas y elementos de vaso', 'Elementos de tubo criboso + células acompañantes', 'Angiospermas conducen más agua por vasos anchos; floema exige energía metabólica'],
          ['Estado celular funcional', 'Muertas en madurez (sin protoplasto)', 'Vivas en madurez (sin núcleo en tubo criboso)', 'El frío extremo o asfixia detiene la carga del floema antes que el flujo pasivo xilemático'],
          ['Composición de pared', 'Pared secundaria gruesa y lignificada', 'Pared primaria celulósica (sin lignina)', 'La lignina impide el colapso del xilema; calosa sella placas cribosas dañadas'],
          ['Dirección y presión', 'Unidireccional ascendente; presión NEGATIVA', 'Bidireccional (fuente → sumidero); presión POSITIVA', 'Insectos chupadores perforan el floema aprovechando su presión positiva de savia'],
          ['Sustancias transportadas', 'Agua, NO₃⁻, K⁺, Ca²⁺, Mg²⁺ y citoquininas', 'Sacarosa, aminoácidos, K⁺, hormonas y virus sistémicos', 'El calcio se mueve casi solo por xilema; el potasio y azúcares circulan por floema'],
          ['Posición ante el cámbium', 'Generado hacia el INTERIOR (leño)', 'Generado hacia el EXTERIOR (corteza interna)', 'El anillado superficial corta el floema y mata las raíces por inanición energética']
        ]
      },
      formulas: [
        { label: 'Ley de Hagen-Poiseuille (caudal xilemático)', expression: 'Q = (π · r⁴ · ΔP) / (8 · η · L)', note: 'El caudal Q escala con la cuarta potencia del radio (r⁴) del conducto bajo gradiente de presión ΔP y viscosidad η.' },
        { label: 'Relación de conductividad entre dos conductos', expression: 'Q₂ / Q₁ = (r₂ / r₁)⁴', note: 'Pequeñas reducciones de radio por gomas, tilosis o bacterias derrumban drásticamente el flujo hídrico.' },
        { label: 'Flujo másico de fotoasimilados en floema', expression: 'J_m = v · C · A_f', note: 'Producto de velocidad de savia (v, cm/h), concentración de sacarosa (C, g/cm³) y área efectiva de tubos cribosos (A_f, cm²).' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Compara la conductividad hidráulica relativa entre una traqueida de ciprés (r₁ = 15 µm) y un elemento de vaso de aguacate (r₂ = 60 µm) bajo igual gradiente de presión, longitud y viscosidad.',
          steps: [
            'Determinamos la relación de radios: r₂ / r₁ = 60 µm / 15 µm = 4.',
            'Aplicamos la ley de Hagen-Poiseuille en forma relativa: Q₂ / Q₁ = (r₂ / r₁)⁴.',
            'Elevamos a la cuarta potencia: Q₂ / Q₁ = 4⁴ = 256.',
            'Interpretamos: un solo vaso cuatro veces más ancho transporta 256 veces más agua que una traqueida, aunque es más susceptible a embolias por sequía severa.'
          ],
          answer: 'El elemento de vaso conduce 256 veces más caudal que la traqueida'
        },
        {
          level: 'Intermedio',
          problem: 'Si la formación de gomas y tilosis en una planta infectada reduce en apenas 20 % el radio interno efectivo de un vaso xilemático (r₂ = 0.80 · r₁), ¿qué porcentaje de su capacidad hidráulica pierde el conducto?',
          steps: [
            'Sustituimos r₂ / r₁ = 0.80 en la relación de conductividad: Q₂ / Q₁ = (0.80)⁴.',
            'Calculamos la potencia: (0.80)² = 0.64 y (0.64)² = 0.4096 (conserva 40.96 % del caudal original).',
            'Calculamos el porcentaje de pérdida hidráulica: (1 − 0.4096) × 100 = 59.04 %.',
            'Concluimos por qué una obstrucción aparentemente pequeña desata marchitez severa al mediodía.'
          ],
          answer: 'Pierde 59.04 % de su conductividad hidráulica (conserva solo 40.96 %)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En un racimo de tomate en pleno llenado, el pedúnculo presenta un área efectiva de tubos cribosos A_f = 0.025 cm², velocidad de savia floemática v = 60 cm/h y concentración de sacarosa C = 0.15 g/cm³. Calcula el flujo másico horario y el aporte diario en 24 h.',
          steps: [
            'Aplicamos la ecuación de flujo másico: J_m = v · C · A_f.',
            'Sustituimos valores: J_m = 60 cm/h × 0.15 g/cm³ × 0.025 cm² = 0.225 g/h de sacarosa.',
            'Multiplicamos por 24 horas para obtener el suministro diario al racimo: 0.225 × 24 = 5.40 g/día.',
            'Comprobamos coherencia dimensional: (cm/h) × (g/cm³) × cm² = g/h.'
          ],
          answer: '0.225 g/h (5.40 g de sacarosa diarios traslocados hacia el racimo)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Afirmar que el floema solo transporta fotoasimilados en dirección descendente (de hojas hacia raíces).',
          correction: 'El floema es BIDIRECCIONAL según el gradiente fuente–sumidero: también sube sacarosa hacia frutos superiores, ápices florales o desde tubérculos y raíces reservantes hacia brotes nuevos.'
        },
        {
          mistake: 'Creer que el xilema bombea activamente agua hacia la copa gastando ATP en sus células conductoras.',
          correction: 'Los vasos y traqueidas están muertos en madurez: el ascenso xilemático es un proceso físico pasivo impulsado por la transpiración solar y la cohesión-tensión del agua.'
        }
      ],
      agronomyConnection:
        'Constituye la columna vertebral anatómica de Fisiología Vegetal, Fitopatología I, Propagación de Plantas y Sistemas de Riego y Drenajes.',
      masteryChecklist: [
        'Diferencio estructural y funcionalmente xilema (cohesión-tensión en células muertas) y floema (flujo de presión de Münch en células vivas).',
        'Aplico la proporcionalidad a r⁴ de Hagen-Poiseuille para explicar eficiencia hidráulica y efecto de obstrucciones vasculares.',
        'Ubico la polaridad del cámbium vascular (xilema secundario al interior, floema secundario al exterior) en cortes de tallo.'
      ],
      practiceChecks: [
        {
          id: 'ana-m3-c1',
          question: 'Durante el crecimiento secundario de un tronco de aguacate o café, ¿en qué dirección produce sus tejidos derivados el cámbium vascular?',
          options: [
            'Floema secundario hacia el interior y xilema secundario hacia el exterior',
            'Xilema secundario hacia el interior y floema secundario hacia el exterior',
            'Únicamente súber hacia el exterior y parénquima clorofílico hacia el interior',
            'Epidermis hacia el interior y colénquima laminar hacia el exterior'
          ],
          correctIndex: 1,
          explanation: 'El cámbium vascular mantiene polaridad estricta: deposita xilema secundario (madera) hacia adentro y floema secundario (corteza interna) hacia afuera.'
        },
        {
          id: 'ana-m3-c2',
          question: 'Según la ley de Hagen-Poiseuille (Q proporcional a r⁴), si un elemento de vaso tiene el doble de radio interno que otro bajo el mismo gradiente de presión y longitud, ¿cuántas veces mayor será su caudal hidráulico?',
          options: [
            '16 veces mayor (2⁴ = 16)',
            '2 veces mayor (relación lineal)',
            '4 veces mayor (relación cuadrática)',
            '8 veces mayor (relación cúbica)'
          ],
          correctIndex: 0,
          explanation: 'Al duplicarse el radio (r₂ / r₁ = 2), la conductividad crece como 2⁴ = 16 veces.'
        }
      ]
    },
    {
      id: 'ana-m4',
      number: 4,
      level: 'Intermedio',
      readingTime: '21 min',
      accentHue: '#6b4f22',
      title: 'Morfología y Anatomía de la Raíz y el Tallo',
      subtitle: 'Zonas radicales, filtro selectivo de la banda de Caspari, origen de raíces laterales y arquitectura primaria y secundaria del tallo.',
      objectives: [
        'Identificar las zonas longitudinales y capas radiales de la raíz primaria, destacando la función selectiva de la endodermis y el origen endógeno de raíces laterales.',
        'Describir la morfología externa (nudos, entrenudos, yemas y modificaciones caulinares) y la anatomía secundaria del tallo (albura, duramen, anillos y lenticelas).',
        'Cuantificar la relación raíz/brote (R/S), la superficie de absorción de pelos radicales y el área transversal funcional de albura en frutales.'
      ],
      fieldHook:
        'En suelos volcánicos con pie de arado en Chimaltenango o arcillas pesadas en Escuintla, la caliptra lubricada con mucigel y la zona pilífera deciden cuánta agua y fósforo logra explorar una planta de papa, frijol o café; al mismo tiempo, la banda de Caspari actúa como aduana biológica impidiendo que sales tóxicas entren sin control al xilema.',
      keyTerms: [
        { term: 'Caliptra (Cofia)', definition: 'Capuchón de células parenquimáticas en el extremo de la raíz que protege al meristemo apical, secreta mucigel lubricante y percibe la gravedad mediante estatolitos.' },
        { term: 'Banda de Caspari', definition: 'Cinturón impregnado de suberina y lignina en las paredes radiales y transversales de la endodermis que bloquea el paso apoplástico y obliga a filtrar solutos por membrana plasmática.' },
        { term: 'Periciclo', definition: 'Capa de células parenquimáticas meristemáticas inmediatamente interna a la endodermis donde se originan endógenamente las raíces laterales y parte del cámbium vascular.' },
        { term: 'Albura, Duramen y Lenticelas', definition: 'En tallos leñosos, la albura externa conduce agua activamente, el duramen central lignificado aporta rigidez y las lenticelas en la peridermis permiten la entrada de oxígeno.' }
      ],
      sections: [
        {
          heading: '1. Arquitectura longitudinal y radial de la raíz primaria',
          paragraphs: [
            'Desde la punta hacia la base, toda raíz joven muestra cuatro zonas continuas: 1) la CALIPTRA (cofia), que protege al ápice frente a la fricción del suelo y guía el gravitropismo positivo; 2) la ZONA DE DIVISIÓN MERISTEMÁTICA, donde nacen nuevas células; 3) la ZONA DE ELONGACIÓN, donde las células se expanden empujando la raíz en profundidad; y 4) la ZONA DE DIFERENCIACIÓN O PILÍFERA, tapizada por miles de pelos radicales unicelulares que multiplican dramáticamente la superficie de absorción de agua e iones poco móviles como el fósforo.',
            'En corte transversal, el agua que ingresa por la rizodermis atraviesa el córtex parenquimático por vía apoplástica o simplástica hasta chocar con la ENDODERMIS, cuya BANDA DE CASPARI suberizada cierra herméticamente la ruta apoplástica. Así la raíz obliga a toda sustancia a cruzar la membrana plasmática selectiva antes de entrar al cilindro vascular (estela). Justo dentro de la endodermis se sitúa el PERICICLO, tejido meristemático desde donde brotan las raíces laterales conectándose directamente con el xilema y floema centrales.'
          ],
          highlight: 'Principio agronómico vital: Los pelos radicales son prolongaciones unicelulares efímeras (viven de días a pocas semanas): arrancar pilones a raíz desnuda o compactar el suelo destruye al instante la absorción hídrica y fosfórica.'
        },
        {
          heading: '2. Morfología del tallo y modificaciones caulinares de alto valor agrícola',
          paragraphs: [
            'El tallo se distingue morfológicamente de la raíz por su organización modular en NUDOS (puntos de inserción de hojas y yemas axilares) y ENTRENUDOS (segmentos entre nudos). La yema apical ejerce dominancia apical mediante auxinas que inhiben el brote excesivo de yemas laterales; al despuntar o podar la yema apical se libera esa inhibición y se estimula la ramificación lateral productiva en tomate, chile y café.',
            'Numerosos órganos comerciales de Guatemala son en realidad TALLOS MODIFICADOS, reconocibles por poseer nudos y yemas: el tubérculo de la papa (Solanum tuberosum, cuyos "ojos" son yemas axilares en espiral), el rizoma subterráneo horizontal del cardamomo y el jengibre, el estolón rastrero de la fresa que enraíza en cada nudo y el bulbo tunicado de la cebolla (tallo discoidal rodeado de bases foliares carnosas).'
          ]
        },
        {
          heading: '3. Crecimiento secundario del tallo: anillos, albura, duramen y aireación',
          paragraphs: [
            'Con el paso de las estaciones, la actividad periódica del cámbium vascular genera anillos de crecimiento visibles en el xilema secundario: durante la época lluviosa se forma madera temprana con vasos de gran diámetro y paredes más delgadas; en la época seca se produce madera tardía con vasos estrechos y abundantes fibras densas.',
            'En troncos adultos de aguacate, cítricos y especies forestales, solo los anillos externos más jóvenes —la ALBURA— conducen agua de manera activa. Los anillos centrales más antiguos se taponan con tilosis, taninos y resinas convirtiéndose en DURAMEN, un núcleo oscuro, denso y resistente a pudriciones que sostiene mecánicamente la copa. Para que las células vivas del floema y del parénquima radial respiren bajo la corteza impermeable de súber, la peridermis forma poros esponjosos llamados LENTICELAS que facilitan la difusión de O₂.'
          ]
        }
      ],
      referenceTable: {
        title: 'Zonas longitudinales y capas radiales clave de la raíz primaria',
        headers: ['Estructura / Zona', 'Ubicación', 'Rasgo anatómico clave', 'Función agronómica'],
        rows: [
          ['Caliptra (cofia)', 'Extremo distal de la raíz', 'Células parenquimáticas con mucigel y estatolitos', 'Protege el ápice en suelos duros y orienta la raíz hacia abajo'],
          ['Zona meristemática y elongación', 'Inmediatamente detrás de la caliptra', 'Mitosis intensa seguida de expansión vacuolar', 'Impulsa la penetración radicular en el perfil del suelo'],
          ['Zona pilífera', 'Porción superior joven de la raíz', 'Pelos radicales unicelulares epidérmicos', 'Maximiza absorción de agua y fósforo; muy sensible al estrés de trasplante'],
          ['Córtex parenquimático', 'Entre rizodermis y endodermis', 'Grandes células con espacios intercelulares', 'Almacena almidón y conduce agua hacia la estela'],
          ['Endodermis (banda de Caspari)', 'Capa más interna del córtex', 'Paredes radiales impregnadas con suberina', 'Aduana selectiva que impide entrada libre de sales y patógenos al xilema'],
          ['Periciclo y estela', 'Centro del cilindro vascular', 'Capa meristemática rodeando xilema y floema', 'Origina raíces laterales endógenas y conecta el transporte hacia el tallo']
        ]
      },
      formulas: [
        { label: 'Relación Raíz / Brote (R/S)', expression: 'R / S = Masa seca radicular (g) / Masa seca aérea (g)', note: 'Evalúa el equilibrio hidráulico y la calidad agronómica de pilones antes del trasplante.' },
        { label: 'Área de absorción en un segmento radicular', expression: 'A_total = 2π · R · h + (n_pelos · 2π · r_p · L_p)', note: 'Suma la superficie del cilindro radicular base y el área lateral de todos los pelos radicales presentes.' },
        { label: 'Área transversal de albura funcional', expression: 'A_albura = π · (R² − r_dur²)', note: 'Diferencia entre el área leñosa total de radio R y el núcleo de duramen inactivo de radio r_dur.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Dos lotes de pilones de tomate en vivero arrojan los siguientes pesos secos promedio: Lote 1 (0.84 g raíz y 2.40 g parte aérea) y Lote 2 (0.45 g raíz y 3.00 g parte aérea). Calcula la relación R/S de ambos e indica cuál soportará mejor el trasplante a campo.',
          steps: [
            'Calculamos R/S para el Lote 1: 0.84 g / 2.40 g = 0.35.',
            'Calculamos R/S para el Lote 2: 0.45 g / 3.00 g = 0.15.',
            'Analizamos fisiológicamente: el Lote 2 está etiolado (mucho follaje transpirando con escasa masa radicular para absorber agua).',
            'El Lote 1 (R/S = 0.35) posee un sistema radicular proporcionado que garantiza rápido prendimiento en campo.'
          ],
          answer: 'Lote 1 (R/S = 0.35) es muy superior al Lote 2 (R/S = 0.15) para un trasplante exitoso'
        },
        {
          level: 'Intermedio',
          problem: 'Un segmento de h = 10 mm (1 cm) de raíz joven de frijol tiene radio R = 0.5 mm y porta 1,200 pelos radicales cilíndricos de radio r_p = 0.008 mm y longitud L_p = 1.0 mm. Calcula el área lisa base, el área de los pelos y cuántas veces multiplican la superficie absorbente.',
          steps: [
            'Calculamos el área lateral del cilindro base sin pelos: A_base = 2π × 0.5 × 10 = 10π ≈ 31.42 mm².',
            'Calculamos el área lateral de un solo pelo radical: A_1pelo = 2π × 0.008 × 1.0 = 0.016π ≈ 0.05027 mm².',
            'Multiplicamos por los 1,200 pelos: A_pelos = 1,200 × 0.016π = 19.2π ≈ 60.32 mm².',
            'Sumamos ambas superficies: A_total = 10π + 19.2π = 29.2π ≈ 91.73 mm², lo que equivale a 29.2π / 10π = 2.92 veces el área lisa.'
          ],
          answer: 'A_total ≈ 91.73 mm² (los pelos radicales multiplican por 2.92 el área absorbente)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'El tronco de un árbol adulto de aguacate tiene un radio xilemático total R = 12.0 cm y un núcleo central de duramen de radio r_dur = 7.0 cm. Calcula el área de albura conductora activa y qué porcentaje del cilindro leñoso representa.',
          steps: [
            'Calculamos el área total de la sección leñosa: A_total = π × (12.0)² = 144π ≈ 452.39 cm².',
            'Calculamos el área de albura funcional: A_albura = π × (12.0² − 7.0²) = π × (144 − 49) = 95π ≈ 298.45 cm².',
            'Calculamos el porcentaje activo: (95π / 144π) × 100 = (95 / 144) × 100 = 65.97 %.',
            'Confirmamos que aunque el centro aporta sostén mecánico, casi dos tercios de la sección transversal siguen conduciendo agua.'
          ],
          answer: '298.45 cm² de albura activa (65.97 % de la sección leñosa)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Clasificar la papa (Solanum tuberosum) como una raíz reservante subterránea.',
          correction: 'La papa es un TALLO subterráneo modificado (tubérculo) porque posee nudos y yemas axilares ("ojos"); en cambio, la yuca y el camote sí son raíces reservantes.'
        },
        {
          mistake: 'Suponer que las raíces laterales brotan de la epidermis de la raíz principal igual que los pelos radicales.',
          correction: 'Los pelos radicales son extensiones unicelulares de la epidermis; las raíces laterales son órganos multicelulares que nacen endógenamente en el PERICICLO.'
        }
      ],
      agronomyConnection:
        'Conecta directamente con Edafología I, Conservación de Suelos y Agua, Fertilidad de Suelos y Nutrición Vegetal y Sistemas de Riego y Drenajes.',
      masteryChecklist: [
        'Identifico las zonas de la raíz y explico cómo la banda de Caspari filtra el paso de agua y solutos hacia el xilema.',
        'Reconozco modificaciones caulinares comerciales (tubérculo, rizoma, estolón, bulbo) y distingo albura de duramen.',
        'Calculo la relación raíz/brote (R/S) y la superficie absorbente radicular para evaluar vigor en vivero y campo.'
      ],
      practiceChecks: [
        {
          id: 'ana-m4-c1',
          question: '¿Qué función cumple la banda de Caspari suberizada en las paredes radiales de la endodermis radicular?',
          options: [
            'Secreta mucigel para lubricar el avance de la caliptra en suelos arcillosos',
            'Produce las raíces laterales que atraviesan el córtex hacia el suelo',
            'Bloquea la vía apoplástica y obliga a que agua y solutos crucen selectivamente la membrana plasmática antes de entrar al xilema',
            'Almacena clorofila para realizar fotosíntesis en el interior de la raíz'
          ],
          correctIndex: 2,
          explanation: 'La banda de Caspari sella el espacio intercelular apoplástico en la endodermis, imponiendo un control selectivo de membrana hacia el cilindro vascular.'
        },
        {
          id: 'ana-m4-c2',
          question: 'En una raíz primaria de frijol o café, ¿en qué capa interna se originan de forma endógena las raíces laterales?',
          options: [
            'En la cutícula de la rizodermis externa',
            'En los amiloplastos de la caliptra',
            'En la capa de súber de la peridermis madura',
            'En el periciclo, situado inmediatamente por dentro de la endodermis'
          ],
          correctIndex: 3,
          explanation: 'El periciclo conserva actividad meristemática y genera las raíces laterales conectándolas directamente con la estela vascular.'
        }
      ]
    },
    {
      id: 'ana-m5',
      number: 5,
      level: 'Aplicado',
      readingTime: '22 min',
      accentHue: '#4a6124',
      title: 'Anatomía Comparada: Monocotiledóneas vs. Dicotiledóneas',
      subtitle: 'Raíz fasciculada frente a pivotante, atactostela frente a eustela, venación foliar y sus consecuencias en labranza, herbicidas e injertos.',
      objectives: [
        'Contrastar integralmente la anatomía de semilla, raíz, tallo, haces vasculares, hoja y flor entre monocotiledóneas y dicotiledóneas.',
        'Explicar por qué la presencia o ausencia de cámbium vascular define el crecimiento secundario y la viabilidad de los injertos en especies agrícolas.',
        'Traducir las diferencias anatómicas en decisiones prácticas de aporque, profundidad de riego, muestreo edáfico y control selectivo de malezas.'
      ],
      fieldHook:
        'En el sistema tradicional de milpa del Altiplano y Oriente conviven el maíz (Zea mays, monocotiledónea) y el frijol (Phaseolus vulgaris, dicotiledónea): su anatomía explica por qué el maíz necesita aporque para anclar raíces adventicias y nunca puede injertarse, mientras café y aguacate (dicotiledóneas con cámbium) se injertan en vivero y los herbicidas auxínicos eliminan malezas de hoja ancha sin dañar el maíz.',
      keyTerms: [
        { term: 'Atactostela', definition: 'Disposición anatómica propia de tallos de monocotiledóneas donde numerosos haces vasculares cerrados se reparten dispersos en el parénquima fundamental.' },
        { term: 'Eustela', definition: 'Disposición típica de tallos de dicotiledóneas (eudicotiledóneas y magnólidas leñosas) donde los haces vasculares abiertos forman un anillo concéntrico alrededor de la médula.' },
        { term: 'Raíz Fasciculada vs. Pivotante', definition: 'Sistema fibroso adventicio superficial sin eje dominante (monocotiledóneas) frente a una raíz primaria profunda dominante con ramificaciones laterales (dicotiledóneas).' },
        { term: 'Haces Cerrados vs. Abiertos', definition: 'Haces sin cámbium fascicular incapaces de crecimiento secundario verdadero (monocotiledóneas) frente a haces con cámbium vascular entre xilema y floema (dicotiledóneas).' }
      ],
      sections: [
        {
          heading: '1. Contraste anatómico en raíz y tallo: estela, médula y cámbium',
          paragraphs: [
            'Separar correctamente MONOCOTILEDÓNEAS (maíz, caña de azúcar, arroz, sorgo, cebolla, banano, palma de aceite, cardamomo) de DICOTILEDÓNEAS (eudicotiledóneas como frijol, café, tomate, papa y cítricos, además de magnólidas leñosas con anatomía dicotiledónea como el aguacate Persea americana) resuelve la mitad de las decisiones agronómicas en campo. En la raíz primaria, las monocotiledóneas poseen una estela poliarca (numerosos polos de xilema) rodeando una médula parenquimática central amplia y un sistema fasciculado de raíces adventicias; las dicotiledóneas presentan un xilema central en forma de estrella (sin médula amplia) y una raíz pivotante profunda.',
            'En corte transversal del tallo el contraste es inconfundible: las monocotiledóneas exhiben una ATACTOSTELA con cientos de haces vasculares cerrados (carentes de cámbium vascular) dispersos en el tejido fundamental y más concentrados hacia la periferia para resistir flexión por viento. Las dicotiledóneas presentan una EUSTELA con haces vasculares abiertos dispuestos en un anillo ordenado entre el córtex y la médula, portando cámbium vascular que posteriormente se une en un cilindro continuo para generar crecimiento secundario en grosor.'
          ]
        },
        {
          heading: '2. Semillas, hojas y flores: claves rápidas de diagnóstico visual',
          paragraphs: [
            'Sin necesidad de microscopio, cuatro rasgos morfológicos externos permiten identificar el grupo en segundos en cualquier parcela: 1) número de cotiledones en el embrión (1 cotiledón —escutelo en gramíneas— en monocotiledóneas frente a 2 cotiledones en dicotiledóneas); 2) arquitectura foliar: hojas generalmente sésiles con vaina envolvente y venación paralela en monocotiledóneas frente a lámina peciolada con venación reticulada (ramificada) en dicotiledóneas.',
            '3) Simetría y piezas florales: múltiplos de 3 (flores trímeras) en monocotiledóneas frente a múltiplos de 4 o 5 (tetrámeras o pentámeras) en dicotiledóneas; y 4) microanatomía epidérmica: las gramíneas poseen estomas con células oclusivas halteriformes (en forma de pesa) acompañadas de células buliformes que enrollan la hoja en sequía, mientras las dicotiledóneas muestran estomas con células oclusivas reniformes (en forma de frijol).'
          ]
        },
        {
          heading: '3. Implicaciones agronómicas directas: injertos, herbicidas, labranza y riego',
          paragraphs: [
            'Estas diferencias anatómicas gobiernan el manejo diario de la finca. En propagación, la ausencia de cámbium vascular en monocotiledóneas impide formar puente cambial: por ello aguacate, café, mango y cítricos se injertan comercialmente, mientras banano, caña, piña y palma se propagan por hijuelos, esquejes nodales, cormos o micropropagación. En manejo de malezas, los herbicidas auxínicos (como 2,4-D) desregulan el crecimiento en los haces abiertos y tejidos meristemáticos de dicotiledóneas ("hoja ancha") manteniendo selectividad sobre gramíneas como el maíz y la caña.',
            'Igualmente, la arquitectura radicular define el riego y la fertilización: cultivos monocotiledóneos con raíz fasciculada superficial (cebolla, arroz, maíz temprano) demandan riegos más cortos y frecuentes, colocación superficial del fertilizante y aporque para cubrir raíces coronarias de anclaje; cultivos dicotiledóneos de raíz pivotante profunda (café, aguacate, tomate adulto) aprovechan láminas mayores de agua almacenada en horizontes más profundos.'
          ],
          highlight: 'Regla clave de propagación: Sin anillo continuo de cámbium vascular (eustela) no existe unión cambial: por eso las dicotiledóneas leñosas se injertan con éxito y las monocotiledóneas agrícolas se propagan por hijuelos, estacas o semilla.'
        }
      ],
      referenceTable: {
        title: 'Diagnóstico anatómico y morfológico comparado: Monocotiledóneas vs. Dicotiledóneas',
        headers: ['Carácter', 'Monocotiledóneas (maíz, caña, banano)', 'Dicotiledóneas (café, frijol, aguacate, tomate)', 'Decisión en campo'],
        rows: [
          ['Cotiledones', '1 cotiledón (escutelo en gramíneas)', '2 cotiledones visibles al germinar', 'Diagnóstico inmediato de malezas emergentes'],
          ['Sistema radicular', 'Fasciculado fibroso, raíces adventicias someras', 'Pivotante dominante con raíces laterales profundas', 'Define profundidad de muestreo edáfico y lámina de riego'],
          ['Estela del tallo', 'Atactostela (haces dispersos)', 'Eustela (haces en anillo concéntrico)', 'Identificación anatómica en cortes transversales'],
          ['Cámbium vascular', 'Ausente (haces cerrados; sin madera verdadera)', 'Presente (haces abiertos; crecimiento secundario)', 'Viabilidad de injertos en vivero (solo dicotiledóneas)'],
          ['Venación foliar y flor', 'Venación paralela; piezas florales en 3', 'Venación reticulada; piezas florales en 4 ó 5', 'Clasificación botánica rápida sin laboratorio'],
          ['Selectividad herbicida', 'Sensibles a graminicidas; toleran auxínicos selectivos', 'Sensibles a herbicidas de hoja ancha (auxínicos)', 'Elección segura de herbicidas selectivos por cultivo']
        ]
      },
      formulas: [
        { label: 'Densidad de haces vasculares en tallo', expression: 'D_hv = N_haces / A_tallo', note: 'Expresada en haces/mm²; una mayor densidad periférica en maíz y caña incrementa la resistencia mecánica al acame.' },
        { label: 'Porcentaje de área vascular transversal', expression: '%A_vasc = [(N_haces · A_haz) / A_tallo] × 100', note: 'Estima la fracción de la sección del tallo dedicada directamente al transporte hidráulico y de fotoasimilados.' },
        { label: 'Lámina neta de riego según profundidad radicular', expression: 'Ln = ADT · Z_r · f', note: 'Donde ADT es agua disponible total (mm/m), Z_r es profundidad efectiva radicular (m) y f es fracción de agotamiento permitido.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'En un lote de maíz (Zea mays) en Jutiapa emergen dos malezas dominantes: Especie A (hojas angostas con venas paralelas, raíz fibrosa y haces dispersos) y Especie B (hojas anchas con venas reticuladas, raíz pivotante y haces en anillo con cámbium). Clasifica ambas y define qué estrategia herbicida selectiva protege al maíz.',
          steps: [
            'Analizamos Especie A: venación paralela + raíz fasciculada + atactostela corresponden a una MONOCOTILEDÓNEA.',
            'Analizamos Especie B: venación reticulada + raíz pivotante + eustela con cámbium corresponden a una DICOTILEDÓNEA.',
            'Como el maíz también es monocotiledónea, aplicar un graminicida postemergente dañaría al cultivo principal; Especie A requiere control mecánico o preemergente específico.',
            'Para Especie B (hoja ancha) puede emplearse selectivamente un herbicida dirigido a dicotiledóneas dentro del maíz.'
          ],
          answer: 'Especie A = Monocotiledónea (evitar graminicidas en postemergencia); Especie B = Dicotiledónea (controlable selectivamente en maíz)'
        },
        {
          level: 'Intermedio',
          problem: 'Un tallo de maíz de diámetro D = 24 mm (r = 12 mm) presenta 360 haces vasculares cerrados con un área promedio A_haz = 0.085 mm² cada uno. Calcula la densidad de haces vasculares (D_hv) y el porcentaje de área vascular del tallo.',
          steps: [
            'Calculamos el área transversal del tallo: A_tallo = π · r² = π × (12)² = 144π ≈ 452.39 mm².',
            'Calculamos la densidad de haces: D_hv = 360 / 452.39 ≈ 0.80 haces/mm².',
            'Calculamos el área vascular sumada: A_vasc = 360 × 0.085 = 30.60 mm².',
            'Expresamos el porcentaje sobre la sección total: %A_vasc = (30.60 / 452.39) × 100 = 6.76 %.'
          ],
          answer: 'D_hv ≈ 0.80 haces/mm²; área vascular total = 30.60 mm² (6.76 % del tallo)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En un suelo franco con agua disponible total ADT = 140 mm/m y fracción de agotamiento permitido f = 0.45, se comparan cebolla/maíz temprano (raíz fasciculada, Z_r = 0.30 m) frente a tomate/café establecido (raíz pivotante, Z_r = 0.60 m). Calcula la lámina neta de riego (Ln) para cada sistema radicular.',
          steps: [
            'Aplicamos Ln = ADT · Z_r · f para la monocotiledónea (Z_r = 0.30 m): Ln = 140 × 0.30 × 0.45 = 18.9 mm.',
            'Aplicamos la misma relación para la dicotiledónea (Z_r = 0.60 m): Ln = 140 × 0.60 × 0.45 = 37.8 mm.',
            'Comparamos resultados: la raíz pivotante duplica el volumen de suelo explotado (37.8 mm frente a 18.9 mm).',
            'Traducimos a manejo: la cebolla o maíz temprano necesita riegos más cortos y frecuentes para no percolar agua y nitratos debajo de 30 cm.'
          ],
          answer: 'Ln = 18.9 mm (monocotiledónea somera) vs. 37.8 mm (dicotiledónea profunda)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Pensar que las palmeras (palma de aceite o cocotero) tienen crecimiento secundario verdadero y anillos de madera porque su tronco es grueso y alto.',
          correction: 'Las palmeras son monocotiledóneas sin cámbium vascular: engrosan por un meristemo de engrosamiento primario y mantienen haces cerrados dispersos sin anillos de madera.'
        },
        {
          mistake: 'Creer que el "tronco" del banano o plátano es un tallo leñoso verdadero.',
          correction: 'La estructura aérea del banano es un PSEUDOTALLO formado por vainas foliares apretadas; su tallo verdadero es un cormo subterráneo de naturaleza monocotiledónea.'
        }
      ],
      agronomyConnection:
        'Guía directamente la taxonomía y el manejo diferencial en Botánica Sistemática, Manejo de Malezas, Cultivos Extensivos (Caña, Hule, Palma y Banano) y Mecanización Agrícola.',
      masteryChecklist: [
        'Diferencio monocotiledóneas y dicotiledóneas en raíz, tallo (atactostela vs. eustela), hoja, flor y semilla.',
        'Explico por qué la ausencia de cámbium vascular impide realizar injertos en monocotiledóneas agrícolas.',
        'Ajusto estrategias de herbicidas selectivos, aporque y lámina de riego según el sistema radicular del cultivo.'
      ],
      practiceChecks: [
        {
          id: 'ana-m5-c1',
          question: '¿Por qué es anatómicamente inviable injertar comercialmente cultivos monocotiledóneos como maíz, caña de azúcar o palma de aceite, a diferencia del café o el aguacate?',
          options: [
            'Porque sus tallos presentan atactostela con haces vasculares cerrados que carecen de cámbium vascular para formar puentes de unión',
            'Porque las monocotiledóneas no poseen xilema ni floema en sus tallos',
            'Porque sus hojas tienen venación reticulada que impide la fotosíntesis tras el corte',
            'Porque carecen totalmente de parénquima y vacuolas en el tejido fundamental'
          ],
          correctIndex: 0,
          explanation: 'El prendimiento de un injerto depende de la unión de anillos de cámbium vascular (eustela); las monocotiledóneas tienen haces cerrados sin cámbium.'
        },
        {
          id: 'ana-m5-c2',
          question: 'Al observar al microscopio el corte transversal de una raíz primaria con numerosos polos de xilema dispuestos en anillo alrededor de una amplia médula parenquimática central, ¿a qué grupo botánico pertenece?',
          options: [
            'A una dicotiledónea leñosa con crecimiento secundario avanzado',
            'A una gimnosperma con xilema exclusivamente de vasos perforados',
            'A un tallo subterráneo tipo tubérculo de papa',
            'A una monocotiledónea, caracterizada por su estela radicular poliarca con médula central'
          ],
          correctIndex: 3,
          explanation: 'Las raíces primarias de monocotiledóneas presentan estela poliarca rodeando una médula central definida, mientras las dicotiledóneas muestran xilema central en estrella sin médula amplia.'
        }
      ]
    },
    {
      id: 'ana-m6',
      number: 6,
      level: 'Avanzado',
      readingTime: '23 min',
      accentHue: '#35663b',
      title: 'Anatomía Foliar, Estomas y Eco-Fisiología Estructural C3, C4 y CAM',
      subtitle: 'Arquitectura de la lámina foliar, dinámica estomática, mesófilo fotosintético y adaptaciones anatómicas Kranz y suculentas al clima de Guatemala.',
      objectives: [
        'Describir la anatomía transversal de la hoja (epidermis, cutícula, complejo estomático, mesófilo en empalizada y esponjoso, y haces vasculares).',
        'Calcular e interpretar la densidad estomática (DE), el índice estomático (IE) y el área foliar específica (AFE) en hojas de sol y de sombra.',
        'Contrastar la anatomía foliar C3, la anatomía Kranz (C4) y el parénquima suculento (CAM) vinculándolas con las zonas agroclimáticas de Guatemala.'
      ],
      fieldHook:
        'En la Costa Sur (Escuintla y Suchitepéquez, >34 °C) la caña de azúcar y el maíz maximizan biomasa a pleno sol gracias a su anatomía Kranz (C4); en cambio, el café (C3) en Antigua o Cobán requiere sombra regulada para moderar el cierre estomático y la fotorrespiración, mientras la piña y la pitahaya (CAM) prosperan en ambientes secos abriendo estomas únicamente de noche.',
      keyTerms: [
        { term: 'Estoma (Células Oclusivas)', definition: 'Poro epidérmico regulable formado por dos células oclusivas con cloroplastos que abren o cierran el ostíolo mediante cambios de turgencia controlados por K⁺ y agua.' },
        { term: 'Mesófilo Foliar', definition: 'Parénquima clorofílico interno de la hoja C3: el mesófilo en empalizada (haz superior) capta luz intensamente y el esponjoso (envés) facilita la difusión gaseosa de CO₂.' },
        { term: 'Anatomía Kranz (C4)', definition: 'Disposición en "corona" de grandes células de la vaina del haz ricas en cloroplastos rodeadas concéntricamente por mesófilo; concentra CO₂ junto a la RuBisCO y minimiza fotorrespiración.' },
        { term: 'Anatomía Suculenta (CAM)', definition: 'Mesófilo grueso con grandes vacuolas que fijan CO₂ nocturno como ácido málico (estomas abiertos de noche) y lo liberan de día con estomas cerrados para ahorrar agua.' }
      ],
      sections: [
        {
          heading: '1. Arquitectura laminar y dinámica del aparato estomático',
          paragraphs: [
            'La hoja típica es un órgano optimizado para captar fotones e intercambiar CO₂ y H₂O con la atmósfera. Entre la epidermis adaxial (haz superior, usualmente con cutícula más gruesa) y la epidermis abaxial (envés) se aloja el mesófilo fotosintético irrigado por haces vasculares (nervaduras) con el xilema orientado hacia el haz y el floema hacia el envés. La mayoría de los frutales y dicotiledóneas arbóreas (café, aguacate, cítricos) son HIPOESTOMÁTICAS (estomas concentrados casi exclusivamente en el envés), mientras cultivos herbáceos como maíz y tomate son ANFIESTOMÁTICOS (estomas en ambas caras).',
            'La apertura estomática es un proceso osmótico activo: la luz azul activa bombas H⁺-ATPasa en las células oclusivas, lo que impulsa la entrada de iones K⁺ y Cl⁻, vuelve más negativo el potencial osmótico, atrae agua y eleva la turgencia curvando las células oclusivas para abrir el ostíolo. Bajo déficit hídrico, la raíz sintetiza ácido abscísico (ABA), se expulsan solutos, cae la turgencia y el estoma se cierra. En gramíneas como el maíz, además existen grandes células epidérmicas llamadas BULIFORMES que pierden turgencia al mediodía y enrollan la lámina para reducir la radiación incidente.'
          ],
          highlight: 'Aplicación directa en campo: Como café, aguacate y muchos cultivos dicotiledóneos son hipoestomáticos (estomas en el envés), aplicar fertilizantes foliares o fungicidas en horas frescas asegurando cobertura del ENVÉS multiplica la absorción y evita quemaduras.'
        },
        {
          heading: '2. Plasticidad anatómica: hojas de sol frente a hojas de sombra',
          paragraphs: [
            'Una misma especie vegetal ajusta su microanatomía foliar según la intensidad luminosa que recibe durante el desarrollo del brote. Las HOJAS DE SOL desarrollan cutículas más gruesas, mayor densidad estomática, dos o más estratos compactos de mesófilo en empalizada y menor Área Foliar Específica (AFE, hojas más gruesas y densas por unidad de área) para procesar alta radiación sin fotoinhibición.',
            'Por el contrario, las HOJAS DE SOMBRA (por ejemplo, en el estrato bajo de un cafetal bajo sombra densa de Inga spp.) presentan láminas más amplias y delgadas, un solo estrato laxo de empalizada y un AFE elevado (más cm² de captura lumínica por gramo de materia seca) para maximizar la intercepción de luz difusa.'
          ]
        },
        {
          heading: '3. Anatomía comparada C3, C4 (Kranz) y CAM en cultivos de Guatemala',
          paragraphs: [
            'La anatomía foliar explica por qué cada cultivo domina distintos pisos térmicos del país. Las plantas C3 (café, frijol, papa, tomate, trigo) fijan CO₂ directamente por la enzima RuBisCO en un mesófilo diferenciado en empalizada y esponjoso; prosperan en climas templados y frescos (18–26 °C), pero arriba de 30 °C aumentan la fotorrespiración cuando cierran parcialmente estomas.',
            'Las plantas C4 (maíz, caña de azúcar, sorgo, pastos tropicales) evolucionaron la ANATOMÍA KRANZ, separando ESPACIALMENTE dos etapas: la enzima PEP carboxilasa fija CO₂ en el mesófilo externo (sin afinidad por O₂) y bombea ácidos de 4 carbonos hacia las grandes células de la vaina del haz donde opera el ciclo de Calvin saturado de CO₂, eliminando casi toda fotorrespiración bajo el calor de la Costa Sur. Las plantas CAM (piña, pitahaya, agave, sábila) logran una separación TEMPORAL en un mesófilo grueso y suculento: abren estomas de noche, almacenan ácido málico en grandes vacuolas y realizan el ciclo de Calvin de día a estoma cerrado, consumiendo hasta cinco veces menos agua por gramo de biomasa producida.'
          ]
        }
      ],
      referenceTable: {
        title: 'Anatomía foliar y eco-fisiología comparada: C3 vs. C4 vs. CAM',
        headers: ['Rasgo anatómico / funcional', 'Plantas C3 (café, frijol, tomate, papa)', 'Plantas C4 (maíz, caña, sorgo)', 'Plantas CAM (piña, pitahaya, agave)'],
        rows: [
          ['Mesófilo y vaina del haz', 'Empalizada + esponjoso; vaina sin cloroplastos prominentes', 'Anatomía Kranz: mesófilo radial + vaina del haz con grandes cloroplastos', 'Mesófilo grueso suculento con enormes vacuolas de almacenamiento'],
          ['Separación de fijación de CO₂', 'Sin separación (solo RuBisCO en mesófilo)', 'Separación ESPACIAL (mesófilo → vaina del haz)', 'Separación TEMPORAL (noche → día en misma célula)'],
          ['Apertura estomática', 'Diurna', 'Diurna (menor conductancia requerida)', 'Nocturna (cerrados en las horas más calurosas del día)'],
          ['Uso de agua (g H₂O / g MS)', '400 – 600 g H₂O / g MS', '250 – 350 g H₂O / g MS', '50 – 120 g H₂O / g MS'],
          ['Manejo agronómico en Guatemala', 'Sombra regulada en café; riego oportuno en Altiplano', 'Pleno sol y alta fertilización N en Costa Sur y Petén', 'Excelentes en Corredor Seco y suelos con déficit hídrico']
        ]
      },
      formulas: [
        { label: 'Densidad Estomática (DE)', expression: 'DE = N_estomas / A_campo', note: 'Se expresa en estomas/mm², usando A_campo = π · r² para campos microscópicos circulares.' },
        { label: 'Índice Estomático (IE)', expression: 'IE (%) = [E / (E + C)] × 100', note: 'Relaciona el número de estomas (E) con las células epidérmicas típicas (C); es independiente del grado de expansión foliar.' },
        { label: 'Área Foliar Específica (AFE)', expression: 'AFE = Área foliar (cm²) / Masa seca foliar (g)', note: 'Valores altos indican hojas delgadas de sombra; valores bajos reflejan hojas gruesas adaptadas a pleno sol.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Al observar una impronta de barniz transparente del envés de café (Coffea arabica) a 400× (diámetro del campo visual d = 0.45 mm, radio r = 0.225 mm), se cuentan 35 estomas. Calcula la densidad estomática (DE).',
          steps: [
            'Calculamos el área del campo circular: A_campo = π × (0.225 mm)² = 0.050625 · π ≈ 0.1590 mm².',
            'Dividimos el número de estomas entre el área observada: DE = 35 / 0.159043 ≈ 220.07 estomas/mm².',
            'Redondeamos al entero representativo: 220 estomas/mm².',
            'Confirmamos que se trata de un valor típico en el rango fisiológico normal de Coffea arabica (180–280 estomas/mm²).'
          ],
          answer: 'DE ≈ 220 estomas/mm²'
        },
        {
          level: 'Intermedio',
          problem: 'En un campo microscópico de hoja de tomate se cuentan E = 24 estomas y C = 136 células epidérmicas típicas. Calcula el índice estomático (IE) y explica qué ventaja diagnóstica tiene frente a la densidad estomática (DE).',
          steps: [
            'Sumamos el total de células epidérmicas y estomas: E + C = 24 + 136 = 160.',
            'Aplicamos la fórmula del índice estomático: IE = (24 / 160) × 100 = 0.15 × 100 = 15.0 %.',
            'Interpretamos su ventaja: si el riego abundante expande el tamaño de las células, DE cae artificialmente porque entran menos estomas por mm².',
            'En cambio, IE mide la proporción real de células diferenciadas en estomas durante el desarrollo foliar.'
          ],
          answer: 'IE = 15.0 % (mide diferenciación estomática real sin sesgo por expansión celular)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En Sacatepéquez se evalúan 10 hojas de café bajo sombra regulada (área foliar total 480 cm², masa seca 2.40 g) frente a 10 hojas a pleno sol (360 cm², 3.00 g). Calcula el Área Foliar Específica (AFE) de ambos lotes e interpreta su anatomía.',
          steps: [
            'Para las hojas de sombra: AFE_sombra = 480 cm² / 2.40 g = 200.0 cm²/g.',
            'Para las hojas a pleno sol: AFE_sol = 360 cm² / 3.00 g = 120.0 cm²/g.',
            'Comparamos: las hojas de sombra muestran un AFE 66.7 % mayor porque construyen láminas más amplias y delgadas para captar luz difusa.',
            'Las hojas de sol invierten más masa por cm² formando doble empalizada y cutícula gruesa para tolerar alta irradiancia.'
          ],
          answer: 'AFE_sombra = 200.0 cm²/g vs. AFE_sol = 120.0 cm²/g'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Creer que los estomas se abren cuando las células oclusivas pierden agua y se encogen.',
          correction: 'Ocurre exactamente lo opuesto: la entrada de K⁺ y agua eleva la turgencia, curva las células oclusivas y ABRE el ostíolo; la pérdida de turgencia lo CIERRA.'
        },
        {
          mistake: 'Pensar que las plantas C4 (como el maíz) abren sus estomas por la noche igual que las plantas CAM.',
          correction: 'Las plantas C4 abren sus estomas de DÍA y separan la fijación ESPACIALMENTE (mesófilo vs. vaina Kranz); las que separan TEMPORALMENTE abriendo estomas de noche son las CAM.'
        }
      ],
      agronomyConnection:
        'Es la base estructural de Fisiología Vegetal, Climatología y Zonas de Vida, Cultivos Agroforestales (Café, Cacao y Cardamomo) y Tecnología de Producción Agrícola (Agricultura de Precisión).',
      masteryChecklist: [
        'Explico el mecanismo osmótico de apertura y cierre estomático (K⁺, turgencia y ABA) y su impacto en aplicaciones foliares.',
        'Calculo densidad estomática (DE), índice estomático (IE) y área foliar específica (AFE) a partir de datos de laboratorio.',
        'Diferencio la anatomía foliar C3, la anatomía Kranz C4 y la suculencia CAM en los principales cultivos de Guatemala.'
      ],
      practiceChecks: [
        {
          id: 'ana-m6-c1',
          question: '¿Qué adaptación anatómica foliar permite que cultivos C4 como la caña de azúcar y el maíz mantengan alta fotosíntesis y mínima fotorrespiración bajo el calor intenso de la Costa Sur?',
          options: [
            'La apertura exclusiva de estomas durante la madrugada y el cierre total al amanecer',
            'La anatomía Kranz, con mesófilo radial que bombea CO₂ hacia grandes células de la vaina del haz ricas en cloroplastos',
            'La ausencia de cutícula y de xilema en las nervaduras foliares',
            'La sustitución de cloroplastos por amiloplastos dentro de la epidermis superior'
          ],
          correctIndex: 1,
          explanation: 'La anatomía Kranz separa espacialmente la fijación inicial (PEP carboxilasa en mesófilo) del ciclo de Calvin en la vaina del haz, concentrando CO₂ alrededor de la RuBisCO.'
        },
        {
          id: 'ana-m6-c2',
          question: 'En una evaluación microscópica de epidermis foliar de frijol se cuentan E = 30 estomas y C = 120 células epidérmicas típicas. ¿Cuál es su índice estomático (IE)?',
          options: [
            '25.0 %',
            '15.0 %',
            '20.0 %',
            '30.0 %'
          ],
          correctIndex: 2,
          explanation: 'IE = [E / (E + C)] × 100 = [30 / (30 + 120)] × 100 = (30 / 150) × 100 = 20.0 %.'
        }
      ]
    },
    {
      id: 'ana-m7',
      number: 7,
      level: 'Profundización',
      readingTime: '22 min',
      accentHue: '#5c4322',
      title: 'Morfología Reproductiva: Flor, Fruto y Semilla',
      subtitle: 'Verticilos florales, doble fecundación, arquitectura del pericarpio en frutos agrícolas y anatomía de la germinación epígea e hipógea.',
      objectives: [
        'Identificar los cuatro verticilos florales, la posición del ovario, la sexualidad floral de cultivos y el mecanismo exclusivo de doble fecundación en angiospermas.',
        'Clasificar los frutos agrícolas clave de Guatemala según su origen floral y la anatomía de su pericarpio (epicarpio, mesocarpio y endocarpio).',
        'Diferenciar la estructura interna de la semilla y los patrones de germinación epígea e hipógea para ajustar profundidad de siembra y calidad de semilla.'
      ],
      fieldHook:
        'En Guatemala casi todo el ingreso agrícola nace de órganos reproductivos: el cuajado del tomate (baya) depende de la viabilidad del polen en flores perfectas, el café es una drupa cuyo "pergamino" es el endocarpio lignificado, el grano de maíz es un fruto seco (cariópside) de germinación hipógea y el frijol es una semilla dicotiledónea de germinación epígea muy sensible a costras del suelo.',
      keyTerms: [
        { term: 'Verticilos Florales', definition: 'Cuatro anillos concéntricos de la flor completa: cáliz (sépalos) y corola (pétalos) estériles de protección/atracción, y androceo (estambres) más gineceo (carpelos) fértiles.' },
        { term: 'Doble Fecundación', definition: 'Proceso exclusivo de las angiospermas donde un núcleo espermático fecunda la oosfera formando el embrión (2n) y el segundo se une a dos núcleos polares generando el endospermo nutritivo (3n).' },
        { term: 'Pericarpio', definition: 'Pared del fruto derivada del ovario maduro, diferenciada en tres capas anatómicas: epicarpio externo (cáscara), mesocarpio medio (pulpa) y endocarpio interno (membranoso o pétreo).' },
        { term: 'Germinación Epígea vs. Hipógea', definition: 'En la epígea (frijol, café, cebolla) el hipocótilo eleva los cotiledones sobre el suelo; en la hipógea (maíz, arveja, aguacate) emerge el epicótilo mientras los cotiledones quedan enterrados.' }
      ],
      sections: [
        {
          heading: '1. Arquitectura floral, sexualidad de cultivos y doble fecundación',
          paragraphs: [
            'La flor es un brote de crecimiento determinado con cuatro verticilos insertos en el receptáculo: cáliz (K), corola (C), androceo (A) y gineceo (G). Cuando posee ambos sexos funcionales se denomina flor perfecta o hermafrodita (tomate, café, frijol); cuando presenta solo estambres o solo pistilo es imperfecta. Si flores masculinas y femeninas conviven en la misma planta la especie es MONOICA (maíz: espiga masculina apical y jilote femenino lateral; pepino y ayote); si existen plantas estrictamente masculinas y femeninas separadas la especie es DIOICA (o polígamo-dioica como muchas selecciones de papaya).',
            'Tras la polinización y el crecimiento del tubo polínico por el estilo hasta el saco embrionario del óvulo ocurre la DOBLE FECUNDACIÓN exclusiva de las angiospermas: el primer gameto masculino (n) fecunda la oosfera (n) generando el cigoto diploide (2n) que formará el embrión, mientras el segundo gameto masculino (n) se fusiona con los dos núcleos polares (n + n) creando el endospermo triploide (3n) que nutrirá al embrión. Al madurar, el óvulo fecundado se transforma en SEMILLA y el ovario circundante en FRUTO.'
          ]
        },
        {
          heading: '2. Desarrollo del fruto y clasificación morfológica agrícola',
          paragraphs: [
            'Según el número de ovarios y la consistencia del pericarpio, los frutos de importancia económica en Guatemala se clasifican con rigor botánico: 1) FRUTOS SIMPLES CARNOSOS (un solo ovario): BAYA (mesocarpio y endocarpio carnosos o membranosos sin hueso leñoso: tomate, chile, banano y aguacate como baya monosperma), DRUPA (endocarpio duro lignificado rodeando la semilla: café —cuyo pergamino es el endocarpio—, durazno y mango), HESPERIDIO (cáscara con glándulas de aceites y pulpa en vesículas jugosas: naranja y limón) y PEPÓNIDE (cáscara endurecida derivada de ovario ínfero: pepino, sandía y melón).',
            '2) FRUTOS SIMPLES SECOS: dehiscentes que se abren al madurar (legumbre o vaina en frijol y ejote; cápsula trilocular en cardamomo) e indehiscentes que permanecen cerrados (CARIÓPSIDE en maíz, arroz y trigo, donde el pericarpio está íntimamente fusionado a la testa seminal). 3) FRUTOS AGREGADOS (varios carpelos libres de una sola flor, como fresa y mora) y MÚLTIPLES O INFRUTESCENCIAS (fusión de toda una inflorescencia, como la piña).'
          ],
          highlight: 'Dato clave en examen: En botánica rigurosa, el grano de maíz NO es una semilla simple sino un fruto seco indehiscente (cariópside), y el aguacate es una baya monosperma porque su endocarpio es delgado y no pétreo como en una drupa.'
        },
        {
          heading: '3. Anatomía de la semilla y emergencia en campo (epígea vs. hipógea)',
          paragraphs: [
            'Toda semilla madura consta de tres componentes: la testa o cubierta seminal protectora (con micrópilo e hilo), el embrión (radícula, hipocótilo, epicótilo/plúmula y cotiledones) y el tejido de reserva. En semillas ALBUMINOSAS (maíz, café, arroz) el endospermo 3n persiste como reserva principal; en semillas EXALBUMINOSAS (frijol, soya, aguacate) el embrión absorbe el endospermo durante la maduración y acumula las reservas directamente en dos cotiledones carnosos.',
            'Al absorber agua (imbibición) emerge primero la radícula para anclar la plántula. En la GERMINACIÓN EPÍGEA (frijol, café, pepino) el hipocótilo se alarga formando un gancho que arrastra los cotiledones hasta sacarlos a la luz: si el suelo tiene costra dura o se sembró muy profundo (>5 cm), el gancho se quiebra y falla la emergencia. En la GERMINACIÓN HIPÓGEA (maíz, arveja, aguacate) los cotiledones permanecen enterrados y el brote emerge protegido (por un coleóptilo rígido en gramíneas), tolerando siembras ligeramente más profundas.'
          ]
        }
      ],
      referenceTable: {
        title: 'Clasificación morfológica de frutos de importancia económica en Guatemala',
        headers: ['Tipo de fruto', 'Anatomía del pericarpio', 'Ejemplos en Guatemala', 'Claves de cosecha y beneficio'],
        rows: [
          ['Baya (y baya monosperma)', 'Mesocarpio carnoso; endocarpio blando o delgado', 'Tomate, chile pimiento, aguacate Hass, banano', 'Alta sensibilidad a golpes; cosecha por madurez fisiológica y % aceite en aguacate'],
          ['Drupa', 'Mesocarpio carnoso/mucilaginoso; endocarpio leñoso', 'Café (pergamino = endocarpio), mango, durazno', 'Despulpado y fermentación retiran epicarpio y mucílago protegiendo el pergamino'],
          ['Hesperidio', 'Epicarpio glanduloso (flavedo); mesocarpio blanco (albedo)', 'Limón persa, naranja, mandarina', 'Cosechar seco para evitar oleocelosis al romperse glándulas del epicarpio'],
          ['Legumbre (vaina)', 'Pericarpio seco dehiscente que abre por dos suturas', 'Frijol negro, ejote francés, arveja china', 'Cosechar grano seco antes de dehiscencia natural; ejote se corta inmaduro y tierno'],
          ['Cariópside', 'Pericarpio seco delgado fusionado a la testa seminal', 'Maíz, arroz, sorgo, trigo', 'Humedad óptima de trilla y secado ≤13 % para conservar viabilidad embrionaria'],
          ['Agregado y múltiple', 'Varios carpelos de 1 flor (agregado) o inflorescencia (múltiple)', 'Fresa y mora (agregados); piña (múltiple)', 'Estructuras muy perecederas que exigen cadena de frío inmediata']
        ]
      },
      formulas: [
        { label: 'Porcentaje de cuajado floral', expression: '%Cuajado = (N_frutos_cuajados / N_flores_totales) × 100', note: 'Evalúa el éxito de polinización, fecundación y la respuesta del cultivo frente a golpes de calor.' },
        { label: 'Porcentaje de germinación y ajuste de siembra', expression: '%G = (N_germinadas / N_sembradas) × 100  |  Semillas_reales = Meta / (%G / 100)', note: 'Permite compensar semilla no viable para lograr exactamente la población objetivo por hectárea.' },
        { label: 'Porcentaje de pulpa (rendimiento de mesocarpio)', expression: '%Pulpa = (Masa_mesocarpio / Masa_total_fruto) × 100', note: 'Indicador clave de rendimiento industrial y calidad comercial en aguacate, mango y tomate.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'En un muestreo de 10 plantas de tomate bajo invernadero se contabilizan 180 flores abiertas en los tres primeros racimos y a los 14 días cuajan 135 frutos viables. Calcula el porcentaje de cuajado floral.',
          steps: [
            'Identificamos los datos: N_flores_totales = 180 y N_frutos_cuajados = 135.',
            'Aplicamos la fórmula: %Cuajado = (135 / 180) × 100.',
            'Simplificamos la fracción: 135 / 180 = 0.75.',
            'Multiplicamos por 100: 0.75 × 100 = 75.0 % (cuajado adecuado para producción comercial).'
          ],
          answer: '75.0 % de cuajado floral'
        },
        {
          level: 'Intermedio',
          problem: 'Una prueba de germinación de frijol negro (4 repeticiones de 50 semillas = 200 semillas) registra 43, 45, 42 y 46 plántulas normales. Calcula %G y cuántas semillas/ha se deben sembrar para alcanzar una población efectiva de 176,000 plantas/ha.',
          steps: [
            'Sumamos las plántulas normales: 43 + 45 + 42 + 46 = 176 plántulas.',
            'Calculamos el porcentaje de germinación: %G = (176 / 200) × 100 = 88.0 %.',
            'Ajustamos la densidad de siembra: Semillas_reales = 176,000 / 0.88 = 200,000 semillas/ha.',
            'Recomendamos siembra somera (2.5–3.5 cm) en cama mullida para no quebrar el hipocótilo en germinación epígea.'
          ],
          answer: '%G = 88.0 %; se requieren 200,000 semillas/ha'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un fruto de aguacate Hass (baya monosperma) pesa 220 g en total: su epicarpio (cáscara) pesa 26.4 g y su semilla pesa 39.6 g. Calcula la masa del mesocarpio (pulpa) y los porcentajes de cada componente anatómico.',
          steps: [
            'Obtenemos la masa del mesocarpio por diferencia: 220 − 26.4 − 39.6 = 154.0 g.',
            'Calculamos %Pulpa: (154.0 / 220) × 100 = 70.0 %.',
            'Calculamos %Cáscara: (26.4 / 220) × 100 = 12.0 % y %Semilla: (39.6 / 220) × 100 = 18.0 %.',
            'Verificamos el balance total: 70.0 % + 12.0 % + 18.0 % = 100.0 %.'
          ],
          answer: '154.0 g de pulpa (70.0 %), 12.0 % cáscara y 18.0 % semilla'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Clasificar el aguacate como drupa (por tener una sola semilla grande) o el grano de maíz como una semilla simple.',
          correction: 'El aguacate es una baya monosperma (carece de endocarpio pétreo lignificado) y el grano de maíz es una cariópside (fruto seco indehiscente con pericarpio fusionado a la testa).'
        },
        {
          mistake: 'Sembrar semillas de germinación epígea (como frijol) a 7–8 cm de profundidad en suelos propensos al encostramiento.',
          correction: 'Como el frijol debe elevar sus cotiledones sobre el suelo mediante el hipocótilo, una costra o exceso de profundidad fractura el cuello de la plántula y desploma la población.'
        }
      ],
      agronomyConnection:
        'Articula la anatomía reproductiva con Botánica Sistemática, Genética General, Fitogenética, Producción Agrícola I (Flores y Frutos) y Mejoramiento de Plantas y Biotecnología.',
      masteryChecklist: [
        'Explico los cuatro verticilos florales y el resultado cromosómico de la doble fecundación (embrión 2n + endospermo 3n).',
        'Clasifico con rigor botánico frutos agrícolas de Guatemala (baya, drupa, hesperidio, legumbre, cariópside y múltiple).',
        'Ajusto la densidad y profundidad de siembra según el porcentaje de germinación y el patrón epígeo o hipógeo.'
      ],
      practiceChecks: [
        {
          id: 'ana-m7-c1',
          question: 'Durante la doble fecundación exclusiva de las angiospermas, ¿qué dos estructuras se originan y cuál es la ploidía típica de cada una?',
          options: [
            'Un pericarpio haploide (n) y una testa diploide (2n)',
            'Dos embriones diploides idénticos (2n y 2n) dentro de cada óvulo',
            'Un endospermo haploide (n) y un embrión triploide (3n)',
            'Un cigoto/embrión diploide (2n) y un endospermo nutritivo triploide (3n)'
          ],
          correctIndex: 3,
          explanation: 'Un núcleo espermático (n) fecunda la oosfera (n) dando el embrión 2n, y el segundo (n) se une a los dos núcleos polares (n + n) formando el endospermo 3n.'
        },
        {
          id: 'ana-m7-c2',
          question: '¿Qué diferencia práctica en campo separa la germinación epígea del frijol (Phaseolus vulgaris) de la germinación hipógea del maíz (Zea mays)?',
          options: [
            'En el frijol el hipocótilo eleva los cotiledones sobre el suelo (sensible a costras); en el maíz los cotiledones permanecen enterrados y emerge el brote protegido por el coleóptilo',
            'En el frijol emerge primero la flor antes que la radícula; en el maíz no existe radícula primaria',
            'En el maíz los dos cotiledones salen al sol haciendo fotosíntesis; en el frijol el endospermo queda bajo tierra',
            'Ambas especies muestran germinación hipógea sin diferencia alguna en profundidad de siembra'
          ],
          correctIndex: 0,
          explanation: 'El frijol es epígeo (el gancho hipocotilar saca los cotiledones y puede romperse en suelos encostrados), mientras el maíz es hipógeo con coleóptilo protector.'
        }
      ]
    },
    {
      id: 'ana-m8',
      number: 8,
      level: 'Dominio',
      readingTime: '24 min',
      accentHue: '#1b4f35',
      title: 'Anatomía Vegetal Aplicada: Injertos, Histopatología y Poscosecha',
      subtitle: 'Alineación cambial y unión vascular en propagación, diagnóstico anatómico de enfermedades vasculares y bases estructurales de la calidad poscosecha.',
      objectives: [
        'Explicar las cuatro etapas histológicas del prendimiento de un injerto y calcular metas de producción en vivero según el porcentaje de prendimiento.',
        'Diferenciar mediante corte anatómico y pruebas de campo las patologías vasculares (Ralstonia solanacearum, Fusarium oxysporum y Xylella fastidiosa).',
        'Evaluar cómo el espesor cuticular, la suberización y la lignificación de paredes celulares determinan la vida útil y calidad poscosecha de exportación.'
      ],
      fieldHook:
        'En los viveros tecnificados de café injertado (tipo Reyna: Coffea arabica sobre Coffea canephora tolerante a nematodos) en la Bocacosta y de aguacate Hass en Sacatepéquez, alinear con precisión milimétrica el anillo de cámbium define el éxito comercial; y en campo abierto, un simple corte diagonal de tallo en tomate o papa revela en segundos si el xilema sufre marchitez bacteriana o fúngica.',
      keyTerms: [
        { term: 'Unión Cambial y Callo', definition: 'Reconexión anatómica entre patrón y púa en 4 pasos: contacto cambial, proliferación de parénquima de callo, diferenciación de nuevo cámbium puente y formación de xilema y floema continuos.' },
        { term: 'Tilosis y Taponamiento Vascular', definition: 'Protrusiones en forma de globo de células parenquimáticas vecinas hacia el lumen de vasos xilemáticos (acompañadas de gomas) que frenan patógenos pero obstruyen el flujo de agua.' },
        { term: 'Prueba de Flujo Bacteriano', definition: 'Diagnóstico rápido en campo donde un segmento de tallo cortado suspendido en agua transparente libera hilos blanco-lechosos de bacterias y exopolisacáridos desde el xilema (Ralstonia solanacearum).' },
        { term: 'Suberización y Lignificación Poscosecha', definition: 'Cambios anatómicos tras la cosecha: la suberización sella heridas en papa reduciendo merma, mientras la lignificación acelerada endurece y vuelve fibrosos al ejote francés y al espárrago.' }
      ],
      sections: [
        {
          heading: '1. Histología del injerto: las 4 fases de reconexión vascular',
          paragraphs: [
            'Un injerto agrícola exitoso —como el injerto tipo Reyna en café (soldadito de C. arabica sobre patrón C. canephora) o el injerto de hendidura y enchapado lateral en aguacate Hass— es una cirugía histológica que exige compatibilidad botánica (generalmente misma especie o género) y alineación estricta de los anillos de CÁMBIUM VASCULAR. El prendimiento avanza en cuatro etapas: 1) contacto íntimo de las regiones cambiales sin bolsas de aire ni deshidratación; 2) proliferación rápida de células parenquimáticas indiferenciadas formando un tejido puente llamado CALLO; 3) diferenciación de un nuevo cámbium vascular a través del callo conectando los anillos de patrón e injerto; y 4) producción de nuevos vasos de xilema y tubos cribosos de floema que restablecen el flujo continuo de agua y azúcares.',
            'Un error frecuente en vivero ocurre cuando el patrón es más grueso que la púa (r_patrón > r_púa). Si el operario centra la púa en el medio del corte por simetría visual, el cámbium de la púa queda apoyado contra la madera vieja del patrón sin tocar el cámbium del patrón y el injerto muere. La regla anatómica inviolable es alinear exactamente UN BORDE de la corteza interna para superponer ambos anillos cambiales.'
          ]
        },
        {
          heading: '2. Histopatología diagnóstica en campo: leyendo los haces vasculares',
          paragraphs: [
            'La anatomía del tallo permite diagnosticar enfermedades devastadoras sin esperar semanas de laboratorio. Al realizar un corte longitudinal en la base del tallo de tomate, chile o papa marchitos, un anillo xilemático pardo-oscuro delata infección vascular. Para diferenciar un hongo de una bacteria se suspende el tallo recién cortado en un vaso transparente con agua limpia: si en 2 a 5 minutos descienden finos hilos blanco-lechosos desde los vasos del xilema, se trata de marchitez bacteriana (Ralstonia solanacearum); si el xilema está necrosado con tilosis y gomas pero NO libera flujo lechoso, apunta a marchitez fúngica vascular (Fusarium oxysporum o Verticillium).',
            'En cultivos perennes y café también destaca Xylella fastidiosa, bacteria limitada al xilema transmitida por chicharritas (Hemiptera) que forma biopelículas y dispara tilosis masivas obstruyendo el paso de agua (hojas con quemadura marginal). En todos estos casos, desinfectar navajas y tijeras de poda entre plantas es obligatorio para evitar inocular patógenos directamente en el sistema vascular.'
          ],
          highlight: 'Diagnóstico inmediato en campo: Si un tallo cortado de tomate o papa muestra xilema oscurecido y libera filamentos blanco-lechosos en agua limpia, es marchitez bacteriana (Ralstonia): ningún fungicida la curará y debe erradicarse la planta desinfectando herramientas.'
        },
        {
          heading: '3. Anatomía estructural y calidad poscosecha para exportación',
          paragraphs: [
            'Una vez cosechado, el producto agrícola sigue vivo, respira por sus estomas y lenticelas y pierde agua a través de la cutícula. Cualquier golpe mecánico o cosecha bajo sol fuerte microfractura la cutícula cerosa, dispara la transpiración y desploma la turgencia vacuolar: en hortalizas frescas de exportación de Chimaltenango y Sacatepéquez (ejote francés, arveja china, brócoli), pérdidas de apenas 5 % a 8 % de peso fresco provocan flacidez y rechazo comercial.',
            'Además, la temperatura elevada tras la cosecha acelera enzimas de la pared celular (como la fenilalanina amonioliasa y peroxidasas) que intensifican la LIGNIFICACIÓN de las fibras del pericarpio del ejote y de los haces del espárrago, volviéndolos duros e incomestibles. Por ello, cosechar al amanecer (máxima turgencia), manipular sin raspar la cutícula y aplicar preenfriado rápido preserva intacta la microanatomía que exige el mercado internacional.'
          ]
        }
      ],
      referenceTable: {
        title: 'Guía de diagnóstico anatómico en campo, vivero y poscosecha',
        headers: ['Caso / Problema', 'Tejido involucrado', 'Evidencia anatómica clave', 'Decisión agronómica'],
        rows: [
          ['Marchitez bacteriana (Ralstonia solanacearum)', 'Vasos del xilema', 'Xilema pardo + flujo blanco-lechoso en agua limpia', 'Erradicar plantas, no aplicar fungicidas, rotar y desinfectar navajas'],
          ['Marchitez fúngica (Fusarium oxysporum)', 'Vasos del xilema y parénquima vecino', 'Anillo vascular café + tilosis/gomas, SIN flujo lechoso', 'Usar patrones o variedades resistentes, drenaje y biocontrol (Trichoderma)'],
          ['Falla de prendimiento en injerto', 'Cámbium vascular y parénquima de callo', 'Tejido seco sin puente de callo; anillos desalineados', 'Alinear un borde cambial, amarrar firme y evitar deshidratación'],
          ['Pudrición apical del fruto', 'Lámina media y pared primaria', 'Colapso necrótico apical por déficit localizado de Ca²⁺', 'Estabilizar riego uniforme y asegurar Ca²⁺ soluble en solución nutritiva'],
          ['Flacidez y fibrosidad poscosecha', 'Cutícula, vacuola y fibras lignificadas', 'Pérdida de peso >5 % y engrosamiento lignificado', 'Cosecha temprana (6:00 a.m.), trato suave y preenfriado inmediato']
        ]
      },
      formulas: [
        { label: 'Porcentaje de prendimiento de injertos (%P)', expression: '%P = (N_prendidos / N_realizados) × 100  |  N_realizados = Meta / (%P / 100)', note: 'Permite programar el número real de injertos necesarios en vivero para cumplir entregas contractuales.' },
        { label: 'Perímetro cambial y área de contacto en bisel', expression: 'C_cámbium = 2π · r_c  |  A_contacto ≈ 2 · L_bisel · e_c', note: 'Demuestra geométricamente por qué alinear un borde garantiza unión activa cuando r_patrón ≠ r_púa.' },
        { label: 'Porcentaje de pérdida de peso poscosecha', expression: '%Pérdida = [(M_inicial − M_final) / M_inicial] × 100', note: 'Pérdidas superiores a 5 %–8 % en hortalizas frescas causan marchitez visible y rechazo de exportación.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Un vivero de café injertado tipo Reyna en San Marcos realiza 1,250 injertos y a los 45 días prenden 1,100 plantas. Calcula el porcentaje de prendimiento (%P) y cuántos injertos debe ejecutar para cumplir un contrato de 4,400 pilones efectivos.',
          steps: [
            'Calculamos el porcentaje de prendimiento histórico: %P = (1,100 / 1,250) × 100 = 88.0 %.',
            'Dividimos la meta contractual entre la proporción de éxito (0.88): N_realizados = 4,400 / 0.88.',
            'Ejecutamos la división: 4,400 / 0.88 = 5,000 injertos.',
            'Concluimos que se necesitan 600 injertos adicionales de respaldo para entregar exactamente 4,400 pilones sanos.'
          ],
          answer: '%P = 88.0 %; se deben ejecutar 5,000 injertos en vivero'
        },
        {
          level: 'Intermedio',
          problem: 'En un injerto de hendidura en aguacate Hass, el patrón tiene radio cambial r_p = 5.0 mm y la púa tiene r_i = 3.0 mm, con longitud de bisel L = 25 mm y espesor cambial efectivo e_c = 0.20 mm. Calcula los perímetros cambiales, contrasta qué ocurre al centrar vs. alinear un borde y estima el área de contacto cambial alineado.',
          steps: [
            'Calculamos ambos perímetros cambiales: C_patrón = 2π × 5.0 ≈ 31.42 mm y C_púa = 2π × 3.0 ≈ 18.85 mm.',
            'Si la púa se coloca centrada, su anillo de 3.0 mm nunca toca el anillo de 5.0 mm del patrón (0 mm² de contacto cambial → muerte de la púa).',
            'Al desplazar la púa alineando exactamente un borde, los dos anillos coinciden a lo largo de los dos flancos de la cuña.',
            'Estimamos el área de contacto cambial activo: A_contacto ≈ 2 × 25 mm × 0.20 mm = 10.0 mm², suficiente para iniciar callo y reconexión vascular.'
          ],
          answer: 'C_patrón ≈ 31.42 mm vs. C_púa ≈ 18.85 mm; alinear un borde logra ≈ 10.0 mm² de contacto cambial (vs. 0 mm² centrada)'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En una planta empacadora de Chimaltenango se comparan dos lotes de 250 kg de ejote francés tras 48 h: el Lote 1 (cosechado al mediodía con raspones cuticulares y sin preenfriado) baja a 232.5 kg; el Lote 2 (cosechado a las 6:30 a.m. con cutícula intacta y preenfriado a 4 °C) mantiene 244.5 kg. Calcula %Pérdida de ambos y el peso comercial preservado.',
          steps: [
            'Lote 1: pérdida = 250 − 232.5 = 17.5 kg → %Pérdida = (17.5 / 250) × 100 = 7.0 % (supera el 5 % y sufre rechazo por flacidez).',
            'Lote 2: pérdida = 250 − 244.5 = 5.5 kg → %Pérdida = (5.5 / 250) × 100 = 2.2 % (calidad óptima de exportación).',
            'Calculamos el peso comercial preservado por lote: 17.5 − 5.5 = 12.0 kg salvados por cada 250 kg.',
            'Concluimos que proteger la integridad de la cutícula y enfriar rápidamente conserva turgencia celular y frena la lignificación.'
          ],
          answer: '7.0 % (rechazo) vs. 2.2 % (exportación); se preservan 12.0 kg por cada 250 kg'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Centrar una púa delgada en medio de un patrón grueso durante el injerto buscando apariencia simétrica.',
          correction: 'Si los diámetros difieren, centrar la púa deja ambos anillos cambiales separados y el injerto fracasa; SIEMPRE debe alinearse un borde cambial.'
        },
        {
          mistake: 'Aplicar fungicidas foliares ante una marchitez súbita de tomate sin realizar corte de tallo ni prueba de flujo bacteriano.',
          correction: 'Si los vasos xilemáticos liberan hilos blanco-lechosos en agua (Ralstonia solanacearum), el agente es bacteriano y ningún fungicida resolverá el problema.'
        }
      ],
      agronomyConnection:
        'Integra la anatomía vegetal directamente con Propagación de Plantas, Fitopatología I, Fitopatología II, Sistemas de Gestión de la Calidad Agroindustrial y Comercio Internacional de Productos Agrícolas.',
      masteryChecklist: [
        'Describo las 4 fases histológicas del prendimiento de injertos y aplico la regla de alineación cambial a un borde.',
        'Ejecuto e interpreto el corte vascular y la prueba de flujo bacteriano para separar Ralstonia de Fusarium en campo.',
        'Relaciono la integridad de cutícula, suberización y lignificación con la merma de peso y la calidad poscosecha.'
      ],
      practiceChecks: [
        {
          id: 'ana-m8-c1',
          question: 'Al injertar por hendidura una púa de aguacate Hass más delgada sobre un patrón más grueso, ¿cómo debe colocarse la púa para asegurar la reconexión vascular?',
          options: [
            'Exactamente centrada en la médula del patrón para equilibrar el peso',
            'Apoyando la corteza externa seca de la púa sobre el duramen central del patrón',
            'Desplazada hacia un costado alineando exactamente un borde para superponer los anillos de cámbium vascular de patrón y púa',
            'Retirando toda la corteza y el cámbium de ambos tallos antes de unirlos'
          ],
          correctIndex: 2,
          explanation: 'Cuando los diámetros difieren, alinear un borde garantiza contacto directo entre ambos anillos de cámbium vascular para iniciar callo y vasos continuos.'
        },
        {
          id: 'ana-m8-c2',
          question: 'Un tallo de tomate con marchitez repentina muestra anillos vasculares pardos y, al suspender el extremo cortado en un vaso con agua limpia, libera en 3 minutos finos hilos blanco-lechosos desde el xilema. ¿Qué diagnóstico confirma esta evidencia?',
          options: [
            'Marchitez fúngica por Fusarium oxysporum, que se controla aplicando fungicida foliar',
            'Marchitez bacteriana vascular por Ralstonia solanacearum, requiriendo erradicación y desinfección de herramientas',
            'Deficiencia simple de potasio en el floema sin participación de patógenos',
            'Germinación hipógea tardía inducida por exceso de suberina'
          ],
          correctIndex: 1,
          explanation: 'El flujo blanco-lechoso (streaming bacteriano) emergiendo del xilema en agua limpia es signo diagnóstico de Ralstonia solanacearum, no de hongos como Fusarium.'
        }
      ]
    }
  ],
  approvalExam: [
    {
      id: 'ex-ana-1',
      question: 'Una célula parenquimática foliar tiene Ψs = −1.10 MPa y Ψp = +0.65 MPa. ¿Cuál es su potencial hídrico (Ψw) y qué capa de la pared celular garantiza su flexibilidad durante el crecimiento?',
      options: [
        'Ψw = −1.75 MPa; pared secundaria lignificada S3',
        'Ψw = +0.45 MPa; súber impermeable del felógeno',
        'Ψw = −0.45 MPa; pared primaria elástica de celulosa, hemicelulosa y pectinas',
        'Ψw = −0.65 MPa; lámina media compuesta solo de lignina'
      ],
      correctIndex: 2,
      explanation: 'Ψw = Ψs + Ψp = −1.10 + 0.65 = −0.45 MPa, y la pared primaria elástica es la que permite la expansión celular durante el crecimiento.',
      courseName: 'Anatomía y Morfología Vegetal'
    },
    {
      id: 'ex-ana-2',
      question: 'Durante el crecimiento secundario de un tallo leñoso o el curado poscosecha de un tubérculo de papa, ¿qué meristemo lateral produce la peridermis protectora (súber hacia afuera y felodermis hacia adentro)?',
      options: [
        'El felógeno (cámbium suberoso)',
        'El cámbium vascular fascicular',
        'El meristemo intercalar de los entrenudos',
        'La caliptra apical de la raíz'
      ],
      correctIndex: 0,
      explanation: 'El felógeno es el meristemo lateral secundario encargado de generar la peridermis (súber suberizado externo y felodermis interna).',
      courseName: 'Anatomía y Morfología Vegetal'
    },
    {
      id: 'ex-ana-3',
      question: '¿Qué combinación describe correctamente el funcionamiento fisiológico y anatómico del floema frente al xilema?',
      options: [
        'El floema opera bajo presión negativa en células muertas lignificadas y solo baja hacia la raíz',
        'El xilema trasloca sacarosa por flujo de presión en células vivas asistidas por células acompañantes',
        'Ambos tejidos funcionan exclusivamente con células muertas impulsadas por transpiración solar',
        'El floema opera bajo presión positiva de turgencia (Münch) en tubos cribosos vivos y es bidireccional (fuente → sumidero), mientras el xilema asciende bajo tensión negativa en células muertas'
      ],
      correctIndex: 3,
      explanation: 'El floema conduce fotoasimilados en células vivas bajo presión positiva según gradiente fuente–sumidero; el xilema asciende agua bajo tensión negativa en células muertas lignificadas.',
      courseName: 'Anatomía y Morfología Vegetal'
    },
    {
      id: 'ex-ana-4',
      question: 'En la raíz primaria de un cultivo, ¿qué pareja estructura–función es anatómicamente correcta?',
      options: [
        'Caliptra: genera las raíces laterales multicelulares; pelos radicales: impiden la entrada de agua',
        'Endodermis (banda de Caspari): bloquea la vía apoplástica imponiendo selección de membrana; zona pilífera: multiplica el área de absorción con pelos unicelulares',
        'Periciclo: recubre externamente el tallo con cutina; córtex: conduce sacarosa bajo presión positiva',
        'Duramen: realiza la absorción de fósforo; rizodermis: forma los anillos de madera'
      ],
      correctIndex: 1,
      explanation: 'La banda de Caspari en la endodermis filtra el ingreso al cilindro vascular y los pelos radicales unicelulares de la zona pilífera maximizan la absorción de agua y nutrientes.',
      courseName: 'Anatomía y Morfología Vegetal'
    },
    {
      id: 'ex-ana-5',
      question: '¿Qué conjunto de rasgos identifica sin ambigüedad a una planta monocotiledónea (como maíz o caña) frente a una dicotiledónea (como café o frijol)?',
      options: [
        '1 cotiledón, raíz fasciculada, tallo con atactostela de haces cerrados sin cámbium y hojas con venación paralela',
        '2 cotiledones, raíz pivotante, eustela con cámbium vascular y venación reticulada',
        '1 cotiledón, raíz pivotante con crecimiento secundario leñoso y flores pentámeras',
        '2 cotiledones, atactostela con anillos de crecimiento anuales y fácil injertación'
      ],
      correctIndex: 0,
      explanation: 'Las monocotiledóneas combinan 1 cotiledón, sistema radicular fasciculado, atactostela con haces cerrados sin cámbium y venación paralela.',
      courseName: 'Anatomía y Morfología Vegetal'
    },
    {
      id: 'ex-ana-6',
      question: '¿Cómo se produce la apertura de un estoma foliar y qué diferencia anatómico-fisiológica distingue a una planta CAM (piña) de una C4 (maíz)?',
      options: [
        'El estoma abre cuando pierde agua por ABA; tanto C4 como CAM abren estomas solo de noche',
        'El estoma abre por lignificación de células oclusivas; las CAM tienen anatomía Kranz y las C4 mesófilo suculento',
        'El estoma abre al aumentar la turgencia de las células oclusivas (entrada de K⁺ y agua); las CAM separan fijación temporalmente (estomas nocturnos en mesófilo suculento) y las C4 espacialmente (anatomía Kranz diurna)',
        'El estoma permanece siempre abierto en C3 y cerrado permanentemente en C4 y CAM'
      ],
      correctIndex: 2,
      explanation: 'La turgencia por influjo de K⁺ y agua abre el ostíolo; las CAM fijan CO₂ de noche en mesófilo suculento y las C4 operan de día con anatomía Kranz.',
      courseName: 'Anatomía y Morfología Vegetal'
    },
    {
      id: 'ex-ana-7',
      question: '¿Cuál clasificación botánica de frutos agrícolas de Guatemala es 100 % rigurosa según la anatomía de su pericarpio?',
      options: [
        'Aguacate = drupa leñosa; maíz = semilla simple sin pericarpio; café = baya sin endocarpio',
        'Maíz = cariópside (fruto seco indehiscente); café = drupa (pergamino = endocarpio); tomate y aguacate = bayas',
        'Frijol = hesperidio; piña = fruto simple seco; tomate = legumbre dehiscente',
        'Café = cariópside; aguacate = pepónide; maíz = fruto agregado'
      ],
      correctIndex: 1,
      explanation: 'El grano de maíz es una cariópside, el café es una drupa cuyo pergamino es el endocarpio lignificado, y tanto tomate como aguacate (baya monosperma) son bayas.',
      courseName: 'Anatomía y Morfología Vegetal'
    },
    {
      id: 'ex-ana-8',
      question: 'Un vivero de café logra 80 % de prendimiento en injerto tipo Reyna y debe entregar 4,000 plantas efectivas. ¿Cuántos injertos debe ejecutar y cuál es la secuencia histológica correcta de unión?',
      options: [
        '3,200 injertos; lignificación → necrosis → suberización → separación del callo',
        '4,800 injertos; xilema nuevo → contacto epidérmico → desaparición del cámbium → callo',
        '4,000 injertos; alineación de médula central → absorción de agua → formación de estomas',
        '5,000 injertos; alineación cambial → proliferación de callo → cámbium puente → nuevo xilema y floema continuos'
      ],
      correctIndex: 3,
      explanation: '4,000 / 0.80 = 5,000 injertos, y el prendimiento sigue exactamente: contacto cambial → callo parenquimático → diferenciación de cámbium puente → xilema y floema continuos.',
      courseName: 'Anatomía y Morfología Vegetal'
    }
  ]
};
