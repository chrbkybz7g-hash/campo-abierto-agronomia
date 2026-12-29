# Handoff Blueprint: `Entomología General` (`src/courses/entomologiaGeneralCourse.ts`)

- **Role:** Explorer 3 (`explorer_m2_entomologia_r1`) — Milestone 2 Curriculum Architect
- **Target File (for M2 Coder):** `/home/antigravity/src/courses/entomologiaGeneralCourse.ts`
- **Export Constant:** `ENTOMOLOGIA_GENERAL_COURSE: DeepProgressiveCourse` (`PROJECT.md:76`)
- **Registry Key (`src/progressiveCourses.ts` — M4):** `'entomología general'` (`PROJECT.md:76`)
- **Exact `courseName` (Title Case):** `'Entomología General'` (`seed-data.js:14`, `PROJECT.md:76`)
- **Pensum Metadata:** `id: 'c02-04'`, `cycle: 2`, `order: 4`, `area: 'Sanidad Vegetal'` (`seed-data.js:14`)
- **ID Prefix:** `ent` → Modules `ent-m1..ent-m8`, Practice Checks `ent-m1-c1..ent-m8-c2`, Approval Exam `ex-ent-1..ex-ent-8` (`PROJECT.md:76`)

---

## 1. Grounded Repository Findings

1. **Course Schema & Contracts (`src/progressiveCourses.ts:9-89`, `src/types.ts:101-108`, `PROJECT.md:80-105`):**
   - `estimatedHours`: `'8 módulos · ~2.5 h'` (exact literal).
   - `tagline`: ~185–220 chars summarizing the 8-module progression.
   - `modules`: exactly 8 `ProgressiveModule` objects (`number: 1..8`), `level` strictly in order:
     `Desde Cero` → `Introducción` → `Fundamentos` → `Intermedio` → `Aplicado` → `Avanzado` → `Profundización` → `Dominio`.
   - `accentHue`: strictly 6-digit hex `#rrggbb` (`PensumExplorer.tsx:597` appends `14`).
   - `readingTime`: `'18 min'`–`'24 min'`.
   - Per module: 3 `objectives`, `fieldHook` (~220–320 chars, Guatemalan crops/regions), 4 `keyTerms`, 2–3 `sections` (at least 1 with `highlight`, paragraphs ~250–340 chars), 1 `referenceTable` (3–4 cols × 4–6 rows), 2–3 `formulas` (Unicode math/bio notation), 2–3 `workedExamples` (`level: 'Básico' | 'Intermedio' | 'Aplicado al Campo'`, 3–5 clear steps), 2 `commonMistakes`, `agronomyConnection` (~110–180 chars referencing real downstream pensum courses), 3 first-person `masteryChecklist` items, and strictly 2 `practiceChecks` (4 options each).
   - `approvalExam`: strictly 8 `QuizQuestionItem`s (`ex-ent-1..8`), 4 options each, `courseName: 'Entomología General'`.
   - Depth target (matching audited 1.º Semestre benchmark `src/courses/biologiaCourse.ts` [1,026 lines / 78 KB] & `src/courses/practicasAgronomicas1Course.ts` [992 lines / 70 KB]): ~950–1,150 lines / ~55–75 KB.
   - Zero banned terms anywhere (`PROJECT.md:152`).

2. **Official Syllabus Anchor (`course-syllabus-data.js:242-267`):**
   - Pillar 1: Morfología externa e interna (cabeza, tórax, abdomen; antenas, patas, alas y aparatos bucales masticador, picador-chupador, raspador; gallina ciega y cogollero vs. mosca blanca y áfidos).
   - Pillar 2: Metamorfosis y ciclos biológicos (hemimetábola vs. holometábola; intervención en estadios larvales tempranos antes de penetrar el fruto).
   - Pillar 3: Principales órdenes de importancia agrícola en Guatemala (Lepidoptera, Coleoptera, Hemiptera, Diptera, Thysanoptera, Hymenoptera; *Dalbulus maidis* en maíz, broca en café, trips en hortalizas).
   - Pillar 4: Insectos benéficos: depredadores, parasitoides y polinizadores (mariquitas, crisopas, avispas parasitoides, abejas; productos selectivos y bandas florales).

3. **Existing Course Field Resources Grounded in Repo:**
   - `res-doc-muestreo-plagas` (`seed-data.js:470-500`): Protocolo de muestreo semanal en `"W"` (6:30–9:30 a.m., 5 estaciones × 5 plantas = 25 plantas/lote, revisión estratificada: brotes/flores para trips/pulgones/larvas/ácaros, envés hojas medias para *Bemisia tabaci*/minadores/huevos, cuello/raíz para *Agrotis* spp./gallina ciega; registro de enemigos naturales: Coccinellidae, *Chrysoperla*, arañas, áfidos momificados).
   - `pdf-icta-picudo-frijol` (`real-documents-pack.js:248-267`): Manual ICTA Guatemala sobre biología y manejo del picudo de la vaina del frijol (*Trichapion godmani*, sin. histórico *Apion godmani*), crítico en Altiplano y Oriente desde prefloración/floración.

4. **Mandatory M4 Diagram Alignment (`PROJECT.md:118-119,134` & `src/components/AgronomyDiagram.tsx:242-245,566-584`):**
   - `ent-m2` → **`insect_morphology_mouthparts`**: Tagmas (cabeza, tórax, abdomen) + 4 aparatos bucales agrícolas (masticador, picador-chupador, raspador-chupador, chupador en sifón / lamedor).
   - `ent-m4` → **`insect_metamorphosis_cycles`**: Metamorfosis ametábola vs. hemimetábola/paurometábola vs. holometábola + ventanas de control y grados-día.
   - `ent-m8` → **`ipm_pyramid`** (already implemented at `AgronomyDiagram.tsx:566-584`):
     - Tier 1 (base): Preventiva — Rotación, semilla sana, mallas, pepena y nutrición.
     - Tier 2: Monitoreo en "W" + trampas amarillas/azules + umbrales.
     - Tier 3: Control biológico (*Trichoderma*, *Beauveria*, mariquitas, crisopas, parasitoides).
     - Tier 4 (ápice): Control químico — último recurso, rotando grupos IRAC/FRAC.

---

## 2. Course Header Specification

- **`courseName`**: `'Entomología General'`
- **`estimatedHours`**: `'8 módulos · ~2.5 h'`
- **`tagline`** (~206 chars):
  `'Ruta universitaria completa en 8 módulos: desde taxonomía de artrópodos, morfología externa y fisiología hasta metamorfosis, grados-día, plagas clave de Guatemala, enemigos naturales y manejo integrado (MIP).'`

---

## 3. Complete 8-Module Curriculum Blueprint (`ent-m1` .. `ent-m8`)

### Módulo 1 (`ent-m1`) — `Desde Cero`
- **`accentHue`**: `'#1f6b3e'` | **`readingTime`**: `'18 min'`
- **`title`**: `'Introducción a la Entomología y Posición de los Insectos en Arthropoda'`
- **`subtitle`**: `'Cómo diferenciar un insecto real de ácaros, arañas y miriápodos, y por qué dominan los agroecosistemas.'`
- **`fieldHook`** (Guatemala): En un macrotúnel de tomate en Sacatepéquez, un productor asperjó dos veces un insecticida contra "bichos" que tejen telaraña fina en el envés y solo agravó el daño: al verlos con lupa 20× tenían 8 patas y cero antenas. Distinguir insectos de arácnidos ahorra dinero y evita brotes.
- **`objectives`**:
  1. Diferenciar la clase Insecta (Hexapoda) de Arachnida, Myriapoda y Crustacea usando criterios morfológicos diagnósticos en campo.
  2. Explicar los factores evolutivos del éxito de los insectos, destacando la estructura y funciones del exoesqueleto de quitina.
  3. Clasificar los roles ecológicos de los artrópodos en agroecosistemas guatemaltecos (fitófagos, depredadores, parasitoides, polinizadores y descomponedores).
- **`keyTerms`** (4):
  1. `Arthropoda` — Filo de animales invertebrados con cuerpo segmentado, apéndices articulados y exoesqueleto quitinoso que se renueva por mudas.
  2. `Hexapoda (Insecta)` — Clase de artrópodos caracterizada por 3 tagmas (cabeza, tórax, abdomen), 3 pares de patas torácicas, 1 par de antenas y generalmente 2 pares de alas en adultos.
  3. `Quitina` — Polisacárido nitrogenado lineal (polímero de N-acetil-D-glucosamina) que, combinado con proteínas esclerotizadas y ceras epicuticulares, forma el exoesqueleto impermeable del insecto.
  4. `Entomología Agrícola` — Rama aplicada que estudia la biología, ecología y manejo racional de insectos plaga y benéficos asociados a cultivos y productos almacenados.
- **`sections`** (3):
  1. *¿Qué es un insecto y cómo separarlo de otros artrópodos?* (diagnóstico rápido con lupa 10×–20×: 3 tagmas + 6 patas + 1 par de antenas vs. Arachnida [2 tagmas, 8 patas en adultos, 0 antenas, 0 alas — ojo: larvas de ácaros nacen con 6 patas pero sin antenas ni división cabeza-tórax], Chilopoda/Diplopoda y Crustacea). **Highlight:** *"Los ácaros (como la arañita roja Tetranychus urticae) pertenecen a Arachnida, NO a Insecta: la mayoría de insecticidas convencionales no los controla y puede empeorarlos al matar a sus depredadores."*
  2. *El exoesqueleto de quitina y las razones del éxito evolutivo* (capas de la cutícula: epicutícula cerosa hidrofóbica, exocutícula esclerotizada y endocutícula flexible; tamaño pequeño, vuelo, alta tasa reproductiva, metamorfosis y coevolución con angiospermas).
  3. *Roles ecológicos en los agroecosistemas de Guatemala* (<1 % de las especies descritas de insectos son plagas económicas; >99 % sostienen polinización de café/aguacate/cucurbitáceas, control biológico natural y ciclaje de materia orgánica).
