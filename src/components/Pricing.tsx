import React from 'react';
import Link from 'next/link';
import { Check, Users, BedDouble } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

export default function Pricing() {
  const { pricing } = useConference();
  const cards = pricing?.cards || [];

  return (
    <section
      id="pricing"
      className="w-full bg-[#171717] text-white py-24 lg:py-32 px-6 sm:px-10"
    >
      <div className="max-w-[1240px] mx-auto">
        <Reveal>
          <div className="text-center mb-16 sm:mb-20">
            <span className="text-[#A58A61] uppercase tracking-[0.35em] text-[11px] font-semibold mb-3 block">
              {pricing?.subTitle || 'Registration Fees'}
            </span>
            <h2 className="font-serif text-white text-3xl sm:text-5xl font-semibold leading-[1.1]">
              {pricing?.mainHeadingPre}
              <span className="text-[#A58A61] italic">
                {pricing?.mainHeadingSpan}
              </span>
            </h2>
            <div className="w-12 h-[1px] bg-[#A58A61] mx-auto mt-6" />

            {pricing?.earlyBirdNote && (
              <div className="inline-block mt-8 py-2.5 px-6 border border-[#A58A61]/40 bg-[#A58A61]/10 text-[#F5F1E8] text-xs uppercase tracking-[0.18em] font-medium">
                {pricing.earlyBirdNote}
              </div>
            )}
          </div>
        </Reveal>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {cards.map((card: any, idx: number) => {
            const isFeatured = card.featured;

            return (
              <Reveal key={card.id || idx} delayMs={idx * 80} className="flex">
                <div
                  className={`relative flex flex-col w-full p-8 sm:p-10 transition-all duration-500 hover:-translate-y-1.5 ${
                    isFeatured
                      ? 'bg-white text-[#171717] border-2 border-[#A58A61] shadow-2xl'
                      : 'bg-[#F5F1E8] text-[#171717] border border-white/10'
                  }`}
                >
                  {card.badge && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#A58A61] text-[#171717] text-[10px] font-bold py-2 px-6 uppercase tracking-[0.22em] whitespace-nowrap">
                      {card.badge}
                    </div>
                  )}

                  {/* Icon */}
                  <div className="text-[#A58A61] mb-6 mt-2 flex justify-center">
                    {card.id === 'double' ? (
                      <BedDouble className="w-8 h-8 stroke-[1.5]" />
                    ) : (
                      <Users className="w-8 h-8 stroke-[1.5]" />
                    )}
                  </div>

                  {/* Title & Occupancy */}
                  <div className="text-center">
                    <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#171717] mb-1.5">
                      {card.title}
                    </h3>
                    <p className="text-[11px] uppercase text-[#171717]/60 tracking-[0.18em] font-medium mb-6">
                      {card.occupancy}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="text-center pb-7 mb-7 border-b border-[#171717]/10">
                    <div className="font-serif text-5xl font-semibold text-[#171717] leading-none flex items-baseline justify-center gap-1">
                      <span className="text-2xl text-[#A58A61] font-normal">₹</span>
                      <span>{card.price}</span>
                    </div>
                    <p className="text-xs text-[#171717]/55 uppercase tracking-[0.15em] mt-2">
                      per person
                    </p>
                  </div>

                  {/* Included Facilities */}
                  <ul className="space-y-3.5 mb-9 flex-grow">
                    {(card.features || []).map((feat: string, i: number) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-[#171717]/80"
                      >
                        <Check className="w-4 h-4 text-[#A58A61] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Register Button */}
                  <Link
                    href={card.registerUrl}
                    className={`w-full py-4 text-xs font-semibold uppercase tracking-[0.22em] transition-all duration-300 text-center block mt-auto ${
                      isFeatured
                        ? 'bg-[#171717] hover:bg-[#A58A61] text-white hover:text-[#171717]'
                        : 'bg-transparent hover:bg-[#171717] text-[#171717] hover:text-white border border-[#171717]/25 hover:border-[#171717]'
                    }`}
                  >
                    Register
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Registration Note */}
        {pricing?.registrationNote && (
          <Reveal delayMs={150}>
            <div className="max-w-3xl mx-auto text-center text-[11px] leading-[1.9] text-[#F5F1E8]/70 tracking-[0.1em] p-8 uppercase mt-14 border border-white/10 bg-white/[0.02] whitespace-pre-line">
              {pricing.registrationNote}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
