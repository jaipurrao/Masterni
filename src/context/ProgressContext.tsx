import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  BilingualText,
  GradeNumber,
  LanguageMode,
  QuizQuestion,
  StudentProgressState,
  SubjectDefinition,
  TestAttempt,
} from '../types/curriculum';

const STORAGE_KEY = 'masterni_student_progress_v1';

const DEFAULT_STATE: StudentProgressState = {
  version: 1,
  activeClass: 10,
  language: 'en',
  revisedChapters: {},
  bookmarkedQuestions: {},
  testAttempts: [],
  studyActivityDates: [],
};

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function loadInitialState(): StudentProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    const validGrade = [4, 5, 6, 7, 8, 9, 10, 11, 12].includes(Number(parsed.activeClass))
      ? (Number(parsed.activeClass) as GradeNumber)
      : 10;
    const validLang: LanguageMode =
      parsed.language === 'en' || parsed.language === 'hi' || parsed.language === 'both'
        ? parsed.language
        : 'en';

    return {
      version: 1,
      activeClass: validGrade,
      language: validLang,
      revisedChapters:
        parsed.revisedChapters && typeof parsed.revisedChapters === 'object'
          ? parsed.revisedChapters
          : {},
      bookmarkedQuestions:
        parsed.bookmarkedQuestions && typeof parsed.bookmarkedQuestions === 'object'
          ? parsed.bookmarkedQuestions
          : {},
      testAttempts: Array.isArray(parsed.testAttempts) ? parsed.testAttempts : [],
      studyActivityDates: Array.isArray(parsed.studyActivityDates) ? parsed.studyActivityDates : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function computeStreak(dates: string[]): number {
  if (dates.length === 0) return 0;
  const uniqueSet = new Set(dates);
  let streak = 0;
  const cursor = new Date();
  const todayStr = getTodayIsoDate();

  // If user studied today, start from today; else allow yesterday so streak stays alive
  if (!uniqueSet.has(todayStr)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${d}`;
    if (uniqueSet.has(key)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export interface WeakChapterInsight {
  chapterId: string;
  chapterTitle: BilingualText;
  accuracy: number;
  correct: number;
  total: number;
}

interface ProgressContextValue {
  state: StudentProgressState;
  studyStreak: number;
  weakChapters: WeakChapterInsight[];
  toastMessage: string | null;
  showToast: (msg: string) => void;
  setLanguage: (lang: LanguageMode) => void;
  setActiveClass: (grade: GradeNumber) => void;
  toggleChapterRevised: (chapterId: string) => void;
  isChapterRevised: (chapterId: string) => boolean;
  toggleBookmark: (question: QuizQuestion) => void;
  isBookmarked: (questionId: string) => boolean;
  recordTestAttempt: (attempt: Omit<TestAttempt, 'id' | 'completedAt'>) => TestAttempt;
  getChapterBestPercentage: (chapterId: string) => number | null;
  getSubjectMastery: (subject: SubjectDefinition) => {
    revisedCount: number;
    totalChapters: number;
    avgScore: number | null;
    masteryPercent: number;
  };
  exportProgressJson: () => string;
  importProgressJson: (rawJson: string) => { ok: boolean; error?: string };
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StudentProgressState>(loadInitialState);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addTodayActivity = (dates: string[]): string[] => {
    const today = getTodayIsoDate();
    return dates.includes(today) ? dates : [...dates, today];
  };

  const setLanguage = useCallback((language: LanguageMode) => {
    setState((prev) => ({ ...prev, language }));
  }, []);

  const setActiveClass = useCallback((activeClass: GradeNumber) => {
    setState((prev) => ({ ...prev, activeClass }));
  }, []);

  const toggleChapterRevised = useCallback(
    (chapterId: string) => {
      setState((prev) => {
        const nextRevised = { ...prev.revisedChapters };
        const already = Boolean(nextRevised[chapterId]);
        if (already) {
          delete nextRevised[chapterId];
        } else {
          nextRevised[chapterId] = new Date().toISOString();
        }
        return {
          ...prev,
          revisedChapters: nextRevised,
          studyActivityDates: already ? prev.studyActivityDates : addTodayActivity(prev.studyActivityDates),
        };
      });
    },
    []
  );

  const isChapterRevised = useCallback(
    (chapterId: string) => Boolean(state.revisedChapters[chapterId]),
    [state.revisedChapters]
  );

  const toggleBookmark = useCallback(
    (question: QuizQuestion) => {
      setState((prev) => {
        const next = { ...prev.bookmarkedQuestions };
        if (next[question.id]) {
          delete next[question.id];
        } else {
          next[question.id] = { question, savedAt: new Date().toISOString() };
        }
        return { ...prev, bookmarkedQuestions: next };
      });
    },
    []
  );

  const isBookmarked = useCallback(
    (questionId: string) => Boolean(state.bookmarkedQuestions[questionId]),
    [state.bookmarkedQuestions]
  );

  const recordTestAttempt = useCallback(
    (attemptInput: Omit<TestAttempt, 'id' | 'completedAt'>): TestAttempt => {
      const fullAttempt: TestAttempt = {
        ...attemptInput,
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        completedAt: new Date().toISOString(),
      };
      setState((prev) => {
        const nextRevised = { ...prev.revisedChapters };
        if (attemptInput.chapterId && attemptInput.percentage >= 70 && !nextRevised[attemptInput.chapterId]) {
          nextRevised[attemptInput.chapterId] = fullAttempt.completedAt;
        }
        return {
          ...prev,
          revisedChapters: nextRevised,
          testAttempts: [fullAttempt, ...prev.testAttempts].slice(0, 120),
          studyActivityDates: addTodayActivity(prev.studyActivityDates),
        };
      });
      return fullAttempt;
    },
    []
  );

  const getChapterBestPercentage = useCallback(
    (chapterId: string): number | null => {
      let best: number | null = null;
      for (const att of state.testAttempts) {
        if (att.chapterId === chapterId) {
          if (best === null || att.percentage > best) best = att.percentage;
        } else {
          const match = att.chapterBreakdown.find((c) => c.chapterId === chapterId);
          if (match && match.total > 0) {
            const pct = Math.round((match.correct / match.total) * 100);
            if (best === null || pct > best) best = pct;
          }
        }
      }
      return best;
    },
    [state.testAttempts]
  );

  const getSubjectMastery = useCallback(
    (subject: SubjectDefinition) => {
      const totalChapters = subject.chapters.length;
      const revisedCount = subject.chapters.filter((ch) => Boolean(state.revisedChapters[ch.id])).length;
      const subjectScores: number[] = [];

      subject.chapters.forEach((ch) => {
        const best = getChapterBestPercentage(ch.id);
        if (best !== null) subjectScores.push(best);
      });

      const avgScore =
        subjectScores.length > 0
          ? Math.round(subjectScores.reduce((acc, v) => acc + v, 0) / subjectScores.length)
          : null;

      const revisionRatio = totalChapters > 0 ? (revisedCount / totalChapters) * 100 : 0;
      const masteryPercent =
        avgScore !== null ? Math.round(revisionRatio * 0.4 + avgScore * 0.6) : Math.round(revisionRatio * 0.5);

      return { revisedCount, totalChapters, avgScore, masteryPercent };
    },
    [state.revisedChapters, getChapterBestPercentage]
  );

  const studyStreak = useMemo(() => computeStreak(state.studyActivityDates), [state.studyActivityDates]);

  const weakChapters = useMemo<WeakChapterInsight[]>(() => {
    const map = new Map<string, { title: BilingualText; correct: number; total: number }>();
    state.testAttempts.forEach((att) => {
      att.chapterBreakdown.forEach((cb) => {
        const existing = map.get(cb.chapterId);
        if (existing) {
          existing.correct += cb.correct;
          existing.total += cb.total;
        } else {
          map.set(cb.chapterId, { title: cb.chapterTitle, correct: cb.correct, total: cb.total });
        }
      });
    });

    const list: WeakChapterInsight[] = [];
    map.forEach((val, chapterId) => {
      if (val.total > 0) {
        const accuracy = Math.round((val.correct / val.total) * 100);
        if (accuracy < 75) {
          list.push({
            chapterId,
            chapterTitle: val.title,
            accuracy,
            correct: val.correct,
            total: val.total,
          });
        }
      }
    });

    return list.sort((a, b) => a.accuracy - b.accuracy).slice(0, 6);
  }, [state.testAttempts]);

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importProgressJson = useCallback((rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<StudentProgressState>;
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.testAttempts)) {
        return { ok: false, error: 'Invalid TheMasterNI backup file format.' };
      }
      const validGrade = [4, 5, 6, 7, 8, 9, 10, 11, 12].includes(Number(parsed.activeClass))
        ? (Number(parsed.activeClass) as GradeNumber)
        : 10;
      const validLang: LanguageMode =
        parsed.language === 'en' || parsed.language === 'hi' || parsed.language === 'both'
          ? parsed.language
          : 'en';

      setState({
        version: 1,
        activeClass: validGrade,
        language: validLang,
        revisedChapters: parsed.revisedChapters ?? {},
        bookmarkedQuestions: parsed.bookmarkedQuestions ?? {},
        testAttempts: parsed.testAttempts,
        studyActivityDates: Array.isArray(parsed.studyActivityDates) ? parsed.studyActivityDates : [],
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not read JSON file. Please choose a valid backup.' };
    }
  }, []);

  const resetAllProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      language: prev.language,
      activeClass: prev.activeClass,
    }));
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      studyStreak,
      weakChapters,
      toastMessage,
      showToast,
      setLanguage,
      setActiveClass,
      toggleChapterRevised,
      isChapterRevised,
      toggleBookmark,
      isBookmarked,
      recordTestAttempt,
      getChapterBestPercentage,
      getSubjectMastery,
      exportProgressJson,
      importProgressJson,
      resetAllProgress,
    }),
    [
      state,
      studyStreak,
      weakChapters,
      toastMessage,
      showToast,
      setLanguage,
      setActiveClass,
      toggleChapterRevised,
      isChapterRevised,
      toggleBookmark,
      isBookmarked,
      recordTestAttempt,
      getChapterBestPercentage,
      getSubjectMastery,
      exportProgressJson,
      importProgressJson,
      resetAllProgress,
    ]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
