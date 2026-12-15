import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  Award,
  Briefcase,
  Compass,
  ExternalLink,
  Linkedin,
  Mail,
  User,
  Users,
  X,
} from 'lucide-react';
import { PortfolioSectionKey, SITE_PROFILE } from '../data/portfolioContent';

interface BottomNavButtonProps {
  activeSection: PortfolioSectionKey | null;
  onSelectSection: (section: PortfolioSectionKey) => void;
  onGoOverview: () => void;
  onGoContact: () => void;
}

const SECTION_MENU_ITEMS: {
  key: PortfolioSectionKey;
  label: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}[] = [
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'works', label: 'My Works', icon: Briefcase },
  { key: 'certificates', label: 'Certificates', icon: Award },
  { key: 'activities', label: 'Extra Curricular Activities', icon: Users },
];

export const BottomNavButton: React.FC<BottomNavButtonProps> = ({
  activeSection,
  onSelectSection,
  onGoOverview,
  onGoContact,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open]);

  const handleSelectSection = (key: PortfolioSectionKey) => {
    setOpen(false);
    onSelectSection(key);
  };

  const handleOverview = () => {
    setOpen(false);
    onGoOverview();
  };

  const handleContact = () => {
    setOpen(false);
    onGoContact();
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 no-print"
    >
      {open && (
        <nav
          id="bottom-quick-nav-menu"
          aria-label="Quick section menu"
          className="w-64 sm:w-72 bg-white border border-slate-200 rounded-xl shadow-xl p-2 space-y-1 animate-modal-enter"
        >
          <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-mono text-slate-500">
              Navigate Portfolio
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick menu"
              className="w-7 h-7 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleOverview}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 ${
              activeSection === null
                ? 'bg-slate-100 text-slate-900 font-semibold'
                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <ArrowUp className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <span className="truncate">Overview</span>
          </button>

          <div className="border-t border-slate-100 my-1" />

          {SECTION_MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleSelectSection(item.key)}
                aria-pressed={isActive}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 ${
                  isActive
                    ? 'bg-slate-900 text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-orange-400' : 'text-slate-400'
                  }`}
                  aria-hidden={true}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}

          <div className="border-t border-slate-100 my-1" />

          <button
            type="button"
            onClick={handleContact}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-orange-600 rounded-lg transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
          >
            <Mail className="w-4 h-4 text-orange-600 shrink-0" aria-hidden="true" />
            <span className="truncate">Contact</span>
          </button>

          <a
            href={SITE_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="w-full flex items-center justify-between gap-2.5 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-orange-600 rounded-lg transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Linkedin className="w-4 h-4 text-orange-600 shrink-0" aria-hidden="true" />
              <span className="truncate">LinkedIn</span>
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
          </a>
        </nav>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="bottom-quick-nav-menu"
        aria-label={open ? 'Close bottom navigation menu' : 'Open bottom navigation menu'}
        className={`inline-flex items-center justify-center gap-2 h-11 px-4 text-sm font-semibold text-white rounded-full shadow-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-600 ${
          open
            ? 'bg-orange-600 hover:bg-orange-700 border border-orange-500'
            : 'bg-slate-900 hover:bg-orange-600 border border-slate-700/60'
        }`}
      >
        {open ? (
          <X className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
        ) : (
          <Compass className="w-4 h-4 text-orange-400 shrink-0" aria-hidden="true" />
        )}
        <span>Menu</span>
      </button>
    </div>
  );
};