- **`referenceTable`**: *Diagnóstico comparativo de los principales grupos de Arthropoda en campo*
  - Headers: `['Grupo taxonómico', 'Tagmas', 'Patas y antenas', 'Ejemplos en fincas de Guatemala']`
  - Rows (4):
    - `['Insecta (Hexapoda)', '3 (cabeza, tórax, abdomen)', '3 pares de patas; 1 par de antenas', 'Cogollero, broca del café, abeja, mariquita']`
    - `['Arachnida', '2 (cefalotórax y abdomen)', '4 pares de patas (adultos); 0 antenas', 'Arañita roja (Tetranychus urticae), arañas depredadoras']`
    - `['Myriapoda (Chilopoda / Diplopoda)', '2 (cabeza y tronco)', '1 par/seg. (ciempiés) ó 2 pares/seg. (milpiés); 1 par antenas', 'Ciempiés depredadores; milpiés en rastrojo húmedo']`
    - `['Crustacea (Isopoda terrestres)', 'Cefalotórax y abdomen', '7 pares de patas (cochinillas); 2 pares de antenas', 'Cochinillas de la humedad (Armadillidium spp.) en vivero']`
- **`formulas`** (2):
  1. `Proporción de grupo (%) = (Individuos del grupo ÷ Total de artrópodos) × 100`
  2. `Razón Hexapoda : Arachnida = N_insectos ÷ N_arácnidos`
- **`workedExamples`** (3 — arithmetic verified):
  1. *(Básico)* Clasificación de 3 ejemplares con lupa (A: 2 tagmas, 8 patas, sin antenas → Arachnida; B: 3 tagmas, 6 patas, 1 par antenas, 2 pares alas → Insecta; C: tronco alargado, 2 pares de patas por segmento → Diplopoda/Myriapoda).
  2. *(Intermedio)* En 10 trampas *pitfall* en un cafetal de Antigua Guatemala se recolectan 250 artrópodos: 185 insectos, 45 arácnidos, 15 milpiés y 5 cochinillas. Resultado: Insecta = `(185/250)×100 = 74.0 %`; Arachnida = `(45/250)×100 = 18.0 %`; Diplopoda = `6.0 %`; Crustacea = `2.0 %`; razón Insecta:Arachnida = `185/45 = 4.11 : 1`.
  3. *(Aplicado al Campo)* Fallo de control químico de arañita roja (*Tetranychus urticae*) en tomate bajo macrotúnel en Sacatepéquez: diagnóstico morfológico como Arachnida, explicación de brote secundario por eliminación de depredadores y corrección hacia acaricida específico/control biológico.
- **`commonMistakes`** (2):
  1. Llamar "insecto" a los ácaros (*Tetranychus*, *Polyphagotarsonemus*) y aplicar insecticidas de amplio espectro.
  2. Asumir que todo insecto visto en el cultivo es plaga y fumigar sin identificar si es polinizador, depredador o transeúnte.
- **`agronomyConnection`**: Sienta la base taxonómica y ecológica para `Ecología General`, `Microbiología Agrícola` y `Manejo Integrado de Plagas (MIP)`.
- **`masteryChecklist`**: 3 first-person statements on Arthropod class separation, chitin exoskeleton functions, and ecological roles.

---

### Módulo 2 (`ent-m2`) — `Introducción` — **[DIAGRAM: `insect_morphology_mouthparts`]**
- **`accentHue`**: `'#2a6478'` | **`readingTime`**: `'22 min'`
- **`title`**: `'Morfología Externa: Tagmosis, Apéndices y los 4 Aparatos Bucales Agrícolas'`
- **`subtitle`**: `'Cómo la anatomía de cabeza, tórax, patas, alas y piezas bucales delata el tipo de daño en el cultivo.'`
- **`fieldHook`** (Guatemala): En una parcela de frijol en Jutiapa conviven perforaciones redondas en hojas (tortuguilla *Diabrotica*), encrespamiento clorótico por succión de savia (mosca blanca *Bemisia*) y cicatrices plateadas en flores (trips *Frankliniella*). Leer el aparato bucal te dice de inmediato qué plaga actúa y qué herramienta de control funciona.
- **`objectives`**:
  1. Describir la organización de los tres tagmas (cabeza, tórax y abdomen) y las modificaciones funcionales de antenas, patas y alas.
  2. Distinguir los cuatro aparatos bucales agrícolas fundamentales (masticador, picador-chupador, raspador-chupador y chupador en sifón / lamedor) y vincular cada uno con su síntoma en planta.
  3. Cuantificar el porcentaje de defoliación foliar y seleccionar estrategias de manejo compatibles con la mecánica de alimentación del insecto.
- **`keyTerms`** (4):
  1. `Tagmosis` — Fusión especializada de segmentos corporales en tres regiones funcionales: cabeza (sensorial-alimenticia), tórax (locomotora) y abdomen (visceral-reproductiva).
  2. `Élitros y Hemiélitros` — Modificaciones del primer par de alas: élitros totalmente endurecidos en Coleoptera; hemiélitros mitad coriáceos y mitad membranosos en Hemiptera (Heteroptera).
  3. `Estiletes Bucales` — Mandíbulas y maxilas modificadas en agujas perforantes dentro del rostro (labio) de Hemiptera, con canal alimenticio para succionar savia y canal salival para inyectar enzimas o patógenos.
  4. `Halterios (Balancines)` — Segundo par de alas reducido a pequeños órganos en forma de maza en Diptera que actúan como giroscopios para estabilizar el vuelo.
- **`sections`** (3):
  1. *Cabeza, tórax y abdomen: mapa funcional y modificaciones de antenas, patas y alas* (ojos compuestos/ocelos; escapo-pedicelo-flagelo y tipos de antenas clave como geniculada en hormigas/picudos, lamelada en ronrones, plumosa en machos de polillas/mosquitos; protórax-mesotórax-metatórax, artejos de la pata [coxa, trocánter, fémur, tibia, tarso, pretarso] y patas caminadora, saltadora, cavadora, raptora y colectora/corbicular; alas membranosas, élitros, hemiélitros, tegminas, escamosas, fimbriadas y halterios; abdomen con espiráculos, cercos y ovipositor).
  2. *Los 4 aparatos bucales agrícolas y su firma de daño en campo* (1. **Masticador**: labro, mandíbulas dentadas, maxilas, labio → defoliación, cortes y barrenado en Lepidoptera larvas, Coleoptera, Orthoptera; 2. **Picador-chupador**: estiletes en vaina labial → clorosis, deformación, mielecilla/fumagina y transmisión de virus/bacterias en Hemiptera; 3. **Raspador-chupador asimétrico**: cono bucal con 1 estilete mandibular izquierdo + 2 maxilares → plateado/bronceado foliar y roña en frutos en Thysanoptera; 4. **Chupador en sifón [espiritrompa] / Lamedor y Esponjoso**: adultos de Lepidoptera succionan néctar sin dañar hojas; abejas *Apis* tienen aparato masticador-lamedor para cera y néctar; moscas adultas como *Ceratitis* poseen aparato esponjoso/labelar). **Highlight:** *"El aparato bucal dicta la ruta de entrada del control: un producto estrictamente de ingestión superficial como Bacillus thuringiensis controla larvas masticadoras, pero fracasa por completo contra chupadores de floema como Bemisia tabaci."*
  3. *Lectura morfológica aplicada a la evaluación de daño foliar* (cómo relacionar signos del insecto [excremento, mudas, mielecilla, galerías] con el porcentaje de área foliar perdida).
- **`referenceTable`**: *Los 4 aparatos bucales agrícolas clave, órdenes y síntomas en campo*
  - Headers: `['Aparato bucal', 'Estructura clave', 'Órdenes y ejemplos', 'Síntoma típico en cultivo']`
  - Rows (4):
    - `['Masticador', 'Mandíbulas fuertes dentadas + maxilas', 'Larvas Lepidoptera, Coleoptera, Orthoptera (cogollero, gallina ciega)', 'Defoliación, ventanas, cortes de tallo, galerías en fruto/raíz']`
    - `['Picador-chupador', '4 estiletes perforantes en rostro labial', 'Hemiptera (Bemisia tabaci, Dalbulus maidis, áfidos, chinches)', 'Clorosis, enrollamiento, mielecilla/fumagina, transmisión de virus']`
    - `['Raspador-chupador (asimétrico)', 'Cono bucal con mandíbula izquierda + 2 estiletes maxilares', 'Thysanoptera (Frankliniella occidentalis, Thrips tabaci)', 'Plateado/bronceado foliar, cicatrices (roña) en aguacate/chile, tospovirus']`
    - `['Chupador en sifón / Lamedor-esponjoso', 'Espiritrompa (galeas) o glosa/labelo esponjoso', 'Adultos Lepidoptera (néctar), Apis mellifera (lamedor), Diptera adultos', 'Sin daño foliar directo (polinización; oviposición origina larvas dañinas)']`
- **`formulas`** (2):
  1. `Defoliación (%) = (Área foliar consumida ÷ Área foliar total) × 100`
  2. `Severidad ponderada (%) = [Σ(n_i × v_i) ÷ (N × V_max)] × 100`
- **`workedExamples`** (3 — arithmetic verified):
  1. *(Básico)* Identificación en frijol (Jutiapa): Insecto 1 con élitros y agujeros redondos → Coleoptera masticador (*Diabrotica*); Insecto 2 con hemiélitros y picaduras en vaina → Hemiptera Heteroptera picador-chupador.
  2. *(Intermedio)* Defoliación en maíz V6 (Escuintla): hoja de `160 cm²` con `36 cm²` consumidos → `(36 / 160) × 100 = 22.5 %` (>20 % de referencia en hoja muestra; evaluar promedio en 25–50 plantas).
  3. *(Aplicado al Campo)* Evaluación de falla de *Bt* en invernadero de chile pimiento (Sacatepéquez) contra trips y mosca blanca: explica por qué *Bt* exige ingestión superficial de masticadores y qué alternativas funcionan para raspadores y chupadores.
