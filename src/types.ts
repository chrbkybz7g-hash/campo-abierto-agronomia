export type AgronomyArea =
  | 'Suelos y Nutrición'
  | 'Sanidad Vegetal'
  | 'Agua y Clima'
  | 'Producción de Cultivos'
  | 'Gestión y Tecnología'
  | 'Ciencias Básicas';

export const AGRONOMY_AREAS: AgronomyArea[] = [
  'Suelos y Nutrición',
  'Sanidad Vegetal',
  'Agua y Clima',
  'Producción de Cultivos',
  'Gestión y Tecnología',
  'Ciencias Básicas'
];

export type ResourceType = 'guia' | 'video' | 'documento' | 'presentacion' | 'ejercicio';

export const RESOURCE_TYPES: { id: ResourceType; label: string; plural: string }[] = [
  { id: 'guia', label: 'Guía', plural: 'Guías' },
  { id: 'video', label: 'Video', plural: 'Videos' },
  { id: 'documento', label: 'Documento', plural: 'Documentos' },
  { id: 'presentacion', label: 'Presentación', plural: 'Presentaciones' },
  { id: 'ejercicio', label: 'Ejercicio / Problema', plural: 'Ejercicios y Problemas' }
];

export type DifficultyLevel = '' | 'Básico' | 'Intermedio' | 'Avanzado';

export interface Course {
  id: string;
  cycle: number;
  order: number;
  name: string;
  area: AgronomyArea;
  summary: string;
}

export interface Article {
  id: string;
  resourceType?: ResourceType;
  title: string;
  summary: string;
  body: string;
  solutionSteps?: string;
  difficulty?: DifficultyLevel;
  resourceUrl?: string;
  area: AgronomyArea;
  cycle: number;
  courseName?: string;
  instagramUrl?: string;
  published: boolean;
  ownerId: string;
  authorName: string;
  createdAt: string;
  updatedAt: string;
}

export interface Question {
  id: string;
  topic: string;
  details: string;
  area: AgronomyArea;
  courseName?: string;
  crop?: string;
  instagramHandle?: string;
  isPublic: boolean;
  ownerId: string;
  authorName: string;
  createdAt: string;
}

export interface Answer {
  id: string;
  questionId: string;
  body: string;
  ownerId: string;
  authorName: string;
  createdAt: string;
}

export interface Calculation {
  id: string;
  toolType: 'fertilization' | 'irrigation';
  label: string;
  summary: string;
  crop: string;
  areaHa: number;
  ownerId: string;
  createdAt: string;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  hint?: string;
  tag?: string;
}

export interface QuizQuestionItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  courseName?: string;
}

export interface StudyDeckRecord {
  id: string;
  title: string;
  area: AgronomyArea;
  courseName?: string;
  sourceTitle?: string;
  cardsJson: string;
  cardCount: number;
  masteredCount: number;
  quizBestScore: number;
  isPublic: boolean;
  ownerId: string;
  authorName: string;
  createdAt: string;
  updatedAt: string;
}

export type ActiveTab =
  | 'guias'
  | 'pensum'
  | 'estudio'
  | 'herramientas'
  | 'consultas'
  | 'publicar'
  | 'admin';

export interface SiteConfig {
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  heroImage: string;
  announcementBanner?: string;
  instagramTitle: string;
  instagramSubtitle: string;
  updatedAt?: string;
  updatedBy?: string;
}

export interface CourseContentOverride {
  courseKey: string;
  courseName: string;
  tagline?: string;
  estimatedHours?: string;
  coverImage?: string;
  modulesJson?: string;
  updatedAt?: string;
  updatedBy?: string;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  targetType: 'siteConfig' | 'course' | 'courseContent' | 'article' | 'question' | 'answer';
  targetId: string;
  summary: string;
  actorEmail: string;
  actorName: string;
  createdAt: string;
}

