import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export interface AnnouncementItem {
  id: string;
  title: string;
  content: string;
  badgeText?: string | null;
  actionUrl?: string | null;
  actionLabel?: string | null;
}

export default function AnnouncementBanner() {
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await fetch('/api/announcements');
        const json = await res.json();
        if (json.success && Array.isArray(json.announcements) && json.announcements.length > 0) {
          setAnnouncements(json.announcements);
        }
      } catch (e) {}
    };
    fetchAnnouncements();
  }, []);

  if (isDismissed || announcements.length === 0) return null;

  const active = announcements[0];
  const badge = active.badgeText || 'Notice';

  return (
    <div className="relative z-[100001] px-4 py-2.5 text-xs bg-[#171717] text-[#F5F1E8] border-b border-[#A58A61]/30">
      <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="font-semibold uppercase tracking-[0.16em] px-2 py-0.5 bg-[#A58A61] text-[#171717] text-[10px]">
            {badge}
          </span>
          <span className="font-semibold">{active.title}:</span>
          <span className="text-[#F5F1E8]/85">{active.content}</span>
          {active.actionUrl && (
            <a
              href={active.actionUrl}
              className="underline text-[#A58A61] font-semibold hover:text-white transition-colors ml-1"
            >
              {active.actionLabel || 'Learn More →'}
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          className="text-[#F5F1E8]/70 hover:text-white transition-colors p-1"
          title="Dismiss notice"
          aria-label="Dismiss notice"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
