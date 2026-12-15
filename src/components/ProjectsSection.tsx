import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { WORK_PROJECTS, WorkCategory, WorkProject } from '../data/portfolioContent';
import { filterWorkProjects } from '../utils/portfolioFilters';

interface ProjectsSectionProps {
  onSelectProject: (project: WorkProject) => void;
  onCloseWorks?: () => void;
}

const WORK_CATEGORY_TABS: { key: WorkCategory; label: string }[] = [
  { key: 'all', label: 'All Works' },
  { key: 'simulation', label: 'FEA & Simulation' },
  { key: 'prototyping', label: 'Prototyping & IoT' },
  { key: 'vehicle-research', label: 'Vehicles & Research' },
];

const SaeBajaChassisSchematic: React.FC = () => (
  <div className="rounded-lg border border-slate-800 bg-slate-900 overflow-hidden">
    <div className="px-4 py-2.5 border-b border-slate-800 bg-slate-950/70 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
      <span>Schematic · SAE mBAJA Off-Road Chassis</span>
      <span className="text-orange-400 whitespace-nowrap">NATRAX · Feb 2023</span>
    </div>
    <div className="p-4 sm:p-5">
      <svg
        viewBox="0 0 600 280"
        role="img"
        aria-label="Schematic side-elevation wireframe of an SAE BAJA off-road tubular roll-cage buggy"
        className="w-full h-auto block"
      >
        <defs>
          <pattern id="baja-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#334155"
              strokeWidth="0.6"
              strokeOpacity="0.45"
            />
          </pattern>
        </defs>
        <rect x="0" y="0" width="600" height="280" fill="url(#baja-grid)" />

        <line
          x1="36"
          y1="234"
          x2="564"
          y2="234"
          stroke="#475569"
          strokeWidth="1"
          strokeDasharray="6 4"
        />

        <g stroke="#94A3B8" strokeWidth="1.5" fill="#0F172A">
          <circle cx="136" cy="192" r="42" />
          <circle cx="136" cy="192" r="22" stroke="#64748B" strokeWidth="1.2" />
          <circle cx="136" cy="192" r="5" fill="#FF4D00" stroke="none" />

          <circle cx="464" cy="198" r="36" />
          <circle cx="464" cy="198" r="19" stroke="#64748B" strokeWidth="1.2" />
          <circle cx="464" cy="198" r="5" fill="#FF4D00" stroke="none" />
        </g>

        <g
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="120,192 225,192 385,192 475,186 445,152 365,134 295,62 215,62 150,126 120,192" />
          <line x1="255" y1="62" x2="240" y2="192" />
          <line x1="255" y1="62" x2="150" y2="126" />
          <line x1="255" y1="120" x2="365" y2="134" />
          <line x1="240" y1="192" x2="365" y2="134" />
          <line x1="150" y1="126" x2="248" y2="128" />
          <line x1="150" y1="126" x2="215" y2="62" />
          <line x1="136" y1="192" x2="195" y2="126" />
          <line x1="385" y1="192" x2="445" y2="152" />
          <line x1="418" y1="146" x2="464" y2="198" stroke="#FF4D00" strokeWidth="2" />
          <line x1="175" y1="126" x2="136" y2="192" stroke="#FF4D00" strokeWidth="2" />
        </g>

        <g className="font-mono" fontSize="10" fill="#94A3B8">
          <text x="48" y="34" fill="#F8FAFC">
            ORGANIZER&apos;S CHOICE AWARD
          </text>
          <text x="48" y="50" fill="#94A3B8">
            MULTIDISCIPLINARY VEHICLE BUILD · 2022–2023
          </text>
          <text x="405" y="102" fill="#FB923C">
            ROLL CAGE &amp; SUSPENSION
          </text>
          <line x1="400" y1="99" x2="340" y2="108" stroke="#FF4D00" strokeWidth="1" />
        </g>
      </svg>
    </div>
    <div className="px-4 py-2 border-t border-slate-800 bg-slate-950/50 flex items-center justify-between text-[11px] font-mono text-slate-400">
      <span>Illustration (vehicle photograph not attached)</span>
      <span className="text-slate-300">Click to view summary →</span>
    </div>
  </div>
);

