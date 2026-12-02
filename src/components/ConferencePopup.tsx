import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';

const DISMISS_KEY = 'aipc_next_conf_popup_dismissed';

export default function ConferencePopup() {
  const data = useConference();
  const [isOpen, setIsOpen] = useState(false);

  const meta = data.meta || ({} as any);
  const hero = data.hero || ({} as any);
  const popupCfg = (data as any).popup || {};

  useEffect(() => {
    if (popupCfg.enabled === false) return;

    try {
      if (sessionStorage.getItem(DISMISS_KEY) === '1') return;
    } catch {}

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, [popupCfg.enabled]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const dismiss = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {}
  };

  if (!isOpen) return null;

  const year = meta.year || hero.mainHeading2 || '2028';
  const acronym = hero.mainHeading1 || meta.brandAcronym || 'AIPC';
  const registerUrl = hero.registerBtnUrl || `/registration-${year}`;

  return (
    <div
      className="fixed inset-0 z-[100002] bg-[#171717]/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-labelledby="conference-popup-title"
    >
      <div
        className="relative w-full max-w-lg bg-[#F5F1E8] text-[#171717] border border-[#A58A61]/50 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Charcoal Header */}
        <div className="bg-[#171717] text-white px-6 py-5 flex items-center justify-between border-b border-[#A58A61]/30">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A58A61]">
              Next Conference
            </span>
            <span className="text-xs text-white/40">&middot;</span>
            <span className="text-xs font-semibold tracking-wider text-white">
              {acronym} {year}
            </span>
          </div>
          <button
            type="button"
            onClick={dismiss}
            className="p-1 text-white/65 hover:text-white transition-colors"
            aria-label="Close conference announcement"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#A58A61] font-semibold mb-2">
              {hero.preTitle || 'Organised By Equip Indian Churches'}
            </p>
            <h2
              id="conference-popup-title"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#171717] leading-tight"
            >
              {hero.subtitleHighlight || 'Living as Exiles'}
            </h2>
            <p className="font-serif italic text-lg text-[#171717]/80 mt-1">
              {hero.description || 'Expositions in 1 Peter'}
            </p>
          </div>

          <div className="bg-white border border-[#171717]/10 p-4 space-y-2.5 text-xs sm:text-sm">
            {meta.dates && (
              <div className="flex items-center gap-3 text-[#171717]/85">
                <Calendar className="w-4 h-4 text-[#A58A61] shrink-0" />
                <span>{meta.dates}</span>
              </div>
            )}
            {meta.venueShort && (
              <div className="flex items-center gap-3 text-[#171717]/85">
                <MapPin className="w-4 h-4 text-[#A58A61] shrink-0" />
                <span>{meta.venueShort}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <Link
              href={registerUrl}
              onClick={dismiss}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#171717] hover:bg-[#A58A61] text-white hover:text-[#171717] text-xs font-semibold uppercase tracking-[0.2em] py-3.5 px-5 transition-colors"
            >
              <span>{hero.registerBtnText || 'Register Now'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#theme"
              onClick={dismiss}
              className="inline-flex items-center justify-center border border-[#171717]/25 hover:border-[#171717] text-[#171717] text-xs font-semibold uppercase tracking-[0.2em] py-3.5 px-5 transition-colors"
            >
              Details
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
