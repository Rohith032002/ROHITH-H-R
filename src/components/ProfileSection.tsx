import React from 'react';
import { ExternalLink, Layers, ShieldCheck, Wrench, X } from 'lucide-react';
import {
  EDUCATION_ENTRIES,
  SITE_PROFILE,
  SKILL_COLUMNS,
} from '../data/portfolioContent';

interface ProfileSectionProps {
  onClose?: () => void;
}

const FOCUS_PILLARS = [
  {
    icon: Layers,
    title: 'Composite simulation & FEA',
    detail:
      'SolidWorks and ANSYS Workbench/ACP modelling with Hashin failure criteria, mesh convergence studies, and experimental stiffness correlation.',
  },
  {
    icon: Wrench,
    title: 'Product prototyping & vehicle build',
    detail:
      'Fusion 360 CAD, 3D printing, Arduino and MPU6050 sensor integration, and multidisciplinary SAE mBAJA vehicle fabrication.',
  },
  {
    icon: ShieldCheck,
    title: 'Non-destructive inspection',
    detail:
      '64 hours of Ultrasonic Testing Level II training (ASNT SNT-TC-1A, 2016) covering weld and flaw inspection.',
  },
];

export const ProfileSection: React.FC<ProfileSectionProps> = ({ onClose }) => {
  return (
    <section id="profile" className="bg-slate-50 border-b border-slate-200 animate-section-enter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-1">
            <p className="text-xs font-mono text-orange-600 font-semibold">
              01. Candidate Profile
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Engineering background &amp; technical toolkit
            </h2>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-400 hover:text-slate-900 rounded-lg whitespace-nowrap shrink-0 self-start sm:self-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 no-print"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Close profile</span>
            </button>
          )}
        </div>

        {/* Architectural Sheet: Single-level elevation, hairline interior separation */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-10">
          {/* Upper Split: Summary & Academic Qualifications */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Summary
              </h3>
              <p className="text-base text-slate-600 leading-relaxed max-w-prose">
                {SITE_PROFILE.about}
              </p>

              <dl className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs font-mono text-slate-500">Location</dt>
                  <dd className="font-medium text-slate-900 mt-0.5">
                    {SITE_PROFILE.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-mono text-slate-500">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${SITE_PROFILE.email}`}
                      className="font-medium text-slate-900 hover:text-orange-600 transition-colors break-all"
                    >
                      {SITE_PROFILE.email}
                    </a>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-mono text-slate-500">LinkedIn</dt>
                  <dd className="mt-0.5">
                    <a
                      href={SITE_PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-slate-900 hover:text-orange-600 transition-colors"
                    >
                      <span>Rohith Harikumar</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Academic Education
              </h3>
              <ol className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {EDUCATION_ENTRIES.map((edu) => (
                  <li key={edu.title} className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div className="space-y-1">
                      <p className="font-display text-base font-semibold text-slate-900">
                        {edu.title}
                      </p>
                      <p className="text-sm text-slate-600">{edu.detail}</p>
                    </div>
                    <span className="text-xs font-mono text-orange-600 font-medium tabular-nums whitespace-nowrap shrink-0">
                      {edu.date}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Middle Band: Three Core Pillars separated by hairlines */}
          <div className="pt-8 border-t border-slate-200">
            <h3 className="font-display text-lg font-bold text-slate-900 mb-6">
              Core Engineering Disciplines
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 md:divide-x md:divide-slate-200">
              {FOCUS_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className={`space-y-2.5 ${idx > 0 ? 'md:pl-8' : ''}`}
                  >
                    <div className="flex items-center gap-2.5 text-slate-900">
                      <Icon className="w-4 h-4 text-orange-600 shrink-0" aria-hidden="true" />
                      <h4 className="font-display text-base font-bold leading-snug">
                        {pillar.title}
                      </h4>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Band: Skills & Languages Matrix */}
          <div className="pt-8 border-t border-slate-200">
            <h3 className="font-display text-lg font-bold text-slate-900 mb-6">
              Tools, Methods &amp; Languages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {SKILL_COLUMNS.map((column) => (
                <div
                  key={column.category}
                  className="border-t-2 border-slate-900 pt-3 space-y-2.5"
                >
                  <h4 className="font-display text-sm font-bold text-slate-900">
                    {column.category}
                  </h4>
                  <ul className="divide-y divide-slate-100 text-sm text-slate-700">
                    {column.items.map((item) => (
                      <li key={item} className="py-1.5 first:pt-0 last:pb-0">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
