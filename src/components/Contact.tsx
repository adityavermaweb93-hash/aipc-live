import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import { useConference } from '@/context/ConferenceContext';
import Reveal from './Reveal';

export default function Contact() {
  const data = useConference();
  const contact = data.contact || ({} as any);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    _gotcha: '',
  });
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | 'idle';
    msg: string;
  }>({ type: 'idle', msg: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData._gotcha) return;

    setIsSubmitting(true);
    setStatus({ type: 'idle', msg: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          message: formData.message,
        }),
      });

      const json = await res.json();

      if (res.ok && json.success) {
        setStatus({
          type: 'success',
          msg: 'Thank you! Your message has been sent successfully. We will respond shortly.',
        });
        setFormData({ name: '', phone: '', email: '', message: '', _gotcha: '' });
      } else {
        setStatus({
          type: 'error',
          msg: json.error || 'Something went wrong. Please try again or reach out on WhatsApp.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        msg: 'Network error. Please try again or reach out on WhatsApp.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full bg-white text-[#171717] py-24 lg:py-32 px-6 sm:px-10">
      <div className="max-w-[1200px] mx-auto">
        <Reveal>
          <div className="text-center mb-16 sm:mb-20">
            <span className="inline-block text-[#A58A61] text-[11px] font-semibold tracking-[0.35em] uppercase mb-3">
              {contact.badge || 'Get in touch'}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#171717] mb-5 tracking-tight">
              {contact.titlePre || 'Contact '}
              <span className="text-[#A58A61] italic">{contact.titleSpan || 'Us'}</span>
            </h2>
            <div className="w-12 h-[1px] bg-[#A58A61] mx-auto" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Contact Form */}
          <Reveal className="lg:col-span-7">
            <div className="bg-[#F5F1E8]/50 p-8 sm:p-10 border border-[#171717]/10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  type="text"
                  name="_gotcha"
                  style={{ display: 'none' }}
                  value={formData._gotcha}
                  onChange={(e) => setFormData({ ...formData, _gotcha: e.target.value })}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-semibold text-[#171717]/60 uppercase tracking-[0.2em]">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white text-[#171717] px-4 py-3.5 border border-[#171717]/15 focus:outline-none focus:border-[#A58A61] transition-colors placeholder-[#171717]/35 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] font-semibold text-[#171717]/60 uppercase tracking-[0.2em]">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+91 12345 67890"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white text-[#171717] px-4 py-3.5 border border-[#171717]/15 focus:outline-none focus:border-[#A58A61] transition-colors placeholder-[#171717]/35 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-semibold text-[#171717]/60 uppercase tracking-[0.2em]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white text-[#171717] px-4 py-3.5 border border-[#171717]/15 focus:outline-none focus:border-[#A58A61] transition-colors placeholder-[#171717]/35 text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] font-semibold text-[#171717]/60 uppercase tracking-[0.2em]">
                    How can we help?
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell us about your inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white text-[#171717] px-4 py-3.5 border border-[#171717]/15 focus:outline-none focus:border-[#A58A61] transition-colors placeholder-[#171717]/35 resize-none text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#171717] hover:bg-[#A58A61] text-white hover:text-[#171717] text-xs font-semibold uppercase tracking-[0.22em] py-4 px-8 transition-all duration-300 disabled:opacity-70"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>

                {status.type !== 'idle' && (
                  <div
                    className={`p-4 text-sm font-medium border ${
                      status.type === 'success'
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                        : 'bg-red-50 text-red-800 border-red-200'
                    }`}
                  >
                    {status.msg}
                  </div>
                )}
              </form>
            </div>
          </Reveal>

          {/* Right: Secretariat Contact Details */}
          <Reveal delayMs={100} className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-serif text-3xl font-semibold text-[#171717] mb-3 leading-tight">
                We&apos;d Love to Hear from You
              </h3>
              <p className="text-[#171717]/70 text-sm sm:text-base leading-relaxed">
                Have questions about the AIPC conference, group registration, or travel? Our secretariat team is here to assist you.
              </p>
            </div>

            <div className="space-y-6 pt-2">
              {contact.email && (
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-[#F5F1E8] border border-[#171717]/10 flex items-center justify-center text-[#A58A61] shrink-0">
                    <Mail className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-[#171717]/50 uppercase tracking-[0.2em] mb-0.5">
                      Email
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-[#171717] hover:text-[#A58A61] font-medium text-base transition-colors"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              )}

              {contact.phone && (
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-[#F5F1E8] border border-[#171717]/10 flex items-center justify-center text-[#A58A61] shrink-0">
                    <Phone className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-[#171717]/50 uppercase tracking-[0.2em] mb-0.5">
                      Telephone
                    </p>
                    <p className="text-[#171717] font-medium text-base">
                      {contact.phone}
                    </p>
                  </div>
                </div>
              )}

              {contact.venueAddress && (
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-[#F5F1E8] border border-[#171717]/10 flex items-center justify-center text-[#A58A61] shrink-0">
                    <MapPin className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-[#171717]/50 uppercase tracking-[0.2em] mb-0.5">
                      Venue
                    </p>
                    <p className="text-[#171717]/85 text-sm leading-relaxed whitespace-pre-line">
                      {contact.venueAddress}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {contact.whatsappUrl && (
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#171717] hover:bg-[#A58A61] text-white hover:text-[#171717] p-6 flex items-center justify-between group transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <MessageCircle className="w-7 h-7 text-[#A58A61] group-hover:text-[#171717] transition-colors" />
                  <div>
                    <p className="text-sm font-semibold">Chat on WhatsApp</p>
                    <p className="text-xs opacity-70">Direct secretariat support</p>
                  </div>
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] flex items-center gap-2">
                  Connect
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
