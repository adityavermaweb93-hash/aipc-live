import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';

export default function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const data = useConference();
  const footer = data.footer || ({} as any);
  const meta = data.meta || ({} as any);
  const organiser = data.organisers?.organiser;

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer id="footer" className="bg-[#171717] text-[#F5F1E8] border-t border-white/10">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-12 border-b border-white/10">
            {/* Brand & Organiser */}
            <div className="md:col-span-5 space-y-4">
              <img
                src={data.header?.logo || '/assets/AIPC-White-1.png'}
                alt="AIPC Logo"
                className="h-9 w-auto object-contain"
              />
              <p className="text-sm text-[#F5F1E8]/70 leading-relaxed max-w-md">
                All India Pastors&apos; Conference — organised by{' '}
                <a
                  href={organiser?.url || 'https://equipindianchurches.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A58A61] hover:underline"
                >
                  {organiser?.name || 'Equip Indian Churches'}
                </a>
                . Serving and equipping pastors across India for faithful biblical ministry.
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A58A61]">
                Conference
              </h4>
              <ul className="space-y-2.5 text-sm text-[#F5F1E8]/75">
                <li>
                  <Link href="#about" className="hover:text-white transition-colors">
                    About AIPC
                  </Link>
                </li>
                <li>
                  <Link href="#theme" className="hover:text-white transition-colors">
                    Theme &amp; Exposition
                  </Link>
                </li>
                <li>
                  <Link href="#schedule" className="hover:text-white transition-colors">
                    Programme Schedule
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-white transition-colors">
                    Registration &amp; Fees
                  </Link>
                </li>
                <li>
                  <Link href="/archive" className="hover:text-white transition-colors">
                    Previous Editions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Policies & Important Links */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A58A61]">
                Information &amp; Policies
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#F5F1E8]/75">
                {(footer.links || []).map((link: any, idx: number) => (
                  <li key={idx}>
                    <Link href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F1E8]/50">
            <p>
              &copy; {meta.year || '2029'} All India Pastors&apos; Conference &middot; Organised by{' '}
              {organiser?.name || 'Equip Indian Churches'}
            </p>
            <div className="flex items-center gap-6">
              {data.contact?.email && (
                <a href={`mailto:${data.contact.email}`} className="hover:text-[#A58A61] transition-colors">
                  {data.contact.email}
                </a>
              )}
              {data.contact?.whatsappUrl && (
                <a
                  href={data.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#A58A61] transition-colors"
                >
                  WhatsApp
                </a>
              )}
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`All India Pastors' Conference (AIPC ${meta.year || '2029'}) — https://aipc-live-qf6u.vercel.app/`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#A58A61] transition-colors"
              >
                Share
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showTopBtn && (
        <button
          type="button"
          onClick={scrollToTop}
          className="fixed bottom-6 right-5 z-40 bg-[#171717] hover:bg-[#A58A61] text-[#F5F1E8] hover:text-[#171717] border border-[#A58A61]/40 w-10 h-10 flex items-center justify-center shadow-xl transition-all duration-300"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </>
  );
}
