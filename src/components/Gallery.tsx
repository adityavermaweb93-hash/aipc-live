import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

export default function Gallery() {
  const data = useConference();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gallery = data.gallery || ({} as any);
  const slides = Array.isArray(gallery.slides) ? gallery.slides : [];

  // Flatten all images across slides for seamless full-screen lightbox navigation
  const allItems: Array<{ src: string; alt: string }> = slides.flatMap((s: any) => s.items || []);

  const nextSlide = () => {
    if (slides.length <= 1) return;
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    if (slides.length <= 1) return;
    setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev !== null ? (prev + 1) % allItems.length : null));
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev !== null ? (prev - 1 + allItems.length) % allItems.length : null));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, allItems.length]);

  const openLightbox = (src: string) => {
    const idx = allItems.findIndex((it) => it.src === src);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="gallery"
      className="w-full bg-[#171717] text-white py-24 lg:py-32 px-6 sm:px-10 relative overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto">
        <Reveal>
          <div className="text-center mb-14 sm:mb-18">
            <span className="text-[11px] font-semibold tracking-[0.35em] text-[#A58A61] block mb-3 uppercase">
              {gallery.subtitle || 'HIGHLIGHTS'}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-5">
              {gallery.titlePre || 'Glimpses of '}
              <span className="text-[#A58A61] italic">
                {gallery.titleSpan || 'AIPC'}
              </span>
            </h2>
            <div className="h-[1px] w-12 bg-[#A58A61] mx-auto" />
          </div>
        </Reveal>

        {/* Masonry-Inspired Editorial Grid */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${currentSlideIndex * 100}%)` }}
          >
            {slides.map((slide: any, slideIdx: number) => (
              <div
                key={slideIdx}
                className="w-full flex-shrink-0 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
              >
                {(slide.items || []).map((item: any, itemIdx: number) => {
                  const isWide = item.className === 'item-1' || item.className === 'item-5' || itemIdx === 0 || itemIdx === 4;
                  return (
                    <button
                      key={itemIdx}
                      type="button"
                      onClick={() => openLightbox(item.src)}
                      className={`relative overflow-hidden bg-[#1F1F1F] group cursor-pointer text-left border border-white/10 ${
                        isWide ? 'col-span-2 h-[220px] sm:h-[300px]' : 'col-span-1 h-[220px] sm:h-[300px]'
                      }`}
                      aria-label={`View ${item.alt || 'conference photograph'} full screen`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt || 'AIPC Photograph'}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-[#171717]/20 group-hover:bg-[#171717]/40 transition-colors duration-300" />
                      <div className="absolute bottom-3 right-3 w-9 h-9 bg-[#171717]/80 border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Maximize2 className="w-4 h-4 text-[#A58A61]" />
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Slide Controls (when multiple slides exist) */}
        {slides.length > 1 && (
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              type="button"
              onClick={prevSlide}
              className="w-12 h-12 border border-white/20 hover:border-[#A58A61] hover:bg-[#A58A61] text-white hover:text-[#171717] flex items-center justify-center transition-all duration-300"
              aria-label="Previous Gallery Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="w-12 h-12 border border-white/20 hover:border-[#A58A61] hover:bg-[#A58A61] text-white hover:text-[#171717] flex items-center justify-center transition-all duration-300"
              aria-label="Next Gallery Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Full-Screen Image Viewer Lightbox */}
      {lightboxIndex !== null && allItems[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[100000] bg-[#171717]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Full screen image viewer"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 w-11 h-11 border border-white/20 hover:border-[#A58A61] text-white flex items-center justify-center transition-colors z-10"
            aria-label="Close image viewer"
          >
            <X className="w-5 h-5" />
          </button>

          {allItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + allItems.length) % allItems.length);
                }}
                className="absolute left-4 sm:left-8 w-11 h-11 border border-white/20 hover:border-[#A58A61] bg-[#171717]/70 text-white flex items-center justify-center transition-colors z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % allItems.length);
                }}
                className="absolute right-4 sm:right-8 w-11 h-11 border border-white/20 hover:border-[#A58A61] bg-[#171717]/70 text-white flex items-center justify-center transition-colors z-10"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={allItems[lightboxIndex].src}
              alt={allItems[lightboxIndex].alt}
              className="max-h-[78vh] w-auto object-contain border border-white/15 shadow-2xl"
            />
            <div className="mt-4 flex items-center justify-between w-full text-xs text-[#F5F1E8]/70 tracking-wider uppercase">
              <span>{allItems[lightboxIndex].alt}</span>
              <span>
                {lightboxIndex + 1} / {allItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
