# Curriculum Blueprint — `Anatomía y Morfología Vegetal` (`src/courses/anatomiaVegetalCourse.ts`)

> **Explorer:** `explorer_m2_anatomia_r1` (Milestone 2)  
> **Target Deliverable:** `src/courses/anatomiaVegetalCourse.ts` (Builder owned)  
> **Status:** Grounded in direct inspection of `/home/antigravity/PROJECT.md`, `/home/antigravity/course-syllabus-data.js`, `/home/antigravity/seed-data.js`, `/home/antigravity/course-curriculum-pack.js`, `/home/antigravity/media-enrichment.js`, `/home/antigravity/src/progressiveCourses.ts`, `/home/antigravity/src/types.ts`, `/home/antigravity/src/components/PensumExplorer.tsx`, and `/home/antigravity/src/courses/biologiaCourse.ts`.

---

## 1. Grounded Repository & Interface Contract

| Contract Field | Exact Value | Grounding Reference |
|---|---|---|
| **Target File** | `src/courses/anatomiaVegetalCourse.ts` | `PROJECT.md:21, 73` |
| **Export Constant** | `export const ANATOMIA_VEGETAL_COURSE: DeepProgressiveCourse` | `PROJECT.md:73`, `src/progressiveCourses.ts:83-89` |
| **Import Type** | `import type { DeepProgressiveCourse } from '../progressiveCourses';` | `PROJECT.md:81`, `src/courses/biologiaCourse.ts:1` |
| **Exact `courseName`** | `'Anatomía y Morfología Vegetal'` | `seed-data.js:11`, `PROJECT.md:73` |
| **M4 Registry Key** | `'anatomía y morfología vegetal'` | `PROJECT.md:73` |
| **Pensum Metadata** | `id: 'c02-01'`, `cycle: 2`, `order: 1`, `area: 'Producción de Cultivos'` | `seed-data.js:11` |
| **`estimatedHours`** | `'8 módulos · ~2.5 h'` | `PROJECT.md:82` |
| **Recommended `tagline`** | `'Ruta universitaria en 8 módulos: de la célula vegetal y meristemos hasta xilema, floema, raíz, tallo, monocotiledóneas vs. dicotiledóneas, anatomía foliar C3/C4/CAM, flor, fruto e injertos.'` (192 chars, within 185–220 target) | `PROJECT.md:83` |
| **ID Prefixes** | Modules: `ana-m1`..`ana-m8`; Checks: `ana-m1-c1`..`ana-m8-c2` (16); Exam: `ex-ana-1`..`ex-ana-8` (8) | `PROJECT.md:73, 99-100` |
| **M4 SVG Diagram Wiring** | `'ana-m3': 'plant_vascular_tissues'`, `'ana-m5': 'monocot_dicot_anatomy'` (ZERO repetition) | `PROJECT.md:114-115, 131`, `PensumExplorer.tsx:677` |
| **Legacy Context Found** | `course-syllabus-data.js:164-189` (4 core topics: meristemos/parénquima/sostén, xilema/floema, raíz/tallo monocot vs. dicot, hoja/estomas/flor/fruto); `course-curriculum-pack.js:915-944` (`cur-c02-anatomia`, 4-slide stub to be upgraded in M5); `media-enrichment.js:15` (stale URL override to be removed in M5). | Direct inspection |
| **`accentHue` Rule** | Strict 6-digit hex `#rrggbb` per module (UI appends `14` directly for gradient alpha at `PensumExplorer.tsx:597`). | `PROJECT.md:86`, `PensumExplorer.tsx:596-597` |
| **Depth Benchmark** | ~950–1,150 lines / ~55–70 KB / ~7,500–8,800 words; 2–3 sections/module (≥1 `highlight`/module); 4 `keyTerms`; 3 `objectives`; 1 `referenceTable` (3–4 cols × 4–6 rows); 2–3 `formulas`; 2–3 `workedExamples`; 2 `commonMistakes`; 3 `masteryChecklist`; 2 `practiceChecks`. | `PROJECT.md:88-105`, `src/courses/biologiaCourse.ts` |
| **Zero Banned Terms** | NEVER include `"UMG"`, `"Mariano Gálvez"`, `"Mariano Galvez"`, `"Flashcards"`, or `"Flashka"` anywhere. | `PROJECT.md:152` |

### Exact Real Downstream Pensum Course Names (Verified in `seed-data.js:18-80`)
Every module's `agronomyConnection` MUST reference only verbatim course names from `AGRONOMY_COURSES` (`seed-data.js:18-80`):
- **3.º Ciclo:** `Bioquímica` (`L19`), `Botánica Sistemática` (`L20`), `Climatología y Zonas de Vida` (`L22`)
- **4.º Ciclo:** `Ecología General` (`L28`), `Edafología I` (`L29`)
- **5.º Ciclo:** `Edafología II` (`L36`), `Fisiología Vegetal` (`L37`), `Genética General` (`L38`), `Producción Agrícola I (Flores y Frutos)` (`L40`)
- **6.º Ciclo:** `Conservación de Suelos y Agua` (`L43`), `Fitogenética` (`L44`), `Microbiología Agrícola` (`L46`), `Producción Agrícola II (Hortalizas)` (`L47`), `Propagación de Plantas` (`L48`)
- **7.º Ciclo:** `Cultivos Agroforestales (Café, Cacao y Cardamomo)` (`L52`), `Fitopatología I` (`L54`), `Mecanización Agrícola` (`L55`), `Sistemas de Riego y Drenajes` (`L56`)
- **8.º Ciclo:** `Cultivos Extensivos (Caña, Hule, Palma y Banano)` (`L59`), `Fertilidad de Suelos y Nutrición Vegetal` (`L62`), `Fitopatología II` (`L63`), `Manejo de Malezas` (`L64`)
- **9.º Ciclo:** `Gestión de Agua de Riego` (`L68`), `Mejoramiento de Plantas y Biotecnología` (`L69`), `Sistemas de Gestión de la Calidad Agroindustrial` (`L72`)
- **10.º Ciclo:** `Agricultura Sostenible y Climáticamente Inteligente` (`L75`), `Comercio Internacional de Productos Agrícolas` (`L76`), `Manejo Integrado de Plagas (MIP)` (`L77`), `Tecnología de Producción Agrícola (Agricultura de Precisión)` (`L80`)

---

## 2. High-Level 8-Module Architecture & Visual Palette

| Mod | ID | Level | Time | `accentHue` | Diagram Alignment | Core Focus |
|---|---|---|---|---|---|---|
| 1 | `ana-m1` | `'Desde Cero'` | `'18 min'` | `#1e6b3a` | — | Célula vegetal especializada, pared primaria/secundaria, lámina media, vacuola, plasmodesmos y organización tisular |
| 2 | `ana-m2` | `'Introducción'` | `'20 min'` | `#2a6f5b` | — | Meristemos (apicales, intercalares, laterales: cámbium y felógeno), tejidos fundamentales y sistema dérmico |
| 3 | `ana-m3` | `'Fundamentos'` | `'22 min'` | `#1b5e6b` | **`plant_vascular_tissues`** | Tejidos vasculares complejos: xilema (cohesión-tensión), floema (flujo de presión de Münch) y cámbium vascular |
| 4 | `ana-m4` | `'Intermedio'` | `'21 min'` | `#7a5228` | — | Morfología y anatomía de raíz (zonas, banda de Caspari, periciclo) y tallo (estructura primaria/secundaria, lenticelas, anillos) |
| 5 | `ana-m5` | `'Aplicado'` | `'22 min'` | `#3d6b24` | **`monocot_dicot_anatomy`** | Anatomía comparada de Monocotiledóneas vs. Dicotiledóneas (raíz, tallo, haces vasculares, hoja e implicaciones en campo) |
| 6 | `ana-m6` | `'Avanzado'` | `'23 min'` | `#1d6b4f` | — | Anatomía foliar, estomas (DE, IE), mesófilo y eco-fisiología estructural C3 vs. C4 (Kranz) vs. CAM |
| 7 | `ana-m7` | `'Profundización'` | `'22 min'` | `#8f4426` | — | Morfología reproductiva: flor, doble fecundación, pericarpio y tipos de fruto, semilla y germinación epígea/hipógea |
| 8 | `ana-m8` | `'Dominio'` | `'24 min'` | `#2c4f6b` | — | Anatomía aplicada en Guatemala: compatibilidad cambial de injertos, histopatología vascular (*Ralstonia*/*Fusarium*/*Xylella*) y poscosecha |

---

## 3. Detailed Module-by-Module Curriculum Blueprint (All Arithmetic Pre-Verified via Python)

### Módulo 1 (`ana-m1` · `'Desde Cero'` · `18 min` · `#1e6b3a`)
- **Title:** `La Célula Vegetal Especializada, Pared Celular y Organización Tisular`
- **Subtitle:** `Cómo la arquitectura de la pared primaria, la pared secundaria lignificada, las vacuolas y los plasmodesmos construye los tejidos vegetales.`
- **Objectives (3):**
  1. Diferenciar la composición química y función mecánica de la lámina media, la pared primaria y la pared secundaria lignificada en órganos cultivados.
  2. Explicar el papel de los plasmodesmos, las punteaduras y la gran vacuola central en el transporte simplástico/apoplástico y la presión de turgencia.
  3. Relacionar la relación superficie/volumen celular y el potencial hídrico con el crecimiento y la firmeza de hortalizas y brotes jóvenes.
