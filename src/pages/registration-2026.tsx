import React, { useState } from 'react';
import Head from 'next/head';
import { Check, Copy, Printer, CheckCircle2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingNav from '@/components/FloatingNav';
import { useConference } from '@/context/ConferenceContext';

export default function Registration() {
  const data = useConference();
  const cards = data.pricing?.cards || [];
  const [selectedPlan, setSelectedPlan] = useState(cards[1]?.id || cards[0]?.id || 'triple');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    age: '',
    gender: 'Male',
    street: '',
    street2: '',
    zip: '',
    city: '',
    state: '',
    country: 'India',
    church: '',
    designation: 'Pastor',
  });
  const [submitted, setSubmitted] = useState(false);
  const [createdReg, setCreatedReg] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedId, setCopiedId] = useState(false);

  const currentPlan = cards.find((c: any) => c.id === selectedPlan) || cards[0];
  const parsedAmount = currentPlan
    ? parseInt(String(currentPlan.price).replace(/,/g, ''), 10)
    : 5999;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          year: data.meta?.year || '2029',
          planId: currentPlan?.id || selectedPlan,
          planTitle: currentPlan?.title || 'Triple Sharing',
          amount: parsedAmount,
        }),
      });

      const json = await res.json();
      if (res.ok && json.success) {
        setCreatedReg(json.registration);
        setSubmitted(true);
      } else {
        setErrorMessage(json.error || 'Failed to submit registration. Please try again.');
      }
    } catch {
      setErrorMessage('Network error while processing registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyReference = () => {
    if (!createdReg?.id) return;
    navigator.clipboard.writeText(createdReg.id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2500);
  };

  return (
    <>
      <Head>
        <title>{`Registration ${data.meta?.year || '2029'} – All India Pastors’ Conference`}</title>
      </Head>

      <FloatingNav />
      <Header />

      <main className="bg-[#F5F1E8] text-[#171717] min-h-screen pt-28 pb-24 px-4 sm:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Editorial Header */}
          <header className="mb-12 text-center">
            <span className="text-[#A58A61] text-[11px] uppercase tracking-[0.35em] font-semibold mb-3 block">
              {`AIPC ${data.meta?.year || '2029'}`}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#171717] tracking-tight">
              Conference <span className="text-[#A58A61] italic">Registration</span>
            </h1>
            <p className="text-[#171717]/70 text-sm mt-3 max-w-2xl mx-auto">
              {`${data.venue?.mainCard?.name || ''}, ${data.venue?.mainCard?.address || ''} · ${data.meta?.dates || ''}`}
            </p>
            <div className="w-12 h-[1px] bg-[#A58A61] mx-auto mt-6" />
          </header>

          {errorMessage && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-800 p-4 text-xs font-semibold">
              {errorMessage}
            </div>
          )}

          {submitted && createdReg ? (
            <div className="bg-white border border-[#171717]/15 p-8 sm:p-12 max-w-2xl mx-auto space-y-8 shadow-sm">
              <div className="text-center space-y-3">
                <div className="w-14 h-14 bg-[#F5F1E8] border border-[#A58A61] text-[#A58A61] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A58A61] block">
                  Registration Recorded
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#171717]">
                  Thank You, {createdReg.firstName} {createdReg.lastName}
                </h2>
                <p className="text-xs sm:text-sm text-[#171717]/70">
                  Confirmation recorded for <strong>{createdReg.email}</strong>. Please keep your reference number below.
                </p>
              </div>

              {/* Reference Number Box */}
              <div className="bg-[#171717] text-white p-5 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#A58A61] block">
                    Registration Reference Number
                  </span>
                  <span className="font-mono text-lg sm:text-xl font-semibold tracking-wider">
                    {createdReg.id}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={copyReference}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-[#A58A61] hover:text-[#171717] text-xs font-semibold transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedId ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Summary Table */}
              <div className="bg-[#F5F1E8]/60 border border-[#171717]/10 p-6 space-y-3 text-xs">
                <div className="flex justify-between border-b border-[#171717]/10 pb-2.5">
                  <span className="text-[#171717]/60 uppercase tracking-wider">Accommodation</span>
                  <span className="font-semibold text-[#171717]">{createdReg.planTitle}</span>
                </div>
                <div className="flex justify-between border-b border-[#171717]/10 pb-2.5">
                  <span className="text-[#171717]/60 uppercase tracking-wider">Total Fee</span>
                  <span className="font-serif text-lg font-semibold text-[#171717]">
                    ₹{Number(createdReg.amount || 0).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between border-b border-[#171717]/10 pb-2.5">
                  <span className="text-[#171717]/60 uppercase tracking-wider">Church &amp; Role</span>
                  <span className="font-medium text-[#171717]">
                    {createdReg.designation}, {createdReg.church}
                  </span>
                </div>
                <div className="flex justify-between border-b border-[#171717]/10 pb-2.5">
                  <span className="text-[#171717]/60 uppercase tracking-wider">City / State</span>
                  <span className="font-medium text-[#171717]">
                    {[createdReg.city, createdReg.state].filter(Boolean).join(', ')}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#171717]/60 uppercase tracking-wider">Payment Status</span>
                  <span className="bg-amber-100 text-amber-900 font-semibold px-2.5 py-0.5 text-[10px] uppercase tracking-wider">
                    Pending Verification
                  </span>
                </div>
              </div>

              {/* Payment Instructions */}
              <div className="border-l-2 border-[#A58A61] bg-[#F5F1E8]/40 p-5 text-xs text-[#171717]/80 space-y-2 leading-relaxed">
                <span className="font-semibold uppercase tracking-[0.2em] text-[#A58A61] block">
                  Payment Instructions
                </span>
                <p>
                  Please transfer <strong>₹{Number(createdReg.amount || 0).toLocaleString('en-IN')}</strong> via UPI or NEFT and include your Registration Reference <strong>{createdReg.id}</strong> in the transfer remarks.
                </p>
                <p className="text-[#171717]/60">
                  Our secretariat will verify your payment and confirm your room allocation shortly.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 bg-[#171717] hover:bg-[#A58A61] text-white hover:text-[#171717] text-xs font-semibold uppercase tracking-[0.18em] px-6 py-3.5 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Slip</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setCreatedReg(null);
                  }}
                  className="border border-[#171717]/25 hover:border-[#171717] text-[#171717] text-xs font-semibold uppercase tracking-[0.18em] px-6 py-3.5 transition-colors"
                >
                  Register Another Attendee
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Registration Form */}
              <form
                onSubmit={handleSubmit}
                className="lg:col-span-8 bg-white border border-[#171717]/10 p-6 sm:p-10 space-y-8"
              >
                {/* Step 1: Accommodation Selection */}
                <div>
                  <label className="block text-[11px] font-semibold text-[#A58A61] uppercase tracking-[0.25em] mb-4">
                    1. Select Accommodation Package *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {cards.map((plan: any) => {
                      const isSel = selectedPlan === plan.id;
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => setSelectedPlan(plan.id)}
                          className={`p-4 border text-left transition-all ${
                            isSel
                              ? 'border-[#A58A61] bg-[#171717] text-white'
                              : 'border-[#171717]/15 bg-[#F5F1E8]/40 text-[#171717] hover:border-[#A58A61]'
                          }`}
                        >
                          <div className="font-serif text-base font-semibold">{plan.title}</div>
                          <div className={`text-xl font-serif font-semibold mt-1 ${isSel ? 'text-[#A58A61]' : 'text-[#171717]'}`}>
                            ₹{plan.price}
                          </div>
                          <span className={`text-[10px] uppercase tracking-wider ${isSel ? 'text-white/65' : 'text-[#171717]/55'}`}>
                            {plan.occupancy || 'per person'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Participant Details */}
                <div className="space-y-5 pt-4 border-t border-[#171717]/10">
                  <span className="block text-[11px] font-semibold text-[#A58A61] uppercase tracking-[0.25em]">
                    2. Participant Details
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#171717]/65 uppercase tracking-wider mb-1.5">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full bg-[#F8F7F4] border border-[#171717]/15 p-3 text-sm focus:outline-none focus:border-[#A58A61]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#171717]/65 uppercase tracking-wider mb-1.5">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full bg-[#F8F7F4] border border-[#171717]/15 p-3 text-sm focus:outline-none focus:border-[#A58A61]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#171717]/65 uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#F8F7F4] border border-[#171717]/15 p-3 text-sm focus:outline-none focus:border-[#A58A61]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#171717]/65 uppercase tracking-wider mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#F8F7F4] border border-[#171717]/15 p-3 text-sm focus:outline-none focus:border-[#A58A61]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#171717]/65 uppercase tracking-wider mb-1.5">
                        Age *
                      </label>
                      <input
                        type="number"
                        required
                        min={16}
                        max={99}
                        value={formData.age}
                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        className="w-full bg-[#F8F7F4] border border-[#171717]/15 p-3 text-sm focus:outline-none focus:border-[#A58A61]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#171717]/65 uppercase tracking-wider mb-1.5">
                        Designation
                      </label>
                      <input
                        type="text"
                        placeholder="Pastor / Elder / Ministry Leader"
                        value={formData.designation}
                        onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                        className="w-full bg-[#F8F7F4] border border-[#171717]/15 p-3 text-sm focus:outline-none focus:border-[#A58A61]"
                      />
                    </div>
                  </div>
                </div>

                {/* Step 3: Church & Location */}
                <div className="space-y-5 pt-4 border-t border-[#171717]/10">
                  <span className="block text-[11px] font-semibold text-[#A58A61] uppercase tracking-[0.25em]">
                    3. Church &amp; Location
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#171717]/65 uppercase tracking-wider mb-1.5">
                        Church Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.church}
                        onChange={(e) => setFormData({ ...formData, church: e.target.value })}
                        className="w-full bg-[#F8F7F4] border border-[#171717]/15 p-3 text-sm focus:outline-none focus:border-[#A58A61]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#171717]/65 uppercase tracking-wider mb-1.5">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-[#F8F7F4] border border-[#171717]/15 p-3 text-sm focus:outline-none focus:border-[#A58A61]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#171717]/65 uppercase tracking-wider mb-1.5">
                        State
                      </label>
                      <input
                        type="text"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className="w-full bg-[#F8F7F4] border border-[#171717]/15 p-3 text-sm focus:outline-none focus:border-[#A58A61]"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#171717] hover:bg-[#A58A61] text-white hover:text-[#171717] text-xs font-semibold uppercase tracking-[0.22em] py-4 px-8 transition-all duration-300 disabled:opacity-60"
                >
                  {isSubmitting ? 'Submitting Registration...' : 'Complete Registration'}
                </button>
              </form>

              {/* Right: Sticky Pricing Summary */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#171717] text-white p-7 sm:p-8 space-y-6">
                <div className="border-b border-white/10 pb-4">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#A58A61] font-semibold block mb-1">
                    Pricing Summary
                  </span>
                  <h2 className="font-serif text-2xl font-semibold">
                    {currentPlan?.title || 'Triple Sharing'}
                  </h2>
                  <p className="text-xs text-white/60 mt-1">{currentPlan?.occupancy}</p>
                </div>

                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-wider text-white/65">Registration Fee</span>
                  <span className="font-serif text-3xl font-semibold text-[#A58A61]">
                    ₹{parsedAmount.toLocaleString('en-IN')}
                  </span>
                </div>

                {Array.isArray(currentPlan?.features) && currentPlan.features.length > 0 && (
                  <div className="space-y-2.5 pt-4 border-t border-white/10">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 block">
                      What&apos;s Included
                    </span>
                    <ul className="space-y-2 text-xs text-[#F5F1E8]/85">
                      {currentPlan.features.map((feat: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check className="w-3.5 h-3.5 text-[#A58A61] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {data.pricing?.registrationNote && (
                  <p className="text-[10px] leading-relaxed text-white/55 uppercase tracking-wider pt-4 border-t border-white/10 whitespace-pre-line">
                    {data.pricing.registrationNote}
                  </p>
                )}
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
