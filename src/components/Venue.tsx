import React from 'react';
import Link from 'next/link';
import { MapPin, ExternalLink, TrainFront, Plane, Car } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

export default function Venue() {
  const data = useConference();
  const venue = data.venue || ({} as any);
  const mainCard = venue.mainCard || {};
  const mapCard = venue.mapCard || {};
  const helpCard = venue.helpCard || {};
  const transport = Array.isArray(venue.transport) ? venue.transport : [];

  const mapQuery = encodeURIComponent(
    [mainCard.name, mainCard.address, mapCard.subtitle].filter(Boolean).join(', ') || 'GCC Hotel and Club Mira Road Mumbai'
  );

  return (
    <section
      id="venue"
      className="w-full bg-white text-[#171717] py-24 lg:py-32 px-6 sm:px-10 border-b border-[#171717]/10"
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-[#A58A61] uppercase tracking-[0.35em] text-[11px] font-semibold mb-3 block">
              {venue.subTitle || 'Location'}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#171717] leading-[1.1] tracking-tight">
              {venue.titlePre || 'Conference '}
              <span className="text-[#A58A61] italic">{venue.titleSpan || 'Venue'}</span>
            </h2>
            <div className="w-12 h-[1px] bg-[#A58A61] mx-auto mt-6" />
          </div>
        </Reveal>

        {/* Main Venue & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          {/* Venue Photo & Address */}
          <Reveal className="lg:col-span-7 flex">
            <div className="w-full bg-[#F5F1E8]/50 border border-[#171717]/10 flex flex-col overflow-hidden">
              {mainCard.image && (
                <div className="w-full h-[280px] sm:h-[360px] bg-[#171717]/5 overflow-hidden">
                  <img
                    src={mainCard.image}
                    alt={mainCard.name || 'Conference Venue'}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="p-8 sm:p-10 flex-grow flex flex-col justify-center">
                <div className="flex items-center gap-2 text-[#A58A61] text-[11px] uppercase tracking-[0.22em] font-semibold mb-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{mapCard.subtitle || 'Venue Address'}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171717] mb-3">
                  {mainCard.name}
                </h3>
                <p className="text-sm sm:text-base text-[#171717]/75 leading-relaxed">
                  {mainCard.address}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Embedded Google Maps + Help Card */}
          <Reveal delayMs={100} className="lg:col-span-5 flex flex-col gap-6">
            {/* Google Maps Integration */}
            <div className="bg-white border border-[#171717]/10 overflow-hidden flex flex-col flex-1">
              <div className="w-full h-[210px] bg-[#F5F1E8] relative">
                <iframe
                  title={`${mainCard.name || 'Venue'} Map`}
                  src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0 grayscale-[20%] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-6 flex items-center justify-between gap-4 border-t border-[#171717]/10">
                <div>
                  <h4 className="font-serif text-lg font-semibold text-[#171717]">
                    {mapCard.title || mainCard.name}
                  </h4>
                  <p className="text-xs text-[#171717]/60">{mapCard.subtitle}</p>
                </div>
                {mapCard.mapUrl && (
                  <a
                    href={mapCard.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#A58A61] hover:text-[#171717] font-semibold text-xs uppercase tracking-[0.15em] shrink-0 transition-colors"
                  >
                    <span>{mapCard.linkText || 'Open Map'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Help Card */}
            {helpCard.title && (
              <div className="bg-[#171717] text-white p-8 flex flex-col justify-center">
                <h4 className="font-serif text-xl sm:text-2xl font-semibold text-white mb-2.5">
                  {helpCard.title}
                </h4>
                <p className="text-sm text-[#F5F1E8]/75 leading-relaxed mb-6">
                  {helpCard.description}
                </p>
                {helpCard.btnUrl && (
                  <div>
                    <Link
                      href={helpCard.btnUrl}
                      className="inline-block bg-[#A58A61] hover:bg-white text-[#171717] text-xs font-semibold uppercase tracking-[0.2em] py-3.5 px-6 transition-all duration-300"
                    >
                      {helpCard.btnText}
                    </Link>
                  </div>
                )}
              </div>
            )}
          </Reveal>
        </div>

        {/* Transportation Grid */}
        {transport.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {transport.map((item: any, idx: number) => (
              <Link key={idx} href={item.url || '/travel-instruction'} className="group block">
                <div className="bg-[#F5F1E8]/50 border border-[#171717]/10 p-7 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#A58A61] h-full">
                  <div className="text-[#A58A61] mb-4">
                    {idx === 0 && <TrainFront className="w-6 h-6 stroke-[1.5]" />}
                    {idx === 1 && <Plane className="w-6 h-6 stroke-[1.5]" />}
                    {idx >= 2 && <Car className="w-6 h-6 stroke-[1.5]" />}
                  </div>
                  <h5 className="font-serif text-lg font-semibold text-[#171717] mb-2">
                    {item.mode}
                  </h5>
                  <p className="text-sm text-[#171717]/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
