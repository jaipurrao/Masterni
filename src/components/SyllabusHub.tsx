import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, PlayCircle, Search, Timer } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { GRADE_BANDS } from '../data/curriculumRegistry';
import { getSubjectsByGrade } from '../data/richContentBank';
import type { ChapterDefinition, GradeNumber, StreamId, SubjectDefinition } from '../types/curriculum';
import { tText, UI_LABELS } from '../utils/bilingual';

interface SyllabusHubProps {
  selectedGrade: GradeNumber;
  selectedSubjectId: string | null;
  onSelectSubject: (subjectId: string | null) => void;
  onOpenChapter: (chapterId: string) => void;
  onQuickChapterQuiz: (subject: SubjectDefinition, chapter: ChapterDefinition, timed: boolean) => void;
  onStartSubjectMock: (subject: SubjectDefinition) => void;
}

export function SyllabusHub({
  selectedGrade,
  selectedSubjectId,
  onSelectSubject,
  onOpenChapter,
  onQuickChapterQuiz,
  onStartSubjectMock,
}: SyllabusHubProps) {
  const { state, getSubjectMastery, isChapterRevised, getChapterBestPercentage } = useProgress();
  const lang = state.language;

  const [streamFilter, setStreamFilter] = useState<'all' | StreamId>('all');
  const [termFilter, setTermFilter] = useState<'all' | 1 | 2>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setStreamFilter('all');
  }, [selectedGrade]);

  useEffect(() => {
    setTermFilter('all');
    setSearchQuery('');
  }, [selectedGrade, selectedSubjectId]);

  const gradeSubjects = useMemo(() => getSubjectsByGrade(selectedGrade), [selectedGrade]);
  const hasStreams = selectedGrade === 11 || selectedGrade === 12;

  const filteredSubjects = useMemo(() => {
    if (!hasStreams || streamFilter === 'all') return gradeSubjects;
    return gradeSubjects.filter((s) => s.stream === streamFilter);
  }, [gradeSubjects, hasStreams, streamFilter]);

  const activeSubject = useMemo(
    () => gradeSubjects.find((s) => s.id === selectedSubjectId) ?? null,
    [gradeSubjects, selectedSubjectId]
  );

  // ==================== SUBJECT CHAPTER LIST VIEW ====================
  if (activeSubject) {
    const mastery = getSubjectMastery(activeSubject);
    const filteredChapters = activeSubject.chapters.filter((ch) => {
      if (termFilter !== 'all' && ch.term !== termFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          ch.title.en.toLowerCase().includes(q) ||
          ch.title.hi.toLowerCase().includes(q) ||
          ch.notes.overview.en.toLowerCase().includes(q)
        );
      }
      return true;
    });

    return (
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div className="space-y-4 border-b border-[#E5DEC9] pb-6">
          <button
            type="button"
            onClick={() => onSelectSubject(null)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14213D] hover:text-[#D96B16] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {tText(UI_LABELS.classLabel, lang === 'both' ? 'en' : lang)} {selectedGrade} ·{' '}
              {lang === 'hi' ? 'सभी विषय' : 'All Subjects'}
            </span>
          </button>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs text-[#4A5568]">
                {tText(activeSubject.bookTitle, lang)} · {activeSubject.chapters.length}{' '}
                {tText(UI_LABELS.chapters, lang === 'both' ? 'en' : lang)}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14213D]">
                {tText(UI_LABELS.classLabel, lang === 'both' ? 'en' : lang)} {selectedGrade}{' '}
                {tText(activeSubject.title, lang)}
              </h1>
              <p className="text-sm text-[#4A5568] max-w-2xl">{tText(activeSubject.description, lang)}</p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onStartSubjectMock(activeSubject)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#D96B16] hover:bg-[#B8560D] rounded-lg whitespace-nowrap cursor-pointer"
              >
                <Timer className="w-4 h-4" />
                <span>{lang === 'hi' ? 'पूर्ण विषय मॉक टेस्ट' : 'Full Subject Mock Test'}</span>
              </button>
            </div>
          </div>

          {/* Subject Mastery Progress Strip */}
          <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-[#4A5568] tabular-nums">
            <span>
              {lang === 'hi' ? 'दोहराए गए अध्याय:' : 'Chapters Revised:'}{' '}
              <strong className="text-[#14213D]">
                {mastery.revisedCount} / {mastery.totalChapters}
              </strong>
            </span>
            <span>
              {lang === 'hi' ? 'औसत क्विज़ स्कोर:' : 'Average Quiz Score:'}{' '}
              <strong className="text-[#14213D]">
                {mastery.avgScore !== null ? `${mastery.avgScore}%` : '—'}
              </strong>
            </span>
            <div className="flex items-center gap-2 flex-1 min-w-[160px] max-w-xs">
              <div className="flex-1 h-2 bg-[#E5DEC9] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#15803D] rounded-full"
                  style={{ width: `${mastery.masteryPercent}%` }}
                />
              </div>
              <span className="font-mono font-semibold text-[#14213D]">{mastery.masteryPercent}%</span>
            </div>
          </div>
        </div>

        {/* Term Filter & Chapter Search */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5DEC9] rounded-lg">
            {(['all', 1, 2] as const).map((t) => (
              <button
                key={String(t)}
                type="button"
                onClick={() => setTermFilter(t)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                  termFilter === t ? 'bg-[#14213D] text-white' : 'text-[#4A5568] hover:text-[#14213D]'
                }`}
              >
                {t === 'all'
                  ? lang === 'hi' ? 'सभी सत्र' : 'All Terms'
                  : lang === 'hi' ? `सत्र ${t}` : `Term ${t}`}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#4A5568] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'hi' ? 'अध्याय खोजें...' : 'Filter chapters...'}
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E5DEC9] rounded-lg text-[#14213D] placeholder:text-[#4A5568]/70"
            />
          </div>
        </div>

        {/* Chapter List */}
        {filteredChapters.length === 0 ? (
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-8 text-center text-sm text-[#4A5568]">
            {lang === 'hi' ? 'इस खोज से मेल खाने वाला कोई अध्याय नहीं मिला।' : 'No chapters matched your search filter.'}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredChapters.map((chapter) => {
              const revised = isChapterRevised(chapter.id);
              const best = getChapterBestPercentage(chapter.id);
              return (
                <div
                  key={chapter.id}
                  className="bg-white border border-[#E5DEC9] hover:border-[#14213D]/40 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5568] tabular-nums">
                      <span className="font-mono font-semibold text-[#D96B16]">
                        {String(chapter.number).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{lang === 'hi' ? `सत्र ${chapter.term}` : `Term ${chapter.term}`}</span>
                      <span aria-hidden="true">·</span>
                      <span>{chapter.questions.length} MCQs</span>
                      <span aria-hidden="true">·</span>
                      <span>{best !== null ? `Best ${best}%` : lang === 'hi' ? 'अभी तक प्रयास नहीं' : 'Not attempted'}</span>
                      {revised && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#15803D] font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {lang === 'hi' ? 'दोहराया गया' : 'Revised'}
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenChapter(chapter.id)}
                      className="text-left font-display text-lg font-semibold text-[#14213D] hover:text-[#D96B16] cursor-pointer"
                    >
                      {tText(chapter.title, lang)}
                    </button>

                    <p className="text-sm text-[#4A5568] line-clamp-2 max-w-2xl">
                      {tText(chapter.notes.overview, lang)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenChapter(chapter.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#14213D] bg-[#FAF8F3] hover:bg-[#F4EFE4] border border-[#E5DEC9] rounded-lg whitespace-nowrap cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-[#D96B16]" />
                      <span>{lang === 'hi' ? 'नोट्स + वीडियो' : 'Notes & Video'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onQuickChapterQuiz(activeSubject, chapter, false)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#14213D] hover:bg-[#263859] rounded-lg whitespace-nowrap cursor-pointer"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>{lang === 'hi' ? 'अभ्यास क्विज़' : 'Practice Quiz'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onQuickChapterQuiz(activeSubject, chapter, true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#B8560D] bg-[#FDF3E7] hover:bg-[#D96B16] hover:text-white rounded-lg whitespace-nowrap cursor-pointer"
                    >
                      <Timer className="w-3.5 h-3.5" />
                      <span>{lang === 'hi' ? 'टेस्ट दें' : 'Timed Test'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    );
  }

  // ==================== CLASS SUBJECTS GRID VIEW ====================
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5DEC9] pb-6">
        <div className="space-y-2">
          <p className="text-xs text-[#4A5568]">
            {tText(GRADE_BANDS[selectedGrade], lang)} · {gradeSubjects.length}{' '}
            {lang === 'hi' ? 'विषय उपलब्ध' : 'Subjects Available'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14213D]">
            {tText(UI_LABELS.classLabel, lang === 'both' ? 'en' : lang)} {selectedGrade}{' '}
            {lang === 'hi' ? 'NCERT पाठ्यक्रम एवं रिवीज़न' : 'CBSE & NVS Syllabus'}
          </h1>
          <p className="text-sm text-[#4A5568] max-w-2xl">
            {lang === 'hi'
              ? 'अध्याय-वार नोट्स, TheMasterNI यूट्यूब पाठ और रियल-टाइम अभ्यास क्विज़ खोलने के लिए किसी भी विषय का चयन करें।'
              : 'Choose a subject to open structured bilingual NCERT revision notes, linked TheMasterNI YouTube lessons, and chapter quizzes.'}
          </p>
        </div>

        {hasStreams && (
          <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5DEC9] rounded-lg">
            {(
              [
                { id: 'all', label: UI_LABELS.allStreams },
                { id: 'science', label: UI_LABELS.streamScience },
                { id: 'commerce', label: UI_LABELS.streamCommerce },
                { id: 'humanities', label: UI_LABELS.streamHumanities },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStreamFilter(st.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap cursor-pointer ${
                  streamFilter === st.id ? 'bg-[#14213D] text-white' : 'text-[#4A5568] hover:text-[#14213D]'
                }`}
              >
                {tText(st.label, lang === 'both' ? 'en' : lang)}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSubjects.map((subject) => {
          const mastery = getSubjectMastery(subject);
          return (
            <div
              key={subject.id}
              className="bg-white border border-[#E5DEC9] hover:border-[#14213D]/50 rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#4A5568] tabular-nums">
                  <span>{tText(subject.bookTitle, lang === 'both' ? 'en' : lang)}</span>
                  <span className="font-mono font-semibold text-[#14213D]">{mastery.masteryPercent}%</span>
                </div>

                <h2 className="font-display text-xl font-semibold text-[#14213D]">
                  {tText(subject.title, lang)}
                </h2>

                <p className="text-sm text-[#4A5568] leading-relaxed">
                  {tText(subject.description, lang)}
                </p>

                <div className="w-full h-1.5 bg-[#F4EFE4] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#15803D] rounded-full"
                    style={{ width: `${mastery.masteryPercent}%` }}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5DEC9] flex items-center justify-between gap-3">
                <span className="text-xs text-[#4A5568] tabular-nums">
                  {mastery.revisedCount}/{mastery.totalChapters} {lang === 'hi' ? 'अध्याय पूर्ण' : 'revised'}
                </span>

                <button
                  type="button"
                  onClick={() => onSelectSubject(subject.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D96B16] hover:text-[#B8560D] cursor-pointer"
                >
                  <span>{lang === 'hi' ? 'अध्याय खोलें' : 'Open Chapters'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
