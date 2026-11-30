import React, { useState } from 'react';
import { Search, Trash2, MessageSquare, CheckCircle2, X } from 'lucide-react';
import FaqTab from '@/components/admin/FaqTab';
import type { ContactQueryRecord } from '@/lib/queriesStore';

interface CommunicationViewProps {
  sectionId: string;
  data: any;
  setData: (next: any) => void;
  queries: ContactQueryRecord[];
  setQueries: React.Dispatch<React.SetStateAction<ContactQueryRecord[]>>;
  showToast: (type: 'success' | 'error', message: string) => void;
}

export default function CommunicationView({
  sectionId,
  data,
  setData,
  queries,
  setQueries,
  showToast,
}: CommunicationViewProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedQuery, setSelectedQuery] = useState<ContactQueryRecord | null>(null);
  const [replyNotes, setReplyNotes] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<ContactQueryRecord | null>(null);

  if (sectionId === 'faqs') {
    return <FaqTab data={data} setData={setData} />;
  }

  if (sectionId === 'email-notifications') {
    const contact = data.contact || {};
    return (
      <div className="bg-white border border-[#171717]/10 rounded-lg p-6 max-w-2xl space-y-5">
        <h2 className="text-sm font-semibold text-[#171717] border-b border-[#171717]/10 pb-3">
          Secretariat Email &amp; Notification Settings
        </h2>
        <div>
          <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
            Primary Secretariat Email
          </label>
          <input
            type="email"
            value={contact.email || ''}
            onChange={(e) => setData({ ...data, contact: { ...contact, email: e.target.value } })}
            className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
            Form Endpoint / Backup Action URL
          </label>
          <input
            type="text"
            value={contact.formAction || ''}
            onChange={(e) =>
              setData({ ...data, contact: { ...contact, formAction: e.target.value } })
            }
            className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
            WhatsApp Support Link
          </label>
          <input
            type="text"
            value={contact.whatsappUrl || ''}
            onChange={(e) =>
              setData({ ...data, contact: { ...contact, whatsappUrl: e.target.value } })
            }
            className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
          />
        </div>
      </div>
    );
  }

  // CONTACT MESSAGES INBOX
  const filtered = queries.filter((q) => {
    const term = search.toLowerCase();
    const matchesSearch =
      !term ||
      q.name.toLowerCase().includes(term) ||
      q.email.toLowerCase().includes(term) ||
      q.message.toLowerCase().includes(term) ||
      q.phone.includes(term);
    const matchesStatus = statusFilter === 'all' || q.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSaveReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedQuery) return;
    try {
      const res = await fetch('/api/queries', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedQuery.id,
          updates: { status: 'replied', replyNotes },
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setQueries((prev) =>
          prev.map((q) => (q.id === selectedQuery.id ? { ...q, status: 'replied', replyNotes } : q))
        );
        showToast('success', 'Enquiry marked as replied.');
        setSelectedQuery(null);
      } else {
        showToast('error', json.error || 'Failed to update enquiry.');
      }
    } catch {
      showToast('error', 'Network error updating enquiry.');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await fetch(`/api/queries?id=${encodeURIComponent(deleteTarget.id)}`, {
        method: 'DELETE',
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setQueries((prev) => prev.filter((q) => q.id !== deleteTarget.id));
        showToast('success', 'Message deleted.');
      } else {
        showToast('error', json.error || 'Delete failed.');
      }
    } catch {
      showToast('error', 'Network error deleting message.');
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#171717]/10 rounded-lg p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="w-4 h-4 text-[#171717]/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search messages..."
            className="w-full pl-9 pr-3 py-2 text-xs border border-[#171717]/15 rounded-md"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-xs border border-[#171717]/15 rounded-md bg-white"
        >
          <option value="all">All Messages</option>
          <option value="pending">Pending</option>
          <option value="replied">Replied</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#171717]/10 rounded-lg p-10 text-center text-xs text-[#171717]/55">
            No contact messages found.
          </div>
        ) : (
          filtered.map((q) => (
            <div
              key={q.id}
              className="bg-white border border-[#171717]/10 rounded-lg p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-[#171717]">{q.name}</span>
                  <span className="text-xs text-[#171717]/55">{q.email}</span>
                  {q.phone && <span className="text-xs text-[#171717]/55">&middot; {q.phone}</span>}
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                      q.status === 'pending'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    {q.status}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#171717]/80 leading-relaxed">{q.message}</p>
                {q.replyNotes && (
                  <p className="text-xs text-[#A58A61] bg-[#F5F1E8] px-3 py-1.5 rounded">
                    <strong>Note:</strong> {q.replyNotes}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedQuery(q);
                    setReplyNotes(q.replyNotes || '');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#171717] text-white rounded-md"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Reply / Note
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(q)}
                  className="p-2 text-red-500 hover:text-red-700 border border-[#171717]/10 rounded-md"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Reply Modal */}
      {selectedQuery && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveReply}
            className="bg-white border border-[#171717]/15 rounded-lg max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#171717]/10 pb-3">
              <h3 className="font-serif text-lg font-semibold">Reply Note &mdash; {selectedQuery.name}</h3>
              <button type="button" onClick={() => setSelectedQuery(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <textarea
              rows={4}
              value={replyNotes}
              onChange={(e) => setReplyNotes(e.target.value)}
              placeholder="Record internal reply summary or follow-up notes..."
              className="w-full px-3 py-2 text-xs border border-[#171717]/15 rounded-md"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedQuery(null)}
                className="px-4 py-2 text-xs border border-[#171717]/15 rounded-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#171717] text-white rounded-md"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Mark Replied
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#171717]/15 rounded-lg max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <h3 className="font-serif text-lg font-semibold">Delete Message?</h3>
            <p className="text-xs text-[#171717]/75">
              Remove message from <strong>{deleteTarget.name}</strong>? This cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-xs border border-[#171717]/15 rounded-md"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2 text-xs font-semibold bg-red-600 text-white rounded-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
