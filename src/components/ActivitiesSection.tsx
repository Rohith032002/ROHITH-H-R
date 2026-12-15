import React, { useEffect, useState } from 'react';
import { Expand, Users, X } from 'lucide-react';
import {
  ActivityPhoto,
  EXTRA_CURRICULAR_ACTIVITIES,
} from '../data/portfolioContent';

interface ActivitiesSectionProps {
  onClose?: () => void;
}

export const ActivitiesSection: React.FC<ActivitiesSectionProps> = ({
  onClose,
}) => {
  const [activePhotoByActivity, setActivePhotoByActivity] = useState<
    Record<string, number>
  >({});
  const [lightboxPhoto, setLightboxPhoto] = useState<ActivityPhoto | null>(null);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxPhoto]);

  return (
    <section id="activities" className="bg-slate-50 border-b border-slate-200 animate-section-enter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-1">
            <p className="text-xs font-mono text-orange-600 font-semibold">
              04. Extra Curricular Activities
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Leadership, teams, fashion designing &amp; athletics
            </h2>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-400 hover:text-slate-900 rounded-lg whitespace-nowrap shrink-0 self-start sm:self-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 no-print"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Close activities</span>
            </button>
          )}
        </div>

        {/* Single-Elevation Architectural Sheet with Hairline Rows & Photo Gallery */}
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {EXTRA_CURRICULAR_ACTIVITIES.map((activity) => {
            const photos = activity.images ?? [];
            const activeIdx = activePhotoByActivity[activity.id] ?? 0;
            const currentPhoto = photos[activeIdx];

            return (
              <article
                key={activity.id}
                className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
              >
                {/* Left Column: Metadata & Copy */}
                <div
                  className={
                    currentPhoto ? 'lg:col-span-7 space-y-3' : 'lg:col-span-12 space-y-3'
                  }
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono">
                    <span className="text-orange-600 font-semibold tabular-nums">
                      {activity.period}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="text-slate-500">{activity.category}</span>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Users
                      className="w-4 h-4 text-slate-400 mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                        {activity.role}
                      </h3>
                      <p className="text-sm font-medium text-slate-700">
                        {activity.organization}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed pl-6.5 max-w-2xl">
                    {activity.summary}
                  </p>
                </div>

                {/* Right Column: Activity Photography (when attached) */}
                {currentPhoto && (
                  <div className="lg:col-span-5 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => setLightboxPhoto(currentPhoto)}
                      aria-label={`Enlarge photo: ${currentPhoto.caption}`}
                      className="group relative block w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-950 hover:border-slate-400 transition-colors cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
                    >
                      <div className="aspect-4/3 w-full flex items-center justify-center overflow-hidden">
                        <img
                          src={currentPhoto.src}
                          alt={currentPhoto.alt}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full gallery-image-zoom ${
                            currentPhoto.fit === 'contain'
                              ? 'object-contain'
                              : 'object-cover object-[50%_22%]'
                          }`}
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

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-mono text-slate-500">
                        {currentPhoto.caption}
                      </p>

                      {photos.length > 1 && (
                        <div
                          role="group"
                          aria-label={`Select photo for ${activity.organization}`}
                          className="flex flex-wrap items-center gap-1.5"
                        >
                          {photos.map((photo, idx) => {
                            const isCurrent = idx === activeIdx;
                            return (
                              <button
                                key={photo.src}
                                type="button"
                                onClick={() =>
                                  setActivePhotoByActivity((prev) => ({
                                    ...prev,
                                    [activity.id]: idx,
                                  }))
                                }
                                aria-pressed={isCurrent}
                                className={`px-2.5 py-1 text-[11px] font-mono rounded-md border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                                  isCurrent
                                    ? 'bg-slate-900 text-white border-slate-900'
                                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                                }`}
                              >
                                Photo 0{idx + 1}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* High-Resolution Activity Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.caption}
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="w-full max-w-4xl flex flex-col gap-3 animate-modal-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 text-white">
              <p className="text-xs sm:text-sm font-mono text-slate-200">
                {lightboxPhoto.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close enlarged activity photo"
                className="w-10 h-10 rounded-full bg-white text-slate-900 hover:bg-slate-200 flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center p-2">
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[78vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
