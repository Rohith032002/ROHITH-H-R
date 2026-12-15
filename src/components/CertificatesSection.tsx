import React, { useEffect, useState } from 'react';
import { Award, Expand, ShieldCheck, Wrench, X } from 'lucide-react';
import {
  CERTIFICATES,
  CertificateEntry,
  CertificateImage,
} from '../data/portfolioContent';
import { CertificateFilter, filterCertificates } from '../utils/portfolioFilters';

interface CertificatesSectionProps {
  onClose?: () => void;
}

const FILTER_OPTIONS: CertificateFilter[] = [
  'All',
  'Degree & NDT',
  'Award',
  'Workshop & Expo',
];

function getCategoryIcon(category: CertificateEntry['category']) {
  if (category === 'Degree & NDT') return ShieldCheck;
  if (category === 'Award') return Award;
  return Wrench;
}

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({
  onClose,
}) => {
  const [filter, setFilter] = useState<CertificateFilter>('All');
  const [lightboxCert, setLightboxCert] = useState<CertificateImage | null>(null);
  const visibleCertificates = filterCertificates(CERTIFICATES, filter);

  useEffect(() => {
    if (!lightboxCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxCert(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxCert]);

  return (
    <section id="certificates" className="bg-slate-50 border-b border-slate-200 animate-section-enter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-1">
            <p className="text-xs font-mono text-orange-600 font-semibold">
              03. Certificates &amp; Recognition
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Degrees, training &amp; awards
            </h2>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Filter certificates"
              className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = filter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    aria-pressed={isActive}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-400 hover:text-slate-900 rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 no-print"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Close certificates</span>
              </button>
            )}
          </div>
        </div>

        {/* Single-Elevation Architectural Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleCertificates.map((cert, idx) => {
            const Icon = getCategoryIcon(cert.category);
            const isOddTrailingCard =
              visibleCertificates.length % 2 === 1 &&
              idx === visibleCertificates.length - 1 &&
              !cert.image;
            return (
              <article
                key={cert.id}
                className={`bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors ${
                  isOddTrailingCard ? 'md:col-span-2' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 text-xs font-mono text-slate-500">
                    <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                      <Icon className="w-3.5 h-3.5 text-orange-600 shrink-0" aria-hidden="true" />
                      <span>{cert.category}</span>
                    </span>
                    <span className="text-orange-600 font-semibold tabular-nums whitespace-nowrap shrink-0">
                      {cert.date}
                    </span>
                  </div>

                  {cert.image && (
                    <button
                      type="button"
                      onClick={() => setLightboxCert(cert.image!)}
                      aria-label={`View certificate: ${cert.title}`}
                      className="group relative block w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 hover:border-slate-400 transition-colors cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
                    >
                      <div className="aspect-4/3 w-full flex items-center justify-center p-2 bg-slate-100">
                        <img
                          src={cert.image.src}
                          alt={cert.image.alt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain rounded-xs gallery-image-zoom"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900/80 text-white text-[11px] font-mono backdrop-blur-xs opacity-90 group-hover:opacity-100 transition-opacity"
                      >
                        <Expand className="w-3 h-3" />
                        <span>View</span>
                      </span>
                    </button>
                  )}

                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-sm font-medium text-slate-700">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <p className="pt-3 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                  {cert.credentialNote}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {/* High-Resolution Certificate Lightbox Modal */}
      {lightboxCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxCert.caption}
          onClick={() => setLightboxCert(null)}
        >
          <div
            className="w-full max-w-4xl flex flex-col gap-3 animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 text-white">
              <p className="text-xs sm:text-sm font-mono text-slate-200">
                {lightboxCert.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxCert(null)}
                aria-label="Close enlarged certificate"
                className="w-10 h-10 rounded-full bg-white text-slate-900 hover:bg-slate-200 flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center p-2">
              <img
                src={lightboxCert.src}
                alt={lightboxCert.alt}
                referrerPolicy="no-referrer"
                className="max-h-[80vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
