import React, { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  ChevronRight,
  Linkedin,
  Mail,
  MapPin,
  Printer,
  User,
  Users,
  X,
} from 'lucide-react';
import { PortfolioSectionKey, SITE_PROFILE } from '../data/portfolioContent';
import { TJointMeshIllustration } from './TJointMeshIllustration';

interface SectionButtonConfig {
  key: PortfolioSectionKey;
  index: string;
  label: string;
  caption: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const SECTION_BUTTONS: SectionButtonConfig[] = [
  {
    key: 'profile',
    index: '01',
    label: 'Profile',
    caption: 'Academic degrees, technical toolkit & focus',
    icon: User,
  },
  {
    key: 'works',
    index: '02',
    label: 'My Works',
    caption: 'FEA studies, prototyping, vehicles & review',
    icon: Briefcase,
  },
  {
    key: 'certificates',
    index: '03',
    label: 'Certificates',
    caption: 'ASNT UT Level II training, awards & workshops',
    icon: Award,
  },
  {
    key: 'activities',
    index: '04',
    label: 'Extra Curricular Activities',
    caption: 'Leadership, SAE team, fashion & tug of war',
    icon: Users,
  },
];

interface HeroSectionProps {
  activeSection: PortfolioSectionKey | null;
  onToggleSection: (section: PortfolioSectionKey) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeSection,
  onToggleSection,
}) => {
  const [photoExpanded, setPhotoExpanded] = useState(false);

  useEffect(() => {
    if (!photoExpanded) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhotoExpanded(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [photoExpanded]);

  return (
    <section id="top" className="relative bg-white border-b border-slate-200 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-engineering-grid"
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 6 columns: Executive Candidate Profile */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() => setPhotoExpanded(true)}
                aria-label={`Enlarge profile photo of ${SITE_PROFILE.name}`}
                className="group relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-0.5 bg-white ring-1 ring-slate-200 hover:ring-orange-500 shadow-sm shrink-0 transition-transform duration-200 ease-out hover:scale-108 active:scale-105 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-600"
              >
                <span className="block w-full h-full rounded-full overflow-hidden bg-slate-100">
                  <img
                    src={SITE_PROFILE.photo}
                    alt={SITE_PROFILE.name}
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                </span>
              </button>
              <div className="space-y-1 min-w-0">
                <p className="font-display text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  {SITE_PROFILE.name}
                </p>
                <p className="text-sm font-medium text-slate-600">
                  Mechanical Engineer
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0" aria-hidden="true" />
                  <span>{SITE_PROFILE.location}</span>
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-[clamp(2.25rem,3.8vw,3.35rem)] font-extrabold tracking-tight text-slate-900 leading-[1.08] [text-wrap:balance]">
                {SITE_PROFILE.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl [text-wrap:pretty]">
                {SITE_PROFILE.subline}
              </p>
            </div>

            {/* Clean Hairline Credential Summary (No nested boxes) */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200 text-sm">
              <div>
                <dt className="text-xs font-mono text-slate-500">Qualification</dt>
                <dd className="font-semibold text-slate-900 mt-0.5">M.Eng. Practice</dd>
                <dd className="text-xs text-slate-600">University of Waikato</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-slate-500">Inspection</dt>
                <dd className="font-semibold text-slate-900 mt-0.5">UT Level II</dd>
                <dd className="text-xs text-slate-600">64 hrs · ASNT SNT-TC-1A</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-slate-500">Core Software</dt>
                <dd className="font-semibold text-slate-900 mt-0.5">ANSYS &amp; CAD</dd>
                <dd className="text-xs text-slate-600">ACP, SolidWorks, Fusion 360</dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3 pt-1 no-print">
              <a
                href={`mailto:${SITE_PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-orange-600 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-600"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email me</span>
              </a>

              <a
                href={SITE_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:border-slate-900 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-600"
              >
                <Linkedin className="w-4 h-4 text-orange-600" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:border-slate-900 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-600"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print CV</span>
              </button>
            </div>
          </div>

          {/* Right 6 columns: CAD Finite-Element Simulation Viewport */}
          <div className="lg:col-span-6">
            <TJointMeshIllustration />
          </div>
        </div>

        {/* Full-Width 4 Primary Portfolio Navigation Buttons */}
        <div id="portfolio-buttons" className="mt-10 pt-8 border-t border-slate-200 no-print scroll-mt-20">
          <div className="flex items-center justify-between gap-4 mb-4">
            <p className="text-sm font-medium text-slate-600">
              Select a section below to inspect credentials and engineering work
            </p>
          </div>

          <div
            role="group"
            aria-label="Portfolio sections"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
          >
            {SECTION_BUTTONS.map((btn) => {
              const Icon = btn.icon;
              const isActive = activeSection === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => onToggleSection(btn.key)}
                  aria-pressed={isActive}
                  className={`group text-left rounded-xl p-4 sm:p-5 border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-600 ${
                    isActive
                      ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-900 hover:-translate-y-0.5 hover:border-slate-900 hover:bg-slate-50/70 hover:shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className={`text-xs font-mono tabular-nums font-medium ${
                        isActive ? 'text-orange-400' : 'text-slate-400 group-hover:text-orange-600'
                      }`}
                    >
                      {btn.index}
                    </span>
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-orange-400' : 'text-slate-400 group-hover:text-slate-900'
                      }`}
                      aria-hidden={true}
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-bold tracking-tight whitespace-nowrap truncate">
                        {btn.label}
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                          isActive
                            ? 'rotate-90 text-orange-400'
                            : 'text-slate-400 group-hover:translate-x-0.5 group-hover:text-slate-900'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p
                      className={`text-xs leading-snug ${
                        isActive ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {btn.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {photoExpanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Profile photo of ${SITE_PROFILE.name}`}
          onClick={() => setPhotoExpanded(false)}
        >
          <div
            className="relative flex flex-col items-center gap-4 animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPhotoExpanded(false)}
              aria-label="Close enlarged profile photo"
              className="self-end w-10 h-10 rounded-full bg-white text-slate-900 hover:bg-slate-100 border border-slate-200 shadow-md flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-slate-100">
              <img
                src={SITE_PROFILE.photo}
                alt={SITE_PROFILE.name}
                className="w-full h-full object-cover object-[50%_20%]"
              />
            </div>
            <p className="text-sm font-medium text-white tracking-tight">
              {SITE_PROFILE.name} · {SITE_PROFILE.location}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
