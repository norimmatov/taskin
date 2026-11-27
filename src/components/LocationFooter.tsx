import React, { useState } from 'react';
import {
  Accessibility,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT } from '../data/constants';
import { Language, TranslationContent } from '../data/translations';
import { TaskinLogo } from './TaskinLogo';

interface LocationFooterProps {
  t: TranslationContent;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export const LocationFooter: React.FC<LocationFooterProps> = ({
  t,
  language,
  onLanguageChange,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyPlusCode = async () => {
    try {
      await navigator.clipboard.writeText(t.location.plusCodeValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Location, Hours & Direct Contact Section */}
      <section
        id="location"
        className="py-16 sm:py-22 bg-[#F4F7FC] border-t border-[#DCE5F2]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.04em] text-[#D4AF37] mb-2">
              {t.location.sectionKicker}
            </p>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0D2461] tracking-tight mb-3"
              style={{ textWrap: 'balance' }}
            >
              {t.location.sectionTitle}
            </h2>
            <p className="text-base text-[#4A5568] leading-relaxed">
              {t.location.sectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Info Card */}
            <div className="lg:col-span-6 bg-white border border-[#DCE5F2] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_4px_20px_rgba(13,36,97,0.04)]">
              <div className="space-y-6">
                {/* Address & Plus Code */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F7FC] border border-[#DCE5F2] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#0D2461]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#4A5568]">
                      {t.location.addressLabel}
                    </div>
                    <div className="text-base font-bold text-[#1A202C] mt-0.5">
                      {t.location.addressValue}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2.5">
                      <span className="text-xs font-mono font-semibold text-[#0D2461] bg-[#F4F7FC] border border-[#DCE5F2] px-2.5 py-1 rounded-lg">
                        {t.location.plusCodeValue}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyPlusCode}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#132E7A] hover:text-[#0D2461] cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                            <span>{t.location.copiedCode}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{t.location.copyCode}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Working Hours & Accessibility */}
                <div className="flex items-start gap-3.5 pt-5 border-t border-[#DCE5F2]">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F7FC] border border-[#DCE5F2] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#0D2461]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#4A5568]">
                      {t.location.hoursLabel}
                    </div>
                    <div className="text-base font-bold text-[#1A202C] mt-0.5 tabular-nums">
                      {t.location.hoursValue}
                    </div>
                    <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#4A5568]">
                      <Accessibility
                        className="w-4 h-4 text-[#D4AF37] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{t.location.accessibilityNote}</span>
                    </div>
                  </div>
                </div>

                {/* Direct Phone */}
                <div className="flex items-start gap-3.5 pt-5 border-t border-[#DCE5F2]">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F7FC] border border-[#DCE5F2] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#0D2461]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#4A5568]">
                      {t.location.phoneLabel}
                    </div>
                    <a
                      href={`tel:${CONTACT.phoneRaw}`}
                      className="text-lg font-extrabold text-[#0D2461] hover:text-[#132E7A] mt-0.5 inline-block tabular-nums font-mono"
                    >
                      {t.location.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 pt-6 border-t border-[#DCE5F2]">
                <div className="text-xs font-semibold text-[#4A5568] mb-3">
                  {t.location.quickActionsTitle}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={`tel:${CONTACT.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0D2461] hover:bg-[#132E7A] rounded-xl transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#E5B94C]" aria-hidden="true" />
                    <span>{t.location.callNow}</span>
                  </a>
                  <a
                    href={CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0D2461] bg-[#F4F7FC] hover:bg-[#E2E8F0] border border-[#CBD5E1] rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{t.location.whatsappBtn}</span>
                  </a>
                  <a
                    href={CONTACT.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0D2461] bg-[#F4F7FC] hover:bg-[#E2E8F0] border border-[#CBD5E1] rounded-xl transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{t.location.telegramBtn}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Map & Navigation Launch Card */}
            <div className="lg:col-span-6 bg-[#0D2461] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-[0_8px_28px_rgba(13,36,97,0.14)]">
              {/* Subtle geometric Uzbek architectural grid lines */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern
                    id="samarkand-grid"
                    width="48"
                    height="48"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M24 0L48 24L24 48L0 24Z"
                      fill="none"
                      stroke="#E5B94C"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#samarkand-grid)" />
              </svg>

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E5B94C] mb-3">
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>{t.location.plusCodeValue}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {t.location.mapCardTitle}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed max-w-md mb-6">
                  {t.location.mapCardNote}
                </p>

                {/* Stylized Clean Street Orientation Visual */}
                <div className="bg-[#132E7A]/90 border border-white/15 rounded-xl p-5 mb-6">
                  <div className="flex items-center justify-between text-xs text-white/75 font-mono mb-3">
                    <span>140100 · SAMARKAND</span>
                    <span>39.637° N · 66.973° E</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#E5B94C] text-[#0D2461] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">
                        {t.location.addressValue}
                      </div>
                      <div className="text-xs text-white/75 mt-0.5 tabular-nums">
                        {t.location.hoursValue}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap gap-3">
                <a
                  href={CONTACT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#0D2461] bg-[#E5B94C] hover:bg-[#D4AF37] rounded-xl transition-colors"
                >
                  <span>{t.location.googleMapsBtn}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={CONTACT.yandexGoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-colors"
                >
                  <span>{t.location.yandexGoBtn}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#0D2461] text-white py-10 border-t border-[#132E7A]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/15">
            <div>
              <TaskinLogo
                name={t.brand.name}
                subtitle={t.brand.subtitle}
                variant="dark"
              />
              <p className="mt-3 text-xs sm:text-sm text-white/75 max-w-md">
                {t.footer.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/85">
              <a href="#services" className="hover:text-[#E5B94C] transition-colors">
                {t.nav.services}
              </a>
              <a href="#pricing" className="hover:text-[#E5B94C] transition-colors">
                {t.nav.pricing}
              </a>
              <a href="#how-it-works" className="hover:text-[#E5B94C] transition-colors">
                {t.nav.howItWorks}
              </a>
              <a href="#reviews" className="hover:text-[#E5B94C] transition-colors">
                {t.nav.reviews}
              </a>
              <a href="#booking" className="hover:text-[#E5B94C] transition-colors">
                {t.nav.cta}
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/70">
            <p>{t.footer.copyright}</p>
            <div className="flex items-center gap-3">
              {(['en', 'uz', 'ru'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLanguageChange(code)}
                  className={`uppercase font-semibold cursor-pointer transition-colors ${
                    language === code
                      ? 'text-[#E5B94C] underline underline-offset-4'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