- **Field Hook (Guatemala):** En los invernaderos de tomate (*Solanum lycopersicum*) de Chimaltenango y Sacatepéquez, una falta puntual de calcio debilita la lámina media de pectato de calcio y desata la pudrición apical del fruto ("culo negro"); mientras tanto, un tallo joven de ejote se dobla sin romperse gracias a su pared primaria flexible, y un cafeto adulto soporta vientos fuertes gracias a la lignina de su pared secundaria.
- **Key Terms (4):**
  1. `Pared Celular Primaria`: Capa delgada y elástica compuesta de microfibrillas de celulosa, hemicelulosa y pectinas, depositada mientras la célula crece y se expande.
  2. `Pared Celular Secundaria`: Capa gruesa y rígida depositada por dentro de la pared primaria al cesar el crecimiento, frecuentemente impregnada con lignina para dar sostén y conducción hídrica.
  3. `Lámina Media`: Capa cementante rica en pectatos de calcio y magnesio que une firmemente las paredes primarias de dos células vegetales adyacentes.
  4. `Plasmodesmos`: Canales microscópicos citoplasmáticos que atraviesan las paredes celulares y conectan directamente el citoplasma de células vecinas, formando la vía del simplasto.
- **Sections (3, with ≥1 `highlight`):**
  1. *Arquitectura de la pared celular: lámina media, pared primaria y secundaria* (celulosa β-1,4, hemicelulosa, pectinas, subcapas S1–S3, lignina, suberina y cutina). **Highlight:** Sin calcio disponible en la solución del suelo, la lámina media no forma puentes de pectato de calcio estables y los tejidos en expansión colapsan (pudrición apical en tomate y chile pimiento).
  2. *Comunicación intercelular y transporte: punteaduras, plasmodesmos, simplasto y apoplasto* (punteaduras simples vs. areoladas; vía simplástica a través de plasmodesmos vs. vía apoplástica por paredes y espacios intercelulares).
  3. *Protoplasto especializado y organización tisular básica* (gran vacuola central y tonoplasto para turgencia y almacenamiento; plástidos: cloroplastos, cromoplastos en tomate/chile, amiloplastos en tubérculos de papa; transición de célula → tejido simple/complejo → órgano).
- **Reference Table:** `Comparación estructural de las capas de la pared celular y conexiones intercelulares`
  - Headers: `['Estructura', 'Composición principal', 'Propiedad clave', 'Importancia en cultivos']`
  - Rows (4): `Lámina media`, `Pared primaria`, `Pared secundaria (S1–S3)`, `Plasmodesmos y punteaduras`.
- **Formulas (3):**
  1. `Relación superficie / volumen (célula cúbica)`: `S / V = (6 · L²) / L³ = 6 / L` — al aumentar el tamaño celular (`L`), disminuye la superficie disponible por unidad de volumen.
  2. `Potencial hídrico celular`: `Ψw = Ψs + Ψp` — suma del potencial osmótico (`Ψs ≤ 0`) y la presión de turgencia (`Ψp ≥ 0`, en MPa); el agua siempre fluye del mayor al menor `Ψw`.
  3. `Volumen vacuolar en célula parenquimática`: `V_vacuola = f_vac · V_célula` — en células maduras la vacuola ocupa típicamente `80 %–90 %` del volumen (`f_vac = 0.80–0.90`).
- **Pre-Verified Worked Examples (3):**
  1. *Básico:* Comparar `S/V` entre una célula meristemática cúbica de `L₁ = 10 µm` y una célula parenquimática cúbica de `L₂ = 100 µm`.
     - `S/V₁ = 6 / 10 = 0.60 µm⁻¹`; `S/V₂ = 6 / 100 = 0.06 µm⁻¹`.
     - Cociente: `0.60 / 0.06 = 10`. **Answer:** `0.60 µm⁻¹ vs. 0.06 µm⁻¹ (la célula meristemática tiene 10 veces mayor área de intercambio por unidad de volumen)`.
  2. *Intermedio:* Una célula foliar de café tiene `Ψs = −1.15 MPa` y `Ψp = +0.75 MPa`. Calcula `Ψw` y predice la dirección del flujo de agua si se sumerge en una solución salina de `Ψw_ext = −0.85 MPa`.
     - `Ψw = −1.15 + 0.75 = −0.40 MPa`.
     - Como `−0.40 MPa > −0.85 MPa`, el agua sale de la célula hacia la solución externa, cae `Ψp` y ocurre pérdida de turgencia (plasmólisis incipiente cuando `Ψp = 0`). **Answer:** `Ψw = −0.40 MPa; el agua sale de la célula provocando pérdida de turgencia`.
  3. *Aplicado al Campo:* Una célula parenquimática cilíndrica de pulpa de tomate mide `r = 50 µm` y `h = 120 µm`, con fracción vacuolar `f_vac = 0.85`. Calcula su volumen celular total, el volumen de la vacuola y el volumen restante (citoplasma + pared).
     - `V_célula = π · r² · h = π × (50)² × 120 = 300,000·π ≈ 942,478 µm³` (`9.42 × 10⁵ µm³`).
     - `V_vacuola = 0.85 × 942,478 ≈ 801,106 µm³`.
     - Resto (citoplasma periférico, núcleo, plástidos y pared) = `942,478 − 801,106 = 141,372 µm³` (`15 %`). **Answer:** `V_célula ≈ 942,478 µm³; V_vacuola ≈ 801,106 µm³ (85 %); resto ≈ 141,372 µm³ (15 %)`.
- **Common Mistakes (2):**
  1. Creer que todas las células vegetales poseen pared secundaria lignificada → solo las células de sostén rígido y conducción (esclerénquima, xilema) depositan pared secundaria; el parénquima y colénquima mantienen solo pared primaria.
  2. Confundir vía apoplástica con simplástica → el apoplasto circula por paredes y espacios intercelulares (sin cruzar membranas); el simplasto viaja por el citoplasma conectado mediante plasmodesmos.
- **Agronomy Connection:** Sienta las bases celulares y estructurales para comprender `Bioquímica`, `Fisiología Vegetal` y `Producción Agrícola II (Hortalizas)`.
- **Practice Checks (`correctIndex`):** `ana-m1-c1` → `0` (lámina media / pectato de calcio y pudrición apical); `ana-m1-c2` → `2` (plasmodesmos y transporte simplástico).

---

### Módulo 2 (`ana-m2` · `'Introducción'` · `20 min` · `#2a6f5b`)
- **Title:** `Meristemos, Tejidos Fundamentales y Sistema Dérmico`
- **Subtitle:** `Dónde nace el crecimiento continuo de las plantas y cómo se especializan el parénquima, colénquima, esclerénquima, epidermis y peridermis.`
- **Objectives (3):**
  1. Distinguir los meristemos apicales, intercalares y laterales (cámbium vascular y felógeno) según su ubicación y tipo de crecimiento (primario vs. secundario).
  2. Comparar la estructura y función del parénquima, colénquima y esclerénquima en órganos herbáceos y leñosos.
  3. Analizar el papel protector de la epidermis (cutícula, tricomas) y de la peridermis (súber) frente a desecación, radiación y patógenos.
- **Field Hook (Guatemala):** En los cafetales de Alta Verapaz y Huehuetenango, la poda de recepa activa yemas axilares con meristemos durmientes que renuevan toda la planta; en la Costa Sur, los meristemos intercalares en la base de los entrenudos de caña de azúcar permiten que un tallo encamado vuelva a erguirse, mientras la peridermis suberizada de la papa en San Marcos protege el tubérculo tras la cosecha.
- **Key Terms (4):**
  1. `Meristemo Apical`: Tejido embrionario en los extremos de tallos y raíces (protodermis, meristemo fundamental, procámbium) responsable del crecimiento primario en longitud.
  2. `Meristemos Laterales (Cámbium Vascular y Felógeno)`: Cilindros meristemáticos secundarios que generan crecimiento en grosor; el cámbium produce xilema y floema secundarios y el felógeno genera la peridermis.
  3. `Parénquima`: Tejido fundamental vivo de paredes primarias delgadas y totipotente; cumple fotosíntesis (clorénquima), almacenamiento (amiloplastos), aireación (aerénquima) y cicatrización (callo).
  4. `Colénquima y Esclerénquima`: Tejidos de sostén complementarios; el colénquima es vivo y flexible (pared primaria engrosada en celulosa/pectina), mientras el esclerénquima muere en madurez y es rígido (pared secundaria lignificada: fibras y esclereidas).
- **Sections (3, with ≥1 `highlight`):**
  1. *Meristemos: motores de crecimiento indeterminado* (apicales: brote y raíz; intercalares en gramíneas/caña/maíz que explican por qué el pasto rebrota al cortarlo; laterales: cámbium vascular y felógeno). **Highlight:** El crecimiento indeterminado gracias a los meristemos permite podar, recepar, injertar y propagar plantas por esquejes, algo imposible en los animales superiores.
  2. *Sistema fundamental: parénquima, colénquima y esclerénquima* (tipos de parénquima: clorénquima, reserva, aerénquima en arroz/humedales, acuífero; colénquima angular/laminar en pecíolos de apio y brotes; esclerénquima: fibras en henequén/maguey y esclereidas en hueso de durazno/pera).
  3. *Sistema dérmico: epidermis primaria y peridermis secundaria* (células epidérmicas sin cloroplastos excepto oclusivas, cutícula de cutina y ceras epicuticulares, tricomas glandulares y no glandulares como defensa en tomate y frijol; reemplazo por peridermis: súber externo impermeable, felógeno y felodermis interna).
- **Reference Table:** `Clasificación comparativa de tejidos fundamentales y dérmicos`
  - Headers: `['Tejido', 'Estado en madurez', 'Tipo de pared', 'Función y ejemplo agrícola']`
  - Rows (5): `Parénquima`, `Colénquima`, `Esclerénquima (fibras y esclereidas)`, `Epidermis`, `Peridermis (súber/felógeno/felodermis)`.
