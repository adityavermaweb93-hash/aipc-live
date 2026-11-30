import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const data = useConference();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const hero = data.hero || ({} as any);
  const meta = data.meta || ({} as any);
  const conferenceYear = meta.year || hero.mainHeading2 || '2029';
  const brandAcronym = hero.mainHeading1 || meta.brandAcronym || 'AIPC';

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-end overflow-hidden bg-[#171717] z-10 pt-24">
      {/* Background Photograph with Subtle Parallax */}
      <div
        className="absolute inset-[-4%] z-[1] bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
        style={{
          backgroundImage: `url('${hero.bgImage || '/assets/DSCF0834-scaled.jpg'}')`,
          transform: `translate3d(0, ${Math.min(scrollY * 0.2, 160)}px, 0)`,
        }}
      />

      {/* Editorial Charcoal Overlay */}
      <div className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-t from-[#171717] via-[#171717]/70 to-[#171717]/40" />
      <div className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-r from-[#171717]/90 via-[#171717]/45 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-10 pb-14 sm:pb-20 pt-28 flex flex-col justify-end min-h-[calc(100vh-6rem)]">
        <div className="max-w-[980px]">
          {/* Pre-title */}
          <div className="flex items-center gap-4 mb-6">
            <span className="w-10 h-[1px] bg-[#A58A61]" />
            <p className="text-[#A58A61] text-[11px] sm:text-[12px] uppercase tracking-[0.32em] font-semibold">
              {hero.preTitle || 'Organised By Equip Indian Churches'}
            </p>
          </div>

          {/* AIPC + Year Kicker */}
          <p className="text-[#F5F1E8]/90 font-serif text-2xl sm:text-3xl md:text-4xl tracking-[0.06em] uppercase mb-3">
            {brandAcronym} <span className="text-[#A58A61]">{conferenceYear}</span>
          </p>

          {/* Primary Visual Focal Heading: EXILES */}
          <h1
            className="text-white font-serif font-semibold tracking-tight leading-[0.96] mb-5"
            style={{ fontSize: 'clamp(52px, 9.5vw, 128px)' }}
          >
            {hero.subtitleHighlight || 'EXILES'}
          </h1>

          {/* Subtitle: Expositions in 1 Peter */}
          <p className="text-[#F5F1E8] font-serif italic text-xl sm:text-2xl md:text-3xl mb-3">
            {hero.description || 'Expositions in 1 Peter'}
          </p>

          <p className="text-[#F5F1E8]/75 text-sm sm:text-base max-w-[560px] leading-relaxed font-normal">
            {hero.tagline || 'A Conference for Indian Churches by Indians.'}
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              href={hero.registerBtnUrl || `/registration-${conferenceYear}`}
              className="inline-flex items-center justify-center gap-2.5 bg-[#A58A61] hover:bg-white text-[#171717] text-xs font-semibold uppercase tracking-[0.22em] px-8 py-4 transition-all duration-300"
            >
              <span>{hero.registerBtnText || 'Register Now'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={hero.learnMoreBtnUrl || '#theme'}
              className="inline-flex items-center justify-center border border-white/35 hover:border-[#A58A61] hover:bg-white/5 text-white text-xs font-semibold uppercase tracking-[0.22em] px-8 py-4 transition-all duration-300"
            >
              {hero.learnMoreBtnText === 'Learn More' ? 'Explore' : (hero.learnMoreBtnText || 'Explore')}
            </Link>
          </div>
        </div>

        {/* Bottom Editorial Metadata Bar */}
        <div className="mt-14 sm:mt-16 pt-8 border-t border-white/15">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 max-w-4xl">
            <div>
              <div className="text-[10px] text-[#A58A61] uppercase tracking-[0.25em] font-semibold mb-1">
                Dates
              </div>
              <div className="text-white text-sm sm:text-base font-normal">
                {meta.dates}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#A58A61] uppercase tracking-[0.25em] font-semibold mb-1">
                Location
              </div>
              <div className="text-white text-sm sm:text-base font-normal">
                {meta.venueShort}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[#A58A61] uppercase tracking-[0.25em] font-semibold mb-1">
                Audience
              </div>
              <div className="text-white text-sm sm:text-base font-normal">
                {meta.forText}
              </div>
            </div>
          </div>

          {meta.englishDisclaimer && (
            <p className="mt-6 text-[10px] sm:text-[11px] text-white/55 tracking-[0.08em] uppercase leading-relaxed max-w-3xl whitespace-pre-line">
              {meta.englishDisclaimer}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
