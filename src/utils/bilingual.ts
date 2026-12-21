import type { BilingualText, LanguageMode } from '../types/curriculum';

export function tText(text: BilingualText, lang: LanguageMode): string {
  if (lang === 'hi') return text.hi;
  if (lang === 'en') return text.en;
  return `${text.en} / ${text.hi}`;
}

export const UI_LABELS = {
  navClasses: { en: 'Classes 4–12', hi: 'कक्षा 4–12' },
  navMockTests: { en: 'Mock Tests', hi: 'मॉक टेस्ट' },
  navJnvst: { en: 'JNVST Prep', hi: 'JNVST तैयारी' },
  navProgress: { en: 'Progress', hi: 'प्रगति रिपोर्ट' },
  ctaTakeMock: { en: 'Take Mock Test', hi: 'मॉक टेस्ट दें' },
  ctaStartRevision: { en: 'Start Revising', hi: 'रिवीज़न शुरू करें' },
  ctaExploreJnvst: { en: 'Explore JNVST Prep', hi: 'JNVST तैयारी देखें' },
  heroKicker: {
    en: 'JNV · NVS · CBSE NCERT Companion · Classes 4 to 12',
    hi: 'JNV · NVS · CBSE NCERT साथी · कक्षा 4 से 12',
  },
  heroTitle: {
    en: 'Revise every NCERT chapter, test yourself in real time, and watch your mastery grow.',
    hi: 'हर NCERT अध्याय दोहराएं, रियल-टाइम टेस्ट दें और अपनी तैयारी को मज़बूत बनाएं।',
  },
  heroSubtitle: {
    en: 'Built to pair directly with TheMasterNI YouTube lessons. Study structured bilingual chapter notes, solve chapter quizzes with instant explanations, practice timed CBSE & JNVST mock tests, and track scores right in your browser.',
    hi: 'TheMasterNI YouTube पाठों के साथ तैयार किया गया। द्विभाषी अध्याय नोट्स पढ़ें, तुरंत व्याख्या वाले अभ्यास क्विज़ हल करें, समयबद्ध CBSE और JNVST मॉक टेस्ट दें और अपनी प्रगति सीधे ब्राउज़र में ट्रैक करें।',
  },
  classLabel: { en: 'Class', hi: 'कक्षा' },
  chapters: { en: 'Chapters', hi: 'अध्याय' },
  revised: { en: 'Revised', hi: 'दोहराया गया' },
  notRevised: { en: 'Not yet revised', hi: 'अभी बाकी' },
  markRevised: { en: 'Mark Chapter Revised', hi: 'अध्याय पूर्ण चिह्नित करें' },
  markedRevised: { en: 'Chapter Marked Revised', hi: 'अध्याय पूर्ण हो चुका है' },
  practiceQuiz: { en: 'Revision Practice Quiz', hi: 'अभ्यास क्विज़ (व्याख्या सहित)' },
  timedQuiz: { en: 'Timed Revision Test', hi: 'समयबद्ध रिवीज़न टेस्ट' },
  watchVideo: { en: 'Watch on TheMasterNI', hi: 'TheMasterNI वीडियो पाठ देखें' },
  correctLabel: { en: 'Correct', hi: 'सही उत्तर' },
  incorrectLabel: { en: 'Needs Review', hi: 'पुनः समझें' },
  explanationLabel: { en: 'Explanation', hi: 'व्याख्या' },
  submitTest: { en: 'Submit Test', hi: 'टेस्ट सबमिट करें' },
  nextQuestion: { en: 'Next Question', hi: 'अगला प्रश्न' },
  prevQuestion: { en: 'Previous', hi: 'पिछला' },
  finishReview: { en: 'View Scorecard', hi: 'स्कोरकार्ड देखें' },
  markForReview: { en: 'Mark for Review', hi: 'समीक्षा के लिए चिह्नित करें' },
  bookmarkQuestion: { en: 'Save for Revision', hi: 'रिवीज़न हेतु सहेजें' },
  bookmarked: { en: 'Saved', hi: 'सहेजा गया' },
  scoreLabel: { en: 'Live Score', hi: 'लाइव स्कोर' },
  timeLeft: { en: 'Time Left', hi: 'शेष समय' },
  allStreams: { en: 'All Streams', hi: 'सभी संकाय' },
  streamScience: { en: 'Science', hi: 'विज्ञान' },
  streamCommerce: { en: 'Commerce', hi: 'वाणिज्य' },
  streamHumanities: { en: 'Humanities', hi: 'मानविकी / कला' },
} as const;

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