- **Formulas (3):**
  1. `Tasa absoluta de elongación meristemática (TAE)`: `TAE = (L₂ − L₁) / (t₂ − t₁)` — mide el ritmo de crecimiento primario en `cm/día` o `mm/día`.
  2. `Proliferación celular mitótica`: `N(t) = N₀ · 2^(t / g)` — estima células generadas tras un tiempo `t` con duración de ciclo celular `g`.
  3. `Pérdida de peso por falta de suberización`: `ΔM_ahorrada = M_lote · (%Pérdida_sin_curar − %Pérdida_curada) / 100`.
- **Pre-Verified Worked Examples (3):**
  1. *Básico:* Un brote de café recepado (meristemo apical activo) mide `L₁ = 4.5 cm` a los `15 días` y `L₂ = 28.5 cm` a los `45 días`. Calcula su tasa absoluta de elongación (`TAE`).
     - `ΔL = 28.5 − 4.5 = 24.0 cm`; `Δt = 45 − 15 = 30 días`.
     - `TAE = 24.0 / 30 = 0.80 cm/día` (`8.0 mm/día`). **Answer:** `0.80 cm/día (8.0 mm/día)`.
  2. *Intermedio:* En el meristemo apical radicular de frijol, `N₀ = 250` células inician divisiones sincrónicas con ciclo mitótico `g = 12 h`. ¿Cuántas células hijas existirán tras `t = 48 h`?
     - Número de generaciones: `t / g = 48 / 12 = 4`.
     - `N(48) = 250 × 2⁴ = 250 × 16 = 4,000 células`. **Answer:** `4,000 células`.
  3. *Aplicado al Campo:* En San Marcos se almacenan dos lotes de `500 kg` de papa (*Solanum tuberosum*). El lote A (sin curado de peridermis) pierde `8.5 %` de peso en 30 días; el lote B (curado 12 días a 16 °C y 88 % HR para activar el felógeno y formar súber de herida) pierde solo `2.0 %`. ¿Cuántos kg de peso comercial salva la suberización?
     - Pérdida lote A: `500 × 0.085 = 42.5 kg`.
     - Pérdida lote B: `500 × 0.020 = 10.0 kg`.
     - Ahorro neto: `42.5 − 10.0 = 32.5 kg` (`6.5 %` del lote). **Answer:** `32.5 kg salvados por cada 500 kg almacenados`.
- **Common Mistakes (2):**
  1. Confundir colénquima con esclerénquima por ser ambos tejidos de sostén → el colénquima tiene células vivas con pared primaria flexible para órganos en crecimiento (hilos del apio); el esclerénquima tiene células muertas con pared secundaria lignificada y rígida.
  2. Pensar que el felógeno produce xilema y floema → el felógeno produce únicamente peridermis (súber hacia afuera, felodermis hacia adentro); el que produce xilema y floema secundarios es el cámbium vascular.
- **Agronomy Connection:** Fundamenta la identificación tisular y el manejo de podas, cicatrización y viveros en `Botánica Sistemática`, `Propagación de Plantas` y `Producción Agrícola I (Flores y Frutos)`.
- **Practice Checks (`correctIndex`):** `ana-m2-c1` → `3` (meristemos intercalares en gramíneas/caña de azúcar); `ana-m2-c2` → `1` (colénquima vivo flexible vs. esclerénquima muerto lignificado).

---

### Módulo 3 (`ana-m3` · `'Fundamentos'` · `22 min` · `#1b5e6b`) — **ALIGNED WITH M4 DIAGRAM `plant_vascular_tissues`**
- **Title:** `Tejidos Vasculares Complejos: Xilema, Floema y Cámbium Vascular`
- **Subtitle:** `La red hidráulica y energética de la planta: transporte de agua por cohesión-tensión, traslocación de fotoasimilados por flujo de presión y crecimiento secundario.`
- **Objectives (3):**
  1. Describir los tipos celulares del xilema (traqueidas, elementos de vaso, fibras y parénquima) y el mecanismo físico de cohesión-tensión.
  2. Explicar la estructura funcional del floema (elementos de tubo criboso, células acompañantes) y la hipótesis del flujo de presión de Münch.
  3. Aplicar la ley de Hagen-Poiseuille y la polaridad del cámbium vascular para evaluar vulnerabilidad a cavitación, anillado y taponamientos vasculares.
- **Field Hook (Guatemala):** En huertos de aguacate Hass de Sacatepéquez y cafetales de Antigua, un corte anular profundo que retira la corteza (floema) bloquea el envío de azúcares a las raíces y mata el árbol lentamente aunque el follaje luzca verde semanas; en cambio, si una embolia o patógeno obstruye los vasos del xilema, la planta se marchita en cuestión de horas bajo el sol del mediodía.
- **Key Terms (4):**
  1. `Xilema (Traqueidas y Elementos de Vaso)`: Tejido conductor complejo cuyas células conductoras mueren en madurez, con paredes secundarias lignificadas; transporta agua y sales minerales en sentido ascendente (raíz → hoja).
  2. `Floema (Tubos Cribosos y Células Acompañantes)`: Tejido conductor vivo cuyas células cribosas anucleadas, asistidas por células acompañantes nucleadas, traslocan sacarosa, aminoácidos y señales hormonales entre fuentes y sumideros.
  3. `Teoría de Cohesión-Tensión`: Mecanismo pasivo que impulsa el ascenso de la savia xilemática gracias a la evaporación foliar (transpiración), los puentes de hidrógeno del agua (cohesión) y su adhesión a las paredes lignificadas.
  4. `Hipótesis del Flujo de Presión (Münch)`: Mecanismo por el cual la carga activa de sacarosa en hojas (fuente) atrae agua por ósmosis desde el xilema, eleva la turgencia y empuja el flujo másico por el floema hacia frutos y raíces (sumideros).
- **Sections (3, with ≥1 `highlight`):**
  1. *Xilema: ingeniería hidráulica bajo tensión negativa* (traqueidas alargadas con punteaduras areoladas en gimnospermas y angiospermas; elementos de vaso más anchos con placas de perforación en angiospermas; fibras xilemáticas y parénquima axial/radial; compromiso eficiencia vs. seguridad hidráulica/cavitación).
  2. *Floema: autopista viva bidireccional de fotoasimilados* (elementos de tubo criboso, placas cribosas con poros, taponamiento defensivo con calosa ante heridas o insectos chupadores, rol metabólico de las células acompañantes, dirección fuente → sumidero). **Highlight:** El xilema opera bajo PRESIÓN NEGATIVA (tensión) en células muertas lignificadas; el floema opera bajo PRESIÓN POSITIVA (turgencia) en células vivas.
  3. *El cámbium vascular: eje del crecimiento secundario y la cicatrización* (células iniciales fusiformes y radiales; división periclinal generando **xilema secundario hacia el interior** y **floema secundario hacia el exterior**; por qué el floema es superficial y vulnerable al daño de machetes, roedores y anillado).
- **Reference Table:** `Comparación anatómica y funcional entre Xilema y Floema`
  - Headers: `['Criterio', 'Xilema', 'Floema', 'Implicación agronómica']`
  - Rows (6): `Células conductoras`, `Estado celular funcional`, `Composición de la pared`, `Dirección y presión de flujo`, `Sustancias transportadas`, `Posición respecto al cámbium vascular`.
- **Formulas (3):**
  1. `Ley de Hagen-Poiseuille (conductividad hidráulica del xilema)`: `Q = (π · r⁴ · ΔP) / (8 · η · L)` — el caudal (`Q`) escala con la **cuarta potencia del radio** (`r⁴`) del vaso o traqueida.
  2. `Relación de conductividad entre dos conductos`: `Q₂ / Q₁ = (r₂ / r₁)⁴` — permite cuantificar el impacto de diámetros vasculares o de obstrucciones parciales.
  3. `Flujo másico de fotoasimilados en floema`: `J_m = v · C · A_f` — velocidad (`v`, cm/h) × concentración de sacarosa (`C`, g/cm³) × área efectiva de tubos cribosos (`A_f`, cm²).
- **Pre-Verified Worked Examples (3):**
  1. *Básico:* Compara la conductividad hidráulica relativa entre una traqueida de pino/ciprés (`r₁ = 15 µm`) y un elemento de vaso de aguacate (`r₂ = 60 µm`) bajo igual gradiente de presión y viscosidad.
     - Relación de radios: `r₂ / r₁ = 60 / 15 = 4`.
     - `Q₂ / Q₁ = 4⁴ = 256`. **Answer:** `El elemento de vaso conduce 256 veces más caudal que la traqueida`.
  2. *Intermedio:* Si el depósito de gomas/tilosis reduce en apenas `20 %` el radio interno efectivo de un vaso xilemático (`r₂ = 0.80 · r₁`), ¿qué porcentaje de su capacidad hidráulica pierde?
     - `Q₂ / Q₁ = (0.80)⁴ = 0.4096` (`40.96 %` remanente).
     - Pérdida de conductividad: `(1 − 0.4096) × 100 = 59.04 %`. **Answer:** `Pierde 59.04 % de su conductividad hidráulica (conserva solo 40.96 %)`.
  3. *Aplicado al Campo:* En un racimo de tomate en llenado, el pedúnculo tiene área efectiva de tubos cribosos `A_f = 0.025 cm²`, velocidad de savia floemática `v = 60 cm/h` y concentración de sacarosa `C = 0.15 g/cm³`. Calcula el flujo másico horario y el aporte diario en `24 h`.
     - `J_m = 60 × 0.15 × 0.025 = 0.225 g/h`.
     - En 24 h: `0.225 × 24 = 5.40 g de sacarosa/día`. **Answer:** `0.225 g/h (5.40 g de sacarosa diarios hacia el racimo)`.
