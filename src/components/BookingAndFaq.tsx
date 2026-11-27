import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import {
  buildTelegramShareLink,
  buildWhatsAppLink,
} from '../data/constants';
import {
  BookingServiceOption,
  EstimateSummary,
  TranslationContent,
} from '../data/translations';

interface BookingAndFaqProps {
  t: TranslationContent;
  selectedService: BookingServiceOption;
  onServiceChange: (service: BookingServiceOption) => void;
  estimateSummary: EstimateSummary | null;
  onClearEstimate: () => void;
}

interface SubmittedOrder {
  orderRef: string;
  name: string;
  hotel: string;
  contact: string;
  service: BookingServiceOption;
  pickupTime: string;
  notes: string;
}

export const BookingAndFaq: React.FC<BookingAndFaqProps> = ({
  t,
  selectedService,
  onServiceChange,
  estimateSummary,
  onClearEstimate,
}) => {
  const [name, setName] = useState('');
  const [hotel, setHotel] = useState('');
  const [contact, setContact] = useState('');
  const [pickupTimeIndex, setPickupTimeIndex] = useState(0);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    hotel?: string;
    contact?: string;
  }>({});
  const [submittedOrder, setSubmittedOrder] = useState<SubmittedOrder | null>(
    null
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    if (estimateSummary) {
      onServiceChange(estimateSummary.serviceType);
      setNotes((prev) => {
        if (!prev.trim() || prev.startsWith('Estimate:')) {
          return `Estimate: ${estimateSummary.summaryText}`;
        }
        return prev;
      });
    }
  }, [estimateSummary, onServiceChange]);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; hotel?: string; contact?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = t.booking.errors.nameRequired;
    }
    if (hotel.trim().length < 2) {
      nextErrors.hotel = t.booking.errors.hotelRequired;
    }
    const cleanContact = contact.trim();
    const isPhoneOrHandle =
      /^(\+?\d[\d\s()-]{6,}|@[a-zA-Z0-9_]{3,})$/.test(cleanContact);
    if (!isPhoneOrHandle) {
      nextErrors.contact = t.booking.errors.contactInvalid;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const refNum = `TSK-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedOrder({
      orderRef: refNum,
      name: name.trim(),
      hotel: hotel.trim(),
      contact: cleanContact,
      service: selectedService,
      pickupTime:
        t.booking.fields.pickupTimes[pickupTimeIndex] ||
        t.booking.fields.pickupTimes[0],
      notes: notes.trim(),
    });
  };

  const buildOrderMessage = (order: SubmittedOrder): string => {
    const serviceLabel = t.booking.fields.serviceOptions[order.service];
    const lines = [
      `TASKIN CLEANING SERVICE (${order.orderRef})`,
      `${t.booking.confirmation.summaryLabels.guest}: ${order.name}`,
      `${t.booking.confirmation.summaryLabels.location}: ${order.hotel}`,
      `${t.booking.confirmation.summaryLabels.contact}: ${order.contact}`,
      `${t.booking.confirmation.summaryLabels.service}: ${serviceLabel}`,
      `${t.booking.confirmation.summaryLabels.window}: ${order.pickupTime}`,
    ];
    if (order.notes) {
      lines.push(
        `${t.booking.confirmation.summaryLabels.notes}: ${order.notes}`
      );
    }
    return lines.join('\n');
  };

  const handleReset = () => {
    setSubmittedOrder(null);
    setName('');
    setHotel('');
    setContact('');
    setNotes('');
    setErrors({});
    onClearEstimate();
  };

  return (
    <section
      id="booking"
      className="py-16 sm:py-22 bg-white border-t border-[#DCE5F2]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Online Booking / Hotel Pickup Form */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.04em] text-[#D4AF37] mb-2">
              {t.booking.sectionKicker}
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#0D2461] tracking-tight mb-2"
              style={{ textWrap: 'balance' }}
            >
              {t.booking.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-6">
              {t.booking.sectionSubtitle}
            </p>

            {submittedOrder ? (
              <div className="bg-[#F4F7FC] border border-[#0D2461]/25 rounded-2xl p-6 sm:p-8 shadow-[0_8px_28px_rgba(13,36,97,0.06)]">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      className="w-7 h-7 text-[#0D2461] shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#0D2461]">
                        {t.booking.confirmation.title}
                      </h3>
                      <p className="text-xs font-mono font-semibold text-[#132E7A] mt-0.5 tabular-nums">
                        {t.booking.confirmation.orderRefLabel}:{' '}
                        {submittedOrder.orderRef}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#4A5568] leading-relaxed mb-5">
                  {t.booking.confirmation.subtitle}
                </p>

                <dl className="bg-white border border-[#DCE5F2] rounded-xl p-4 sm:p-5 space-y-2.5 text-sm mb-6">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-[#4A5568] font-medium">
                      {t.booking.confirmation.summaryLabels.guest}
                    </dt>
                    <dd className="text-[#1A202C] font-semibold">
                      {submittedOrder.name}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-t border-[#F4F7FC] pt-2">
                    <dt className="text-[#4A5568] font-medium">
                      {t.booking.confirmation.summaryLabels.location}
                    </dt>
                    <dd className="text-[#1A202C] font-semibold">
                      {submittedOrder.hotel}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-t border-[#F4F7FC] pt-2">
                    <dt className="text-[#4A5568] font-medium">
                      {t.booking.confirmation.summaryLabels.contact}
                    </dt>
                    <dd className="text-[#1A202C] font-semibold font-mono tabular-nums">
                      {submittedOrder.contact}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-t border-[#F4F7FC] pt-2">
                    <dt className="text-[#4A5568] font-medium">
                      {t.booking.confirmation.summaryLabels.service}
                    </dt>
                    <dd className="text-[#0D2461] font-semibold">
                      {t.booking.fields.serviceOptions[submittedOrder.service]}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-t border-[#F4F7FC] pt-2">
                    <dt className="text-[#4A5568] font-medium">
                      {t.booking.confirmation.summaryLabels.window}
                    </dt>
                    <dd className="text-[#1A202C] font-semibold">
                      {submittedOrder.pickupTime}
                    </dd>
                  </div>
                  {submittedOrder.notes && (
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-t border-[#F4F7FC] pt-2">
                      <dt className="text-[#4A5568] font-medium">
                        {t.booking.confirmation.summaryLabels.notes}
                      </dt>
                      <dd className="text-[#1A202C]">{submittedOrder.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppLink(buildOrderMessage(submittedOrder))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0D2461] hover:bg-[#132E7A] rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#E5B94C]" aria-hidden="true" />
                    <span>{t.booking.confirmation.sendWhatsApp}</span>
                  </a>

                  <a
                    href={buildTelegramShareLink(
                      buildOrderMessage(submittedOrder)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0D2461] bg-white hover:bg-[#E2E8F0]/40 border border-[#CBD5E1] rounded-xl transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{t.booking.confirmation.sendTelegram}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-sm font-semibold text-[#4A5568] hover:text-[#0D2461] underline underline-offset-4 px-2 py-2 cursor-pointer"
                  >
                    {t.booking.confirmation.newOrder}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={validateAndSubmit}
                noValidate
                className="bg-[#F4F7FC] border border-[#DCE5F2] rounded-2xl p-6 sm:p-8 space-y-5"
              >
                {estimateSummary && (
                  <div className="bg-white border border-[#D4AF37]/60 rounded-xl px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm">
                    <div className="text-[#1A202C]">
                      <span className="font-semibold text-[#0D2461]">
                        {t.booking.prefilledBanner}{' '}
                      </span>
                      <span className="font-mono tabular-nums">
                        {estimateSummary.summaryText}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClearEstimate();
                        setNotes('');
                      }}
                      aria-label={t.booking.clearPrefill}
                      className="text-[#4A5568] hover:text-[#0D2461] p-1 cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold text-[#1A202C] mb-1.5"
                    >
                      {t.booking.fields.nameLabel}
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder={t.booking.fields.namePlaceholder}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl text-[#1A202C] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0D2461] ${
                        errors.name ? 'border-red-600' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Contact */}
                  <div>
                    <label
                      htmlFor="booking-contact"
                      className="block text-xs font-semibold text-[#1A202C] mb-1.5"
                    >
                      {t.booking.fields.contactLabel}
                    </label>
                    <input
                      id="booking-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact)
                          setErrors((p) => ({ ...p, contact: undefined }));
                      }}
                      placeholder={t.booking.fields.contactPlaceholder}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl text-[#1A202C] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0D2461] ${
                        errors.contact ? 'border-red-600' : 'border-[#CBD5E1]'
                      }`}
                    />
                    {errors.contact && (
                      <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                        {errors.contact}
                      </p>
                    )}
                  </div>
                </div>

                {/* Hotel Name / Room / Address */}
                <div>
                  <label
                    htmlFor="booking-hotel"
                    className="block text-xs font-semibold text-[#1A202C] mb-1.5"
                  >
                    {t.booking.fields.hotelLabel}
                  </label>
                  <input
                    id="booking-hotel"
                    type="text"
                    value={hotel}
                    onChange={(e) => {
                      setHotel(e.target.value);
                      if (errors.hotel) setErrors((p) => ({ ...p, hotel: undefined }));
                    }}
                    placeholder={t.booking.fields.hotelPlaceholder}
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-xl text-[#1A202C] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0D2461] ${
                      errors.hotel ? 'border-red-600' : 'border-[#CBD5E1]'
                    }`}
                  />
                  {errors.hotel && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.hotel}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Service Type */}
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold text-[#1A202C] mb-1.5"
                    >
                      {t.booking.fields.serviceLabel}
                    </label>
                    <select
                      id="booking-service"
                      value={selectedService}
                      onChange={(e) =>
                        onServiceChange(e.target.value as BookingServiceOption)
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-xl text-[#1A202C] focus:outline-none focus:ring-2 focus:ring-[#0D2461]"
                    >
                      {(
                        Object.keys(
                          t.booking.fields.serviceOptions
                        ) as BookingServiceOption[]
                      ).map((key) => (
                        <option key={key} value={key}>
                          {t.booking.fields.serviceOptions[key]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Pickup Time */}
                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-xs font-semibold text-[#1A202C] mb-1.5"
                    >
                      {t.booking.fields.pickupTimeLabel}
                    </label>
                    <select
                      id="booking-time"
                      value={pickupTimeIndex}
                      onChange={(e) => setPickupTimeIndex(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-xl text-[#1A202C] focus:outline-none focus:ring-2 focus:ring-[#0D2461]"
                    >
                      {t.booking.fields.pickupTimes.map((label, idx) => (
                        <option key={label} value={idx}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold text-[#1A202C] mb-1.5"
                  >
                    {t.booking.fields.notesLabel}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.booking.fields.notesPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-xl text-[#1A202C] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#0D2461]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm sm:text-base font-bold text-white bg-[#0D2461] hover:bg-[#132E7A] rounded-xl transition-colors cursor-pointer shadow-[0_6px_18px_rgba(13,36,97,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D2461]"
                >
                  {t.booking.submitCta}
                </button>
              </form>
            )}
          </div>

          {/* Right: Multilingual FAQ Accordion */}
          <div className="lg:col-span-5">
            <h3 className="text-xl sm:text-2xl font-bold text-[#0D2461] mb-1.5">
              {t.booking.faqTitle}
            </h3>
            <p className="text-sm text-[#4A5568] mb-6">
              {t.booking.faqSubtitle}
            </p>

            <div className="divide-y divide-[#DCE5F2] border-y border-[#DCE5F2]">
              {t.booking.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="py-1">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaqIndex((curr) => (curr === idx ? null : idx))
                      }
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2461] rounded-lg"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#1A202C]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0D2461] shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-4 pr-6 text-sm text-[#4A5568] leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
