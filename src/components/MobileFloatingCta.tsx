import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';

export default function MobileFloatingCta() {
  const [visible, setVisible] = useState(false);
  const data = useConference();
  const registerHref = data.hero?.registerBtnUrl || `/registration-${data.meta?.year || '2026'}`;

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 450);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#171717]/95 backdrop-blur-md border-t border-[#A58A61]/40 px-4 py-3 flex items-center justify-between gap-3 shadow-2xl">
      <div className="min-w-0">
        <div className="text-[10px] uppercase tracking-[0.2em] text-[#A58A61] font-semibold">
          AIPC {data.meta?.year || '2029'}
        </div>
        <div className="text-xs text-white truncate">{data.meta?.dates}</div>
      </div>
      <Link
        href={registerHref}
        className="inline-flex items-center gap-1.5 bg-[#A58A61] text-[#171717] text-[11px] font-semibold uppercase tracking-[0.18em] px-4 py-2.5 shrink-0"
      >
        <span>Register</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  );
}
