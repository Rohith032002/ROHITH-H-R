import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PortfolioSectionKey, SITE_PROFILE } from '../data/portfolioContent';

interface NavbarProps {
  activeSection: PortfolioSectionKey | null;
  onSelectSection: (section: PortfolioSectionKey) => void;
}

const NAV_ITEMS: { key: PortfolioSectionKey; label: string }[] = [
  { key: 'profile', label: 'Profile' },
  { key: 'works', label: 'My Works' },
  { key: 'certificates', label: 'Certificates' },
  { key: 'activities', label: 'Extra Curricular Activities' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onSelectSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (key: PortfolioSectionKey) => {
    setMobileOpen(false);
    onSelectSection(key);
  };

  return (
    <header
      className={`sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 transition-shadow duration-200 no-print ${
        scrolled ? 'shadow-xs' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 rounded-sm"
        >
          {SITE_PROFILE.name}
        </a>

        {/* Zone 2: 4 clean single-line navigation controls */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavClick(item.key)}
                aria-pressed={isActive}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 rounded-sm ${
                  isActive
                    ? 'text-slate-900 font-semibold underline underline-offset-8 decoration-2 decoration-orange-600'
                    : 'hover:text-slate-900 hover:underline underline-offset-8 decoration-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`mailto:${SITE_PROFILE.email}`}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-orange-600 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-600"
          >
            Email me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 border border-slate-200 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavClick(item.key)}
                aria-pressed={isActive}
                className={`w-full text-left block px-3 py-2.5 text-base font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-800 hover:text-orange-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <a
            href={`mailto:${SITE_PROFILE.email}`}
            className="block mt-2 px-4 py-3 text-center text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors"
          >
            Email me
          </a>
        </nav>
      )}
    </header>
  );
};
