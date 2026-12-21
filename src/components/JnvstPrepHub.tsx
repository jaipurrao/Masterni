import { ArrowRight, BookOpen, CheckCircle2, Clock, Timer } from 'lucide-react';
import { useMemo, useState } from 'react';
import jnvstArtImg from '../assets/images/jnvst_reasoning_motif_1797794935954.jpg';
import { useProgress } from '../context/ProgressContext';
import { getJnvstMockTests, JNVST_CLASS6_QUESTIONS, JNVST_CLASS9_QUESTIONS } from '../data/jnvstBank';
import type { MockTestConfig } from '../types/curriculum';
import { tText } from '../utils/bilingual';

interface JnvstPrepHubProps {
  onStartMock: (mock: MockTestConfig) => void;
  onStartQuickSectionDrill: (exam: 'jnvst-6' | 'jnvst-9', sectionName: string) => void;
}

export function JnvstPrepHub({ onStartMock, onStartQuickSectionDrill }: JnvstPrepHubProps) {
  const { state } = useProgress();
  const lang = state.language;
  const [activeTrack, setActiveTrack] = useState<'jnvst-6' | 'jnvst-9'>('jnvst-6');
  const [imgError, setImgError] = useState(false);

  const allMocks = useMemo(() => getJnvstMockTests(), []);
  const trackMocks = allMocks.filter((m) => m.category === activeTrack);

  const class6Blueprint = [
    {
      section: 'Mental Ability',
      title: { en: 'Mental Ability Test (MAT)', hi: 'मानसिक योग्यता परीक्षण (MAT)' },
      official: '40 Qs · 50 Marks · 60 min',
      desc: {
        en: 'Odd-One-Out, Figure Matching, Pattern Completion, Series, Analogy, Mirror Imaging, and Space Visualisation.',
        hi: 'असंगत आकृति, श्रृंखला पूर्ति, सादृश्यता, दर्पण प्रतिबिंब, कूट पैटर्न और दिशा बोध।',
      },
      availableCount: JNVST_CLASS6_QUESTIONS.filter((q) => q.section === 'Mental Ability').length,
    },
    {
      section: 'Arithmetic',
      title: { en: 'Arithmetic Test', hi: 'अंकगणित परीक्षण' },
      official: '20 Qs · 25 Marks · 30 min',
      desc: {
        en: 'Number system, LCM & HCF, fractions, decimals, speed-distance-time, profit & loss, and area-perimeter.',
        hi: 'संख्या पद्धति, ल.स.-म.स., भिन्न, दशमलव, चाल-दूरी-समय, लाभ-हानि और क्षेत्रफल-परिमाप।',
      },
      availableCount: JNVST_CLASS6_QUESTIONS.filter((q) => q.section === 'Arithmetic').length,
    },
    {
      section: 'Language',
      title: { en: 'Language Test (English / Hindi)', hi: 'भाषा परीक्षण (अंग्रेज़ी / हिन्दी)' },
      official: '20 Qs · 25 Marks · 30 min',
      desc: {
        en: 'Unseen reading comprehension passages, synonyms, antonyms, and core grammar accuracy.',
        hi: 'अपठित गद्यांश, पर्यायवाची, विलोम और शुद्ध वाक्य व्याकरण।',
      },
      availableCount: JNVST_CLASS6_QUESTIONS.filter((q) => q.section === 'Language').length,
    },
  ];

  const class9Blueprint = [
    {
      section: 'Mathematics',
      title: { en: 'Mathematics (Class 8 NCERT)', hi: 'गणित (कक्षा 8 NCERT स्तर)' },
      official: '35 Qs · 35 Marks',
      desc: {
        en: 'Rational numbers, exponents, algebraic identities, quadrilaterals, compound interest, and 3D mensuration.',
        hi: 'परिमेय संख्याएँ, घातांक, बीजीय सर्वसमिकाएँ, चतुर्भुज, चक्रवृद्धि ब्याज और क्षेत्रमिति।',
      },
      availableCount: JNVST_CLASS9_QUESTIONS.filter((q) => q.section === 'Mathematics').length,
    },
    {
      section: 'General Science',
      title: { en: 'General Science (Class 8 NCERT)', hi: 'सामान्य विज्ञान (कक्षा 8 NCERT स्तर)' },
      official: '35 Qs · 35 Marks',
      desc: {
        en: 'Microorganisms, force & pressure, sound waves, chemical effects of current, and light reflection.',
        hi: 'सूक्ष्मजीव, बल व दाब, ध्वनि, विद्युत धारा के रासायनिक प्रभाव और प्रकाश परावर्तन।',
      },
      availableCount: JNVST_CLASS9_QUESTIONS.filter((q) => q.section === 'General Science').length,
    },
    {
      section: 'English',
      title: { en: 'English Grammar & Comprehension', hi: 'अंग्रेज़ी व्याकरण एवं बोध' },
      official: '15 Qs · 15 Marks',
      desc: {
        en: 'Active-passive voice, prepositions, tenses, modals, and unseen passages.',
        hi: 'एक्टिव-पैसिव वॉइस, पूर्वसर्ग, काल, मॉडल्स और गद्यांश।',
      },
      availableCount: JNVST_CLASS9_QUESTIONS.filter((q) => q.section === 'English').length,
    },
    {
      section: 'Hindi',
      title: { en: 'Hindi Vyakaran & Bodh', hi: 'हिन्दी व्याकरण एवं बोध' },
      official: '15 Qs · 15 Marks',
      desc: {
        en: 'Sandhi-Vichchhed, Samas, Muhavare, Paryayvachi, Vilom, and Shuddh Vartani.',
        hi: 'संधि-विच्छेद, समास, मुहावरे, पर्यायवाची, विलोम और शुद्ध वर्तनी।',
      },
      availableCount: JNVST_CLASS9_QUESTIONS.filter((q) => q.section === 'Hindi').length,
    },
  ];

  const blueprint = activeTrack === 'jnvst-6' ? class6Blueprint : class9Blueprint;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Editorial 2-Column Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-[#E5DEC9] pb-8">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <p className="text-xs text-[#4A5568]">
              {lang === 'hi'
                ? 'जवाहर नवोदय विद्यालय चयन परीक्षा · कक्षा 6 एवं कक्षा 9 पार्श्व प्रवेश'
                : 'Jawahar Navodaya Vidyalaya Selection Test · Official Exam Pattern'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14213D] leading-tight">
              {lang === 'hi'
                ? 'JNVST प्रवेश परीक्षा की सटीक तैयारी और मॉक सिम्युलेटर'
                : 'Targeted JNVST Class 6 & Class 9 Entrance Preparation'}
            </h1>
            <p className="text-[15px] text-[#4A5568] leading-relaxed max-w-2xl">
              {lang === 'hi'
                ? 'मानसिक योग्यता, अंकगणित, विज्ञान और भाषा के खंड-वार अभ्यास तथा पूर्ण समयबद्ध प्रवेश मॉक पेपर हल करें — तुरंत स्कोर और द्विभाषी व्याख्या के साथ।'
                : 'Master Mental Ability, Arithmetic, Science, and Language with official NVS sectional drills and timed entrance mock papers featuring real-time scoring.'}
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5DEC9] rounded-lg self-start">
            <button
              type="button"
              onClick={() => setActiveTrack('jnvst-6')}
              className={`px-4 py-2 text-sm font-semibold rounded-md cursor-pointer ${
                activeTrack === 'jnvst-6'
                  ? 'bg-[#14213D] text-white'
                  : 'text-[#4A5568] hover:text-[#14213D]'
              }`}
            >
              {lang === 'hi' ? 'JNVST कक्षा 6 प्रवेश' : 'JNVST Class 6 Entry'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTrack('jnvst-9')}
              className={`px-4 py-2 text-sm font-semibold rounded-md cursor-pointer ${
                activeTrack === 'jnvst-9'
                  ? 'bg-[#14213D] text-white'
                  : 'text-[#4A5568] hover:text-[#14213D]'
              }`}
            >
              {lang === 'hi' ? 'JNVST कक्षा 9 पार्श्व प्रवेश' : 'JNVST Class 9 Lateral Entry'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full min-h-[220px] rounded-xl overflow-hidden border border-[#E5DEC9] bg-[#F4EFE4]">
            {!imgError ? (
              <img
                src={jnvstArtImg}
                alt="Geometric reasoning and mathematics drafting illustration on warm graph paper"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-6 text-center font-display text-[#14213D]">
                JNVST Mental Ability & Mathematics
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Timed JNVST Mock Papers */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-semibold text-[#14213D]">
          {activeTrack === 'jnvst-6'
            ? lang === 'hi' ? 'JNVST कक्षा 6 समयबद्ध मॉक टेस्ट' : 'JNVST Class 6 Timed Mock Tests'
            : lang === 'hi' ? 'JNVST कक्षा 9 समयबद्ध मॉक टेस्ट' : 'JNVST Class 9 Timed Mock Tests'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {trackMocks.map((mock) => (
            <div
              key={mock.id}
              className="bg-white border border-[#E5DEC9] rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5568] tabular-nums">
                  <span>
                    {mock.questions.length} {lang === 'hi' ? 'प्रश्न' : 'Questions'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {mock.totalMarks} {lang === 'hi' ? 'अंक' : 'Marks'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{mock.durationMinutes} min</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#15803D] font-medium">
                    {lang === 'hi' ? 'कोई ऋणात्मक अंकन नहीं' : 'No Negative Marking'}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#14213D]">
                  {tText(mock.title, lang)}
                </h3>
                <p className="text-sm text-[#4A5568]">{tText(mock.subtitle, lang)}</p>
              </div>

              <div className="pt-4 border-t border-[#E5DEC9] flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#4A5568]">
                  <Clock className="w-3.5 h-3.5" />
                  {mock.sections.length} {lang === 'hi' ? 'परीक्षा खंड' : 'Exam Sections'}
                </span>
                <button
                  type="button"
                  onClick={() => onStartMock(mock)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#D96B16] hover:bg-[#B8560D] rounded-lg whitespace-nowrap cursor-pointer"
                >
                  <Timer className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'मॉक टेस्ट दें' : 'Launch Mock'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sectional Syllabus Blueprint & Instant Practice Drills */}
      <div className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold text-[#14213D]">
            {lang === 'hi' ? 'खंड-वार पाठ्यक्रम एवं अभ्यास ड्रिल' : 'Official Section Blueprint & Practice Drills'}
          </h2>
          <p className="text-sm text-[#4A5568]">
            {lang === 'hi'
              ? 'तुरंत व्याख्या सहित किसी भी एक खंड का अलग से अभ्यास करें।'
              : 'Practice any exam section individually in Revision Mode with step-by-step bilingual explanations.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {blueprint.map((item) => (
            <div
              key={item.section}
              className="bg-white border border-[#E5DEC9] rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <p className="text-xs font-mono text-[#D96B16] font-medium tabular-nums">
                  {item.official}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#14213D]">
                  {tText(item.title, lang)}
                </h3>
                <p className="text-sm text-[#4A5568] leading-relaxed">{tText(item.desc, lang)}</p>
              </div>

              <div className="pt-3 border-t border-[#E5DEC9] flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#4A5568] tabular-nums">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" />
                  {item.availableCount} {lang === 'hi' ? 'अभ्यास प्रश्न' : 'Practice Qs'}
                </span>
                <button
                  type="button"
                  onClick={() => onStartQuickSectionDrill(activeTrack, item.section)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14213D] hover:text-[#D96B16] cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{lang === 'hi' ? 'अभ्यास शुरू करें' : 'Practice Section'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
