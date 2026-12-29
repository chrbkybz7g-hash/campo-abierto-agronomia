# Curriculum Blueprint Handoff — `src/courses/calculo1Course.ts` (`CALCULO_1_COURSE`)

> **Core Conclusion:** Complete, numerically verified 8-module university blueprint for **`Cálculo I`** (`CALCULO_1_COURSE`), aligned 100% with `PROJECT.md`, audited 1.º Semestre gold standards (`algebraCourse.ts`, `quimicaInorganicaCourse.ts`), existing Cálculo I resources (`course-syllabus-data.js:190-215`, `src/courseStudyBanks.ts:114-205`, `course-curriculum-pack.js:946-981`, `stem-sciences-pack.js:318-364`), and `modDiagramMap` wiring (`calc1-m2` → `calculus_limits_continuity`, `calc1-m7` → `calculus_curves`). Every one of the **24 worked examples**, **16 `practiceChecks`** (exact `[4, 4, 4, 4]` `correctIndex` balance, zero adjacent repeats), and **8 `approvalExam`** questions (exact `[2, 2, 2, 2]` `correctIndex` balance, zero adjacent repeats) was verified via finite-difference and exact arithmetic assertions in Python.

---

## 1. Observation & Grounding in Reference Files

1. **Schema & Gold-Standard Style (`src/progressiveCourses.ts:9-98`, `src/courses/algebraCourse.ts:1-250, 1043-1109`, `src/courses/quimicaInorganicaCourse.ts:1-200, 895-966`):**
   - File path: `src/courses/calculo1Course.ts`
   - Import: `import type { DeepProgressiveCourse } from '../progressiveCourses';`
   - Export: `export const CALCULO_1_COURSE: DeepProgressiveCourse`
   - Exact metadata:
     - `courseName`: `'Cálculo I'` (Title Case; registry key in M4: `'cálculo i'`)
     - `estimatedHours`: `'8 módulos · ~2.5 h'`
     - `tagline` (205 chars): `'Ruta universitaria completa en 8 módulos: desde funciones y modelos agronómicos, límites y continuidad, hasta reglas de derivación, regla de la cadena, tasas relacionadas y optimización de dosis en campo.'`
   - Per-module invariants:
     - `modules.length === 8`, `number: 1..8`, `id: 'calc1-m1'..'calc1-m8'`, levels strictly `Desde Cero` → `Introducción` → `Fundamentos` → `Intermedio` → `Aplicado` → `Avanzado` → `Profundización` → `Dominio`.
     - `accentHue`: valid 6-digit hex `#rrggbb` (`PensumExplorer.tsx:597` appends `14` directly).
     - `readingTime`: `'18 min'`–`'24 min'`.
     - `objectives`: 3 measurable action-verb items; `fieldHook`: ~230–310 chars grounded in Guatemalan agronomy; `keyTerms`: 4 items; `sections`: 3 sections (1–2 paragraphs each ~260–320 chars, **exactly 1 `highlight`** per module); `referenceTable`: 3–4 cols × 4–6 rows; `formulas`: 3 items; `workedExamples`: 3 items (`'Básico'`, `'Intermedio'`, `'Aplicado al Campo'`, 3–5 steps each); `commonMistakes`: 2 items; `agronomyConnection`: ~120–170 chars; `masteryChecklist`: 3 first-person statements; `practiceChecks`: strictly 2 items (`calc1-m<1..8>-c<1..2>`, 4 options each).
     - `approvalExam`: strictly 8 items (`ex-calc1-1`..`ex-calc1-8`, `courseName: 'Cálculo I'`, 4 options each).
   - Depth target: ~1,000–1,120 lines / ~60–68 KB / ~7,800–8,700 words.
   - Unicode math convention (matching `algebraCourse.ts` & `courseStudyBanks.ts`): use `−`, `×`, `·`, `÷`, `±`, `√`, `≤`, `≥`, `≠`, `≈`, `⇒`, `→`, `∞`, `π`, `Δ`, `²`, `³`, `⁴`, `⁵`, `ⁿ`, `⁻¹`, `⁻²`, `⁻³`, `⁺`, `⁻`, `₁`, `₂`, `ₓ`, `ᵧ`, `ₘₐₓ`, `ₘᵢₙ`. Never use raw LaTeX delimiters (`$...$`, `\frac`) inside TS course strings because `PensumExplorer.tsx` renders plain text.

2. **Coherence with Existing Cálculo I Assets & Diagrams:**
   - `course-syllabus-data.js:190-215`: covers límites/0/0/continuidad, derivada y reglas (potencia, producto, cociente), regla de la cadena y trascendentes (`eˣ`, `ln x`, trigonométricas), optimización (`x* = b/(2c)`).
   - `course-curriculum-pack.js:946-981` (`cur-c02-calculo1`) & `src/courseStudyBanks.ts:114-205`: canonical maize response curve `Y(x) = 45 + 0.64x − 0.002x²` → `Y'(x) = 0.64 − 0.004x = 0` → `x* = 160 kg/ha`, `Y(160) = 96.2`. Integrated in M7 (with explicit dimensional rigor: `Y` in `qq/ha` vs. `x` in `kg N/ha` when deriving the economic optimum `Y'(x) = Pₓ/Pᵧ`, noting the parallel `qq/mz` formulation).
   - `stem-sciences-pack.js:318-364`: covers `lim(x→2) (x² − 4)/(x − 2) = 4`, power/product/quotient/chain/exp/ln rules, `Y''(x) < 0` max & `Y''(x) > 0` min, OpenStax Cálculo Vol. 1 Caps. 2–4.
   - `PROJECT.md` `modDiagramMap` contract:
     - **`calc1-m2` → `calculus_limits_continuity`** (límites laterales, indeterminación `0/0`, continuidad).
     - **`calc1-m7` → `calculus_curves`** (`Y'(x) = 0`, `x* = b / (2c)`, `Y(x) = a + bx − cx²` — verified at `src/components/AgronomyDiagram.tsx:327-344`).

3. **Zero Banned Terms Rule:**
   - Never include any banned institutional or product terms listed in `PROJECT.md:152` anywhere in `calculo1Course.ts`.

---

## 2. Cohesive Palette, Regional Agronomy Diversity & Exact MCQ Answer-Key Map

### 2.1 Module Overview Table
| Mod | ID | Level | `readingTime` | `accentHue` | Diagram (`modDiagramMap`) | Guatemalan Crop & Region (`fieldHook`) | Core Focus |
|---:|---|---|---|---|---|---|---|
| 1 | `calc1-m1` | `Desde Cero` | `'19 min'` | `'#1e5c45'` | — | Maíz híbrido en Jutiapa (Oriente) | Funciones reales, dominio/rango, composición, modelos agronómicos y tasa de cambio promedio |
| 2 | `calc1-m2` | `Introducción` | `'21 min'` | `'#1b6273'` | **`calculus_limits_continuity`** | Tomate en macrotúnel en Chimaltenango | Límites, límites laterales, indeterminaciones `0/0` e `∞/∞`, asíntotas y continuidad |
| 3 | `calc1-m3` | `Fundamentos` | `'20 min'` | `'#2b5c80'` | — | Café arábica en Sacatepéquez (Antigua) | Derivada por definición (límite del cociente incremental), recta tangente y derivabilidad vs. continuidad |
| 4 | `calc1-m4` | `Intermedio` | `'22 min'` | `'#3d4f8a'` | — | Papa en Huehuetenango (Altiplano Occidental) | Reglas básicas: constante, potencia (enteros/fraccionarios/negativos), suma, producto y cociente |
| 5 | `calc1-m5` | `Aplicado` | `'23 min'` | `'#5c437d'` | — | Cardamomo en Alta Verapaz (Cobán) | Regla de la cadena y funciones trascendentes (`eˣ`, `ln x`, `aˣ`, `sen x`, `cos x`, `tan x`) |
| 6 | `calc1-m6` | `Avanzado` | `'22 min'` | `'#874636'` | — | Aguacate Hass en Sololá | Derivación implícita, derivadas de orden superior (`f''`), diferenciales y tasas relacionadas |
| 7 | `calc1-m7` | `Profundización` | `'24 min'` | `'#9c561e'` | **`calculus_curves`** | Maíz y caña de azúcar en Costa Sur (Escuintla) | Números críticos, criterios de 1.ª y 2.ª derivada, concavidad, inflexión y dosis óptima física/económica |
| 8 | `calc1-m8` | `Dominio` | `'24 min'` | `'#1c4f3d'` | — | Ganadería/frijol/hortalizas en Petén y Chimaltenango | Optimización restringida (cercos, reservorios), curva logística (`P = K/2`) y síntesis diferencial |

### 2.2 Master MCQ `correctIndex` Distribution (100% Balanced, Zero Adjacent Repeats)
- **`practiceChecks` (16 items):** `[2, 0, 1, 3, 0, 2, 3, 1, 0, 1, 3, 2, 0, 3, 2, 1]` → counts `[4, 4, 4, 4]` (25.0% each).
  - `m1-c1: 2`, `m1-c2: 0` | `m2-c1: 1`, `m2-c2: 3` | `m3-c1: 0`, `m3-c2: 2` | `m4-c1: 3`, `m4-c2: 1`
  - `m5-c1: 0`, `m5-c2: 1` | `m6-c1: 3`, `m6-c2: 2` | `m7-c1: 0`, `m7-c2: 3` | `m8-c1: 2`, `m8-c2: 1`
- **`approvalExam` (8 items):** `[1, 3, 0, 2, 3, 1, 0, 2]` → counts `[2, 2, 2, 2]` (25.0% each).
- **Combined (24 items):** counts **`[6, 6, 6, 6]`** (25.0% each).

---

## 3. Detailed Verified Blueprint by Module (M1–M8)

---

### Módulo 1 (`calc1-m1`) — `Desde Cero` · `19 min` · `#1e5c45`
- **Title:** `Funciones Reales, Modelos Agronómicos y Tasa de Cambio Promedio`
- **Subtitle:** `Traduce fenómenos biológicos y productivos del campo a funciones matemáticas antes de dar el salto a límites y derivadas.`
- **Objectives (3):**
  1. Determinar el dominio natural, el rango y la composición de funciones algebraicas, racionales y con radicales.
  2. Seleccionar el modelo funcional apropiado (lineal, cuadrático, exponencial o logístico) para representar datos de crecimiento y respuesta agronómica.
  3. Calcular e interpretar la tasa de cambio promedio `Δy/Δx` como pendiente de la recta secante entre dos momentos de un cultivo.
- **Field Hook:** Maíz híbrido en Jutiapa (Oriente): al medir la altura de plantas cada 10 días y la respuesta del rendimiento a dosis crecientes de nitrógeno, un agrónomo no analiza números sueltos sino relaciones funcionales `y = f(x)` que predicen comportamiento y velocidad promedio de crecimiento.
- **Key Terms (4):**
  1. `Función Real f(x)`: regla que asigna a cada valor `x` del dominio un único valor real `y = f(x)` en el rango.
  2. `Dominio y Rango`: el dominio son todos los valores permitidos de entrada `x` (sin dividir entre cero ni sacar raíz par de negativos); el rango son los valores de salida producidos.
  3. `Composición (f ∘ g)(x)`: encadenamiento `f(g(x))` donde la salida de una función interna `g` alimenta la entrada de una externa `f` (esencial para la futura regla de la cadena).
  4. `Tasa de Cambio Promedio`: cociente incremental `Δy/Δx = [f(x₂) − f(x₁)] ÷ (x₂ − x₁)`, igual a la pendiente de la recta secante que une dos puntos de la curva.
