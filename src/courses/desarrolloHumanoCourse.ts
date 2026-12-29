import type { DeepProgressiveCourse } from '../progressiveCourses';

export const DESARROLLO_HUMANO_COURSE: DeepProgressiveCourse = {
  courseName: 'Desarrollo Humano y Profesional',
  tagline:
    'Ruta universitaria completa en 8 módulos: desde autoconocimiento, inteligencia emocional y ética agronómica hasta liderazgo de cuadrillas, mediación rural, oratoria técnica y marca profesional.',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [
    {
      id: 'dhp-m1',
      number: 1,
      level: 'Desde Cero',
      readingTime: '18 min',
      accentHue: '#7a521b',
      title: 'Autoconocimiento, Inteligencia Emocional y Proyecto de Vida',
      subtitle: 'Las bases humanas del ingeniero agrónomo: quién eres, cómo regulas tus emociones y hacia dónde diriges tu carrera.',
      objectives: [
        'Aplicar el análisis FODA personal y las 5 dimensiones de la Inteligencia Emocional (Goleman) en la vida universitaria.',
        'Diferenciar la mentalidad fija de la mentalidad de crecimiento frente a retos académicos y de campo.',
        'Formular metas profesionales verificables utilizando el método SMART para tu proyecto de vida en agronomía.'
      ],
      fieldHook:
        'Un agrónomo recién graduado puede dominar fórmulas NPK de memoria, pero si pierde la calma cuando una helada arruina un almácigo o no sabe escuchar a un caporal con 25 años de experiencia, su proyecto fracasa. El dominio técnico empieza por el autodominio personal.',
      keyTerms: [
        { term: 'Inteligencia Emocional', definition: 'Capacidad de reconocer, comprender y regular las emociones propias y ajenas para tomar decisiones equilibradas bajo presión (Daniel Goleman).' },
        { term: 'Autoconocimiento', definition: 'Conciencia realista de tus fortalezas, áreas de mejora, valores centrales, estilo de aprendizaje y detonantes emocionales.' },
        { term: 'Mentalidad de Crecimiento', definition: 'Convicción respaldada por la neurociencia de que habilidades como matemáticas, liderazgo o CAD se desarrollan con práctica deliberada y retroalimentación (Carol Dweck).' },
        { term: 'Meta SMART', definition: 'Objetivo Específico, Medible, Alcanzable, Relevante y con Tiempo definido (por ejemplo, aprobar los 6 cursos del 1.º semestre con ≥ 75 pts en 5 meses).' }
      ],
      sections: [
        {
          heading: '1. ¿Por qué el desarrollo humano es una materia troncal en ingeniería?',
          paragraphs: [
            'La ingeniería agronómica no se ejerce aislado frente a una computadora: se ejerce en fincas, cooperativas, laboratorios, agroindustrias y comunidades rurales donde el 80 % de los resultados depende de coordinar personas bajo incertidumbre climática y económica.',
            'El desarrollo humano integral abarca cuatro dimensiones inseparables: biológica (salud física y descanso), cognitiva (pensamiento crítico y aprendizaje continuo), socioemocional (empatía y relaciones sanas) y ética-trascendente (propósito y servicio a la sociedad).'
          ],
          highlight: 'Dato clave en empleabilidad: estudios de ingeniería muestran que la mayoría de ascensos a gerencia de finca o jefatura técnica se deciden por madurez emocional, confiabilidad y comunicación.'
        },
        {
          heading: '2. Los 5 pilares de la Inteligencia Emocional aplicados al campo',
          paragraphs: [
            'Daniel Goleman organiza la inteligencia emocional en tres competencias personales —Autoconciencia (identificar qué sientes y por qué), Autorregulación (pensar antes de reaccionar impulsivamente) y Automotivación (perseverar por propósito y no solo por presión externa)— y dos competencias sociales: Empatía (comprender el punto de vista del agricultor o compañero) y Habilidades Sociales (construir acuerdos y redes de apoyo).',
            'Ante una crisis en campo (por ejemplo, falla de bomba de riego en plena sequía), la autorregulación usa la pausa estratégica de 10 segundos: respirar profundo, separar el hecho objetivo de la emoción y pasar de buscar culpables a buscar soluciones.'
          ]
        },
        {
          heading: '3. FODA personal y Proyecto de Vida con metas SMART',
          paragraphs: [
            'El análisis FODA personal examina factores internos —Fortalezas (qué haces bien hoy) y Debilidades (qué hábitos te frenan)— y factores externos —Oportunidades (becas, prácticas, cursos abiertos) y Amenazas (distracciones digitales, falta de tiempo).',
            'Un sueño vago ("quiero ser un buen agrónomo") rara vez cambia tu rutina. Al convertirlo en metas SMART de corto (semestre), mediano (carrera) y largo plazo (5 años tras graduarte), tu agenda diaria se alinea con tu vocación.'
          ]
        }
      ],
      referenceTable: {
        title: 'Los 5 pilares de la Inteligencia Emocional en el ejercicio agronómico',
        headers: ['Pilar', 'Tipo', 'Conducta inmadura', 'Conducta profesional en finca'],
        rows: [
          ['Autoconciencia', 'Personal', 'Negar el estrés o el cansancio', 'Reconocer fatiga antes de emitir una recomendación técnica'],
          ['Autorregulación', 'Personal', 'Gritar ante un error de siembra', 'Detener la labor con calma, corregir y capacitar al equipo'],
          ['Automotivación', 'Personal', 'Estudiar solo la noche previa', 'Mantener rutina semanal por vocación y metas claras'],
          ['Empatía', 'Social', 'Imponer técnicas sin escuchar', 'Comprender los costos y riesgos que enfrenta el productor'],
          ['Habilidades Sociales', 'Social', 'Trabajar aislado y desconfiar', 'Construir alianzas con técnicos, productores y colegas']
        ]
      },
      formulas: [
        { label: 'Regla SMART para metas', expression: 'Meta = Específica + Medible + Alcanzable + Relevante + Plazo', note: 'Toda meta sin fecha ni indicador numérico se queda en deseo.' },
        { label: 'Fórmula de Respuesta Consciente', expression: 'Estímulo → Pausa (Autorregulación) → Respuesta Elegida', note: 'Entre el problema y tu reacción siempre existe un espacio para decidir.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Transforma el propósito vago "quiero mejorar en mis estudios de agronomía" en una meta SMART concreta.',
          steps: [
            'Específica: definir qué curso y acción exacta (estudiar Álgebra Superior y Biología General).',
            'Medible: establecer indicador verificable (completar 2 módulos por semana y ≥ 80 % en pruebas cortas).',
            'Alcanzable y Relevante: dedicar 45 minutos diarios de lunes a viernes para aprobar el 1.º semestre.',
            'Tiempo definido: durante las próximas 8 semanas del ciclo académico.'
          ],
          answer: '"Completar 2 módulos semanales de Álgebra y Biología dedicando 45 min de lunes a viernes para aprobar ambos con ≥ 80 % en 8 semanas."'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Durante una práctica de campo un compañero mezcla mal un sustrato y retrasa al grupo 40 minutos. Un integrante empieza a insultarlo. ¿Cómo intervienes con inteligencia emocional?',
          steps: [
            'Autorregulación: evita sumarte al tono elevado; usa voz pausada y firme.',
            'Separar persona del problema: "El error fue en la proporción del sustrato, no una falta de intención".',
            'Acción constructiva: redistribuye tareas para corregir la mezcla en 15 minutos y acuerda una lista de chequeo para la próxima práctica.'
          ],
          answer: 'Desescalas el conflicto separando a la persona del error técnico y lideras la corrección práctica'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Confundir Inteligencia Emocional con reprimir o fingir que nunca sientes enojo o frustración.',
          correction: 'La inteligencia emocional no niega las emociones: las reconoce a tiempo para expresarlas de forma respetuosa y constructiva.'
        },
        {
          mistake: 'Mezclar factores internos y externos en un FODA personal (ej. poner "falta de empleo" como Debilidad).',
          correction: 'Fortalezas y Debilidades son INTERNAS (dependen de ti); Oportunidades y Amenazas son EXTERNAS (entorno).'
        }
      ],
      agronomyConnection:
        'Un ingeniero con proyecto de vida claro y estabilidad emocional rinde mejor en prácticas de campo, lidera equipos sin fricción y sostiene su vocación a lo largo de los 10 semestres.',
      masteryChecklist: [
        'Diferencio los 5 componentes de la inteligencia emocional y los aplico ante situaciones tensas.',
        'Elaboro mi FODA personal separando correctamente factores internos y externos.',
        'Redacto objetivos académicos y profesionales cumpliendo los 5 criterios SMART.'
      ],
      practiceChecks: [
        {
          id: 'dhp-m1-c1',
          question: 'En un análisis FODA personal, ¿en qué cuadrante se clasifica "aprovechar becas de intercambio agrícola en el extranjero"?',
          options: ['Debilidad (interno)', 'Oportunidad (externo)', 'Amenaza (externo)', 'Fortaleza (interno)'],
          correctIndex: 1,
          explanation: 'Las becas dependen de instituciones externas y representan un factor favorable del entorno: son una Oportunidad.'
        },
        {
          id: 'dhp-m1-c2',
          question: '¿Qué pilar de la Inteligencia Emocional practicas cuando respiras hondo y evalúas los hechos antes de responder a una crítica injusta?',
          options: ['Autorregulación emocional', 'Mentalidad fija', 'Asertividad pasiva', 'Competitividad'],
          correctIndex: 0,
          explanation: 'La autorregulación es la capacidad de gestionar impulsos y emociones intensas antes de actuar.'
        }
      ]
    },
    {
      id: 'dhp-m2',
      number: 2,
      level: 'Introducción',
      readingTime: '20 min',
      accentHue: '#235e3c',
      title: 'Ética Profesional, Valores y Responsabilidad Socioambiental',
      subtitle: 'Cómo tomar decisiones íntegras al emitir recetas agronómicas, cuidar la salud rural y proteger el ecosistema.',
      objectives: [
        'Distinguir entre moral, ética y deontología profesional en el ejercicio de la ingeniería agronómica.',
        'Identificar conflictos de interés comunes en la venta de agroquímicos, certificaciones y dictámenes técnicos.',
        'Aplicar un protocolo ético de 4 pasos ante dilemas reales que afectan al productor, al consumidor y al ambiente.'
      ],
      fieldHook:
        'Imagina que un cliente te pide firmar una recomendación para aplicar un insecticida prohibido 3 días antes de cosechar arveja china de exportación. Firmar te daría un pago rápido hoy, pero envenena consumidores, destruye la reputación del país y constituye una falta ética y legal grave.',
      keyTerms: [
        { term: 'Ética Profesional (Deontología)', definition: 'Conjunto de deberes, principios y normas morales que regulan la conducta honesta y responsable dentro de una profesión.' },
        { term: 'Conflicto de Interés', definition: 'Situación en la que el beneficio económico o personal del técnico compromete la objetividad de su recomendación hacia el productor.' },
        { term: 'Período de Carencia (PHI)', definition: 'Días mínimos obligatorios entre la última aplicación de un plaguicida y la cosecha para garantizar inocuidad alimentaria.' },
        { term: 'Sostenibilidad Intergeneracional', definition: 'Principio ético de producir alimentos rentables hoy sin degradar suelos, acuíferos ni polinizadores de las generaciones futuras.' }
      ],
      sections: [
        {
          heading: '1. Ética, moral y código deontológico del agrónomo',
          paragraphs: [
            'Aunque suelen usarse como sinónimos, la MORAL se refiere a las costumbres y normas heredadas de una sociedad o familia, mientras que la ÉTICA es la reflexión crítica y racional sobre por qué una acción es justa o dañina. La DEONTOLOGÍA traduce esos principios en deberes concretos de la profesión agronómica.',
            'Cuatro valores sostienen la credibilidad de todo ingeniero agrónomo: Integridad (recomendar con evidencia científica, nunca por comisión oculta), Veracidad (reportar datos reales en ensayos y muestreos sin maquillar cifras), Responsabilidad (asumir las consecuencias de tus recomendaciones) y Respeto a la dignidad humana y a la vida.'
          ],
          highlight: 'Tu firma técnica vale tanto como tu integridad: una sola receta deshonesta puede destruir años de prestigio profesional.'
        },
        {
          heading: '2. Dilemas éticos frecuentes en la agricultura guatemalteca',
          paragraphs: [
            'El ejercicio rural presenta dilemas constantes: recetar un producto innecesario para alcanzar cuotas de venta, omitir el Equipo de Protección Personal (EPP) de los aplicadores para "ahorrar costos", falsificar registros de trazabilidad para pasar una auditoría GlobalG.A.P., o recomendar la tala de bosque de recarga hídrica.',
            'En todos estos casos existen tres grupos vulnerables que el agrónomo tiene el deber moral de proteger: el trabajador agrícola que manipula insumos, la familia productora que arriesga su capital, y el consumidor final que confía en que el alimento es sano.'
          ]
        },
        {
          heading: '3. Protocolo ético de 4 pasos para decidir bajo presión',
          paragraphs: [
            'Cuando enfrentes una presión laboral o comercial, aplica el filtro de 4 preguntas: 1) Legalidad y normativa: ¿cumple las leyes nacionales y límites máximos de residuos?; 2) Evidencia técnica: ¿está respaldado por análisis de suelo, umbral de plaga o ciencia real?; 3) Prueba de daño: ¿expone a alguien a intoxicación, quiebra o contaminación evitables?; 4) Prueba de transparencia: ¿podría defender públicamente esta decisión ante colegas y productores con orgullo?'
          ]
        },
        {
          heading: '4. Sabiduría práctica aplicada al carácter (principios de Proverbios)',
          paragraphs: [
            'La formación humana clásica integra también principios atemporales de sabiduría práctica —como los recogidos en el libro de Proverbios— que moldean el carácter del profesional rural: 1) Balanzas justas e integridad (Proverbios 11:1): pesar, medir y facturar con exactitud sin engañar en calidad ni dosis; 2) Diligencia constante (Proverbios 10:4; 27:23): conocer de cerca el estado real de tus parcelas y rebaños en vez de improvisar; 3) Prudencia al hablar y dominio propio (Proverbios 15:1; 16:32): responder con calma ante conflictos en finca.',
            'Además, Proverbios destaca el valor de la humildad y la mentoría ("en la multitud de consejeros hay seguridad", Proverbios 11:14): ningún técnico sabe todo por sí solo; escuchar a docentes, productores veteranos y colegas experimentados previene errores costosos en campo.'
          ],
          highlight: 'Sabiduría práctica: integridad en las medidas, diligencia diaria en el campo, dominio propio bajo presión y humildad para pedir consejo.'
        }
      ],
      referenceTable: {
        title: 'Matriz de decisiones éticas frente a presiones comunes en campo',
        headers: ['Situación en campo', 'Decisión antiética', 'Decisión ética profesional'],
        rows: [
          ['Venta de fertilizantes', 'Recetar dosis máxima sin análisis de suelo', 'Basar la fórmula en análisis de suelo y meta real de rendimiento'],
          ['Aplicación de plaguicidas', 'Permitir fumigar sin mascarilla ni guantes', 'Exigir EPP completo, calibración y respetar período de carencia'],
          ['Datos de tesis o ensayo', 'Alterar repeticiones para lograr p < 0.05', 'Reportar los datos auténticos y explicar las causas reales'],
          ['Fuente de agua cercana', 'Lavar bombas de aspersión en el río', 'Implementar cama biológica y respetar franjas de protección hídrica']
        ]
      },
      formulas: [
        { label: 'Triángulo de Responsabilidad Agronómica', expression: 'Ética Agrícola = Rentabilidad Justa + Salud Humana + Cuidado Ambiental', note: 'Si falta uno de los tres vértices, el sistema deja de ser ético y sostenible.' },
        { label: 'Filtro de Transparencia Ética', expression: 'Legalidad + Evidencia Científica + Cero Daño Evitable + Transparencia', note: 'Si una propuesta falla cualquiera de los 4 filtros, recházala y ofrece alternativa técnica.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Un compañero te pide copiar los resultados de tu informe de laboratorio de Biología porque no pudo asistir. ¿Cómo respondes con ética universitaria?',
          steps: [
            'Identifica el daño: el plagio engaña al docente y deja al compañero sin el aprendizaje real que necesitará en campo.',
            'Rechaza entregar el informe para copiar, pero actúa con solidaridad constructiva.',
            'Ofrécele explicarle el procedimiento y acompañarlo a pedir reposición formal de práctica al instructor.'
          ],
          answer: 'Rechazas el plagio con firmeza amable y apoyas su aprendizaje legítimo'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Trabajas como asesor de una agrotienda y un pequeño agricultor quiere comprar un fungicida costoso para un problema que en realidad es deficiencia de magnesio. ¿Qué haces?',
          steps: [
            'Detecta el conflicto de interés: vender el fungicida sube la venta del día, pero NO resuelve el problema del productor.',
            'Aplica veracidad técnica: explícale con claridad que el síntoma intervenal en hojas viejas es nutricional, no fúngico.',
            'Recomienda la corrección nutricional adecuada (sulfato de magnesio) y análisis de suelo. A largo plazo ganas un cliente fiel por confianza.'
          ],
          answer: 'Diagnosticas honestamente la deficiencia nutricional en lugar de vender un fungicida inútil'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Justificar una mala práctica diciendo "aquí en el campo siempre se ha hecho así".',
          correction: 'La costumbre jamás vuelve ética una práctica que intoxica trabajadores o contamina fuentes de agua.'
        },
        {
          mistake: 'Creer que la ética solo importa al graduarse.',
          correction: 'Los hábitos de honestidad académica, puntualidad y rigor en datos se forjan desde el primer semestre.'
        }
      ],
      agronomyConnection:
        'Soporta directamente los cursos de Certificación Agrícola (GlobalG.A.P., Orgánico), Manejo Integrado de Plagas, Gestión de Calidad e Inocuidad y Seminario de Tesis.',
      masteryChecklist: [
        'Diferencio ética, moral y deontología profesional con ejemplos claros.',
        'Reconozco conflictos de interés y protejo la salud del aplicador y del consumidor.',
        'Aplico el filtro ético de 4 pasos ante dilemas universitarios y rurales.'
      ],
      practiceChecks: [
        {
          id: 'dhp-m2-c1',
          question: '¿Qué principio ético se viola cuando un asesor técnico recomienda un agroquímico innecesario solo para cobrar mayor comisión de venta?',
          options: ['Escucha activa', 'Puntualidad', 'Ergonomía laboral', 'Integridad y ausencia de conflicto de interés'],
          correctIndex: 3,
          explanation: 'Anteponer una comisión económica al beneficio real del productor constituye un conflicto de interés y falta grave a la integridad.'
        },
        {
          id: 'dhp-m2-c2',
          question: '¿Por qué respetar el Período de Carencia (PHI) antes de cosechar es una obligación ética y técnica innegociable?',
          options: ['Para aumentar el tamaño de la semilla', 'Solo para que el fruto tenga mejor color', 'Porque protege la salud del consumidor asegurando residuos dentro de límites seguros', 'Porque reduce el costo del transporte'],
          correctIndex: 2,
          explanation: 'El período de carencia garantiza que el ingrediente activo se haya degradado a niveles inocuos para el consumo humano.'
        }
      ]
    },
    {
      id: 'dhp-m3',
      number: 3,
      level: 'Fundamentos',
      readingTime: '20 min',
      accentHue: '#285c6b',
      title: 'Comunicación Asertiva, Escucha Activa y Diálogo Intercultural',
      subtitle: 'Cómo comunicarte con claridad, empatía y respeto en aulas, empresas y comunidades rurales de Guatemala.',
      objectives: [
        'Diferenciar los estilos de comunicación pasivo, agresivo, pasivo-agresivo y asertivo en interacciones diarias.',
        'Aplicar técnicas de escucha activa (parafraseo, preguntas abiertas y congruencia no verbal) con productores.',
        'Adaptar el lenguaje técnico a un diálogo intercultural respetuoso en la diversidad lingüística y cultural de Guatemala.'
      ],
      fieldHook:
        'Si le dices a un productor del Altiplano "su parcela presenta clorosis férrica inducida por carbonatos y alta conductividad eléctrica", probablemente te diga "sí, ingeniero" por cortesía pero no aplique nada. Comunicar bien no es hablar difícil: es lograr comprensión mutua.',
      keyTerms: [
        { term: 'Comunicación Asertiva', definition: 'Expresar ideas, límites y criterios técnicos con claridad, honestidad y respeto, sin someterse ni agredir al interlocutor.' },
        { term: 'Escucha Activa', definition: 'Atención plena al mensaje verbal y no verbal de la otra persona, verificando comprensión antes de opinar o dar instrucciones.' },
        { term: 'Comunicación No Verbal', definition: 'Postura corporal, contacto visual, tono de voz, gestos y distancia física que transmiten actitud y coherencia.' },
        { term: 'Diálogo de Saberes', definition: 'Encuentro horizontal donde el conocimiento científico del agrónomo dialoga con la experiencia empírica y cultural del agricultor.' }
      ],
      sections: [
        {
          heading: '1. Los 4 estilos de comunicación y la fórmula del mensaje asertivo',
          paragraphs: [
            'La comunicación PASIVA calla por miedo al conflicto y acumula resentimiento ("mejor no digo nada aunque la dosis esté mal"). La comunicación AGRESIVA impone y descalifica ("usted no sabe, haga lo que le ordeno"). La PASIVO-AGRESIVA evita hablar de frente pero sabotea con ironías o retrasos.',
            'La comunicación ASERTIVA equilibra firmeza y respeto usando el modelo HECHO + IMPACTO + PROPUESTA (en primera persona "Yo"): "Observé que la calibración de boquillas varió un 20 % (hecho); esto hace que se desperdicie producto y queden franjas sin cubrir (impacto); revisemos juntos el aforo antes de seguir (propuesta)."'
          ],
          highlight: 'Regla de oro de la asertividad: Sé suave con la persona y firme con el estándar técnico.'
        },
        {
          heading: '2. Escucha activa: escuchar para comprender, no solo para contestar',
          paragraphs: [
            'La mayoría de las personas escucha pensando ya en su respuesta. La escucha activa exige tres pasos concretos: 1) Eliminar distracciones (guardar el teléfono, mirar a los ojos y asentir); 2) Hacer preguntas abiertas ("¿Desde cuándo notó las manchas y qué aplicó antes?") en vez de interrogatorios cerrados; 3) Parafrasear para validar ("Si le entendí bien, el problema comenzó tras las lluvias del martes en la parte baja del lote, ¿correcto?").'
          ]
        },
        {
          heading: '3. Diálogo intercultural en la Guatemala pluricultural',
          paragraphs: [
            'Guatemala es un país multiétnico y plurilingüe (22 idiomas mayas, garífuna, xinka y español). El ingeniero agrónomo trabaja hombro a hombro con familias campesinas que poseen valioso conocimiento sobre microclimas, fases de siembra y semillas criollas.',
            'La comunicación intercultural efectiva evita el paternalismo, traduce los tecnicismos a analogías cotidianas claras, utiliza ayudas visuales en campo (muestras reales, dibujos, medidas locales como cuerdas, manzanas y bombas de 16 L) y honra las normas de respeto comunitario.'
          ]
        },
        {
          heading: '4. Principios de relaciones humanas (Dale Carnegie) en la extensión agrícola',
          paragraphs: [
            'En su obra clásica "Cómo ganar amigos e influir sobre las personas", Dale Carnegie sintetiza principios probados para construir confianza genuina: 1) No critiques, condenes ni te quejes —la crítica humilla y cierra oídos; 2) Da aprecio honesto y sincero por el esfuerzo real del productor o trabajador; 3) Despierta interés hablando desde lo que a la otra persona le importa (su cosecha, su ingreso y la seguridad de su familia).',
            'Para agradar e influir sin fricción, Carnegie recomienda seis hábitos diarios: interesarse sinceramente por los demás, sonreír con calidez, recordar y usar el nombre de cada persona, ser un buen oyente animando al otro a hablar de su experiencia, evitar discusiones frontales ("nunca digas: está usted equivocado") y guiar mediante preguntas en lugar de órdenes secas para que el equipo sienta propia la solución.'
          ],
          highlight: 'Principio Carnegie en campo: quien escucha con respeto, recuerda el nombre del agricultor y valora su experiencia logra mucha mayor adopción técnica que quien da órdenes.'
        }
      ],
      referenceTable: {
        title: 'Comparación de los 4 estilos de comunicación en el trabajo',
        headers: ['Estilo', 'Actitud hacia uno mismo y el otro', 'Ejemplo de frase', 'Resultado habitual'],
        rows: [
          ['Pasivo', 'Yo pierdo / Tú ganas', '"Bueno... hazlo como tú creas"', 'Errores técnicos y frustración silenciosa'],
          ['Agresivo', 'Yo gano / Tú pierdes', '"¡Qué barbaridad, todo lo haces mal!"', 'Resentimiento, miedo y rotación de personal'],
          ['Pasivo-Agresivo', 'Ambos pierden', '"Sí, claro, hazlo tú que eres el genio"', 'Tensión oculta y sabotaje del equipo'],
          ['Asertivo', 'Yo gano / Tú ganas', '"Noté este ajuste pendiente; corrijámoslo juntos"', 'Confianza, claridad y soluciones duraderas']
        ]
      },
      formulas: [
        { label: 'Mensaje Asertivo (HIP)', expression: 'Hecho observable + Impacto concreto + Propuesta respetuosa', note: 'Evita etiquetas personales ("siempre", "nunca", "descuidado").' },
        { label: 'Regla del Parafraseo', expression: '"Si comprendí bien, usted observa [resumen]. ¿Es correcto?"', note: 'Reduce malentendidos de campo en más de la mitad.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Convierte la frase agresiva "¡Siempre llegas tarde a las prácticas y nos perjudicas a todos!" en un mensaje asertivo usando Hecho + Impacto + Propuesta.',
          steps: [
            'Hecho observable (sin "siempre"): "Hoy y el lunes pasado llegaste 20 minutos después de iniciar la práctica."',
            'Impacto concreto: "Eso nos retrasa al tomar las mediciones de parcela antes de que suba el sol."',
            'Propuesta constructiva: "¿Podemos coordinar salir 15 minutos antes o avisar la noche previa para distribuir tareas?"'
          ],
          answer: '"En las últimas dos prácticas llegaste 20 minutos tarde, lo que retrasa las mediciones del grupo; coordinemos cómo llegar puntuales o distribuir roles con anticipación."'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Traduce una recomendación técnica compleja ("Aplique 2 t/ha de CaCO₃ para neutralizar el aluminio intercambiable") a lenguaje claro y respetuoso para un agricultor de maíz.',
          steps: [
            'Valida primero su observación: "Como usted notó, las raíces están cortas y el fertilizante no rinde igual."',
            'Traduce sin perder rigor: "El suelo está demasiado ácido, y esa acidez \'amarra\' el abono para que la planta no lo pueda comer."',
            'Da la dosis en unidades locales prácticas: "Necesitamos aplicar cal agrícola (aprox. 30 quintales por manzana) un mes antes de sembrar para destrabar los nutrientes."'
          ],
          answer: 'Explicación clara con analogía cotidiana y dosis convertida a quintales por manzana'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Usar palabras absolutistas como "siempre" o "nunca" al dar retroalimentación.',
          correction: 'Describe fechas y hechos concretos; las generalizaciones ponen a la otra persona a la defensiva al instante.'
        },
        {
          mistake: 'Hablar con exceso de jerga académica para "impresionar" en comunidades rurales.',
          correction: 'La verdadera maestría técnica consiste en explicar lo complejo de manera sencilla y útil.'
        }
      ],
      agronomyConnection:
        'Indispensable para Extensión Rural, días de campo, capacitación a cuadrillas, ventas técnicas consultivas y trabajo en equipo universitario.',
      masteryChecklist: [
        'Construyo mensajes asertivos con la estructura Hecho + Impacto + Propuesta.',
        'Practico la escucha activa usando preguntas abiertas y parafraseo.',
        'Traduzco conceptos agronómicos complejos a lenguaje accesible y respetuoso.'
      ],
      practiceChecks: [
        {
          id: 'dhp-m3-c1',
          question: '¿Cuál de las siguientes respuestas ejemplifica mejor la comunicación ASERTIVA?',
          options: [
            '"Nunca aportas nada útil al grupo, mejor vete."',
            '"Faltan las tablas de la sección 3 y entregamos mañana; ¿puedes enviarlas hoy a las 6 p.m. para revisarlas juntos?"',
            '"Qué lindo que te tomes tu tiempo mientras los demás trabajamos."',
            '"No digo nada para no pelear, aunque el informe esté incompleto."'
          ],
          correctIndex: 1,
          explanation: 'Describe un hecho objetivo, señala el impacto temporal y plantea un acuerdo respetuoso y concreto.'
        },
        {
          id: 'dhp-m3-c2',
          question: '¿Qué busca el "Diálogo de Saberes" en la extensión agrícola rural?',
          options: [
            'Combinar respetuosamente la ciencia agronómica con la experiencia local del productor',
            'Usar únicamente vocabulario científico en inglés',
            'Delegar todas las decisiones sin asesoría técnica',
            'Reemplazar por completo toda práctica tradicional sin preguntar'
          ],
          correctIndex: 0,
          explanation: 'El diálogo horizontal genera adopción real de tecnología al integrar evidencia científica y sabiduría local.'
        }
      ]
    },
    {
      id: 'dhp-m4',
      number: 4,
      level: 'Intermedio',
      readingTime: '19 min',
      accentHue: '#355c38',
      title: 'Gestión del Tiempo, Productividad y Hábitos de Alto Rendimiento',
      subtitle: 'Sistemas prácticos para dominar 6 cursos por semestre, prácticas de campo y vida personal sin agotarte.',
      objectives: [
        'Clasificar tareas diarias utilizando la Matriz de Eisenhower (Urgente vs. Importante) de Stephen Covey.',
        'Aplicar técnicas de enfoque profundo (Pomodoro, Time Blocking y regla de los 2 minutos) para vencer la procrastinación.',
        'Diseñar ciclos de hábitos sostenibles (Señal → Rutina → Recompensa) protegiendo el sueño y la salud mental.'
      ],
      fieldHook:
        'En agronomía la naturaleza no espera: si pospones la siembra, el control preventivo de roya o la calibración de riego, lo "importante" se convierte en una emergencia "urgente" mucho más cara. Lo mismo ocurre con los parciales universitarios.',
      keyTerms: [
        { term: 'Matriz de Eisenhower', definition: 'Herramienta de 4 cuadrantes que clasifica tareas según Urgencia e Importancia; el éxito profesional vive en el Cuadrante II (Importante pero No Urgente).' },
        { term: 'Procrastinación', definition: 'Postergación voluntaria de una tarea valiosa por evasión emocional (miedo a fallar, aburrimiento o sobrecarga), no simple pereza.' },
        { term: 'Bloqueo de Tiempo (Time Blocking)', definition: 'Asignar bloques concretos en el calendario para tareas prioritarias antes de que el día se llene de interrupciones.' },
        { term: 'Técnica Pomodoro', definition: 'Ciclos de 25 minutos de concentración sin celular seguidos de 5 minutos de pausa activa (y 15–20 min tras 4 ciclos).' }
      ],
      sections: [
        {
          heading: '1. La Matriz de Eisenhower: salir del modo "apagar incendios"',
          paragraphs: [
            'Muchas personas confunden estar "ocupadas" con ser productivas. La Matriz de Eisenhower divide tus actividades en cuatro cuadrantes: Cuadrante I (Urgente e Importante: crisis, examen mañana, plaga fuera de control → HACER YA); Cuadrante II (No Urgente pero Importante: estudiar cada semana, planificar riego, ejercitarte, aprender CAD → PLANIFICAR); Cuadrante III (Urgente pero No Importante: interrupciones menores, mensajes sin prioridad → DELEGAR o acotar); Cuadrante IV (Ni Urgente ni Importante: horas sin rumbo en redes → ELIMINAR).',
            'El secreto de los estudiantes y gerentes de finca sobresalientes es invertir la mayor parte de su semana en el Cuadrante II: al planificar y prevenir, las crisis del Cuadrante I se desploman.'
          ],
          highlight: 'Principio clave: Todo lo que descuidas hoy en el Cuadrante II (prevención y estudio continuo) explota mañana como crisis en el Cuadrante I.'
        },
        {
          heading: '2. Vencer la procrastinación con bloques de enfoque',
          paragraphs: [
            'Procrastinamos sobre todo cuando una tarea se siente gigante y borrosa ("hacer el proyecto de CAD"). El antídoto inmediato es dividirla en un primer paso ridículamente pequeño ("abrir el archivo y trazar el perímetro en 15 minutos") y activar un Pomodoro de 25 minutos con el teléfono en otra habitación o en modo avión.',
            'Además, la Regla de los 2 Minutos (David Allen) indica que si una tarea útil toma menos de 2 minutos (confirmar una hora de práctica, archivar un PDF), hazla de inmediato para liberar carga mental.'
          ]
        },
        {
          heading: '3. Ingeniería de hábitos y prevención del agotamiento (burnout)',
          paragraphs: [
            'La fuerza de voluntad se agota al final del día; los buenos hábitos funcionan en piloto automático. Para construir un hábito académico (por ejemplo, repasar 30 minutos diarios) hazlo obvio (deja tu cuaderno listo sobre la mesa), atractivo, sencillo de iniciar y medible con un calendario de racha.',
            'Dormir menos de 7 horas destruye la consolidación de la memoria en el hipocampo y dispara los errores en cálculos. Descansar no es perder el tiempo: es parte del alto rendimiento cognitivo.'
          ]
        }
      ],
      referenceTable: {
        title: 'Matriz de Eisenhower aplicada a la semana del agroestudiante',
        headers: ['Cuadrante', 'Criterio', 'Ejemplos universitarios / campo', 'Acción recomendada'],
        rows: [
          ['C1 · Crisis', 'Urgente e Importante', 'Parcial mañana, falla de bomba de riego', 'Hacer de inmediato'],
          ['C2 · Estrategia', 'Importante, No Urgente', 'Estudiar módulos semanales, practicar CAD, prevenir plagas', 'Agendar en bloques fijos (prioridad)'],
          ['C3 · Ruido', 'Urgente, No Importante', 'Chats grupales fuera de tema, favores improvisados', 'Acotar horario o delegar'],
          ['C4 · Fuga', 'Ni Urgente ni Importante', 'Scroll infinito en redes durante 2 horas', 'Limitar o eliminar']
        ]
      },
      formulas: [
        { label: 'Ley de Pareto (80/20)', expression: '20 % de las acciones clave generan el 80 % de tus resultados', note: 'Identifica las 2 o 3 tareas críticas de cada día antes de revisar mensajes.' },
        { label: 'Ciclo Pomodoro estándar', expression: '4 × (25 min enfoque total + 5 min descanso) + 20 min pausa larga', note: 'Silencia notificaciones por completo durante los 25 minutos.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Tienes 4 pendientes hoy: A) entregar informe de Biología a las 11:59 p.m.; B) empezar a estudiar Álgebra para el parcial de dentro de 10 días; C) ver videos aleatorios en TikTok; D) responder un chat no urgente de amigos. Clasifícalos en la Matriz de Eisenhower.',
          steps: [
            'A (informe hoy) = Cuadrante I (Urgente e Importante → ejecutar primero).',
            'B (estudiar con 10 días de anticipación) = Cuadrante II (Importante, No Urgente → agendar bloque fijo hoy).',
            'D (chat no urgente) = Cuadrante III (responder en horario acotado de descanso).',
            'C (scroll sin propósito) = Cuadrante IV (eliminar hasta terminar prioridades).'
          ],
          answer: 'A→C1, B→C2, D→C3, C→C4'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Como encargado de una finca de hortalizas trabajas 12 horas diarias apagando emergencias de insumos faltantes y atrasos de cosecha. ¿Qué hábito de Cuadrante II resuelve la raíz del problema?',
          steps: [
            'Diagnostica: vivir en C1 ocurre por falta de planificación semanal anticipada.',
            'Instala un bloque fijo de 45 minutos cada viernes por la tarde (Cuadrante II) para revisar inventario de insumos, cronograma de aplicaciones y mantenimiento preventivo de bombas para la semana siguiente.',
            'Comparte la lista de tareas del lunes con los encargados antes de cerrar el sábado.'
          ],
          answer: 'Reunión fija semanal de planificación e inventario preventivo (Cuadrante II)'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Practicar "multitarea" estudiando con redes sociales y notificaciones abiertas.',
          correction: 'El cerebro no hace multitarea real: cada interrupción cuesta entre 10 y 20 minutos recuperar la concentración profunda.'
        },
        {
          mistake: 'Trasnochar toda la noche antes de un examen de Álgebra o CAD.',
          correction: 'La falta de sueño reduce la memoria de trabajo y aumenta los errores de signos; rinde mucho más repasar 45 min durante 5 días y dormir bien.'
        }
      ],
      agronomyConnection:
        'La gestión del tiempo se traduce directamente en calendarios fenológicos, cronogramas de fertilización/riego y administración eficiente de fincas.',
      masteryChecklist: [
        'Clasifico mis pendientes en los 4 cuadrantes de Eisenhower protegiendo el Cuadrante II.',
        'Aplico bloques Pomodoro sin distracciones para vencer la procrastinación.',
        'Estructuro un horario semanal realista que integra estudio, prácticas y descanso.'
      ],
      practiceChecks: [
        {
          id: 'dhp-m4-c1',
          question: 'Según la Matriz de Eisenhower, ¿en qué cuadrante conviene invertir la mayor parte de tu planificación estratégica para reducir crisis?',
          options: ['Cuadrante III (Urgente pero No Importante)', 'Cuadrante IV (Ni Urgente ni Importante)', 'Cuadrante I (Urgente e Importante)', 'Cuadrante II (Importante pero No Urgente)'],
          correctIndex: 3,
          explanation: 'El Cuadrante II (planificación, estudio constante, mantenimiento preventivo) evita que los asuntos importantes se conviertan en emergencias.'
        },
        {
          id: 'dhp-m4-c2',
          question: '¿Cuál es la causa psicológica más frecuente de la procrastinación en tareas complejas como un proyecto de diseño?',
          options: ['Trabajar en bloques de 25 minutos', 'Exceso de horas de sueño', 'Evasión ante tareas percibidas como abrumadoras o poco divididas en pasos pequeños', 'Usar listas de chequeo'],
          correctIndex: 2,
          explanation: 'Dividir un proyecto grande en un primer paso concreto de 15 minutos desactiva la parálisis y facilita iniciar.'
        }
      ]
    },
    {
      id: 'dhp-m5',
      number: 5,
      level: 'Aplicado',
      readingTime: '21 min',
      accentHue: '#5c4b23',
      title: 'Trabajo en Equipo, Liderazgo Situacional y Manejo de Cuadrillas',
      subtitle: 'Cómo pasar de "jefe que ordena" a líder agronómico que desarrolla capacidades y logra resultados en campo.',
      objectives: [
        'Diferenciar un grupo de trabajo de un equipo de alto desempeño (objetivo común, roles claros y responsabilidad compartida).',
        'Aplicar los 4 estilos del Liderazgo Situacional (Hersey y Blanchard) según la experiencia y motivación de cada colaborador.',
        'Reconocer las 4 etapas de madurez de un equipo (Tuckman: Formación, Tormenta, Normalización y Desempeño).'
      ],
      fieldHook:
        'En época de cosecha de café o trasplante de hortalizas puedes tener a cargo 30 personas con niveles muy distintos: trabajadores nuevos que necesitan instrucción paso a paso y caporales veteranos que solo requieren claridad de meta y confianza. Tratar a todos igual reduce el rendimiento.',
      keyTerms: [
        { term: 'Liderazgo Situacional', definition: 'Modelo que adapta el estilo de dirección (Dirigir, Persuadir/Entrenar, Participar o Delegar) al nivel de competencia y compromiso del colaborador.' },
        { term: 'Sinergia', definition: 'Resultado colectivo superior a la suma de esfuerzos individuales cuando los roles del equipo se complementan.' },
        { term: 'Modelo de Tuckman', definition: 'Ciclo natural de evolución de los equipos: Formación (cortesía), Tormenta (roces iniciales), Normalización (acuerdos) y Desempeño (alta eficacia).' },
        { term: 'Delegación Efectiva', definition: 'Transferir autoridad y claridad de resultado esperado a una persona competente, manteniendo seguimiento acordado (no es abandonar la tarea).' }
      ],
      sections: [
        {
          heading: '1. Grupo vs. Equipo de alto desempeño',
          paragraphs: [
            'Un GRUPO es simplemente un conjunto de personas reunidas haciendo tareas paralelas con responsabilidad individual ("yo hice mi parte y que el resto vea"). Un EQUIPO DE ALTO DESEMPEÑO comparte una meta común medible, roles complementarios, reglas claras de comunicación y responsabilidad mutua sobre el resultado final.',
            'En la universidad y en la finca, todo equipo atraviesa inevitablemente la etapa de "Tormenta" (modelo de Tuckman), donde surgen desacuerdos sobre cómo trabajar. Un buen líder no se asusta ante la tormenta: facilita acuerdos escritos (quién hace qué y para cuándo) para pasar rápido a Normalización y Desempeño.'
          ]
        },
        {
          heading: '2. Los 4 estilos del Liderazgo Situacional en el campo',
          paragraphs: [
            'Hersey y Blanchard demostraron que no existe un "único estilo perfecto" de líder. Todo depende de la madurez del colaborador para UNA TAREA específica: 1) E1 Dirigir (alta dirección, bajo apoyo): ideal para un trabajador nuevo con entusiasmo pero sin técnica aún (ej. primer día calibrando boquillas); 2) E2 Entrenar / Persuadir (alta dirección, alto apoyo): cuando ya intentó la tarea, descubrió su dificultad y se desanima un poco.',
            '3) E3 Participar / Apoyar (baja dirección, alto apoyo): para quien ya domina la técnica pero duda de su criterio y necesita respaldo; 4) E4 Delegar (baja dirección, bajo apoyo): para colaboradores expertos y motivados (ej. un caporal experimentado), a quienes les das la meta y autonomía con puntos de control.'
          ],
          highlight: 'Error típico de jefes novatos: microgestionar (E1) a un caporal experto (lo desmotiva) o delegar sin explicar (E4) a un practicante nuevo (produce errores graves).'
        },
        {
          heading: '3. Retroalimentación constructiva y liderazgo con el ejemplo',
          paragraphs: [
            'En el campo el respeto se gana con coherencia: llegar puntual, conocer el trabajo real bajo el sol, reconocer los aciertos en público y corregir los errores en privado con respeto. La retroalimentación efectiva es oportuna (el mismo día), específica (sobre la labor, no sobre el carácter) y orientada a mejorar la siguiente jornada.'
          ]
        }
      ],
      referenceTable: {
        title: 'Guía rápida de Liderazgo Situacional (Hersey & Blanchard)',
        headers: ['Nivel del colaborador', 'Competencia / Compromiso', 'Estilo del líder', 'Ejemplo en finca agrícola'],
        rows: [
          ['M1 · Principiante entusiasta', 'Baja competencia / Alto compromiso', 'E1 · Dirigir', 'Demostrar paso a paso cómo podar una planta joven'],
          ['M2 · Aprendiz desilusionado', 'Competencia media / Bajo compromiso', 'E2 · Entrenar', 'Acompañar, explicar el "porqué" y animar sus avances'],
          ['M3 · Capaz pero cauteloso', 'Alta competencia / Compromiso variable', 'E3 · Participar', 'Escuchar su propuesta de riego y decidir en conjunto'],
          ['M4 · Experto autónomo', 'Alta competencia / Alto compromiso', 'E4 · Delegar', 'Definir meta de cosecha semanal y dar plena autonomía']
        ]
      },
      formulas: [
        { label: 'Fórmula de Delegación Clara', expression: 'Delegación = Objetivo claro + Recursos + Autoridad + Fecha de revisión', note: 'Sin recursos o sin fecha de seguimiento no es delegación, es abandono.' },
        { label: 'Regla de Oro del Liderazgo Rural', expression: 'Reconoce en público  |  Corrige en privado con respeto', note: 'Preserva la dignidad de cada trabajador y multiplica la lealtad del equipo.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Tu equipo universitario de 5 personas está en la etapa de "Tormenta": dos discuten por el enfoque del trabajo y uno no responde mensajes. ¿Qué acciones tomas para llevarlo a Normalización?',
          steps: [
            'Convoca una reunión breve de 15 minutos con agenda clara.',
            'Define un acuerdo de equipo: divide el proyecto en 5 entregables claros con responsable y fecha interna 48 h antes de la entrega oficial.',
            'Acuerda el canal único de comunicación y un chequeo rápido a mitad de semana.'
          ],
          answer: 'Estableces roles escritos, fechas internas y reglas claras de comunicación'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'En una finca tienes a Don Mario (18 años de experiencia injertando aguacate, muy comprometido) y a Luis (primer día en el vivero, con muchas ganas pero sin técnica). ¿Qué estilo situacional usas con cada uno?',
          steps: [
            'Con Luis (M1: baja competencia, alto entusiasmo): aplica E1 Dirigir — muéstrale el corte paso a paso, supervisa sus primeros 10 injertos y corrige la técnica en el momento.',
            'Con Don Mario (M4: alta competencia y compromiso): aplica E4 Delegar — acuerda la meta de 300 injertos semanales con 90 % de prendimiento, asegúrale navajas y cinta, y pídele incluso apoyo como mentor.'
          ],
          answer: 'Estilo E1 (Dirigir) con Luis y Estilo E4 (Delegar) con Don Mario'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Humillar o regañar a un trabajador frente a toda la cuadrilla.',
          correction: 'Las correcciones técnicas siempre se hacen en privado y con trato digno; humillar destruye el clima laboral y la productividad.'
        },
        {
          mistake: 'Hacer todo el trabajo tú mismo porque "nadie lo hace igual de rápido".',
          correction: 'Un líder que no enseña ni delega se convierte en cuello de botella y nunca podrá administrar una finca grande.'
        }
      ],
      agronomyConnection:
        'Base directa de Administración Agrícola (7.º Semestre), manejo de personal de campo, cooperativas de productores y gerencia agroindustrial.',
      masteryChecklist: [
        'Distingo los 4 estilos de Liderazgo Situacional y elijo el adecuado para cada persona.',
        'Reconozco las 4 fases de Tuckman y sé cómo guiar un equipo desde Tormenta hacia Desempeño.',
        'Delego tareas con claridad de objetivo, recursos y seguimiento.'
      ],
      practiceChecks: [
        {
          id: 'dhp-m5-c1',
          question: 'Según el Liderazgo Situacional, ¿qué estilo debes aplicar con un trabajador recién contratado que está muy motivado pero aún no sabe operar la sembradora?',
          options: ['E4 · Delegar sin supervisión', 'E1 · Dirigir con instrucciones claras y demostración paso a paso', 'E3 · Dejar que decida el procedimiento solo', 'Ignorar los primeros errores'],
          correctIndex: 1,
          explanation: 'Ante baja competencia técnica y alto entusiasmo (M1), el líder debe dirigir con claridad y enseñar la técnica exacta.'
        },
        {
          id: 'dhp-m5-c2',
          question: 'En el modelo de Tuckman, ¿cómo se llama la etapa donde aparecen roces iniciales por diferencias de criterio antes de establecer normas claras?',
          options: ['Tormenta (Storming)', 'Desempeño', 'Clausura', 'Formación'],
          correctIndex: 0,
          explanation: 'La etapa de Tormenta es normal en todo equipo nuevo; superarla con acuerdos claros conduce a la Normalización y Desempeño.'
        }
      ]
    },
    {
      id: 'dhp-m6',
      number: 6,
      level: 'Avanzado',
      readingTime: '20 min',
      accentHue: '#7a3b24',
      title: 'Negociación, Mediación y Resolución Constructiva de Conflictos',
      subtitle: 'Método Harvard de negociación por intereses para lograr acuerdos ganar-ganar en agua, tierras y comercio agrícola.',
      objectives: [
        'Diferenciar posiciones rígidas de intereses reales subyacentes usando el Método de Negociación de Harvard.',
        'Identificar los 5 estilos de manejo de conflictos (Thomas-Kilmann) y cuándo aplicar la colaboración.',
        'Aplicar el concepto de MAAN (Mejor Alternativa a un Acuerdo Negociado) antes de negociar precios, insumos o contratos.'
      ],
      fieldHook:
        'Dos comunidades comparten el mismo nacimiento de agua para riego en verano y ambas exigen "el 100 % del caudal de día". Si negocian por posiciones rígidas terminan en conflicto social; si negocian por intereses reales descubren turnos horarios, reservorios nocturnos y tecnificación por goteo donde ambos ganan.',
      keyTerms: [
        { term: 'Posición vs. Interés', definition: 'La Posición es lo que alguien exige ("quiero Q200 por quintal"); el Interés es la necesidad real detrás ("necesito cubrir costos de cosecha y tener liquidez esta semana").' },
        { term: 'MAAN (BATNA)', definition: 'Mejor Alternativa a un Acuerdo Negociado: tu plan B real si la negociación no prospera; te da poder y evita aceptar malos tratos por desesperación.' },
        { term: 'Criterios Objetivos', definition: 'Estándares externos imparciales (precios de mercado, análisis de laboratorio, mediciones topográficas) que resuelven disputas sin luchas de ego.' },
        { term: 'Mediación', definition: 'Proceso voluntario donde un tercero imparcial facilita el diálogo para que las partes construyan su propio acuerdo duradero.' }
      ],
      sections: [
        {
          heading: '1. Los 4 principios del Método de Negociación de Harvard',
          paragraphs: [
            'Desarrollado por Roger Fisher y William Ury, el Método Harvard transforma negociaciones tensas en acuerdos inteligentes mediante cuatro reglas: 1) Separa a las personas del problema (ataca el problema, nunca a la persona); 2) Concéntrate en los INTERESES, no en las posiciones rígidas; 3) Genera múltiples opciones de beneficio mutuo antes de decidir; 4) Insiste en usar CRITERIOS OBJETIVOS independientes (tablas oficiales, porcentajes de humedad medidos, contratos escritos).'
          ],
          highlight: 'Pregunta mágica en toda negociación: "¿Para qué necesita eso exactamente?" — esa sola pregunta abre la puerta desde la posición rígida hacia el interés real.'
        },
        {
          heading: '2. Los 5 estilos de manejo de conflictos (Thomas-Kilmann)',
          paragraphs: [
            'Frente a un conflicto existen cinco respuestas posibles según cuánto priorizas tus objetivos y cuánto priorizas la relación: Competir (yo gano/tú pierdes, útil solo en emergencias de seguridad), Evadir (posponer temas triviales o dejar enfriar ánimos), Ceder/Complacer (cuando el tema importa poco y cuidar la relación importa mucho), Comprometer (partir la diferencia 50/50 rápido) y Colaborar (buscar solución creativa ganar-ganar donde se satisfacen los intereses de ambos).'
          ]
        },
        {
          heading: '3. Preparar tu MAAN antes de sentarte a negociar',
          paragraphs: [
            'Nunca entres a negociar precios de cosecha, compra de agroquímicos o salarios sin conocer tu MAAN (tu mejor alternativa si dices "no"). Si un intermediario te ofrece un precio injusto por tu tomate pero ya investigaste cooperativas, mercados regionales o venta directa (un MAAN fuerte), negocias con serenidad y firmeza.'
          ]
        }
      ],
      referenceTable: {
        title: 'Los 4 pilares del Método Harvard aplicados al agro',
        headers: ['Principio Harvard', 'Error tradicional', 'Aplicación profesional en agronomía'],
        rows: [
          ['Separar persona del problema', 'Insultar al comprador o proveedor', 'Mantener trato cordial mientras se revisan cifras y calidad'],
          ['Enfocarse en intereses', 'Pelear por una cifra fija sin ceder', 'Explorar plazo de pago, volumen, flete y calidad acordada'],
          ['Opciones de beneficio mutuo', 'Creer que el pastel es fijo', 'Pactar entregas escalonadas con prima por calidad constante'],
          ['Criterios objetivos', 'Decidir por "quién grita más"', 'Usar grados Brix, % humedad o precios de referencia del mercado']
        ]
      },
      formulas: [
        { label: 'Zona de Posible Acuerdo (ZOPA)', expression: 'Precio mínimo vendedor ≤ Acuerdo ≤ Precio máximo comprador', note: 'Si existe ZOPA, la colaboración permite cerrar un trato beneficioso para ambos.' },
        { label: 'Poder real en negociación', expression: 'Mejor MAAN (Plan B) = Mayor tranquilidad y mejores condiciones', note: 'Prepara siempre al menos 2 alternativas antes de negociar.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Un comprador ofrece Q110/caja por tu cosecha de aguacate alegando "baja calidad", cuando el mercado paga Q145 por primera calidad. ¿Cómo aplicas Criterios Objetivos?',
          steps: [
            'Separa la persona del problema: evita discutir acaloradamente sobre opiniones subjetivas.',
            'Propón criterios medibles: clasifica una muestra aleatoria por calibre (gramos por fruto), % de materia seca y ausencia de daños mecánicos.',
            'Negocia precios diferenciados por categoría (primera a Q145, segunda a Q110) respaldados por el boletín de precios vigente.'
          ],
          answer: 'Clasificas la cosecha con estándares medibles de calibre y calidad para pactar precio justo por categoría'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Dos grupos de regantes discuten por el turno de agua de un canal comunitario: el grupo A quiere regar todas las mañanas y el grupo B también. ¿Cómo medias usando intereses?',
          steps: [
            'Explora intereses reales: el grupo A produce hortalizas sensibles al sol de mediodía; el grupo B tiene trabajadores disponibles solo de 6 a 11 a.m.',
            'Genera opciones ganar-ganar: alternar turnos mañana/tarde cada 2 días, instalar reservorio nocturno comunal y migrar a goteo para reducir el caudal requerido a la mitad.',
            'Formaliza el calendario por escrito con aforo medido en compuertas (criterio objetivo).'
          ],
          answer: 'Acuerdo rotativo documentado con aforo objetivo + plan de almacenamiento nocturno y eficiencia de riego'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Confundir "negociar por intereses" con ceder débilmente ante todo.',
          correction: 'El método Harvard es duro con el problema y los criterios objetivos, pero respetuoso con las personas.'
        },
        {
          mistake: 'Negociar acuerdos comerciales o laborales únicamente "de palabra" sin dejar constancia.',
          correction: 'Un resumen escrito claro (precios, fechas, calidades y responsables) previene el 90 % de conflictos futuros.'
        }
      ],
      agronomyConnection:
        'Fundamental para Economía Agrícola, Gestión de Agua de Riego, Comercio Internacional, cooperativismo y relaciones con proveedores y comunidades.',
      masteryChecklist: [
        'Distingo la posición superficial del interés real en una negociación.',
        'Defino mi MAAN y criterios objetivos antes de negociar contratos o precios.',
        'Elijo el estilo Thomas-Kilmann adecuado según la importancia del tema y la relación.'
      ],
      practiceChecks: [
        {
          id: 'dhp-m6-c1',
          question: '¿Qué significa conocer tu MAAN (Mejor Alternativa a un Acuerdo Negociado) antes de negociar la venta de una cosecha?',
          options: [
            'Subir el precio al doble sin justificación',
            'Negociar sin revisar costos de producción',
            'Aceptar la primera oferta por miedo a perder al comprador',
            'Tener claridad de tu mejor plan B real si no llegan a un acuerdo justo'
          ],
          correctIndex: 3,
          explanation: 'El MAAN define tu piso mínimo aceptable y te permite rechazar acuerdos desfavorables con seguridad.'
        },
        {
          id: 'dhp-m6-c2',
          question: 'En una disputa sobre calidad de grano, ¿cuál de los siguientes es un "criterio objetivo" según el Método Harvard?',
          options: [
            'Lo que recuerda un vecino del año anterior',
            'La opinión personal del comprador más antiguo',
            'El porcentaje de humedad e impurezas medido con equipo calibrado',
            'El tono de voz más firme durante la reunión'
          ],
          correctIndex: 2,
          explanation: 'Un criterio objetivo es un estándar técnico medible, verificable e independiente de la voluntad de las partes.'
        }
      ]
    },
    {
      id: 'dhp-m7',
      number: 7,
      level: 'Profundización',
      readingTime: '20 min',
      accentHue: '#204d66',
      title: 'Oratoria Técnica, Días de Campo y Comunicación Digital Agrícola',
      subtitle: 'Cómo presentar proyectos, defender tesis, impartir capacitaciones rurales y divulgar agronomía en redes.',
      objectives: [
        'Estructurar cualquier exposición técnica o defensa de proyecto en 3 actos claros (Gancho → Evidencia → Llamado a la acción).',
        'Aplicar principios de diseño visual limpio en diapositivas y demostraciones prácticas en días de campo.',
        'Comunicar ciencia agronómica rigurosa y atractiva en canales digitales (como Instagram) combatiendo la desinformación.'
      ],
      fieldHook:
        'Hoy un ingeniero agrónomo no solo habla frente a un jurado de tesis o 40 productores bajo una galera: también educa a miles de agricultores y estudiantes a través de reels, carruseles técnicos y plataformas abiertas. Saber presentar bien multiplica tu impacto.',
      keyTerms: [
        { term: 'Estructura en 3 Actos', definition: 'Apertura (problema real que atrapa atención), Desarrollo (2–3 ideas clave con datos y ejemplos) y Cierre (resumen memorable y acción concreta).' },
        { term: 'Regla 6×6 en Diapositivas', definition: 'Principio visual de limpieza: máximo ~6 líneas cortas por diapositiva, apoyo gráfico claro y cero párrafos leídos literalmente.' },
        { term: 'Día de Campo', definition: 'Jornada participativa en parcela real donde los productores ven, tocan y comparan resultados de una tecnología agrícola ("aprender haciendo").' },
        { term: 'Divulgación Científica Digital', definition: 'Traducir evidencia agronómica confiable en contenidos breves, visuales y verificables para redes sociales y web.' }
      ],
      sections: [
        {
          heading: '1. Cómo vencer el miedo escénico y estructurar una exposición memorable',
          paragraphs: [
            'El nerviosismo antes de hablar en público es fisiológicamente normal (adrenalina preparando tu energía). No se vence "dejando de sentir nervios", sino con preparación sólida: dominar los primeros 60 segundos, ensayar en voz alta cronometrado y enfocarte en servir al público en vez de juzgarte a ti mismo.',
            'Estructura toda exposición técnica con la regla de 3: 1) Apertura con un dato real o pregunta de campo ("¿Sabían que un mal muestreo de suelo puede desperdiciar hasta 40 % del presupuesto en fertilizante?"); 2) Cuerpo con máximo 3 bloques ordenados y respaldados por evidencia; 3) Cierre con 1 conclusión práctica accionable.'
          ]
        },
        {
          heading: '2. Diapositivas profesionales vs. muros de texto',
          paragraphs: [
            'Las diapositivas son un apoyo VISUAL para tu audiencia, nunca tu guion de lectura. Cuando llenas una lámina con 15 líneas de texto diminuto, el público intenta leer y deja de escucharte. Usa una idea central por diapositiva, tipografía grande legible desde atrás, alto contraste, gráficos o fotos reales de campo y tablas resumidas.'
          ],
          highlight: 'Prueba de calidad visual: Si tu diapositiva requiere que leas párrafos enteros de espaldas al público, necesita resumirse en 3–4 viñetas y un gráfico.'
        },
        {
          heading: '3. Días de campo y divulgación agronómica en Instagram y web',
          paragraphs: [
            'En un Día de Campo la metodología demostrativa ("ver para creer") supera por mucho a una charla teórica encerrada: organiza estaciones rotativas de 15 minutos con parcelas testigo vs. tratada, entrega guías resumidas prácticas y abre espacio real para preguntas.',
            'En redes sociales como Instagram, el agroestudiante puede convertirse en referente compartiendo diagnósticos reales, pasos claros en carruseles, fuentes científicas confiables y dirigiendo a las personas a una biblioteca abierta donde puedan profundizar con orden.'
          ]
        }
      ],
      referenceTable: {
        title: 'Checklist comparativo: Exposición técnica amateur vs. profesional',
        headers: ['Elemento', 'Exposición amateur', 'Exposición profesional'],
        rows: [
          ['Inicio', '"Buenas, hoy les voy a hablar de..."', 'Pregunta o caso real de campo que despierta interés'],
          ['Diapositivas', 'Párrafos largos copiados de Word', '1 idea clave + gráfico/foto real + texto conciso'],
          ['Voz y postura', 'Leer rápido mirando la pantalla', 'Contacto visual, pausas, tono variado y postura abierta'],
          ['Preguntas difíciles', 'Improvisar datos inventados', 'Responder con evidencia o decir honestamente que se verificará']
        ]
      },
      formulas: [
        { label: 'Estructura de Presentación (3 Actos)', expression: 'Gancho (15 %) → 3 Puntos con Evidencia (70 %) → Cierre Accionable (15 %)', note: 'Funciona igual para un video de 90 segundos, una clase o una defensa de tesis.' },
        { label: 'Regla de Divulgación Digital', expression: 'Problema real + Explicación visual clara + Fuente verificable', note: 'Combate mitos agrícolas con ciencia accesible.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Tienes 5 minutos para presentar los resultados de tu parcela demostrativa de maíz en clase. ¿Cómo distribuyes exactamente el tiempo?',
          steps: [
            'Minuto 0:00–0:45 (Gancho y objetivo): muestra foto comparativa de mazorcas y plantea el problema evaluado.',
            'Minuto 0:45–4:15 (Evidencia en 3 bloques): metodología breve (1 min), tabla/gráfico de rendimiento (1.5 min) y análisis económico costo-beneficio (1 min).',
            'Minuto 4:15–5:00 (Cierre): resume 2 recomendaciones prácticas y agradece abriendo a preguntas.'
          ],
          answer: 'Distribución 45 s inicio + 3.5 min evidencia en 3 bloques + 45 s cierre práctico'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Durante un Día de Campo un productor te hace una pregunta sobre una plaga poco común de la que no recuerdas la dosis exacta en ese instante. ¿Cómo respondes profesionalmente?',
          steps: [
            'Valora la pregunta frente al grupo: "Excelente pregunta, ese caso requiere precisión para no dañar el cultivo."',
            'Sé honesto (ética + credibilidad): "No voy a adivinar una dosis de memoria; permítame tomar foto de la hoja y revisar la ficha técnica oficial."',
            'Comprométete con un plazo concreto: "Hoy por la tarde le envío el protocolo exacto y verificado al grupo de la cooperativa."'
          ],
          answer: 'Reconoces el valor de la consulta, evitas improvisar dosis y entregas la respuesta verificada en un plazo acordado'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Inventar cifras o dosis ante una pregunta difícil por miedo a decir "lo voy a verificar".',
          correction: 'La honestidad técnica aumenta tu prestigio; una dosis inventada puede arruinar una cosecha.'
        },
        {
          mistake: 'Sobrecargar una exposición de 10 minutos con 35 diapositivas llenas de texto.',
          correction: 'Calcula aproximadamente 1 diapositiva limpia por cada 1–1.5 minutos de presentación.'
        }
      ],
      agronomyConnection:
        'Te prepara directamente para Comunicación Científica (2.º Semestre), Extensión Rural (9.º Semestre), defensas de Seminario de Tesis I y II, y divulgación profesional.',
      masteryChecklist: [
        'Estructuro exposiciones en 3 actos con tiempos medidos y cierre accionable.',
        'Diseño diapositivas limpias evitando leer muros de texto de espaldas al público.',
        'Respondo preguntas difíciles con serenidad y rigor científico sin improvisar.'
      ],
      practiceChecks: [
        {
          id: 'dhp-m7-c1',
          question: '¿Cuál es el error más perjudicial al diseñar diapositivas para una exposición técnica universitaria?',
          options: [
            'Usar gráficos comparativos limpios',
            'Llenar la diapositiva con párrafos largos y leerlos literalmente',
            'Incluir fotografías reales del cultivo evaluado',
            'Limitar cada lámina a una idea central'
          ],
          correctIndex: 1,
          explanation: 'Los muros de texto compiten con tu voz y desconectan a la audiencia; las diapositivas deben reforzar visualmente tus ideas.'
        },
        {
          id: 'dhp-m7-c2',
          question: 'Si en una capacitación rural te preguntan una dosis exacta de un producto que no recuerdas con certeza, ¿cuál es la respuesta profesional correcta?',
          options: [
            'Indicar con honestidad que verificarás la ficha técnica oficial y enviarás la dosis exacta en un plazo definido',
            'Recomendar el doble de dosis por seguridad',
            'Dar una dosis aproximada para no perder autoridad',
            'Ignorar la pregunta y cambiar de tema'
          ],
          correctIndex: 0,
          explanation: 'Nunca se improvisa una dosis en agronomía; verificar y cumplir con devolver el dato exacto construye credibilidad real.'
        }
      ]
    },
    {
      id: 'dhp-m8',
      number: 8,
      level: 'Dominio',
      readingTime: '22 min',
      accentHue: '#1d5438',
      title: 'Emprendimiento, Marca Profesional y Carrera en Agronomía',
      subtitle: 'Diseña tu propuesta de valor como futuro ingeniero agrónomo: CV de impacto, redes de contacto y visión emprendedora.',
      objectives: [
        'Construir un portafolio y currículum profesional enfocado en logros medibles desde los primeros semestres.',
        'Aplicar el Lienzo de Propuesta de Valor (problema del productor → solución rentable) para idear agronegocios.',
        'Integrar aprendizaje continuo, networking ético y marca personal coherente para destacar al egresar.'
      ],
      fieldHook:
        'El título universitario es la llave de entrada, pero el mercado agropecuario guatemalteco e internacional busca ingenieros capaces de crear soluciones: desde consultorías en riego y agricultura de precisión hasta marcas propias de café especial, hortalizas o bioinsumos.',
      keyTerms: [
        { term: 'Marca Personal Profesional', definition: 'Reputación coherente que construyes a través de tu ética, resultados verificables, especialización y presencia digital.' },
        { term: 'Propuesta de Valor', definition: 'Beneficio concreto, medible y diferenciado que tu servicio o producto agrícola resuelve para un cliente o productor.' },
        { term: 'Currículum Basado en Logros', definition: 'Hoja de vida que muestra evidencias concretas ("diseñé plano CAD de red de goteo para 2 ha") en vez de listas genéricas de tareas.' },
        { term: 'Aprendizaje Continuo (Lifelong Learning)', definition: 'Hábito profesional de actualizarse constantemente en tecnología agrícola, normativas climáticas y herramientas digitales.' }
      ],
      sections: [
        {
          heading: '1. Construye tu experiencia desde el 1.º Semestre (no al graduarte)',
          paragraphs: [
            'Uno de los errores más costosos es esperar al 10.º semestre para empezar a construir hoja de vida. Desde el primer año puedes documentar un Portafolio Técnico: fotografías comentadas de tus prácticas de campo, planos elaborados en CAD, guías educativas compartidas con agricultores, voluntariados y cursos complementarios.',
            'Al redactar tu currículum usa la fórmula de logros: Verbo de acción + Qué hiciste + Resultado medible ("Apoyé el muestreo de suelos en 5 parcelas de café, organizando los resultados en hoja técnica para plan de encalado").'
          ]
        },
        {
          heading: '2. Mentalidad emprendedora y agronegocios con valor agregado',
          paragraphs: [
            'Guatemala posee microclimas extraordinarios, pero vender materia prima sin diferenciación expone al productor a precios volátiles. El emprendimiento agronómico moderno busca agregar valor: trazabilidad, certificaciones sostenibles, transformación agroindustrial, asesoría técnica con drones/SIG o producción de pilones certificados.',
            'Todo emprendimiento viable comienza validando un problema real de clientes reales (hablar con 15 compradores o agricultores antes de invertir grandes capitales) y calculando costos reales, margen y punto de equilibrio.'
          ],
          highlight: 'Regla del emprendedor agrícola: Enamórate de resolver un problema real del productor o del mercado, no de una idea sin validar.'
        },
        {
          heading: '3. Networking auténtico y sostenibilidad de tu carrera',
          paragraphs: [
            'Las mejores oportunidades laborales y de negocio llegan a través de relaciones construidas con generosidad y cumplimiento: docentes, compañeros, técnicos de campo, asociaciones de productores y egresados. Cumplir siempre tus compromisos, compartir conocimiento útil y mantener una presencia profesional limpia en LinkedIn e Instagram abre puertas a lo largo de toda tu vida profesional.'
          ]
        },
        {
          heading: '4. Finanzas personales y prosperidad integral (Andrés Panasiuk)',
          paragraphs: [
            'El éxito profesional se derrumba si no administras tus ingresos. En "¿Cómo llego a fin de mes?", Andrés Panasiuk enseña que la tranquilidad financiera no depende solo de cuánto ganas, sino de cuánto gastas y cómo planificas. Sus pilares de prosperidad integral incluyen vivir con contentamiento dentro de tus posibilidades reales, evitar comprar por impulso con dinero que aún no tienes, practicar la paciencia financiera y cultivar generosidad responsable.',
            'En la práctica del agroestudiante y del joven profesional, esto se traduce en 4 acciones concretas: 1) Llevar un presupuesto mensual escrito antes de gastar; 2) Detectar "gastos hormiga" que frenan tu ahorro; 3) Construir un fondo de emergencia para imprevistos académicos o de cosecha antes de asumir deudas; y 4) Separar siempre las finanzas personales de la caja de tu emprendimiento o finca para saber si el proyecto realmente es rentable.'
          ],
          highlight: 'Regla financiera de Panasiuk: Un presupuesto escrito es decirle a tu dinero a dónde ir antes de preguntarte a dónde se fue.'
        }
      ],
      referenceTable: {
        title: 'Rutas profesionales y emprendedoras del Ingeniero Agrónomo',
        headers: ['Ruta profesional', 'Competencias clave', 'Cómo prepararte desde hoy'],
        rows: [
          ['Producción y Gerencia de Finca', 'Suelos, riego, liderazgo de cuadrillas, costos', 'Documentar prácticas de campo y aprender Excel/CAD'],
          ['Asesoría Técnica y Sanidad', 'MIP, nutrición vegetal, ética y comunicación', 'Practicar diagnósticos reales y comunicación clara'],
          ['Agricultura 4.0 y SIG', 'CAD, SIG, drones, estadística y datos', 'Dominar planos CAD, hojas de cálculo y mapas'],
          ['Agronegocios y Exportación', 'Calidad HACCP, GlobalG.A.P., negociación', 'Investigar cadenas de valor y crear portafolio propio']
        ]
      },
      formulas: [
        { label: 'Redacción de Logro en CV', expression: 'Verbo de acción + Contexto/Herramienta + Resultado medible', note: 'Ejemplo: "Elaboré plano CAD de distribución de 12 camas de vivero optimizando 15 % el área útil."' },
        { label: 'Ecuación de Marca Profesional', expression: 'Marca Personal = Competencia Técnica × Confiabilidad Ética × Visibilidad', note: 'Si la confiabilidad es cero, el resultado total cae a cero.' }
      ],
      workedExamples: [
        {
          level: 'Básico',
          problem: 'Mejora esta línea genérica de currículum: "Ayudé en prácticas de campo en primer semestre."',
          steps: [
            'Cambia el verbo débil ("ayudé") por verbos concretos (ejecuté, registré, elaboré).',
            'Especifica las técnicas y herramientas aplicadas (preparación de camas, trazado, bitácora).',
            'Agrega un resultado verificable.'
          ],
          answer: '"Ejecuté preparación de camas de siembra, registro semanal de vigor y bitácora técnica de 4 lotes hortícolas en prácticas de campo."'
        },
        {
          level: 'Aplicado al Campo',
          problem: 'Un grupo de estudiantes quiere emprender vendiendo compost orgánico de calidad en su municipio. ¿Qué 3 validaciones deben hacer antes de producir a gran escala?',
          steps: [
            'Validar demanda real: entrevistar a 15 viveristas y productores locales para confirmar cuánto pagan hoy y qué problema tienen con los abonos actuales.',
            'Validar calidad técnica: producir un lote piloto, medir relación C/N, humedad y pH, y probar germinación en semillero.',
            'Validar costos y logística: calcular costo real por quintal incluyendo transporte y empaque para asegurar margen sostenible.'
          ],
          answer: 'Entrevistas de demanda + lote piloto con prueba técnica de calidad + costeo real con transporte'
        }
      ],
      commonMistakes: [
        {
          mistake: 'Esperar hasta graduarse para crear portafolio, contactos o prácticas reales.',
          correction: 'Cada semestre de la carrera produce proyectos, planos y casos de campo que construyen tu reputación desde hoy.'
        },
        {
          mistake: 'Invertir todos los ahorros en un proyecto agrícola sin validar primero quién comprará el producto y a qué precio.',
          correction: 'Valida primero mercado y cliente con un piloto pequeño antes de escalar la inversión.'
        }
      ],
      agronomyConnection:
        'Conecta todo tu plan de estudios con Formulación y Evaluación de Proyectos, Administración Agrícola, Planeación Estratégica y Comercio Internacional.',
      masteryChecklist: [
        'Redacto logros concretos y medibles para mi hoja de vida y portafolio técnico.',
        'Valido cualquier idea de agronegocio desde el problema real del cliente y sus costos.',
        'Integro ética, liderazgo, comunicación y aprendizaje continuo en mi plan de carrera.'
      ],
      practiceChecks: [
        {
          id: 'dhp-m8-c1',
          question: '¿Qué estructura hace mucho más convincente una experiencia dentro de un currículum profesional?',
          options: [
            'Enumerar todas las materias cursadas sin proyectos',
            'Usar tres páginas de adjetivos personales',
            'Escribir solo "responsable y trabajador"',
            'Verbo de acción + tarea/herramienta técnica + resultado concreto o medible'
          ],
          correctIndex: 3,
          explanation: 'Los empleadores valoran evidencias verificables de lo que lograste hacer y los resultados obtenidos.'
        },
        {
          id: 'dhp-m8-c2',
          question: '¿Cuál es el paso más prudente antes de invertir fuerte en un nuevo emprendimiento agrícola?',
          options: [
            'Fijar precios al azar sin analizar el punto de equilibrio',
            'Comprar maquinaria pesada de inmediato',
            'Validar demanda real con clientes potenciales, hacer un piloto pequeño y calcular costos reales',
            'Copiar exactamente lo que hace el vecino sin estudiar el mercado'
          ],
          correctIndex: 2,
          explanation: 'Validar mercado, calidad técnica y estructura de costos en escala piloto minimiza el riesgo financiero.'
        }
      ]
    }
  ],
  approvalExam: [
    {
      id: 'ex-dhp-1',
      question: 'En un análisis FODA personal, ¿cuáles dos cuadrantes corresponden a factores INTERNOS que dependen directamente de ti?',
      options: ['Oportunidades y Amenazas', 'Fortalezas y Debilidades', 'Fortalezas y Oportunidades', 'Debilidades y Amenazas'],
      correctIndex: 1,
      explanation: 'Fortalezas y Debilidades son internas; Oportunidades y Amenazas provienen del entorno externo.',
      courseName: 'Desarrollo Humano y Profesional'
    },
    {
      id: 'ex-dhp-2',
      question: '¿Qué pilar de la Inteligencia Emocional aplicas al hacer una pausa consciente antes de responder con enojo ante un error en campo?',
      options: ['Autorregulación emocional', 'Comunicación agresiva', 'Mentalidad fija', 'Evasión crónica'],
      correctIndex: 0,
      explanation: 'La autorregulación permite gestionar el impulso emocional y elegir una respuesta profesional constructiva.',
      courseName: 'Desarrollo Humano y Profesional'
    },
    {
      id: 'ex-dhp-3',
      question: 'Un asesor recomienda un plaguicida caro e innecesario solo para cobrar una mayor comisión. ¿Qué falta ética comete?',
      options: ['Delegación situacional', 'Criterio objetivo', 'Exceso de empatía', 'Conflicto de interés y violación a la integridad técnica'],
      correctIndex: 3,
      explanation: 'Anteponer una comisión económica al interés real del agricultor viola la integridad profesional.',
      courseName: 'Desarrollo Humano y Profesional'
    },
    {
      id: 'ex-dhp-4',
      question: '¿Qué elementos conforman un mensaje de comunicación asertiva efectivo (estructura HIP)?',
      options: [
            'Tecnicismos complejos + orden autoritaria',
            'Crítica personal + generalización ("siempre") + amenaza',
            'Hecho observable + Impacto concreto + Propuesta respetuosa',
            'Silencio + ironía + evasión'
          ],
      correctIndex: 2,
      explanation: 'Describir hechos concretos, su impacto y una propuesta respetuosa resuelve problemas sin atacar a la persona.',
      courseName: 'Desarrollo Humano y Profesional'
    },
    {
      id: 'ex-dhp-5',
      question: 'Según la Matriz de Eisenhower, ¿en qué cuadrante se ubican estudiar cada semana y realizar mantenimiento preventivo antes de que falle una bomba?',
      options: ['Cuadrante I (Urgente e Importante)', 'Cuadrante II (Importante pero No Urgente)', 'Cuadrante III (Urgente, No Importante)', 'Cuadrante IV (Ni Urgente ni Importante)'],
      correctIndex: 1,
      explanation: 'El Cuadrante II reúne las actividades estratégicas y preventivas que generan alto rendimiento y evitan crisis.',
      courseName: 'Desarrollo Humano y Profesional'
    },
    {
      id: 'ex-dhp-6',
      question: 'Según el Liderazgo Situacional, ¿qué estilo corresponde a un caporal con 15 años de experiencia y alto compromiso para una labor que domina?',
      options: ['E4 · Delegar con metas claras y autonomía', 'E2 · Explicar desde cero cómo usar un azadón', 'Desautorizarlo frente a la cuadrilla', 'E1 · Dirigir cada paso minuto a minuto'],
      correctIndex: 0,
      explanation: 'A un colaborador M4 (alta competencia y compromiso) se le lidera delegando metas claras y dando autonomía.',
      courseName: 'Desarrollo Humano y Profesional'
    },
    {
      id: 'ex-dhp-7',
      question: 'En el Método Harvard de negociación, ¿por qué conviene indagar los INTERESES detrás de una POSICIÓN rígida?',
      options: [
            'Para evitar usar criterios objetivos',
            'Para alargar innecesariamente la reunión',
            'Para imponer tu postura sin escuchar',
            'Porque revelar las necesidades reales permite crear soluciones ganar-ganar que satisfacen a ambas partes'
          ],
      correctIndex: 3,
      explanation: 'Las posiciones suelen chocar de frente, mientras que los intereses subyacentes revelan opciones creativas de beneficio mutuo.',
      courseName: 'Desarrollo Humano y Profesional'
    },
    {
      id: 'ex-dhp-8',
      question: '¿Cuál es el principio correcto para diseñar diapositivas de una defensa técnica o día de campo?',
      options: [
            'Improvisar sin medir el tiempo',
            'Copiar párrafos completos de Word y leerlos de espaldas',
            'Colocar una idea central por lámina con apoyo visual claro y texto breve',
            'Usar letra muy pequeña para incluir 25 líneas por lámina'
          ],
      correctIndex: 2,
      explanation: 'Las diapositivas son apoyo visual conciso; el expositor aporta la explicación, evidencia y conexión con el público.',
      courseName: 'Desarrollo Humano y Profesional'
    }
  ]
};
