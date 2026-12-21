import { CheckCircle2, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ChapterRevisionStudio } from './components/ChapterRevisionStudio';
import { HomeView } from './components/HomeView';
import { JnvstPrepHub } from './components/JnvstPrepHub';
import { MockTestsHub } from './components/MockTestsHub';
import { ProgressDashboard } from './components/ProgressDashboard';
import { SyllabusHub } from './components/SyllabusHub';
import { type ActiveTestSession, TestEngine } from './components/TestEngine';
import { TopBar, type TopRoute } from './components/TopBar';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { JNVST_CLASS6_QUESTIONS, JNVST_CLASS9_QUESTIONS } from './data/jnvstBank';
import { getCbseMocksByGrade } from './data/mockTests';
import { getChapterById, getSubjectById } from './data/richContentBank';
import { MASTER_YOUTUBE_CONFIG } from './data/youtubeConfig';
import type { ChapterDefinition, GradeNumber, MockTestConfig, SubjectDefinition } from './types/curriculum';

type AppView =
  | { kind: 'home' }
  | { kind: 'classes'; subjectId: string | null }
  | { kind: 'chapter'; chapterId: string }
  | { kind: 'mocks' }
  | { kind: 'jnvst' }
  | { kind: 'progress' }
  | {
      kind: 'test';
      sessionId: string;
      session: ActiveTestSession;
      returnTo: Exclude<AppView, { kind: 'test' }>;
    };

function parseHashToView(fallbackGrade: GradeNumber): { view: Exclude<AppView, { kind: 'test' }>; grade?: GradeNumber } {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash) return { view: { kind: 'home' } };

  const parts = hash.split('/').filter(Boolean);
  if (parts[0] === 'mocks') return { view: { kind: 'mocks' } };
  if (parts[0] === 'jnvst') return { view: { kind: 'jnvst' } };
  if (parts[0] === 'progress') return { view: { kind: 'progress' } };
  if (parts[0] === 'class') {
    const num = Number(parts[1]);
    const valid = [4, 5, 6, 7, 8, 9, 10, 11, 12].includes(num) ? (num as GradeNumber) : fallbackGrade;
    return { view: { kind: 'classes', subjectId: null }, grade: valid };
  }
  if (parts[0] === 'subject' && parts[1]) {
    const sub = getSubjectById(parts[1]);
    if (sub) return { view: { kind: 'classes', subjectId: sub.id }, grade: sub.classNum };
  }
  if (parts[0] === 'chapter' && parts[1]) {
    const found = getChapterById(parts[1]);
    if (found) return { view: { kind: 'chapter', chapterId: found.chapter.id }, grade: found.subject.classNum };
  }
  return { view: { kind: 'home' } };
}

function viewToHash(view: Exclude<AppView, { kind: 'test' }>, activeClass: GradeNumber): string {
  switch (view.kind) {
    case 'home':
      return '#/';
    case 'classes':
      return view.subjectId ? `#/subject/${view.subjectId}` : `#/class/${activeClass}`;
    case 'chapter':
      return `#/chapter/${view.chapterId}`;
    case 'mocks':
      return '#/mocks';
    case 'jnvst':
      return '#/jnvst';
    case 'progress':
      return '#/progress';
  }
}

