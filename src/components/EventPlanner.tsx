import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  CalendarCheck2,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Users,
} from 'lucide-react';
import { Lang, TranslationContent } from '../config/translations';
import {
  buildWhatsAppUrl,
  downloadSaveTheDateIcs,
  trackWhatsAppClick,
} from '../config/siteConfig';
import { BlossomImage, MagneticButton } from './LuxuryPrimitives';

export function EventPlannerSection({ t, lang }: { t: TranslationContent; lang: Lang }) {
  const defaultFutureDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 45);
    return d.toISOString().split('T')[0];
  }, []);

  const [step, setStep] = useState(0);
  const [eventTypeIdx, setEventTypeIdx] = useState(0);
  const [eventDate, setEventDate] = useState(defaultFutureDate);
  const [guestRangeIdx, setGuestRangeIdx] = useState(1);
  const [styleMoodId, setStyleMoodId] = useState(t.styles.items[0].id);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [icsSaved, setIcsSaved] = useState(false);
  const [nameError, setNameError] = useState('');

  const eventType = t.planner.eventTypes[eventTypeIdx] || t.planner.eventTypes[0];
  const guestRange = t.planner.guestRanges[guestRangeIdx] || t.planner.guestRanges[0];
  const selectedStyle =
    t.styles.items.find((s) => s.id === styleMoodId) || t.styles.items[0];

  const progressPct = ((step + 1) / 5) * 100;

  const handleSaveTheDate = () => {
    downloadSaveTheDateIcs({
      dateStr: eventDate,
      eventType,
      styleMood: selectedStyle.name,
      guestRange,
      clientName: clientName.trim() || undefined,
    });
    setIcsSaved(true);
    window.setTimeout(() => setIcsSaved(false), 3200);
  };

  const buildPlannerMessage = () => {
    if (lang === 'ur') {
      return [
        `السلام علیکم پنک بلاسم ایونٹ!`,
        `میں اپنی تقریب کی تفصیلات بھیج رہا/رہی ہوں:`,
        `• تقریب کی قسم: ${eventType}`,
        `• متوقع تاریخ: ${eventDate}`,
        `• مہمانوں کی تعداد: ${guestRange}`,
        `• پسندیدہ انداز: ${selectedStyle.name}`,
        `• نام: ${clientName.trim() || 'فراہم نہیں کیا گیا'}`,
        clientPhone.trim() ? `• فون نمبر: ${clientPhone.trim()}` : '',
        notes.trim() ? `• خاص نوٹ: ${notes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      `Assalam-o-Alaikum Pink Blossom Event!`,
      `Here is my celebration plan summary:`,
      `• Event Type: ${eventType}`,
      `• Preferred Date: ${eventDate}`,
      `• Guest Count: ${guestRange}`,
      `• Style Mood: ${selectedStyle.name}`,
      `• Name: ${clientName.trim() || 'Not specified'}`,
      clientPhone.trim() ? `• Phone: ${clientPhone.trim()}` : '',
      notes.trim() ? `• Venue / Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const plannerWaUrl = buildWhatsAppUrl(buildPlannerMessage());

  const handleSubmitAnchorClick = (e: React.MouseEvent) => {
    if (!clientName.trim()) {
      e.preventDefault();
      setNameError(t.planner.validationNameDate);
      document.getElementById('planner-name')?.focus();
      return;
    }
    setNameError('');
    trackWhatsAppClick('inline_planner_submit', plannerWaUrl);
  };

  return (
    <section
      id="planner"
      className="py-20 sm:py-28 bg-[#FFF9F5] border-b border-[#C9A24B]/20 relative"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#C2456E] font-medium">
              {t.planner.sectionNum}
            </span>
            <span className="text-[#C9A24B]" aria-hidden="true">·</span>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#6A5A62]">
              {t.planner.kicker}
            </span>
          </div>
          <h2
            className={`font-serif-display text-[#2C3B33] font-normal text-balance mb-4 ${
              lang === 'ur' ? 'font-urdu text-3xl sm:text-5xl' : 'text-4xl sm:text-5xl lg:text-6xl'
            }`}
          >
            {t.planner.heading}{' '}
            <span className="italic text-[#C2456E]">{t.planner.headingAccent}</span>
          </h2>
          <p className="text-[#6A5A62] text-sm sm:text-base leading-relaxed">{t.planner.intro}</p>
        </div>

        {/* Inline Planner Card */}
        <div className="bg-[#FFF9F5] border border-[#C9A24B]/32 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-28px_rgba(44,59,51,0.14)]">
          {/* Progress Header */}
          <div className="mb-9">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C2456E] font-medium">
                <span className="tabular-nums">
                  {t.planner.stepOf} 0{step + 1} / 05
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#2C3B33]">{t.planner.steps[step]}</span>
              </div>

              <div className="flex items-center gap-2">
                {t.planner.steps.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setStep(idx)}
                    aria-label={`${t.planner.stepOf} ${idx + 1}: ${label}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === step
                        ? 'w-8 bg-[#C2456E]'
                        : idx < step
                          ? 'w-4 bg-[#C9A24B]'
                          : 'w-2.5 bg-[#F3B6C8]/50 hover:bg-[#F3B6C8]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="h-1 w-full bg-[#FBE4EA] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#F3B6C8] via-[#C2456E] to-[#C9A24B]"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>

          {/* Step Body */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: lang === 'ur' ? -16 : 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: lang === 'ur' ? 16 : -16 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="min-h-[260px]"
            >
              {/* STEP 1: Event Type */}
              {step === 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {t.planner.eventTypes.map((typeOption, idx) => {
                    const selected = eventTypeIdx === idx;
                    return (
                      <button
                        key={typeOption}
                        type="button"
                        onClick={() => setEventTypeIdx(idx)}
                        className={`text-start p-5 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                          selected
                            ? 'bg-[#FBE4EA]/75 border-[#C2456E] text-[#2C3B33]'
                            : 'bg-[#FFF9F5] border-[#C9A24B]/28 text-[#6A5A62] hover:border-[#C2456E]/50 hover:text-[#2C3B33]'
                        }`}
                      >
                        <span className="font-serif-display text-xl sm:text-2xl">{typeOption}</span>
                        <span
                          className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                            selected
                              ? 'bg-[#C2456E] border-[#C2456E] text-[#FFF9F5]'
                              : 'border-[#C9A24B]/45'
                          }`}
                        >
                          {selected && <Check className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STEP 2: Date Picker + Save the Date (.ics) */}
              {step === 1 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6">
                    <label
                      htmlFor="planner-event-date"
                      className="block font-serif-display text-2xl text-[#2C3B33] mb-3"
                    >
                      {t.planner.dateLabel}
                    </label>
                    <div className="relative">
                      <Calendar className="w-5 h-5 text-[#C2456E] absolute top-1/2 -translate-y-1/2 start-4 pointer-events-none" />
                      <input
                        id="planner-event-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full ps-12 pe-4 py-4 rounded-2xl border border-[#C9A24B]/40 bg-[#FFF9F5] text-[#2C3B33] text-base focus:outline-none focus:border-[#C2456E]"
                      />
                    </div>
                    <p className="text-sm text-[#6A5A62] mt-3 leading-relaxed">
                      {t.planner.dateHelper}
                    </p>
                  </div>

                  <div className="lg:col-span-6 p-6 rounded-2xl bg-[#FBE4EA]/45 border border-[#F3B6C8]/60 flex flex-col items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-[#C2456E] mb-1">
                        {eventType}
                      </p>
                      <p className="font-serif-display text-3xl text-[#2C3B33] tabular-nums">
                        {eventDate || '—'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSaveTheDate}
                      disabled={!eventDate}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#2C3B33] text-[#FFF9F5] text-sm font-medium hover:bg-[#C2456E] transition-colors cursor-pointer"
                    >
                      <CalendarCheck2 className="w-4 h-4" />
                      <span>
                        {icsSaved ? t.planner.saveDateSuccess : t.planner.saveDateBtn}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Guest Count Range */}
              {step === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {t.planner.guestRanges.map((range, idx) => {
                    const selected = guestRangeIdx === idx;
                    return (
                      <button
                        key={range}
                        type="button"
                        onClick={() => setGuestRangeIdx(idx)}
                        className={`text-start p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer ${
                          selected
                            ? 'bg-[#FBE4EA]/75 border-[#C2456E] text-[#2C3B33]'
                            : 'bg-[#FFF9F5] border-[#C9A24B]/28 text-[#6A5A62] hover:border-[#C2456E]/50 hover:text-[#2C3B33]'
                        }`}
                      >
                        <Users
                          className={`w-5 h-5 ${selected ? 'text-[#C2456E]' : 'text-[#C9A24B]'}`}
                          strokeWidth={1.6}
                        />
                        <span className="font-serif-display text-xl sm:text-2xl text-[#2C3B33] tabular-nums">
                          {range}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STEP 4: Style Mood Image Cards */}
              {step === 3 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {t.styles.items.map((mood) => {
                    const selected = styleMoodId === mood.id;
                    return (
                      <button
                        key={mood.id}
                        type="button"
                        onClick={() => setStyleMoodId(mood.id)}
                        className={`group text-start rounded-2xl overflow-hidden border transition-all duration-200 cursor-pointer flex flex-col ${
                          selected
                            ? 'border-[#C2456E] ring-2 ring-[#C2456E]/25 bg-[#FBE4EA]/50'
                            : 'border-[#C9A24B]/28 bg-[#FFF9F5] hover:border-[#C2456E]/55'
                        }`}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden">
                          <BlossomImage
                            src={mood.imageSrc}
                            alt={mood.imageAlt}
                            className="w-full h-full"
                            imgClassName="group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-4 flex items-center justify-between gap-2 w-full">
                          <div>
                            <p className="font-serif-display text-xl text-[#2C3B33]">{mood.name}</p>
                            <p className="text-[11px] text-[#6A5A62] mt-0.5 line-clamp-1">
                              {mood.tagline}
                            </p>
                          </div>
                          {selected && (
                            <span className="w-6 h-6 rounded-full bg-[#C2456E] text-[#FFF9F5] flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STEP 5: Name, Phone, Notes + Live Summary & WhatsApp Launch */}
              {step === 4 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="planner-name"
                          className="block text-xs uppercase tracking-[0.18em] text-[#6A5A62] mb-2"
                        >
                          {t.planner.nameLabel} *
                        </label>
                        <input
                          id="planner-name"
                          type="text"
                          value={clientName}
                          onChange={(e) => {
                            setClientName(e.target.value);
                            if (nameError) setNameError('');
                          }}
                          placeholder={t.planner.namePlaceholder}
                          className="w-full px-4 py-3.5 rounded-xl border border-[#C9A24B]/38 bg-[#FFF9F5] text-[#2C3B33] text-sm focus:outline-none focus:border-[#C2456E]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="planner-phone"
                          className="block text-xs uppercase tracking-[0.18em] text-[#6A5A62] mb-2"
                        >
                          {t.planner.phoneLabel}
                        </label>
                        <input
                          id="planner-phone"
                          type="tel"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder={t.planner.phonePlaceholder}
                          className="w-full px-4 py-3.5 rounded-xl border border-[#C9A24B]/38 bg-[#FFF9F5] text-[#2C3B33] text-sm focus:outline-none focus:border-[#C2456E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="planner-notes"
                        className="block text-xs uppercase tracking-[0.18em] text-[#6A5A62] mb-2"
                      >
                        {t.planner.notesLabel}
                      </label>
                      <textarea
                        id="planner-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={t.planner.notesPlaceholder}
                        className="w-full px-4 py-3 rounded-xl border border-[#C9A24B]/38 bg-[#FFF9F5] text-[#2C3B33] text-sm focus:outline-none focus:border-[#C2456E]"
                      />
                    </div>

                    {nameError && (
                      <p role="alert" className="text-xs text-[#C2456E] font-medium">
                        {nameError}
                      </p>
                    )}
                  </div>

                  {/* Summary Preview Box */}
                  <div className="lg:col-span-5 bg-[#2C3B33] text-[#FFF9F5] rounded-2xl p-6 sm:p-7">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#F3B6C8] mb-3">
                      {t.planner.summaryHeading}
                    </p>
                    <dl className="space-y-2.5 text-sm border-b border-[#FFF9F5]/15 pb-5 mb-5">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#FFF9F5]/65">{t.planner.steps[0]}</dt>
                        <dd className="font-medium text-end">{eventType}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#FFF9F5]/65">{t.planner.steps[1]}</dt>
                        <dd className="font-medium tabular-nums text-end">{eventDate}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#FFF9F5]/65">{t.planner.steps[2]}</dt>
                        <dd className="font-medium text-end">{guestRange}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#FFF9F5]/65">{t.planner.steps[3]}</dt>
                        <dd className="font-medium text-end">{selectedStyle.name}</dd>
                      </div>
                    </dl>

                    <div className="flex flex-col gap-3">
                      <MagneticButton
                        variant="primary"
                        href={plannerWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleSubmitAnchorClick}
                        className="w-full"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{t.planner.submitWhatsappBtn}</span>
                      </MagneticButton>
                      <button
                        type="button"
                        onClick={handleSaveTheDate}
                        className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-[#FFF9F5]/30 text-xs text-[#FBE4EA] hover:border-[#F3B6C8] transition-colors cursor-pointer"
                      >
                        <CalendarCheck2 className="w-3.5 h-3.5" />
                        <span>{icsSaved ? t.planner.saveDateSuccess : t.planner.saveDateBtn}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Footer Step Controls */}
          <div className="mt-8 pt-6 border-t border-[#F3B6C8]/40 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C9A24B]/40 text-sm text-[#2C3B33] disabled:opacity-35 hover:border-[#C2456E] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              <span>{t.planner.backBtn}</span>
            </button>

            {step < 4 && (
              <MagneticButton
                variant="primary"
                onClick={() => setStep((s) => Math.min(4, s + 1))}
              >
                <span>{t.planner.nextBtn}</span>
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </MagneticButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
