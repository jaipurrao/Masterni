import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Flag,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import type {
  BilingualText,
  ChapterAccuracyRecord,
  GradeNumber,
  MockSectionDef,
  QuizQuestion,
  TestAttempt,
} from '../types/curriculum';
import { formatDuration, tText, UI_LABELS } from '../utils/bilingual';

export interface ActiveTestSession {
  mode: 'chapter-practice' | 'chapter-timed' | 'cbse-mock' | 'jnvst-mock';
  title: BilingualText;
  subtitle: BilingualText;
  classNum: GradeNumber | 'jnvst-6' | 'jnvst-9';
  subjectId?: string;
  chapterId?: string;
  durationMinutes: number;
  marksPerQuestion: number;
  sections?: MockSectionDef[];
  questions: QuizQuestion[];
}

interface TestEngineProps {
  session: ActiveTestSession;
  onExit: () => void;
  onOpenChapterRevision?: (chapterId: string) => void;
}

export function TestEngine({ session, onExit, onOpenChapterRevision }: TestEngineProps) {
  const { state, toggleBookmark, isBookmarked, recordTestAttempt, showToast } = useProgress();
  const lang = state.language;
  const isPractice = session.mode === 'chapter-practice';

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [showLiveScore, setShowLiveScore] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(session.durationMinutes * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const [completedAttempt, setCompletedAttempt] = useState<TestAttempt | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct'>('all');

  const submittedRef = useRef(false);

  const currentQuestion = session.questions[currentIndex];
  const totalQuestions = session.questions.length;
  const totalMarks = Number((totalQuestions * session.marksPerQuestion).toFixed(2));

  // Compute live score in real time as student answers
  const liveStats = useMemo(() => {
    let answeredCount = 0;
    let correctCount = 0;
    for (const q of session.questions) {
      const picked = answers[q.id];
      if (picked !== undefined) {
        answeredCount += 1;
        if (picked === q.correctIndex) correctCount += 1;
      }
    }
    const score = Number((correctCount * session.marksPerQuestion).toFixed(2));
    const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    return { answeredCount, correctCount, score, percentage };
  }, [answers, session.questions, session.marksPerQuestion, totalQuestions]);

  const finalizeTest = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setConfirmSubmitOpen(false);

    const chapterMap = new Map<string, ChapterAccuracyRecord>();
    let correctCount = 0;

    for (const q of session.questions) {
      const isCorrect = answers[q.id] === q.correctIndex;
      if (isCorrect) correctCount += 1;

      const existing = chapterMap.get(q.chapterId);
      if (existing) {
        existing.total += 1;
        if (isCorrect) existing.correct += 1;
      } else {
        chapterMap.set(q.chapterId, {
          chapterId: q.chapterId,
          chapterTitle: q.chapterTitle,
          correct: isCorrect ? 1 : 0,
          total: 1,
        });
      }
    }

    const score = Number((correctCount * session.marksPerQuestion).toFixed(2));
    const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    const saved = recordTestAttempt({
      mode: session.mode,
      title: session.title,
      classNum: session.classNum,
      subjectId: session.subjectId,
      chapterId: session.chapterId,
      score,
      totalMarks,
      correctCount,
      totalQuestions,
      percentage,
      timeTakenSeconds: Math.max(1, elapsedSeconds),
      chapterBreakdown: Array.from(chapterMap.values()),
    });

    setCompletedAttempt(saved);
    showToast(
      lang === 'hi'
        ? `टेस्ट पूर्ण! आपका स्कोर ${percentage}% प्रगति रिपोर्ट में सहेजा गया।`
        : `Test completed! ${percentage}% score saved to your Progress Report.`
    );
  }, [answers, elapsedSeconds, lang, recordTestAttempt, session, showToast, totalMarks, totalQuestions]);

  // Timer tick (counts down in timed/mock modes, counts elapsed in all modes)
  useEffect(() => {
    if (completedAttempt) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
      if (!isPractice) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [completedAttempt, isPractice]);

  useEffect(() => {
    if (!isPractice && secondsLeft === 0 && !completedAttempt) {
      finalizeTest();
    }
  }, [isPractice, secondsLeft, completedAttempt, finalizeTest]);

  // Keyboard arrow navigation between questions
  useEffect(() => {
    if (completedAttempt || confirmSubmitOpen || confirmExitOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        setCurrentIndex((i) => Math.min(totalQuestions - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [completedAttempt, confirmSubmitOpen, confirmExitOpen, totalQuestions]);

  const handleRequestExit = () => {
    if (!completedAttempt && liveStats.answeredCount > 0) {
      setConfirmExitOpen(true);
    } else {
      onExit();
    }
  };

  const handleRequestFinish = () => {
    if (isPractice && liveStats.answeredCount === totalQuestions) {
      finalizeTest();
    } else {
      setConfirmSubmitOpen(true);
    }
  };

  const handleSelectOption = (optionIdx: number) => {
    if (completedAttempt) return;
    if (isPractice && answers[currentQuestion.id] !== undefined) return; // Lock once revealed in Practice Mode
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
  };

  const handleClearChoice = () => {
    if (isPractice || completedAttempt) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  };

  const handleToggleFlag = () => {
    setFlagged((prev) => ({ ...prev, [currentQuestion.id]: !prev[currentQuestion.id] }));
  };

  const handleRetake = () => {
    submittedRef.current = false;
    setAnswers({});
    setFlagged({});
    setCurrentIndex(0);
    setSecondsLeft(session.durationMinutes * 60);
    setElapsedSeconds(0);
    setCompletedAttempt(null);
    setReviewFilter('all');
  };

  const activeSectionId = useMemo(() => {
    if (!session.sections || !currentQuestion) return null;
    const found = session.sections.find((sec) => sec.questionIds.includes(currentQuestion.id));
    return found?.id ?? null;
  }, [session.sections, currentQuestion]);

  // ==================== DIAGNOSTIC SCORECARD VIEW ====================
  if (completedAttempt) {
    const filteredReview = session.questions.filter((q) => {
      const picked = answers[q.id];
      const isRight = picked === q.correctIndex;
      if (reviewFilter === 'incorrect') return !isRight;
      if (reviewFilter === 'correct') return isRight;
      return true;
    });

    const performanceLabel =
      completedAttempt.percentage >= 85
        ? { en: 'Exam Ready', hi: 'परीक्षा के लिए तैयार', color: 'text-[#15803D]' }
        : completedAttempt.percentage >= 65
          ? { en: 'Good Progress', hi: 'अच्छी प्रगति', color: 'text-[#D96B16]' }
          : { en: 'Needs Revision', hi: 'रिवीज़न आवश्यक', color: 'text-[#B91C1C]' };

    return (
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14213D] hover:text-[#D96B16] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'hi' ? 'वापस जाएँ' : 'Back to Study Hub'}</span>
          </button>

          <button
            type="button"
            onClick={handleRetake}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#D96B16] hover:bg-[#B8560D] rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{lang === 'hi' ? 'पुनः प्रयास करें' : 'Retake Test'}</span>
          </button>
        </div>

        {/* Summary Card */}
        <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5568]">
              <span>{tText(session.subtitle, lang === 'both' ? 'en' : lang)}</span>
              <span aria-hidden="true">·</span>
              <span className={`font-semibold ${performanceLabel.color}`}>
                {tText(performanceLabel, lang === 'both' ? 'en' : lang)}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#14213D]">
              {tText(session.title, lang)}
            </h1>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#E5DEC9]">
            <div>
              <p className="text-xs text-[#4A5568]">{lang === 'hi' ? 'प्राप्तांक' : 'Score'}</p>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#14213D] tabular-nums mt-1">
                {completedAttempt.score}
                <span className="text-sm font-normal text-[#4A5568]"> / {completedAttempt.totalMarks}</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-[#4A5568]">{lang === 'hi' ? 'प्रतिशत' : 'Percentage'}</p>
              <p className={`font-mono text-2xl sm:text-3xl font-semibold tabular-nums mt-1 ${performanceLabel.color}`}>
                {completedAttempt.percentage}%
              </p>
            </div>
            <div>
              <p className="text-xs text-[#4A5568]">{lang === 'hi' ? 'सही उत्तर' : 'Correct Answers'}</p>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#14213D] tabular-nums mt-1">
                {completedAttempt.correctCount}/{completedAttempt.totalQuestions}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#4A5568]">{lang === 'hi' ? 'लिया गया समय' : 'Time Taken'}</p>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#14213D] tabular-nums mt-1">
                {formatDuration(completedAttempt.timeTakenSeconds)}
              </p>
            </div>
          </div>
        </div>

        {/* Chapter / Topic-Wise Diagnostic Breakdown */}
        <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-[#14213D]">
            {lang === 'hi' ? 'अध्याय-वार सटीकता विश्लेषण' : 'Chapter & Topic Diagnostic Breakdown'}
          </h2>
          <div className="divide-y divide-[#E5DEC9]">
            {completedAttempt.chapterBreakdown.map((item) => {
              const pct = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
              const isWeak = pct < 75;
              const canJumpToCbseChapter =
                onOpenChapterRevision && !item.chapterId.startsWith('jnvst');
              return (
                <div key={item.chapterId} className="py-3.5 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1 min-w-[200px] flex-1">
                    <p className="text-sm font-medium text-[#14213D]">{tText(item.chapterTitle, lang)}</p>
                    <div className="w-full max-w-md h-2 bg-[#F4EFE4] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${isWeak ? 'bg-[#D96B16]' : 'bg-[#15803D]'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="font-mono text-sm font-semibold tabular-nums text-[#14213D]">
                      {item.correct}/{item.total} ({pct}%)
                    </span>
                    {isWeak && canJumpToCbseChapter && (
                      <button
                        type="button"
                        onClick={() => onOpenChapterRevision(item.chapterId)}
                        className="px-3 py-1.5 text-xs font-semibold text-[#B8560D] bg-[#FDF3E7] hover:bg-[#D96B16] hover:text-white rounded-md whitespace-nowrap cursor-pointer"
                      >
                        {lang === 'hi' ? 'अध्याय दोहराएँ' : 'Revise Chapter'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Full Answer Key & Bilingual Solution Review */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold text-[#14213D]">
              {lang === 'hi' ? 'विस्तृत उत्तर कुंजी एवं व्याख्या' : 'Detailed Answer Key & Explanations'}
            </h2>
            <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5DEC9] rounded-lg">
              {(['all', 'incorrect', 'correct'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setReviewFilter(f)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md capitalize cursor-pointer ${
                    reviewFilter === f ? 'bg-[#14213D] text-white' : 'text-[#4A5568] hover:text-[#14213D]'
                  }`}
                >
                  {f === 'all'
                    ? lang === 'hi' ? 'सभी' : 'All'
                    : f === 'incorrect'
                      ? lang === 'hi' ? 'गलत / छूटे' : 'Incorrect'
                      : lang === 'hi' ? 'सही' : 'Correct'}
                </button>
              ))}
            </div>
          </div>

          {filteredReview.length === 0 ? (
            <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 text-sm text-[#4A5568]">
              {lang === 'hi' ? 'इस श्रेणी में कोई प्रश्न नहीं है।' : 'No questions match this filter.'}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredReview.map((q) => {
                const qIndex = session.questions.findIndex((item) => item.id === q.id);
                const picked = answers[q.id];
                const isRight = picked === q.correctIndex;
                const saved = isBookmarked(q.id);

                return (
                  <div key={q.id} className="bg-white border border-[#E5DEC9] rounded-xl p-5 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-[#4A5568]">
                          <span className="font-mono font-semibold text-[#14213D]">Q{qIndex + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span>{tText(q.chapterTitle, lang === 'both' ? 'en' : lang)}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`inline-flex items-center gap-1 font-semibold ${
                              isRight ? 'text-[#15803D]' : 'text-[#B91C1C]'
                            }`}
                          >
                            {isRight ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                            {isRight
                              ? tText(UI_LABELS.correctLabel, lang === 'both' ? 'en' : lang)
                              : picked === undefined
                                ? lang === 'hi' ? 'उत्तर नहीं दिया' : 'Unanswered'
                                : tText(UI_LABELS.incorrectLabel, lang === 'both' ? 'en' : lang)}
                          </span>
                        </div>
                        <p className="text-[15.5px] font-medium text-[#14213D] leading-snug">
                          {tText(q.prompt, lang)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleBookmark(q)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer shrink-0 ${
                          saved
                            ? 'bg-[#FDF3E7] text-[#B8560D] border-[#D96B16]/40'
                            : 'bg-[#FAF8F3] text-[#4A5568] border-[#E5DEC9] hover:text-[#14213D]'
                        }`}
                      >
                        {saved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                        <span>{tText(saved ? UI_LABELS.bookmarked : UI_LABELS.bookmarkQuestion, lang === 'both' ? 'en' : lang)}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                      {q.options.map((opt, idx) => {
                        const isCorrectOpt = idx === q.correctIndex;
                        const isPickedWrong = picked === idx && !isCorrectOpt;
                        return (
                          <div
                            key={idx}
                            className={`px-3.5 py-2.5 rounded-lg border flex items-start gap-2.5 ${
                              isCorrectOpt
                                ? 'bg-[#15803D]/10 border-[#15803D] text-[#14213D] font-medium'
                                : isPickedWrong
                                  ? 'bg-[#B91C1C]/10 border-[#B91C1C] text-[#14213D]'
                                  : 'bg-[#FAF8F3] border-[#E5DEC9] text-[#4A5568]'
                            }`}
                          >
                            <span className="font-mono text-xs font-semibold pt-0.5 shrink-0">
                              {String.fromCharCode(65 + idx)}.
                            </span>
                            <span className="flex-1">{tText(opt, lang)}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="bg-[#FAF8F3] border border-[#E5DEC9] rounded-lg p-3.5 text-sm text-[#263859] leading-relaxed">
                      <span className="font-semibold text-[#14213D] mr-1.5">
                        {tText(UI_LABELS.explanationLabel, lang === 'both' ? 'en' : lang)}:
                      </span>
                      {tText(q.explanation, lang)}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    );
  }

  // ==================== ACTIVE TEST / QUIZ RUNNER ====================
  const pickedForCurrent = answers[currentQuestion.id];
  const isRevealedInPractice = isPractice && pickedForCurrent !== undefined;
  const isCurrentBookmarked = isBookmarked(currentQuestion.id);
  const lowTime = !isPractice && secondsLeft <= 120;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Assessment Bar (Real-time Score & Timer) */}
      <div className="bg-white border border-[#E5DEC9] rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-[#4A5568]">
            <button
              type="button"
              onClick={handleRequestExit}
              className="inline-flex items-center gap-1 font-medium text-[#14213D] hover:text-[#D96B16] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'बाहर निकलें' : 'Exit'}</span>
            </button>
            <span aria-hidden="true">·</span>
            <span>{tText(session.subtitle, lang === 'both' ? 'en' : lang)}</span>
          </div>
          <h1 className="font-display text-lg sm:text-xl font-semibold text-[#14213D]">
            {tText(session.title, lang === 'both' ? 'en' : lang)}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          {/* Real-time Score Indicator */}
          <div className="flex items-center gap-2.5">
            {showLiveScore ? (
              <div className="text-right">
                <p className="text-[11px] font-medium text-[#4A5568]">
                  {tText(UI_LABELS.scoreLabel, lang === 'both' ? 'en' : lang)}
                </p>
                <p className="font-mono text-sm sm:text-base font-semibold text-[#15803D] tabular-nums">
                  {liveStats.score} / {totalMarks} ({liveStats.percentage}%)
                </p>
              </div>
            ) : (
              <div className="text-right">
                <p className="text-[11px] font-medium text-[#4A5568]">
                  {lang === 'hi' ? 'हल किए गए' : 'Answered'}
                </p>
                <p className="font-mono text-sm sm:text-base font-semibold text-[#14213D] tabular-nums">
                  {liveStats.answeredCount} / {totalQuestions}
                </p>
              </div>
            )}

            {!isPractice && (
              <button
                type="button"
                onClick={() => setShowLiveScore((prev) => !prev)}
                className="p-2 rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] text-[#4A5568] hover:text-[#14213D] cursor-pointer"
                title={showLiveScore ? 'Hide live score during mock' : 'Show live score in real time'}
                aria-label={showLiveScore ? 'Hide live score' : 'Show live score'}
              >
                {showLiveScore ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
            )}
          </div>

          {/* Countdown / Elapsed Clock */}
          <div
            className={`px-3.5 py-2 rounded-lg border flex items-center gap-2 font-mono text-sm font-semibold tabular-nums ${
              lowTime
                ? 'bg-[#B91C1C]/10 border-[#B91C1C] text-[#B91C1C]'
                : 'bg-[#FAF8F3] border-[#E5DEC9] text-[#14213D]'
            }`}
          >
            <Clock className="w-4 h-4 shrink-0" />
            <span>{isPractice ? formatDuration(elapsedSeconds) : formatDuration(secondsLeft)}</span>
          </div>

          <button
            type="button"
            onClick={handleRequestFinish}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#D96B16] hover:bg-[#B8560D] rounded-lg whitespace-nowrap cursor-pointer"
          >
            {tText(UI_LABELS.submitTest, lang === 'both' ? 'en' : lang)}
          </button>
        </div>
      </div>

      {/* Live Progress Track */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-[#4A5568] tabular-nums">
          <span>
            {lang === 'hi'
              ? `प्रश्न ${currentIndex + 1} / ${totalQuestions}`
              : `Question ${currentIndex + 1} of ${totalQuestions}`}
          </span>
          <span>
            {liveStats.answeredCount}/{totalQuestions} {lang === 'hi' ? 'उत्तर दिए गए' : 'answered'}
          </span>
        </div>
        <div className="w-full h-2 bg-[#E5DEC9] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#D96B16] rounded-full transition-all duration-150"
            style={{ width: `${Math.round(((currentIndex + 1) / totalQuestions) * 100)}%` }}
          />
        </div>
      </div>

      {/* Optional Section Switcher for CBSE & JNVST Mocks */}
      {session.sections && session.sections.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {session.sections.map((sec) => {
            const isSecActive = sec.id === activeSectionId;
            const firstIdx = session.questions.findIndex((q) => sec.questionIds.includes(q.id));
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  if (firstIdx >= 0) setCurrentIndex(firstIdx);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border whitespace-nowrap shrink-0 cursor-pointer ${
                  isSecActive
                    ? 'bg-[#14213D] text-white border-[#14213D]'
                    : 'bg-white text-[#4A5568] border-[#E5DEC9] hover:text-[#14213D]'
                }`}
              >
                {tText(sec.title, lang === 'both' ? 'en' : lang)} ({sec.questionIds.length})
              </button>
            );
          })}
        </div>
      )}

      {/* Main Question Stage + Right Palette */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-[#E5DEC9] rounded-xl p-6 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5568]">
              <span className="font-mono font-semibold text-[#14213D]">Q{currentIndex + 1}</span>
              <span aria-hidden="true">·</span>
              <span>{tText(currentQuestion.chapterTitle, lang === 'both' ? 'en' : lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                +{session.marksPerQuestion} {lang === 'hi' ? 'अंक' : 'mark'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleFlag}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                  flagged[currentQuestion.id]
                    ? 'bg-[#FDF3E7] text-[#B8560D] border-[#D96B16]/50'
                    : 'bg-[#FAF8F3] text-[#4A5568] border-[#E5DEC9] hover:text-[#14213D]'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>
                  {flagged[currentQuestion.id]
                    ? lang === 'hi' ? 'चिह्नित' : 'Marked'
                    : lang === 'hi' ? 'समीक्षा' : 'Review'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleBookmark(currentQuestion)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                  isCurrentBookmarked
                    ? 'bg-[#FDF3E7] text-[#B8560D] border-[#D96B16]/50'
                    : 'bg-[#FAF8F3] text-[#4A5568] border-[#E5DEC9] hover:text-[#14213D]'
                }`}
              >
                {isCurrentBookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                <span>
                  {isCurrentBookmarked
                    ? lang === 'hi' ? 'सहेजा' : 'Saved'
                    : lang === 'hi' ? 'सहेजें' : 'Save'}
                </span>
              </button>
            </div>
          </div>

          {/* Bilingual Question Stem */}
          <h2 className="text-lg sm:text-xl font-semibold text-[#14213D] leading-relaxed">
            {tText(currentQuestion.prompt, lang)}
          </h2>

          {/* Options List */}
          <div className="space-y-3">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = pickedForCurrent === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let optionStyle =
                'bg-[#FAF8F3] border-[#E5DEC9] text-[#14213D] hover:border-[#14213D] hover:bg-white';

              if (isRevealedInPractice) {
                if (isCorrectOption) {
                  optionStyle = 'bg-[#15803D]/10 border-[#15803D] text-[#14213D] font-semibold';
                } else if (isSelected && !isCorrectOption) {
                  optionStyle = 'bg-[#B91C1C]/10 border-[#B91C1C] text-[#14213D]';
                } else {
                  optionStyle = 'bg-[#FAF8F3]/60 border-[#E5DEC9] text-[#4A5568]';
                }
              } else if (isSelected) {
                optionStyle = 'bg-[#FDF3E7] border-[#D96B16] text-[#14213D] font-semibold';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-start gap-3.5 cursor-pointer ${optionStyle}`}
                >
                  <span
                    className={`w-7 h-7 rounded-md font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 border ${
                      isRevealedInPractice && isCorrectOption
                        ? 'bg-[#15803D] text-white border-[#15803D]'
                        : isRevealedInPractice && isSelected && !isCorrectOption
                          ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                          : isSelected
                            ? 'bg-[#D96B16] text-white border-[#D96B16]'
                            : 'bg-white text-[#14213D] border-[#E5DEC9]'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-[15px] leading-relaxed flex-1">{tText(opt, lang)}</span>
                  {isRevealedInPractice && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                  )}
                  {isRevealedInPractice && isSelected && !isCorrectOption && (
                    <XCircle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Explanation Box (Practice Mode) */}
          {isRevealedInPractice && (
            <div
              className={`rounded-xl border p-4 space-y-1.5 ${
                pickedForCurrent === currentQuestion.correctIndex
                  ? 'bg-[#15803D]/8 border-[#15803D]/40'
                  : 'bg-[#FDF3E7] border-[#D96B16]/40'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                {pickedForCurrent === currentQuestion.correctIndex ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                    <span className="text-[#15803D]">
                      {tText(UI_LABELS.correctLabel, lang === 'both' ? 'en' : lang)}
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-[#B91C1C]" />
                    <span className="text-[#B91C1C]">
                      {tText(UI_LABELS.incorrectLabel, lang === 'both' ? 'en' : lang)} —{' '}
                      {lang === 'hi' ? 'सही विकल्प' : 'Correct Option'}:{' '}
                      {String.fromCharCode(65 + currentQuestion.correctIndex)}
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm text-[#263859] leading-relaxed">
                {tText(currentQuestion.explanation, lang)}
              </p>
            </div>
          )}

          {/* Footer Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E5DEC9]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg border border-[#E5DEC9] bg-white text-[#14213D] hover:bg-[#FAF8F3] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{tText(UI_LABELS.prevQuestion, lang === 'both' ? 'en' : lang)}</span>
              </button>

              {!isPractice && pickedForCurrent !== undefined && (
                <button
                  type="button"
                  onClick={handleClearChoice}
                  className="px-3 py-2 text-xs font-medium text-[#4A5568] hover:text-[#14213D] cursor-pointer"
                >
                  {lang === 'hi' ? 'उत्तर हटाएँ' : 'Clear Choice'}
                </button>
              )}
            </div>

            {currentIndex < totalQuestions - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(totalQuestions - 1, i + 1))}
                className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-semibold rounded-lg bg-[#14213D] text-white hover:bg-[#263859] cursor-pointer"
              >
                <span>{tText(UI_LABELS.nextQuestion, lang === 'both' ? 'en' : lang)}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRequestFinish}
                className="inline-flex items-center gap-1.5 px-5 py-2 text-sm font-semibold rounded-lg bg-[#D96B16] text-white hover:bg-[#B8560D] cursor-pointer"
              >
                <span>{tText(UI_LABELS.finishReview, lang === 'both' ? 'en' : lang)}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Right Question Palette (4 cols) */}
        <aside className="lg:col-span-4 bg-white border border-[#E5DEC9] rounded-xl p-5 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-[#14213D]">
              {lang === 'hi' ? 'प्रश्न पैलेट' : 'Question Palette'}
            </h3>
            <span className="font-mono text-xs text-[#4A5568] tabular-nums">
              {liveStats.answeredCount}/{totalQuestions}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {session.questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[q.id] !== undefined;
              const isFlagged = Boolean(flagged[q.id]);

              let cellStyle = 'bg-[#FAF8F3] border-[#E5DEC9] text-[#4A5568]';
              if (isPractice && isAnswered) {
                cellStyle =
                  answers[q.id] === q.correctIndex
                    ? 'bg-[#15803D] border-[#15803D] text-white'
                    : 'bg-[#B91C1C] border-[#B91C1C] text-white';
              } else if (isFlagged) {
                cellStyle = 'bg-[#FDF3E7] border-[#D96B16] text-[#B8560D]';
              } else if (isAnswered) {
                cellStyle = 'bg-[#14213D] border-[#14213D] text-white';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-10 rounded-lg border font-mono text-xs font-semibold tabular-nums cursor-pointer ${cellStyle} ${
                    isCurrent ? 'ring-2 ring-[#D96B16] ring-offset-1' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#E5DEC9] grid grid-cols-2 gap-2.5 text-xs text-[#4A5568]">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#14213D] inline-block shrink-0" />
              <span>{lang === 'hi' ? 'उत्तरित' : 'Answered'}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#FDF3E7] border border-[#D96B16] inline-block shrink-0" />
              <span>{lang === 'hi' ? 'समीक्षा चिह्नित' : 'Marked'}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#FAF8F3] border border-[#E5DEC9] inline-block shrink-0" />
              <span>{lang === 'hi' ? 'शेष प्रश्न' : 'Remaining'}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded bg-[#15803D] inline-block shrink-0" />
              <span>{lang === 'hi' ? 'सही (अभ्यास)' : 'Correct (Practice)'}</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Submit Confirmation Dialog */}
      {confirmSubmitOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#14213D]/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-[#E5DEC9] rounded-xl max-w-md w-full p-6 space-y-5">
            <div className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-[#14213D]">
                {lang === 'hi' ? 'क्या आप टेस्ट सबमिट करना चाहते हैं?' : 'Submit test and view scorecard?'}
              </h2>
              <p className="text-sm text-[#4A5568]">
                {lang === 'hi'
                  ? `आपने ${totalQuestions} में से ${liveStats.answeredCount} प्रश्नों के उत्तर दिए हैं। सबमिट करने पर आपका स्कोर प्रगति डैशबोर्ड में सहेजा जाएगा।`
                  : `You have answered ${liveStats.answeredCount} of ${totalQuestions} questions. Submitting saves your real-time score and unlocks full bilingual explanations.`}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="px-4 py-2 text-sm font-medium text-[#14213D] bg-[#FAF8F3] border border-[#E5DEC9] rounded-lg hover:bg-[#F4EFE4] cursor-pointer"
              >
                {lang === 'hi' ? 'जारी रखें' : 'Keep Reviewing'}
              </button>
              <button
                type="button"
                onClick={finalizeTest}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#D96B16] hover:bg-[#B8560D] rounded-lg cursor-pointer"
              >
                {tText(UI_LABELS.submitTest, lang === 'both' ? 'en' : lang)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Accidental Exit Confirmation Dialog */}
      {confirmExitOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#14213D]/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-[#E5DEC9] rounded-xl max-w-md w-full p-6 space-y-5">
            <div className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-[#14213D]">
                {lang === 'hi' ? 'क्या आप बिना सबमिट किए बाहर निकलना चाहते हैं?' : 'Leave test without saving score?'}
              </h2>
              <p className="text-sm text-[#4A5568]">
                {lang === 'hi'
                  ? `आपने ${liveStats.answeredCount} प्रश्नों के उत्तर दिए हैं। अभी बाहर निकलने पर यह प्रयास सहेजा नहीं जाएगा।`
                  : `You have answered ${liveStats.answeredCount} questions. Exiting now will discard this unsubmitted attempt.`}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmExitOpen(false)}
                className="px-4 py-2 text-sm font-medium text-[#14213D] bg-[#FAF8F3] border border-[#E5DEC9] rounded-lg hover:bg-[#F4EFE4] cursor-pointer"
              >
                {lang === 'hi' ? 'टेस्ट में बने रहें' : 'Stay in Test'}
              </button>
              <button
                type="button"
                onClick={onExit}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg cursor-pointer"
              >
                {lang === 'hi' ? 'हाँ, बाहर निकलें' : 'Leave Test'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