function MasterniShell() {
  const { state, setActiveClass, toastMessage } = useProgress();

  const [view, setView] = useState<AppView>(() => {
    const parsed = parseHashToView(state.activeClass);
    return parsed.view;
  });

  // Sync initial grade from URL hash if deep-linked on GitHub Pages
  useEffect(() => {
    const parsed = parseHashToView(state.activeClass);
    if (parsed.grade && parsed.grade !== state.activeClass) {
      setActiveClass(parsed.grade);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Listen to browser back/forward hash & popstate navigation
  useEffect(() => {
    const syncFromUrl = () => {
      const parsed = parseHashToView(state.activeClass);
      if (parsed.grade) setActiveClass(parsed.grade);
      setView(parsed.view);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, [state.activeClass, setActiveClass]);

  const navigateView = (next: Exclude<AppView, { kind: 'test' }>, gradeOverride?: GradeNumber) => {
    const targetGrade = gradeOverride ?? state.activeClass;
    if (gradeOverride && gradeOverride !== state.activeClass) {
      setActiveClass(gradeOverride);
    }
    setView(next);
    const nextHash = viewToHash(next, targetGrade);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTopNavigate = (route: TopRoute) => {
    if (route === 'home') navigateView({ kind: 'home' });
    else if (route === 'classes') navigateView({ kind: 'classes', subjectId: null });
    else if (route === 'mocks') navigateView({ kind: 'mocks' });
    else if (route === 'jnvst') navigateView({ kind: 'jnvst' });
    else if (route === 'progress') navigateView({ kind: 'progress' });
  };

  const launchMockTest = (mock: MockTestConfig, returnTo: Exclude<AppView, { kind: 'test' }>) => {
    setView({
      kind: 'test',
      sessionId: `${mock.id}-${Date.now()}`,
      returnTo,
      session: {
        mode: mock.category === 'jnvst-6' || mock.category === 'jnvst-9' ? 'jnvst-mock' : 'cbse-mock',
        title: mock.title,
        subtitle: mock.subtitle,
        classNum: mock.classNum,
        subjectId: mock.subjectId,
        durationMinutes: mock.durationMinutes,
        marksPerQuestion: mock.marksPerQuestion,
        sections: mock.sections,
        questions: mock.questions,
      },
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const launchChapterQuiz = (
    subject: SubjectDefinition,
    chapter: ChapterDefinition,
    timed: boolean,
    returnTo: Exclude<AppView, { kind: 'test' }>
  ) => {
    setView({
      kind: 'test',
      sessionId: `${chapter.id}-${timed ? 'timed' : 'practice'}-${Date.now()}`,
      returnTo,
      session: {
        mode: timed ? 'chapter-timed' : 'chapter-practice',
        title: {
          en: `Ch ${chapter.number}: ${chapter.title.en} (${timed ? 'Timed Test' : 'Practice Quiz'})`,
          hi: `अध्याय ${chapter.number}: ${chapter.title.hi} (${timed ? 'समयबद्ध टेस्ट' : 'अभ्यास क्विज़'})`,
        },
        subtitle: {
          en: `Class ${subject.classNum} ${subject.title.en} · ${timed ? 'Real-Time Timed Assessment' : 'Instant Explanations Mode'}`,
          hi: `कक्षा ${subject.classNum} ${subject.title.hi} · ${timed ? 'समयबद्ध मूल्यांकन' : 'तुरंत व्याख्या मोड'}`,
        },
        classNum: subject.classNum,
        subjectId: subject.id,
        chapterId: chapter.id,
        durationMinutes: Math.max(5, chapter.questions.length * 2),
        marksPerQuestion: 1,
        questions: chapter.questions,
      },
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const launchJnvstSectionDrill = (exam: 'jnvst-6' | 'jnvst-9', sectionName: string) => {
    const pool = exam === 'jnvst-6' ? JNVST_CLASS6_QUESTIONS : JNVST_CLASS9_QUESTIONS;
    const filtered = pool.filter((q) => q.section === sectionName);
    if (filtered.length === 0) return;

    setView({
      kind: 'test',
      sessionId: `${exam}-${sectionName}-${Date.now()}`,
      returnTo: { kind: 'jnvst' },
      session: {
        mode: 'chapter-practice',
        title: {
          en: `${exam === 'jnvst-6' ? 'JNVST Class 6' : 'JNVST Class 9'} — ${sectionName} Practice`,
          hi: `${exam === 'jnvst-6' ? 'JNVST कक्षा 6' : 'JNVST कक्षा 9'} — ${sectionName} अभ्यास`,
        },
        subtitle: {
          en: 'Revision Practice Mode with instant bilingual explanations',
          hi: 'तुरंत द्विभाषी व्याख्या के साथ रिवीज़न अभ्यास मोड',
        },
        classNum: exam,
        durationMinutes: Math.max(8, filtered.length * 2),
        marksPerQuestion: exam === 'jnvst-6' ? 1.25 : 1,
        questions: filtered,
      },
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickHeaderMock = () => {
    const mocks = getCbseMocksByGrade(state.activeClass);
    if (mocks.length > 0) {
      launchMockTest(mocks[0], { kind: 'mocks' });
    } else {
      navigateView({ kind: 'mocks' });
    }
  };

  const handleToolbarClassChange = (grade: GradeNumber) => {
    if (view.kind === 'classes' || view.kind === 'chapter') {
      navigateView({ kind: 'classes', subjectId: null }, grade);
    } else if (view.kind === 'mocks') {
      setActiveClass(grade);
    } else if (view.kind === 'home') {
      setActiveClass(grade);
    }
  };

  const activeTopRoute: TopRoute =
    view.kind === 'home'
      ? 'home'
      : view.kind === 'classes' || view.kind === 'chapter'
        ? 'classes'
        : view.kind === 'mocks'
          ? 'mocks'
          : view.kind === 'jnvst'
            ? 'jnvst'
            : view.kind === 'progress'
              ? 'progress'
              : view.returnTo.kind === 'jnvst'
                ? 'jnvst'
                : view.returnTo.kind === 'mocks'
                  ? 'mocks'
                  : 'classes';

  const openChapterById = (chapterId: string) => {
    const found = getChapterById(chapterId);
    if (found) {
      navigateView({ kind: 'chapter', chapterId: found.chapter.id }, found.subject.classNum);
    }
  };

  const openSubjectById = (subjectId: string) => {
    const found = getSubjectById(subjectId);
    if (found) {
      navigateView({ kind: 'classes', subjectId: found.id }, found.classNum);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#14213D]">
      <TopBar
        activeRoute={activeTopRoute}
        onNavigate={handleTopNavigate}
        onQuickMock={handleQuickHeaderMock}
      />

      <WorkspaceToolbar
        onSelectClass={handleToolbarClassChange}
        showClassStrip={view.kind !== 'test'}
      />

      <main className="flex-1">
        {view.kind === 'home' && (
          <HomeView
            onSelectClass={(grade) => navigateView({ kind: 'classes', subjectId: null }, grade)}
            onOpenMocks={() => navigateView({ kind: 'mocks' })}
            onOpenJnvst={() => navigateView({ kind: 'jnvst' })}
            onOpenProgress={() => navigateView({ kind: 'progress' })}
          />
        )}

        {view.kind === 'classes' && (
          <SyllabusHub
            selectedGrade={state.activeClass}
            selectedSubjectId={view.subjectId}
            onSelectSubject={(subjectId) => navigateView({ kind: 'classes', subjectId })}
            onOpenChapter={openChapterById}
            onQuickChapterQuiz={(sub, ch, timed) =>
              launchChapterQuiz(sub, ch, timed, { kind: 'classes', subjectId: sub.id })
            }
            onStartSubjectMock={(subject) => {
              const subjectMock = getCbseMocksByGrade(subject.classNum).find(
                (m) => m.subjectId === subject.id
              );
              if (subjectMock) {
                launchMockTest(subjectMock, { kind: 'classes', subjectId: subject.id });
              }
            }}
          />
        )}

        {view.kind === 'chapter' && (() => {
          const found = getChapterById(view.chapterId);
          if (!found) {
            return (
              <div className="max-w-3xl mx-auto px-6 py-16 text-center space-y-4">
                <h1 className="font-display text-2xl font-semibold text-[#14213D]">Chapter not found</h1>
                <button
                  type="button"
                  onClick={() => navigateView({ kind: 'classes', subjectId: null })}
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#D96B16] rounded-lg cursor-pointer"
                >
                  Browse Classes 4–12
                </button>
              </div>
            );
          }
          return (
            <ChapterRevisionStudio
              subject={found.subject}
              chapter={found.chapter}
              onBackToSubject={() =>
                navigateView({ kind: 'classes', subjectId: found.subject.id }, found.subject.classNum)
              }
              onSelectChapter={openChapterById}
              onStartPracticeQuiz={() =>
                launchChapterQuiz(found.subject, found.chapter, false, {
                  kind: 'chapter',
                  chapterId: found.chapter.id,
                })
              }
              onStartTimedQuiz={() =>
                launchChapterQuiz(found.subject, found.chapter, true, {
                  kind: 'chapter',
                  chapterId: found.chapter.id,
                })
              }
            />
          );
        })()}

        {view.kind === 'mocks' && (
          <MockTestsHub
            selectedGrade={state.activeClass}
            onStartMock={(mock) => launchMockTest(mock, { kind: 'mocks' })}
          />
        )}

        {view.kind === 'jnvst' && (
          <JnvstPrepHub
            onStartMock={(mock) => launchMockTest(mock, { kind: 'jnvst' })}
            onStartQuickSectionDrill={launchJnvstSectionDrill}
          />
        )}

        {view.kind === 'progress' && (
          <ProgressDashboard
            onOpenChapter={openChapterById}
            onOpenSubject={openSubjectById}
            onQuickStartMock={handleQuickHeaderMock}
          />
        )}

        {view.kind === 'test' && (
          <TestEngine
            key={view.sessionId}
            session={view.session}
            onExit={() => navigateView(view.returnTo)}
            onOpenChapterRevision={openChapterById}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E5DEC9] bg-white/60 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4A5568]">
          <div className="space-y-1">
            <p className="font-display text-base font-semibold text-[#14213D]">TheMasterNI</p>
            <p>
              {state.language === 'hi'
                ? 'JNV एवं NVS CBSE NCERT रिवीज़न साथी · कक्षा 4 से 12 और JNVST प्रवेश तैयारी'
                : 'JNV & NVS CBSE NCERT Revision Companion · Classes 4 to 12 & JNVST Entrance Prep'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigateView({ kind: 'classes', subjectId: null })}
              className="hover:text-[#14213D] cursor-pointer"
            >
              {state.language === 'hi' ? 'कक्षा 4–12' : 'Classes 4–12'}
            </button>
            <button
              type="button"
              onClick={() => navigateView({ kind: 'mocks' })}
              className="hover:text-[#14213D] cursor-pointer"
            >
              {state.language === 'hi' ? 'मॉक टेस्ट' : 'Mock Tests'}
            </button>
            <button
              type="button"
              onClick={() => navigateView({ kind: 'jnvst' })}
              className="hover:text-[#14213D] cursor-pointer"
            >
              {state.language === 'hi' ? 'JNVST तैयारी' : 'JNVST Prep'}
            </button>
            <a
              href={MASTER_YOUTUBE_CONFIG.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#D96B16]"
            >
              <span>{MASTER_YOUTUBE_CONFIG.channelHandle}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={MASTER_YOUTUBE_CONFIG.playlistsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#D96B16]"
            >
              <span>{state.language === 'hi' ? 'प्लेलिस्ट' : 'Playlists'}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>

      {/* Subtle Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#14213D] text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5 text-xs sm:text-sm max-w-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-[#D96B16] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <MasterniShell />
    </ProgressProvider>
  );
}
