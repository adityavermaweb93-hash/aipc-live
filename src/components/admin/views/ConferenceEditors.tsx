import React, { useState } from 'react';
import { Plus, Trash2, Upload } from 'lucide-react';

interface ConferenceEditorsProps {
  sectionId: string;
  data: any;
  setData: (next: any) => void;
  onUpload: (fieldKey: string, cb: (url: string) => void) => void;
  uploadingField: string | null;
}

export default function ConferenceEditors({
  sectionId,
  data,
  setData,
  onUpload,
  uploadingField,
}: ConferenceEditorsProps) {
  const [activeDay, setActiveDay] = useState('day1');

  // 1. CONFERENCE DETAILS
  if (sectionId === 'conference-details') {
    const meta = data.meta || {};
    const updateMeta = (patch: any) => setData({ ...data, meta: { ...meta, ...patch } });

    return (
      <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Conference Year
            </label>
            <input
              type="text"
              value={meta.year || ''}
              onChange={(e) => updateMeta({ year: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Display Dates
            </label>
            <input
              type="text"
              value={meta.dates || ''}
              onChange={(e) => updateMeta({ dates: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Countdown Target (ISO)
            </label>
            <input
              type="text"
              value={meta.targetDate || ''}
              onChange={(e) => updateMeta({ targetDate: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Venue (Short Display)
            </label>
            <input
              type="text"
              value={meta.venueShort || ''}
              onChange={(e) => updateMeta({ venueShort: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Target Audience (&quot;For&quot;)
            </label>
            <input
              type="text"
              value={meta.forText || ''}
              onChange={(e) => updateMeta({ forText: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
            English Language Disclaimer
          </label>
          <textarea
            rows={3}
            value={meta.englishDisclaimer || ''}
            onChange={(e) => updateMeta({ englishDisclaimer: e.target.value })}
            className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
          />
        </div>
      </div>
    );
  }

  // 2. SPEAKERS
  if (sectionId === 'speakers') {
    const speakers = data.speakers || {};
    const list: any[] = Array.isArray(speakers.list) ? speakers.list : [];
    const updateSpeakers = (patch: any) =>
      setData({ ...data, speakers: { ...speakers, ...patch } });

    const addSpeaker = () => {
      updateSpeakers({
        list: [
          ...list,
          { name: '', role: 'Pastor', church: '', sessionTitle: '', bio: '', image: '' },
        ],
      });
    };

    const updateSpeaker = (idx: number, patch: any) => {
      const next = [...list];
      next[idx] = { ...next[idx], ...patch };
      updateSpeakers({ list: next });
    };

    const removeSpeaker = (idx: number) => {
      updateSpeakers({ list: list.filter((_, i) => i !== idx) });
    };

    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-5">
          <h2 className="text-sm font-semibold text-[#171717] border-b border-[#171717]/10 pb-3">
            Pastoral Declaration &amp; Section Headings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Pre-Heading
              </label>
              <input
                type="text"
                value={speakers.preHeading || ''}
                onChange={(e) => updateSpeakers({ preHeading: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Italic Accent Heading
              </label>
              <input
                type="text"
                value={speakers.mainHeadingItalic || ''}
                onChange={(e) => updateSpeakers({ mainHeadingItalic: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Heading Continuation
              </label>
              <input
                type="text"
                value={speakers.mainHeadingRest || ''}
                onChange={(e) => updateSpeakers({ mainHeadingRest: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Pastoral Statement / Footnote
            </label>
            <textarea
              rows={4}
              value={speakers.footnote || ''}
              onChange={(e) => updateSpeakers({ footnote: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
        </div>

        <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#171717]/10 pb-3">
            <div>
              <h2 className="text-sm font-semibold text-[#171717]">Speaker Portrait Cards</h2>
              <p className="text-xs text-[#171717]/55">
                Optional speaker cards displayed above the pastoral statement.
              </p>
            </div>
            <button
              type="button"
              onClick={addSpeaker}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#171717] text-white rounded-md"
            >
              <Plus className="w-3.5 h-3.5" /> Add Speaker
            </button>
          </div>

          {list.length === 0 ? (
            <div className="p-6 text-center text-xs text-[#171717]/55 bg-[#F8F7F4] rounded-md">
              No individual speaker cards added yet. Only the pastoral statement will display on the public website.
            </div>
          ) : (
            <div className="space-y-4">
              {list.map((sp, idx) => (
                <div
                  key={idx}
                  className="p-4 border border-[#171717]/12 rounded-md bg-[#F8F7F4]/60 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#171717]">
                      Speaker #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeSpeaker(idx)}
                      className="text-red-600 hover:text-red-800 text-xs font-semibold inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={sp.name || ''}
                      onChange={(e) => updateSpeaker(idx, { name: e.target.value })}
                      className="px-3 py-2 text-xs bg-white border border-[#171717]/15 rounded-md"
                    />
                    <input
                      type="text"
                      placeholder="Role / Title"
                      value={sp.role || ''}
                      onChange={(e) => updateSpeaker(idx, { role: e.target.value })}
                      className="px-3 py-2 text-xs bg-white border border-[#171717]/15 rounded-md"
                    />
                    <input
                      type="text"
                      placeholder="Church / Ministry"
                      value={sp.church || ''}
                      onChange={(e) => updateSpeaker(idx, { church: e.target.value })}
                      className="px-3 py-2 text-xs bg-white border border-[#171717]/15 rounded-md"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Session Title / Topic"
                      value={sp.sessionTitle || ''}
                      onChange={(e) => updateSpeaker(idx, { sessionTitle: e.target.value })}
                      className="px-3 py-2 text-xs bg-white border border-[#171717]/15 rounded-md"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Portrait Image URL"
                        value={sp.image || ''}
                        onChange={(e) => updateSpeaker(idx, { image: e.target.value })}
                        className="flex-1 px-3 py-2 text-xs bg-white border border-[#171717]/15 rounded-md"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onUpload(`speaker_${idx}`, (url) => updateSpeaker(idx, { image: url }))
                        }
                        className="px-3 py-2 text-xs font-semibold bg-white border border-[#171717]/15 rounded-md inline-flex items-center gap-1"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{uploadingField === `speaker_${idx}` ? '...' : 'Upload'}</span>
                      </button>
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Short biography..."
                    value={sp.bio || ''}
                    onChange={(e) => updateSpeaker(idx, { bio: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-white border border-[#171717]/15 rounded-md"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 3. PROGRAMME / SCHEDULE & SESSIONS
  if (sectionId === 'schedule' || sectionId === 'sessions') {
    const schedule = data.schedule || { days: {} };
    const daysObj = schedule.days || {};
    const dayKeys = Object.keys(daysObj);
    const currentDay = daysObj[activeDay] || daysObj[dayKeys[0]];

    const updateDay = (dayKey: string, patch: any) => {
      setData({
        ...data,
        schedule: {
          ...schedule,
          days: { ...daysObj, [dayKey]: { ...daysObj[dayKey], ...patch } },
        },
      });
    };

    const addEvent = (dayKey: string) => {
      const evs = daysObj[dayKey]?.events || [];
      updateDay(dayKey, {
        events: [
          ...evs,
          { session: `Session ${evs.length + 1}`, title: 'New Session', type: 'session', time: '' },
        ],
      });
    };

    const updateEvent = (dayKey: string, idx: number, patch: any) => {
      const evs = [...(daysObj[dayKey]?.events || [])];
      evs[idx] = { ...evs[idx], ...patch };
      updateDay(dayKey, { events: evs });
    };

    const removeEvent = (dayKey: string, idx: number) => {
      const evs = (daysObj[dayKey]?.events || []).filter((_: any, i: number) => i !== idx);
      updateDay(dayKey, { events: evs });
    };

    if (sectionId === 'sessions') {
      return (
        <div className="bg-white border border-[#171717]/10 rounded-lg overflow-hidden">
          <div className="p-5 border-b border-[#171717]/10">
            <h2 className="text-sm font-semibold text-[#171717]">All Plenary &amp; Teaching Sessions</h2>
            <p className="text-xs text-[#171717]/55">Consolidated list across all conference days</p>
          </div>
          <div className="divide-y divide-[#171717]/10">
            {dayKeys.map((dk) => {
              const d = daysObj[dk];
              const sessionsOnly = (d?.events || [])
                .map((ev: any, origIdx: number) => ({ ...ev, origIdx }))
                .filter((ev: any) => ev.type === 'session');
              return (
                <div key={dk} className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#A58A61]">
                      {d.dayLabel} &mdash; {d.date}
                    </h3>
                    <button
                      type="button"
                      onClick={() => addEvent(dk)}
                      className="text-xs font-semibold text-[#171717] hover:text-[#A58A61]"
                    >
                      + Add Session
                    </button>
                  </div>
                  {sessionsOnly.map((ev: any) => (
                    <div key={ev.origIdx} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                      <input
                        type="text"
                        value={ev.session || ''}
                        onChange={(e) => updateEvent(dk, ev.origIdx, { session: e.target.value })}
                        placeholder="Session 01"
                        className="md:col-span-2 px-3 py-1.5 text-xs border border-[#171717]/15 rounded"
                      />
                      <input
                        type="text"
                        value={ev.time || ''}
                        onChange={(e) => updateEvent(dk, ev.origIdx, { time: e.target.value })}
                        placeholder="09:30 AM"
                        className="md:col-span-2 px-3 py-1.5 text-xs border border-[#171717]/15 rounded"
                      />
                      <input
                        type="text"
                        value={ev.title || ''}
                        onChange={(e) => updateEvent(dk, ev.origIdx, { title: e.target.value })}
                        placeholder="Session Title"
                        className="md:col-span-7 px-3 py-1.5 text-xs border border-[#171717]/15 rounded"
                      />
                      <button
                        type="button"
                        onClick={() => removeEvent(dk, ev.origIdx)}
                        className="md:col-span-1 text-red-600 hover:text-red-800 text-xs flex justify-end"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#171717]/10 rounded-lg p-5 flex flex-wrap gap-2">
          {dayKeys.map((dk) => (
            <button
              key={dk}
              type="button"
              onClick={() => setActiveDay(dk)}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                activeDay === dk
                  ? 'bg-[#171717] text-white'
                  : 'bg-[#F8F7F4] text-[#171717] border border-[#171717]/15'
              }`}
            >
              {daysObj[dk]?.dayLabel} ({daysObj[dk]?.date})
            </button>
          ))}
        </div>

        {currentDay && (
          <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#171717]/75 mb-1">Date</label>
                <input
                  type="text"
                  value={currentDay.date || ''}
                  onChange={(e) => updateDay(activeDay, { date: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-[#171717]/15 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#171717]/75 mb-1">Day Badge</label>
                <input
                  type="text"
                  value={currentDay.dayLabel || ''}
                  onChange={(e) => updateDay(activeDay, { dayLabel: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-[#171717]/15 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#171717]/75 mb-1">Day Title</label>
                <input
                  type="text"
                  value={currentDay.label || ''}
                  onChange={(e) => updateDay(activeDay, { label: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-[#171717]/15 rounded-md"
                />
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#171717]/60">
                  Day Events
                </h3>
                <button
                  type="button"
                  onClick={() => addEvent(activeDay)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#171717] text-white rounded-md"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Event
                </button>
              </div>

              {(currentDay.events || []).map((ev: any, idx: number) => (
                <div
                  key={idx}
                  className="p-3.5 bg-[#F8F7F4] border border-[#171717]/10 rounded-md grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
                >
                  <select
                    value={ev.type || 'session'}
                    onChange={(e) => updateEvent(activeDay, idx, { type: e.target.value })}
                    className="md:col-span-2 px-2.5 py-1.5 text-xs bg-white border border-[#171717]/15 rounded"
                  >
                    <option value="session">Session</option>
                    <option value="break">Break</option>
                    <option value="general">General</option>
                  </select>
                  <input
                    type="text"
                    value={ev.session || ''}
                    onChange={(e) => updateEvent(activeDay, idx, { session: e.target.value })}
                    placeholder="Session #"
                    className="md:col-span-2 px-2.5 py-1.5 text-xs bg-white border border-[#171717]/15 rounded"
                  />
                  <input
                    type="text"
                    value={ev.time || ''}
                    onChange={(e) => updateEvent(activeDay, idx, { time: e.target.value })}
                    placeholder="Timing"
                    className="md:col-span-2 px-2.5 py-1.5 text-xs bg-white border border-[#171717]/15 rounded"
                  />
                  <input
                    type="text"
                    value={ev.title || ''}
                    onChange={(e) => updateEvent(activeDay, idx, { title: e.target.value })}
                    placeholder="Title"
                    className="md:col-span-5 px-2.5 py-1.5 text-xs bg-white border border-[#171717]/15 rounded"
                  />
                  <button
                    type="button"
                    onClick={() => removeEvent(activeDay, idx)}
                    className="md:col-span-1 text-red-600 hover:text-red-800 flex justify-end"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // 4. VENUE
  if (sectionId === 'venue') {
    const venue = data.venue || { mainCard: {}, mapCard: {}, helpCard: {}, transport: [] };
    const updateVenue = (patch: any) => setData({ ...data, venue: { ...venue, ...patch } });

    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Venue Name
              </label>
              <input
                type="text"
                value={venue.mainCard?.name || ''}
                onChange={(e) =>
                  updateVenue({ mainCard: { ...venue.mainCard, name: e.target.value } })
                }
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                City &amp; State Subtitle
              </label>
              <input
                type="text"
                value={venue.mapCard?.subtitle || ''}
                onChange={(e) =>
                  updateVenue({ mapCard: { ...venue.mapCard, subtitle: e.target.value } })
                }
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Full Address
            </label>
            <textarea
              rows={2}
              value={venue.mainCard?.address || ''}
              onChange={(e) =>
                updateVenue({ mainCard: { ...venue.mainCard, address: e.target.value } })
              }
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Google Maps URL
              </label>
              <input
                type="text"
                value={venue.mapCard?.mapUrl || ''}
                onChange={(e) =>
                  updateVenue({ mapCard: { ...venue.mapCard, mapUrl: e.target.value } })
                }
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Venue Photo
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={venue.mainCard?.image || ''}
                  onChange={(e) =>
                    updateVenue({ mainCard: { ...venue.mainCard, image: e.target.value } })
                  }
                  className="flex-1 px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
                />
                <button
                  type="button"
                  onClick={() =>
                    onUpload('venue_img', (url) =>
                      updateVenue({ mainCard: { ...venue.mainCard, image: url } })
                    )
                  }
                  className="px-3.5 py-2 text-xs font-semibold bg-[#F5F1E8] border border-[#171717]/15 rounded-md"
                >
                  {uploadingField === 'venue_img' ? '...' : 'Upload'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 5. ACCOMMODATION & PRICING
  if (sectionId === 'accommodation' || sectionId === 'pricing') {
    const pricing = data.pricing || { cards: [] };
    const cards: any[] = pricing.cards || [];

    const updateCard = (idx: number, patch: any) => {
      const next = [...cards];
      next[idx] = { ...next[idx], ...patch };
      setData({ ...data, pricing: { ...pricing, cards: next } });
    };

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {cards.map((card, idx) => (
            <div
              key={card.id || idx}
              className="bg-white border border-[#171717]/10 rounded-lg p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#171717]/10 pb-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#A58A61]">
                  {card.id}
                </span>
                <label className="inline-flex items-center gap-1.5 text-xs font-medium">
                  <input
                    type="checkbox"
                    checked={!!card.featured}
                    onChange={(e) => updateCard(idx, { featured: e.target.checked })}
                  />
                  Featured
                </label>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#171717]/70 mb-1">
                  Package Title
                </label>
                <input
                  type="text"
                  value={card.title || ''}
                  onChange={(e) => updateCard(idx, { title: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs border border-[#171717]/15 rounded"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#171717]/70 mb-1">
                    Price (₹)
                  </label>
                  <input
                    type="text"
                    value={card.price || ''}
                    onChange={(e) => updateCard(idx, { price: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs border border-[#171717]/15 rounded"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#171717]/70 mb-1">
                    Guests / Room
                  </label>
                  <input
                    type="number"
                    value={card.guestCount || 2}
                    onChange={(e) => updateCard(idx, { guestCount: Number(e.target.value) })}
                    className="w-full px-3 py-1.5 text-xs border border-[#171717]/15 rounded"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#171717]/70 mb-1">
                  Occupancy Label
                </label>
                <input
                  type="text"
                  value={card.occupancy || ''}
                  onChange={(e) => updateCard(idx, { occupancy: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs border border-[#171717]/15 rounded"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#171717]/70 mb-1">
                  Badge Text (optional)
                </label>
                <input
                  type="text"
                  value={card.badge || ''}
                  onChange={(e) => updateCard(idx, { badge: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs border border-[#171717]/15 rounded"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#171717]/70 mb-1">
                  Included Facilities (one per line)
                </label>
                <textarea
                  rows={4}
                  value={(card.features || []).join('\n')}
                  onChange={(e) =>
                    updateCard(idx, {
                      features: e.target.value.split('\n').filter((l) => l.trim().length > 0),
                    })
                  }
                  className="w-full px-3 py-1.5 text-xs border border-[#171717]/15 rounded"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