- **Common Mistakes (2):**
  1. Afirmar que el floema solo transporta hacia abajo (de hojas a raíces) → el floema es BIDIRECCIONAL según el gradiente fuente–sumidero: también sube azúcares desde hojas bajas hacia frutos superiores o desde raíces/tubérculos de reserva hacia brotes nuevos en primavera.
  2. Creer que el xilema produce su flujo bombeando activamente agua con gasto de ATP → el ascenso xilemático es un proceso pasivo impulsado por la energía solar que evapora agua en las hojas (cohesión-tensión).
- **Agronomy Connection:** Es la columna vertebral anatómica de `Fisiología Vegetal`, `Fitopatología I`, `Propagación de Plantas` y `Sistemas de Riego y Drenajes`.
- **Practice Checks (`correctIndex`):** `ana-m3-c1` → `1` (cámbium vascular produce xilema secundario hacia adentro y floema secundario hacia afuera); `ana-m3-c2` → `0` (cálculo con `Q₂/Q₁ = (r₂/r₁)⁴` al duplicar el radio → 16 veces).

---

### Módulo 4 (`ana-m4` · `'Intermedio'` · `21 min` · `#7a5228`)
- **Title:** `Morfología y Anatomía de la Raíz y el Tallo`
- **Subtitle:** `Zonas radicales, filtro selectivo de la banda de Caspari, origen de raíces laterales y arquitectura primaria y secundaria del tallo.`
- **Objectives (3):**
  1. Identificar las zonas longitudinales y tejidos concéntricos de la raíz primaria, destacando la función selectiva de la endodermis y el origen endógeno de las raíces laterales.
  2. Describir la organización externa (nudos, entrenudos, yemas) e interna (primaria y secundaria: albura, duramen, anillos y lenticelas) del tallo.
  3. Cuantificar la relación raíz/brote (`R/S`), la superficie de absorción por pelos radicales y el área funcional de albura en cultivos y frutales.
- **Field Hook (Guatemala):** En suelos volcánicos con pie de arado en Chimaltenango o arcillas pesadas en Escuintla, la caliptra lubricada con mucigel y la zona pilífera deciden cuánta agua y fósforo logra explorar una planta de papa, frijol o café; al mismo tiempo, la banda de Caspari actúa como aduana biológica impidiendo que sales tóxicas entren sin control al xilema.
- **Key Terms (4):**
  1. `Caliptra (Cofia)`: Capuchón de células parenquimáticas que protege el meristemo apical de la raíz, secreta mucigel lubricante y percibe la gravedad mediante estatolitos (gravitropismo positivo).
  2. `Banda de Caspari (Endodermis)`: Banda impregnada de suberina y lignina en las paredes radiales y transversales de la endodermis que bloquea la vía apoplástica y obliga al paso selectivo por membrana plasmática.
  3. `Periciclo`: Capa de células parenquimáticas meristemáticas inmediatamente interna a la endodermis donde se originan endógenamente las raíces laterales y parte del cámbium vascular.
  4. `Estructura Secundaria del Tallo (Albura, Duramen y Lenticelas)`: Crecimiento en grosor donde la albura externa (xilema activo) conduce agua, el duramen central lignificado/resinoso aporta rigidez y las lenticelas en la peridermis permiten el intercambio de O₂.
- **Sections (3, with ≥1 `highlight`):**
  1. *Arquitectura longitudinal y radial de la raíz* (zonas: caliptra, división meristemática, elongación y diferenciación/pelos radicales unicelulares efímeros; capas radiales: rizodermis, córtex con espacios aéreos, endodermis con banda de Caspari, periciclo y cilindro vascular/estela). **Highlight:** Los pelos radicales son prolongaciones unicelulares de vida corta (días a semanas): dañarlos al trasplantar a raíz desnuda o compactar el suelo derrumba instantáneamente la absorción de agua y fósforo.
  2. *Morfología externa e interna del tallo y modificaciones agronómicas* (nudos, entrenudos, yema apical con dominancia apical y yemas axilares; tallos modificados de alto valor en Guatemala: tubérculo en papa, rizoma en jengibre/cardamomo, estolón en fresa, bulbo en cebolla).
  3. *Crecimiento secundario del tallo: anillos, albura, duramen y corteza* (madera temprana de vasos amplios en época lluviosa vs. madera tardía más densa en época seca; albura conductora vs. duramen estructural; lenticelas para aireación de tejidos vivos internos).
- **Reference Table:** `Zonas longitudinales y capas radiales clave de la raíz primaria`
  - Headers: `['Estructura / Zona', 'Ubicación', 'Rasgo anatómico clave', 'Función agronómica']`
  - Rows (6): `Caliptra (cofia)`, `Zona meristemática y elongación`, `Zona pilífera (pelos radicales)`, `Córtex parenquimático`, `Endodermis (banda de Caspari)`, `Periciclo y cilindro vascular`.
- **Formulas (3):**
  1. `Relación Raíz / Brote (R/S)`: `R/S = Masa seca radicular (g) / Masa seca aérea (g)` — indicador de equilibrio hidráulico y calidad de pilones de vivero.
  2. `Área total de absorción en un segmento radicular`: `A_total = 2π · R · h + (n_pelos · 2π · r_p · L_p)` — suma del cilindro radicular base más el área lateral de sus pelos radicales.
  3. `Área transversal de albura funcional`: `A_albura = π · (R² − r_dur²)` — diferencia entre el área leñosa total (`R`) y el núcleo de duramen inactivo (`r_dur`).
- **Pre-Verified Worked Examples (3):**
  1. *Básico:* Dos lotes de pilones de tomate en vivero arrojan: Lote 1 (`0.84 g` masa seca raíz / `2.40 g` masa seca aérea) y Lote 2 (`0.45 g` raíz / `3.00 g` aérea). Calcula `R/S` de ambos e indica cuál resistirá mejor el trasplante.
     - Lote 1: `R/S = 0.84 / 2.40 = 0.35`.
     - Lote 2: `R/S = 0.45 / 3.00 = 0.15` (pilón etiolado con poca raíz para sostener su follaje). **Answer:** `Lote 1 (R/S = 0.35) es superior al Lote 2 (R/S = 0.15) para un trasplante exitoso`.
  2. *Intermedio:* Un segmento de `h = 10 mm` (`1 cm`) de raíz joven de frijol tiene radio `R = 0.5 mm` y `1,200` pelos radicales cilíndricos de radio `r_p = 0.008 mm` y longitud `L_p = 1.0 mm`. Calcula el área lisa, el área de los pelos y el factor de multiplicación.
     - `A_base = 2π × 0.5 × 10 = 10π ≈ 31.42 mm²`.
     - Cada pelo: `2π × 0.008 × 1.0 = 0.016π ≈ 0.05027 mm²` → `1,200` pelos = `19.2π ≈ 60.32 mm²`.
     - `A_total = 29.2π ≈ 91.73 mm²`. Factor: `29.2π / 10π = 2.92×`. **Answer:** `A_total ≈ 91.73 mm² (los pelos multiplican el área absorbente por 2.92 veces)`.
  3. *Aplicado al Campo:* El tronco de un frutal maderable/aguacate tiene radio xilemático total `R = 12.0 cm` y duramen central de radio `r_dur = 7.0 cm`. Calcula el área de albura conductora activa y su porcentaje del cilindro leñoso.
     - `A_albura = π × (12² − 7²) = π × (144 − 49) = 95π ≈ 298.45 cm²`.
     - `A_total = π × 12² = 144π ≈ 452.39 cm²`.
     - Porcentaje funcional: `(95 / 144) × 100 = 65.97 %`. **Answer:** `298.45 cm² de albura activa (65.97 % de la sección leñosa)`.
- **Common Mistakes (2):**
  1. Creer que la papa (*Solanum tuberosum*) es una raíz reservante → la papa es un TALLO subterráneo modificado (tubérculo) porque posee nudos y yemas axilares ("ojos"), a diferencia del camote o yuca que sí son raíces reservantes.
  2. Suponer que las raíces laterales brotan de la epidermis como los pelos radicales → los pelos son unicelulares epidérmicos; las raíces laterales son órganos multicelulares que nacen profundamente en el PERICICLO.
- **Agronomy Connection:** Conecta directamente con `Edafología I`, `Conservación de Suelos y Agua`, `Fertilidad de Suelos y Nutrición Vegetal` y `Sistemas de Riego y Drenajes`.
- **Practice Checks (`correctIndex`):** `ana-m4-c1` → `2` (función de la banda de Caspari en la endodermis); `ana-m4-c2` → `3` (origen endógeno de raíces laterales en el periciclo).

---

### Módulo 5 (`ana-m5` · `'Aplicado'` · `22 min` · `#3d6b24`) — **ALIGNED WITH M4 DIAGRAM `monocot_dicot_anatomy`**
- **Title:** `Anatomía Comparada: Monocotiledóneas vs. Dicotiledóneas`
- **Subtitle:** `Raíz fasciculada frente a pivotante, atactostela frente a eustela, venación foliar y sus consecuencias directas en labranza, herbicidas e injertos.`
- **Objectives (3):**
  1. Contrastar integralmente la anatomía de semilla, raíz, tallo, haces vasculares, hoja y flor entre monocotiledóneas y dicotiledóneas.
  2. Explicar por qué la presencia o ausencia de cámbium vascular define el crecimiento secundario y la viabilidad de injertos en especies agrícolas.
  3. Traducir las diferencias anatómicas en decisiones prácticas de aporque, profundidad de riego, muestreo de suelo y control selectivo de malezas.
