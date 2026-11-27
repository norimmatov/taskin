import React from 'react';
import { ArrowRight, Check, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS, CONTACT } from '../data/constants';
import { TranslationContent } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  t: TranslationContent;
  onCalculateClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ t, onCalculateClick }) => {
  return (
    <section
      id="top"
      className="bg-gradient-to-b from-[#F4F7FC] via-[#F4F7FC]/60 to-white pt-8 pb-14 sm:pt-12 sm:pb-18 border-b border-[#DCE5F2]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 2-column balanced split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Copy & Action Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-2"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-[0.04em] text-[#132E7A] mb-3">
              {t.hero.kicker}
            </p>

            <h1
              className="text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.12] tracking-tight text-[#0D2461] mb-5"
              style={{ textWrap: 'balance' }}
            >
              {t.hero.headline}
            </h1>

            <p className="text-base sm:text-lg leading-[1.65] text-[#4A5568] max-w-[58ch] mb-7">
              {t.hero.subheadline}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-7">
              <button
                type="button"
                onClick={onCalculateClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0D2461] hover:bg-[#132E7A] rounded-xl transition-colors duration-150 shadow-[0_6px_20px_rgba(13,36,97,0.18)] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D2461]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 text-[#E5B94C]" aria-hidden="true" />
              </button>

              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#0D2461] bg-white hover:bg-[#F4F7FC] border border-[#CBD5E1] rounded-xl transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2461]"
              >
                <MessageCircle className="w-4 h-4 text-[#0D2461]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </a>

              <a
                href={`tel:${CONTACT.phoneRaw}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132E7A] hover:text-[#0D2461] px-2 py-2 tabular-nums whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2461] rounded-lg"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>{CONTACT.phoneDisplay}</span>
              </a>
            </div>

            {/* Clean Unboxed Trust Line */}
            <div className="pt-5 border-t border-[#DCE5F2] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#4A5568]">
              {t.hero.trustItems.map((item) => (
                <div key={item} className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Media Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:h-full rounded-2xl overflow-hidden border border-[#DCE5F2] shadow-[0_12px_36px_rgba(13,36,97,0.08)] bg-[#0D2461]">
              <ResilientImage
                src={ASSETS.heroAtelier}
                alt={t.hero.imageAlt}
                fallbackTitle={t.brand.name}
                className="w-full h-full object-cover"
              />
              {/* Measured contrast scrim for caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091842]/90 via-[#091842]/50 to-transparent px-5 pb-4 pt-12">
                <p className="text-xs sm:text-sm font-medium text-white/95 tabular-nums">
                  {t.hero.imageCaption}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Metric Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {t.hero.metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-white border border-[#DCE5F2] rounded-xl px-5 py-4 shadow-[0_2px_10px_rgba(13,36,97,0.03)]"
            >
              <div
                className="text-xl sm:text-2xl font-bold text-[#0D2461] tabular-nums"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {metric.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-[#4A5568]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
