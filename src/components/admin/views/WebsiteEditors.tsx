import React, { useState } from 'react';
import { Upload, Plus, Trash2 } from 'lucide-react';
import AboutTab from '@/components/admin/AboutTab';
import BuilderTab from '@/components/admin/BuilderTab';
import AnnouncementsTab from '@/components/admin/AnnouncementsTab';
import EditionsTab from '@/components/admin/EditionsTab';

interface WebsiteEditorsProps {
  sectionId: string;
  data: any;
  setData: (next: any) => void;
  onUpload: (fieldKey: string, cb: (url: string) => void) => void;
  uploadingField: string | null;
  showToast: (type: 'success' | 'error', message: string) => void;
  onSave: () => void;
}

export default function WebsiteEditors({
  sectionId,
  data,
  setData,
  onUpload,
  uploadingField,
  showToast,
  onSave,
}: WebsiteEditorsProps) {
  const [newYearInput, setNewYearInput] = useState('');
  const [activeBookYear, setActiveBookYear] = useState<string>(
    data.books?.years?.[0] || '2026'
  );
  const [newBookUrl, setNewBookUrl] = useState('');

  // 1. HERO SECTION EDITOR
  if (sectionId === 'hero') {
    const hero = data.hero || {};
    const meta = data.meta || {};

    const updateHero = (patch: any) => setData({ ...data, hero: { ...hero, ...patch } });
    const updateMeta = (patch: any) => setData({ ...data, meta: { ...meta, ...patch } });

    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-5">
          <h2 className="text-sm font-semibold text-[#171717] border-b border-[#171717]/10 pb-3">
            Hero Typography &amp; Headlines
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Pre-Title / Organiser Kicker
              </label>
              <input
                type="text"
                value={hero.preTitle || ''}
                onChange={(e) => updateHero({ preTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Main Heading / Brand Acronym
              </label>
              <input
                type="text"
                value={hero.mainHeading1 || ''}
                onChange={(e) => updateHero({ mainHeading1: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Focal Theme Heading (e.g. EXILES)
              </label>
              <input
                type="text"
                value={hero.subtitleHighlight || ''}
                onChange={(e) => updateHero({ subtitleHighlight: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Subtitle (e.g. Expositions in 1 Peter)
              </label>
              <input
                type="text"
                value={hero.description || ''}
                onChange={(e) => updateHero({ description: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Tagline / Description
            </label>
            <input
              type="text"
              value={hero.tagline || ''}
              onChange={(e) => updateHero({ tagline: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
            />
          </div>
        </div>

        <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-5">
          <h2 className="text-sm font-semibold text-[#171717] border-b border-[#171717]/10 pb-3">
            Date, Location &amp; Background Image
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Conference Year
              </label>
              <input
                type="text"
                value={meta.year || ''}
                onChange={(e) => updateMeta({ year: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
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
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Location (Short)
              </label>
              <input
                type="text"
                value={meta.venueShort || ''}
                onChange={(e) => updateMeta({ venueShort: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Background Image URL
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={hero.bgImage || ''}
                  onChange={(e) => updateHero({ bgImage: e.target.value })}
                  className="flex-1 px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
                />
                <button
                  type="button"
                  onClick={() => onUpload('hero_bg', (url) => updateHero({ bgImage: url }))}
                  disabled={uploadingField === 'hero_bg'}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#F5F1E8] hover:bg-[#A58A61] text-[#171717] border border-[#171717]/15 rounded-md transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploadingField === 'hero_bg' ? 'Uploading...' : 'Upload'}</span>
                </button>
              </div>
              <label className="block text-xs font-semibold text-[#171717]/75 mt-4 mb-1.5">
                Overlay Opacity ({hero.overlayOpacity ?? 70}%)
              </label>
              <input
                type="range"
                min={30}
                max={95}
                value={hero.overlayOpacity ?? 70}
                onChange={(e) => updateHero({ overlayOpacity: Number(e.target.value) })}
                className="w-full accent-[#A58A61]"
              />
            </div>

            {hero.bgImage && (
              <div className="aspect-video rounded-md overflow-hidden border border-[#171717]/15 bg-[#171717]">
                <img
                  src={hero.bgImage}
                  alt="Hero Background Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>

        <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-5">
          <h2 className="text-sm font-semibold text-[#171717] border-b border-[#171717]/10 pb-3">
            Hero Action Buttons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Primary Button Text
              </label>
              <input
                type="text"
                value={hero.registerBtnText || ''}
                onChange={(e) => updateHero({ registerBtnText: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Primary Button URL
              </label>
              <input
                type="text"
                value={hero.registerBtnUrl || ''}
                onChange={(e) => updateHero({ registerBtnUrl: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Secondary Button Text
              </label>
              <input
                type="text"
                value={hero.learnMoreBtnText || ''}
                onChange={(e) => updateHero({ learnMoreBtnText: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
                Secondary Button URL
              </label>
              <input
                type="text"
                value={hero.learnMoreBtnUrl || ''}
                onChange={(e) => updateHero({ learnMoreBtnUrl: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md focus:outline-none focus:border-[#A58A61]"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. ABOUT AIPC / ABOUT PAGE
  if (sectionId === 'about-aipc' || sectionId === 'about-page') {
    return (
      <AboutTab
        data={data}
        setData={setData}
        onUpload={onUpload}
        uploadingField={uploadingField}
      />
    );
  }

  // 3. CONFERENCE THEME
  if (sectionId === 'conference-theme') {
    const theme = data.theme || {};
    const updateTheme = (patch: any) => setData({ ...data, theme: { ...theme, ...patch } });

    return (
      <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Pre-Title
            </label>
            <input
              type="text"
              value={theme.preTitle || ''}
              onChange={(e) => updateTheme({ preTitle: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Main Theme Title (e.g. EXILES)
            </label>
            <input
              type="text"
              value={theme.mainHeadingSpan || ''}
              onChange={(e) => updateTheme({ mainHeadingSpan: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Theme Subtitle
            </label>
            <input
              type="text"
              value={theme.subtitle || ''}
              onChange={(e) => updateTheme({ subtitle: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Scripture Reference
            </label>
            <input
              type="text"
              value={theme.quoteRef || ''}
              onChange={(e) => updateTheme({ quoteRef: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
            Bible Verse Text
          </label>
          <textarea
            rows={3}
            value={theme.quoteText || ''}
            onChange={(e) => updateTheme({ quoteText: e.target.value })}
            className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
            Exposition Paragraph 1
          </label>
          <textarea
            rows={4}
            value={theme.p1 || ''}
            onChange={(e) => updateTheme({ p1: e.target.value })}
            className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
            Exposition Paragraph 2
          </label>
          <textarea
            rows={4}
            value={theme.p2 || ''}
            onChange={(e) => updateTheme({ p2: e.target.value })}
            className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
            Theme Tags (comma-separated)
          </label>
          <input
            type="text"
            value={(theme.tags || []).join(', ')}
            onChange={(e) =>
              updateTheme({
                tags: e.target.value
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
            className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
          />
        </div>
      </div>
    );
  }

  // 4. HIGHLIGHTS (Homepage Builder + Complimentary Books)
  if (sectionId === 'highlights') {
    const books = data.books || { years: [], booksData: {} };
    const years: string[] = books.years || [];
    const currentBooks = books.booksData?.[activeBookYear] || [];

    const addYear = () => {
      const yr = newYearInput.trim();
      if (!yr || years.includes(yr)) return;
      setData({
        ...data,
        books: {
          ...books,
          years: [yr, ...years],
          booksData: { ...books.booksData, [yr]: [] },
        },
      });
      setActiveBookYear(yr);
      setNewYearInput('');
    };

    const deleteYear = (yr: string) => {
      const nextYears = years.filter((y) => y !== yr);
      const nextBooksData = { ...(books.booksData || {}) };
      delete nextBooksData[yr];
      setData({ ...data, books: { ...books, years: nextYears, booksData: nextBooksData } });
      if (activeBookYear === yr) setActiveBookYear(nextYears[0] || '');
    };

    const addBook = (url: string) => {
      if (!url || !activeBookYear) return;
      setData({
        ...data,
        books: {
          ...books,
          booksData: {
            ...books.booksData,
            [activeBookYear]: [...currentBooks, { img: url }],
          },
        },
      });
      setNewBookUrl('');
    };

    const removeBook = (idx: number) => {
      setData({
        ...data,
        books: {
          ...books,
          booksData: {
            ...books.booksData,
            [activeBookYear]: currentBooks.filter((_: any, i: number) => i !== idx),
          },
        },
      });
    };

    return (
      <div className="space-y-6">
        <BuilderTab showToast={showToast} onSelectLegacyTab={() => {}} />

        <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171717]/10 pb-3">
            <h2 className="text-sm font-semibold text-[#171717]">
              Complimentary Heritage Books
            </h2>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newYearInput}
                onChange={(e) => setNewYearInput(e.target.value)}
                placeholder="Add Year (e.g. 2029)"
                className="px-3 py-1.5 text-xs border border-[#171717]/15 rounded-md w-36"
              />
              <button
                type="button"
                onClick={addYear}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#171717] text-white rounded-md"
              >
                <Plus className="w-3.5 h-3.5" /> Add Year
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {years.map((yr) => (
              <div
                key={yr}
                className={`inline-flex items-center rounded-md border text-xs font-semibold ${
                  activeBookYear === yr
                    ? 'bg-[#171717] text-white border-[#171717]'
                    : 'bg-[#F8F7F4] text-[#171717] border-[#171717]/15'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveBookYear(yr)}
                  className="px-3 py-1.5"
                >
                  {yr}
                </button>
                <button
                  type="button"
                  onClick={() => deleteYear(yr)}
                  className="pr-2.5 pl-1 opacity-60 hover:opacity-100 hover:text-red-400"
                  title={`Delete ${yr}`}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>

          {activeBookYear && (
            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newBookUrl}
                  onChange={(e) => setNewBookUrl(e.target.value)}
                  placeholder="Book cover image URL..."
                  className="flex-1 px-3 py-2 text-xs border border-[#171717]/15 rounded-md"
                />
                <button
                  type="button"
                  onClick={() => addBook(newBookUrl)}
                  className="px-4 py-2 text-xs font-semibold bg-[#171717] text-white rounded-md"
                >
                  Add Cover
                </button>
                <button
                  type="button"
                  onClick={() => onUpload('book_cover', (url) => addBook(url))}
                  className="px-4 py-2 text-xs font-semibold bg-[#F5F1E8] border border-[#171717]/15 rounded-md"
                >
                  Upload Cover
                </button>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-3">
                {currentBooks.map((bk: any, idx: number) => (
                  <div
                    key={idx}
                    className="relative group border border-[#171717]/10 rounded overflow-hidden"
                  >
                    <img src={bk.img} alt="Book" className="w-full aspect-[2/3] object-cover" />
                    <button
                      type="button"
                      onClick={() => removeBook(idx)}
                      className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove book"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 5. REGISTRATION BANNER & ANNOUNCEMENTS
  if (sectionId === 'registration-banner') {
    const pricing = data.pricing || {};
    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-4">
          <h2 className="text-sm font-semibold text-[#171717] border-b border-[#171717]/10 pb-3">
            Pricing &amp; Registration Banner Text
          </h2>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Early-Bird / Priority Banner Note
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
              Registration Policy Notice
            </label>
            <textarea
              rows={3}
              value={pricing.registrationNote || ''}
              onChange={(e) =>
                setData({ ...data, pricing: { ...pricing, registrationNote: e.target.value } })
              }
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
        </div>

        <AnnouncementsTab showToast={showToast} />
      </div>
    );
  }

  // 6. CALL TO ACTION
  if (sectionId === 'cta') {
    const hero = data.hero || {};
    const about = data.about || {};
    const header = data.header || {};
    const venue = data.venue || {};

    return (
      <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-6">
        <h2 className="text-sm font-semibold text-[#171717] border-b border-[#171717]/10 pb-3">
          Call-to-Action Buttons Across Homepage
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Hero Primary Button Text
            </label>
            <input
              type="text"
              value={hero.registerBtnText || ''}
              onChange={(e) => setData({ ...data, hero: { ...hero, registerBtnText: e.target.value } })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Hero Primary Button URL
            </label>
            <input
              type="text"
              value={hero.registerBtnUrl || ''}
              onChange={(e) => setData({ ...data, hero: { ...hero, registerBtnUrl: e.target.value } })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              About Section CTA Text
            </label>
            <input
              type="text"
              value={about.secureBtnText || ''}
              onChange={(e) => setData({ ...data, about: { ...about, secureBtnText: e.target.value } })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              About Section CTA URL
            </label>
            <input
              type="text"
              value={about.secureBtnUrl || ''}
              onChange={(e) => setData({ ...data, about: { ...about, secureBtnUrl: e.target.value } })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Header Donation Button Label
            </label>
            <input
              type="text"
              value={header.donationBtn?.label || ''}
              onChange={(e) =>
                setData({
                  ...data,
                  header: { ...header, donationBtn: { ...(header.donationBtn || {}), label: e.target.value } },
                })
              }
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Header Donation Button URL
            </label>
            <input
              type="text"
              value={header.donationBtn?.href || ''}
              onChange={(e) =>
                setData({
                  ...data,
                  header: { ...header, donationBtn: { ...(header.donationBtn || {}), href: e.target.value } },
                })
              }
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Venue Help Card Button Text
            </label>
            <input
              type="text"
              value={venue.helpCard?.btnText || ''}
              onChange={(e) =>
                setData({
                  ...data,
                  venue: { ...venue, helpCard: { ...(venue.helpCard || {}), btnText: e.target.value } },
                })
              }
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Venue Help Card Button URL
            </label>
            <input
              type="text"
              value={venue.helpCard?.btnUrl || ''}
              onChange={(e) =>
                setData({
                  ...data,
                  venue: { ...venue, helpCard: { ...(venue.helpCard || {}), btnUrl: e.target.value } },
                })
              }
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
        </div>
      </div>
    );
  }

  // 7. CONTACT PAGE
  if (sectionId === 'contact-page') {
    const contact = data.contact || {};
    const updateContact = (patch: any) => setData({ ...data, contact: { ...contact, ...patch } });

    return (
      <div className="bg-white border border-[#171717]/10 rounded-lg p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Secretariat Email
            </label>
            <input
              type="email"
              value={contact.email || ''}
              onChange={(e) => updateContact({ email: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
              Phone Numbers
            </label>
            <input
              type="text"
              value={contact.phone || ''}
              onChange={(e) => updateContact({ phone: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
            WhatsApp Direct URL
          </label>
          <input
            type="text"
            value={contact.whatsappUrl || ''}
            onChange={(e) => updateContact({ whatsappUrl: e.target.value })}
            className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#171717]/75 mb-1.5">
            Venue Address
          </label>
          <textarea
            rows={3}
            value={contact.venueAddress || ''}
            onChange={(e) => updateContact({ venueAddress: e.target.value })}
            className="w-full px-3.5 py-2 text-sm border border-[#171717]/15 rounded-md"
          />
        </div>
      </div>
    );
  }

  // 8. PREVIOUS CONFERENCES (EDITIONS)
  if (sectionId === 'previous-conferences') {
    return (
      <EditionsTab
        showToast={showToast}
        onEditionSwitched={() => onSave()}
      />
    );
  }

  return null;
}