- **Field Hook (Guatemala):** En el sistema tradicional de milpa del Altiplano y Oriente conviven el maíz (*Zea mays*, monocotiledónea) y el frijol (*Phaseolus vulgaris*, dicotiledónea): su anatomía explica por qué el maíz necesita aporque para anclar raíces adventicias y nunca puede injertarse, mientras el café y el aguacate (dicotiledóneas con cámbium) se injertan en vivero y los herbicidas auxínicos eliminan malezas de hoja ancha sin dañar el maíz.
- **Key Terms (4):**
  1. `Atactostela`: Disposición anatómica típica de tallos de monocotiledóneas donde numerosos haces vasculares cerrados se distribuyen dispersos en todo el parénquima fundamental.
  2. `Eustela`: Disposición típica de tallos de dicotiledóneas (eudicotiledóneas y magnólidas leñosas) donde los haces vasculares abiertos forman un anillo concéntrico alrededor de la médula.
  3. `Sistema Radicular Fasciculado vs. Pivotante`: Raíces fibrosas adventicias superficiales sin eje dominante (monocotiledóneas) frente a una raíz primaria profunda dominante con ramificaciones laterales (dicotiledóneas).
  4. `Haces Vasculares Cerrados vs. Abiertos`: Haces sin cámbium fascicular incapaces de crecimiento secundario (monocotiledóneas) frente a haces con cámbium vascular entre xilema y floema (dicotiledóneas).
- **Sections (3, with ≥1 `highlight`):**
  1. *Contraste anatómico en raíz y tallo (estela, médula y cámbium)* (raíz poliarca con médula central en monocot vs. estrella xilemática sin médula amplia en dicot; tallo con atactostela de haces cerrados vs. eustela de haces abiertos; nota académica sobre eudicotiledóneas y magnólidas como el aguacate *Persea americana*).
  2. *Hojas, flores y semillas: claves rápidas de diagnóstico en campo* (1 vs. 2 cotiledones; venación paralela con vaina foliar vs. venación reticulada con pecíolo; piezas florales múltiplos de 3 vs. de 4 o 5; estomas halteriformes en gramíneas vs. reniformes en dicotiledóneas).
  3. *Implicaciones agronómicas directas: injertos, herbicidas, labranza y riego* (imposibilidad de injertar monocotiledóneas por falta de cámbium; selectividad de herbicidas auxínicos como 2,4-D sobre dicotiledóneas y graminicidas sobre monocotiledóneas; profundidad de muestreo edáfico, colocación de fertilizante y frecuencia de riego). **Highlight:** Sin anillo continuo de cámbium vascular (eustela) no hay cicatrización cambial: por eso aguacate, café y cítricos se injertan con éxito, mientras banano, maíz, caña y palma se propagan por hijuelos, estacas o semilla.
- **Reference Table:** `Diagnóstico anatómico y morfológico comparado: Monocotiledóneas vs. Dicotiledóneas`
  - Headers: `['Carácter', 'Monocotiledóneas (maíz, caña, banano)', 'Dicotiledóneas (café, frijol, aguacate, tomate)', 'Decisión en campo']`
  - Rows (6): `Cotiledones`, `Sistema radicular`, `Estela del tallo`, `Cámbium vascular`, `Venación foliar y flor`, `Injertos y herbicidas`.
- **Formulas (3):**
  1. `Densidad de haces vasculares en tallo`: `D_hv = N_haces / A_tallo` (`haces/mm²`) — mayor densidad periférica en maíz y caña otorga mayor resistencia al acame por viento.
  2. `Porcentaje de área vascular transversal`: `%A_vasc = [(N_haces · A_haz) / A_tallo] × 100`.
  3. `Lámina neta de riego según profundidad radicular`: `Ln = ADT · Z_r · f` — donde `Z_r` difiere marcadamente entre raíces fasciculadas someras y pivotantes profundas.
- **Pre-Verified Worked Examples (3):**
  1. *Básico:* En un lote de maíz en Jutiapa aparecen dos malezas: Especie A (hojas angostas con venas paralelas, raíz fibrosa, haces dispersos) y Especie B (hojas anchas con venas reticuladas, raíz pivotante, haces en anillo con cámbium). Clasifica ambas y define qué estrategia herbicida selectiva protege al maíz.
     - Especie A: Monocotiledónea (comparte anatomía con el maíz → un graminicida dañaría el maíz; requiere manejo cultural/preemergente específico).
     - Especie B: Dicotiledónea (hoja ancha → controlable selectivamente en postemergencia dentro del maíz con herbicida para hoja ancha). **Answer:** `A = Monocotiledónea; B = Dicotiledónea (controlable selectivamente en maíz)`.
  2. *Intermedio:* Un tallo de maíz de diámetro `D = 24 mm` (`r = 12 mm`) presenta `360` haces vasculares cerrados con área promedio `A_haz = 0.085 mm²` cada uno. Calcula `D_hv` y el porcentaje de área vascular del tallo.
     - `A_tallo = π · (12)² = 144π ≈ 452.39 mm²`.
     - `D_hv = 360 / 452.39 = 0.796 ≈ 0.80 haces/mm²`.
     - `A_vasc = 360 × 0.085 = 30.60 mm²`; `%A_vasc = (30.60 / 452.39) × 100 = 6.76 %`. **Answer:** `D_hv ≈ 0.80 haces/mm²; área vascular = 30.60 mm² (6.76 % del tallo)`.
  3. *Aplicado al Campo:* En un suelo franco (`ADT = 140 mm/m`, agotamiento permitido `f = 0.45`) se comparan cebolla/maíz (raíz fasciculada, `Z_r = 0.30 m`) frente a tomate/café adulto (raíz pivotante, `Z_r = 0.60 m`). Calcula la lámina neta (`Ln`) de cada uno.
     - Monocotiledónea (`Z_r = 0.30 m`): `Ln = 140 × 0.30 × 0.45 = 18.9 mm`.
     - Dicotiledónea (`Z_r = 0.60 m`): `Ln = 140 × 0.60 × 0.45 = 37.8 mm` (el doble de lámina aprovechable; la monocotiledónea requiere riegos más cortos y frecuentes). **Answer:** `Ln = 18.9 mm (monocotiledónea) vs. 37.8 mm (dicotiledónea)`.
- **Common Mistakes (2):**
  1. Creer que las palmeras (palma de aceite, coco) tienen crecimiento secundario verdadero por ser gruesas y altas → las palmeras son monocotiledóneas sin cámbium vascular; engrosan por meristemo de engrosamiento primario y carecen de anillos de madera.
  2. Pensar que el banano tiene un tallo leñoso verdadero → el "tronco" del banano es un PSEUDOTALLO formado por vainas foliares superpuestas; su tallo verdadero es un cormo subterráneo.
- **Agronomy Connection:** Guía directamente la taxonomía y el manejo diferencial en `Botánica Sistemática`, `Manejo de Malezas`, `Cultivos Extensivos (Caña, Hule, Palma y Banano)` y `Mecanización Agrícola`.
- **Practice Checks (`correctIndex`):** `ana-m5-c1` → `0` (atactostela de haces cerrados sin cámbium explica por qué no se injertan monocotiledóneas); `ana-m5-c2` → `3` (diferencia anatómica en raíz primaria y estela/médula entre monocot y dicot).

---

### Módulo 6 (`ana-m6` · `'Avanzado'` · `23 min` · `#1d6b4f`)
- **Title:** `Anatomía Foliar, Estomas y Eco-Fisiología Estructural C3, C4 y CAM`
- **Subtitle:** `Arquitectura de la lámina foliar, dinámica estomática, mesófilo fotosintético y adaptaciones anatómicas Kranz y suculentas al clima de Guatemala.`
- **Objectives (3):**
  1. Describir la anatomía transversal de la hoja (epidermis, cutícula, complejo estomático, mesófilo en empalizada/esponjoso y nervaduras).
  2. Calcular e interpretar la densidad estomática (`DE`), el índice estomático (`IE`) y el área foliar específica (`AFE`) en hojas de sol y sombra.
  3. Contrastar la anatomía foliar C3, la anatomía Kranz (C4) y el parénquima suculento (CAM) relacionándolas con las zonas agroclimáticas de Guatemala.
- **Field Hook (Guatemala):** En la Costa Sur (Escuintla y Suchitepéquez, >34 °C) la caña de azúcar y el maíz maximizan biomasa a pleno sol gracias a su anatomía Kranz (C4); en cambio, el café (C3) en Antigua o Cobán necesita sombra regulada para reducir el cierre estomático y la fotorrespiración, y la piña o pitahaya (CAM) prosperan en zonas secas abriendo estomas únicamente de noche.
- **Key Terms (4):**
  1. `Estoma (Células Oclusivas y Ostíolo)`: Poro regulable de la epidermis formado por dos células oclusivas con cloroplastos que controlan la entrada de CO₂ y la salida de vapor de agua mediante cambios de turgencia (`K⁺` y agua).
  2. `Mesófilo (Empalizada y Esponjoso)`: Parénquima fotosintético interno de la hoja C3; el de empalizada (haz superior) capta luz densamente y el esponjoso (envés) facilita la difusión de CO₂ hacia los estomas.
  3. `Anatomía Kranz (C4)`: Disposición en "corona" de células grandes de la vaina del haz ricas en cloroplastos rodeadas concéntricamente por mesófilo; concentra CO₂ alrededor de la RuBisCO y elimina casi toda fotorrespiración.
  4. `Anatomía Foliar Suculenta (CAM)`: Mesófilo grueso con grandes vacuolas que acumulan ácido málico durante la noche (estomas abiertos) y liberan CO₂ de día con estomas cerrados, logrando máxima eficiencia hídrica.