- **`commonMistakes`** (2):
  1. Pensar que la mariposa o palomilla adulta mastica hojas (su espiritrompa solo succiona líquidos; la fase masticadora es la larva).
  2. Confundir élitros de escarabajos (Coleoptera) con hemiélitros de chinches (Hemiptera) o tegminas de saltamontes (Orthoptera).
- **`agronomyConnection`**: Se articula directamente con `Anatomía y Morfología Vegetal`, `Botánica Sistemática`, `Producción Agrícola II (Hortalizas)` y `Fitopatología I`.
- **`masteryChecklist`**: 3 first-person statements covering tagmas/appendages, the 4 agricultural mouthparts, and defoliation calculation.

---

### Módulo 3 (`ent-m3`) — `Fundamentos`
- **`accentHue`**: `'#6d4588'` | **`readingTime`**: `'22 min'`
- **`title`**: `'Anatomía Interna, Fisiología y Blancos de Acción de los Insecticidas'`
- **`subtitle`**: `'Cómo funcionan la digestión, hemolinfa, tráqueas, sistema nervioso y hormonas de muda detrás del control selectivo.'`
- **`fieldHook`** (Guatemala): En cultivos de brócoli y repollo en Patzún (Chimaltenango), entender por qué *Bacillus thuringiensis* requiere pH alcalino en el intestino medio, por qué un aceite agrícola bloquea los espiráculos y cómo la hormona juvenil regula la muda permite elegir insecticidas selectivos con base fisiológica real.
- **`objectives`**:
  1. Describir la estructura y función de los sistemas digestivo, circulatorio abierto, respiratorio traqueal y excretor (túbulos de Malpighi).
  2. Relacionar los principales sitios sinápticos y neuromusculares del sistema nervioso del insecto con los grupos de modo de acción IRAC.
  3. Explicar el control endocrino de la muda (ecdisona y hormona juvenil) como fundamento de los reguladores de crecimiento (IGR) y calcular eficacia corregida con la fórmula de Abbott.
- **`keyTerms`** (4):
  1. `Mesenterón` — Intestino medio de origen endodérmico, desprovisto de cutícula y revestido por membrana peritrófica, donde ocurren digestión enzimática, absorción y activación de toxinas Cry de *Bacillus thuringiensis*.
  2. `Sistema Traqueal` — Red ramificada de tubos quitinosos (tráqueas con tenidios y traqueolas) abiertos al exterior por espiráculos que llevan O₂ directamente a las células sin depender de la hemolinfa.
  3. `Túbulos de Malpighi` — Órganos excretores tubulares que filtran desechos nitrogenados de la hemolinfa y los precipitan como ácido úrico sólido para maximizar el ahorro de agua.
  4. `Ecdisona y Hormona Juvenil (HJ)` — Hormonas clave de la metamorfosis: la ecdisona (glándula protorácica) dispara cada muda, mientras la concentración de HJ (*corpora allata*) define si el insecto muda a otra larva, pupa o adulto.
- **`sections`** (3):
  1. *Digestión, circulación abierta, respiración traqueal y excreción* (estomodeo/mesenterón/proctodeo; membrana peritrófica y pH alcalino 9–11 en larvas de Lepidoptera para *Bt*; vaso dorsal y hemolinfa sin hemoglobina en insectos terrestres; espiráculos y asfixia por aceites agrícolas/jabones potásicos; túbulos de Malpighi y papilas rectales).
  2. *Sistema nervioso y blancos toxicológicos IRAC* (cerebro + cordón ventral ganglionado; sinapsis colinérgica y acetilcolinesterasa [IRAC 1A/1B], canales de Na⁺ [IRAC 3A piretroides], receptores nAChR [IRAC 4A neonicotinoides, IRAC 5 espinosinas], canales de Cl⁻ GABA/glutamato [IRAC 2/6], receptores de rianodina RyR musculares [IRAC 28 diamidas]).
  3. *Sistema endocrino, muda (ecdisis) y reguladores de crecimiento (IGR)* (eje PTTH → ecdisona + HJ; apólisis, digestión de endocutícula vieja, síntesis de nueva cutícula y esclerotización; IGR inhibidores de síntesis de quitina [IRAC 15, benzoilureas], miméticos de HJ [IRAC 7] y agonistas de ecdisona [IRAC 18]; por qué los IGR no matan por derribo instantáneo). **Highlight:** *"Alta Hormona Juvenil + Ecdisona mantiene al insecto en fase juvenil (larva→larva); la caída de HJ permite la metamorfosis a pupa y adulto. Alterar esta señal o bloquear la síntesis de quitina (IGR) ofrece alta selectividad y mínima toxicidad en mamíferos."*
- **`referenceTable`**: *Sistemas fisiológicos del insecto y su aplicación directa en control de plagas*
  - Headers: `['Sistema fisiológico', 'Órgano / blanco clave', 'Función vital', 'Aplicación en sanidad vegetal (IRAC)']`
  - Rows (5):
    - `['Digestivo (mesenterón)', 'Epitelio intestinal y pH alcalino', 'Digestión enzimática y absorción', 'Toxinas Cry de Bacillus thuringiensis (IRAC 11A)']`
    - `['Respiratorio traqueal', 'Espiráculos y tráqueas', 'Difusión directa de O₂ a tejidos', 'Aceites agrícolas y jabones potásicos (obstrucción física)']`
    - `['Nervioso (axón y sinapsis)', 'Canales Na⁺, AChE, nAChR, GABA', 'Impulso nervioso y transmisión sináptica', 'IRAC 1A/1B, 3A, 4A, 5, 6 (rotar sitios de acción)']`
    - `['Muscular', 'Receptores de rianodina (RyR)', 'Liberación de Ca²⁺ para contracción', 'Diamidas (IRAC 28: clorantraniliprol, selectivo)']`
    - `['Endocrino y cutícula', 'Ecdisona, HJ y quitina sintasa', 'Muda (ecdisis) y metamorfosis', 'IGR: IRAC 7, IRAC 15 (benzoilureas), IRAC 18']`
- **`formulas`** (2):
  1. `Mortalidad corregida de Abbott (%) = [(%M_trat − %M_test) ÷ (100 − %M_test)] × 100`
  2. `Mortalidad bruta (%) = (Individuos muertos ÷ Total evaluados) × 100`
- **`workedExamples`** (3 — arithmetic verified):
  1. *(Básico)* Contraste fisiológico entre acción respiratoria del aceite agrícola al 1 % (obstrucción de espiráculos) y acción digestiva de *Bt* en el mesenterón alcalino de *Plutella xylostella*.
  2. *(Intermedio)* Fórmula de Abbott en bioensayo de IGR (IRAC 15) sobre 100 larvas de *Spodoptera frugiperda*: `%M_trat = 82 %`, `%M_test = 10 %` → `[(82 − 10) / (100 − 10)] × 100 = (72 / 90) × 100 = 80.0 %` de eficacia real corregida.
  3. *(Aplicado al Campo)* Fallo de piretroide (IRAC 3A) en *Plutella xylostella* en Patzún: cambio de blanco fisiológico a IRAC 28 (RyR) o IRAC 15 (quitina) + explicación de por qué el IGR demora 2–4 días (espera a la muda) y debe aplicarse en L1–L2.
- **`commonMistakes`** (2):
  1. Creer que la hemolinfa transporta el oxígeno en los insectos terrestres (el O₂ llega por difusión a través del sistema traqueal).
  2. Evaluar un regulador de crecimiento (IGR) a las 6 horas post-aplicación y declararlo "ineficaz" por no ver derribo inmediato.
- **`agronomyConnection`**: Conecta con `Bioquímica`, `Fisiología Vegetal`, `Mecanización Agrícola` y `Sistemas de Gestión de la Calidad Agroindustrial`.
- **`masteryChecklist`**: 3 first-person statements on internal systems, endocrine control of molting/IGRs, and Abbott's corrected mortality.

---

### Módulo 4 (`ent-m4`) — `Intermedio` — **[DIAGRAM: `insect_metamorphosis_cycles`]**
- **`accentHue`**: `'#b05b24'` | **`readingTime`**: `'24 min'`
- **`title`**: `'Metamorfosis, Tipos de Larvas y Pupas, y Ecología Térmica (Grados-Día)'`
- **`subtitle`**: `'Cómo predecir brotes con grados-día y atacar cada plaga en su estadio más vulnerable.'`
- **`fieldHook`** (Guatemala): El mismo gusano cogollero que completa una generación en ~35 días en el calor de Zacapa o Escuintla tarda más del doble en el frío de Quetzaltenango. Predecir ese reloj térmico con grados-día permite llegar antes de que las larvas perforen el cogollo o la almendra del café.
- **`objectives`**:
  1. Diferenciar la metamorfosis ametábola, hemimetábola/paurometábola y holometábola, reconociendo sus implicaciones para el momento oportuno de control.
  2. Clasificar los principales tipos morfológicos de larvas (eruciforme, escarabeiforme, vermiforme, elateriforme, campodeiforme) y pupas (obtecta, exarata, coarctata).
  3. Calcular grados-día diarios, días de desarrollo y número de generaciones por ciclo agrícola en distintas altitudes de Guatemala.
