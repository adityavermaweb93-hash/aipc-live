import React, { useState } from 'react';
import { Shield, Check } from 'lucide-react';
import UsersTab from '@/components/admin/UsersTab';
import BrandingTab from '@/components/admin/BrandingTab';
import HeaderTab from '@/components/admin/HeaderTab';
import FooterTab from '@/components/admin/FooterTab';

interface SystemSettingsViewProps {
  sectionId: string;
  data: any;
  setData: (next: any) => void;
  onUpload: (fieldKey: string, cb: (url: string) => void) => void;
  uploadingField: string | null;
  showToast: (type: 'success' | 'error', message: string) => void;
  onSave: () => void;
}

const ROLES_MATRIX = [
  {
    role: 'Super Admin',
    key: 'SUPER_ADMIN',
    description: 'Complete access to all CMS modules, user management, payment settings, and audit logs.',
    permissions: ['Dashboard', 'Website Management', 'Conference Management', 'Registrations & Payments', 'Media Library', 'Partners & FAQs', 'System Settings & Users'],
  },
  {
    role: 'Editor',
    key: 'EDITOR',
    description: 'Website content management across homepage sections, speakers, schedule, FAQs, and media.',
    permissions: ['Dashboard (Read)', 'Website Management', 'Conference Management', 'Media Library', 'Partners & FAQs', 'Website Settings'],
  },
  {
    role: 'Registration Manager',
    key: 'REGISTRATION_MANAGER',
    description: 'Manage participant registrations, payment verification, CSV exports, and contact enquiries.',
    permissions: ['Dashboard (Read)', 'All Registrations', 'New Registrations', 'Payment Records & Pending', 'Export Participants', 'Contact Messages'],
  },
  {
    role: 'Media Manager',
    key: 'MEDIA_MANAGER',
    description: 'Upload and organise hero photography, gallery albums, speaker portraits, and partner logos.',
    permissions: ['Dashboard (Read)', 'Hero Images', 'Gallery', 'Speaker Photos', 'Partner Logos', 'Media Library'],
  },
  {
    role: 'Viewer',
    key: 'VIEWER',
    description: 'Read-only access to dashboard overview, registration statistics, and recent activity.',
    permissions: ['Dashboard Overview (Read-Only)', 'Recent Activity (Read-Only)', 'Quick Actions'],
  },
];

export default function SystemSettingsView({
  sectionId,
  data,
  setData,
  onUpload,
  uploadingField,
  showToast,
  onSave,
}: SystemSettingsViewProps) {
  const [websiteSubTab, setWebsiteSubTab] = useState<'branding' | 'header' | 'footer' | 'json'>('branding');
  const [jsonText, setJsonText] = useState(() => JSON.stringify(data, null, 2));

  if (sectionId === 'admin-users' || sectionId === 'activity-logs') {
    return <UsersTab showToast={showToast} />;
  }

  if (sectionId === 'roles-permissions') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ROLES_MATRIX.map((r) => (
          <div key={r.key} className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#A58A61]" />
                <h3 className="font-serif text-lg font-semibold text-[#171717]">{r.role}</h3>
              </div>
              <span className="text-[10px] font-mono bg-[#F5F1E8] text-[#171717] px-2 py-0.5 rounded">
                {r.key}
              </span>
            </div>
            <p className="text-xs text-[#171717]/70 leading-relaxed">{r.description}</p>
            <ul className="space-y-1.5 pt-2 border-t border-[#171717]/8">
              {r.permissions.map((perm) => (
                <li key={perm} className="flex items-center gap-2 text-xs text-[#171717]/80">
                  <Check className="w-3.5 h-3.5 text-[#A58A61]" />
                  <span>{perm}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }

  if (sectionId === 'payment-settings') {
    const pricing = data.pricing || {};
    return (
      <div className="bg-white border border-[#171717]/10 rounded-lg p-6 max-w-2xl space-y-5">
        <h2 className="text-sm font-semibold text-[#171717] border-b border-[#171717]/10 pb-3">
          Registration &amp; Payment Configuration
        </h2>
        <div>
          <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
            Priority / Early-Bird Notice
          </label>
          <input
            type="text"
            value={pricing.earlyBirdNote || ''}
            onChange={(e) =>
              setData({ ...data, pricing: { ...pricing, earlyBirdNote: e.target.value } })
            }
            className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
            Payment &amp; Eligibility Instructions
          </label>
          <textarea
            rows={4}
            value={pricing.registrationNote || ''}
            onChange={(e) =>
              setData({ ...data, pricing: { ...pricing, registrationNote: e.target.value } })
            }
            className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
          />
        </div>
      </div>
    );
  }

  // WEBSITE SETTINGS
  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#171717]/10 rounded-lg p-2 inline-flex flex-wrap gap-1.5">
        {(['branding', 'header', 'footer', 'json'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              if (t === 'json') setJsonText(JSON.stringify(data, null, 2));
              setWebsiteSubTab(t);
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-md capitalize transition-colors ${
              websiteSubTab === t
                ? 'bg-[#171717] text-white'
                : 'text-[#171717]/70 hover:bg-[#F5F1E8]'
            }`}
          >
            {t === 'json' ? 'Raw JSON Backup' : t}
          </button>
        ))}
      </div>

      {websiteSubTab === 'branding' && (
        <BrandingTab
          data={data}
          setData={setData}
          showToast={showToast}
          onSaveToBackend={onSave}
        />
      )}
      {websiteSubTab === 'header' && (
        <HeaderTab
          data={data}
          setData={setData}
          onUpload={onUpload}
          uploadingField={uploadingField}
        />
      )}
      {websiteSubTab === 'footer' && (
        <FooterTab
          data={data}
          setData={setData}
          onUpload={onUpload}
          uploadingField={uploadingField}
        />
      )}
      {websiteSubTab === 'json' && (
        <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-4">
          <textarea
            rows={20}
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            className="w-full bg-[#171717] text-[#F5F1E8] p-4 text-xs font-mono rounded-md"
          />
          <button
            type="button"
            onClick={() => {
              try {
                const parsed = JSON.parse(jsonText);
                setData(parsed);
                showToast('success', 'Applied JSON configuration. Click Save Changes to publish.');
              } catch {
                showToast('error', 'Invalid JSON format.');
              }
            }}
            className="px-4 py-2 text-xs font-semibold bg-[#171717] text-white rounded-md"
          >
            Apply JSON to Draft
          </button>
        </div>
      )}
    </div>
  );
}