- **Sections (3, with ≥1 `highlight`):**
  1. *Arquitectura laminar y dinámica del aparato estomático* (cutícula cerosa, epidermis adaxial/abaxial, hojas hipoestomáticas como café/aguacate vs. anfiestomáticas como maíz/tomate; mecanismo de apertura por bomba `H⁺-ATPasa`, influjo de `K⁺` y turgencia vs. cierre por ácido abscísico ABA; células buliformes en hojas de maíz que enrollan la lámina ante sequía). **Highlight:** Como la mayoría de frutales y hortalizas dicotiledóneas son hipoestomáticas (estomas concentrados en el envés), aplicar fertilizantes foliares o fungicidas en horas frescas mojando bien el ENVÉS multiplica la absorción y evita quemaduras.
  2. *Hojas de sol vs. hojas de sombra y plasticidad anatómica* (hojas de sol: cutícula más gruesa, doble estrato de mesófilo en empalizada, mayor densidad estomática, menor AFE; hojas de sombra: lámina más amplia y delgada, mayor AFE para interceptar luz difusa).
  3. *Anatomía comparada C3, C4 (Kranz) y CAM en cultivos de Guatemala* (separación espacial en C4: PEP carboxilasa en mesófilo → ciclo de Calvin en vaina vascular; separación temporal en CAM: fijación nocturna; implicaciones en estrés térmico, sombra en cafetales y uso eficiente del agua).
- **Reference Table:** `Anatomía foliar y eco-fisiología comparada: C3 vs. C4 vs. CAM`
  - Headers: `['Rasgo anatómico / funcional', 'Plantas C3 (café, frijol, tomate, papa)', 'Plantas C4 (maíz, caña, sorgo)', 'Plantas CAM (piña, pitahaya, agave)']`
  - Rows (5): `Mesófilo y vaina del haz`, `Horarios de apertura estomática`, `Temperatura óptima y fotorrespiración`, `Uso de agua (g H₂O / g MS)`, `Manejo agronómico en Guatemala`.
- **Formulas (3):**
  1. `Densidad Estomática (DE)`: `DE = N_estomas / A_campo` (`estomas/mm²`), con `A_campo = π · r²` en microscopía de campo circular.
  2. `Índice Estomático (IE)`: `IE (%) = [E / (E + C)] × 100` — relaciona estomas (`E`) frente a células epidérmicas típicas (`C`); es independiente del grado de expansión foliar.
  3. `Área Foliar Específica (AFE)`: `AFE = Área foliar (cm²) / Masa seca foliar (g)` — cuantifica el grosor anatómico y la adaptación lumínica de la hoja.
- **Pre-Verified Worked Examples (3):**
  1. *Básico:* Al observar una impronta con barniz transparente del envés de café (*Coffea arabica*) a 400× (diámetro de campo `d = 0.45 mm`, `r = 0.225 mm`), se cuentan `35` estomas. Calcula la densidad estomática (`DE`).
     - `A_campo = π × (0.225)² = 0.050625·π ≈ 0.1590 mm²`.
     - `DE = 35 / 0.159043 ≈ 220.1 ≈ 220 estomas/mm²`. **Answer:** `≈ 220 estomas/mm²`.
  2. *Intermedio:* En un campo microscópico de hoja de tomate se cuentan `E = 24` estomas y `C = 136` células epidérmicas típicas. Calcula el índice estomático (`IE`) y explica su ventaja sobre `DE`.
     - `IE = [24 / (24 + 136)] × 100 = (24 / 160) × 100 = 15.0 %`.
     - Ventaja: si el riego expande las células, `DE` disminuye artificialmente, mientras `IE` refleja la proporción real de diferenciación estomática. **Answer:** `IE = 15.0 %`.
  3. *Aplicado al Campo:* En Sacatepéquez se evalúan 10 hojas de café bajo sombra regulada (`480 cm²`, `2.40 g` masa seca) frente a 10 hojas a pleno sol (`360 cm²`, `3.00 g` masa seca). Calcula `AFE` de ambos lotes y su interpretación anatómica.
     - `AFE_sombra = 480 / 2.40 = 200.0 cm²/g` (hojas delgadas y amplias para maximizar intercepción lumínica).
     - `AFE_sol = 360 / 3.00 = 120.0 cm²/g` (hojas más gruesas con empalizada estratificada y cutícula más densa). **Answer:** `AFE_sombra = 200 cm²/g vs. AFE_sol = 120 cm²/g`.
- **Common Mistakes (2):**
  1. Creer que los estomas se abren cuando las células oclusivas pierden agua → ocurre exactamente lo contrario: la entrada de `K⁺` y agua aumenta la turgencia y ABRE el ostíolo; la pérdida de turgencia lo CIERRA.
  2. Pensar que las plantas C4 abren sus estomas de noche como las CAM → las C4 abren sus estomas de DÍA y separan la fijación ESPACIALMENTE (mesófilo vs. vaina Kranz); las que separan TEMPORALMENTE (noche vs. día) son las CAM.
- **Agronomy Connection:** Es la base estructural de `Fisiología Vegetal`, `Climatología y Zonas de Vida`, `Cultivos Agroforestales (Café, Cacao y Cardamomo)` y `Tecnología de Producción Agrícola (Agricultura de Precisión)`.
- **Practice Checks (`correctIndex`):** `ana-m6-c1` → `1` (anatomía Kranz y separación espacial C4 en maíz/caña); `ana-m6-c2` → `2` (cálculo de índice estomático `IE = [E/(E+C)]×100`).

---

### Módulo 7 (`ana-m7` · `'Profundización'` · `22 min` · `#8f4426`)
- **Title:** `Morfología Reproductiva: Flor, Fruto y Semilla`
- **Subtitle:** `Verticilos florales, doble fecundación, arquitectura del pericarpio en frutos agrícolas y anatomía de la germinación epígea e hipógea.`
- **Objectives (3):**
  1. Identificar los cuatro verticilos florales, la posición del ovario, los tipos de polinización y el mecanismo exclusivo de doble fecundación en angiospermas.
  2. Clasificar los frutos agrícolas clave de Guatemala según su origen floral y la anatomía de su pericarpio (epicarpio, mesocarpio y endocarpio).
  3. Diferenciar las estructuras de la semilla y los patrones de germinación epígea e hipógea para ajustar profundidad de siembra y evaluar calidad de semilla.
- **Field Hook (Guatemala):** En Guatemala casi todo el ingreso agrícola nace de órganos reproductivos: el cuajado del tomate (baya) depende de la viabilidad del polen en flores perfectas, el café es una drupa cuyo "pergamino" es el endocarpio lignificado, el grano de maíz es un fruto seco (cariópside) de germinación hipógea y el frijol es una semilla dicotiledónea de germinación epígea muy sensible a costras del suelo.
- **Key Terms (4):**
  1. `Verticilos Florales (Cáliz, Corola, Androceo y Gineceo)`: Anillos concéntricos de la flor; los externos (sépalos y pétalos) protegen y atraen polinizadores, y los internos (estambres y carpelos/pistilo) forman gametos y semillas.
  2. `Doble Fecundación`: Proceso exclusivo de las angiospermas donde un núcleo espermático fecunda la oosfera formando el embrión (`2n`) y el segundo se une a dos núcleos polares formando el endospermo nutritivo (`3n`).
  3. `Pericarpio (Epicarpio, Mesocarpio y Endocarpio)`: Pared del fruto derivada de la pared del ovario maduro, diferenciada en capa externa (cáscara), capa media (pulpa) y capa interna (membranosa o leñosa).
  4. `Germinación Epígea vs. Hipógea`: En la epígea (frijol, café, cebolla) el hipocótilo se alarga y eleva los cotiledones sobre el suelo; en la hipógea (maíz, arveja, aguacate) el epicótilo emerge mientras los cotiledones permanecen enterrados.
- **Sections (3, with ≥1 `highlight`):**
  1. *Arquitectura floral, sexualidad de cultivos y doble fecundación* (flores completas/perfectas vs. imperfectas; especies monoicas como maíz y cucurbitáceas vs. dioicas/polígamas como papaya; ovario súpero vs. ínfero; tipos de placentación: axial, parietal, central libre; doble fecundación `2n` + `3n`).
  2. *Desarrollo del fruto y clasificación morfológica agrícola* (frutos simples carnosos: baya [tomate, chile, **aguacate = baya monosperma**], drupa [café, durazno, mango], hesperidio [cítricos], pepónide [pepino, sandía]; frutos secos dehiscentes [legumbre en frijol/ejote, cápsula en cardamomo] e indehiscentes [cariópside en maíz/arroz]; agregados [fresa/mora] y múltiples [piña]). **Highlight:** En botánica rigurosa el grano de maíz NO es solo una semilla: es un fruto seco indehiscente (cariópside) con pericarpio fusionado a la testa; y el aguacate es una baya monosperma (su endocarpio es delgado y no pétreo como en una drupa).
  3. *Anatomía de la semilla y emergencia en campo (epígea vs. hipógea)* (testa/cubierta seminal, embrión con radícula, hipocótilo, plúmula/epicótilo y cotiledones; semillas albuminosas con endospermo persistente como maíz/café vs. exalbuminosas con reserva en cotiledones como frijol; por qué la germinación epígea del frijol exige siembra somera y suelo sin costra para no quebrar el gancho hipocotilar).
- **Reference Table:** `Clasificación morfológica de frutos de importancia económica en Guatemala`
  - Headers: `['Tipo de fruto', 'Anatomía del pericarpio', 'Ejemplos en Guatemala', 'Claves de cosecha / beneficio']`
  - Rows (6): `Baya`, `Drupa`, `Hesperidio`, `Legumbre (vaina)`, `Cariópside`, `Fruto agregado y múltiple`.