- **Sections (3; highlight in Section 1):**
  1. `1. De tablas de campo a funciones reales: dominio natural y restricciones` (2 párrafos: definición de función y prueba de la recta vertical; restricciones algebraicas: denominadores ≠ 0, radicandos de índice par ≥ 0 y argumentos de logaritmos > 0). **Highlight:** `'En agronomía existe además el dominio físico o práctico: aunque un polinomio admita x negativos, una dosis de fertilizante o un tiempo t siempre exigen x ≥ 0.'`
  2. `2. Familias de funciones clave en ingeniería agronómica` (2 párrafos: lineal para costos `C(x) = CF + cv·x`; cuadrática para respuesta a nutrientes `Y(x) = a + bx − cx²`; exponencial para degradación de agroquímicos y crecimiento temprano; logística para biomasa y epidemias con techo biológico `K`).
  3. `3. Composición de funciones y tasa de cambio promedio (recta secante)` (2 párrafos: cómo leer `f(g(x))` de adentro hacia afuera; definición geométrica y práctica de la tasa promedio `Δy/Δx` como paso previo al límite que define la derivada).
- **Reference Table (4 cols × 5 rows):** `Familias funcionales usadas en modelado agronómico` — Headers: `['Familia funcional', 'Forma general', 'Dominio natural', 'Aplicación típica en campo']`
  - Lineal | `f(x) = mx + b` | `ℝ` | Costos totales, depreciación y caudales constantes
  - Cuadrática | `f(x) = a + bx − cx²` | `ℝ` | Curva de rendimiento vs. dosis de N, P o K
  - Racional | `f(x) = P(x) / Q(x)` | `{x ∈ ℝ : Q(x) ≠ 0}` | Costo promedio por quintal y curvas de saturación
  - Exponencial | `f(x) = A · e^(kt)` | `ℝ` | Degradación de plaguicidas y brote inicial de plagas
  - Logística | `f(t) = K / (1 + A·e^(−rt))` | `ℝ` | Crecimiento sigmoidal de biomasa y epidemias foliares
- **Formulas (3):**
  1. `Tasa de cambio promedio` | `m_sec = Δy / Δx = [f(x₂) − f(x₁)] ÷ (x₂ − x₁)` | Pendiente de la recta secante en el intervalo `[x₁, x₂]`.
  2. `Composición de funciones` | `(f ∘ g)(x) = f(g(x))` | Evalúa primero la función interna `g(x)` y sustituye ese resultado en `f`.
  3. `Restricciones de dominio real` | `Denominador ≠ 0  |  Radicando par ≥ 0  |  Argumento de ln > 0` | Todo valor que viole alguna condición queda excluido del dominio natural.
- **Worked Examples (3 — VERIFIED):**
  1. **Básico:** Determina el dominio natural de `f(x) = √(2x − 6) ÷ (x − 5)`.
     - Steps: radicando `2x − 6 ≥ 0 ⇒ x ≥ 3`; denominador `x − 5 ≠ 0 ⇒ x ≠ 5`; interceptar ambas condiciones en notación de intervalos.
     - **Answer:** `[3, 5) ∪ (5, ∞)`
  2. **Intermedio:** Si `f(u) = u² + 2u` y `g(x) = 3x − 1`, encuentra la expresión simplificada de `(f ∘ g)(x)` y evalúa `(f ∘ g)(2)`.
     - Steps: sustituye `u = 3x − 1` en `f(u)`: `(3x − 1)² + 2(3x − 1)`; expande `(9x² − 6x + 1) + (6x − 2) = 9x² − 1`; evalúa en `x = 2`: `9(4) − 1 = 35` (verificación directa: `g(2) = 5`, `f(5) = 25 + 10 = 35`).
     - **Answer:** `(f ∘ g)(x) = 9x² − 1`; `(f ∘ g)(2) = 35`
  3. **Aplicado al Campo:** En un lote de maíz híbrido en Jutiapa, la altura promedio de planta sigue `H(t) = 0.04t² + 0.6t` (cm, con `t` en días desde emergencia). Calcula la tasa de cambio promedio entre `t₁ = 10` y `t₂ = 30` días.
     - Steps: `H(10) = 0.04(100) + 0.6(10) = 10 cm`; `H(30) = 0.04(900) + 0.6(30) = 54 cm`; `ΔH/Δt = (54 − 10) ÷ (30 − 10) = 44 ÷ 20 = 2.2 cm/día`.
     - **Answer:** `2.2 cm/día`
- **Common Mistakes (2):**
  1. Excluir el extremo `x = 3` en `√(2x − 6)` por confundir `≥ 0` con `> 0` (solo el denominador o un logaritmo exige desigualdad estricta).
  2. Confundir `(f ∘ g)(x)` con el producto `f(x)·g(x)` o invertir el orden `g(f(x))`.
- **Agronomy Connection:** Sienta el lenguaje funcional para analizar curvas de crecimiento en Fisiología Vegetal, modelos de respuesta en Fertilidad de Suelos y presupuestos en Economía Agrícola.
- **Mastery Checklist (3):** Determino dominios con raíces y cocientes; compongo funciones sin errores algebraicos; calculo e interpreto tasas de cambio promedio en curvas de cultivos.
- **Practice Checks (2 — VERIFIED):**
  - `calc1-m1-c1` (`correctIndex: 2`): ¿Cuál es el dominio natural de `f(x) = √(x + 4) ÷ (x − 3)`?
    - `0`: `(−4, 3) ∪ (3, ∞)` | `1`: `[−4, ∞)` | `2`: **`[−4, 3) ∪ (3, ∞)`** | `3`: `[3, ∞)`
    - Explanation: `x + 4 ≥ 0 ⇒ x ≥ −4` (incluye `−4`) y `x − 3 ≠ 0 ⇒ x ≠ 3`, resultando `[−4, 3) ∪ (3, ∞)`.
  - `calc1-m1-c2` (`correctIndex: 0`): La biomasa seca de un maíz en Jutiapa crece según `B(t) = 0.5t² + 2t` (g/planta, `t` en semanas). ¿Cuál es la tasa de cambio promedio entre `t = 2` y `t = 6` semanas?
    - `0`: **`6 g/semana`** | `1`: `4 g/semana` | `2`: `8 g/semana` | `3`: `24 g/semana`
    - Explanation: `B(2) = 6 g`, `B(6) = 30 g`; `ΔB/Δt = (30 − 6) ÷ (6 − 2) = 24 ÷ 4 = 6 g/semana`.

---

### Módulo 2 (`calc1-m2`) — `Introducción` · `21 min` · `#1b6273` · **[Diagram: `calculus_limits_continuity`]**
- **Title:** `Límites, Formas Indeterminadas, Asíntotas y Continuidad`
- **Subtitle:** `Domina el comportamiento de las funciones cerca de puntos críticos, resuelve indeterminaciones 0/0 e ∞/∞ y verifica continuidad.`
- **Objectives (3):**
  1. Evaluar límites numéricos, gráficos y algebraicos comprobando la coincidencia de los límites laterales por izquierda y derecha.
  2. Resolver formas indeterminadas `0/0` mediante factorización o racionalización, y límites al infinito `∞/∞` para identificar asíntotas horizontales.
  3. Verificar las tres condiciones de continuidad en un punto y ajustar parámetros en funciones a tramos para eliminar discontinuidades de salto.
- **Field Hook:** En un macrotúnel de tomate en Chimaltenango, los controladores automáticos de ventilación y riego cambian de régimen cerca de umbrales térmicos (por ejemplo `25 °C`), mientras la producción acumulada se acerca a un techo asintótico. Los límites y la continuidad garantizan transiciones suaves sin saltos abruptos que estresen al cultivo.
- **Key Terms (4):**
  1. `Límite lim(x→c) f(x) = L`: valor al cual se aproximan las salidas `f(x)` cuando `x` se acerca a `c` sin necesidad de ser igual a `c`.
  2. `Límites Laterales`: aproximación por la izquierda (`x→c⁻`) y por la derecha (`x→c⁺`); el límite bilateral existe si y solo si ambos son iguales y finitos.
  3. `Indeterminación 0/0`: resultado algebraico que no define aún el límite y exige simplificar el factor común `(x − c)` por factorización o conjugado antes de evaluar.
  4. `Continuidad en x = c`: propiedad que exige tres condiciones simultáneas: `f(c)` existe, `lim(x→c) f(x)` existe, y ambos son iguales.
- **Sections (3; highlight in Section 2):**
  1. `1. Qué significa un límite y cuándo existe (límites laterales)` (2 párrafos: intuición de acercamiento sin tocar `c`, diferencia entre `f(c)` y `lim(x→c) f(x)`, teorema de existencia mediante límites laterales `L⁻ = L⁺`, leyes básicas de suma/producto/cociente).
  2. `2. Cómo destrabar indeterminaciones 0/0 y límites al infinito (∞/∞)` (2 párrafos: estrategia de factorización para funciones racionales y multiplicación por conjugado para radicales; límites cuando `x → ∞` dividiendo entre la mayor potencia del denominador para hallar asíntotas horizontales como techos productivos). **Highlight:** `'Nunca respondas "no existe" apenas veas 0/0: 0/0 es una señal de que numerador y denominador comparten el factor (x − c) y puede simplificarse.'`
  3. `3. Continuidad en un punto y tipos de discontinuidad` (2 párrafos: las 3 condiciones formales de continuidad; clasificación de discontinuidades: removible o hueco, de salto finito cuando `L⁻ ≠ L⁺`, e infinita o asíntota vertical cuando el denominador se anula sin cancelarse).
- **Reference Table (4 cols × 5 rows):** `Guía de diagnóstico y resolución de límites y discontinuidades` — Headers: `['Situación al sustituir x = c', 'Interpretación', 'Estrategia algebraica', 'Ejemplo rápido']`
  - `k / m` (`m ≠ 0`) | Sustitución directa válida | Evaluar directamente | `lim(x→2) (3x+1) = 7`
  - `0 / 0` (polinomios) | Indeterminación removible | Factorizar y cancelar `(x − c)` | `lim(x→2) (x²−4)/(x−2) = 4`
  - `0 / 0` (radicales) | Indeterminación removible | Multiplicar por conjugado | `lim(x→4) (√x−2)/(x−4) = 1/4`
  - `k / 0` (`k ≠ 0`) | Asíntota vertical (`±∞`) | Analizar signo lateral (`c⁻`, `c⁺`) | `lim(x→0⁺) 1/x = +∞`
  - `∞ / ∞` (`x → ∞`) | Comportamiento asintótico | Dividir por la mayor potencia de `x` | `lim(x→∞) 84t²/(t²+16t) = 84`
