import React from 'react';
import { Layers, ShieldCheck, Wrench } from 'lucide-react';
import { SITE_PROFILE } from '../data/portfolioContent';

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

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start reveal-section">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono uppercase tracking-wider text-orange-600 font-semibold">
              02 / ABOUT
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Engineering profile
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {SITE_PROFILE.about}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {FOCUS_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-orange-600">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
