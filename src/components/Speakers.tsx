import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

interface SpeakerItem {
  name: string;
  church?: string;
  role?: string;
  bio?: string;
  sessionTitle?: string;
  image?: string;
}

export default function Speakers() {
  const data = useConference();
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const speakers = (data.speakers || {}) as {
    preHeading?: string;
    mainHeadingItalic?: string;
    mainHeadingRest?: string;
    footnote?: string;
    list?: SpeakerItem[];
  };

  const speakerList = Array.isArray(speakers.list) ? speakers.list : [];

  return (
    <section
      id="speakers"
      className="w-full bg-[#F5F1E8] text-[#171717] py-24 lg:py-32 px-6 sm:px-10 border-b border-[#171717]/10"
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#A58A61] text-[11px] uppercase tracking-[0.35em] font-semibold mb-4 block">
              {speakers.preHeading || 'Speakers'}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl md:text-[56px] font-semibold text-[#171717] leading-[1.1] mb-6">
              <span className="italic text-[#A58A61]">{speakers.mainHeadingItalic || 'Faithful Pastors'}</span>
              {speakers.mainHeadingRest || ' From Local Churches'}
            </h2>
            <div className="w-12 h-[1px] bg-[#A58A61] mx-auto mb-10" />
          </div>
        </Reveal>

        {/* Portrait Cards when speaker records exist */}
        {speakerList.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 my-12">
            {speakerList.map((speaker, idx) => {
              const isExpanded = expandedIdx === idx;
              return (
                <Reveal key={idx} delayMs={idx * 70}>
                  <article className="group bg-white border border-[#171717]/10 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl flex flex-col h-full">
                    <div className="aspect-[4/5] w-full overflow-hidden bg-[#171717]/5">
                      {speaker.image ? (
                        <img
                          src={speaker.image}
                          alt={speaker.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#A58A61] font-serif text-4xl">
                          {speaker.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="p-7 flex flex-col flex-grow">
                      {speaker.sessionTitle && (
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#A58A61] font-semibold mb-2">
                          {speaker.sessionTitle}
                        </p>
                      )}
                      <h3 className="font-serif text-2xl font-semibold text-[#171717] mb-1">
                        {speaker.name}
                      </h3>
                      {(speaker.church || speaker.role) && (
                        <p className="text-xs uppercase tracking-[0.14em] text-[#171717]/60 mb-3">
                          {[speaker.role, speaker.church].filter(Boolean).join(' • ')}
                        </p>
                      )}
                      {speaker.bio && (
                        <>
                          <p
                            className={`text-sm text-[#171717]/75 leading-relaxed ${
                              isExpanded ? '' : 'line-clamp-3'
                            }`}
                          >
                            {speaker.bio}
                          </p>
                          <button
                            type="button"
                            onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                            className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A58A61] hover:text-[#171717] transition-colors self-start"
                          >
                            <span>{isExpanded ? 'Show Less' : 'Read Biography'}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-300 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Pastoral Statement */}
        {speakers.footnote && (
          <Reveal delayMs={100}>
            <div className="max-w-3xl mx-auto mt-6 bg-white border border-[#171717]/10 p-8 sm:p-10 text-center">
              <p className="font-serif italic text-base sm:text-lg text-[#171717]/85 leading-[1.8]">
                {speakers.footnote}
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