- **`keyTerms`** (4):
  1. `Metamorfosis Hemimetábola (Paurometábola)` — Desarrollo incompleto (Huevo → Ninfa → Adulto) sin pupa; las ninfas comparten hábitat y aparato bucal con el adulto y muestran esbozos alares externos crecientes.
  2. `Metamorfosis Holometábola` — Desarrollo completo en cuatro estadios (Huevo → Larva → Pupa → Adulto); la larva difiere radicalmente del adulto en forma, dieta y aparato bucal.
  3. `Ínstar y Estadio` — El estadio es cada etapa morfológica (huevo, larva, pupa, adulto) y el ínstar es la forma que adopta el insecto entre dos mudas sucesivas (ej. L1 a L6).
  4. `Grados-Día (GD / Unidades Calor)` — Calor fisiológico acumulado por encima de la temperatura base (`T_b`) de un insecto ectotermo que determina su velocidad de desarrollo.
- **`sections`** (3):
  1. *Ametábola, hemimetábola vs. holometábola y ventanas de control* (detalla ametábola [Zygentoma], hemimetábola/paurometábola [Hemiptera, Orthoptera; nota técnica sobre Thysanoptera como intermedia/remetábola con prepupa y pupa quiescentes] y holometábola [Lepidoptera, Coleoptera, Diptera, Hymenoptera, Neuroptera]; por qué en holometábolos barrenadores la ventana crítica es L1–L2 antes de perforar el tejido y por qué pupas/huevos suelen resistir contacto). **Highlight:** *"En plagas holometábolas barrenadoras (cogollero, broca del café, picudo del frijol, mosca de la fruta), el éxito del control se decide en huevo y primeros ínstares (L1–L2): una vez que la larva penetra el grano o la pulpa queda protegida."*
  2. *Catálogo práctico de larvas y pupas de importancia agrícola* (larvas: eruciforme [Lepidoptera], escarabeiforme [Scarabaeidae/gallina ciega], vermiforme/ápoda [Diptera y curculiónidos], elateriforme [Elateridae/gusano alambre], campodeiforme [depredadores: Coccinellidae, Chrysopidae]; pupas: obtecta [Lepidoptera], exarata [Coleoptera, Hymenoptera, Neuroptera], coarctata en pupario [Diptera superiores]).
  3. *Ecología térmica y modelo de Grados-Día en los pisos altitudinales de Guatemala* (insectos ectotermos, umbral térmico inferior `T_b`, umbral superior `T_sup`, constante térmica `K`, cálculo de `GD_diario`, días de desarrollo y generaciones/ciclo entre Altiplano y Costa Sur).
- **`referenceTable`**: *Tipos de larvas y pupas en insectos holometábolos agrícolas*
  - Headers: `['Tipo morfológico', 'Rasgos diagnósticos', 'Órdenes típicos', 'Ejemplo agrícola en Guatemala']`
  - Rows (6):
    - `['Larva eruciforme', 'Cilíndrica, 3 pares patas torácicas + pseudopatas con ganchillos', 'Lepidoptera', 'Spodoptera frugiperda, Plutella xylostella']`
    - `['Larva escarabeiforme', 'Cuerpo blando en "C", cabeza esclerotizada, 3 pares patas, sin pseudopatas', 'Coleoptera (Scarabaeidae)', 'Phyllophaga spp. (gallina ciega)']`
    - `['Larva vermiforme / ápoda', 'Sin patas; acéfala (Diptera) o con cápsula cefálica (picudos)', 'Diptera, Coleoptera (Curculionidae)', 'Ceratitis capitata, Liriomyza spp., Trichapion godmani']`
    - `['Larva campodeiforme', 'Cuerpo aplanado, patas largas, ágil, mandíbulas prognatas', 'Neuroptera, Coleoptera (Coccinellidae)', 'Larvas depredadoras de Chrysoperla e Hippodamia']`
    - `['Pupa obtecta vs. exarata', 'Apéndices soldados al cuerpo (obtecta) vs. libres (exarata)', 'Lepidoptera (obtecta); Coleoptera/Hymenoptera (exarata)', 'Crisálida de cogollero vs. pupa libre de broca/mariquita']`
    - `['Pupa coarctata', 'Pupa encerrada en pupario en barril (última exuvia larval)', 'Diptera (Cyclorrhapha)', 'Ceratitis capitata, Anastrepha spp., Liriomyza spp.']`
- **`formulas`** (3):
  1. `GD_diario = máx(0, (T_max + T_min) ÷ 2 − T_b)`
  2. `Días de desarrollo = K ÷ (T_media − T_b)` (para `T_media > T_b`)
  3. `Generaciones por ciclo (N_gen) = GD_ciclo ÷ K_gen`
- **`workedExamples`** (3 — arithmetic verified):
  1. *(Básico)* *Spodoptera frugiperda* en Zacapa: `T_max = 34 °C`, `T_min = 20 °C`, `T_b = 12 °C`, `K = 525 °C·día` → `T_media = 27.0 °C`, `GD_diario = 15.0 °C·día`, duración = `525 / 15 = 35.0 días`.
  2. *(Intermedio)* Comparación Altiplano vs. Costa Sur (`T_b = 10 °C`, `K = 400 °C·día`, ciclo = `120 días`): Quetzaltenango (`15 °C`) → `GD = 5/día × 120 = 600 °C·día` → `1.5 generaciones`; Escuintla (`28 °C`) → `GD = 18/día × 120 = 2,160 °C·día` → `5.4 generaciones` (`3.6×` más rápido).
  3. *(Aplicado al Campo)* Ventana de eclosión de huevos de broca (*Hypothenemus hampei*) en Santa Rosa: `K_huevo = 75 °C·día`, `T_b = 14 °C`, `T_media = 21.5 °C` → `GD_diario = 7.5 °C·día`, eclosión en `75 / 7.5 = 10.0 días`; actuar en posición A–B antes de penetración al endospermo.
- **`commonMistakes`** (2):
  1. Llamar "larva" a la fase juvenil de mosca blanca, áfidos o saltamontes (son hemimetábolos/paurometábolos: sus juveniles se llaman **ninfas**).
  2. Calcular grados-día usando `T_media − T_b` negativo cuando hace frío (si `T_media ≤ T_b`, el `GD_diario` es **0**, nunca resta calor acumulado).
- **`agronomyConnection`**: Fundamenta la modelación climática y poblacional en `Climatología y Zonas de Vida`, `Ecología General` y `Agricultura Sostenible y Climáticamente Inteligente`.
- **`masteryChecklist`**: 3 first-person statements on metamorphosis types, larva/pupa identification, and degree-day calculations.

---

### Módulo 5 (`ent-m5`) — `Aplicado`
- **`accentHue`**: `'#9e3c2c'` | **`readingTime`**: `'22 min'`
- **`title`**: `'Principales Órdenes Plaga Masticadores y Barrenadores en Guatemala'`
- **`subtitle`**: `'Biología, diagnóstico en campo y puntos débiles de Lepidoptera, Coleoptera y Orthoptera en cultivos clave.'`
- **`fieldHook`** (Guatemala): Desde la broca del café (*Hypothenemus hampei*) en Alta Verapaz y Boca Costa hasta el picudo de la vaina del frijol (*Trichapion godmani*) en Oriente y el cogollero (*Spodoptera frugiperda*) en Petén, los masticadores y barrenadores causan pérdidas directas de rendimiento si se muestrean tarde.
- **`objectives`**:
  1. Reconocer caracteres taxonómicos, ciclo y daños de plagas clave de Lepidoptera (*Spodoptera frugiperda*, *Plutella xylostella*, *Manduca sexta*) en maíz y hortalizas.
  2. Identificar biología y ventanas críticas de manejo de Coleoptera barrenadores y rizófagos (*Hypothenemus hampei*, *Trichapion godmani*, *Phyllophaga* spp.) en café, frijol y granos básicos.
  3. Cuantificar porcentajes de infestación en frutos, cogollos y vainas para orientar decisiones técnicas oportunas.
- **`keyTerms`** (4):
  1. `Lepidoptera` — Orden holometábolo con alas cubiertas de escamas; adultos chupadores en sifón y larvas eruciformes masticadoras de alta importancia como defoliadores y barrenadores.
  2. `Coleoptera` — Orden más diverso de insectos (holometábolos, aparato masticador en larva y adulto, primer par de alas transformado en élitros protectores).
  3. `Posición A–B vs. C–D (Broca del Café)` — Escala de penetración de *Hypothenemus hampei*: A–B indica hembra en el ombligo/canal de entrada (vulnerable); C–D indica hembra dentro del endospermo ovipositando (protegida).
  4. `Pepena y Repela` — Labores culturales sanitarias en cafetales tras la cosecha: recolección de frutos caídos del suelo (pepena) y remanentes en la planta (repela) para cortar el refugio de la broca entre ciclos.
