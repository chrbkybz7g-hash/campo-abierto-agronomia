export interface SyllabusTopic {
  title: string;
  summary: string;
  keyFormula: string;
  application: string;
}

export const COURSE_SYLLABUS: Record<string, SyllabusTopic[]>;
