import React from 'react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

export default function Theme() {
  const data = useConference();
  const theme = data.theme || ({} as any);

  return (
    <section id="theme" className="w-full bg-[#171717] text-white py-24 lg:py-32 px-6 sm:px-10">
      <div className="max-w-[1100px] mx-auto">
        <Reveal>
          <div className="text-center mb-14 sm:mb-16">
            <p className="text-[#A58A61] text-[11px] uppercase tracking-[0.35em] font-semibold mb-4">
              {theme.preTitle || `Conference Theme ${data.meta?.year || ''}`}
            </p>
            <h2
              className="font-serif font-semibold text-white leading-[1.02] tracking-tight mb-4"
              style={{ fontSize: 'clamp(42px, 7vw, 84px)' }}
            >
              {theme.mainHeadingPre}
              <span className="italic text-[#A58A61]">{theme.mainHeadingSpan || 'EXILES'}</span>
              {theme.mainHeadingPost}
            </h2>
            <p className="text-[#F5F1E8]/75 font-serif italic text-xl sm:text-2xl">
              {theme.subtitle || 'Expositions in 1 Peter'}
            </p>
            <div className="w-12 h-[1px] bg-[#A58A61] mx-auto mt-7" />
          </div>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="border border-white/10 bg-[#1F1F1F]/60 p-8 sm:p-12 md:p-16">
            {theme.quoteText && (
              <blockquote className="border-l-2 border-[#A58A61] pl-6 sm:pl-8 mb-10">
                <p className="font-serif italic text-xl sm:text-2xl md:text-[28px] text-[#F5F1E8] leading-[1.45] whitespace-pre-line mb-4">
                  {theme.quoteText}
                </p>
                {theme.quoteRef && (
                  <cite className="not-italic text-[#A58A61] text-xs uppercase tracking-[0.22em] font-semibold block">
                    {theme.quoteRef}
                  </cite>
                )}
              </blockquote>
            )}

            <div className="space-y-5 text-[#F5F1E8]/80 text-[15px] sm:text-base leading-[1.85] max-w-3xl">
              {theme.p1 && <p>{theme.p1}</p>}
              {theme.p2 && <p>{theme.p2}</p>}
            </div>

            {Array.isArray(theme.tags) && theme.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5 mt-10 pt-8 border-t border-white/10">
                {theme.tags.map((tag: string, idx: number) => (
                  <span
                    key={idx}
                    className="text-[#F5F1E8]/70 text-[10px] uppercase font-medium tracking-[0.2em] border border-white/15 px-3.5 py-1.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