- **Formulas (3):**
  1. `Porcentaje de cuajado floral`: `%Cuajado = (N_frutos_cuajados / N_flores_totales) × 100` — mide éxito de polinización y estrés térmico en floración.
  2. `Porcentaje de germinación (%G) y semilla ajustada`: `%G = (N_germinadas / N_sembradas) × 100`; `Semillas_reales = Población_meta / (%G / 100)`.
  3. `Porcentaje de pulpa (rendimiento de mesocarpio)`: `%Pulpa = (Masa_mesocarpio / Masa_total_fruto) × 100`.
- **Pre-Verified Worked Examples (3):**
  1. *Básico:* En un muestreo de 10 plantas de tomate bajo invernadero se registran `180` flores abiertas en los tres primeros racimos y a los 14 días cuajan `135` frutos viables. Calcula `%Cuajado`.
     - `%Cuajado = (135 / 180) × 100 = 75.0 %`. **Answer:** `75.0 % de cuajado floral`.
  2. *Intermedio:* Una prueba de germinación en frijol negro (4 repeticiones de 50 semillas = `200` semillas) registra `43, 45, 42 y 46` plántulas normales. Calcula `%G` y cuántas semillas/ha se requieren para lograr `176,000` plantas efectivas/ha.
     - Total germinadas = `43 + 45 + 42 + 46 = 176`; `%G = (176 / 200) × 100 = 88.0 %`.
     - Semillas ajustadas = `176,000 / 0.88 = 200,000 semillas/ha`. **Answer:** `%G = 88.0 %; sembrar 200,000 semillas/ha`.
  3. *Aplicado al Campo:* Un fruto de aguacate Hass (baya monosperma) pesa `220 g`: epicarpio (cáscara) = `26.4 g` y semilla = `39.6 g`. Determina la masa del mesocarpio (pulpa) y los porcentajes de cada componente.
     - Masa mesocarpio = `220 − 26.4 − 39.6 = 154.0 g`.
     - `%Pulpa = (154.0 / 220) × 100 = 70.0 %`; `%Cáscara = (26.4 / 220) × 100 = 12.0 %`; `%Semilla = (39.6 / 220) × 100 = 18.0 %` (suma = `100.0 %`). **Answer:** `154.0 g de pulpa (70.0 %), 12.0 % cáscara y 18.0 % semilla`.
- **Common Mistakes (2):**
  1. Clasificar el aguacate como drupa o el maíz como semilla simple → el aguacate es una baya monosperma (carece de endocarpio pétreo lignificado) y el grano de maíz es una cariópside (fruto seco donde pericarpio y testa están fusionados).
  2. Sembrar semillas de germinación epígea (como frijol) a 7–8 cm en suelo encostrado → al tener que empujar los cotiledones hacia la superficie mediante el hipocótilo, el cuello se rompe y falla la emergencia (en contraste con el maíz, de germinación hipógea protegida por el coleóptilo).
- **Agronomy Connection:** Articula la anatomía reproductiva con `Botánica Sistemática`, `Genética General`, `Fitogenética`, `Producción Agrícola I (Flores y Frutos)` y `Mejoramiento de Plantas y Biotecnología`.
- **Practice Checks (`correctIndex`):** `ana-m7-c1` → `3` (doble fecundación: cigoto `2n` + endospermo `3n`); `ana-m7-c2` → `0` (germinación epígea en frijol vs. hipógea en maíz).

---

### Módulo 8 (`ana-m8` · `'Dominio'` · `24 min` · `#2c4f6b`)
- **Title:** `Anatomía Vegetal Aplicada: Injertos, Histopatología y Poscosecha`
- **Subtitle:** `Alineación cambial y unión vascular en propagación, diagnóstico anatómico de enfermedades vasculares y bases estructurales de la calidad poscosecha.`
- **Objectives (3):**
  1. Explicar las cuatro etapas histológicas del prendimiento de un injerto y calcular metas de producción de vivero según el porcentaje de prendimiento.
  2. Diferenciar al corte anatómico y en campo patologías vasculares (*Ralstonia solanacearum*, *Fusarium oxysporum*, *Xylella fastidiosa*) mediante obstrucción xilemática, tilosis y flujo bacteriano.
  3. Evaluar la influencia del espesor cuticular, la suberización y la lignificación de tejidos en la vida útil y calidad poscosecha de productos guatemaltecos de exportación.
- **Field Hook (Guatemala):** En los viveros tecnificados de café injertado (tipo Reyna: *Coffea arabica* sobre *Coffea canephora* tolerante a nematodos) en la Bocacosta y de aguacate Hass en Sacatepéquez, unir con precisión milimétrica el anillo de cámbium define el éxito comercial; y en campo abierto, un simple corte diagonal de tallo en tomate o papa revela en segundos si el xilema sufre marchitez bacteriana o fúngica.
- **Key Terms (4):**
  1. `Unión Cambial y Tejido de Callo`: Reconexión anatómica entre patrón e injerto en 4 fases: contacto cambial, proliferación de parénquima de callo, diferenciación de nuevo cámbium puente y formación de xilema/floema continuos.
  2. `Tilosis y Taponamiento Vascular`: Protrusiones en forma de globo de células parenquimáticas vecinas hacia el interior de vasos xilemáticos (acompañadas de gomas) que bloquean patógenos pero reducen drásticamente la conductividad hídrica.
  3. `Prueba de Flujo Bacteriano (Signo Vascular)`: Diagnóstico rápido en campo donde un tallo cortado suspendido en agua limpia libera filamentos blanco-lechosos de bacterias y polisacáridos desde el xilema (típico de *Ralstonia solanacearum*).
  4. `Suberización y Lignificación Poscosecha`: Procesos anatómicos post-cosecha; la suberización cura heridas y frena deshidratación en tubérculos (papa), mientras la lignificación excesiva endurece y vuelve fibrosos al ejote francés y al espárrago.
- **Sections (3, with ≥1 `highlight`):**
  1. *Histología del injerto: las 4 fases de reconexión vascular* (injerto de hendidura, enchapado lateral y tipo Reyna en café; compatibilidad botánica entre especies afines; por qué cuando patrón y púa tienen distinto diámetro se debe alinear **un lado exacto** para superponer ambos anillos cambiales; por qué fallan injertos con bolsas de aire o deshidratación del callo).
  2. *Histopatología diagnóstica en campo: leyendo los haces vasculares* (corte longitudinal/transversal de cuello y tallo: oscurecimiento de anillos xilemáticos en *Fusarium oxysporum* [hongo + tilosis, SIN exudado en agua] vs. *Ralstonia solanacearum* [bacteria en xilema, CON hilos lechosos en agua]; *Xylella fastidiosa* transmitida por chicharritas bloqueando vasos xilemáticos; importancia de desinfectar navajas y tijeras para no inocular el sistema vascular). **Highlight:** Si el corte de tallo en tomate muestra xilema oscuro y libera hilos blanco-lechosos en agua limpia, es marchitez bacteriana (*Ralstonia*): ningún fungicida la curará y se debe erradicar la planta y desinfectar herramientas de inmediato.
  3. *Anatomía estructural y calidad poscosecha para exportación* (integridad de cutícula y ceras epicuticulares para frenar transpiración; respiración de lenticelas en frutos y tubérculos; preenfriado rápido en arveja china, ejote francés y brócoli de Chimaltenango para desacelerar la lignificación de paredes celulares y la pérdida de turgencia).
- **Reference Table:** `Guía de diagnóstico anatómico en campo y poscosecha`
  - Headers: `['Caso / Problema', 'Tejido involucrado', 'Evidencia anatómica clave', 'Decisión agronómica']`
  - Rows (5): `Marchitez bacteriana (Ralstonia solanacearum)`, `Marchitez vascular fúngica (Fusarium oxysporum)`, `Falla de prendimiento en injerto`, `Pudrición apical por déficit de Ca²⁺`, `Pérdida de turgencia / fibrosidad poscosecha`.
- **Formulas (3):**
  1. `Porcentaje de prendimiento de injertos (%P)`: `%P = (N_prendidos / N_realizados) × 100` — permite programar el volumen real de injertación en vivero (`N_realizados = Meta / (%P / 100)`).
  2. `Perímetro cambial y área de contacto en bisel`: `C_cámbium = 2π · r_c`; `A_contacto ≈ 2 · L_bisel · e_c` — explica cuantitativamente por qué alinear un borde garantiza unión cuando `r_patrón ≠ r_púa`.
  3. `Porcentaje de pérdida de peso poscosecha`: `%Pérdida = [(M_inicial − M_final) / M_inicial] × 100` — pérdidas superiores a `5 %–8 %` causan flacidez y rechazo comercial en hortalizas frescas.
