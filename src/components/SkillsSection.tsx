import React from 'react';
import { Activity, Compass, Cpu, Languages, Wrench } from 'lucide-react';
import { SKILL_COLUMNS } from '../data/portfolioContent';

const CATEGORY_ICONS = [Cpu, Compass, Wrench, Activity, Languages];

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 reveal-section">
          <div className="space-y-1.5">
            <p className="text-xs font-mono uppercase tracking-wider text-orange-600 font-semibold">
              03 / SKILLS
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Tools, methods and languages
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Core capabilities across finite-element simulation, CAD drafting, physical prototyping, and ultrasonic testing.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 reveal-section">
          {SKILL_COLUMNS.map((column, colIdx) => {
            const Icon = CATEGORY_ICONS[colIdx] || Cpu;
            return (
              <div
                key={column.category}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col"
              >
                <div className="flex items-center gap-2.5 pb-3.5 border-b border-slate-100">
                  <Icon className="w-4 h-4 text-orange-600 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    {column.category}
                  </h3>
                </div>
                <ul className="mt-3.5 divide-y divide-slate-100 text-sm text-slate-700">
                  {column.items.map((item) => (
                    <li key={item} className="py-2 first:pt-0 last:pb-0 leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
