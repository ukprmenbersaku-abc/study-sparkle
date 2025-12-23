export type SchoolCategory = 'elementary' | 'junior_high' | 'high_school';

export interface Grade {
  id: string;
  name: string;
  category: SchoolCategory;
  shortName: string;
}

export interface MathTopic {
  id: string;
  name: string;
  iconKey: string; // Changed from emoji to iconKey
  description: string;
  color: string;
}

export interface GeneratedProblem {
  question: string;
  type: 'numeric' | 'multiple-choice';
  options?: string[];
  correctAnswer: string;
  hint: string;
  explanation: string;
}

export interface UserSettings {
  kanjiMode: 'standard' | 'hiragana';
}

export interface UserState {
  xp: number;
  level: number;
  gradeId: string | null;
  streak: number;
  settings: UserSettings;
}