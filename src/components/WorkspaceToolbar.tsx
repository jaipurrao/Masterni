import { GRADE_LIST } from '../data/curriculumRegistry';
import { useProgress } from '../context/ProgressContext';
import type { GradeNumber, LanguageMode } from '../types/curriculum';

interface WorkspaceToolbarProps {
  onSelectClass?: (grade: GradeNumber) => void;
  showClassStrip?: boolean;
}

export function WorkspaceToolbar({ onSelectClass, showClassStrip = true }: WorkspaceToolbarProps) {
  const { state, setLanguage, setActiveClass } = useProgress();

  const handleGrade = (g: GradeNumber) => {
    setActiveClass(g);
    onSelectClass?.(g);
  };

  const langOptions: { id: LanguageMode; label: string }[] = [
    { id: 'en', label: 'English' },
    { id: 'hi', label: 'हिन्दी' },
    { id: 'both', label: 'EN + हिं' },
  ];

  return (
    <div className="border-b border-[#E5DEC9] bg-[#F4EFE4]/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {showClassStrip ? (
          <div className="flex items-center gap-2 overflow-x-auto py-0.5" role="group" aria-label="Select Class 4 to 12">
            <span className="text-xs font-medium text-[#4A5568] whitespace-nowrap shrink-0 mr-1">
              {state.language === 'hi' ? 'कक्षा चुनें:' : 'Select Class:'}
            </span>
            <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5DEC9] rounded-lg">
              {GRADE_LIST.map((grade) => {
                const active = state.activeClass === grade;
                return (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => handleGrade(grade)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                      active
                        ? 'bg-[#14213D] text-white'
                        : 'text-[#4A5568] hover:text-[#14213D] hover:bg-[#FAF8F3]'
                    }`}
                  >
                    {state.language === 'hi' ? `कक्षा ${grade}` : `${grade}`}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="text-xs text-[#4A5568]">
            {state.language === 'hi'
              ? 'द्विभाषी शिक्षण माध्यम चुनें'
              : 'Switch medium anytime — English, Hindi, or Dual'}
          </div>
        )}

        <div
          className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5DEC9] rounded-lg shrink-0"
          role="group"
          aria-label="Language medium"
        >
          {langOptions.map((opt) => {
            const active = state.language === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLanguage(opt.id)}
                className={`px-3 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#D96B16] text-white'
                    : 'text-[#4A5568] hover:text-[#14213D] hover:bg-[#FAF8F3]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
