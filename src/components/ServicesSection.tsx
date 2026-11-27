import React from 'react';
import {
  ArrowUpRight,
  Clock,
  Scissors,
  Shirt,
  Sparkles,
  Truck,
} from 'lucide-react';
import { ASSETS } from '../data/constants';
import { BookingServiceOption, TranslationContent } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  t: TranslationContent;
  onSelectService: (serviceType: BookingServiceOption) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  t,
  onSelectService,
}) => {
  const icons = [Shirt, Sparkles, Clock, Truck, Scissors];
  const [first, second, third, fourth, fifth] = t.services.items;

  return (
    <section id="services" className="py-16 sm:py-22 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.04em] text-[#D4AF37] mb-2">
            {t.services.sectionKicker}
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0D2461] tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            {t.services.sectionTitle}
          </h2>
          <p className="text-base text-[#4A5568] leading-relaxed">
            {t.services.sectionSubtitle}
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid: 2 Large Visual Cards + 3 Crisp Utility Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* 01. Wash, Dry & Fold */}
          {[
            { item: first, image: ASSETS.washAndFold, Icon: icons[0] },
            { item: second, image: ASSETS.dryCleaning, Icon: icons[1] },
          ].map(({ item, image, Icon }) => (
            <article
              key={item.num}
              className="lg:col-span-6 bg-[#F4F7FC] border border-[#DCE5F2] rounded-2xl overflow-hidden flex flex-col sm:flex-row items-stretch"
            >
              <div className="sm:w-[44%] min-h-[210px] shrink-0 bg-[#0D2461]">
                <ResilientImage
                  src={image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-xs font-semibold text-[#132E7A] tabular-nums">
                      {item.num}
                    </span>
                    <Icon className="w-5 h-5 text-[#0D2461]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#1A202C] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A5568] leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DCE5F2] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0D2461] tabular-nums">
                    {item.highlight}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(item.targetService)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D2461] hover:text-[#132E7A] underline underline-offset-4 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2461] rounded-sm"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom 3-Column Row for Express, Hotel Pickup, and Minor Repairs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { item: third, Icon: icons[2] },
            { item: fourth, Icon: icons[3] },
            { item: fifth, Icon: icons[4] },
          ].map(({ item, Icon }) => (
            <article
              key={item.num}
              className="bg-white border border-[#DCE5F2] rounded-2xl p-6 flex flex-col justify-between shadow-[0_2px_12px_rgba(13,36,97,0.03)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-semibold text-[#132E7A] tabular-nums">
                    {item.num}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-[#F4F7FC] border border-[#DCE5F2] flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#0D2461]" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-[#1A202C] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4A5568] leading-relaxed mb-5">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DCE5F2] flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#0D2461] tabular-nums">
                  {item.highlight}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectService(item.targetService)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D2461] hover:text-[#132E7A] underline underline-offset-4 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2461] rounded-sm"
                >
                  <span>{item.actionLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
