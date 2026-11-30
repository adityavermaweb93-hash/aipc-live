import React from 'react';
import { Upload } from 'lucide-react';
import GalleryTab from '@/components/admin/GalleryTab';
import MediaTab from '@/components/admin/MediaTab';

interface MediaViewProps {
  sectionId: string;
  data: any;
  setData: (next: any) => void;
  onUpload: (fieldKey: string, cb: (url: string) => void) => void;
  uploadingField: string | null;
  uploadedMedia: { name: string; url: string; time: string }[];
}

export default function MediaView({
  sectionId,
  data,
  setData,
  onUpload,
  uploadingField,
  uploadedMedia,
}: MediaViewProps) {
  if (sectionId === 'gallery') {
    return (
      <GalleryTab
        data={data}
        setData={setData}
        onUpload={onUpload}
        uploadingField={uploadingField}
      />
    );
  }

  if (sectionId === 'media-library') {
    return (
      <MediaTab
        onUpload={onUpload}
        uploadingField={uploadingField}
        uploadedMedia={uploadedMedia}
      />
    );
  }

  if (sectionId === 'hero-images') {
    const hero = data.hero || {};
    const slides: string[] = data.about?.slides || [];

    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#171717]">Hero Banner Image</h2>
            <button
              type="button"
              onClick={() =>
                onUpload('media_hero', (url) =>
                  setData({ ...data, hero: { ...hero, bgImage: url } })
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#171717] text-white rounded-md"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{uploadingField === 'media_hero' ? 'Uploading...' : 'Replace Hero Image'}</span>
            </button>
          </div>
          {hero.bgImage && (
            <img
              src={hero.bgImage}
              alt="Hero"
              className="w-full max-w-xl aspect-video object-cover rounded border border-[#171717]/10"
            />
          )}
        </div>

        <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-4">
          <h2 className="text-sm font-semibold text-[#171717]">About 4-Photo Frame Images</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {slides.map((src, idx) => (
              <div key={idx} className="space-y-2">
                <img
                  src={src}
                  alt={`About ${idx + 1}`}
                  className="w-full aspect-[4/3] object-cover rounded border border-[#171717]/10"
                />
                <button
                  type="button"
                  onClick={() =>
                    onUpload(`about_media_${idx}`, (url) => {
                      const next = [...slides];
                      next[idx] = url;
                      setData({ ...data, about: { ...data.about, slides: next } });
                    })
                  }
                  className="w-full py-1.5 text-xs font-medium bg-[#F8F7F4] hover:bg-[#F5F1E8] border border-[#171717]/15 rounded"
                >
                  Replace #{idx + 1}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (sectionId === 'speaker-photos') {
    const list: any[] = data.speakers?.list || [];
    return (
      <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-4">
        <h2 className="text-sm font-semibold text-[#171717]">Speaker Portraits</h2>
        {list.length === 0 ? (
          <p className="text-xs text-[#171717]/60">
            No individual speaker cards configured yet. Add speakers in Conference Management &rarr; Speakers.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {list.map((sp, idx) => (
              <div key={idx} className="border border-[#171717]/10 rounded-md p-3 space-y-2">
                {sp.image && (
                  <img
                    src={sp.image}
                    alt={sp.name}
                    className="w-full aspect-[4/5] object-cover rounded"
                  />
                )}
                <div className="text-xs font-semibold truncate">{sp.name || `Speaker ${idx + 1}`}</div>
                <button
                  type="button"
                  onClick={() =>
                    onUpload(`sp_photo_${idx}`, (url) => {
                      const next = [...list];
                      next[idx] = { ...next[idx], image: url };
                      setData({ ...data, speakers: { ...data.speakers, list: next } });
                    })
                  }
                  className="w-full py-1.5 text-xs font-medium bg-[#F8F7F4] border border-[#171717]/15 rounded"
                >
                  Upload Photo
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // partner-logos
  const partners: any[] = data.organisers?.partnersList || [];
  const org = data.organisers?.organiser;
  return (
    <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-6">
      {org && (
        <div className="flex items-center gap-4 pb-5 border-b border-[#171717]/10">
          <img src={org.logo} alt={org.name} className="w-16 h-16 object-contain border p-2 rounded" />
          <div>
            <div className="text-xs font-semibold text-[#171717]">{org.name} (Primary Organiser)</div>
            <button
              type="button"
              onClick={() =>
                onUpload('org_logo', (url) =>
                  setData({
                    ...data,
                    organisers: { ...data.organisers, organiser: { ...org, logo: url } },
                  })
                )
              }
              className="mt-1.5 px-3 py-1 text-xs font-medium bg-[#F5F1E8] border border-[#171717]/15 rounded"
            >
              Upload Logo
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {partners.map((p, idx) => (
          <div key={idx} className="border border-[#171717]/10 rounded-md p-4 flex items-center gap-4">
            <img src={p.logo} alt={p.name} className="w-14 h-14 object-contain border p-1.5 rounded" />
            <div className="min-w-0">
              <div className="text-xs font-semibold truncate">{p.name}</div>
              <button
                type="button"
                onClick={() =>
                  onUpload(`partner_logo_${idx}`, (url) => {
                    const next = [...partners];
                    next[idx] = { ...next[idx], logo: url };
                    setData({
                      ...data,
                      organisers: { ...data.organisers, partnersList: next },
                    });
                  })
                }
                className="mt-1.5 px-2.5 py-1 text-[11px] font-medium bg-[#F8F7F4] border border-[#171717]/15 rounded"
              >
                Replace Logo
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
