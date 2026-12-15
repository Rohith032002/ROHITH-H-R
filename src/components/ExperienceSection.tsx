import React from 'react';
import { Award } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../data/portfolioContent';

const LEADERSHIP_ITEMS = [
  {
    role: 'Core committee member & student volunteer',
    organization: 'Srishti 2024 National Expo',
  },
  {
    role: 'Student member',
    organization: 'Project Management Institute',
  },
  {
    role: 'Member',
    organization: 'IEDC',
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
        {/* Education & Training Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 reveal-section">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-orange-600 font-semibold">
              04 / EXPERIENCE &amp; EDUCATION
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Education and training
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed pt-1">
              Academic degrees, ASNT-aligned ultrasonic testing training, and technical workshops.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative border-l border-slate-200 ml-2 space-y-5">
              {TIMELINE_ENTRIES.map((entry, idx) => (
                <li key={`${entry.date}-${entry.title}`} className="pl-7 relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[5px] top-6 w-2.5 h-2.5 rounded-xs border ${
                      idx === 0
                        ? 'bg-orange-600 border-orange-600'
                        : 'bg-white border-slate-400'
                    }`}
                  />
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors">
                    <p className="text-xs font-mono text-orange-600 font-medium tabular-nums mb-1">
                      {entry.date}
                    </p>
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                      {entry.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{entry.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Leadership & Professional Memberships */}
        <div className="pt-14 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start reveal-section">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-orange-600 font-semibold">
              05 / LEADERSHIP
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              Leadership &amp; memberships
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {LEADERSHIP_ITEMS.map((item) => (
              <div
                key={item.organization}
                className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2"
              >
                <Award className="w-4 h-4 text-orange-600" aria-hidden="true" />
                <h3 className="font-display text-sm font-bold text-slate-900 leading-snug">
                  {item.organization}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
