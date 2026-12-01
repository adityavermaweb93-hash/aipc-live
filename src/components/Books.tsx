import React, { useState } from 'react';
import Link from 'next/link';
import { Archive, PlayCircle } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

export default function Books() {
  const data = useConference();
  const { books } = data;
  const brandAcronym = (data.hero as any)?.mainHeading1 || (data.meta as any)?.brandAcronym || (books as any)?.brandTag || 'AIPC';
  const availableYears = books?.years || Object.keys(books?.booksData || {});
  const [activeYear, setActiveYear] = useState(availableYears[0] || '2026');
  const bookList = books?.booksData?.[activeYear] || [];

  return (
    <section
      id="book"
      className="w-full bg-[#F5F1E8] text-[#171717] py-24 lg:py-28 px-6 sm:px-10 border-b border-[#171717]/10"
    >
      <div className="max-w-[1160px] mx-auto">
        <Reveal>
          <header className="mb-12 text-center">
            <span className="text-[11px] font-semibold tracking-[0.35em] text-[#A58A61] block mb-3 uppercase">
              {books?.complimentaryLabel || 'COMPLIMENTARY'}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#171717] mb-5 leading-tight">
              {books?.titlePre || 'Free '}
              <span className="text-[#A58A61] italic">
                {books?.titleItalic || 'Books'}
              </span>
            </h2>
            <div className="h-[1px] w-12 bg-[#A58A61] mx-auto" />
          </header>
        </Reveal>

        {/* Year Tabs */}
        {availableYears.length > 0 && (
          <nav className="mb-12" aria-label="Complimentary Book Years">
            <div className="flex flex-wrap justify-center gap-2" id="yearTabs">
              {availableYears.map((year: string) => {
                const isActive = activeYear === year;
                return (
                  <button
                    key={year}
                    type="button"
                    onClick={() => setActiveYear(year)}
                    className={`py-2.5 px-5 min-w-[96px] flex flex-col items-center justify-center transition-all duration-300 border ${
                      isActive
                        ? 'bg-[#171717] text-white border-[#171717]'
                        : 'bg-white text-[#171717]/75 border-[#171717]/15 hover:border-[#A58A61] hover:text-[#171717]'
                    }`}
                  >
                    <span className={`text-[9px] font-semibold uppercase tracking-[0.2em] ${isActive ? 'text-[#A58A61]' : 'text-[#171717]/45'}`}>
                      {brandAcronym}
                    </span>
                    <span className="text-sm font-semibold">{year}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* Books Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {bookList.map((book: any, idx: number) => (
            <div
              key={idx}
              className="group bg-white border border-[#171717]/10 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:border-[#A58A61]/50"
            >
              <img
                src={book.img}
                alt={`AIPC ${activeYear} Complimentary Book ${idx + 1}`}
                className="w-full h-auto aspect-[2/3] object-cover bg-[#171717]/5 block transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Previous Conference Memories & Video Highlights */}
        <div className="mt-14 pt-10 border-t border-[#171717]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#171717]/75">
            Explore past conference editions, themes, and video highlights from 2019 onwards.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/archive"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#171717] hover:bg-[#A58A61] text-white hover:text-[#171717] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
            >
              <Archive className="w-3.5 h-3.5" />
              <span>Previous Editions</span>
            </Link>
            <Link
              href="/watch"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#171717]/25 hover:border-[#A58A61] text-[#171717] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
            >
              <PlayCircle className="w-3.5 h-3.5 text-[#A58A61]" />
              <span>Watch Highlights</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