- **Formulas (3):**
  1. `Existencia del límite bilateral` | `lim(x→c) f(x) = L  ⇔  lim(x→c⁻) f(x) = lim(x→c⁺) f(x) = L` | Si los límites laterales difieren, el límite en `c` no existe.
  2. `Criterio de continuidad en c` | `1) f(c) definida  ·  2) lim(x→c) f(x) existe  ·  3) lim(x→c) f(x) = f(c)` | Basta que falle una sola condición para que exista discontinuidad en `c`.
  3. `Límite racional al infinito` | `lim(x→∞) (aₙxⁿ + …) ÷ (bₘxᵐ + …) = aₙ/bₘ (si n = m), 0 (si n < m)` | Define la asíntota horizontal `y = L`, clave en curvas de saturación.
- **Worked Examples (3 — VERIFIED):**
  1. **Básico:** Calcula `lim(x→3) (x² − 9) ÷ (x² − x − 6)`.
     - Steps: sustitución directa da `0/0`; factoriza `(x − 3)(x + 3) ÷ [(x − 3)(x + 2)]`; cancela `(x − 3)` (válido pues `x ≠ 3`); evalúa `(3 + 3) ÷ (3 + 2) = 6/5`.
     - **Answer:** `6/5` (`1.2`)
  2. **Intermedio:** Calcula `lim(x→4) (√x − 2) ÷ (x − 4)`.
     - Steps: sustitución directa da `0/0`; multiplica numerador y denominador por el conjugado `(√x + 2)`; usa diferencia de cuadrados `(x − 4) ÷ [(x − 4)(√x + 2)] = 1 ÷ (√x + 2)`; evalúa en `x = 4`: `1 ÷ (2 + 2) = 1/4`.
     - **Answer:** `1/4` (`0.25`)
  3. **Aplicado al Campo:** En un macrotúnel de tomate en Chimaltenango, la biomasa acumulada sigue `M(t) = 84t² ÷ (t² + 16t + 40)` (t/ha, `t` en semanas), y el controlador de riego sigue `R(T) = 2T + 4` si `T < 25` y `R(T) = k·T − 21` si `T ≥ 25`. Halla el techo asintótico `lim(t→∞) M(t)` y el valor de `k` que vuelve continua a `R(T)` en `T = 25 °C`.
     - Steps: divide numerador y denominador de `M(t)` entre `t²`: `84 ÷ (1 + 16/t + 40/t²) → 84 t/ha`; para continuidad en `T = 25`, iguala `lim(T→25⁻) R(T) = 2(25) + 4 = 54` con `R(25) = 25k − 21`; despeja `25k = 75 ⇒ k = 3`.
     - **Answer:** `Techo asintótico = 84 t/ha; continuidad en T = 25 °C con k = 3`
- **Common Mistakes (2):**
  1. Concluir que `0/0 = 0` o que `0/0 = 1` sin factorizar ni racionalizar.
  2. Creer que si `f(c)` no está definida entonces el límite en `x → c` tampoco existe (el límite depende del vecindario, no del punto exacto).
- **Agronomy Connection:** Fundamenta las curvas de saturación enzimática (Michaelis-Menten en Bioquímica), el límite de capacidad de carga en Ecología y la definición formal de derivada en el Módulo 3.
- **Mastery Checklist (3):** Resuelvo límites `0/0` por factorización y conjugado; calculo asíntotas horizontales con límites al infinito; determino parámetros para garantizar continuidad en funciones a tramos.
- **Practice Checks (2 — VERIFIED):**
  - `calc1-m2-c1` (`correctIndex: 1`): ¿Cuál es el valor exacto del límite `lim(x→5) (x² − 25) ÷ (x − 5)`?
    - `0`: `0` | `1`: **`10`** | `2`: `5` | `3`: `No existe (tiende a ∞)`
    - Explanation: Factorizando el numerador: `(x − 5)(x + 5) ÷ (x − 5) = x + 5`; al evaluar en `x = 5` se obtiene `5 + 5 = 10`.
  - `calc1-m2-c2` (`correctIndex: 3`): Para que la función de lámina de riego `f(x) = 3x + 2` (si `x < 4`) y `f(x) = a·x − 6` (si `x ≥ 4`) sea continua en `x = 4`, ¿cuánto debe valer `a`?
    - `0`: `a = 2` | `1`: `a = 3` | `2`: `a = 4` | `3`: **`a = 5`**
    - Explanation: El límite izquierdo es `3(4) + 2 = 14`. Igualando con `f(4) = 4a − 6 = 14 ⇒ 4a = 20 ⇒ a = 5`.

---

### Módulo 3 (`calc1-m3`) — `Fundamentos` · `20 min` · `#2b5c80`
- **Title:** `Concepto de Derivada, Recta Tangente y Derivabilidad`
- **Subtitle:** `Pasa de la tasa promedio a la tasa instantánea mediante el límite del cociente incremental y construye rectas tangentes exactas.`
- **Objectives (3):**
  1. Calcular derivadas a partir de la definición formal `f'(x) = lim(h→0) [f(x + h) − f(x)] ÷ h`.
  2. Interpretar `f'(c)` geométricamente (pendiente de la recta tangente) y agronómicamente (tasa instantánea o marginal de cambio) y hallar la ecuación de la recta tangente.
  3. Distinguir con rigor entre derivabilidad y continuidad identificando esquinas, cúspides y tangentes verticales donde falla la derivada.
- **Field Hook:** En los cafetales de altura de Sacatepéquez, saber cuánto creció la cereza en promedio durante un mes oculta el día exacto en que el llenado de grano alcanza máxima velocidad o empieza a frenarse. La derivada mide esa tasa instantánea día por día con precisión quirúrgica.
- **Key Terms (4):**
  1. `Derivada f'(x)`: límite del cociente incremental `lim(h→0) [f(x + h) − f(x)] ÷ h`, siempre que dicho límite finito exista.
  2. `Recta Tangente`: recta que toca localmente la curva en `(c, f(c))` con pendiente exacta `m = f'(c)`: `y − f(c) = f'(c)·(x − c)`.
  3. `Tasa Marginal / Instantánea`: razón de cambio por unidad adicional en un instante o dosis precisa (por ejemplo, `g/día` o `qq por kg extra de N`).
  4. `Notación de Leibniz (dy/dx)`: notación que muestra explícitamente las unidades de la derivada (`unidades de y ÷ unidades de x`), vital en física y agronomía.
- **Sections (3; highlight in Section 1):**
  1. `1. De la recta secante a la tangente: el nacimiento de la derivada` (2 párrafos: al achicar el intervalo `h → 0`, la secante gira hasta volverse tangente; notaciones equivalentes `f'(x)`, `y'`, `dy/dx`, `d/dx[f(x)]` y cómo leer sus unidades físicas). **Highlight:** `'La derivada dy/dx SIEMPRE hereda las unidades de y divididas por las unidades de x: si P está en gramos y t en días, dP/dt se mide en g/día.'`
  2. `2. Cálculo por definición formal y ecuación de la recta tangente` (2 párrafos: procedimiento en 4 pasos para evaluar `lim(h→0) [f(x+h) − f(x)]/h` cancelando el factor `h`; construcción de la recta tangente `y = f(c) + f'(c)(x − c)` y mención de la recta normal perpendicular de pendiente `−1/f'(c)`).
  3. `3. Derivabilidad implica continuidad (pero no al revés)` (2 párrafos: teorema fundamental: si `f` es derivable en `c`, entonces `f` es continua en `c`; los tres casos en que una función continua NO es derivable: esquina aguda como `|x|`, tangente vertical como `x^(1/3)` en `0`, y oscilación; además toda discontinuidad destruye automáticamente la derivabilidad).
- **Reference Table (4 cols × 5 rows):** `Interpretaciones equivalentes de la derivada en matemáticas y agronomía` — Headers: `['Contexto', 'Símbolo', 'Unidades típicas', 'Significado práctico']`
  - Geometría | `m_tan = f'(c)` | Adimensional (`Δy/Δx`) | Pendiente exacta de la recta tangente en `x = c`
  - Crecimiento vegetal | `dH/dt` | `cm/día` | Velocidad instantánea de elongación del tallo
  - Fertilización | `dY/dx` | `qq / (kg N)` | Respuesta marginal del último kilogramo de nitrógeno
  - Hidráulica | `dV/dt` | `L/s` o `m³/h` | Caudal instantáneo de entrada o salida en reservorio
  - Economía agrícola | `dC/dq` | `Q / quintal` | Costo marginal de producir un quintal adicional
- **Formulas (3):**
  1. `Definición formal de derivada` | `f'(x) = lim(h→0) [f(x + h) − f(x)] ÷ h` | Límite del cociente incremental; siempre inicia como forma `0/0`.
  2. `Ecuación de la recta tangente` | `y − f(c) = f'(c) · (x − c)` | Aproxima localmente la curva cerca del punto `(c, f(c))`.
  3. `Relación lógica derivabilidad–continuidad` | `f derivable en c  ⇒  f continua en c` | El recíproco es falso (`|x|` es continua en `0`, pero no derivable allí).
- **Worked Examples (3 — VERIFIED):**
  1. **Básico:** Usando la definición formal por límite, halla `f'(x)` para `f(x) = 3x² − 4x + 1`.
     - Steps: `f(x + h) = 3(x² + 2xh + h²) − 4(x + h) + 1`; resta `f(x)` obteniendo `6xh + 3h² − 4h`; factoriza `h(6x + 3h − 4)` y divide entre `h`; aplica `h → 0` para obtener `6x − 4`.
     - **Answer:** `f'(x) = 6x − 4`
  2. **Intermedio:** Encuentra la ecuación de la recta tangente a `f(x) = x² − 2x + 5` en `x = 3`.
     - Steps: calcula el punto `f(3) = 9 − 6 + 5 = 8 ⇒ (3, 8)`; obtén `f'(x) = 2x − 2` y evalúa la pendiente `m = f'(3) = 4`; sustituye en punto-pendiente `y − 8 = 4(x − 3)`; despeja `y = 4x − 4`.
     - **Answer:** `y = 4x − 4`
  3. **Aplicado al Campo:** En café arábica de Sacatepéquez, el peso seco de fruto (g/100 cerezas) entre los días 60 y 150 postfloración se aproxima por `P(t) = −0.002t² + 0.6t − 10`. Calcula la tasa instantánea de llenado en `t = 100` días y `t = 140` días.
     - Steps: aplicando el límite del cociente incremental se obtiene `P'(t) = −0.004t + 0.6`; en `t = 100`: `P'(100) = −0.4 + 0.6 = +0.20 g/(100 cerezas·día)`; en `t = 140`: `P'(140) = −0.56 + 0.6 = +0.04 g/(100 cerezas·día)`; se observa desaceleración natural hacia la madurez fisiológica.
     - **Answer:** `P'(100) = 0.20 g/día` y `P'(140) = 0.04 g/día` (por 100 cerezas)
- **Common Mistakes (2):**
  1. Sustituir `f'(x)` en lugar del número `f'(c)` en la ecuación de la recta tangente (lo que produciría una parábola en vez de una recta).
  2. Pensar que `f(x + h)` es igual a `f(x) + h` en vez de reemplazar cada `x` por `(x + h)`.
