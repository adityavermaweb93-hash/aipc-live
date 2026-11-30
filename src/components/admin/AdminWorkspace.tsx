import React, { useState, useRef, useMemo } from 'react';
import type { AdminPageProps } from '@/lib/adminPageProps';
import { findNavMatch } from '@/lib/adminNav';
import AdminShell from '@/components/admin/AdminShell';
import DashboardView from '@/components/admin/views/DashboardView';
import WebsiteEditors from '@/components/admin/views/WebsiteEditors';
import ConferenceEditors from '@/components/admin/views/ConferenceEditors';
import RegistrationsView from '@/components/admin/views/RegistrationsView';
import MediaView from '@/components/admin/views/MediaView';
import PartnersView from '@/components/admin/views/PartnersView';
import CommunicationView from '@/components/admin/views/CommunicationView';
import SystemSettingsView from '@/components/admin/views/SystemSettingsView';

const CONTENT_EDITOR_CATEGORIES = new Set([
  'website',
  'conference',
  'media',
  'partners',
  'communication',
  'settings',
]);

const NON_SAVEABLE_ITEMS = new Set([
  'previous-conferences',
  'contact-messages',
  'admin-users',
  'roles-permissions',
  'activity-logs',
  'media-library',
]);

export default function AdminWorkspace({
  initialData,
  initialRegistrations,
  initialQueries,
  currentUser,
  currentPath,
  accessDenied,
}: AdminPageProps) {
  const [savedSnapshot, setSavedSnapshot] = useState(initialData);
  const [data, setDataState] = useState(initialData);
  const [registrations, setRegistrations] = useState(initialRegistrations);
  const [queries, setQueries] = useState(initialQueries);

  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [uploadedMedia, setUploadedMedia] = useState<{ name: string; url: string; time: string }[]>([]);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadCallbackRef = useRef<((url: string) => void) | null>(null);

  const navMatch = useMemo(() => findNavMatch(currentPath), [currentPath]);
  const sectionId = navMatch.item.id;
  const categoryId = navMatch.category.id;

  const showSaveControls =
    CONTENT_EDITOR_CATEGORIES.has(categoryId) && !NON_SAVEABLE_ITEMS.has(sectionId);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const setData = (next: any) => {
    setDataState(next);
    setIsDirty(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/conference', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setSavedSnapshot(json.data || data);
        setDataState(json.data || data);
        setIsDirty(false);
        showToast('success', 'Changes saved and published to live website.');
      } else {
        showToast('error', json.error || 'Failed to save changes.');
      }
    } catch {
      showToast('error', 'Network error while saving.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setDataState(savedSnapshot);
    setIsDirty(false);
    showToast('success', 'Unsaved edits discarded.');
  };

  const triggerUpload = (fieldKey: string, cb: (url: string) => void) => {
    setUploadingField(fieldKey);
    uploadCallbackRef.current = cb;
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setUploadingField(null);
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ filename: file.name, data: reader.result }),
        });
        const json = await res.json();
        if (res.ok && json.success && json.url) {
          uploadCallbackRef.current?.(json.url);
          setUploadedMedia((prev) => [
            { name: file.name, url: json.url, time: new Date().toLocaleTimeString() },
            ...prev,
          ]);
          showToast('success', `Uploaded ${file.name}.`);
        } else {
          showToast('error', json.error || 'Upload failed.');
        }
      } catch {
        showToast('error', 'Network error during file upload.');
      } finally {
        setUploadingField(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <AdminShell
      currentUser={currentUser}
      currentPath={currentPath}
      accessDenied={accessDenied}
      isDirty={isDirty}
      isSaving={isSaving}
      showSaveControls={showSaveControls}
      previewHref={`/?t=${Date.now()}`}
      onSave={handleSave}
      onCancel={handleCancel}
      toast={toast}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {categoryId === 'dashboard' && (
        <DashboardView
          sectionId={sectionId}
          data={data}
          registrations={registrations}
          queries={queries}
        />
      )}

      {categoryId === 'website' && (
        <WebsiteEditors
          sectionId={sectionId}
          data={data}
          setData={setData}
          onUpload={triggerUpload}
          uploadingField={uploadingField}
          showToast={showToast}
          onSave={handleSave}
        />
      )}

      {categoryId === 'conference' && (
        <ConferenceEditors
          sectionId={sectionId}
          data={data}
          setData={setData}
          onUpload={triggerUpload}
          uploadingField={uploadingField}
        />
      )}

      {categoryId === 'registrations' && (
        <RegistrationsView
          sectionId={sectionId}
          registrations={registrations}
          setRegistrations={setRegistrations}
          showToast={showToast}
        />
      )}

      {categoryId === 'media' && (
        <MediaView
          sectionId={sectionId}
          data={data}
          setData={setData}
          onUpload={triggerUpload}
          uploadingField={uploadingField}
          uploadedMedia={uploadedMedia}
        />
      )}

      {categoryId === 'partners' && (
        <PartnersView
          data={data}
          setData={setData}
          onUpload={triggerUpload}
          uploadingField={uploadingField}
        />
      )}

      {categoryId === 'communication' && (
        <CommunicationView
          sectionId={sectionId}
          data={data}
          setData={setData}
          queries={queries}
          setQueries={setQueries}
          showToast={showToast}
        />
      )}

      {categoryId === 'settings' && (
        <SystemSettingsView
          sectionId={sectionId}
          data={data}
          setData={setData}
          onUpload={triggerUpload}
          uploadingField={uploadingField}
          showToast={showToast}
          onSave={handleSave}
        />
      )}
    </AdminShell>
  );
}
