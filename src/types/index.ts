// Translation types
export interface TranslationResult {
  french: string;
  pronunciation: string;
  ipa: string;
  notes: string[];
}

export interface SpeechTranslationResult extends TranslationResult {
  naturalFrench: string;
}

// Curriculum types
export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface Topic {
  id: string;
  title: string;
  description: string;
  exerciseTypes: ExerciseType[];
}

export interface Level {
  id: CEFRLevel;
  emoji: string;
  label: string;
  description: string;
  color: string;
  bgColor: string;
  topics: Topic[];
}

// Exercise types
export type ExerciseType = 'flashcard' | 'multiple-choice' | 'fill-in-blank';

export interface FlashcardExercise {
  type: 'flashcard';
  id: string;
  front: string;
  back: string;
  pronunciation?: string;
  example?: string;
}

export interface MultipleChoiceExercise {
  type: 'multiple-choice';
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface FillInBlankExercise {
  type: 'fill-in-blank';
  id: string;
  sentence: string; // Use ___ for blank
  answer: string;
  hint?: string;
  translation?: string;
}

export type Exercise = FlashcardExercise | MultipleChoiceExercise | FillInBlankExercise;

// Progress types
export interface UserProgress {
  completedTopics: string[];
  xp: number;
  streak: number;
  lastActiveDate: string;
}