- **Agronomy Connection:** Es la piedra angular para definir velocidad/aceleración en Física I, tasas de crecimiento relativo en Fisiología Vegetal y costo marginal en Economía Agrícola.
- **Mastery Checklist (3):** Calculo derivadas polinómicas desde el límite formal; construyo la recta tangente en cualquier punto; identifico cuándo una función continua carece de derivada.
- **Practice Checks (2 — VERIFIED):**
  - `calc1-m3-c1` (`correctIndex: 0`): ¿Cuál es la ecuación de la recta tangente a `f(x) = x² + 3x` en el punto `(2, 10)`?
    - `0`: **`y = 7x − 4`** | `1`: `y = 5x` | `2`: `y = 7x + 10` | `3`: `y = 4x + 2`
    - Explanation: `f'(x) = 2x + 3`, así que `m = f'(2) = 7`. Luego `y − 10 = 7(x − 2) ⇒ y = 7x − 4`.
  - `calc1-m3-c2` (`correctIndex: 2`): ¿Qué afirmación describe con exactitud la relación entre derivabilidad y continuidad en `x = c`?
    - `0`: `Toda función continua en c es automáticamente derivable en c.`
    - `1`: `Una función puede ser derivable en c aunque presente un salto discontinuo en c.`
    - `2`: **`Toda función derivable en c es necesariamente continua en c, pero una función continua puede no ser derivable (como |x| en x = 0).`**
    - `3`: `Derivabilidad y continuidad no guardan ninguna relación matemática entre sí.`
    - Explanation: Derivabilidad garantiza continuidad, pero esquinas agudas como `f(x) = |x|` en `x = 0` son continuas sin tener derivada allí.

---

### Módulo 4 (`calc1-m4`) — `Intermedio` · `22 min` · `#3d4f8a`
- **Title:** `Reglas Básicas de Derivación: Potencia, Producto y Cociente`
- **Subtitle:** `Deriva polinomios, radicales, expresiones racionales y productos de variables con rapidez y cero errores de signo.`
- **Objectives (3):**
  1. Aplicar con fluidez las reglas de la constante, múltiplo constante, suma/resta y potencia para exponentes enteros, negativos y fraccionarios.
  2. Derivar productos de funciones con `(u·v)' = u'v + uv'` y cocientes con `(u/v)' = (u'v − uv') ÷ v²`.
  3. Reescribir radicales y fracciones algebraicas en forma de potencias antes de derivar para simplificar el cálculo en modelos de costos y densidad de siembra.
- **Field Hook:** En la producción de papa en Huehuetenango, el rendimiento por hectárea es el PRODUCTO de la densidad de plantas por el peso promedio por planta (que disminuye con la competencia), mientras que el costo unitario por quintal es un COCIENTE entre costo total y producción. Las reglas del producto y del cociente permiten analizar cómo cambia cada indicador al variar el manejo.
- **Key Terms (4):**
  1. `Regla de la Potencia`: `d/dx(xⁿ) = n·xⁿ⁻¹`, válida para cualquier exponente real `n` (positivo, negativo o fraccionario).
  2. `Linealidad de la Derivada`: `(a·f ± b·g)' = a·f' ± b·g'`, permite derivar polinomios término a término conservando constantes multiplicativas.
  3. `Regla del Producto`: `(u·v)' = u'·v + u·v'`; la derivada de un producto NO es el producto de las derivadas.
  4. `Regla del Cociente`: `(u/v)' = (u'·v − u·v') ÷ v²` (con `v ≠ 0`); el orden de la resta en el numerador es estricto.
- **Sections (3; highlight in Section 2):**
  1. `1. Regla de la potencia y el truco de reescribir antes de derivar` (2 párrafos: derivadas de constantes = 0, de `x` = 1 y de `xⁿ`; cómo reescribir `√x = x^(1/2)`, `1/xⁿ = x⁻ⁿ` antes de derivar y volver a escribir sin exponentes negativos al final).
  2. `2. Regla del producto: por qué (u·v)' ≠ u'·v'` (2 párrafos: demostración intuitiva mediante un rectángulo cuyos lados crecen simultáneamente; aplicación práctica a ingresos `I = precio × cantidad` y rendimiento `Y = densidad × peso/planta`). **Highlight:** `'Regla de oro para evitar el error #1 de exámenes: NUNCA derives un producto como u'·v' ni un cociente como u'/v'. Usa siempre u'v + uv' y (u'v − uv')/v².'`
  3. `3. Regla del cociente y cuándo conviene simplificar primero` (2 párrafos: mecánica exacta de `(u'v − uv')/v²` cuidando el signo menos con paréntesis en `u·v'`; estrategia inteligente: si el denominador es un solo monomio como `(12,000 + 85q)/q = 12,000q⁻¹ + 85`, dividir antes ahorra pasos y errores).
- **Reference Table (4 cols × 6 rows):** `Formulario maestro de reglas básicas de derivación` — Headers: `['Regla', 'Función f(x)', 'Derivada f\'(x)', 'Ejemplo verificado']`
  - Constante | `c` | `0` | `d/dx(45) = 0`
  - Potencia | `a·xⁿ` | `a·n·xⁿ⁻¹` | `d/dx(4x³) = 12x²`
  - Raíz cuadrada | `√x = x^(1/2)` | `1 / (2√x)` | `d/dx(6√x) = 3/√x`
  - Recíproco | `a / xⁿ = a·x⁻ⁿ` | `−a·n / xⁿ⁺¹` | `d/dx(8/x²) = −16/x³`
  - Producto | `u · v` | `u'v + uv'` | `[x(1.8−0.015x)]' = 1.8 − 0.03x`
  - Cociente | `u / v` | `(u'v − uv') / v²` | `[(3x−1)/(x+2)]' = 7/(x+2)²`
- **Formulas (3):**
  1. `Potencia y linealidad` | `d/dx(a·xⁿ ± b·xᵐ) = a·n·xⁿ⁻¹ ± b·m·xᵐ⁻¹` | Aplica a exponentes enteros, negativos y racionales tras reescribir raíces/fracciones.
  2. `Regla del producto` | `(u · v)' = u'·v + u·v'` | Cada factor se deriva una vez mientras el otro permanece intacto.
  3. `Regla del cociente` | `(u ÷ v)' = (u'·v − u·v') ÷ v²` | El término `u'·v` SIEMPRE va primero; `v²` se deja generalmente factorizado.
- **Worked Examples (3 — VERIFIED):**
  1. **Básico:** Deriva y simplifica `f(x) = 4x³ − 6√x + 8/x² + 15`.
     - Steps: reescribe como potencias `4x³ − 6x^(1/2) + 8x⁻² + 15`; aplica potencia término a término `12x² − 6(1/2)x^(−1/2) + 8(−2)x⁻³ + 0`; simplifica y regresa a radical/fracción `12x² − 3/√x − 16/x³`.
     - **Answer:** `f'(x) = 12x² − 3/√x − 16/x³`
  2. **Intermedio:** Usa la regla del cociente para derivar `g(x) = (2x + 3) ÷ (x² + 1)` y evalúa `g'(1)`.
     - Steps: identifica `u = 2x + 3` (`u' = 2`) y `v = x² + 1` (`v' = 2x`); aplica `[2(x² + 1) − (2x + 3)(2x)] ÷ (x² + 1)²`; expande el numerador `(2x² + 2 − 4x² − 6x) = −2x² − 6x + 2`; evalúa en `x = 1`: `(−2 − 6 + 2) ÷ 2² = −6/4 = −3/2`.
     - **Answer:** `g'(x) = (−2x² − 6x + 2) ÷ (x² + 1)²`; `g'(1) = −3/2` (`−1.5`)
  3. **Aplicado al Campo:** En papa en Huehuetenango, el rendimiento total (t/ha) en función de la densidad `x` (en miles de plantas/ha) es `Y(x) = x(1.8 − 0.015x)` y el costo promedio por quintal para `q` quintales es `C̄(q) = (12,000 + 85q) ÷ q`. Calcula `Y'(40)` y `C̄'(200)`.
     - Steps: por regla del producto `Y'(x) = 1·(1.8 − 0.015x) + x(−0.015) = 1.8 − 0.03x`, así `Y'(40) = 1.8 − 1.2 = +0.6 t/ha` por cada mil plantas/ha extra; por regla del cociente `C̄'(q) = [85q − (12,000 + 85q)(1)] ÷ q² = −12,000/q²`, así `C̄'(200) = −12,000 ÷ 40,000 = −0.30 Q/qq` por quintal adicional (economía de escala).
     - **Answer:** `Y'(40) = +0.6 t/(ha·mil plantas)` y `C̄'(200) = −0.30 Q/qq por quintal adicional`
- **Common Mistakes (2):**
  1. Invertir el signo del numerador en la regla del cociente escribiendo `(u·v' − u'·v)/v²`, lo que cambia el signo de toda la respuesta.
  2. Restar mal exponentes negativos: en `x⁻²`, el nuevo exponente es `−2 − 1 = −3` (NO `−1`).
- **Agronomy Connection:** Agiliza todo el cálculo operativo requerido en optimización de dosis, análisis de costos medios/marginales en Economía Agrícola y cinemática en Física I.
- **Mastery Checklist (3):** Reescribo raíces y fracciones como potencias y las derivo sin fallar; aplico correctamente la regla del producto; uso la regla del cociente cuidando signos y paréntesis.
- **Practice Checks (2 — VERIFIED):**
  - `calc1-m4-c1` (`correctIndex: 3`): ¿Cuál es la derivada de `f(x) = 6√x − 4/x`?
    - `0`: `3/√x − 4/x²` | `1`: `6/√x + 4/x²` | `2`: `3√x + 4/x²` | `3`: **`3/√x + 4/x²`**
    - Explanation: `6x^(1/2) − 4x⁻¹` deriva en `6(1/2)x^(−1/2) − 4(−1)x⁻² = 3/√x + 4/x²`.
  - `calc1-m4-c2` (`correctIndex: 1`): Aplicando la regla del cociente a `h(x) = (3x − 1) ÷ (x + 2)`, ¿cuál es el valor exacto de `h'(0)`?
    - `0`: `5/4` | `1`: **`7/4`** | `2`: `3/2` | `3`: `−7/4`
    - Explanation: `h'(x) = [3(x + 2) − (3x − 1)(1)] ÷ (x + 2)² = 7 ÷ (x + 2)²`; en `x = 0`, `h'(0) = 7/4`.

---

### Módulo 5 (`calc1-m5`) — `Aplicado` · `23 min` · `#5c437d`
- **Title:** `Regla de la Cadena y Derivadas de Funciones Trascendentes`
- **Subtitle:** `Deriva funciones compuestas, exponenciales, logarítmicas y trigonométricas que gobiernan la biología y el clima agrícola.`
- **Objectives (3):**
  1. Identificar la función exterior `f` y la función interior `g` en expresiones compuestas y aplicar la regla de la cadena `f'(g(x))·g'(x)`.
  2. Derivar funciones exponenciales (`eᵘ`, `aᵘ`) y logarítmicas (`ln u`, `logₐ u`) aplicadas a degradación de agroquímicos y crecimiento exponencial.
  3. Derivar funciones trigonométricas (`sen u`, `cos u`, `tan u`) para analizar oscilaciones diarias de temperatura, radiación solar y fotoperiodo.