- **`sections`** (3):
  1. *Orden Lepidoptera: defoliadores, cortadores y barrenadores* (*Spodoptera frugiperda* [Noctuidae] en maíz: masas de huevos con escamas, "ventanitas" L1–L2, destrucción de cogollo con aserrín L3–L6; *Plutella xylostella* [Plutellidae] en repollo/brócoli del Altiplano: larva pequeña verde que se descuelga en hilo de seda, altísima presión de resistencia; *Manduca sexta* [Sphingidae] en tomate y *Agrotis ipsilon* [Noctuidae] gusano cortador en cuello de plántulas).
  2. *Orden Coleoptera: broca del café, picudo del frijol y gallina ciega* (*Hypothenemus hampei* [Curculionidae: Scolytinae] en *Coffea arabica*: ataca granos ≥20 % materia seca a los 90–120 días post-floración, relación ~10 hembras : 1 macho áptero, manejo con pepena/repela + trampas etanol:metanol + *Beauveria bassiana*; *Trichapion godmani* [Brentidae: Apioninae, ref. Manual ICTA 2014] picudo de la vaina del frijol en Altiplano y Oriente: oviposición en vainas tiernas R6–R7, monitoreo desde prefloración; *Phyllophaga* spp. [Scarabaeidae] gallina ciega rizófaga y emergencia de "ronrón de mayo"; *Diabrotica balteata* [Chrysomelidae]). **Highlight:** *"En café y frijol el control cultural y el monitoreo temprano superan cualquier aspersión tardía: la pepena y repela eliminan el inóculo de broca para la siguiente cosecha, y vigilar el frijol desde prefloración frena al picudo Trichapion godmani antes de que oviposite en la vaina."*
  3. *Orden Orthoptera: defoliadores gregarios y de suelo* (paurometábolos, tegminas, fémur posterior saltador: langosta centroamericana *Schistocerca piceifrons* [Acrididae, vigilancia OIRSA/MAGA en Petén y Oriente], chapulines *Melanoplus* spp. y grillo topo *Neocurtilla*/*Gryllotalpa* spp. con patas cavadoras).
- **`referenceTable`**: *Plagas masticadoras y barrenadoras prioritarias en Guatemala*
  - Headers: `['Especie (Orden / Familia)', 'Cultivo y región clave', 'Estadio dañino y órgano', 'Ventana crítica de manejo']`
  - Rows (6):
    - `['Spodoptera frugiperda (Lepidoptera / Noctuidae)', 'Maíz (Costa Sur, Petén, Oriente)', 'Larva eruciforme en cogollo y mazorca', 'L1–L2 (ventanitas) antes de entrar al cartucho']`
    - `['Plutella xylostella (Lepidoptera / Plutellidae)', 'Repollo y brócoli (Chimaltenango, Sacatepéquez)', 'Larva eruciforme en envés y cabeza', 'Rotación IRAC + Bt en L1–L2 y feromonas']`
    - `['Hypothenemus hampei (Coleoptera / Curculionidae)', 'Café (Alta Verapaz, Boca Costa, Oriente)', 'Hembra adulta y larva ápoda en almendra', 'Pepena/repela + trampeo + posición A–B (90–120 dpf)']`
    - `['Trichapion godmani (Coleoptera / Brentidae)', 'Frijol (Altiplano, Oriente)', 'Larva ápoda dentro de la vaina/grano', 'Prefloración y floración (R5–R6) antes de ovipositar']`
    - `['Phyllophaga spp. (Coleoptera / Scarabaeidae)', 'Maíz, papa, hortalizas, café joven', 'Larva escarabeiforme en raíces', 'Preparación de suelo, trampas luz mayo, Metarhizium']`
    - `['Schistocerca piceifrons (Orthoptera / Acrididae)', 'Granos básicos y pastos (Petén, Oriente)', 'Ninfas (saltonas) y adultos defoliadores', 'Detección temprana de mangas de ninfas (alerta MAGA)']`
- **`formulas`** (3):
  1. `Infestación de broca (%) = (Frutos brocados ÷ Total de frutos evaluados) × 100`
  2. `Incidencia en cogollo (%) = (Plantas con daño fresco/larva ÷ Total de plantas evaluadas) × 100`
  3. `Daño en grano de frijol (%) = (Granos dañados ÷ Total de granos revisados) × 100`
- **`workedExamples`** (3 — arithmetic verified):
  1. *(Básico)* Broca del café en Cobán: `70` frutos brocados de `2,000` evaluados (`20` árboles × `100` frutos) → `3.5 %` infestación; `49` de `70` en posición A–B → `70.0 %` vulnerables (ventana oportuna para *Beauveria* y trampeo).
  2. *(Intermedio)* Picudo de la vaina del frijol (*Trichapion godmani*, ref. ICTA) en Jalapa: `40` vainas × `5` granos = `200` granos; `36` granos dañados → `(36 / 200) × 100 = 18.0 %` daño; alerta de monitoreo obligatorio desde prefloración R5–R6 en el próximo ciclo.
  3. *(Aplicado al Campo)* Cogollero del maíz en Petén: `14` de `50` plantas con daño fresco y larva viva (`10` en L1–L2, `4` en L4–L5) → incidencia `28.0 %` (≥20 % umbral), `71.4 %` en L1–L2 → intervención dirigida al cogollo con *Bt* o bioinsumo selectivo.
- **`commonMistakes`** (2):
  1. Aplicar insecticidas de contacto cuando la broca del café ya está en posición C–D dentro de la almendra o el picudo ya está dentro de la vaina.
  2. Confundir daño viejo de cogollero (hojas ya desplegadas con hileras de agujeros simétricos pero sin larva viva) con infestación activa actual.
- **`agronomyConnection`**: Prepara directamente para `Cultivos Agroforestales (Café, Cacao y Cardamomo)`, `Cultivos Extensivos (Caña, Hule, Palma y Banano)` y `Producción Agrícola II (Hortalizas)`.
- **`masteryChecklist`**: 3 first-person statements on identifying chewing/boring orders, critical windows for broca/picudo/cogollero, and computing infestation percentages.

---

### Módulo 6 (`ent-m6`) — `Avanzado`
- **`accentHue`**: `'#246b6b'` | **`readingTime`**: `'23 min'`
- **`title`**: `'Órdenes Chupadores, Raspadores y Minadores/Vectores en Guatemala'`
- **`subtitle`**: `'Hemiptera, Thysanoptera y Diptera: por qué unos pocos vectores pueden arruinar una cosecha entera.'`
- **`fieldHook`** (Guatemala): En un lote de tomate en Zacapa o de maíz en Costa Sur, apenas 1 o 2 chicharritas (*Dalbulus maidis*) o moscas blancas (*Bemisia tabaci*) por planta bastan para inocular patógenos incurables como begomovirus o el achaparramiento del maíz. Aquí el umbral económico se vuelve extremadamente estricto.
- **`objectives`**:
  1. Explicar la biología y capacidad vectorial de Hemiptera críticos en Guatemala (*Bemisia tabaci*, *Dalbulus maidis*, *Aphis gossypii*, *Myzus persicae*, *Diaphorina citri*, *Bactericera cockerelli*).
  2. Diferenciar morfología, daños y transmisión viral en Thysanoptera (*Frankliniella occidentalis*, *Thrips tabaci*) frente a daños de Diptera minadores y moscas de la fruta (*Liriomyza* spp., *Ceratitis capitata*, *Anastrepha* spp.).
  3. Calcular densidad de vectores, incidencia sintomática y el índice cuarentenario MTD (Moscas por Trampa por Día).
- **`keyTerms`** (4):
  1. `Insecto Vector` — Artrópodo capaz de adquirir, transportar e inocular un fitopatógeno (virus, fitoplasma, espiroplasma o bacteria vascular) desde una planta infectada a una sana.
  2. `Transmisión Persistente vs. No Persistente` — En la no persistente el patógeno se adhiere brevemente al estilete (segundos-minutos, ej. potyvirus en áfidos); en la persistente circula (o se multiplica) dentro del cuerpo del vector y se transmite durante días o toda la vida (ej. begomovirus en *Bemisia*, *Spiroplasma kunkelii* en *Dalbulus*).
  3. `Fumagina` — Crecimiento superficial de hongos saprófitos negruzcos (ej. *Capnodium* spp.) sobre la mielecilla azucarada excretada por Hemiptera (mosca blanca, áfidos, escamas), que bloquea la fotosíntesis y mancha frutos.
  4. `Índice MTD (Moscas/Trampa/Día)` — Indicador internacional de vigilancia fitosanitaria (Moscamed / MAGA) que mide la abundancia relativa de moscas de la fruta (*Ceratitis capitata*, *Anastrepha* spp.) para detonar medidas cuarentenarias.
- **`sections`** (3):
  1. *Orden Hemiptera: los grandes vectores vasculares de Guatemala* (*Dalbulus maidis* [Cicadellidae] vector persistente-propagativo del complejo achaparramiento del maíz [*Spiroplasma kunkelii*, fitoplasma MBSP, virus MRFV]; *Bemisia tabaci* [Aleyrodidae] vector de begomovirus [TYLCV en tomate, BGYMV en frijol] y generador de fumagina; *Aphis gossypii* y *Myzus persicae* [Aphididae] con rápida partenogénesis vivípara; *Diaphorina citri* [Psyllidae/Liviidae] vector de *Candidatus* Liberibacter asiaticus [HLB en cítricos]; *Bactericera cockerelli* [Triozidae] vector de *Ca.* Liberibacter solanacearum en papa/tomate del Altiplano). **Highlight:** *"Con insectos vectores no basta esperar daño físico por succión: el umbral económico se reduce drásticamente en etapas vegetativas tempranas, y las barreras físicas (mallas antiáfidos en pilón, eliminación de malezas hospederas y siembras sincronizadas) son indispensables."*
  2. *Orden Thysanoptera: raspadores-chupadores de flores y frutos* (*Frankliniella occidentalis* y *Thrips tabaci* [Thripidae]: 1–2 mm, alas estrechas con flecos, aparato bucal asimétrico, pupación parcial en suelo; causan plateado foliar, roña en aguacate/chile/arveja china y transmiten tospovirus como TSWV; monitoreo con trampas adhesivas azules y golpeteo de flores sobre cartulina blanca).
  3. *Orden Diptera: minadores foliares y moscas de la fruta cuarentenarias* (holometábolos con 1 par de alas + halterios; larvas vermiformes ápodas: *Liriomyza huidobrensis* y *L. trifolii* [Agromyzidae] minadores en papa, tomate y arveja china; *Ceratitis capitata* y *Anastrepha obliqua* / *A. ludens* [Tephritidae] plagas cuarentenarias de exportación en frutales, vigilancia con trampas Jackson/McPhail y cebo selectivo + técnica del insecto estéril Moscamed).
- **`referenceTable`**: *Complejo de vectores, raspadores y dípteros clave en cultivos de Guatemala*
  - Headers: `['Especie (Orden / Familia)', 'Cultivos afectados', 'Patógeno / daño principal', 'Herramienta clave de monitoreo']`
  - Rows (6):
    - `['Dalbulus maidis (Hemiptera / Cicadellidae)', 'Maíz', 'Achaparramiento (Spiroplasma kunkelii, MBSP, MRFV)', 'Revisión de cogollo temprano (6:30 a.m.) y trampas amarillas']`
    - `['Bemisia tabaci (Hemiptera / Aleyrodidae)', 'Tomate, chile, frijol, melón', 'Begomovirus (TYLCV, BGYMV) y fumagina', 'Envés de hojas medias al amanecer y trampas amarillas']`
    - `['Diaphorina citri (Hemiptera / Psyllidae)', 'Cítricos (limón, naranja)', 'Huanglongbing (Ca. Liberibacter asiaticus)', 'Inspección de brotes tiernos y trampas amarillas']`
    - `['Frankliniella occidentalis (Thysanoptera / Thripidae)', 'Chile, tomate, aguacate, arveja china', 'Plateado, roña de fruto y tospovirus (TSWV)', 'Golpeteo de flores y trampas adhesivas azules']`
    - `['Liriomyza huidobrensis (Diptera / Agromyzidae)', 'Papa, tomate, apio, arveja china', 'Minas serpentinas en parénquima foliar', 'Trampas amarillas y conteo de minas con larva viva']`
    - `['Ceratitis capitata (Diptera / Tephritidae)', 'Café, cítricos, mango, durazno', 'Larvas en pulpa (plaga cuarentenaria exportación)', 'Trampas Jackson (trimedlure) y cálculo de índice MTD']`
- **`formulas`** (3):
  1. `MTD = Total de moscas capturadas ÷ (Número de trampas × Días de exposición)`
  2. `Densidad de vector (ind./hoja) = Total de individuos ÷ Total de hojas revisadas`
  3. `Incidencia viral (%) = (Plantas sintomáticas ÷ Total de plantas evaluadas) × 100`
- **`workedExamples`** (3 — arithmetic verified):
  1. *(Básico)* Índice MTD en Retalhuleu: `8` trampas Jackson × `7` días = `56 trampa-días`; `28` machos de *Ceratitis capitata* → `MTD = 28 / 56 = 0.50 moscas/trampa/día` (supera nivel de alerta 0.10).
  2. *(Intermedio)* Mosca blanca y begomovirus en tomate (Zacapa): `25` plantas × `2` hojas = `50` hojas; `175` adultos de *Bemisia tabaci* → `175 / 50 = 3.5 adultos/hoja`; `4` plantas con TYLCV → `(4 / 25) × 100 = 16.0 %` incidencia sintomática (acción inmediata: roguing + manejo selectivo + mallas en próximo pilón).
  3. *(Aplicado al Campo)* Diagnóstico diferencial de 3 síntomas en campo (Chimaltenango y Chiquimula): minas serpentinas en arveja china (*Liriomyza* spp., Diptera), flores bronceadas con insectos de alas fimbriadas (*Frankliniella occidentalis*, Thysanoptera) y maíz enano rojizo con insectos saltarines crema (*Dalbulus maidis*, Hemiptera).
- **`commonMistakes`** (2):
  1. Aplicar fungicidas esperando curar un virus transmitido por *Bemisia tabaci* o *Dalbulus maidis* (las virosis no se curan en campo; el control es preventivo sobre el vector y exclusión en vivero).
  2. Muestrear mosca blanca o chicharritas al mediodía bajo sol fuerte (los adultos vuelan al agitar el follaje y se subestima gravemente la población).
- **`agronomyConnection`**: Conecta directamente con `Fitopatología I`, `Fitopatología II`, `Producción Agrícola I (Flores y Frutos)` y `Comercio Internacional de Productos Agrícolas`.
- **`masteryChecklist`**: 3 first-person statements on Hemiptera/Thysanoptera/Diptera diagnostics, persistent vs. non-persistent transmission, and MTD/density calculations.

---

### Módulo 7 (`ent-m7`) — `Profundización`
- **`accentHue`**: `'#3b7a2a'` | **`readingTime`**: `'22 min'`
- **`title`**: `'Entomología Benéfica, Enemigos Naturales y Control Biológico'`
- **`subtitle`**: `'Depredadores, parasitoides y polinizadores: cómo convertir al agroecosistema en tu aliado más rentable.'`
- **`fieldHook`** (Guatemala): En una parcela de brócoli en Patzicía, cuatro de cada diez pulgones estaban convertidos en "momias" doradas por avispas *Aphidius*, mientras larvas de crisopa y mariquitas limpiaban los brotes. Una sola aspersión innecesaria de piretroide habría destruido ese ejército gratuito y disparado un rebrote masivo.
- **`objectives`**:
  1. Distinguir los roles ecológicos y ciclos de depredadores, parasitoides y polinizadores en agroecosistemas de Guatemala.
  2. Identificar géneros clave de insectos benéficos en Hymenoptera, Neuroptera, Coleoptera, Hemiptera y Diptera.
  3. Aplicar las estrategias de control biológico (clásico, aumentativo y por conservación) y calcular tasas de parasitismo y dosis de liberación.
- **`keyTerms`** (4):
  1. `Parasitoide` — Insecto (generalmente avispa Hymenoptera o mosca Tachinidae) cuya larva se desarrolla sobre o dentro de un único hospedero y termina matándolo al completar su ciclo.
  2. `Depredador Entomófago` — Organismo de vida libre que caza y consume múltiples presas plaga a lo largo de su desarrollo (ej. mariquitas, crisopas, chinche pirata *Orius*, larvas de sírfidos).
  3. `Resurgencia de Plagas` — Rebrote explosivo de una población plaga (o aparición de una plaga secundaria) tras aplicar un insecticida de amplio espectro que elimina a sus enemigos naturales más rápido que a la plaga.
  4. `Control Biológico por Conservación` — Conjunto de prácticas (bandas florales, refugios, insecticidas selectivos y horarios seguros) diseñadas para proteger y potenciar a los enemigos naturales y polinizadores nativos.
- **`sections`** (3):
  1. *Principales familias y géneros de insectos benéficos en campo* (Hymenoptera parasitoides: *Trichogramma* spp. [huevos de Lepidoptera], *Cotesia* spp. [larvas], *Cephalonomia stephanoderis* [broca del café], *Aphidius colemani* [momias de áfidos]; Hymenoptera polinizadores: *Apis mellifera* y abejas nativas sin aguijón *Melipona* spp. / *Scaptotrigona* spp.; Neuroptera: *Chrysoperla carnea* / *C. externa* [huevos con pedicelo, larva campodeiforme]; Coleoptera: Coccinellidae [*Hippodamia convergens*, *Cycloneda sanguinea*] y Carabidae; Hemiptera depredadores: *Orius insidiosus* [trips], *Podisus* spp.; Diptera: Syrphidae [larvas afidófagas, adultos polinizadores] y Tachinidae [parasitoides]).
  2. *Las 3 modalidades del Control Biológico y sinergia con entomopatógenos* (clásico, aumentativo [inundativo vs. inoculativo] y por conservación; complemento con agentes microbianos *Beauveria bassiana*, *Metarhizium anisopliae*, *Bacillus thuringiensis* y baculovirus VPN).
  3. *Selectividad, bandas florales y protección de polinizadores* (por qué los adultos de parasitoides y sírfidos necesitan néctar/polen de bordes florales [cilantro, eneldo, cempasúchil, girasol]; horarios de aplicación al atardecer fuera de forrajeo de abejas; evitar resurgencia y brotes secundarios). **Highlight:** *"Antes de autorizar una aplicación química, cuantifica siempre los enemigos naturales presentes: conservar depredadores y parasitoides nativos evita la resurgencia de plagas y reduce los costos fitosanitarios por ciclo."*
- **`referenceTable`**: *Guía de identificación de aliados benéficos en cultivos de Guatemala*
  - Headers: `['Enemigo natural / Polinizador', 'Orden / Familia', 'Gremio y blanco principal', 'Señal diagnóstica en campo']`
  - Rows (6):
    - `['Trichogramma spp.', 'Hymenoptera / Trichogrammatidae', 'Parasitoide de huevos de Lepidoptera', 'Huevos de cogollero/barrenador tornándose negros']`
    - `['Aphidius spp. / Cotesia spp.', 'Hymenoptera / Braconidae', 'Parasitoides de áfidos y larvas de Lepidoptera', 'Áfidos "momificados" dorados o capullos sedosos blancos']`
    - `['Chrysoperla externa / C. carnea', 'Neuroptera / Chrysopidae', 'Depredador (larva) de áfidos, mosca blanca, trips', 'Huevos blancos sobre filamento (pedicelo) en el envés']`
    - `['Hippodamia convergens / Cycloneda sanguinea', 'Coleoptera / Coccinellidae', 'Depredador (larva y adulto) de áfidos y huevos', 'Escarabajo convexo rojo/naranja; larva negra-naranja ágil']`
    - `['Orius insidiosus', 'Hemiptera / Anthocoridae', 'Depredador de trips, ácaros y huevos pequeños', 'Chinche diminuta (2 mm) blanco y negro dentro de flores']`
    - `['Apis mellifera / Melipona spp.', 'Hymenoptera / Apidae', 'Polinizadores de café, aguacate, cucurbitáceas', 'Visitas florales diurnas; corbículas cargadas de polen']`
- **`formulas`** (3):
  1. `Tasa de parasitismo (%) = (Hospederos parasitados ÷ Total de hospederos evaluados) × 100`
  2. `Relación Depredador : Presa = N_depredadores ÷ N_presas`
  3. `Dosis de liberación (ind./lote) = Dosis recomendada (ind./ha) × Área del lote (ha)` (con `1 mz = 0.70 ha`)
- **`workedExamples`** (3 — arithmetic verified):
  1. *(Básico)* Tasa de parasitismo en brócoli (Patzicía): `32` momias de *Aphidius* sobre `80` áfidos revisados → `(32 / 80) × 100 = 40.0 %` de parasitismo activo; NO aplicar piretroide de amplio espectro, reevaluar en 3–5 días.
  2. *(Intermedio)* Liberación aumentativa de *Trichogramma* spp. en `3.5 manzanas` de maíz (Escuintla) a `60,000 avispas/ha` con cartoncillos de `2,500 pupas`: área = `3.5 × 0.70 = 2.45 ha`; avispas = `60,000 × 2.45 = 147,000`; cartoncillos = `147,000 / 2,500 = 58.8 ≈ 59 cartoncillos` distribuidos al amanecer/atardecer.
  3. *(Aplicado al Campo)* Protocolo de protección de *Apis mellifera*, *Melipona* spp., *Chrysoperla* e *Hippodamia* en floración de aguacate Hass en Sacatepéquez (3 medidas operativas concretas).
- **`commonMistakes`** (2):
  1. Destruir larvas campodeiformes de mariquita o crisopa confundiéndolas con "gusanos plaga" por desconocer su morfología.
  2. Liberar *Trichogramma* o *Chrysoperla* al día siguiente de aplicar un insecticida residual de amplio espectro (los residuos matan al agente liberado).
- **`agronomyConnection`**: Articula la transición hacia `Ecología General`, `Microbiología Agrícola`, `Agricultura Sostenible y Climáticamente Inteligente` y `Sistemas de Certificación Agrícola e Industrial`.
- **`masteryChecklist`**: 3 first-person statements on identifying key beneficial guilds, conservation practices, and computing parasitism/release rates.

---

### Módulo 8 (`ent-m8`) — `Dominio` — **[DIAGRAM: `ipm_pyramid`]**
- **`accentHue`**: `'#1d4f38'` | **`readingTime`**: `'24 min'`
- **`title`**: `'Muestreo Entomológico, Umbrales Económicos y Manejo Integrado de Plagas (MIP)'`
- **`subtitle`**: `'Decisiones basadas en datos: muestreo en "W", cálculo de NDE/UE, pirámide MIP y rotación IRAC.'`
- **`fieldHook`** (Guatemala): En fincas hortícolas de Jutiapa y Chimaltenango, pasar de "fumigar por calendario cada lunes" a muestrear en "W" a las 7:00 a.m., comparar contra el Umbral Económico y rotar grupos IRAC reduce entre 30 % y 50 % las aplicaciones sin sacrificar rendimiento ni inocuidad de exportación.
- **`objectives`**:
  1. Ejecutar protocolos sistemáticos de muestreo entomológico ("W", cinco de oros, estratificado) y calcular incidencia (%) y densidad media.
  2. Calcular el Nivel de Daño Económico (NDE) y el Umbral Económico (UE) integrando costos de manejo, precio del cultivo, daño por insecto y eficiencia.
  3. Diseñar un programa de Manejo Integrado de Plagas (MIP) siguiendo los cuatro niveles de la pirámide MIP y la rotación de modos de acción IRAC para prevenir resistencia.
- **`keyTerms`** (4):
  1. `Nivel de Daño Económico (NDE)` — Densidad poblacional mínima de una plaga que ocasiona una pérdida económica igual al costo de aplicar una medida de control (`NDE = C / (V × I × D × K)`).
  2. `Umbral Económico (UE)` — Densidad poblacional (típicamente 70–80 % del NDE) a la cual debe ejecutarse la acción de manejo para evitar que la población creciente alcance el NDE.
  3. `Pirámide MIP` — Jerarquía de toma de decisiones fitosanitarias: 1. Base preventiva/cultural → 2. Monitoreo y control físico/etológico → 3. Control biológico → 4. Control químico selectivo como último recurso.
  4. `Rotación IRAC (Manejo de Resistencia)` — Alternancia planificada de insecticidas pertenecientes a distintos grupos de modo de acción (código numérico IRAC) entre generaciones sucesivas de una plaga para evitar resistencia cruzada.
- **`sections`** (3):
  1. *Diseño de muestreo entomológico en campo (conectado al protocolo semanal en "W")* (recorridos en `"W"` [5 estaciones × 5 plantas = 25 plantas/lote, o 5 × 10 = 50 en extensivos], cinco de oros y zig-zag; horario 6:30–9:30 a.m.; estratos de la planta: brotes/flores, envés medio, cuello/raíz; conteo simultáneo de plagas y enemigos naturales; incidencia % vs. densidad media).
  2. *Fundamento económico: NDE, UE y análisis de sensibilidad* (deducción práctica de `NDE = C / (V × I × D × K)`; cómo cambia el NDE cuando sube el precio del cultivo `V` [NDE baja], cuando sube el costo `C` [NDE sube] o cuando la variedad es más tolerante [menor `D`, NDE sube]; diferencia conceptual entre NDE y UE). **Highlight:** *"Nunca esperes a alcanzar el Nivel de Daño Económico (NDE) para actuar: se interviene al cruzar el Umbral Económico (UE), situado por debajo del NDE, para darle tiempo a la medida de control de frenar el crecimiento poblacional."*
  3. *La Pirámide MIP y el Manejo de Resistencia a Insecticidas (IRAC)* (recorrido exacto por los 4 peldaños de `ipm_pyramid`: prevención/cultural [rotación, semilla sana, mallas, pepena, nutrición balanceada] → monitoreo en "W" + trampas amarillas/azules/feromonas + umbrales → control biológico [*Beauveria*, *Bt*, mariquitas, crisopas] → químico racional [calibración de bomba, Período de Carencia, LMR y rotación por ventanas generacionales entre códigos IRAC distintos, no entre marcas comerciales del mismo grupo]).
- **`referenceTable`**: *Los 4 peldaños de la Pirámide MIP y criterios técnicos de decisión*
  - Headers: `['Nivel MIP', 'Tácticas concretas en Guatemala', 'Momento de aplicación', 'Indicador de éxito']`
  - Rows (4):
    - `['1. Base Preventiva / Cultural', 'Rotación de cultivos, semilla sana, mallas antiáfidos, pepena/repela, nutrición balanceada', 'Antes de siembra y durante todo el ciclo', 'Menor presión inicial de inóculo y vectores']`
    - `['2. Monitoreo y Control Físico / Etológico', 'Recorrido semanal en "W" (25 plantas), trampas amarillas/azules, feromonas, cebos', 'Semanal (6:30–9:30 a.m.)', 'Detección temprana bajo UE y captura masiva']`
    - `['3. Control Biológico', 'Conservación de mariquitas/crisopas/parasitoides, liberación Trichogramma, Beauveria/Bt', 'Cuando la plaga inicia en estadios L1–L2', 'Parasitismo creciente sin resurgencia']`
    - `['4. Control Químico Racional (Último recurso)', 'Molécula selectiva al superar UE, calibración de bomba, respetar PC/LMR, rotar IRAC', 'Únicamente al alcanzar o superar el UE', 'Control ≥80 % sin resistencia ni residuos fuera de LMR']`
- **`formulas`** (3):
  1. `NDE = C ÷ (V × I × D × K)`
  2. `UE = 0.75 a 0.80 × NDE` (umbral operativo de acción antes de llegar al NDE)
  3. `Incidencia (%) = (Plantas infestadas ÷ Total evaluadas) × 100  |  x̄ = Σ x_i ÷ n`
- **`workedExamples`** (3 — arithmetic verified):
  1. *(Básico)* Protocolo en `"W"` (5 estaciones × 5 plantas = 25 plantas) en tomate en Jutiapa: conteos de *Bemisia tabaci* por estación = `12, 8, 15, 10, 5` → total = `50 adultos`, densidad media `x̄ = 50 / 25 = 2.0 adultos/planta`; `18` plantas positivas → incidencia = `(18 / 25) × 100 = 72.0 %`.
  2. *(Intermedio)* Cálculo completo de NDE y UE en maíz comercial (Escuintla): `C = Q 480/ha`, `V = Q 160/qq`, `I = 5 %` defoliación/larva, `D = 0.50 qq/ha` por cada 1 % defoliación (`I × D = 2.5 qq/ha` por larva/planta), `K = 0.80` → denominador = `160 × 5 × 0.50 × 0.80 = 320` → `NDE = 480 / 320 = 1.50 larvas/planta`; `UE (80 % del NDE) = 0.80 × 1.50 = 1.20 larvas/planta`. Sensibilidad: si el maíz sube a `Q 240/qq`, `NDE = 480 / 480 = 1.00 larva/planta`.
  3. *(Aplicado al Campo)* Corrección de falsa rotación en brócoli (Chimaltenango) contra *Plutella xylostella*: lambdacialotrina, cipermetrina y deltametrina son todas **IRAC 3A** (sin rotación real). Diseño correcto en 3 ventanas generacionales: **IRAC 11A** (*Bt*) → **IRAC 5** (spinosad/spinetoram) → **IRAC 28** (clorantraniliprol) o **IRAC 15** (IGR), apoyado en la base preventiva de la pirámide MIP.
- **`commonMistakes`** (2):
  1. Cambiar de nombre comercial usando dos insecticidas del mismo código IRAC (ej. dos piretroides 3A distintos) creyendo que se está rotando el modo de acción.
  2. Fumigar "por calendario" cada 7 días sin muestrear ni calcular si la población superó el Umbral Económico (dispara costos, residuos LMR y resistencia).
- **`agronomyConnection`**: Cierra el puente hacia `Estadística para la Toma de Decisiones`, `Economía Agrícola`, `Diseños Experimentales para la Agricultura`, `Manejo Integrado de Plagas (MIP)` y `Tecnología de Producción Agrícola (Agricultura de Precisión)`.
- **`masteryChecklist`**: 3 first-person statements on executing "W" sampling, computing NDE/UE, and designing an IRAC-rotated IPM plan.

---

## 4. Exact Balanced `correctIndex` Plan (`[4,4,4,4]` & `[2,2,2,2]`)

### A. 16 Module `practiceChecks` (Exact counts: `0:4, 1:4, 2:4, 3:4`)
| Check ID | Module | Topic / Concept Tested | Planned `correctIndex` |
|---|---|---|---|
| `ent-m1-c1` | M1 | Diferencia diagnóstica Hexapoda vs. Arachnida (*Tetranychus urticae*) | `2` |
| `ent-m1-c2` | M1 | Composición y función del exoesqueleto de quitina + epicutícula cerosa | `0` |
| `ent-m2-c1` | M2 | Asociación aparato bucal raspador-chupador asimétrico → Thysanoptera / plateado | `3` |
| `ent-m2-c2` | M2 | Modificaciones alares (élitros vs. hemiélitros vs. halterios) y fracaso de *Bt* en chupadores | `1` |
| `ent-m3-c1` | M3 | Transporte de O₂ por sistema traqueal (espiráculos) vs. función de hemolinfa | `0` |
| `ent-m3-c2` | M3 | Cálculo de mortalidad corregida de Abbott (`[(82−10)/(100−10)]×100 = 80 %`) o rol de HJ/IGR | `2` |
| `ent-m4-c1` | M4 | Diferencia hemimetábola/paurometábola (ninfa) vs. holometábola (larva + pupa) | `1` |
| `ent-m4-c2` | M4 | Cálculo de grados-día y duración de desarrollo (`T_max=34, T_min=20, T_b=12 → 15 GD/día`) | `3` |
| `ent-m5-c1` | M5 | Biología y ventana A–B + pepena/repela de broca del café (*Hypothenemus hampei*) | `2` |
| `ent-m5-c2` | M5 | Monitoreo en prefloración/floración del picudo de la vaina del frijol (*Trichapion godmani*) | `1` |
| `ent-m6-c1` | M6 | Transmisión de begomovirus por *Bemisia tabaci* / achaparramiento por *Dalbulus maidis* | `3` |
| `ent-m6-c2` | M6 | Cálculo de índice cuarentenario MTD (`28 / (8×7) = 0.50`) para *Ceratitis capitata* | `0` |
| `ent-m7-c1` | M7 | Diferencia parasitoide (*Trichogramma*/*Aphidius*) vs. depredador (*Chrysoperla*/*Hippodamia*) | `1` |
| `ent-m7-c2` | M7 | Causa de resurgencia de plagas y cálculo de % parasitismo (`32/80 = 40 %`) | `2` |
| `ent-m8-c1` | M8 | Cálculo de NDE (`480 / (160×2.5×0.80) = 1.50`) y relación UE < NDE | `0` |
| `ent-m8-c2` | M8 | Rotación real de grupos IRAC (evitar repetir IRAC 3A) y peldaños de la pirámide MIP | `3` |

- **Verification:** `0` appears 4× (`m1-c2, m3-c1, m6-c2, m8-c1`), `1` appears 4× (`m2-c2, m4-c1, m5-c2, m7-c1`), `2` appears 4× (`m1-c1, m3-c2, m5-c1, m7-c2`), `3` appears 4× (`m2-c1, m4-c2, m6-c1, m8-c2`). Every module has `c1 !== c2`.

### B. 8 `approvalExam` Questions (Exact counts: `0:2, 1:2, 2:2, 3:2`, `courseName: 'Entomología General'`)
| Exam ID | Module Anchor | Assessment Focus | Planned `correctIndex` |
|---|---|---|---|
| `ex-ent-1` | M1 | Identificación de artrópodo con 8 patas y sin antenas como Arachnida (requiere manejo acaricida) | `1` |
| `ex-ent-2` | M2 | Correspondencia correcta de aparato bucal + tipo de ala + síntoma en planta | `3` |
| `ex-ent-3` | M3 | Fisiología interna: sitio de acción de *Bt* (mesenterón alcalino) y papel de Hormona Juvenil / IGR | `0` |
| `ex-ent-4` | M4 | Cálculo térmico de grados-día y diferencia de generaciones entre Altiplano y Costa Sur | `2` |
| `ex-ent-5` | M5 | Identificación de orden/especie y ventana crítica de *Hypothenemus hampei* o *Trichapion godmani* | `0` |
| `ex-ent-6` | M6 | Vectores Hemiptera (*Dalbulus maidis* / *Bemisia tabaci*) vs. Diptera (*Ceratitis* MTD) | `2` |
| `ex-ent-7` | M7 | Control biológico aumentativo/conservación (*Trichogramma*, *Chrysoperla*, *Apis*/*Melipona*) | `3` |
| `ex-ent-8` | M8 | Pirámide MIP, muestreo en "W", fórmula NDE/UE y rotación verdadera por código IRAC | `1` |

