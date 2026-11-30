import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

export default function Organisers() {
  const data = useConference();
  const organisers = data.organisers || ({} as any);

  return (
    <section id="organisers" className="w-full bg-white text-[#171717] py-24 lg:py-32 px-6 sm:px-10">
      <div className="max-w-[1200px] mx-auto">
        {/* Conference Organiser Section */}
        <Reveal>
          <div className="mb-20">
            <div className="text-center mb-12">
              <span className="text-[#A58A61] text-[11px] uppercase tracking-[0.35em] font-semibold mb-3 block">
                {organisers.label || 'ORGANISED BY'}
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#171717] tracking-tight">
                {organisers.titlePre || 'Conference '}
                <span className="text-[#A58A61] italic">
                  {organisers.titleEm || 'Organiser'}
                </span>
              </h2>
              <div className="w-12 h-[1px] bg-[#A58A61] mx-auto mt-5" />
            </div>

            {organisers.organiser && (
              <div className="max-w-2xl mx-auto bg-[#F5F1E8]/60 border border-[#171717]/10 p-8 sm:p-10 flex flex-col sm:flex-row items-center sm:items-start gap-7 transition-all duration-300 hover:border-[#A58A61]/50">
                <div className="w-24 h-24 shrink-0 bg-white p-3 border border-[#171717]/10 flex items-center justify-center">
                  <img
                    src={organisers.organiser.logo}
                    alt={organisers.organiser.name}
                    className="max-w-full max-h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="font-serif text-2xl font-semibold text-[#171717] mb-2">
                    {organisers.organiser.name}
                  </h3>
                  <p className="text-[#171717]/75 text-sm leading-relaxed mb-4">
                    {organisers.organiser.description}
                  </p>
                  {organisers.organiser.url && (
                    <a
                      href={organisers.organiser.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#A58A61] hover:text-[#171717] font-semibold text-xs uppercase tracking-[0.16em] transition-colors"
                    >
                      <span>{organisers.organiser.urlDisplay || organisers.organiser.url}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </Reveal>

        <div className="w-full h-[1px] bg-[#171717]/10 my-16 max-w-4xl mx-auto" />

        {/* Partners Section */}
        <Reveal delayMs={100}>
          <div>
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <span className="text-[#A58A61] text-[11px] uppercase tracking-[0.35em] font-semibold mb-3 block">
                {organisers.partnersLabel || 'PARTNERSHIPS'}
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#171717] tracking-tight mb-4">
                {organisers.partnersTitlePre || 'Our '}
                <span className="text-[#A58A61] italic">
                  {organisers.partnersTitleEm || 'Partners'}
                </span>
              </h2>
              <div className="w-12 h-[1px] bg-[#A58A61] mx-auto mb-5" />
              <p className="text-[#171717]/70 text-sm sm:text-base leading-relaxed">
                {organisers.partnersDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
              {(organisers.partnersList || []).map((partner: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-[#F5F1E8]/50 border border-[#171717]/10 p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 transition-all duration-300 hover:border-[#A58A61]/50 hover:bg-[#F5F1E8]"
                >
                  <div className="w-20 h-20 shrink-0 bg-white p-3 border border-[#171717]/10 flex items-center justify-center">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-w-full max-h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="text-center sm:text-left">
                    <h3 className="font-serif text-xl font-semibold text-[#171717] mb-1">
                      {partner.name}
                    </h3>
                    {partner.url && (
                      <a
                        href={partner.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#A58A61] hover:text-[#171717] text-xs font-medium block mb-3 hover:underline"
                      >
                        {partner.urlDisplay || partner.url}
                      </a>
                    )}
                    <p className="text-[#171717]/75 text-sm leading-relaxed">
                      {partner.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {organisers.knowMoreUrl && (
              <div className="text-center">
                <Link
                  href={organisers.knowMoreUrl}
                  className="inline-flex items-center gap-2.5 border border-[#171717]/25 hover:border-[#171717] hover:bg-[#171717] text-[#171717] hover:text-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300"
                >
                  <span>Know More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