- **Field Hook:** En plantaciones de cardamomo en Cobán, Alta Verapaz, la degradación de residuos de fungicidas sigue un decaimiento exponencial `C(t) = C₀·e^(−kt)`, mientras la temperatura diurna y la humedad relativa oscilan como ondas sinusoidales `sen(ωt)`. Ninguna de estas curvas se deriva solo con polinomios: todas exigen regla de la cadena y derivadas trascendentes.
- **Key Terms (4):**
  1. `Regla de la Cadena`: `dy/dx = (dy/du)·(du/dx) = f'(g(x))·g'(x)`; multiplica la tasa externa por la tasa interna como engranajes acoplados.
  2. `Función Exponencial Natural (eˣ)`: única función (salvo múltiplo constante) cuya derivada es igual a sí misma: `d/dx(eˣ) = eˣ`; con cadena, `d/dx(eᵘ) = eᵘ·u'`.
  3. `Logaritmo Natural (ln x)`: función inversa de `eˣ` cuya derivada es `1/x` (con `x > 0`); en forma compuesta, `d/dx[ln(u)] = u'/u`.
  4. `Derivadas Trigonométricas (en radianes)`: `d/dx(sen x) = cos x`, `d/dx(cos x) = −sen x`, `d/dx(tan x) = sec²x` (siempre con ángulos en radianes).
- **Sections (3; highlight in Section 1):**
  1. `1. Regla de la cadena: derivar por capas de afuera hacia adentro` (2 párrafos: analogía de cebolla o engranajes; regla generalizada de la potencia `d/dx(uⁿ) = n·uⁿ⁻¹·u'`; por qué omitir `u'` es el error más caro en Cálculo I). **Highlight:** `'Regla práctica universal: cada vez que el argumento NO sea simplemente "x" (sino 4x, 3x²+5 o πt/12), al terminar de derivar la función externa SIEMPRE multiplica por la derivada de lo de adentro (u\').'`
  2. `2. Exponenciales y logaritmos: crecimiento, decaimiento y escalas` (2 párrafos: `d/dx(eᵘ) = eᵘ·u'`, base general `d/dx(aᵘ) = aᵘ·ln(a)·u'`, `d/dx[ln(u)] = u'/u`; interpretación del parámetro `k` en `C(t) = C₀·e^(−kt)` como tasa relativa proporcional de degradación de plaguicidas).
  3. `3. Funciones trigonométricas en ciclos climáticos y agroclimatología` (2 párrafos: las derivadas de `sen u`, `cos u`, `tan u` (y signo negativo en cofunciones `cos`, `cot`, `csc`); por qué en cálculo el ángulo DEBE estar en radianes — ej. ciclo térmico de 24 h con frecuencia `π/12 rad/h`).
- **Reference Table (4 cols × 6 rows):** `Tabla completa de derivadas trascendentes con regla de la cadena` — Headers: `['Función y = f(u)', 'Derivada dy/dx', 'Condición', 'Uso en agronomía']`
  - `uⁿ` | `n·uⁿ⁻¹ · u'` | `n ∈ ℝ` | Polinomios compuestos y potencias hidráulicas
  - `eᵘ` | `eᵘ · u'` | Ninguna | Degradación de plaguicidas y crecimiento microbiano
  - `aᵘ` | `aᵘ · ln(a) · u'` | `a > 0, a ≠ 1` | Duplicación poblacional `2^(t/T)`
  - `ln(u)` | `u' / u` | `u > 0` | Escalas logarítmicas, elasticidades y pH (`ln 10`)
  - `sen(u)` | `cos(u) · u'` | `u` en radianes | Oscilación diaria de temperatura y fotoperiodo
  - `cos(u)` / `tan(u)` | `−sen(u)·u'` / `sec²(u)·u'` | `u` en radianes | Radiación solar y pendientes topográficas
- **Formulas (3):**
  1. `Regla de la cadena` | `d/dx[f(g(x))] = f'(g(x)) · g'(x)   |   dy/dx = (dy/du)·(du/dx)` | Aplica de forma encadenada cuando hay 2 o más capas compuestas.
  2. `Exponencial y logaritmo compuestos` | `d/dx(eᵘ) = eᵘ · u'   |   d/dx[ln(u)] = u' ÷ u` | Recuerda: en `eᵘ` el exponente NO baja restando 1; la base `e` se conserva intacta.
  3. `Trigonométricas compuestas` | `d/dx[sen(u)] = cos(u)·u'   |   d/dx[cos(u)] = −sen(u)·u'` | El ángulo `u` debe expresarse en radianes (`2π rad = 360°`).
- **Worked Examples (3 — VERIFIED):**
  1. **Básico:** Deriva `f(x) = (4x² − 3x + 1)⁵` y `g(t) = 120·e^(−0.05t)`.
     - Steps: en `f`, `u = 4x² − 3x + 1` (`u' = 8x − 3`) ⇒ `5(4x² − 3x + 1)⁴·(8x − 3)`; en `g`, `u = −0.05t` (`u' = −0.05`) ⇒ `120·e^(−0.05t)·(−0.05) = −6·e^(−0.05t)`.
     - **Answer:** `f'(x) = 5(8x − 3)(4x² − 3x + 1)⁴` y `g'(t) = −6·e^(−0.05t)`
  2. **Intermedio:** Deriva `h(x) = ln(3x² + 5)` y el modelo térmico diurno `T(t) = 20 + 6·sen(πt / 12)` (`°C`, `t` en horas desde las 06:00).
     - Steps: para `h`, `u = 3x² + 5`, `u' = 6x` ⇒ `h'(x) = 6x ÷ (3x² + 5)`; para `T`, `u = πt/12`, `u' = π/12` ⇒ `T'(t) = 6·cos(πt/12)·(π/12) = (π/2)·cos(πt/12)` (a las 06:00, `T'(0) = π/2 ≈ 1.57 °C/h`).
     - **Answer:** `h'(x) = 6x ÷ (3x² + 5)` y `T'(t) = (π/2)·cos(πt / 12)`
  3. **Aplicado al Campo:** En cardamomo en Cobán, Alta Verapaz, el residuo foliar de un fungicida sigue `C(t) = 80·e^(−0.2t)` (ppm tras `t` días). Calcula la velocidad instantánea de degradación en `t = 0` y `t = 5` días (usa `e⁻¹ ≈ 0.3679`).
     - Steps: deriva con regla de la cadena `C'(t) = 80·(−0.2)·e^(−0.2t) = −16·e^(−0.2t)`; en `t = 0`: `C'(0) = −16 ppm/día`; en `t = 5`: `C'(5) = −16·e⁻¹ ≈ −16(0.3679) ≈ −5.89 ppm/día` (el signo negativo confirma degradación decreciente).
     - **Answer:** `C'(0) = −16 ppm/día` y `C'(5) ≈ −5.89 ppm/día`
- **Common Mistakes (2):**
  1. Derivar `e^(4x)` como `4x·e^(4x−1)` aplicando erróneamente la regla de potencias (en `eᵘ` la variable está en el EXPONENTE, no en la base).
  2. Olvidar el signo negativo al derivar `cos(u)` o escribir `d/dx[ln(5x² + 2)] = 1/(5x² + 2)` sin multiplicar por `u' = 10x`.
- **Agronomy Connection:** Imprescindible para cinética de degradación en Fitopatología y Toxicología, ciclos de radiación en Agroclimatología e integración por sustitución en Cálculo II.
- **Mastery Checklist (3):** Identifico la capa externa e interna y aplico la regla de la cadena sin omitir `u'`; derivo `eᵘ` y `ln(u)` con precisión; modelo tasas de cambio en ciclos sinusoidales de temperatura.
- **Practice Checks (2 — VERIFIED):**
  - `calc1-m5-c1` (`correctIndex: 0`): ¿Cuál es la derivada de `f(x) = ln(5x² + 2)`?
    - `0`: **`10x ÷ (5x² + 2)`** | `1`: `1 ÷ (5x² + 2)` | `2`: `5x ÷ (5x² + 2)` | `3`: `10x · ln(5x² + 2)`
    - Explanation: Con `u = 5x² + 2` (`u' = 10x`), `d/dx[ln(u)] = u'/u = 10x ÷ (5x² + 2)`.
  - `calc1-m5-c2` (`correctIndex: 1`): Una población inicial de esporas fúngicas en un lote húmedo crece según `N(t) = 500·e^(0.3t)` (`t` en días). ¿Cuál es la tasa instantánea de crecimiento en `t = 0`?
    - `0`: `500 esporas/día` | `1`: **`150 esporas/día`** | `2`: `0.3 esporas/día` | `3`: `1,500 esporas/día`
    - Explanation: `N'(t) = 500·(0.3)·e^(0.3t) = 150·e^(0.3t)`. En `t = 0`, `e⁰ = 1`, luego `N'(0) = 150 esporas/día`.

---

### Módulo 6 (`calc1-m6`) — `Avanzado` · `22 min` · `#874636`
- **Title:** `Derivación Implícita, Orden Superior, Diferenciales y Tasas Relacionadas`
- **Subtitle:** `Analiza ecuaciones donde y no está despejada, estima errores de medición con diferenciales y vincula velocidades en sistemas hidráulicos.`
- **Objectives (3):**
  1. Calcular `dy/dx` por derivación implícita en ecuaciones donde `x` e `y` están acopladas y obtener derivadas de segundo orden `f''(x)`.
  2. Aplicar diferenciales `dy = f'(x)·dx` para aproximar variaciones y propagar errores de medición en diámetros, áreas y volúmenes de frutos o parcelas.
  3. Resolver problemas de tasas relacionadas vinculando `dV/dt`, `dh/dt` y `dr/dt` en reservorios y sistemas de riego agrícola.
- **Field Hook:** En una finca de aguacate Hass en Sololá, el agua de fertirriego llena un reservorio cónico a caudal constante `dV/dt`, pero el nivel `h` NO sube a velocidad constante porque el área superficial se ensancha conforme sube el agua. Las tasas relacionadas y la derivación implícita conectan exactamente ambas velocidades.
- **Key Terms (4):**
  1. `Derivación Implícita`: técnica para derivar ecuaciones `F(x, y) = c` respecto a `x` tratando `y` como función de `x` y multiplicando por `dy/dx` cada término en `y`.
  2. `Derivada de Orden Superior (f''(x))`: derivada de la derivada (`d²y/dx²`); mide la aceleración del cambio y la concavidad de la curva.
  3. `Diferencial (dy)`: aproximación lineal `dy = f'(x)·dx` del cambio real `Δy` ante una variación pequeña `dx` en la entrada.
  4. `Tasas Relacionadas`: derivación respecto al tiempo `t` de una ecuación geométrica o física que enlaza dos o más magnitudes cambiantes.
