import React, { useState } from 'react';
import { Clock } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

export default function Schedule() {
  const { schedule } = useConference();
  const daysObj = schedule?.days || {};
  const availableDays = Object.keys(daysObj) as Array<keyof typeof daysObj>;
  const [activeDay, setActiveDay] = useState<string>(availableDays[0] || 'day1');

  const currentDayData: any = daysObj[activeDay] || daysObj[availableDays[0]];

  return (
    <section id="schedule" className="w-full bg-white text-[#171717] py-24 lg:py-32 px-6 sm:px-10 border-b border-[#171717]/10">
      <div className="max-w-[960px] mx-auto">
        <Reveal>
          <header className="mb-12 text-center">
            <span className="text-[11px] font-semibold tracking-[0.35em] text-[#A58A61] block mb-3 uppercase">
              {schedule?.subTitle || 'SCHEDULE'}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#171717] mb-5 leading-tight">
              {schedule?.titlePre}
              <span className="text-[#A58A61] italic">{schedule?.titleItalic}</span>
            </h2>
            <div className="h-[1px] w-12 bg-[#A58A61] mx-auto" />
          </header>
        </Reveal>

        {/* Interactive Day Selection Tabs */}
        <nav className="mb-12" aria-label="Conference Schedule Days">
          <div className="grid grid-cols-3 max-w-xl mx-auto border border-[#171717]/15 bg-[#F5F1E8]/50 p-1">
            {availableDays.map((dayKey) => {
              const day: any = daysObj[dayKey];
              const isActive = activeDay === dayKey;
              return (
                <button
                  key={dayKey}
                  type="button"
                  onClick={() => setActiveDay(dayKey as string)}
                  className={`py-3.5 px-3 text-center transition-all duration-300 ${
                    isActive
                      ? 'bg-[#171717] text-white shadow-sm'
                      : 'text-[#171717]/70 hover:text-[#171717] hover:bg-white/60'
                  }`}
                >
                  <span className={`text-[10px] block font-semibold uppercase tracking-[0.2em] mb-0.5 ${isActive ? 'text-[#A58A61]' : 'text-[#171717]/50'}`}>
                    {day?.date}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold tracking-wide">
                    {day?.dayLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Active Day Header */}
        {currentDayData && (
          <div className="mb-8 flex items-center justify-between border-b border-[#171717]/10 pb-3 max-w-2xl mx-auto">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#171717]">
              {currentDayData.label}
            </h3>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#A58A61] font-semibold">
              {currentDayData.date}
            </span>
          </div>
        )}

        {/* Visual Timeline */}
        <div className="relative max-w-2xl mx-auto pl-6 sm:pl-8">
          <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-[#171717]/15" />

          <div className="space-y-4">
            {currentDayData?.events?.map((event: any, index: number) => {
              const isSession = event.type === 'session';
              const isBreak = event.type === 'break';

              return (
                <div key={index} className="relative group">
                  {/* Timeline Node */}
                  <div
                    className={`w-2.5 h-2.5 absolute -left-6 sm:-left-8 top-5 -translate-x-1/2 rotate-45 transition-colors duration-300 ${
                      isSession
                        ? 'bg-[#A58A61] border border-[#A58A61]'
                        : isBreak
                        ? 'bg-[#F5F1E8] border border-[#A58A61]'
                        : 'bg-white border border-[#171717]/40'
                    }`}
                  />

                  {/* Event Card */}
                  <div
                    className={`p-5 sm:p-6 transition-all duration-300 border ${
                      isSession
                        ? 'bg-[#F5F1E8]/60 border-[#171717]/12 border-l-[3px] border-l-[#A58A61] hover:bg-[#F5F1E8]'
                        : isBreak
                        ? 'bg-white border-[#171717]/8 border-l-[3px] border-l-[#171717]/20'
                        : 'bg-white border-[#171717]/10 hover:border-[#171717]/25'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2.5">
                        {isSession && event.session && (
                          <span className="text-[10px] font-semibold tracking-[0.22em] text-[#A58A61] uppercase">
                            {event.session}
                          </span>
                        )}
                        {isBreak && (
                          <span className="text-[10px] font-semibold tracking-[0.22em] text-[#171717]/45 uppercase">
                            Fellowship &amp; Break
                          </span>
                        )}
                      </div>
                      {event.time && (
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-[#171717]/60 font-medium">
                          <Clock className="w-3 h-3 text-[#A58A61]" />
                          {event.time}
                        </span>
                      )}
                    </div>

                    <h4
                      className={`text-base sm:text-lg font-semibold text-[#171717] leading-snug ${
                        isSession ? 'font-serif' : 'font-sans'
                      }`}
                    >
                      {event.title}
                    </h4>

                    {event.description && (
                      <p className="mt-1.5 text-sm text-[#171717]/70 leading-relaxed">
                        {event.description}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
