import type { BilingualText, GradeNumber, MockSectionDef, MockTestConfig, QuizQuestion } from '../types/curriculum';
import { getSubjectsByGrade } from './richContentBank';
import { getJnvstMockTests } from './jnvstBank';

const b = (en: string, hi: string): BilingualText => ({ en, hi });

/**
 * Dynamically builds authentic Subject-wise & Full Term CBSE/NVS Mock Tests
 * for any class from Class 4 to Class 12 using verified chapter questions.
 */
export function getCbseMocksByGrade(grade: GradeNumber): MockTestConfig[] {
  const subjects = getSubjectsByGrade(grade);
  const mocks: MockTestConfig[] = [];

  // 1. Combined Full-Syllabus / Pre-Board Multi-Subject Mock for the grade
  const allSections: MockSectionDef[] = [];
  const combinedQuestions: QuizQuestion[] = [];

  subjects.forEach((subject) => {
    const picked: QuizQuestion[] = [];
    subject.chapters.forEach((ch) => {
      if (ch.questions.length > 0) {
        picked.push(ch.questions[0]);
      }
    });
    const sectionQuestions = picked.slice(0, 4);
    if (sectionQuestions.length > 0) {
      allSections.push({
        id: subject.id,
        title: subject.title,
        questionIds: sectionQuestions.map((q) => q.id),
      });
      combinedQuestions.push(...sectionQuestions);
    }
  });

  if (combinedQuestions.length > 0) {
    const isBoard = grade === 10 || grade === 12;
    mocks.push({
      id: `mock-c${grade}-annual-full`,
      title: isBoard
        ? b(`Class ${grade} CBSE Board — Full Syllabus Combined Mock`, `कक्षा ${grade} CBSE बोर्ड — पूर्ण पाठ्यक्रम संयुक्त मॉक टेस्ट`)
        : b(`Class ${grade} NVS/CBSE — Annual Combined Revision Mock`, `कक्षा ${grade} NVS/CBSE — वार्षिक संयुक्त रिवीज़न मॉक टेस्ट`),
      subtitle: b(
        `Multi-subject exam simulator covering ${subjects.length} subjects · Instant chapter diagnostics`,
        `${subjects.length} विषयों का बहु-विषयक परीक्षा सिम्युलेटर · अध्याय-वार विश्लेषण`
      ),
      category: 'cbse-term',
      classNum: grade,
      durationMinutes: Math.max(15, combinedQuestions.length * 2),
      totalMarks: combinedQuestions.length,
      marksPerQuestion: 1,
      sections: allSections,
      questions: combinedQuestions,
    });
  }

  // 2. Subject-specific Full Revision Mock Tests (Term 1 + Term 2)
  subjects.forEach((subject) => {
    const term1Qs: QuizQuestion[] = [];
    const term2Qs: QuizQuestion[] = [];

    subject.chapters.forEach((ch) => {
      const sample = ch.questions.slice(0, 2);
      if (ch.term === 1) term1Qs.push(...sample);
      else term2Qs.push(...sample);
    });

    const subjectQs = [...term1Qs, ...term2Qs];
    const sections: MockSectionDef[] = [];
    if (term1Qs.length > 0) {
      sections.push({
        id: `${subject.id}-t1`,
        title: b('Term 1 Chapters', 'सत्र 1 अध्याय'),
        questionIds: term1Qs.map((q) => q.id),
      });
    }
    if (term2Qs.length > 0) {
      sections.push({
        id: `${subject.id}-t2`,
        title: b('Term 2 Chapters', 'सत्र 2 अध्याय'),
        questionIds: term2Qs.map((q) => q.id),
      });
    }

    mocks.push({
      id: `mock-${subject.id}-full`,
      title: b(
        `Class ${grade} ${subject.title.en} — Complete Subject Mock`,
        `कक्षा ${grade} ${subject.title.hi} — पूर्ण विषय मॉक टेस्ट`
      ),
      subtitle: b(
        `${subject.bookTitle.en} · Covers all ${subject.chapters.length} chapters`,
        `${subject.bookTitle.hi} · सभी ${subject.chapters.length} अध्याय शामिल`
      ),
      category: 'cbse-subject',
      classNum: grade,
      subjectId: subject.id,
      durationMinutes: Math.max(12, subjectQs.length * 2),
      totalMarks: subjectQs.length,
      marksPerQuestion: 1,
      sections,
      questions: subjectQs,
    });
  });

  return mocks;
}

export function getAllMockTestsForGrade(grade: GradeNumber): MockTestConfig[] {
  return getCbseMocksByGrade(grade);
}

export function findMockTestById(mockId: string): MockTestConfig | undefined {
  const jnvst = getJnvstMockTests().find((m) => m.id === mockId);
  if (jnvst) return jnvst;

  const grades: GradeNumber[] = [4, 5, 6, 7, 8, 9, 10, 11, 12];
  for (const g of grades) {
    const found = getCbseMocksByGrade(g).find((m) => m.id === mockId);
    if (found) return found;
  }
  return undefined;
}
