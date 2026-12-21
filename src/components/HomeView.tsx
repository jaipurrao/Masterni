import { ArrowRight, BookOpen, ExternalLink, PlayCircle, Timer } from 'lucide-react';
import { useState } from 'react';
import heroDeskImg from '../assets/images/hero_classroom_desk_1797794935630.jpg';
import jnvstArtImg from '../assets/images/jnvst_reasoning_motif_1797794935954.jpg';
import revisionArtImg from '../assets/images/science_humanities_revision_1797794935113.jpg';
import { useProgress } from '../context/ProgressContext';
import { GRADE_BANDS, GRADE_LIST } from '../data/curriculumRegistry';
import { FULL_CURRICULUM, getSubjectsByGrade } from '../data/richContentBank';
import { MASTER_YOUTUBE_CONFIG } from '../data/youtubeConfig';
import type { GradeNumber } from '../types/curriculum';
import { tText, UI_LABELS } from '../utils/bilingual';

interface HomeViewProps {
  onSelectClass: (grade: GradeNumber) => void;
  onOpenMocks: () => void;
  onOpenJnvst: () => void;
  onOpenProgress: () => void;
}

export function HomeView({
  onSelectClass,
  onOpenMocks,
  onOpenJnvst,
  onOpenProgress,
}: HomeViewProps) {
  const { state, studyStreak } = useProgress();
  const lang = state.language;

  const [heroImgErr, setHeroImgErr] = useState(false);
  const [revImgErr, setRevImgErr] = useState(false);
  const [jnvImgErr, setJnvImgErr] = useState(false);

  const totalChaptersCount = FULL_CURRICULUM.reduce((sum, s) => sum + s.chapters.length, 0);
  const totalQuestionsCount = FULL_CURRICULUM.reduce(
    (sum, s) => sum + s.chapters.reduce((cSum, ch) => cSum + ch.questions.length, 0),
    0
  );
  const attemptsCount = state.testAttempts.length;
  const revisedCount = Object.keys(state.revisedChapters).length;

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Balanced 2-Column Academic Editorial Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium text-[#4A5568]">
              {tText(UI_LABELS.heroKicker, lang === 'both' ? 'en' : lang)}
            </p>

            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#14213D] leading-[1.12] tracking-tight">
              {tText(UI_LABELS.heroTitle, lang)}
            </h1>

            <p className="text-[15.5px] leading-relaxed text-[#4A5568] max-w-[62ch]">
              {tText(UI_LABELS.heroSubtitle, lang)}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onSelectClass(state.activeClass)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D96B16] hover:bg-[#B8560D] rounded-lg whitespace-nowrap cursor-pointer"
              >
                <span>
                  {tText(UI_LABELS.ctaStartRevision, lang === 'both' ? 'en' : lang)} —{' '}
                  {tText(UI_LABELS.classLabel, lang === 'both' ? 'en' : lang)} {state.activeClass}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenJnvst}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#14213D] bg-white hover:bg-[#F4EFE4] border border-[#E5DEC9] rounded-lg whitespace-nowrap cursor-pointer"
              >
                <span>{tText(UI_LABELS.ctaExploreJnvst, lang === 'both' ? 'en' : lang)}</span>
              </button>

              <a
                href={MASTER_YOUTUBE_CONFIG.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14213D] hover:text-[#D96B16] whitespace-nowrap"
              >
                <PlayCircle className="w-4 h-4 text-[#D96B16]" />
                <span>{lang === 'hi' ? '@TheMasterNI यूट्यूब चैनल' : '@TheMasterNI on YouTube'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-[#E5DEC9] bg-[#F4EFE4]">
              {!heroImgErr ? (
                <img
                  src={heroDeskImg}
                  alt="Warm Indian classroom wooden study desk with NCERT textbooks, geometry notebook, compass, and fountain pen"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center font-display text-xl text-[#14213D]">
                  TheMasterNI · Classes 4–12 CBSE & JNVST
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Curriculum & Personal Progress Strip BELOW Hero Split */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-[#E5DEC9] pt-6">
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-4 space-y-0.5">
            <p className="text-xs text-[#4A5568]">{lang === 'hi' ? 'कवर की गई कक्षाएँ' : 'CBSE & NVS Coverage'}</p>
            <p className="font-mono text-2xl font-semibold text-[#14213D] tabular-nums">Classes 4–12</p>
            <p className="text-xs text-[#4A5568]">Science · Commerce · Humanities</p>
          </div>
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-4 space-y-0.5">
            <p className="text-xs text-[#4A5568]">{lang === 'hi' ? 'NCERT अध्याय एवं प्रश्न' : 'Structured Chapters'}</p>
            <p className="font-mono text-2xl font-semibold text-[#14213D] tabular-nums">{totalChaptersCount}+</p>
            <p className="text-xs text-[#4A5568] tabular-nums">{totalQuestionsCount}+ bilingual MCQs ready</p>
          </div>
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-4 space-y-0.5">
            <p className="text-xs text-[#4A5568]">{lang === 'hi' ? 'आपके पूर्ण टेस्ट' : 'Your Saved Progress'}</p>
            <p className="font-mono text-2xl font-semibold text-[#15803D] tabular-nums">
              {attemptsCount} {lang === 'hi' ? 'टेस्ट' : 'tests'}
            </p>
            <button
              type="button"
              onClick={onOpenProgress}
              className="text-xs font-semibold text-[#D96B16] hover:text-[#B8560D] cursor-pointer"
            >
              {revisedCount} revised · {studyStreak}d streak →
            </button>
          </div>
          <div className="bg-white border border-[#E5DEC9] rounded-xl p-4 space-y-0.5">
            <p className="text-xs text-[#4A5568]">{lang === 'hi' ? 'नवोदय प्रवेश परीक्षा' : 'JNVST Entrance Prep'}</p>
            <p className="font-mono text-2xl font-semibold text-[#14213D] tabular-nums">Class 6 & 9</p>
            <button
              type="button"
              onClick={onOpenJnvst}
              className="text-xs font-semibold text-[#D96B16] hover:text-[#B8560D] cursor-pointer"
            >
              {lang === 'hi' ? 'मॉक सिम्युलेटर खोलें →' : 'Launch Entrance Mocks →'}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Classes 4 to 12 Direct Directory */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5DEC9] pb-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14213D]">
              {lang === 'hi' ? 'अपनी कक्षा चुनें (कक्षा 4 से 12)' : 'Choose Your Class (Classes 4 to 12)'}
            </h2>
            <p className="text-sm text-[#4A5568]">
              {lang === 'hi'
                ? 'हर कक्षा में NCERT विषय, द्विभाषी रिवीज़न नोट्स, वीडियो लिंक और अभ्यास टेस्ट उपलब्ध हैं।'
                : 'Every grade includes NCERT subjects, bilingual revision sheets, TheMasterNI lesson links, and live quizzes.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenMocks}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D96B16] hover:text-[#B8560D] cursor-pointer"
          >
            <Timer className="w-4 h-4" />
            <span>{lang === 'hi' ? 'सभी मॉक टेस्ट देखें' : 'Browse All Timed Mocks'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GRADE_LIST.map((grade) => {
            const subs = getSubjectsByGrade(grade);
            const chCount = subs.reduce((acc, s) => acc + s.chapters.length, 0);
            const isSelected = state.activeClass === grade;

            return (
              <button
                key={grade}
                type="button"
                onClick={() => onSelectClass(grade)}
                className={`text-left rounded-xl border p-5 flex flex-col justify-between gap-4 cursor-pointer ${
                  isSelected
                    ? 'bg-[#FDF3E7]/70 border-[#D96B16]/60'
                    : 'bg-white border-[#E5DEC9] hover:border-[#14213D]/50'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#4A5568] tabular-nums">
                    <span>{tText(GRADE_BANDS[grade], lang === 'both' ? 'en' : lang)}</span>
                    <span className="font-mono">{subs.length} subjects · {chCount} ch.</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#14213D]">
                    {tText(UI_LABELS.classLabel, lang === 'both' ? 'en' : lang)} {grade}
                  </h3>
                  <p className="text-xs text-[#4A5568] leading-relaxed line-clamp-2">
                    {subs.map((s) => tText(s.title, lang === 'both' ? 'en' : lang)).join(' · ')}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-[#D96B16]">
                  <span>{lang === 'hi' ? 'पाठ्यक्रम और क्विज़ खोलें' : 'Open Syllabus & Quizzes'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Two Editorial Feature Spotlights */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden flex flex-col">
          <div className="aspect-[16/9] bg-[#F4EFE4] border-b border-[#E5DEC9] overflow-hidden">
            {!revImgErr ? (
              <img
                src={revisionArtImg}
                alt="Academic illustration of chemistry flask, botanical leaf, globe, and drafting compass on ivory paper"
                referrerPolicy="no-referrer"
                onError={() => setRevImgErr(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-display text-[#14213D]">
                NCERT Revision & Mock Tests
              </div>
            )}
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs text-[#4A5568]">
                {lang === 'hi' ? 'रिवीज़न-केंद्रित अभ्यास एवं बोर्ड मॉक' : 'Chapter Revision & Timed CBSE Mocks'}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#14213D]">
                {lang === 'hi'
                  ? 'द्विभाषी नोट्स, सूत्र कार्ड और तुरंत स्कोर'
                  : 'Bilingual Notes, Formula Cards & Real-Time Scoring'}
              </h3>
              <p className="text-sm text-[#4A5568] leading-relaxed">
                {lang === 'hi'
                  ? 'अंग्रेज़ी और हिन्दी माध्यम के बीच एक क्लिक में स्विच करें। हर प्रश्न के साथ स्पष्ट NCERT व्याख्या और कमज़ोर अध्याय ट्रैकिंग पाएं।'
                  : 'Switch smoothly between English, Hindi, or side-by-side Dual mode while revising NCERT formulas and taking timed subject mocks.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenMocks}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D96B16] hover:text-[#B8560D] self-start cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>{lang === 'hi' ? 'कक्षा मॉक टेस्ट देखें' : 'Open Timed Mock Tests'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden flex flex-col">
          <div className="aspect-[16/9] bg-[#F4EFE4] border-b border-[#E5DEC9] overflow-hidden">
            {!jnvImgErr ? (
              <img
                src={jnvstArtImg}
                alt="Geometric reasoning and drafting shapes on warm graph paper for JNVST entrance preparation"
                referrerPolicy="no-referrer"
                onError={() => setJnvImgErr(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-display text-[#14213D]">
                JNVST Class 6 & 9 Simulator
              </div>
            )}
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs text-[#4A5568]">
                {lang === 'hi' ? 'जवाहर नवोदय विद्यालय चयन परीक्षा' : 'Jawahar Navodaya Vidyalaya Selection Test'}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#14213D]">
                {lang === 'hi'
                  ? 'JNVST कक्षा 6 व कक्षा 9 प्रवेश सिम्युलेटर'
                  : 'Dedicated JNVST Class 6 & Class 9 Prep Hub'}
              </h3>
              <p className="text-sm text-[#4A5568] leading-relaxed">
                {lang === 'hi'
                  ? 'मानसिक योग्यता, अंकगणित, विज्ञान और भाषा के आधिकारिक NVS पैटर्न पर आधारित समयबद्ध मॉक पेपर और खंड-वार ड्रिल।'
                  : 'Practice Mental Ability, Arithmetic, Science, and Language with authentic sectional blueprints and no-negative-marking timed mocks.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenJnvst}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D96B16] hover:text-[#B8560D] self-start cursor-pointer"
            >
              <Timer className="w-4 h-4" />
              <span>{lang === 'hi' ? 'JNVST तैयारी केंद्र खोलें' : 'Go to JNVST Prep Hub'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