- **Pre-Verified Worked Examples (3):**
  1. *Básico:* Un vivero de café injertado tipo Reyna en San Marcos realiza `1,250` injertos y a los 45 días prenden `1,100` plantas. Calcula `%P` y cuántos injertos deben ejecutar para cumplir un contrato de `4,400` pilones efectivos.
     - `%P = (1,100 / 1,250) × 100 = 88.0 %`.
     - Injertos requeridos = `4,400 / 0.88 = 5,000 injertos`. **Answer:** `%P = 88.0 %; se deben realizar 5,000 injertos`.
  2. *Intermedio:* En un injerto de hendidura en aguacate Hass, el patrón tiene radio cambial `r_p = 5.0 mm` y la púa tiene `r_i = 3.0 mm`, con longitud de corte en bisel `L = 25 mm` y espesor cambial efectivo `e_c = 0.20 mm`. Calcula los perímetros cambiales, explica qué ocurre si la púa se coloca centrada vs. alineada a un borde, y estima el área de contacto cambial en los dos flancos alineados.
     - `C_patrón = 2π × 5.0 ≈ 31.42 mm`; `C_púa = 2π × 3.0 ≈ 18.85 mm`.
     - Centrada: ambos anillos no se tocan (`0 mm²` de contacto → fracaso del injerto). Alineada exactamente a un borde: los anillos coinciden en los dos flancos del corte en cuña, logrando `A_contacto ≈ 2 × 25 × 0.20 = 10.0 mm²` de zona cambial activa para iniciar callo y puentes vasculares. **Answer:** `C_p ≈ 31.42 mm vs. C_i ≈ 18.85 mm; alinear a un borde asegura ≈ 10.0 mm² de contacto cambial (vs. 0 mm² si se centra)`.
  3. *Aplicado al Campo:* En una planta empacadora de Chimaltenango se comparan dos lotes de `250 kg` de ejote francés tras 48 h: Lote 1 (cosechado al mediodía con microdaños cuticulares y sin preenfriado) baja a `232.5 kg`; Lote 2 (cosechado a las 6:30 a.m. con cutícula intacta y preenfriado a 4 °C) mantiene `244.5 kg`. Calcula `%Pérdida` de ambos lotes y los kg preservados.
     - Lote 1: `[(250 − 232.5) / 250] × 100 = (17.5 / 250) × 100 = 7.0 %` (rechazo por marchitez/pérdida de turgencia).
     - Lote 2: `[(250 − 244.5) / 250] × 100 = (5.5 / 250) × 100 = 2.2 %` (calidad de exportación).
     - Peso preservado: `17.5 − 5.5 = 12.0 kg` por lote. **Answer:** `7.0 % (rechazo) vs. 2.2 % (exportación); se preservan 12.0 kg por cada 250 kg`.
- **Common Mistakes (2):**
  1. Centrar una púa delgada en medio de un patrón grueso por "estética" → si los diámetros difieren, centrar la púa deja el cámbium de la púa frente a la madera inactiva (xilema) del patrón y el injerto muere; siempre debe alinearse un borde cambial.
  2. Aplicar fungicidas foliares ante marchitez vascular sin abrir el tallo ni hacer la prueba de flujo bacteriano → si el agente es *Ralstonia solanacearum* (bacteria) o nematodos/asfixia radicular, el fungicida no tiene efecto y agrava la pérdida económica.
- **Agronomy Connection:** Integra la anatomía vegetal directamente con `Propagación de Plantas`, `Fitopatología I`, `Fitopatología II`, `Sistemas de Gestión de la Calidad Agroindustrial` y `Comercio Internacional de Productos Agrícolas`.
- **Practice Checks (`correctIndex`):** `ana-m8-c1` → `2` (alineación del cámbium a un borde cuando patrón y púa tienen distinto diámetro); `ana-m8-c2` → `1` (flujo blanco-lechosos en agua limpia identifica *Ralstonia solanacearum* y no *Fusarium*).

---

## 4. Mandatory Balanced `correctIndex` Master Plan (`[4,4,4,4]` + `[2,2,2,2]` = `[6,6,6,6]`)

### A. Module Practice Checks (`ana-m1-c1`..`ana-m8-c2` — 16 questions)
- **Constraint:** Exact `[4, 4, 4, 4]` across indices `0, 1, 2, 3`; NEVER `c1 === c2` within the same module.

| Module | Check 1 ID | `correctIndex` | Core Concept Tested | Check 2 ID | `correctIndex` | Core Concept Tested |
|---|---|---|---|---|---|---|
| M1 | `ana-m1-c1` | **`0`** | Lámina media (pectato de Ca²⁺) y pudrición apical | `ana-m1-c2` | **`2`** | Plasmodesmos y transporte simplástico |
| M2 | `ana-m2-c1` | **`3`** | Meristemos intercalares en caña/gramíneas | `ana-m2-c2` | **`1`** | Colénquima (vivo, flexible) vs. esclerénquima (muerto, lignificado) |
| M3 | `ana-m3-c1` | **`1`** | Cámbium vascular (xilema adentro, floema afuera) | `ana-m3-c2` | **`0`** | Ley de Hagen-Poiseuille (`r` × 2 ⇒ `Q` × 16) |
| M4 | `ana-m4-c1` | **`2`** | Banda de Caspari (suberina) bloqueando vía apoplástica | `ana-m4-c2` | **`3`** | Origen endógeno de raíces laterales en el periciclo |
| M5 | `ana-m5-c1` | **`0`** | Atactostela de haces cerrados impide injertar monocots | `ana-m5-c2` | **`3`** | Estela radicular poliarca con médula en monocot vs. dicot |
| M6 | `ana-m6-c1` | **`1`** | Anatomía Kranz (C4) y separación espacial en maíz/caña | `ana-m6-c2` | **`2`** | Cálculo numérico de índice estomático `IE = [E/(E+C)]×100` |
| M7 | `ana-m7-c1` | **`3`** | Doble fecundación (embrión `2n` + endospermo `3n`) | `ana-m7-c2` | **`0`** | Germinación epígea (frijol) vs. hipógea (maíz) |
| M8 | `ana-m8-c1` | **`2`** | Alineación cambial a un borde cuando `r_patrón ≠ r_púa` | `ana-m8-c2` | **`1`** | Flujo bacteriano en agua (*Ralstonia* vs. *Fusarium*) |

**Check Distribution Verification:** `0`: 4 (`m1-c1, m3-c2, m5-c1, m7-c2`) · `1`: 4 (`m2-c2, m3-c1, m6-c1, m8-c2`) · `2`: 4 (`m1-c2, m4-c1, m6-c2, m8-c1`) · `3`: 4 (`m2-c1, m4-c2, m5-c2, m7-c1`) → **EXACT `[4, 4, 4, 4]`**.

### B. Approval Exam (`ex-ana-1`..`ex-ana-8` — 8 questions)
- **Constraint:** Exact `[2, 2, 2, 2]` across indices `0, 1, 2, 3`; every question MUST include `courseName: 'Anatomía y Morfología Vegetal'`.

| Exam ID | Mapped Module | `correctIndex` | Core Concept Tested |
|---|---|---|---|
| `ex-ana-1` | M1 | **`2`** | Potencial hídrico `Ψw = Ψs + Ψp` / pared primaria vs. secundaria lignificada |
| `ex-ana-2` | M2 | **`0`** | Felógeno produciendo peridermis (súber externo protector) vs. cámbium vascular |
| `ex-ana-3` | M3 | **`3`** | Flujo de presión de Münch en floema vivo (bidireccional fuente → sumidero) vs. cohesión-tensión en xilema |
| `ex-ana-4` | M4 | **`1`** | Endodermis con banda de Caspari y pelos radicales unicelulares en zona pilífera |
| `ex-ana-5` | M5 | **`0`** | Diagnóstico comparado monocotiledónea (fasciculada, atactostela, paralela) vs. dicotiledónea (pivotante, eustela, reticulada) |
| `ex-ana-6` | M6 | **`2`** | Mecanismo de apertura estomática (turgencia por `K⁺`/agua) y anatomía CAM nocturna vs. C4 Kranz |
| `ex-ana-7` | M7 | **`1`** | Clasificación rigurosa de frutos: maíz = cariópside, café = drupa, aguacate/tomate = baya |
| `ex-ana-8` | M8 | **`3`** | Secuencia histológica del injerto (alineación cambial → callo → cámbium puente → xilema/floema) y cálculo `%P` |

**Exam Distribution Verification:** `0`: 2 (`ex-ana-2, ex-ana-5`) · `1`: 2 (`ex-ana-4, ex-ana-7`) · `2`: 2 (`ex-ana-1, ex-ana-6`) · `3`: 2 (`ex-ana-3, ex-ana-8`) → **EXACT `[2, 2, 2, 2]`**.  
**Course Total Distribution:** **`[6, 6, 6, 6]`** (25.0 % exact per option index).

---

## 5. Builder Execution Notes & QA Checklist
1. **Do NOT touch `src/progressiveCourses.ts`, `src/courseStudyBanks.ts`, `src/components/AgronomyDiagram.tsx`, or `src/components/PensumExplorer.tsx`** during M2 (those are exclusively owned by M4 per `PROJECT.md:25-28`). M2 Builder ONLY creates `src/courses/anatomiaVegetalCourse.ts`.
2. **Unicode notation:** Use clean Unicode (`µm`, `Ψw`, `Ψs`, `Ψp`, `π`, `r⁴`, `cm²`, `m²`, `·`, `×`, `−`, `→`, `≥`, `≤`, `Ca²⁺`, `K⁺`, `H⁺`, `CO₂`, `H₂O`) matching `biologiaCourse.ts`.
3. **Botanical accuracy guardrails:**
   - Aguacate (*Persea americana*) = **baya monosperma** (NOT drupa); Café (*Coffea arabica*) = **drupa**; Maíz (*Zea mays*) = **cariópside**; Papa (*Solanum tuberosum*) = **tubérculo caulinar** (tallo modificado, NOT raíz).
   - Xilema = células conductoras **muertas** en madurez, presión **negativa** (tensión); Floema = células conductoras **vivas** anucleadas con células acompañantes nucleadas, presión **positiva** (turgencia), transporte **bidireccional** fuente → sumidero.
   - Cámbium vascular → xilema secundario hacia el **interior**, floema secundario hacia el **exterior**.
4. **Length & richness:** Match the ~950–1,150 line benchmark of `src/courses/biologiaCourse.ts` (~250–340 chars per prose paragraph, rich 3–5 step worked examples, Guatemalan agronomic grounding throughout).
5. **Post-write verification by Builder:** Run `/usr/local/bun/bin/bun run typecheck` and a quick Node/Python script checking: 8 modules, exact levels, `#rrggbb` `accentHue`, exact `[4,4,4,4]` checks + `[2,2,2,2]` exam balance, zero banned terms, and exact `courseName` match.
