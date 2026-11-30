import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

export default function About() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const data = useConference();
  const about = data.about || ({} as any);
  const slides: string[] = Array.isArray(about.slides) && about.slides.length > 0
    ? about.slides
    : ['/assets/Main-Session_Harshit-scaled-2.jpg', '/assets/VAL00001-scaled-2.jpg'];

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section id="about" className="w-full bg-[#F5F1E8] text-[#171717] py-24 lg:py-32 px-6 sm:px-10">
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Split-Image Editorial Frame */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full overflow-hidden bg-[#171717] border border-[#171717]/10">
                {slides.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`AIPC Conference Fellowship ${idx + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out ${
                      idx === currentSlide
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-105 pointer-events-none'
                    }`}
                    loading="lazy"
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Minimal Slide Indicators */}
              {slides.length > 1 && (
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#171717]/10">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#171717]/60 font-medium">
                    Equip Indian Churches
                  </span>
                  <div className="flex items-center gap-2">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentSlide(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`h-1.5 transition-all duration-300 ${
                          idx === currentSlide
                            ? 'w-7 bg-[#A58A61]'
                            : 'w-2 bg-[#171717]/20 hover:bg-[#171717]/40'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {/* Right: Editorial Text & Mission */}
          <Reveal delayMs={100} className="lg:col-span-6">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-[1px] bg-[#A58A61]" />
                <p className="text-[#A58A61] text-[11px] uppercase tracking-[0.3em] font-semibold">
                  {about.preTitle || 'About AIPC'}
                </p>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#171717] leading-[1.15] mb-6">
                {about.mainHeadingPre}
                <span className="italic text-[#A58A61]">{about.mainHeadingSpan}</span>
                {about.mainHeadingPost}
              </h2>

              <div className="space-y-5 text-[#171717]/80 text-[15px] sm:text-base leading-[1.8]">
                <p>{about.p1}</p>
                {about.p2 && <p>{about.p2}</p>}
              </div>

              <div className="mt-8">
                <Link
                  href={about.secureBtnUrl || `/registration-${data.meta?.year || '2026'}`}
                  className="inline-flex items-center gap-2.5 bg-[#171717] hover:bg-[#A58A61] text-white hover:text-[#171717] text-xs font-semibold uppercase tracking-[0.2em] px-8 py-4 transition-all duration-300"
                >
                  <span>{about.secureBtnText || 'Secure Your Seat'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Editorial Stats */}
              {Array.isArray(about.stats) && about.stats.length > 0 && (
                <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-[#171717]/15">
                  {about.stats.map((stat: any, idx: number) => (
                    <div key={idx}>
                      <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#171717] leading-none mb-1.5">
                        {stat.number}
                      </div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-[#171717]/60 font-medium">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
