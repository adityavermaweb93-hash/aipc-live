import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, ArrowRight, Search } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

export default function Faq() {
  const data = useConference();
  const faq = data.faq || ({} as any);
  const col1 = Array.isArray(faq.column1) ? faq.column1 : [];
  const col2 = Array.isArray(faq.column2) ? faq.column2 : [];
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({});
  const [query, setQuery] = useState('');

  const toggle = (id: string) => {
    setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const qLower = query.trim().toLowerCase();
  const filterFn = (item: any) =>
    !qLower ||
    String(item.question || '').toLowerCase().includes(qLower) ||
    String(item.answerHtml || '').toLowerCase().includes(qLower);

  const filteredCol1 = col1.filter(filterFn);
  const filteredCol2 = col2.filter(filterFn);

  const renderColumn = (items: any[], prefix: string) => (
    <div className="w-full divide-y divide-[#171717]/12 border-t border-b border-[#171717]/12">
      {items.map((item: any, idx: number) => {
        const id = `${prefix}-${idx}`;
        const isOpen = !!openItems[id] || Boolean(qLower);

        return (
          <div key={id} className="w-full">
            <button
              type="button"
              onClick={() => toggle(id)}
              className="w-full py-6 flex justify-between items-center gap-5 text-left focus:outline-none group"
              aria-expanded={isOpen}
            >
              <span className="font-serif text-lg sm:text-[19px] font-semibold text-[#171717] leading-snug group-hover:text-[#A58A61] transition-colors">
                {item.question}
              </span>
              <span
                className={`text-[#A58A61] transition-transform duration-300 shrink-0 ${
                  isOpen ? 'rotate-45' : 'rotate-0'
                }`}
              >
                <Plus className="w-5 h-5 stroke-[1.75]" />
              </span>
            </button>

            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div
                  className="text-[#171717]/75 text-sm sm:text-[15px] leading-[1.8] faq-content"
                  dangerouslySetInnerHTML={{ __html: item.answerHtml }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section
      id="faq"
      className="w-full bg-[#F5F1E8] text-[#171717] py-24 lg:py-32 px-6 sm:px-10 border-b border-[#171717]/10"
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="text-center mb-10">
            <span className="text-[#A58A61] uppercase tracking-[0.35em] text-[11px] font-semibold mb-3 block">
              {faq.subTitle || "FAQ'S"}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#171717] leading-[1.1] tracking-tight">
              {faq.titlePre || 'Common '}
              <span className="text-[#A58A61] italic">{faq.titleSpan || 'Questions'}</span>
            </h2>
            <div className="w-12 h-[1px] bg-[#A58A61] mx-auto mt-6" />
          </div>
        </Reveal>

        {/* FAQ Search */}
        <div className="max-w-md mx-auto mb-12 relative">
          <Search className="w-4 h-4 text-[#171717]/40 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g. accommodation, travel, meals)..."
            aria-label="Search frequently asked questions"
            className="w-full pl-11 pr-4 py-3 text-sm bg-white border border-[#171717]/15 focus:outline-none focus:border-[#A58A61] transition-colors placeholder-[#171717]/40"
          />
        </div>

        {filteredCol1.length === 0 && filteredCol2.length === 0 ? (
          <div className="text-center py-10 text-sm text-[#171717]/60">
            No questions match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-8 items-start">
            {renderColumn(filteredCol1, 'col1')}
            {renderColumn(filteredCol2, 'col2')}
          </div>
        )}

        {faq.moreFaqsUrl && (
          <div className="mt-14 text-center">
            <Link
              href={faq.moreFaqsUrl}
              className="inline-flex items-center gap-2.5 bg-[#171717] hover:bg-[#A58A61] text-white hover:text-[#171717] text-xs font-semibold uppercase tracking-[0.2em] py-4 px-9 transition-all duration-300"
            >
              <span>More FAQ&apos;s</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
