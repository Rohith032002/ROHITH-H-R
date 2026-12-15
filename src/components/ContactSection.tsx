import React, { useState } from 'react';
import { Check, Copy, Linkedin, Mail, MapPin, Printer } from 'lucide-react';
import { SITE_PROFILE } from '../data/portfolioContent';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_PROFILE.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const el = document.createElement('textarea');
        el.value = SITE_PROFILE.email;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        success = document.execCommand('copy');
        document.body.removeChild(el);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <footer id="contact" className="bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-mono text-orange-400 font-semibold">
              Direct Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
              {SITE_PROFILE.contactHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 flex items-center gap-2 pt-1">
              <MapPin className="w-4 h-4 text-orange-400 shrink-0" aria-hidden="true" />
              <span>{SITE_PROFILE.location}</span>
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-6 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-mono text-slate-400">
                  Email Address
                </p>
                <a
                  href={`mailto:${SITE_PROFILE.email}`}
                  className="font-mono text-base sm:text-lg font-medium text-white hover:text-orange-400 transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-xs"
                >
                  {SITE_PROFILE.email}
                </a>
              </div>

              <div className="space-y-2.5 pt-1 no-print">
                <a
                  href={`mailto:${SITE_PROFILE.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-500 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-orange-500"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Email Rohith</span>
                </a>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={SITE_PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-semibold border border-slate-600 text-slate-200 hover:border-slate-400 hover:text-white rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-orange-400 shrink-0" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-semibold border border-slate-600 text-slate-200 hover:border-slate-400 hover:text-white rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-orange-400 shrink-0" aria-hidden="true" />
                        <span className="text-orange-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-medium border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    <Printer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Save PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:pr-28 text-xs font-mono text-slate-400">
          <p>{SITE_PROFILE.name}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={SITE_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-400 transition-colors"
            >
              LinkedIn
            </a>
            <span>{SITE_PROFILE.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
