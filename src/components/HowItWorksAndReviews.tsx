import React from 'react';
import { CreditCard, Quote, Star } from 'lucide-react';
import { ASSETS } from '../data/constants';
import { TranslationContent } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface HowItWorksAndReviewsProps {
  t: TranslationContent;
}

export const HowItWorksAndReviews: React.FC<HowItWorksAndReviewsProps> = ({
  t,
}) => {
  return (
    <>
      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 sm:py-22 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left: Visual showcase of Samarkand hotel delivery */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[280px] rounded-2xl overflow-hidden border border-[#DCE5F2] shadow-[0_8px_28px_rgba(13,36,97,0.07)] bg-[#0D2461]">
                <ResilientImage
                  src={ASSETS.hotelDelivery}
                  alt={t.howItWorks.imageAlt}
                  fallbackTitle="Samarkand Hotel Delivery"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091842]/90 via-[#091842]/50 to-transparent px-5 pb-4 pt-12">
                  <p className="text-xs sm:text-sm font-medium text-white/95">
                    {t.howItWorks.imageCaption}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: 3 Simple Steps + Payment Methods */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.04em] text-[#D4AF37] mb-2">
                {t.howItWorks.sectionKicker}
              </p>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0D2461] tracking-tight mb-3"
                style={{ textWrap: 'balance' }}
              >
                {t.howItWorks.sectionTitle}
              </h2>
              <p className="text-base text-[#4A5568] leading-relaxed mb-8">
                {t.howItWorks.sectionSubtitle}
              </p>

              <div className="space-y-5">
                {t.howItWorks.steps.map((step) => (
                  <div
                    key={step.stepNum}
                    className="flex items-start gap-4 pb-5 border-b border-[#DCE5F2] last:border-b-0 last:pb-0"
                  >
                    <div
                      className="w-11 h-11 rounded-xl bg-[#0D2461] text-[#E5B94C] font-bold text-sm flex items-center justify-center shrink-0 tabular-nums font-mono"
                    >
                      {step.stepNum}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#1A202C] mb-1">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#4A5568] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Payment Methods */}
              <div className="mt-7 pt-5 border-t border-[#DCE5F2]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0D2461] mb-2">
                  <CreditCard className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>{t.howItWorks.paymentTitle}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#4A5568] font-medium">
                  {t.howItWorks.paymentMethods.map((method, idx) => (
                    <React.Fragment key={method}>
                      <span>{method}</span>
                      {idx < t.howItWorks.paymentMethods.length - 1 && (
                        <span aria-hidden="true" className="text-[#CBD5E1]">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof & Reviews Section */}
      <section
        id="reviews"
        className="py-16 sm:py-22 bg-[#F4F7FC] border-t border-[#DCE5F2]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header + Google Rating Summary */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-xl">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.04em] text-[#D4AF37] mb-2">
                {t.reviews.sectionKicker}
              </p>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0D2461] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.reviews.sectionTitle}
              </h2>
            </div>

            <div className="bg-white border border-[#DCE5F2] rounded-2xl px-6 py-4 flex items-center gap-5 shadow-[0_2px_12px_rgba(13,36,97,0.04)]">
              <div className="shrink-0">
                <div className="flex items-baseline gap-1 tabular-nums">
                  <span
                    className="text-3xl font-extrabold text-[#0D2461]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {t.reviews.ratingScore}
                  </span>
                  <span className="text-sm font-semibold text-[#4A5568]">
                    {t.reviews.ratingScale}
                  </span>
                </div>
                <div className="flex items-center gap-0.5 mt-1" aria-label="4.3 out of 5 stars">
                  {[1, 2, 3, 4].map((n) => (
                    <Star
                      key={n}
                      className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]"
                      aria-hidden="true"
                    />
                  ))}
                  <Star
                    className="w-4 h-4 fill-[#D4AF37]/45 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <div className="border-l border-[#DCE5F2] pl-5 max-w-xs">
                <div className="text-xs font-bold text-[#0D2461]">
                  {t.reviews.ratingSource}
                </div>
                <p className="text-xs text-[#4A5568] mt-0.5 leading-snug">
                  {t.reviews.ratingSummary}
                </p>
              </div>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.reviews.items.map((review) => (
              <article
                key={review.name}
                className="bg-white border border-[#DCE5F2] rounded-2xl p-6 flex flex-col justify-between shadow-[0_4px_16px_rgba(13,36,97,0.04)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-0.5" aria-label={`${review.rating} stars`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote className="w-4 h-4 text-[#DCE5F2]" aria-hidden="true" />
                  </div>

                  <p className="text-sm text-[#1A202C] leading-relaxed mb-5">
                    “{review.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DCE5F2]">
                  <div className="text-sm font-bold text-[#0D2461]">
                    {review.name}
                  </div>
                  <div className="text-xs text-[#4A5568] mt-0.5 flex flex-wrap items-center gap-x-1.5">
                    <span>{review.origin}</span>
                    <span aria-hidden="true">·</span>
                    <span>{review.context}</span>
                    <span aria-hidden="true">·</span>
                    <span>{review.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