- **Sections (3; highlight in Section 3):**
  1. `1. Derivación implícita y derivadas de segundo orden` (2 párrafos: cómo derivar `x² + y² = r²` o `x² + 3xy + y² = 11` aplicando regla del producto y cadena en cada término con `y`, agrupar `dy/dx` y despejar; significado de `f''(x)` como aceleración en Física y concavidad en curvas de rendimiento).
  2. `2. Diferenciales y propagación de error en mediciones de campo` (2 párrafos: de la recta tangente nace `Δy ≈ dy = f'(x)·dx`; error relativo `dy/y`: en un fruto esférico `V = (4/3)πr³`, un error de `2 %` al medir el radio produce un error aproximado de `3 × 2 % = 6 %` en el volumen!).
  3. `3. Método en 5 pasos para tasas relacionadas en hidráulica agrícola` (2 párrafos: 1) diagrama y variables dependientes de `t`; 2) ecuación geométrica relacionando variables — eliminando variables sobrantes con semejanza de triángulos si hace falta; 3) derivar implícitamente respecto a `t`; 4) sustituir los valores instantáneos DESPUÉS de derivar; 5) despejar la tasa buscada con unidades). **Highlight:** `'Regla crítica en tasas relacionadas: NUNCA sustituyas el valor instantáneo (como h = 3 m o r = 10 m) ANTES de derivar; si lo haces, la variable se vuelve constante y su derivada daría erróneamente cero.'`
- **Reference Table (4 cols × 5 rows):** `Fórmulas geométricas y sus tasas relacionadas respecto al tiempo t` — Headers: `['Geometría agrícola', 'Fórmula base', 'Derivada respecto a t', 'Aplicación en finca']`
  - Círculo (pivote/copa) | `A = πr²` | `dA/dt = 2πr · (dr/dt)` | Expansión de área regada o dosel
  - Esfera (fruto/gota) | `V = (4/3)πr³` | `dV/dt = 4πr² · (dr/dt)` | Crecimiento volumétrico de melón/cítricos
  - Cilindro (tanque vertical) | `V = πr²h` (`r` fijo) | `dV/dt = πr² · (dh/dt)` | Llenado de tanque cilíndrico de almacenamiento
  - Cono (`r = k·h`) | `V = (πk²/3)h³` | `dV/dt = πk²h² · (dh/dt)` | Reservorio cónico o tolva de granos
  - Triángulo rectángulo | `x² + y² = L²` | `2x(dx/dt) + 2y(dy/dt) = 2L(dL/dt)` | Desplazamiento de brazos mecánicos o escaleras
- **Formulas (3):**
  1. `Derivación implícita de yⁿ` | `d/dx(yⁿ) = n·yⁿ⁻¹ · (dy/dx)` | Aplica la regla de la cadena porque `y` depende implícitamente de `x`.
  2. `Aproximación por diferenciales` | `Δy ≈ dy = f'(x) · dx   |   Error relativo ≈ dy / y` | Estima cambios pequeños y propaga errores de calibrador o cinta métrica.
  3. `Relación en cono de razón r/h = k` | `V = (π/3)·k²·h³  ⇒  dV/dt = π·k²·h² · (dh/dt)` | Muestra que a caudal constante, `dh/dt` es mayor en el fondo (`h` pequeño) y más lento arriba.
- **Worked Examples (3 — VERIFIED):**
  1. **Básico:** Halla `dy/dx` para `x² + 3xy + y² = 11` y evalúa la pendiente en `(1, 2)`. Además calcula `f''(x)` para `f(x) = 2x⁴ − 5x³ + 6x`.
     - Steps: verifica `(1, 2)`: `1 + 6 + 4 = 11`; deriva implícitamente `2x + 3y + 3x(dy/dx) + 2y(dy/dx) = 0`; despeja `dy/dx = −(2x + 3y) ÷ (3x + 2y)` y evalúa en `(1, 2)` ⇒ `−8/7`; para `f`: `f'(x) = 8x³ − 15x² + 6` y `f''(x) = 24x² − 30x`.
     - **Answer:** `dy/dx = −(2x + 3y) ÷ (3x + 2y)`, en `(1, 2)` es `−8/7`; `f''(x) = 24x² − 30x`
  2. **Intermedio:** El radio de un fruto esférico (`V = (4/3)πr³`) crece de `r = 5 cm` a `r = 5.1 cm` (`dr = 0.1 cm`). Usa diferenciales para estimar el incremento de volumen `dV`.
     - Steps: deriva `V'(r) = 4πr²`; plantea `dV = 4πr²·dr`; sustituye `r = 5` y `dr = 0.1`: `dV = 4π(25)(0.1) = 10π ≈ 31.42 cm³`.
     - **Answer:** `dV = 10π ≈ 31.42 cm³`
  3. **Aplicado al Campo:** Un reservorio cónico invertido en Sololá para riego de aguacate Hass tiene radio superior `R = 2 m` y altura `H = 6 m` (`r = h/3`). Si recibe agua a `dV/dt = 0.8 m³/min`, ¿a qué velocidad sube el nivel `dh/dt` cuando `h = 3 m`?
     - Steps: sustituye `r = h/3` en `V = (1/3)πr²h` obteniendo `V = (π/27)h³`; deriva respecto a `t`: `dV/dt = (π/9)h²·(dh/dt)`; sustituye `dV/dt = 0.8` y `h = 3`: `0.8 = (π/9)(9)·(dh/dt) = π·(dh/dt)`; despeja `dh/dt = 0.8 ÷ π ≈ 0.255 m/min`.
     - **Answer:** `dh/dt = 0.8/π ≈ 0.255 m/min` (`25.5 cm/min`)
- **Common Mistakes (2):**
  1. Olvidar escribir `dy/dx` al derivar términos con `y` o no usar la regla del producto en términos mixtos como `3xy`.
  2. Sustituir `h = 3` antes de derivar en tasas relacionadas, destruyendo la dependencia temporal.
- **Agronomy Connection:** Conecta directamente con cinemática y fluidos en Física I–II, diseño de reservorios en Riego y Drenaje, y criterios de segunda derivada en el Módulo 7.
- **Mastery Checklist (3):** Derivo implícitamente incluyendo términos mixtos `x·y`; estimo variaciones volumétricas con diferenciales; resuelvo tasas relacionadas en reservorios y sistemas de riego.
- **Practice Checks (2 — VERIFIED):**
  - `calc1-m6-c1` (`correctIndex: 3`): Para la circunferencia `x² + y² = 25`, ¿cuál es el valor de `dy/dx` en el punto `(3, 4)` usando derivación implícita?
    - `0`: `4/3` | `1`: `3/4` | `2`: `−4/3` | `3`: **`−3/4`**
    - Explanation: Derivando `2x + 2y(dy/dx) = 0 ⇒ dy/dx = −x/y`. En `(3, 4)`, `dy/dx = −3/4`.
  - `calc1-m6-c2` (`correctIndex: 2`): El radio de un área circular regada (`A = πr²`) aumenta a razón de `dr/dt = 0.5 m/s`. ¿A qué razón cambia el área cubierta (`dA/dt`) cuando `r = 10 m`?
    - `0`: `5π m²/s` | `1`: `20π m²/s` | `2`: **`10π m²/s`** | `3`: `50π m²/s`
    - Explanation: `dA/dt = 2πr·(dr/dt) = 2π(10)(0.5) = 10π m²/s` (`≈ 31.42 m²/s`).

---

### Módulo 7 (`calc1-m7`) — `Profundización` · `24 min` · `#9c561e` · **[Diagram: `calculus_curves`]**
- **Title:** `Análisis de Curvas, Concavidad y Optimización de Dosis Agronómicas`
- **Subtitle:** `Encuentra máximos de rendimiento, mínimos de costo, puntos de inflexión y la dosis óptima física y económica de fertilización.`
- **Objectives (3):**
  1. Determinar intervalos de crecimiento/decrecimiento y números críticos aplicando el criterio de la primera derivada.
  2. Clasificar extremos locales, concavidad y puntos de inflexión mediante el criterio de la segunda derivada `f''(x)`.
  3. Calcular y comparar la dosis óptima física (`x* = b/(2c)`) frente a la dosis óptima económica (`Y'(x) = Pₓ/Pᵧ`) en curvas cuadráticas de fertilización.
- **Field Hook:** En ensayos de maíz y caña de azúcar en la Costa Sur (Escuintla), aplicar demasiado nitrógeno no solo desperdicia dinero sino que induce acame, toxicidad salina y menor rendimiento. El Cálculo Diferencial identifica con exactitud tanto el pico físico de cosecha como el punto de máxima rentabilidad neta por hectárea.
- **Key Terms (4):**
  1. `Número Crítico (c)`: valor en el dominio donde `f'(c) = 0` o `f'(c)` no existe; todo extremo local ocurre en un número crítico.
  2. `Criterio de la Segunda Derivada`: si `f'(c) = 0`, entonces `f''(c) < 0` garantiza un MÁXIMO local (cóncava hacia abajo) y `f''(c) > 0` garantiza un MÍNIMO local (cóncava hacia arriba).
  3. `Punto de Inflexión`: punto de la curva donde cambia el sentido de la concavidad (`f''` cambia de signo); marca la zona de rendimientos decrecientes o máxima velocidad de crecimiento.
  4. `Dosis Óptima Económica (xₑ)`: dosis donde el valor del producto marginal iguala el precio del insumo (`Pᵧ·Y'(x) = Pₓ`, es decir `Y'(x) = Pₓ/Pᵧ`); siempre es menor que la dosis máxima física `x*`.
- **Sections (3; highlight in Section 3):**
  1. `1. Números críticos, monotonía y criterio de la primera derivada` (2 párrafos: `f'(x) > 0` indica función creciente y `f'(x) < 0` decreciente; cómo el cambio de signo `+ → −` en `f'` revela un máximo local y `− → +` un mínimo local; tabla de signos).
  2. `2. Concavidad, criterio de la segunda derivada y puntos de inflexión` (2 párrafos: `f''(x) > 0` concavidad hacia arriba / forma de U; `f''(x) < 0` concavidad hacia abajo / forma de arco; verificación obligatoria de cambio de signo en `f''` para confirmar un punto de inflexión, pues `x⁴` tiene `f''(0) = 0` sin inflexión).
  3. `3. Optimización agronómica: máximo físico x* = b/(2c) vs. óptimo económico Y'(x) = Pₓ/Pᵧ` (2 párrafos: derivación completa de la curva cuadrática `Y(x) = a + bx − cx²` (`c > 0`): `Y'(x) = b − 2cx = 0 ⇒ x* = b/(2c)` y `Y''(x) = −2c < 0`; maximización de la utilidad `π(x) = Pᵧ·Y(x) − Pₓ·x − CF` ⇒ `π'(x) = 0 ⇒ Y'(x) = Pₓ/Pᵧ`, cuidando que `Y` y `x` estén en la misma unidad de superficie, p. ej. por hectárea). **Highlight:** `'Regla de oro de la economía agraria: NUNCA conviene fertilizar hasta el máximo físico x* = b/(2c), porque los últimos kilogramos de nitrógeno rinden menos de lo que cuestan. El máximo beneficio ocurre siempre un poco antes, donde Y\'(x) = Pₓ / Pᵧ.'`