const RailwayWheelSchematic: React.FC = () => (
  <div className="rounded-lg border border-slate-800 bg-slate-900 p-4 flex flex-col justify-between h-full">
    <div className="text-[11px] font-mono text-slate-400 mb-2 flex items-center justify-between gap-2">
      <span>Schematic · Wheel–Rail Contact</span>
      <span className="text-orange-400">Review</span>
    </div>
    <svg
      viewBox="0 0 290 140"
      role="img"
      aria-label="Schematic diagram of railway wheel tread damage generating impact loads against rail and track stiffness"
      className="w-full h-auto block my-auto"
    >
      <rect x="14" y="102" width="262" height="10" rx="2" fill="#475569" />
      <rect x="14" y="114" width="262" height="18" fill="#1E293B" stroke="#334155" strokeWidth="1" />

      <g stroke="#64748B" strokeWidth="1.2" fill="none">
        <polyline points="54,114 49,119 59,123 49,127 54,132" />
        <polyline points="150,114 145,119 155,123 145,127 150,132" />
      </g>

      <path
        d="M 86 96 A 42 42 0 1 1 118 96 Z"
        fill="#1E293B"
        stroke="#E2E8F0"
        strokeWidth="2"
      />
      <circle cx="102" cy="57" r="14" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />

      <line x1="86" y1="96" x2="118" y2="96" stroke="#FF4D00" strokeWidth="2.5" />
      <line x1="102" y1="68" x2="102" y2="91" stroke="#FF4D00" strokeWidth="1.5" />
      <polygon points="102,96 98,88 106,88" fill="#FF4D00" />

      <g className="font-mono" fontSize="9.5" fill="#CBD5E1">
        <text x="172" y="42" fill="#FB923C">
          TREAD DEFECT
        </text>
        <text x="172" y="57" fill="#94A3B8">
          + SPEED (v)
        </text>
        <text x="172" y="90" fill="#94A3B8">
          TRACK STIFFNESS
        </text>
      </g>
    </svg>
  </div>
);

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  onCloseWorks,
}) => {
  const [activeImageByProject, setActiveImageByProject] = useState<Record<string, number>>({});
  const [category, setCategory] = useState<WorkCategory>('all');

  const filteredProjects = filterWorkProjects(WORK_PROJECTS, category);
  const primaryAndSecondary = filteredProjects.filter((p) => p.kind !== 'review');
  const reviewProject = filteredProjects.find((p) => p.kind === 'review');

  const getActiveIdx = (projectId: string) => activeImageByProject[projectId] ?? 0;

  return (
    <section id="work" className="bg-slate-50 border-b border-slate-200 animate-section-enter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-1">
            <p className="text-xs font-mono text-orange-600 font-semibold">
              02. My Works
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Selected engineering work
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter engineering works"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
            >
              {WORK_CATEGORY_TABS.map((tab) => {
                const isActive = category === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setCategory(tab.key)}
                    aria-pressed={isActive}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {onCloseWorks && (
              <button
                type="button"
                onClick={onCloseWorks}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-400 hover:text-slate-900 rounded-lg whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 no-print"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hide works</span>
              </button>
            )}
          </div>
        </div>

        {/* Project Case Study Cards (Single Elevation + Internal Hairlines) */}
        {primaryAndSecondary.length > 0 && (
          <div className="space-y-8">
            {primaryAndSecondary.map((project, idx) => {
              const isImageLeft = idx % 2 === 0;
              const activeIdx = getActiveIdx(project.id);
              const activeImg = project.images[activeIdx];

              return (
                <article
                  key={project.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 hover:border-slate-300 transition-colors"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Media / Schematic Column */}
                    <div
                      className={`lg:col-span-7 ${
                        isImageLeft ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      {activeImg ? (
                        <div className="space-y-3">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            aria-label={`Open details for ${project.title}`}
                            className="group block w-full text-left border border-slate-200 bg-slate-100 rounded-lg p-2.5 sm:p-3 overflow-hidden hover:border-slate-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
                          >
                            <div className="aspect-16/9 w-full overflow-hidden rounded-sm bg-white/80 flex items-center justify-center">
                              <img
                                src={activeImg.src}
                                alt={activeImg.alt}
                                className="w-full h-full object-contain gallery-image-zoom"
                              />
                            </div>
                          </button>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                            <p className="text-xs font-mono text-slate-500">
                              {activeImg.label}
                            </p>

                            {project.images.length > 1 && (
                              <div
                                role="group"
                                aria-label={`Select figure for ${project.title}`}
                                className="flex flex-wrap items-center gap-1.5"
                              >
                                {project.images.map((img, imgIdx) => {
                                  const isCurrent = imgIdx === activeIdx;
                                  return (
                                    <button
                                      key={img.src}
                                      type="button"
                                      onClick={() =>
                                        setActiveImageByProject((prev) => ({
                                          ...prev,
                                          [project.id]: imgIdx,
                                        }))
                                      }
                                      aria-pressed={isCurrent}
                                      className={`px-2.5 py-1 text-[11px] font-mono rounded-md border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                                        isCurrent
                                          ? 'border-slate-900 bg-slate-900 text-white'
                                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900'
                                      }`}
                                    >
                                      Fig. 0{imgIdx + 1}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={`Open details for ${project.title}`}
                          className="group block w-full text-left rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
                        >
                          <SaeBajaChassisSchematic />
                        </button>
                      )}
                    </div>

                    {/* Engineering Summary Column (Hairline separated, no nested cards) */}
                    <div
                      className={`lg:col-span-5 space-y-5 ${
                        isImageLeft ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <p className="text-xs font-mono text-slate-500 tabular-nums">
                          {project.index} · {project.subtitle} · {project.period}
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 leading-snug">
                          {project.title}
                        </h3>
                      </div>

                      {project.metrics && project.metrics.length > 0 && (
                        <dl className="grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-3.5">
                          {project.metrics.map((metric, metricIdx) => (
                            <div
                              key={metric.label}
                              className={metricIdx > 0 ? 'pl-3' : 'pr-2'}
                            >
                              <dt className="text-[11px] font-mono text-slate-500 leading-snug">
                                {metric.label}
                              </dt>
                              <dd className="font-display text-lg sm:text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                                {metric.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {project.summary}
                      </p>

                      <div className="pt-4 border-t border-slate-200 space-y-1">
                        <span className="font-mono text-xs text-orange-600 font-semibold block">
                          Measured outcome
                        </span>
                        <p className="text-sm text-slate-800 leading-relaxed">
                          {project.result}
                        </p>
                      </div>

                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={`Read Problem, Approach, and Result for ${project.title}`}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-orange-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-600"
                        >
                          <span>Problem · Approach · Result</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Smaller Review Card */}
        {reviewProject && (
          <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 hover:border-slate-300 transition-colors">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-4">
                <RailwayWheelSchematic />
              </div>

              <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-500">
                    <span className="inline-flex items-center gap-1.5 text-orange-600 font-semibold">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{reviewProject.badgeLabel || 'Review of published research'}</span>
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="tabular-nums">
                      {reviewProject.index} · {reviewProject.period}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                    {reviewProject.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {reviewProject.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(reviewProject)}
                  aria-label={`Open details for ${reviewProject.title}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-900 hover:text-white rounded-lg whitespace-nowrap shrink-0 transition-colors self-start sm:self-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
                >
                  <span>Read summary</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
};
