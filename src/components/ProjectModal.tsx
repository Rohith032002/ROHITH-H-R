import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { WorkProject } from '../data/portfolioContent';

interface ProjectModalProps {
  project: WorkProject | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeImage = project.images[selectedImageIdx];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-2xl animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-5 sm:px-7 py-4 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-500 tabular-nums">
            <span className="font-semibold text-orange-600">{project.index}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{project.subtitle}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{project.period}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-lg border border-slate-200 hover:border-slate-400 hover:bg-slate-100 flex items-center justify-center text-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <div className="space-y-1">
            {project.badgeLabel && (
              <p className="text-xs font-mono uppercase tracking-wider text-orange-600 font-semibold">
                {project.badgeLabel}
              </p>
            )}
            <h2
              id="project-detail-title"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900"
            >
              {project.title}
            </h2>
          </div>

          {/* Metrics Row if present */}
          {project.metrics && project.metrics.length > 0 && (
            <dl className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-y border-slate-200 py-3">
              {project.metrics.map((m, idx) => (
                <div
                  key={m.label}
                  className={`py-2 sm:py-0 ${idx > 0 ? 'sm:pl-4' : 'sm:pr-4'}`}
                >
                  <dt className="text-xs font-mono text-slate-500">
                    {m.label}
                  </dt>
                  <dd className="font-display text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {/* Attached Images Gallery */}
          {activeImage && (
            <div className="space-y-2.5">
              <div className="border border-slate-200 bg-slate-100 rounded-lg p-2">
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="w-full max-h-[240px] sm:max-h-[250px] object-contain mx-auto rounded-sm bg-white/80"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-mono text-slate-500">
                  {activeImage.label}
                </p>

                {project.images.length > 1 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.images.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setSelectedImageIdx(i)}
                        aria-pressed={i === selectedImageIdx}
                        className={`px-2.5 py-1 text-xs font-mono rounded-md border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          i === selectedImageIdx
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                        }`}
                      >
                        Fig. 0{i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Problem / Approach / Result Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="border-t-2 border-slate-300 pt-3 space-y-2">
              <h3 className="text-xs font-mono text-slate-500 font-semibold">
                Problem
              </h3>
              <p className="text-sm text-slate-800 leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="border-t-2 border-slate-300 pt-3 space-y-2">
              <h3 className="text-xs font-mono text-slate-500 font-semibold">
                Approach
              </h3>
              <p className="text-sm text-slate-800 leading-relaxed">
                {project.approach}
              </p>
            </div>

            <div className="border-t-2 border-orange-600 pt-3 space-y-2">
              <h3 className="text-xs font-mono text-orange-700 font-semibold">
                Result
              </h3>
              <p className="text-sm text-slate-900 leading-relaxed">
                {project.result}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