- **Reference Table (4 cols × 5 rows):** `Resumen de criterios de 1.ª y 2.ª derivada para trazado y optimización` — Headers: `['Condición en f\' y f\'\'', 'Geometría de la curva', 'Clasificación', 'Interpretación agronómica']`
  - `f'(x) > 0` | Sube de izquierda a derecha | Creciente | Más dosis aún incrementa la cosecha
  - `f'(x) < 0` | Baja de izquierda a derecha | Decreciente | Exceso de insumo reduce rendimiento (toxicidad/acame)
  - `f'(c) = 0` y `f''(c) < 0` | Tangente horizontal, cóncava abajo | Máximo local | Pico máximo de rendimiento físico o utilidad
  - `f'(c) = 0` y `f''(c) > 0` | Tangente horizontal, cóncava arriba | Mínimo local | Costo unitario mínimo o mínimo de pérdidas
  - `f''` cambia de signo en `c` | Cambia concavidad (`∪ ↔ ∩`) | Punto de inflexión | Transición a rendimientos marginales decrecientes
- **Formulas (3):**
  1. `Máximo físico cuadrático` | `Y(x) = a + bx − cx²  ⇒  x* = b ÷ (2c)` | Con `c > 0`, `Y''(x) = −2c < 0` confirma máximo absoluto.
  2. `Dosis óptima económica` | `Y'(xₑ) = Pₓ ÷ Pᵧ  ⇒  xₑ = (b − Pₓ/Pᵧ) ÷ (2c)` | Requiere consistencia de área (`Y` en `qq/ha`, `x` en `kg/ha`, `Pₓ` en `Q/kg`, `Pᵧ` en `Q/qq`).
  3. `Criterio de 2.ª derivada` | `f'(c) = 0 y f''(c) < 0 ⇒ Máx  |  f'(c) = 0 y f''(c) > 0 ⇒ Mín` | Si `f''(c) = 0`, el criterio no decide y se usa el criterio de la 1.ª derivada.
- **Worked Examples (3 — VERIFIED):**
  1. **Básico:** Analiza `f(x) = x³ − 6x² + 9x + 2`: halla números críticos, máximo local, mínimo local y punto de inflexión.
     - Steps: `f'(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3) = 0 ⇒ x = 1, x = 3`; `f''(x) = 6x − 12`; en `x = 1`: `f''(1) = −6 < 0` ⇒ máximo `(1, 6)`; en `x = 3`: `f''(3) = +6 > 0` ⇒ mínimo `(3, 2)`; inflexión `6x − 12 = 0 ⇒ x = 2` (cambia de `−` a `+`) ⇒ `(2, 4)`.
     - **Answer:** `Máximo local (1, 6), mínimo local (3, 2), punto de inflexión (2, 4)`
  2. **Intermedio:** Un ensayo de maíz en la Costa Sur arrojó `Y(x) = 45 + 0.64x − 0.002x²` (`Y` en qq/ha, `x` en kg N/ha; la misma expresión algebraica aplica si `Y` está en qq/mz con `x` calibrado en kg N/mz). Halla la dosis de rendimiento máximo físico y el rendimiento máximo.
     - Steps: `Y'(x) = 0.64 − 0.004x = 0 ⇒ x* = 0.64 ÷ 0.004 = 160 kg N/ha` (coincide con `b/(2c)`); `Y''(x) = −0.004 < 0` confirma máximo; `Y(160) = 45 + 0.64(160) − 0.002(160²) = 45 + 102.4 − 51.2 = 96.2 qq/ha`.
     - **Answer:** `x* = 160 kg N/ha` y `Yₘₐₓ = 96.2 qq/ha`
  3. **Aplicado al Campo:** Con la misma función de maíz `Y(x) = 45 + 0.64x − 0.002x²` (`qq/ha` vs. `kg N/ha`), si el nitrógeno cuesta `Pₓ = Q12/kg N` y el maíz se vende a `Pᵧ = Q150/qq`, calcula la dosis óptima económica `xₑ` y el beneficio adicional frente a aplicar el máximo físico `160 kg N/ha`.
     - Steps: razón de precios `Pₓ/Pᵧ = 12 ÷ 150 = 0.08 qq/kg N`; iguala `Y'(x) = 0.64 − 0.004x = 0.08 ⇒ 0.004x = 0.56 ⇒ xₑ = 140 kg N/ha`; calcula `Y(140) = 45 + 89.6 − 39.2 = 95.4 qq/ha`; margen neto sobre nitrógeno: a `140 kg` es `150(95.4) − 12(140) = Q12,630/ha`, frente a `150(96.2) − 12(160) = Q12,510/ha` en `160 kg` (ganancia extra `+Q120/ha`).
     - **Answer:** `xₑ = 140 kg N/ha`, `Y(140) = 95.4 qq/ha` (aumenta la ganancia neta en `Q120/ha` respecto al máximo físico)
- **Common Mistakes (2):**
  1. Confundir el signo de `f''(c)`: recordar que `f''(c) < 0` es MÁXIMO (curva triste/arco `∩`), mientras `f''(c) > 0` es MÍNIMO (curva feliz/valle `∪`).
  2. Mezclar unidades de superficie (`qq/mz` con `kg N/ha`) al calcular la razón de precios `Pₓ/Pᵧ` sin convertir primero ambos a la misma área (`1 mz ≈ 0.70 ha`).
- **Agronomy Connection:** Es la herramienta central de Fertilidad de Suelos (curvas de respuesta NPK), Economía Agrícola (maximización de beneficios) y Diseños Experimentales (superficies de respuesta).
- **Mastery Checklist (3):** Clasifico máximos, mínimos y puntos de inflexión con `f'` y `f''`; hallo `x* = b/(2c)` en curvas cuadráticas; calculo la dosis óptima económica `Y'(x) = Pₓ/Pᵧ` respetando unidades.
- **Practice Checks (2 — VERIFIED):**
  - `calc1-m7-c1` (`correctIndex: 0`): Dada la curva de café `Y(x) = 20 + 0.48x − 0.0012x²` (`Y` en qq/ha, `x` en kg N/ha), ¿qué dosis `x*` maximiza el rendimiento físico?
    - `0`: **`200 kg N/ha`** | `1`: `100 kg N/ha` | `2`: `400 kg N/ha` | `3`: `240 kg N/ha`
    - Explanation: `Y'(x) = 0.48 − 0.0024x = 0 ⇒ x* = 0.48 ÷ 0.0024 = 200 kg N/ha` (con `Y'' = −0.0024 < 0`).
  - `calc1-m7-c2` (`correctIndex: 3`): En la función cúbica `f(x) = x³ − 9x² + 24x`, ¿en qué valor de `x` ocurre el punto de inflexión?
    - `0`: `x = 2` | `1`: `x = 4` | `2`: `x = 0` | `3`: **`x = 3`**
    - Explanation: `f'(x) = 3x² − 18x + 24` y `f''(x) = 6x − 18 = 0 ⇒ x = 3` (cambia de negativo a positivo en `x = 3`).

---

### Módulo 8 (`calc1-m8`) — `Dominio` · `24 min` · `#1c4f3d`
- **Title:** `Optimización Restringida, Curva Logística y Síntesis del Cálculo Diferencial`
- **Subtitle:** `Integra todas las herramientas del curso para diseñar cercos, reservorios de costo mínimo y predecir el pico de avance en curvas logísticas.`
- **Objectives (3):**
  1. Plantear y resolver problemas de optimización restringida eliminando variables mediante ecuaciones de enlace (perímetro, volumen o presupuesto fijo).
  2. Minimizar costos geométricos de reservorios, tuberías y estructuras agrícolas verificando extremos en el dominio físico.
  3. Analizar por derivación completa la curva logística `P(t) = K ÷ (1 + A·e^(−rt))` demostrando que su máxima tasa de crecimiento ocurre en `P = K/2`.
- **Field Hook:** Desde trazar potreros con cerca eléctrica junto a un río en Petén y construir reservorios cilíndricos de mínimo costo en Chimaltenango, hasta detectar la semana exacta en que una epidemia foliar o el crecimiento de frijol acelera al máximo, el ingeniero agrónomo integra límites, regla de la cadena y optimización en decisiones reales de ingeniería.
- **Key Terms (4):**
  1. `Función Objetivo`: magnitud que deseamos maximizar (área, volumen, utilidad) o minimizar (costo, lámina de material, distancia).
  2. `Ecuación de Restricción`: condición física o presupuestaria fija (ej. `2x + y = 240 m` o `πr²h = V`) que reduce el problema a una sola variable.
  3. `Curva Logística (Sigmoidal)`: modelo `P(t) = K ÷ (1 + A·e^(−rt))` que describe crecimiento biológico o epidémico limitado por una capacidad de carga `K`.
  4. `Extremo Absoluto en Dominio Práctico`: mejor solución global tras comparar números críticos y comportamiento en los extremos del intervalo factible.
- **Sections (3; highlight in Section 2):**
  1. `1. Protocolo maestro de optimización restringida en ingeniería agrícola` (2 párrafos: los 5 pasos universales — definir variables y dibujo; escribir función objetivo; usar la restricción para expresar todo en una sola variable y delimitar el dominio físico; derivar e igualar a cero; confirmar máximo/mínimo con `f''` o extremos del intervalo).
  2. `2. Diseño económico de infraestructura: cercos y reservorios` (2 párrafos: por qué un cerco de 3 lados contra un río optimiza en proporción `y = 2x` en lugar de un cuadrado; por qué un reservorio cilíndrico abierto sin tapa de costo uniforme minimiza lámina exactamente cuando `h = r`). **Highlight:** `'Conclusión de ingeniería verificada por cálculo: en un tanque cilíndrico abierto de costo uniforme, la mínima superficie de lámina ocurre SIEMPRE cuando la altura iguala al radio (h = r), y en un cerco rectangular de 3 lados contra un río, el lado paralelo al río debe medir exactamente el doble del ancho (y = 2x).'`
  3. `3. Análisis completo de la curva logística y puente hacia Cálculo II` (2 párrafos: comportamiento asintótico `lim(t→∞) P(t) = K`; demostración de que `P'(t) = r·P·(1 − P/K)` alcanza su pico en `P = K/2` donde `P''(t) = 0`, revelando la ventana crítica de monitoreo en MIP y fertilización; cierre del curso conectando la derivada como tasa instantánea con la integral de Cálculo II como acumulación total).
- **Reference Table (4 cols × 5 rows):** `Catálogo de problemas integradores de optimización y modelado` — Headers: `['Problema de campo', 'Función objetivo', 'Restricción', 'Condición óptima']`
  - Potrero junto a río (3 lados) | `Max A = x·y` | `2x + y = L` | `x = L/4`, `y = L/2` (`y = 2x`)
  - Vivero cerrado (4 lados) | `Max A = x·y` | `2x + 2y = L` | Cuadrado `x = y = L/4`
  - Tanque cilíndrico abierto | `Min S = πr² + 2πrh` | `πr²h = V` | `r = h = ∛(V/π)`
  - Dosis económica de N | `Max π = PᵧY(x) − Pₓx` | `x ≥ 0` | `Y'(xₑ) = Pₓ/Pᵧ`
  - Curva logística biológica | `Max velocidad P'(t)` | `0 < P < K` | Inflexión en `P = K/2`, `P'ₘₐₓ = rK/4`
