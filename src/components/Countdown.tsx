import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
}

function calcTimeLeft(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  if (!targetIso || Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
  }
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    ended: false,
  };
}

export default function Countdown() {
  const data = useConference();
  const targetDate = data.meta?.targetDate || '';
  const registerUrl = data.hero?.registerBtnUrl || `/registration-${data.meta?.year || '2026'}`;
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calcTimeLeft(targetDate));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calcTimeLeft(targetDate));
    const timer = setInterval(() => {
      const next = calcTimeLeft(targetDate);
      setTimeLeft(next);
      if (next.ended) {
        clearInterval(timer);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (!targetDate) return null;

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section
      aria-label="Conference Countdown"
      className="w-full bg-[#171717] text-white border-t border-b border-white/10 py-10 px-6 sm:px-10"
    >
      <div className="max-w-[1360px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="text-center lg:text-left">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A58A61] block mb-1">
            {mounted && timeLeft.ended ? 'Conference Status' : 'Countdown to Gathering'}
          </span>
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#F5F1E8]">
            {mounted && timeLeft.ended
              ? `AIPC ${data.meta?.year || ''} Has Begun`
              : `${data.meta?.dates || 'Upcoming Gathering'} · ${data.meta?.venueShort || ''}`}
          </h2>
        </div>

        {!mounted || !timeLeft.ended ? (
          <div className="grid grid-cols-4 gap-3 sm:gap-6">
            {units.map((u) => (
              <div
                key={u.label}
                className="min-w-[68px] sm:min-w-[88px] bg-[#1F1F1F] border border-white/10 px-3 py-3 text-center"
              >
                <div className="font-serif text-2xl sm:text-4xl font-semibold text-white tabular-nums leading-none">
                  {mounted ? String(u.value).padStart(2, '0') : '--'}
                </div>
                <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#A58A61] mt-1.5 font-semibold">
                  {u.label}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Link
            href="/watch"
            className="inline-flex items-center gap-2 bg-[#A58A61] hover:bg-white text-[#171717] text-xs font-semibold uppercase tracking-[0.2em] px-6 py-3.5 transition-colors"
          >
            <span>Watch Live Stream</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}

        <div className="hidden xl:block">
          <Link
            href={registerUrl}
            className="inline-flex items-center gap-2 border border-[#A58A61]/50 hover:bg-[#A58A61] text-[#F5F1E8] hover:text-[#171717] text-[11px] font-semibold uppercase tracking-[0.2em] px-6 py-3 transition-all"
          >
            <span>Reserve Seat</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
