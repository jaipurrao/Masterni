import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  PlayCircle,
  Timer,
  AlertTriangle,
} from 'lucide-react';
import { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { getChapterVideoLink } from '../data/youtubeConfig';
import type { ChapterDefinition, SubjectDefinition } from '../types/curriculum';
import { tText, UI_LABELS } from '../utils/bilingual';

interface ChapterRevisionStudioProps {
  subject: SubjectDefinition;
  chapter: ChapterDefinition;
  onBackToSubject: () => void;
  onSelectChapter: (chapterId: string) => void;
  onStartPracticeQuiz: () => void;
  onStartTimedQuiz: () => void;
}

export function ChapterRevisionStudio({
  subject,
  chapter,
  onBackToSubject,
  onSelectChapter,
  onStartPracticeQuiz,
  onStartTimedQuiz,
}: ChapterRevisionStudioProps) {
  const { state, isChapterRevised, toggleChapterRevised, getChapterBestPercentage, showToast } = useProgress();
  const [showVideoPanel, setShowVideoPanel] = useState(false);

  const lang = state.language;
  const revised = isChapterRevised(chapter.id);
  const bestScore = getChapterBestPercentage(chapter.id);
  const videoLink = getChapterVideoLink(chapter.id, chapter.youtubeTopicQuery, chapter.customVideoId);

  const currentIdx = subject.chapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = currentIdx > 0 ? subject.chapters[currentIdx - 1] : null;
  const nextChapter = currentIdx >= 0 && currentIdx < subject.chapters.length - 1 ? subject.chapters[currentIdx + 1] : null;

  const handleToggleRevised = () => {
    toggleChapterRevised(chapter.id);
    showToast(
      revised
        ? lang === 'hi'
          ? 'अध्याय की स्थिति अपडेट की गई।'
          : 'Chapter revision status updated.'
        : lang === 'hi'
          ? 'बहुत बढ़िया! अध्याय पूर्ण चिह्नित किया गया।'
          : 'Great job! Chapter marked as revised.'
    );
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Clean unboxed breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5568] mb-6">
        <button
          type="button"
          onClick={onBackToSubject}
          className="inline-flex items-center gap-1.5 font-medium text-[#14213D] hover:text-[#D96B16] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>
            {tText(UI_LABELS.classLabel, lang)} {subject.classNum} · {tText(subject.title, lang)}
          </span>
        </button>
        <span aria-hidden="true">/</span>
        <span>
          {lang === 'hi' ? `अध्याय ${chapter.number}` : `Chapter ${String(chapter.number).padStart(2, '0')}`}
        </span>
      </div>

      {/* Two-zone Revision Studio Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Editorial Notes Stage (8 cols) */}
        <article className="lg:col-span-8 space-y-8">
          <header className="space-y-3 border-b border-[#E5DEC9] pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5568] tabular-nums">
              <span>{tText(subject.bookTitle, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'hi' ? `सत्र ${chapter.term}` : `Term ${chapter.term}`}</span>
              <span aria-hidden="true">·</span>
              <span>{chapter.estimatedMinutes} min revision</span>
              <span aria-hidden="true">·</span>
              <span>{chapter.questions.length} MCQs</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14213D] leading-tight">
              {String(chapter.number).padStart(2, '0')}. {tText(chapter.title, lang)}
            </h1>

            <p className="text-[15.5px] leading-relaxed text-[#263859] max-w-[70ch]">
              {tText(chapter.notes.overview, lang)}
            </p>
          </header>

          {/* TheMasterNI (@TheMasterNI) YouTube Lesson Drawer */}
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#4A5568]">
                  {lang === 'hi'
                    ? 'TheMasterNI (@TheMasterNI) YouTube वीडियो पाठ'
                    : 'TheMasterNI (@TheMasterNI) YouTube Lesson Companion'}
                </p>
                <h2 className="font-display text-lg font-semibold text-[#14213D]">
                  {tText(chapter.title, lang)} — {lang === 'hi' ? 'पूर्ण व्याख्या' : 'Concept Walkthrough'}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {videoLink.embedUrl && (
                  <button
                    type="button"
                    onClick={() => setShowVideoPanel((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] text-[#14213D] hover:border-[#14213D] whitespace-nowrap cursor-pointer"
                  >
                    <PlayCircle className="w-4 h-4 text-[#D96B16]" />
                    <span>
                      {showVideoPanel
                        ? lang === 'hi' ? 'वीडियो छिपाएँ' : 'Hide Player'
                        : lang === 'hi' ? 'यहीं चलाएँ' : 'Play Inside App'}
                    </span>
                  </button>
                )}
                <a
                  href={videoLink.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#14213D] text-white hover:bg-[#263859] whitespace-nowrap"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>{tText(UI_LABELS.watchVideo, lang === 'both' ? 'en' : lang)}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={videoLink.playlistsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] text-[#14213D] hover:border-[#14213D] whitespace-nowrap"
                >
                  <span>{lang === 'hi' ? 'प्लेलिस्ट देखें' : 'All Playlists'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {showVideoPanel && videoLink.embedUrl && (
              <div className="aspect-video w-full rounded-lg overflow-hidden bg-[#14213D]">
                <iframe
                  src={videoLink.embedUrl}
                  title={`@TheMasterNI lesson: ${chapter.title.en}`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}

            <p className="text-xs text-[#4A5568]">
              {lang === 'hi'
                ? `@TheMasterNI चैनल में खोज विषय: "${videoLink.searchQuery}" — वीडियो देखने के बाद नीचे दिए नोट्स और क्विज़ हल करें।`
                : `Searches directly on @TheMasterNI for "${videoLink.searchQuery}" — watch the lesson, then complete the real-time quiz to record your score.`}
            </p>
          </div>

          {/* Key Takeaways */}
          <div className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#14213D]">
              {lang === 'hi' ? 'मुख्य रिवीज़न बिंदु' : 'Core Revision Takeaways'}
            </h2>
            <ol className="space-y-3">
              {chapter.notes.keyPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 bg-white border border-[#E5DEC9] rounded-xl p-4"
                >
                  <span className="font-mono text-xs font-semibold text-[#D96B16] tabular-nums pt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <p className="text-[15px] leading-relaxed text-[#14213D]">{tText(point, lang)}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Formulas & Core Definitions */}
          <div className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#14213D]">
              {lang === 'hi' ? 'महत्वपूर्ण सूत्र एवं मुख्य अवधारणाएँ' : 'Key Formulas & Definitions'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {chapter.notes.formulasOrTerms.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E5DEC9] rounded-xl p-5 flex flex-col justify-between gap-2.5"
                >
                  <div className="text-xs font-medium text-[#4A5568]">{tText(item.label, lang)}</div>
                  <div className="font-mono text-sm sm:text-base font-semibold text-[#14213D] bg-[#FAF8F3] px-3 py-2.5 rounded-lg border border-[#E5DEC9]/80">
                    {item.expression}
                  </div>
                  <p className="text-xs leading-relaxed text-[#4A5568]">{tText(item.note, lang)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Exam Tips & Common Mistake */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-[#E5DEC9] rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#14213D]">
                <BookOpen className="w-4 h-4 text-[#15803D]" />
                <span>{lang === 'hi' ? 'CBSE / NVS परीक्षा रणनीति' : 'CBSE & NVS Exam Tips'}</span>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[#263859]">
                {chapter.notes.examTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#15803D] font-bold">·</span>
                    <span>{tText(tip, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FDF3E7]/60 border border-[#E5DEC9] rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#14213D]">
                <AlertTriangle className="w-4 h-4 text-[#D96B16]" />
                <span>{lang === 'hi' ? 'सामान्य त्रुटि से बचें' : 'Common Mistake to Avoid'}</span>
              </div>
              <p className="text-sm leading-relaxed text-[#263859]">
                {tText(chapter.notes.commonMistake, lang)}
              </p>
            </div>
          </div>

          {/* Prev / Next Chapter Navigation */}
          <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#E5DEC9]">
            {prevChapter ? (
              <button
                type="button"
                onClick={() => onSelectChapter(prevChapter.id)}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#14213D] hover:text-[#D96B16] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span className="truncate max-w-[200px] sm:max-w-xs">
                  {String(prevChapter.number).padStart(2, '0')}. {tText(prevChapter.title, lang === 'both' ? 'en' : lang)}
                </span>
              </button>
            ) : (
              <span />
            )}

            {nextChapter && (
              <button
                type="button"
                onClick={() => onSelectChapter(nextChapter.id)}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#14213D] hover:text-[#D96B16] cursor-pointer"
              >
                <span className="truncate max-w-[200px] sm:max-w-xs">
                  {String(nextChapter.number).padStart(2, '0')}. {tText(nextChapter.title, lang === 'both' ? 'en' : lang)}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </article>

        {/* Right Action Deck (4 cols) */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-5">
            <div className="space-y-2 pb-4 border-b border-[#E5DEC9]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#4A5568]">
                  {lang === 'hi' ? 'अध्याय स्थिति' : 'Chapter Status'}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                    revised ? 'text-[#15803D]' : 'text-[#4A5568]'
                  }`}
                >
                  {revised ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                  {tText(revised ? UI_LABELS.revised : UI_LABELS.notRevised, lang === 'both' ? 'en' : lang)}
                </span>
              </div>

              <div className="flex items-baseline justify-between pt-1">
                <span className="text-xs text-[#4A5568]">
                  {lang === 'hi' ? 'सर्वश्रेष्ठ क्विज़ स्कोर' : 'Best Quiz Score'}
                </span>
                <span className="font-mono text-2xl font-semibold text-[#14213D] tabular-nums">
                  {bestScore !== null ? `${bestScore}%` : '—'}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={onStartPracticeQuiz}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#D96B16] hover:bg-[#B8560D] rounded-lg cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{tText(UI_LABELS.practiceQuiz, lang === 'both' ? 'en' : lang)}</span>
              </button>

              <button
                type="button"
                onClick={onStartTimedQuiz}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#14213D] bg-[#FAF8F3] hover:bg-[#F4EFE4] border border-[#E5DEC9] rounded-lg cursor-pointer"
              >
                <Timer className="w-4 h-4 text-[#D96B16]" />
                <span>{tText(UI_LABELS.timedQuiz, lang === 'both' ? 'en' : lang)}</span>
              </button>

              <button
                type="button"
                onClick={handleToggleRevised}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                  revised
                    ? 'bg-[#15803D]/10 text-[#15803D] border-[#15803D]/30 hover:bg-[#15803D]/15'
                    : 'bg-white text-[#14213D] border-[#E5DEC9] hover:border-[#14213D]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{tText(revised ? UI_LABELS.markedRevised : UI_LABELS.markRevised, lang === 'both' ? 'en' : lang)}</span>
              </button>
            </div>

            <div className="pt-3 border-t border-[#E5DEC9] flex items-center justify-between text-xs text-[#4A5568] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {chapter.questions.length} {lang === 'hi' ? 'प्रश्न' : 'Questions'}
              </span>
              <span>{lang === 'hi' ? 'तुरंत लाइव स्कोर' : 'Real-time scoring'}</span>
            </div>
          </div>

          {/* Chapter index quick jumper */}
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-5 space-y-3">
            <h3 className="text-xs font-semibold text-[#4A5568]">
              {tText(subject.title, lang === 'both' ? 'en' : lang)} · {subject.chapters.length}{' '}
              {tText(UI_LABELS.chapters, lang === 'both' ? 'en' : lang)}
            </h3>
            <ul className="space-y-1 max-h-64 overflow-y-auto pr-1">
              {subject.chapters.map((ch) => {
                const isCurr = ch.id === chapter.id;
                const chRev = isChapterRevised(ch.id);
                return (
                  <li key={ch.id}>
                    <button
                      type="button"
                      onClick={() => onSelectChapter(ch.id)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs cursor-pointer ${
                        isCurr
                          ? 'bg-[#FDF3E7] text-[#B8560D] font-semibold'
                          : 'text-[#14213D] hover:bg-[#FAF8F3]'
                      }`}
                    >
                      <span className="truncate">
                        {String(ch.number).padStart(2, '0')}. {tText(ch.title, lang === 'both' ? 'en' : lang)}
                      </span>
                      {chRev && <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