- **Formulas (3):**
  1. `Tanque cilíndrico abierto óptimo` | `S(r) = πr² + 2V/r  ⇒  S'(r) = 2πr − 2V/r² = 0  ⇒  r = h = ∛(V/π)` | `S''(r) = 2π + 4V/r³ > 0` confirma mínimo absoluto para todo `r > 0`.
  2. `Modelo logístico y tasa máxima` | `P(t) = K ÷ (1 + A·e^(−rt))   |   t* = ln(A) ÷ r   |   P(t*) = K/2` | En `t*` la velocidad instantánea alcanza su pico `P'(t*) = r·K ÷ 4`.
  3. `Esquema de optimización restringida` | `Objetivo F(x, y) + Restricción g(x, y) = C  ⇒  f(x)  ⇒  f'(x) = 0` | Siempre verifica signo de `f''(x)` y consistencia dimensional de la respuesta.
- **Worked Examples (3 — VERIFIED):**
  1. **Básico:** En Petén se cuenta con `240 m` de cerca eléctrica para cercar un potrero rectangular apoyado sobre un río recto (solo se cercan 3 lados: `2x + y = 240`). Halla las dimensiones y el área máxima.
     - Steps: despeja `y = 240 − 2x`; sustituye en el área `A(x) = x(240 − 2x) = 240x − 2x²` para `0 < x < 120`; deriva `A'(x) = 240 − 4x = 0 ⇒ x = 60 m`, `y = 120 m`; verifica `A''(x) = −4 < 0` (máximo) y calcula `Aₘₐₓ = 60 × 120 = 7,200 m²`.
     - **Answer:** `60 m × 120 m`, área máxima `7,200 m²`
  2. **Intermedio:** Se construye un reservorio cilíndrico abierto (sin tapa) en Chimaltenango de volumen fijo `V = 64π m³` (`≈ 201.1 m³`). Halla `r` y `h` que minimizan el área total de lámina `S = πr² + 2πrh`.
     - Steps: de `πr²h = 64π` despeja `h = 64/r²`; sustituye `S(r) = πr² + 128π/r`; deriva `S'(r) = 2πr − 128π/r² = 0 ⇒ 2r³ = 128 ⇒ r³ = 64 ⇒ r = 4 m`, luego `h = 64/16 = 4 m`; confirma `S''(4) = 2π + 256π/64 = 6π > 0` (mínimo) y `Sₘᵢₙ = 48π ≈ 150.80 m²`.
     - **Answer:** `r = 4 m`, `h = 4 m`, superficie mínima `48π ≈ 150.80 m²`
  3. **Aplicado al Campo:** El desarrollo del área foliar (%) de un lote de frijol negro sigue `P(t) = 100 ÷ (1 + 9·e^(−0.5t))` (`t` en semanas). Determina en qué porcentaje `P` y en qué semana `t*` ocurre la máxima tasa de crecimiento, y cuánto vale esa tasa máxima.
     - Steps: identifica `K = 100`, `A = 9`, `r = 0.5`; por propiedad logística (`P''(t) = 0`), la inflexión ocurre cuando `9·e^(−0.5t) = 1 ⇒ P = 100/2 = 50 %`; despeja `e^(0.5t) = 9 ⇒ 0.5t = ln(9) ⇒ t* = 2·ln(9) ≈ 4.39 semanas`; calcula la tasa máxima `P'(t*) = r·(K/4) = 0.5 × 25 = 12.5 %/semana`.
     - **Answer:** `P = 50 %` en `t* = 2·ln(9) ≈ 4.39 semanas`, con velocidad máxima `12.5 %/semana`
- **Common Mistakes (2):**
  1. Asumir por intuición que el óptimo de un rectángulo de 3 lados es un cuadrado (`80 × 80` daría solo `6,400 m²` frente a los `7,200 m²` óptimos).
  2. Derivar la función objetivo sin sustituir antes la ecuación de restricción (dejando dos variables independientes mezcladas).
- **Agronomy Connection:** Prepara directamente para Cálculo II (integración de caudales y áreas), Hidráulica Agrícola, Manejo Integrado de Plagas (curvas logísticas epidémicas) y Evaluación de Proyectos.
- **Mastery Checklist (3):** Traduzco restricciones de campo a funciones objetivo de una variable; minimizo superficies de reservorios y maximizo áreas cercadas; identifico el punto de inflexión y tasa máxima de una curva logística.
- **Practice Checks (2 — VERIFIED):**
  - `calc1-m8-c1` (`correctIndex: 2`): Con `160 m` de malla se cerca un vivero rectangular contra un muro existente (solo 3 lados: `2x + y = 160`). ¿Cuál es el área máxima posible?
    - `0`: `1,600 m²` | `1`: `2,400 m²` | `2`: **`3,200 m²`** | `3`: `6,400 m²`
    - Explanation: `A(x) = x(160 − 2x) ⇒ A'(x) = 160 − 4x = 0 ⇒ x = 40 m`, `y = 80 m`, luego `Aₘₐₓ = 40 × 80 = 3,200 m²`.
  - `calc1-m8-c2` (`correctIndex: 1`): En un modelo logístico `P(t) = K ÷ (1 + A·e^(−rt))`, ¿en qué nivel `P` ocurre el punto de inflexión (máxima velocidad de crecimiento o avance epidémico)?
    - `0`: `Cuando P = K (en el techo máximo)`
    - `1`: **`Cuando P = K/2 (a la mitad de la capacidad de carga)`**
    - `2`: `Cuando P = 0 (al inicio exacto del ciclo)`
    - `3`: `Cuando P = K/4 (al primer cuarto de la capacidad)`
    - Explanation: En toda curva logística, `P''(t) = 0` exactamente cuando `P = K/2`, donde el crecimiento alcanza su velocidad máxima `rK/4`.

---

## 4. Verified 8-Question `approvalExam` (`ex-calc1-1`..`ex-calc1-8`, Balance Exacto `[2, 2, 2, 2]`)

All 8 items MUST include `courseName: 'Cálculo I'`.

| ID | Mod | `correctIndex` | Question | Options `[0, 1, 2, 3]` | Verified Explanation |
|---|---:|---:|---|---|---|
| `ex-calc1-1` | M1 | **`1`** | La altura de un cultivo sigue `H(t) = t² + 4t` (cm, `t` en semanas). ¿Cuál es la tasa de cambio promedio entre `t = 1` y `t = 5` semanas? | `['8 cm/semana', '10 cm/semana', '12 cm/semana', '40 cm/semana']` | `H(1) = 5`, `H(5) = 45`; `(45 − 5) ÷ (5 − 1) = 40 ÷ 4 = 10 cm/semana`. |
| `ex-calc1-2` | M2 | **`3`** | Calcula el límite `lim(x→3) (x² − 9) ÷ (x − 3)`: | `['0', '3', '9', '6']` | Factorizando: `(x − 3)(x + 3) ÷ (x − 3) = x + 3`; evaluando en `x = 3` da `6`. |
| `ex-calc1-3` | M3 | **`0`** | ¿Cuál es la pendiente de la recta tangente a `f(x) = 2x² − 5x + 3` en `x = 4`? | `['11', '15', '16', '3']` | `f'(x) = 4x − 5`; evaluando en `x = 4` se obtiene `4(4) − 5 = 11`. |
| `ex-calc1-4` | M4 | **`2`** | ¿Cuál es la primera derivada de `f(x) = 4x³ − 3x² + 8x − 12`? | `['12x² − 3x + 8', '4x² − 6x + 8', '12x² − 6x + 8', '12x³ − 6x² + 8']` | Regla de potencias término a término: `12x² − 6x + 8 − 0 = 12x² − 6x + 8`. |
| `ex-calc1-5` | M5 | **`3`** | Aplicando la regla de la cadena a `f(x) = e^(4x)`, ¿cuál es `f'(x)`? | `['e^(4x)', '4x·e^(4x−1)', '(1/4)·e^(4x)', '4·e^(4x)']` | `d/dx(eᵘ) = eᵘ·u'`, con `u = 4x` y `u' = 4` ⇒ `4·e^(4x)`. |
| `ex-calc1-6` | M6 | **`1`** | Si `f(x) = 3x⁴ − 2x³ + 5x`, ¿cuál es su segunda derivada `f''(x)`? | `['12x³ − 6x² + 5', '36x² − 12x', '36x² − 6x', '12x² − 12x']` | `f'(x) = 12x³ − 6x² + 5`; derivando de nuevo: `f''(x) = 36x² − 12x`. |
| `ex-calc1-7` | M7 | **`0`** | En la curva `Y(x) = 30 + 0.80x − 0.0025x²` (`Y` en qq/ha, `x` en kg N/ha), ¿qué dosis maximiza el rendimiento físico? | `['160 kg N/ha', '320 kg N/ha', '80 kg N/ha', '200 kg N/ha']` | `Y'(x) = 0.80 − 0.005x = 0 ⇒ x* = 0.80 ÷ 0.005 = 160 kg N/ha` (`Y'' < 0`). |
| `ex-calc1-8` | M8 | **`2`** | Un depósito cilíndrico abierto (sin tapa) de volumen fijo `V = 27π m³` minimiza su superficie `S = πr² + 2πrh` cuando `r` vale: | `['r = 9 m', 'r = 6 m', 'r = 3 m', 'r = 1.5 m']` | `h = 27/r²`, `S(r) = πr² + 54π/r`, `S'(r) = 2πr − 54π/r² = 0 ⇒ r³ = 27 ⇒ r = 3 m`. |

---

## 5. Verification Method & Caveats

- **Mathematical Verification Performed:** Executed an automated Python finite-difference and exact-arithmetic verification script checking all **24 worked examples**, **16 `practiceChecks`**, and **8 `approvalExam`** questions (`num_diff`, `num_diff2`, left/right limit checks within `1e-5`, exact algebraic identities, logistic inflection `P''(t*) = 0`, economic profit comparison `Q12,630 − Q12,510 = +Q120/ha`), plus assertions confirming `practiceChecks` `correctIndex` distribution `[4, 4, 4, 4]`, `approvalExam` `[2, 2, 2, 2]`, combined `[6, 6, 6, 6]`, and zero consecutive identical answer indices. All assertions exited with code `0`.
- **Builder Checklist after implementing `src/courses/calculo1Course.ts`:**
  1. Keep total file depth at ~1,000–1,120 lines (full 2-paragraph explanations per section, rich Guatemalan agronomy detail, crisp Unicode math).
  2. Confirm `/usr/local/bun/bin/bun run typecheck` passes cleanly.
  3. Re-run structural, MCQ balance (`[4,4,4,4]` / `[2,2,2,2]`), 6-digit hex `accentHue`, unique ID prefix (`calc1`), and zero banned-term checks against `src/courses/calculo1Course.ts`.
- **Caveats:** `sympy` is not installed in the VM's Python environment, so verification used exact `fractions.Fraction` arithmetic + high-precision central finite differences (`h = 1e-6` for `f'`, `h = 1e-4` for `f''`, `±1e-6` for two-sided limits) across multiple test points per expression.
