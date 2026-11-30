import React from 'react';
import OrganisersTab from '@/components/admin/OrganisersTab';

interface PartnersViewProps {
  data: any;
  setData: (next: any) => void;
  onUpload: (fieldKey: string, cb: (url: string) => void) => void;
  uploadingField: string | null;
}

export default function PartnersView({
  data,
  setData,
  onUpload,
  uploadingField,
}: PartnersViewProps) {
  return (
    <OrganisersTab
      data={data}
      setData={setData}
      onUpload={onUpload}
      uploadingField={uploadingField}
    />
  );
}
