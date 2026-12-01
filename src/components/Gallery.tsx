import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

export default function Gallery() {
  const data = useConference();
  const [selectedAlbum, setSelectedAlbum] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gallery = data.gallery || ({} as any);
  const slides = Array.isArray(gallery.slides) ? gallery.slides : [];

  const allItems: Array<{ src: string; alt: string; caption?: string; className?: string }> =
    selectedAlbum === 'all'
      ? slides.flatMap((s: any) => s.items || [])
      : slides[Number(selectedAlbum)]?.items || [];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight')
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % allItems.length : null));
      if (e.key === 'ArrowLeft')
        setLightboxIndex((prev) =>
          prev !== null ? (prev - 1 + allItems.length) % allItems.length : null
        );
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, allItems.length]);

  return (
    <section
      id="gallery"
      className="w-full bg-[#171717] text-white py-24 lg:py-32 px-6 sm:px-10 relative overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto">
        <Reveal>
          <div className="text-center mb-10 sm:mb-14">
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

        {/* Album Filter Tabs */}
        {slides.length > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => setSelectedAlbum('all')}
              className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] font-semibold border transition-colors ${
                selectedAlbum === 'all'
                  ? 'bg-[#A58A61] text-[#171717] border-[#A58A61]'
                  : 'border-white/15 text-white/70 hover:border-[#A58A61] hover:text-white'
              }`}
            >
              All Moments
            </button>
            {slides.map((s: any, idx: number) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedAlbum(String(idx))}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] font-semibold border transition-colors ${
                  selectedAlbum === String(idx)
                    ? 'bg-[#A58A61] text-[#171717] border-[#A58A61]'
                    : 'border-white/15 text-white/70 hover:border-[#A58A61] hover:text-white'
                }`}
              >
                {s.title || `Album ${idx + 1}`}
              </button>
            ))}
          </div>
        )}

        {/* Masonry-Inspired Editorial Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {allItems.map((item, itemIdx) => {
            const isWide =
              item.className === 'item-1' ||
              item.className === 'item-5' ||
              itemIdx % 6 === 0 ||
              itemIdx % 6 === 4;
            return (
              <button
                key={itemIdx}
                type="button"
                onClick={() => setLightboxIndex(itemIdx)}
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                {(item.caption || item.alt) && (
                  <div className="absolute bottom-3 left-3 right-12 text-xs text-[#F5F1E8]/90 truncate opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.caption || item.alt}
                  </div>
                )}
                <div className="absolute bottom-3 right-3 w-8 h-8 bg-[#171717]/85 border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="w-3.5 h-3.5 text-[#A58A61]" />
                </div>
              </button>
            );
          })}
        </div>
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
            <div className="mt-4 flex items-center justify-between w-full text-xs text-[#F5F1E8]/75 tracking-wider uppercase gap-4">
              <span>{allItems[lightboxIndex].caption || allItems[lightboxIndex].alt}</span>
              <span className="shrink-0">
                {lightboxIndex + 1} / {allItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
