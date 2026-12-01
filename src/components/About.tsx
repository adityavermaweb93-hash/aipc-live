import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

function AnimatedStatValue({ raw }: { raw: string }) {
  const match = String(raw || '').match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';
  const [val, setVal] = useState(target);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!match || target <= 0) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const duration = 900;
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  if (!match) return <>{raw}</>;
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

export default function About() {
  const data = useConference();
  const about = data.about || ({} as any);
  const rawSlides: string[] = Array.isArray(about.slides) && about.slides.length > 0
    ? about.slides
    : [
        '/assets/Main-Session_Harshit-scaled-2.jpg',
        '/assets/VAL00001-scaled-2.jpg',
        '/assets/FTT_Mumabi.jpg',
        '/assets/Singing-scaled.jpg',
      ];
  const images = rawSlides.slice(0, 4);

  return (
    <section id="about" className="w-full bg-[#F5F1E8] text-[#171717] py-24 lg:py-32 px-6 sm:px-10">
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Single Unified Frame (4-in-1 Collage) */}
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full overflow-hidden border border-[#171717]/15 bg-[#171717]/15 grid grid-cols-2 grid-rows-2 gap-[2px]">
              {images.map((src, idx) => (
                <div
                  key={idx}
                  className={`relative w-full h-full overflow-hidden bg-[#171717] group ${
                    images.length === 1
                      ? 'col-span-2 row-span-2'
                      : images.length === 2
                      ? 'row-span-2'
                      : images.length === 3 && idx === 0
                      ? 'col-span-2'
                      : ''
                  }`}
                >
                  <img
                    src={src}
                    alt={`AIPC Conference Fellowship ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[#171717]/10 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#171717]/60 font-medium">
                Equip Indian Churches
              </span>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#A58A61] font-semibold">
                Fellowship &amp; Word
              </span>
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

              {/* Animated Editorial Stats */}
              {Array.isArray(about.stats) && about.stats.length > 0 && (
                <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-[#171717]/15">
                  {about.stats.map((stat: any, idx: number) => (
                    <div key={idx}>
                      <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#171717] leading-none mb-1.5">
                        <AnimatedStatValue raw={stat.number} />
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
