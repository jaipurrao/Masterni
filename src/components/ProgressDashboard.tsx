import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Download,
  RotateCcw,
  Trash2,
  TrendingUp,
  Upload,
} from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { getSubjectsByGrade } from '../data/richContentBank';
import type { TestAttempt } from '../types/curriculum';
import { formatDuration, tText, UI_LABELS } from '../utils/bilingual';

interface ProgressDashboardProps {
  onOpenChapter: (chapterId: string) => void;
  onOpenSubject: (subjectId: string) => void;
  onQuickStartMock: () => void;
}

export function ProgressDashboard({
  onOpenChapter,
  onOpenSubject,
  onQuickStartMock,
}: ProgressDashboardProps) {
  const {
    state,
    studyStreak,
    weakChapters,
    getSubjectMastery,
    toggleBookmark,
    exportProgressJson,
    importProgressJson,
    resetAllProgress,
    showToast,
  } = useProgress();

  const lang = state.language;
  const [attemptFilter, setAttemptFilter] = useState<'all' | 'chapter' | 'cbse-mock' | 'jnvst-mock'>('all');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [revealedBookmarkIds, setRevealedBookmarkIds] = useState<Record<string, boolean>>({});
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeSubjects = useMemo(() => getSubjectsByGrade(state.activeClass), [state.activeClass]);
  const totalAttempts = state.testAttempts.length;
  const avgPercentage = useMemo(() => {
    if (totalAttempts === 0) return null;
    const sum = state.testAttempts.reduce((acc, a) => acc + a.percentage, 0);
    return Math.round(sum / totalAttempts);
  }, [state.testAttempts, totalAttempts]);

  const totalQuestionsSolved = useMemo(
    () => state.testAttempts.reduce((acc, a) => acc + a.totalQuestions, 0),
    [state.testAttempts]
  );
  const revisedTotal = Object.keys(state.revisedChapters).length;
  const bookmarks = Object.values(state.bookmarkedQuestions);

  // Chronological last 12 attempts for the score trend line chart
  const chartAttempts = useMemo<TestAttempt[]>(() => {
    return [...state.testAttempts].slice(0, 12).reverse();
  }, [state.testAttempts]);

  const filteredAttempts = useMemo(() => {
    return state.testAttempts.filter((a) => {
      if (attemptFilter === 'all') return true;
      if (attemptFilter === 'chapter') {
        return a.mode === 'chapter-practice' || a.mode === 'chapter-timed';
      }
      return a.mode === attemptFilter;
    });
  }, [state.testAttempts, attemptFilter]);

  const handleDownloadBackup = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `masterni-progress-class${state.activeClass}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(lang === 'hi' ? 'प्रगति बैकअप फ़ाइल डाउनलोड हो गई।' : 'Progress backup downloaded.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importProgressJson(String(reader.result || ''));
      if (result.ok) {
        setImportError(null);
        showToast(lang === 'hi' ? 'प्रगति बैकअप सफलतापूर्वक लोड हो गया!' : 'Progress restored from backup!');
      } else {
        setImportError(result.error ?? 'Failed to restore backup.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmReset = () => {
    resetAllProgress();
    setConfirmResetOpen(false);
    showToast(lang === 'hi' ? 'प्रगति डेटा रीसेट कर दिया गया।' : 'Progress history has been reset.');
  };

  // SVG Chart Geometry
  const chartW = 640;
  const chartH = 210;
  const padL = 38;
  const padR = 20;
  const padT = 18;
  const padB = 28;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const chartPoints = chartAttempts.map((att, idx) => {
    const x =
      chartAttempts.length === 1
        ? padL + plotW / 2
        : padL + (idx / (chartAttempts.length - 1)) * plotW;
    const y = padT + plotH - (att.percentage / 100) * plotH;
    return { x, y, att };
  });

  const polylinePath = chartPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath =
    chartPoints.length >= 2
      ? `M ${chartPoints[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} ` +
        chartPoints.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') +
        ` L ${chartPoints[chartPoints.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
      : '';

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header + Backup Tools */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5DEC9] pb-6">
        <div className="space-y-2">
          <p className="text-xs text-[#4A5568]">
            {lang === 'hi'
              ? 'ब्राउज़र में स्वतः सहेजा गया · बिना लॉगिन तुरंत विश्लेषण'
              : 'Saved locally in your browser · Instant learning analytics'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14213D]">
            {lang === 'hi' ? 'आपकी रियल-टाइम प्रगति रिपोर्ट' : 'Learning Progress & Score History'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#14213D] bg-white border border-[#E5DEC9] hover:border-[#14213D] rounded-lg whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'बैकअप डाउनलोड' : 'Export JSON'}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#14213D] bg-white border border-[#E5DEC9] hover:border-[#14213D] rounded-lg whitespace-nowrap cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'बैकअप लोड करें' : 'Restore JSON'}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />

          {totalAttempts > 0 && (
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#B91C1C] bg-white border border-[#E5DEC9] hover:border-[#B91C1C] rounded-lg whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'रीसेट' : 'Reset'}</span>
            </button>
          )}
        </div>
      </div>

      {importError && (
        <div className="bg-[#B91C1C]/10 border border-[#B91C1C]/40 text-[#B91C1C] rounded-xl px-4 py-3 text-sm">
          {importError}
        </div>
      )}

      {/* 4-Column Metric Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E5DEC9] rounded-xl p-5 space-y-1">
          <p className="text-xs text-[#4A5568]">{lang === 'hi' ? 'कुल औसत स्कोर' : 'Average Test Score'}</p>
          <p className="font-mono text-3xl font-semibold text-[#14213D] tabular-nums">
            {avgPercentage !== null ? `${avgPercentage}%` : '—'}
          </p>
          <p className="text-xs text-[#4A5568] tabular-nums">
            {totalQuestionsSolved} {lang === 'hi' ? 'प्रश्न हल किए' : 'questions solved'}
          </p>
        </div>

        <div className="bg-white border border-[#E5DEC9] rounded-xl p-5 space-y-1">
          <p className="text-xs text-[#4A5568]">{lang === 'hi' ? 'पूर्ण किए गए टेस्ट' : 'Tests Completed'}</p>
          <p className="font-mono text-3xl font-semibold text-[#14213D] tabular-nums">{totalAttempts}</p>
          <p className="text-xs text-[#4A5568]">
            {lang === 'hi' ? 'क्विज़ + मॉक + JNVST' : 'Quizzes, Mocks & JNVST'}
          </p>
        </div>

        <div className="bg-white border border-[#E5DEC9] rounded-xl p-5 space-y-1">
          <p className="text-xs text-[#4A5568]">{lang === 'hi' ? 'दोहराए गए अध्याय' : 'Chapters Revised'}</p>
          <p className="font-mono text-3xl font-semibold text-[#15803D] tabular-nums">{revisedTotal}</p>
          <p className="text-xs text-[#4A5568]">
            {lang === 'hi' ? 'सभी कक्षाओं में कुल' : 'Across Classes 4–12'}
          </p>
        </div>

        <div className="bg-white border border-[#E5DEC9] rounded-xl p-5 space-y-1">
          <p className="text-xs text-[#4A5568]">{lang === 'hi' ? 'अध्ययन स्ट्रीक' : 'Active Study Streak'}</p>
          <p className="font-mono text-3xl font-semibold text-[#D96B16] tabular-nums">
            {studyStreak} {lang === 'hi' ? 'दिन' : studyStreak === 1 ? 'day' : 'days'}
          </p>
          <p className="text-xs text-[#4A5568]">
            {lang === 'hi' ? 'दैनिक अभ्यास निरंतरता' : 'Daily revision consistency'}
          </p>
        </div>
      </div>

      {/* Score Trend Chart + Weak Chapters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive SVG Score Trend Chart (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#14213D]">
                {lang === 'hi' ? 'समय के साथ स्कोर ग्राफ़' : 'Score Progression Over Time'}
              </h2>
              <p className="text-xs text-[#4A5568]">
                {lang === 'hi' ? 'पिछले 12 टेस्ट प्रयासों का प्रदर्शन (%)' : 'Percentage trajectory across your last 12 tests'}
              </p>
            </div>
            <TrendingUp className="w-5 h-5 text-[#D96B16] shrink-0" />
          </div>

          {chartAttempts.length === 0 ? (
            <div className="bg-[#FAF8F3] border border-[#E5DEC9] rounded-lg p-8 text-center space-y-3">
              <p className="text-sm font-medium text-[#14213D]">
                {lang === 'hi'
                  ? 'आपने अभी तक कोई टेस्ट नहीं दिया है।'
                  : 'No test attempts recorded yet.'}
              </p>
              <p className="text-xs text-[#4A5568] max-w-sm mx-auto">
                {lang === 'hi'
                  ? 'अपना पहला क्विज़ या मॉक टेस्ट दें — आपका स्कोर ग्राफ़ और कमज़ोर अध्याय तुरंत यहाँ दिखेंगे।'
                  : 'Complete your first chapter quiz or mock test to plot your live score trend and unlock chapter recommendations.'}
              </p>
              <button
                type="button"
                onClick={onQuickStartMock}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#D96B16] hover:bg-[#B8560D] rounded-lg cursor-pointer"
              >
                <span>{lang === 'hi' ? 'पहला मॉक टेस्ट शुरू करें' : 'Take Your First Mock Test'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full min-w-[440px] h-auto"
                  role="img"
                  aria-label="Test score trend chart"
                >
                  {[0, 25, 50, 75, 100].map((tick) => {
                    const y = padT + plotH - (tick / 100) * plotH;
                    return (
                      <g key={tick}>
                        <line
                          x1={padL}
                          y1={y}
                          x2={chartW - padR}
                          y2={y}
                          stroke="#E5DEC9"
                          strokeDasharray={tick === 0 ? undefined : '3 3'}
                        />
                        <text
                          x={padL - 8}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-[#4A5568] text-[10px] font-mono"
                        >
                          {tick}%
                        </text>
                      </g>
                    );
                  })}

                  {areaPath && <path d={areaPath} fill="#D96B16" fillOpacity="0.1" />}

                  {chartPoints.length >= 2 && (
                    <polyline
                      fill="none"
                      stroke="#D96B16"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      points={polylinePath}
                    />
                  )}

                  {chartPoints.map((pt, idx) => (
                    <g
                      key={pt.att.id}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={hoveredIdx === idx ? 6.5 : 4.5}
                        fill="#FFFFFF"
                        stroke="#14213D"
                        strokeWidth="2.5"
                      />
                      <text
                        x={pt.x}
                        y={chartH - 8}
                        textAnchor="middle"
                        className="fill-[#4A5568] text-[10px] font-mono"
                      >
                        #{idx + 1}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="bg-[#FAF8F3] border border-[#E5DEC9] rounded-lg px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                {hoveredIdx !== null && chartPoints[hoveredIdx] ? (
                  <>
                    <span className="font-medium text-[#14213D]">
                      {tText(chartPoints[hoveredIdx].att.title, lang === 'both' ? 'en' : lang)}
                    </span>
                    <span className="font-mono font-semibold text-[#D96B16] tabular-nums">
                      {chartPoints[hoveredIdx].att.percentage}% ({chartPoints[hoveredIdx].att.score}/
                      {chartPoints[hoveredIdx].att.totalMarks})
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-[#4A5568]">
                      {lang === 'hi' ? 'विवरण देखने के लिए किसी भी बिंदु पर होवर करें।' : 'Hover over any test point to inspect score details.'}
                    </span>
                    <span className="font-mono text-[#14213D] tabular-nums">
                      {lang === 'hi' ? 'नवीनतम:' : 'Latest:'} {chartAttempts[chartAttempts.length - 1].percentage}%
                    </span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Weak Chapters to Revise Next (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-[#14213D]">
              {lang === 'hi' ? 'अगले रिवीज़न हेतु प्राथमिकता अध्याय' : 'Recommended Chapters to Revise'}
            </h2>
            <p className="text-xs text-[#4A5568]">
              {lang === 'hi'
                ? '75% से कम सटीकता वाले अध्याय स्वतः चिह्नित होते हैं।'
                : 'Chapters below 75% accuracy appear here automatically.'}
            </p>
          </div>

          {weakChapters.length === 0 ? (
            <div className="bg-[#FAF8F3] border border-[#E5DEC9] rounded-lg p-5 text-sm text-[#4A5568]">
              {totalAttempts === 0
                ? lang === 'hi'
                  ? 'टेस्ट देने के बाद आपके कमज़ोर विषय यहाँ दिखाई देंगे।'
                  : 'Complete a quiz or mock test to see personalized revision priorities.'
                : lang === 'hi'
                  ? 'शानदार! आपके सभी प्रयास किए गए अध्यायों में 75% या अधिक सटीकता है।'
                  : 'Excellent work! Every tested chapter currently stands at 75% accuracy or higher.'}
            </div>
          ) : (
            <div className="divide-y divide-[#E5DEC9]">
              {weakChapters.map((item) => {
                const isCbse = !item.chapterId.startsWith('jnvst');
                return (
                  <div key={item.chapterId} className="py-3 flex items-center justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-sm font-medium text-[#14213D] truncate">
                        {tText(item.chapterTitle, lang === 'both' ? 'en' : lang)}
                      </p>
                      <p className="text-xs font-mono text-[#B91C1C] tabular-nums">
                        {item.accuracy}% accuracy ({item.correct}/{item.total})
                      </p>
                    </div>
                    {isCbse && (
                      <button
                        type="button"
                        onClick={() => onOpenChapter(item.chapterId)}
                        className="px-3 py-1.5 text-xs font-semibold text-[#B8560D] bg-[#FDF3E7] hover:bg-[#D96B16] hover:text-white rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {lang === 'hi' ? 'पढ़ें' : 'Revise'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Subject Mastery for Active Class */}
      <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-[#14213D]">
            {tText(UI_LABELS.classLabel, lang === 'both' ? 'en' : lang)} {state.activeClass} —{' '}
            {lang === 'hi' ? 'विषय-वार दक्षता' : 'Subject Mastery Overview'}
          </h2>
          <span className="text-xs text-[#4A5568]">
            {lang === 'hi' ? 'ऊपर से कक्षा बदलकर अन्य कक्षाओं की स्थिति देखें' : 'Switch class in the toolbar above to inspect another grade'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {activeSubjects.map((sub) => {
            const m = getSubjectMastery(sub);
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => onOpenSubject(sub.id)}
                className="text-left bg-[#FAF8F3] hover:bg-[#F4EFE4] border border-[#E5DEC9] rounded-xl p-4 space-y-2.5 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#14213D]">
                    {tText(sub.title, lang === 'both' ? 'en' : lang)}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#15803D] tabular-nums">
                    {m.masteryPercent}%
                  </span>
                </div>
                <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-[#E5DEC9]/60">
                  <div className="h-full bg-[#15803D] rounded-full" style={{ width: `${m.masteryPercent}%` }} />
                </div>
                <p className="text-xs text-[#4A5568] tabular-nums">
                  {m.revisedCount}/{m.totalChapters} {lang === 'hi' ? 'अध्याय' : 'chapters'} ·{' '}
                  {m.avgScore !== null ? `Avg ${m.avgScore}%` : lang === 'hi' ? 'कोई क्विज़ नहीं' : 'No quiz yet'}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Saved / Bookmarked Questions Bank */}
      {bookmarks.length > 0 && (
        <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[#D96B16]" />
              <h2 className="font-display text-lg font-semibold text-[#14213D]">
                {lang === 'hi' ? 'रिवीज़न हेतु सहेजे गए प्रश्न' : 'Saved Difficult Questions'} ({bookmarks.length})
              </h2>
            </div>
          </div>

          <div className="divide-y divide-[#E5DEC9]">
            {bookmarks.map(({ question }) => {
              const revealed = Boolean(revealedBookmarkIds[question.id]);
              return (
                <div key={question.id} className="py-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs text-[#4A5568]">
                        {tText(question.chapterTitle, lang === 'both' ? 'en' : lang)}
                      </p>
                      <p className="text-sm font-medium text-[#14213D]">{tText(question.prompt, lang)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(question)}
                      className="p-1.5 text-[#4A5568] hover:text-[#B91C1C] cursor-pointer shrink-0"
                      aria-label="Remove bookmarked question"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedBookmarkIds((prev) => ({ ...prev, [question.id]: !prev[question.id] }))
                      }
                      className="text-xs font-semibold text-[#D96B16] hover:text-[#B8560D] cursor-pointer"
                    >
                      {revealed
                        ? lang === 'hi' ? 'उत्तर छिपाएँ' : 'Hide Answer'
                        : lang === 'hi' ? 'सही उत्तर एवं व्याख्या देखें' : 'Show Answer & Explanation'}
                    </button>
                  </div>

                  {revealed && (
                    <div className="bg-[#FAF8F3] border border-[#E5DEC9] rounded-lg p-3.5 text-xs sm:text-sm space-y-1">
                      <p className="font-semibold text-[#15803D]">
                        {lang === 'hi' ? 'सही उत्तर:' : 'Correct Answer:'}{' '}
                        {tText(question.options[question.correctIndex], lang)}
                      </p>
                      <p className="text-[#263859]">{tText(question.explanation, lang)}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Attempt History Table */}
      <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-semibold text-[#14213D]">
            {lang === 'hi' ? 'टेस्ट इतिहास लॉग' : 'Test Attempt History'}
          </h2>
          <div className="inline-flex items-center gap-1 p-1 bg-[#FAF8F3] border border-[#E5DEC9] rounded-lg">
            {(
              [
                { id: 'all', en: 'All', hi: 'सभी' },
                { id: 'chapter', en: 'Chapters', hi: 'अध्याय' },
                { id: 'cbse-mock', en: 'CBSE Mocks', hi: 'CBSE मॉक' },
                { id: 'jnvst-mock', en: 'JNVST', hi: 'JNVST' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setAttemptFilter(f.id)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                  attemptFilter === f.id ? 'bg-[#14213D] text-white' : 'text-[#4A5568] hover:text-[#14213D]'
                }`}
              >
                {lang === 'hi' ? f.hi : f.en}
              </button>
            ))}
          </div>
        </div>

        {filteredAttempts.length === 0 ? (
          <div className="py-8 text-center text-sm text-[#4A5568]">
            <BookOpen className="w-5 h-5 mx-auto mb-2 text-[#4A5568]/60" />
            {lang === 'hi' ? 'इस फ़िल्टर के अंतर्गत कोई टेस्ट प्रयास नहीं है।' : 'No test attempts found for this filter.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E5DEC9] text-xs text-[#4A5568]">
                  <th className="py-2.5 pr-4 font-medium">{lang === 'hi' ? 'टेस्ट का नाम' : 'Assessment'}</th>
                  <th className="py-2.5 px-3 font-medium">{lang === 'hi' ? 'स्कोर' : 'Score'}</th>
                  <th className="py-2.5 px-3 font-medium">{lang === 'hi' ? 'सटीकता' : 'Accuracy'}</th>
                  <th className="py-2.5 px-3 font-medium">{lang === 'hi' ? 'समय' : 'Time'}</th>
                  <th className="py-2.5 pl-3 font-medium text-right">{lang === 'hi' ? 'दिनांक' : 'Date'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DEC9]">
                {filteredAttempts.map((att) => (
                  <tr key={att.id} className="hover:bg-[#FAF8F3]/60">
                    <td className="py-3 pr-4">
                      <p className="font-medium text-[#14213D]">
                        {tText(att.title, lang === 'both' ? 'en' : lang)}
                      </p>
                      <p className="text-xs text-[#4A5568]">
                        {typeof att.classNum === 'number' ? `Class ${att.classNum}` : att.classNum.toUpperCase()}
                      </p>
                    </td>
                    <td className="py-3 px-3 font-mono tabular-nums text-[#14213D]">
                      {att.score}/{att.totalMarks}
                    </td>
                    <td className="py-3 px-3 font-mono font-semibold tabular-nums">
                      <span
                        className={
                          att.percentage >= 80
                            ? 'text-[#15803D]'
                            : att.percentage >= 60
                              ? 'text-[#D96B16]'
                              : 'text-[#B91C1C]'
                        }
                      >
                        {att.percentage}%
                      </span>
                    </td>
                    <td className="py-3 px-3 font-mono text-xs text-[#4A5568] tabular-nums">
                      {formatDuration(att.timeTakenSeconds)}
                    </td>
                    <td className="py-3 pl-3 text-xs text-[#4A5568] text-right whitespace-nowrap tabular-nums">
                      {new Date(att.completedAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Confirmed Reset Modal */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#14213D]/50 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-[#E5DEC9] rounded-xl max-w-md w-full p-6 space-y-5">
            <div className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-[#14213D]">
                {lang === 'hi' ? 'क्या आप सभी प्रगति डेटा मिटाना चाहते हैं?' : 'Reset all saved learning progress?'}
              </h2>
              <p className="text-sm text-[#4A5568]">
                {lang === 'hi'
                  ? 'इससे आपके सभी टेस्ट स्कोर, दोहराए गए अध्याय और सहेजे गए प्रश्न इस ब्राउज़र से हट जाएँगे। पहले JSON बैकअप डाउनलोड करना बेहतर है।'
                  : 'This clears your test history, revised chapters, and bookmarked questions from this browser. Consider exporting a JSON backup first.'}
              </p>
            </div>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="px-4 py-2 text-sm font-medium text-[#14213D] bg-[#FAF8F3] border border-[#E5DEC9] rounded-lg cursor-pointer"
              >
                {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg cursor-pointer"
              >
                {lang === 'hi' ? 'हाँ, रीसेट करें' : 'Yes, Reset Data'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
