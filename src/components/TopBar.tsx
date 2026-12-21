import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { tText, UI_LABELS } from '../utils/bilingual';

export type TopRoute = 'home' | 'classes' | 'mocks' | 'jnvst' | 'progress';

interface TopBarProps {
  activeRoute: TopRoute;
  onNavigate: (route: TopRoute) => void;
  onQuickMock: () => void;
}

export function TopBar({ activeRoute, onNavigate, onQuickMock }: TopBarProps) {
  const { state } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: TopRoute; label: string }[] = [
    { id: 'classes', label: tText(UI_LABELS.navClasses, state.language === 'both' ? 'en' : state.language) },
    { id: 'mocks', label: tText(UI_LABELS.navMockTests, state.language === 'both' ? 'en' : state.language) },
    { id: 'jnvst', label: tText(UI_LABELS.navJnvst, state.language === 'both' ? 'en' : state.language) },
    { id: 'progress', label: tText(UI_LABELS.navProgress, state.language === 'both' ? 'en' : state.language) },
  ];

  const handleNavClick = (id: TopRoute) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-sm border-b border-[#E5DEC9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-2xl font-bold tracking-tight text-[#14213D] hover:text-[#D96B16] whitespace-nowrap shrink-0 cursor-pointer"
        >
          TheMasterNI
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5568]" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isActive
                    ? 'text-[#14213D] border-[#D96B16] font-semibold'
                    : 'border-transparent hover:text-[#14213D] hover:border-[#E5DEC9]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA button (plus mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onQuickMock();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#D96B16] hover:bg-[#B8560D] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            {tText(UI_LABELS.ctaTakeMock, state.language === 'both' ? 'en' : state.language)}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5DEC9] bg-white text-[#14213D] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5DEC9] bg-[#FAF8F3] px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                  isActive ? 'bg-[#FDF3E7] text-[#B8560D] font-semibold' : 'text-[#14213D] hover:bg-[#F4EFE4]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onQuickMock();
            }}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#D96B16] hover:bg-[#B8560D] rounded-lg cursor-pointer"
          >
            {tText(UI_LABELS.ctaTakeMock, state.language === 'both' ? 'en' : state.language)}
          </button>
        </div>
      )}
    </header>
  );
}
