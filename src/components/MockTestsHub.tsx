import { ArrowRight, Clock, FileCheck2, Timer } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { GRADE_BANDS } from '../data/curriculumRegistry';
import { getJnvstMockTests } from '../data/jnvstBank';
import { getCbseMocksByGrade } from '../data/mockTests';
import type { GradeNumber, MockTestConfig } from '../types/curriculum';
import { tText, UI_LABELS } from '../utils/bilingual';

interface MockTestsHubProps {
  selectedGrade: GradeNumber;
  onStartMock: (mock: MockTestConfig) => void;
}

export function MockTestsHub({ selectedGrade, onStartMock }: MockTestsHubProps) {
  const { state } = useProgress();
  const lang = state.language;
  const [filterType, setFilterType] = useState<'all' | 'cbse-term' | 'cbse-subject'>('all');

  const gradeMocks = useMemo(() => getCbseMocksByGrade(selectedGrade), [selectedGrade]);
  const jnvstMocks = useMemo(() => getJnvstMockTests(), []);

  const visibleGradeMocks = useMemo(() => {
    if (filterType === 'all') return gradeMocks;
    return gradeMocks.filter((m) => m.category === filterType);
  }, [gradeMocks, filterType]);

  const getBestMockPercent = (titleEn: string): number | null => {
    const matching = state.testAttempts.filter((a) => a.title.en === titleEn);
    if (matching.length === 0) return null;
    return Math.max(...matching.map((m) => m.percentage));
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5DEC9] pb-6">
        <div className="space-y-2">
          <p className="text-xs text-[#4A5568]">
            {tText(GRADE_BANDS[selectedGrade], lang)} · {lang === 'hi' ? 'समयबद्ध परीक्षा सिम्युलेटर' : 'Timed Exam Simulator'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14213D]">
            {tText(UI_LABELS.classLabel, lang === 'both' ? 'en' : lang)} {selectedGrade}{' '}
            {lang === 'hi' ? 'मॉक टेस्ट एवं रिवीज़न परीक्षाएँ' : 'CBSE & NVS Mock Tests'}
          </h1>
          <p className="text-sm text-[#4A5568] max-w-2xl">
            {lang === 'hi'
              ? 'हर टेस्ट में लाइव स्कोर ट्रैकिंग, प्रश्न पैलेट, समय सीमा और अध्याय-वार कमज़ोर विषयों का विश्लेषण मिलता है।'
              : 'Every mock test includes a live countdown timer, interactive question palette, real-time score feedback, and chapter-level diagnostics.'}
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5DEC9] rounded-lg">
          {(
            [
              { id: 'all', en: 'All Papers', hi: 'सभी पेपर' },
              { id: 'cbse-term', en: 'Combined Term', hi: 'संयुक्त सत्र' },
              { id: 'cbse-subject', en: 'Subject Mocks', hi: 'विषय-वार' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md whitespace-nowrap cursor-pointer ${
                filterType === tab.id ? 'bg-[#14213D] text-white' : 'text-[#4A5568] hover:text-[#14213D]'
              }`}
            >
              {lang === 'hi' ? tab.hi : tab.en}
            </button>
          ))}
        </div>
      </div>

      {/* Class Mock Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleGradeMocks.map((mock) => {
          const best = getBestMockPercent(mock.title.en);
          const isFeatured = mock.category === 'cbse-term';
          return (
            <div
              key={mock.id}
              className={`rounded-xl border p-6 flex flex-col justify-between gap-5 ${
                isFeatured
                  ? 'bg-[#FDF3E7]/50 border-[#D96B16]/40 md:col-span-2'
                  : 'bg-white border-[#E5DEC9]'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5568] tabular-nums">
                  <span className="font-semibold text-[#D96B16]">
                    {isFeatured
                      ? lang === 'hi' ? 'संयुक्त पूर्ण पाठ्यक्रम पेपर' : 'Combined Full-Syllabus Paper'
                      : lang === 'hi' ? 'विषय मॉक पेपर' : 'Subject Revision Mock'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{mock.questions.length} {lang === 'hi' ? 'प्रश्न' : 'Questions'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{mock.totalMarks} {lang === 'hi' ? 'अंक' : 'Marks'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{mock.durationMinutes} min</span>
                  {best !== null && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#15803D]">Best {best}%</span>
                    </>
                  )}
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#14213D]">
                  {tText(mock.title, lang)}
                </h2>

                <p className="text-sm text-[#4A5568]">{tText(mock.subtitle, lang)}</p>
              </div>

              <div className="pt-4 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#4A5568]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {mock.sections.length} {lang === 'hi' ? 'खंड' : 'Sections'}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    {lang === 'hi' ? 'तुरंत व्याख्या सहित' : 'Full bilingual answer key'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onStartMock(mock)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#D96B16] hover:bg-[#B8560D] rounded-lg whitespace-nowrap cursor-pointer"
                >
                  <Timer className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'मॉक टेस्ट शुरू करें' : 'Start Mock Test'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Cross-Link to JNVST Entrance Mocks */}
      <div className="pt-4 border-t border-[#E5DEC9] space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-semibold text-[#14213D]">
            {lang === 'hi' ? 'JNVST प्रवेश परीक्षा मॉक पेपर (कक्षा 6 व 9)' : 'JNVST Entrance Mock Papers (Class 6 & Class 9)'}
          </h2>
          <p className="text-sm text-[#4A5568]">
            {lang === 'hi'
              ? 'जवाहर नवोदय विद्यालय चयन परीक्षा के आधिकारिक पैटर्न पर आधारित।'
              : 'Modelled directly on the Jawahar Navodaya Vidyalaya Selection Test exam sections.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jnvstMocks.slice(0, 2).map((mock) => (
            <div
              key={mock.id}
              className="bg-white border border-[#E5DEC9] rounded-xl p-5 flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-xs text-[#4A5568] tabular-nums">
                  {mock.questions.length} Qs · {mock.durationMinutes} min · {mock.totalMarks} Marks
                </p>
                <h3 className="font-display text-base font-semibold text-[#14213D]">
                  {tText(mock.title, lang === 'both' ? 'en' : lang)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onStartMock(mock)}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-[#14213D] hover:bg-[#263859] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                {lang === 'hi' ? 'शुरू करें' : 'Start'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
