export type LanguageMode = 'en' | 'hi' | 'both';

export type GradeNumber = 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type StreamId = 'general' | 'science' | 'commerce' | 'humanities';

export interface BilingualText {
  en: string;
  hi: string;
}

export type QuestionDifficulty = 'Foundation' | 'Standard' | 'Exam';

export interface QuizQuestion {
  id: string;
  chapterId: string;
  chapterTitle: BilingualText;
  subjectId: string;
  classNum: GradeNumber | 'jnvst-6' | 'jnvst-9';
  section?: string;
  prompt: BilingualText;
  options: [BilingualText, BilingualText, BilingualText, BilingualText];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: BilingualText;
  difficulty: QuestionDifficulty;
  marks?: number;
}

export interface FormulaItem {
  label: BilingualText;
  expression: string;
  note: BilingualText;
}

export interface ChapterRevisionNotes {
  overview: BilingualText;
  keyPoints: BilingualText[];
  formulasOrTerms: FormulaItem[];
  examTips: BilingualText[];
  commonMistake: BilingualText;
}

export interface ChapterDefinition {
  id: string;
  number: number;
  classNum: GradeNumber;
  subjectId: string;
  title: BilingualText;
  term: 1 | 2;
  estimatedMinutes: number;
  weightage: string;
  youtubeTopicQuery: string;
  customVideoId?: string;
  notes: ChapterRevisionNotes;
  questions: QuizQuestion[];
}

export interface SubjectDefinition {
  id: string;
  classNum: GradeNumber;
  stream: StreamId;
  code: string;
  title: BilingualText;
  bookTitle: BilingualText;
  description: BilingualText;
  chapters: ChapterDefinition[];
}

export type MockTestCategory = 'cbse-subject' | 'cbse-term' | 'jnvst-6' | 'jnvst-9';

export interface MockSectionDef {
  id: string;
  title: BilingualText;
  questionIds: string[];
}

export interface MockTestConfig {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  category: MockTestCategory;
  classNum: GradeNumber | 'jnvst-6' | 'jnvst-9';
  subjectId?: string;
  durationMinutes: number;
  totalMarks: number;
  marksPerQuestion: number;
  sections: MockSectionDef[];
  questions: QuizQuestion[];
}

export interface ChapterAccuracyRecord {
  chapterId: string;
  chapterTitle: BilingualText;
  correct: number;
  total: number;
}

export interface TestAttempt {
  id: string;
  mode: 'chapter-practice' | 'chapter-timed' | 'cbse-mock' | 'jnvst-mock';
  title: BilingualText;
  classNum: GradeNumber | 'jnvst-6' | 'jnvst-9';
  subjectId?: string;
  chapterId?: string;
  score: number;
  totalMarks: number;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  timeTakenSeconds: number;
  completedAt: string;
  chapterBreakdown: ChapterAccuracyRecord[];
}

export interface BookmarkedQuestionRecord {
  question: QuizQuestion;
  savedAt: string;
}

export interface StudentProgressState {
  version: number;
  activeClass: GradeNumber;
  language: LanguageMode;
  revisedChapters: Record<string, string>;
  bookmarkedQuestions: Record<string, BookmarkedQuestionRecord>;
  testAttempts: TestAttempt[];
  studyActivityDates: string[];
}