- **Verification:** `0` appears 2× (`ex-ent-3, ex-ent-5`), `1` appears 2× (`ex-ent-1, ex-ent-8`), `2` appears 2× (`ex-ent-4, ex-ent-6`), `3` appears 2× (`ex-ent-2, ex-ent-7`).
- **Course-wide total (24 MCQs):** `0:6, 1:6, 2:6, 3:6` (exact 25.0 % each).

---

## 5. Taxonomic & Scientific Accuracy Checklist for M2 Coder

Verify every scientific name, order, family, mouthpart, and metamorphosis type matches the following canonical list:
- *Tetranychus urticae* — Arachnida: Trombidiformes: Tetranychidae (no insecto; 4 pares de patas en adultos).
- *Spodoptera frugiperda* — Lepidoptera: Noctuidae (holometábolo, larva eruciforme masticadora, adulto espiritrompa).
- *Plutella xylostella* — Lepidoptera: Plutellidae (holometábolo, larva eruciforme masticadora).
- *Manduca sexta* — Lepidoptera: Sphingidae; *Agrotis ipsilon* — Lepidoptera: Noctuidae.
- *Hypothenemus hampei* — Coleoptera: Curculionidae (Scolytinae) (holometábolo, masticador, larva ápoda con cápsula cefálica, élitros).
- *Trichapion godmani* (sin. *Apion godmani*) — Coleoptera: Brentidae (Apioninae) (holometábolo, masticador, larva ápoda dentro de vaina).
- *Phyllophaga* spp. — Coleoptera: Scarabaeidae (holometábolo, larva escarabeiforme en "C").
- *Diabrotica balteata* — Coleoptera: Chrysomelidae (holometábolo, masticador).
- *Schistocerca piceifrons* — Orthoptera: Acrididae (paurometábolo/hemimetábolo, masticador, tegminas, patas saltadoras).
- *Dalbulus maidis* — Hemiptera: Cicadellidae (paurometábolo, picador-chupador; vector de *Spiroplasma kunkelii*, MBSP, MRFV).
- *Bemisia tabaci* — Hemiptera: Aleyrodidae (paurometábolo, picador-chupador; vector de begomovirus TYLCV/BGYMV).
- *Aphis gossypii*, *Myzus persicae* — Hemiptera: Aphididae (paurometábolos, picadores-chupadores).
- *Diaphorina citri* — Hemiptera: Psyllidae/Liviidae (vector de *Candidatus* Liberibacter asiaticus — HLB); *Bactericera cockerelli* — Hemiptera: Triozidae.
- *Frankliniella occidentalis*, *Thrips tabaci* — Thysanoptera: Thripidae (metamorfosis intermedia/remetábola, raspador-chupador asimétrico, alas fimbriadas, vectores de tospovirus).
- *Liriomyza huidobrensis*, *Liriomyza trifolii* — Diptera: Agromyzidae (holometábolos, halterios, larva vermiforme minadora, pupa coarctata).
- *Ceratitis capitata*, *Anastrepha obliqua*, *Anastrepha ludens* — Diptera: Tephritidae (holometábolos, larva vermiforme en pulpa, pupa coarctata).
- *Trichogramma* spp. (Hymenoptera: Trichogrammatidae), *Cotesia* spp. & *Aphidius colemani* (Hymenoptera: Braconidae), *Cephalonomia stephanoderis* (Hymenoptera: Bethylidae).
- *Apis mellifera*, *Melipona* spp. (Hymenoptera: Apidae — masticador-lamedor, polinizadores).
- *Chrysoperla carnea* / *C. externa* (Neuroptera: Chrysopidae — larva campodeiforme depredadora).
- *Hippodamia convergens*, *Cycloneda sanguinea* (Coleoptera: Coccinellidae — depredadores).
- *Orius insidiosus* (Hemiptera: Anthocoridae — depredador de trips); *Podisus* spp. (Hemiptera: Pentatomidae).
- Syrphidae & Tachinidae (Diptera benéficos).

---

## 6. Downstream Compatibility Notes (M4 & M5)
- **M4 (`AgronomyDiagram.tsx` & `PensumExplorer.tsx`):** `ent-m2` aligns 1:1 with `insect_morphology_mouthparts`, `ent-m4` aligns 1:1 with `insect_metamorphosis_cycles`, and `ent-m8` aligns 1:1 with existing `ipm_pyramid` (`AgronomyDiagram.tsx:566-584`).
- **M4 (`courseStudyBanks.ts`):** Key `'entomología general'` can draw directly from M1–M8 terms, formulas (Abbott, GD, MTD, NDE/UE, % parasitismo), and key Guatemala pests/beneficials.
- **M5 (`course-curriculum-pack.js` & `public/materials/`):** 8 modules map 1:1 to `DIAPOSITIVA 1..8 —` in `cur-ent-presentacion.pptx` and the 4-page manual `cur-ent-manual.pdf` (2 modules per page).
