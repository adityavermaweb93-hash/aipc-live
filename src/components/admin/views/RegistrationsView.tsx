import React, { useState } from 'react';
import { Search, Download, Plus, Trash2, Eye, CheckCircle2, X } from 'lucide-react';
import type { RegistrationRecord } from '@/lib/registrationsStore';

interface RegistrationsViewProps {
  sectionId: string;
  registrations: RegistrationRecord[];
  setRegistrations: React.Dispatch<React.SetStateAction<RegistrationRecord[]>>;
  showToast: (type: 'success' | 'error', message: string) => void;
}

export default function RegistrationsView({
  sectionId,
  registrations,
  setRegistrations,
  showToast,
}: RegistrationsViewProps) {
  const [search, setSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState(
    sectionId === 'pending-payments'
      ? 'pending'
      : sectionId === 'payment-records'
      ? 'confirmed'
      : 'all'
  );
  const [selectedReg, setSelectedReg] = useState<RegistrationRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<RegistrationRecord | null>(null);

  const [newForm, setNewForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    church: '',
    city: '',
    state: '',
    planId: 'triple',
    paymentStatus: 'confirmed' as 'confirmed' | 'pending',
    paymentReference: '',
  });
  const [isCreating, setIsCreating] = useState(false);

  const filtered = registrations.filter((r) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      r.firstName.toLowerCase().includes(q) ||
      r.lastName.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.phone.includes(q) ||
      r.church.toLowerCase().includes(q) ||
      r.city.toLowerCase().includes(q) ||
      r.id.toLowerCase().includes(q);
    const matchesPlan = planFilter === 'all' || r.planId === planFilter;
    const matchesStatus = statusFilter === 'all' || r.paymentStatus === statusFilter;
    return matchesSearch && matchesPlan && matchesStatus;
  });

  const handleStatusChange = async (id: string, paymentStatus: string) => {
    try {
      const res = await fetch('/api/registrations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, updates: { paymentStatus } }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setRegistrations((prev) =>
          prev.map((r) => (r.id === id ? { ...r, paymentStatus: paymentStatus as any } : r))
        );
        showToast('success', `Updated status to ${paymentStatus}.`);
      } else {
        showToast('error', json.error || 'Failed to update status.');
      }
    } catch {
      showToast('error', 'Network error updating registration.');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await fetch(`/api/registrations?id=${encodeURIComponent(deleteTarget.id)}`, {
        method: 'DELETE',
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setRegistrations((prev) => prev.filter((r) => r.id !== deleteTarget.id));
        showToast('success', 'Registration deleted.');
      } else {
        showToast('error', json.error || 'Delete failed.');
      }
    } catch {
      showToast('error', 'Network error deleting registration.');
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    try {
      const planMap: Record<string, { title: string; amount: number }> = {
        quadruple: { title: 'Quadruple Sharing', amount: 4499 },
        triple: { title: 'Triple Sharing', amount: 5999 },
        double: { title: 'Double Sharing', amount: 7999 },
      };
      const chosen = planMap[newForm.planId] || planMap.triple;

      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newForm,
          planTitle: chosen.title,
          amount: chosen.amount,
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setRegistrations((prev) => [json.registration, ...prev]);
        showToast('success', 'Participant registered successfully.');
        setNewForm({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          church: '',
          city: '',
          state: '',
          planId: 'triple',
          paymentStatus: 'confirmed',
          paymentReference: '',
        });
      } else {
        showToast('error', json.error || 'Failed to create registration.');
      }
    } catch {
      showToast('error', 'Network error creating registration.');
    } finally {
      setIsCreating(false);
    }
  };

  const exportCsv = () => {
    const headers = [
      'ID',
      'First Name',
      'Last Name',
      'Email',
      'Phone',
      'Church',
      'City',
      'State',
      'Package',
      'Amount',
      'Payment Status',
      'Reference',
      'Date',
    ];
    const rows = filtered.map((r) => [
      r.id,
      r.firstName,
      r.lastName,
      r.email,
      r.phone,
      r.church,
      r.city,
      r.state,
      r.planTitle,
      r.amount,
      r.paymentStatus,
      r.paymentReference || '',
      r.createdAt,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aipc-participants-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('success', `Exported ${filtered.length} participant records.`);
  };

  // NEW REGISTRATION FORM VIEW
  if (sectionId === 'new-registrations') {
    return (
      <div className="bg-white border border-[#171717]/10 rounded-lg p-6 max-w-3xl">
        <form onSubmit={handleCreate} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                First Name *
              </label>
              <input
                type="text"
                required
                value={newForm.firstName}
                onChange={(e) => setNewForm({ ...newForm, firstName: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                Last Name
              </label>
              <input
                type="text"
                value={newForm.lastName}
                onChange={(e) => setNewForm({ ...newForm, lastName: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                Email *
              </label>
              <input
                type="email"
                required
                value={newForm.email}
                onChange={(e) => setNewForm({ ...newForm, email: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                Phone *
              </label>
              <input
                type="tel"
                required
                value={newForm.phone}
                onChange={(e) => setNewForm({ ...newForm, phone: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                Church / Ministry
              </label>
              <input
                type="text"
                value={newForm.church}
                onChange={(e) => setNewForm({ ...newForm, church: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                City
              </label>
              <input
                type="text"
                value={newForm.city}
                onChange={(e) => setNewForm({ ...newForm, city: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                Accommodation Package
              </label>
              <select
                value={newForm.planId}
                onChange={(e) => setNewForm({ ...newForm, planId: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md bg-white"
              >
                <option value="quadruple">Quadruple Sharing (₹4,499)</option>
                <option value="triple">Triple Sharing (₹5,999)</option>
                <option value="double">Double Sharing (₹7,999)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
                Payment Status
              </label>
              <select
                value={newForm.paymentStatus}
                onChange={(e) =>
                  setNewForm({ ...newForm, paymentStatus: e.target.value as any })
                }
                className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md bg-white"
              >
                <option value="confirmed">Confirmed</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1">
              Payment Reference / Note
            </label>
            <input
              type="text"
              value={newForm.paymentReference}
              onChange={(e) => setNewForm({ ...newForm, paymentReference: e.target.value })}
              placeholder="Transaction ID or receipt note"
              className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>

          <button
            type="submit"
            disabled={isCreating}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171717] hover:bg-[#A58A61] text-white hover:text-[#171717] text-xs font-semibold uppercase tracking-wider rounded-md transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>{isCreating ? 'Registering...' : 'Register Participant'}</span>
          </button>
        </form>
      </div>
    );
  }

  // EXPORT VIEW
  if (sectionId === 'export-participants') {
    return (
      <div className="bg-white border border-[#171717]/10 rounded-lg p-6 max-w-2xl space-y-5">
        <p className="text-sm text-[#171717]/75">
          Export all <strong>{filtered.length}</strong> matching participant records as a UTF-8 CSV spreadsheet compatible with Microsoft Excel and Google Sheets.
        </p>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171717] hover:bg-[#A58A61] text-white hover:text-[#171717] text-xs font-semibold uppercase tracking-wider rounded-md transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Download CSV ({filtered.length} Records)</span>
        </button>
      </div>
    );
  }

  // TABLE VIEW (All Registrations / Participant Details / Payment Records / Pending Payments)
  return (
    <div className="space-y-4">
      {/* Filter Toolbar */}
      <div className="bg-white border border-[#171717]/10 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-[#171717]/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone, church..."
              className="w-full pl-9 pr-3 py-2 text-xs border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
            />
          </div>

          <select
            value={planFilter}
            onChange={(e) => setPlanFilter(e.target.value)}
            className="px-3 py-2 text-xs border border-[#171717]/15 rounded-md bg-white"
          >
            <option value="all">All Packages</option>
            <option value="quadruple">Quadruple Sharing</option>
            <option value="triple">Triple Sharing</option>
            <option value="double">Double Sharing</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs border border-[#171717]/15 rounded-md bg-white"
          >
            <option value="all">All Statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
            <option value="refunded">Refunded</option>
          </select>
        </div>

        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#F5F1E8] hover:bg-[#A58A61] text-[#171717] border border-[#171717]/15 rounded-md transition-colors"
        >
          <Download className="w-3.5 h-3.5" /> Export CSV
        </button>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-[#171717]/10 rounded-lg overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-xs text-[#171717]/55">
            No registrations match your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8F7F4] border-b border-[#171717]/10 text-[#171717]/60 uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-4 font-semibold">Participant</th>
                  <th className="py-3 px-4 font-semibold">Contact</th>
                  <th className="py-3 px-4 font-semibold">Church &amp; City</th>
                  <th className="py-3 px-4 font-semibold">Package</th>
                  <th className="py-3 px-4 font-semibold">Payment</th>
                  <th className="py-3 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717]/8">
                {filtered.map((reg) => (
                  <tr key={reg.id} className="hover:bg-[#F5F1E8]/35 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-[#171717]">
                        {reg.firstName} {reg.lastName}
                      </div>
                      <div className="text-[10px] font-mono text-[#171717]/45">{reg.id}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div>{reg.email}</div>
                      <div className="text-[11px] text-[#171717]/55">{reg.phone}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="truncate max-w-[180px]">{reg.church || '—'}</div>
                      <div className="text-[11px] text-[#171717]/55">
                        {[reg.city, reg.state].filter(Boolean).join(', ')}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium">{reg.planTitle}</div>
                      <div className="text-[11px] text-[#171717]/60">
                        ₹{(Number(reg.amount) || 0).toLocaleString('en-IN')}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={reg.paymentStatus}
                        onChange={(e) => handleStatusChange(reg.id, e.target.value)}
                        className={`px-2 py-1 rounded text-[11px] font-semibold border ${
                          reg.paymentStatus === 'confirmed'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : reg.paymentStatus === 'pending'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-gray-100 text-gray-600 border-gray-200'
                        }`}
                      >
                        <option value="confirmed">Confirmed</option>
                        <option value="pending">Pending</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="refunded">Refunded</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedReg(reg)}
                        className="p-1.5 text-[#171717]/60 hover:text-[#A58A61]"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {reg.paymentStatus === 'pending' && (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(reg.id, 'confirmed')}
                          className="p-1.5 text-emerald-600 hover:text-emerald-800"
                          title="Confirm Payment"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(reg)}
                        className="p-1.5 text-red-500 hover:text-red-700"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Attendee Detail Modal */}
      {selectedReg && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#171717]/15 rounded-lg max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#171717]/10 pb-3">
              <div>
                <h3 className="font-serif text-lg font-semibold">
                  {selectedReg.firstName} {selectedReg.lastName}
                </h3>
                <p className="text-xs font-mono text-[#171717]/50">{selectedReg.id}</p>
              </div>
              <button type="button" onClick={() => setSelectedReg(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div><span className="text-[#171717]/50 block">Email</span>{selectedReg.email}</div>
              <div><span className="text-[#171717]/50 block">Phone</span>{selectedReg.phone}</div>
              <div><span className="text-[#171717]/50 block">Church</span>{selectedReg.church || '—'}</div>
              <div><span className="text-[#171717]/50 block">Designation</span>{selectedReg.designation || '—'}</div>
              <div><span className="text-[#171717]/50 block">Location</span>{[selectedReg.city, selectedReg.state].filter(Boolean).join(', ') || '—'}</div>
              <div><span className="text-[#171717]/50 block">Package</span>{selectedReg.planTitle} (₹{selectedReg.amount})</div>
            </div>
            {selectedReg.notes && (
              <div className="text-xs bg-[#F8F7F4] p-3 rounded border border-[#171717]/10">
                <span className="text-[#171717]/50 block mb-1">Notes</span>
                {selectedReg.notes}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Destructive Action Confirmation Dialog */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#171717]/15 rounded-lg max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <h3 className="font-serif text-lg font-semibold text-[#171717]">
              Confirm Deletion
            </h3>
            <p className="text-xs text-[#171717]/75 leading-relaxed">
              Are you sure you want to permanently remove the registration for{' '}
              <strong>
                {deleteTarget.firstName} {deleteTarget.lastName}
              </strong>
              ? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-xs font-medium border border-[#171717]/15 rounded-md"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2 text-xs font-semibold bg-red-600 text-white rounded-md"
              >
                Delete Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
