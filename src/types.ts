export type Tier = 'foundation' | 'higher';
export type Stream = 'combined' | 'triple';

export interface Flashcard {
  question: string;
  answer: string;
}

export interface ExamQuestion {
  question: string;
  answer: string;
  marks: number;
  tier: Tier;
  stream: Stream;
  tip?: string;
}

export interface Topic {
  id: string;
  title: string;
  notes: string[];
  examQuestions: ExamQuestion[];
  flashcards: Flashcard[];
  tier: Tier;
  stream: Stream;
}

export interface Paper {
  id: string;
  title: string;
  subject: 'biology' | 'chemistry' | 'physics';
  topics: Topic[];
}

export interface MathFormula {
  name: string;
  formula: string;
  notes: string;
}

export interface Practical {
  title: string;
  subject: 'biology' | 'chemistry' | 'physics';
  paper: 1 | 2;
  variables: {
    iv: string;
    dv: string;
    cv: string[];
  };
  method: string[];
  tips: string[];
  diagram?: string;
}

export type Subject = 'biology' | 'chemistry' | 'physics';
export type GradeLevel = '4-5' | '5-7' | '7+';

export interface WorkbookQuestion {
  id: string;
  question: string;
  answer: string;
  marks: number;
  grade: GradeLevel;
  stream: Stream;
  subject: Subject;
  topic: string;
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  subject: Subject | 'general';
}
