import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const data = useConference();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['about', 'theme', 'speakers', 'schedule', 'pricing', 'gallery', 'venue', 'faq', 'contact'];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el || typeof IntersectionObserver === 'undefined') return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveHash(`#${id}`);
        },
        { rootMargin: '-40% 0px -45% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const navLinks = data.header?.navLinks || [
    { label: 'ABOUT', href: '#about' },
    { label: 'THEME', href: '#theme' },
    { label: 'PRICING', href: '#pricing' },
    { label: 'CONTACT', href: '/contact-us' },
  ];
  const registerHref = data.hero?.registerBtnUrl || `/registration-${data.meta?.year || '2026'}`;
  const donationBtn = data.header?.donationBtn;

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#171717]/95 backdrop-blur-md border-b border-white/10 shadow-lg py-3.5'
          : 'bg-gradient-to-b from-[#171717]/80 via-[#171717]/35 to-transparent py-5'
      }`}
    >
      <div className="w-full max-w-[1360px] mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Site Logo */}
        <Link href="/" className="inline-flex items-center gap-3 group">
          <img
            src={data.header?.logo || '/assets/AIPC-White-1.png'}
            alt="AIPC Logo"
            className="h-[32px] sm:h-[36px] w-auto object-contain transition-opacity duration-300 group-hover:opacity-90"
            fetchPriority="high"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, idx) => {
            const isActive = link.href.startsWith('#') && activeHash === link.href;
            return (
              <Link
                key={idx}
                href={link.href}
                className={`text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
                  isActive ? 'text-[#A58A61]' : 'text-[#F5F1E8]/85 hover:text-[#A58A61]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {donationBtn?.href && (
            <Link
              href={donationBtn.href}
              className="text-[#F5F1E8]/85 hover:text-[#A58A61] text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-200"
            >
              {donationBtn.label}
            </Link>
          )}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href={registerHref}
            className="hidden sm:inline-flex items-center justify-center bg-[#A58A61] hover:bg-white text-[#171717] text-[11px] font-semibold uppercase tracking-[0.2em] px-6 py-2.5 transition-all duration-300"
          >
            Register Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-white border border-white/20 hover:border-[#A58A61] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#171717] border-t border-white/10 px-6 py-6 shadow-2xl">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[#F5F1E8] hover:text-[#A58A61] text-sm font-medium uppercase tracking-[0.18em] py-2 border-b border-white/10 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {donationBtn?.href && (
              <Link
                href={donationBtn.href}
                onClick={() => setMobileOpen(false)}
                className="text-[#F5F1E8] hover:text-[#A58A61] text-sm font-medium uppercase tracking-[0.18em] py-2 border-b border-white/10 transition-colors"
              >
                {donationBtn.label}
              </Link>
            )}
            <Link
              href={registerHref}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center bg-[#A58A61] hover:bg-white text-[#171717] text-xs font-semibold uppercase tracking-[0.2em] px-6 py-3.5 transition-colors"
            >
              Register Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
