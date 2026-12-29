import type { QuizQuestionItem } from './types';
import { ALGEBRA_SUPERIOR_COURSE } from './courses/algebraCourse';
import { BIOLOGIA_GENERAL_COURSE } from './courses/biologiaCourse';
import { DESARROLLO_HUMANO_COURSE } from './courses/desarrolloHumanoCourse';
import { DIBUJO_CAD_COURSE } from './courses/dibujoCadCourse';
import { PRACTICAS_AGRONOMICAS_1_COURSE } from './courses/practicasAgronomicas1Course';
import { QUIMICA_INORGANICA_COURSE } from './courses/quimicaInorganicaCourse';
import { ANATOMIA_VEGETAL_COURSE } from './courses/anatomiaVegetalCourse';
import { CALCULO_1_COURSE } from './courses/calculo1Course';
import { COMUNICACION_CIENTIFICA_COURSE } from './courses/comunicacionCientificaCourse';
import { ENTOMOLOGIA_GENERAL_COURSE } from './courses/entomologiaGeneralCourse';
import { PRACTICAS_AGRONOMICAS_2_COURSE } from './courses/practicasAgronomicas2Course';
import { QUIMICA_ORGANICA_COURSE } from './courses/quimicaOrganicaCourse';

export type ModuleLevel =
  | 'Desde Cero'
  | 'Introducción'
  | 'Fundamentos'
  | 'Intermedio'
  | 'Aplicado'
  | 'Avanzado'
  | 'Profundización'
  | 'Dominio';

export interface KeyTermItem {
  term: string;
  definition: string;
}

export interface ModuleConceptSection {
  heading: string;
  paragraphs: string[];
  highlight?: string;
}

export interface ModuleReferenceTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ModuleFormulaItem {
  label: string;
  expression: string;
  note: string;
}

export interface ModuleWorkedExample {
  level: 'Básico' | 'Intermedio' | 'Aplicado al Campo';
  problem: string;
  steps: string[];
  answer: string;
}

export interface ModuleMistakeItem {
  mistake: string;
  correction: string;
}

export interface ModulePracticeCheck {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ProgressiveModule {
  id: string;
  number: number;
  level: ModuleLevel;
  readingTime: string;
  accentHue: string;
  title: string;
  subtitle: string;
  objectives: string[];
  fieldHook: string;
  keyTerms: KeyTermItem[];
  sections: ModuleConceptSection[];
  referenceTable: ModuleReferenceTable;
  formulas: ModuleFormulaItem[];
  workedExamples: ModuleWorkedExample[];
  commonMistakes: ModuleMistakeItem[];
  agronomyConnection: string;
  masteryChecklist: string[];
  practiceChecks: ModulePracticeCheck[];
}

export interface DeepProgressiveCourse {
  courseName: string;
  tagline: string;
  estimatedHours: string;
  modules: ProgressiveModule[];
  approvalExam: QuizQuestionItem[];
}

export const DEEP_PROGRESSIVE_COURSES: Record<string, DeepProgressiveCourse> = {
  'álgebra superior': ALGEBRA_SUPERIOR_COURSE,
  'biología general': BIOLOGIA_GENERAL_COURSE,
  'desarrollo humano y profesional': DESARROLLO_HUMANO_COURSE,
  'dibujo asistido por computadora para agronomía': DIBUJO_CAD_COURSE,
  'prácticas agronómicas i': PRACTICAS_AGRONOMICAS_1_COURSE,
  'química inorgánica': QUIMICA_INORGANICA_COURSE,
  'anatomía y morfología vegetal': ANATOMIA_VEGETAL_COURSE,
  'cálculo i': CALCULO_1_COURSE,
  'comunicación científica': COMUNICACION_CIENTIFICA_COURSE,
  'entomología general': ENTOMOLOGIA_GENERAL_COURSE,
  'prácticas agronómicas ii': PRACTICAS_AGRONOMICAS_2_COURSE,
  'química orgánica': QUIMICA_ORGANICA_COURSE
};
