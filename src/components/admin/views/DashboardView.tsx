import React from 'react';
import Link from 'next/link';
import {
  Users,
  CheckCircle2,
  Clock,
  CreditCard,
  AlertCircle,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Calendar,
  Mic,
  FolderOpen,
  Download,
  HelpCircle,
  Archive,
} from 'lucide-react';
import type { RegistrationRecord } from '@/lib/registrationsStore';
import type { ContactQueryRecord } from '@/lib/queriesStore';

interface DashboardViewProps {
  sectionId: string;
  data: any;
  registrations: RegistrationRecord[];
  queries: ContactQueryRecord[];
}

export default function DashboardView({
  sectionId,
  data,
  registrations,
  queries,
}: DashboardViewProps) {
  const totalRegs = registrations.length;
  const confirmedRegs = registrations.filter((r) => r.paymentStatus === 'confirmed');
  const pendingRegs = registrations.filter((r) => r.paymentStatus === 'pending');

  const confirmedRevenue = confirmedRegs.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
  const pendingRevenue = pendingRegs.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
  const pendingQueries = queries.filter((q) => q.status === 'pending').length;

  const recentRegistrations = [...registrations]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8);

  const recentQueries = [...queries]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const quickLinks = [
    { label: 'Hero Section', desc: 'Headline, background & CTAs', href: '/admin/website/homepage/hero', icon: Sparkles },
    { label: 'Conference Details', desc: 'Dates, year & countdown', href: '/admin/conference/details', icon: Calendar },
    { label: 'Speakers', desc: 'Portraits & pastoral note', href: '/admin/conference/speakers', icon: Mic },
    { label: 'Programme / Schedule', desc: '3-day session timeline', href: '/admin/conference/schedule', icon: Clock },
    { label: 'All Registrations', desc: 'Search & manage attendees', href: '/admin/registrations', icon: Users },
    { label: 'Pending Payments', desc: 'Verify & confirm dues', href: '/admin/registrations/pending', icon: AlertCircle },
    { label: 'Export Participants', desc: 'Download CSV / Excel', href: '/admin/registrations/export', icon: Download },
    { label: 'Media Library', desc: 'Upload photos to Blob', href: '/admin/media/library', icon: FolderOpen },
    { label: 'FAQs', desc: 'Questions & answers', href: '/admin/communication/faqs', icon: HelpCircle },
    { label: 'Previous Conferences', desc: 'Manage editions archive', href: '/admin/website/pages/previous-conferences', icon: Archive },
  ];

  const statsCards = [
    {
      label: 'Total Registrations',
      value: totalRegs.toLocaleString('en-IN'),
      sub: `${data.meta?.year || '2029'} edition`,
      icon: Users,
      href: '/admin/registrations',
    },
    {
      label: 'Confirmed Registrations',
      value: confirmedRegs.length.toLocaleString('en-IN'),
      sub: 'Verified & seated',
      icon: CheckCircle2,
      href: '/admin/registrations/payments',
    },
    {
      label: 'Pending Registrations',
      value: pendingRegs.length.toLocaleString('en-IN'),
      sub: 'Awaiting confirmation',
      icon: Clock,
      href: '/admin/registrations/pending',
    },
    {
      label: 'Successful Payments',
      value: `₹${confirmedRevenue.toLocaleString('en-IN')}`,
      sub: `${confirmedRegs.length} paid transactions`,
      icon: CreditCard,
      href: '/admin/registrations/payments',
    },
    {
      label: 'Pending Payments',
      value: `₹${pendingRevenue.toLocaleString('en-IN')}`,
      sub: `${pendingRegs.length} pending dues`,
      icon: AlertCircle,
      href: '/admin/registrations/pending',
    },
    {
      label: 'Contact Enquiries',
      value: queries.length.toLocaleString('en-IN'),
      sub: `${pendingQueries} awaiting reply`,
      icon: MessageSquare,
      href: '/admin/communication/messages',
    },
  ];

  if (sectionId === 'quick-actions') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickLinks.map((ql) => {
          const Icon = ql.icon;
          return (
            <Link
              key={ql.href}
              href={ql.href}
              className="group bg-white border border-[#171717]/10 hover:border-[#A58A61] rounded-lg p-5 transition-all flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-[#F5F1E8] text-[#A58A61] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#171717] group-hover:text-[#A58A61] transition-colors">
                    {ql.label}
                  </h3>
                  <p className="text-xs text-[#171717]/60 mt-0.5">{ql.desc}</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#171717]/30 group-hover:text-[#A58A61] shrink-0 mt-1" />
            </Link>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Active Public Edition Banner */}
      {sectionId === 'overview' && (
        <div className="bg-[#171717] text-white rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#A58A61]/30">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A58A61]">
              Active Public Edition
            </span>
            <h2 className="font-serif text-2xl font-semibold mt-1">
              {data.hero?.mainHeading1 || 'AIPC'} {data.meta?.year || '2029'} &mdash;{' '}
              <span className="italic text-[#A58A61]">{data.hero?.subtitleHighlight || 'Exiles'}</span>
            </h2>
            <p className="text-xs text-white/70 mt-1">
              {data.meta?.dates} &middot; {data.meta?.venueShort}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/admin/website/homepage/hero"
              className="px-4 py-2 bg-[#A58A61] hover:bg-white text-[#171717] text-xs font-semibold rounded-md transition-colors"
            >
              Edit Hero
            </Link>
            <Link
              href="/admin/website/pages/previous-conferences"
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-md transition-colors"
            >
              Switch Edition
            </Link>
          </div>
        </div>
      )}

      {/* Real Database Metrics Grid */}
      {sectionId === 'overview' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {statsCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                href={card.href}
                className="bg-white border border-[#171717]/10 hover:border-[#A58A61] rounded-lg p-5 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-[#171717]/65">{card.label}</span>
                  <div className="w-8 h-8 rounded-md bg-[#F5F1E8] text-[#A58A61] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#171717]">
                  {card.value}
                </div>
                <div className="text-[11px] text-[#171717]/55 mt-1 flex items-center justify-between">
                  <span>{card.sub}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#A58A61] transition-opacity" />
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Recent Registration Activity & Enquiries */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Registrations Table */}
        <div className="xl:col-span-2 bg-white border border-[#171717]/10 rounded-lg overflow-hidden">
          <div className="px-5 py-4 border-b border-[#171717]/10 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#171717]">Recent Registration Activity</h3>
              <p className="text-xs text-[#171717]/55">Latest participant submissions from the database</p>
            </div>
            <Link
              href="/admin/registrations"
              className="text-xs font-semibold text-[#A58A61] hover:text-[#171717] transition-colors"
            >
              View All &rarr;
            </Link>
          </div>

          {recentRegistrations.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#171717]/50">
              No registrations recorded yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F8F7F4] border-b border-[#171717]/10 text-[#171717]/60 uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-4 font-semibold">Participant</th>
                    <th className="py-3 px-4 font-semibold">Church / City</th>
                    <th className="py-3 px-4 font-semibold">Package</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171717]/8">
                  {recentRegistrations.map((reg) => (
                    <tr key={reg.id} className="hover:bg-[#F5F1E8]/40 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[#171717]">
                          {reg.firstName} {reg.lastName}
                        </div>
                        <div className="text-[11px] text-[#171717]/50">{reg.email}</div>
                      </td>
                      <td className="py-3 px-4 text-[#171717]/75">
                        <div className="truncate max-w-[180px]">{reg.church || '—'}</div>
                        <div className="text-[11px] text-[#171717]/50">{reg.city}</div>
                      </td>
                      <td className="py-3 px-4 text-[#171717]/80">{reg.planTitle}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                            reg.paymentStatus === 'confirmed'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : reg.paymentStatus === 'pending'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-gray-100 text-gray-600 border border-gray-200'
                          }`}
                        >
                          {reg.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-[#171717]">
                        ₹{(Number(reg.amount) || 0).toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right Column: Recent Enquiries & Quick Links */}
        <div className="space-y-6">
          <div className="bg-white border border-[#171717]/10 rounded-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-[#171717]/10 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#171717]">Recent Enquiries</h3>
              <Link
                href="/admin/communication/messages"
                className="text-xs font-semibold text-[#A58A61] hover:text-[#171717]"
              >
                Inbox &rarr;
              </Link>
            </div>
            <div className="divide-y divide-[#171717]/8">
              {recentQueries.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#171717]/50">
                  No contact messages yet.
                </div>
              ) : (
                recentQueries.map((q) => (
                  <div key={q.id} className="p-4 text-xs">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-semibold text-[#171717]">{q.name}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase ${
                          q.status === 'pending'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {q.status}
                      </span>
                    </div>
                    <p className="text-[#171717]/65 line-clamp-2">{q.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {sectionId === 'overview' && (
            <div className="bg-white border border-[#171717]/10 rounded-lg p-5">
              <h3 className="text-sm font-semibold text-[#171717] mb-3">Quick Shortcuts</h3>
              <div className="grid grid-cols-2 gap-2">
                {quickLinks.slice(0, 6).map((ql) => (
                  <Link
                    key={ql.href}
                    href={ql.href}
                    className="px-3 py-2 text-xs font-medium bg-[#F8F7F4] hover:bg-[#F5F1E8] border border-[#171717]/10 hover:border-[#A58A61] rounded transition-colors truncate"
                  >
                    {ql.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
