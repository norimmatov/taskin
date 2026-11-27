import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Minus, Plus, Truck, Zap } from 'lucide-react';
import { formatUzs, PRICING } from '../data/constants';
import {
  BookingServiceOption,
  EstimateSummary,
  TranslationContent,
} from '../data/translations';

interface PricingCalculatorProps {
  t: TranslationContent;
  selectedService?: BookingServiceOption;
  onBookEstimate: (summary: EstimateSummary) => void;
}

export const PricingCalculator: React.FC<PricingCalculatorProps> = ({
  t,
  selectedService,
  onBookEstimate,
}) => {
  const [weightKg, setWeightKg] = useState<number>(3);
  const [isExpress, setIsExpress] = useState<boolean>(false);
  const [hotelDelivery, setHotelDelivery] = useState<boolean>(true);
  const [dryCounts, setDryCounts] = useState<Record<string, number>>({});

  React.useEffect(() => {
    if (selectedService === 'express') {
      setIsExpress(true);
    } else if (selectedService === 'standard') {
      setIsExpress(false);
    }
  }, [selectedService]);

  const updateDryCount = (id: string, delta: number) => {
    setDryCounts((prev) => {
      const next = Math.max(0, Math.min(20, (prev[id] || 0) + delta));
      return { ...prev, [id]: next };
    });
  };

  const calculation = useMemo(() => {
    const ratePerKg = isExpress
      ? PRICING.expressPerKgUzs
      : PRICING.standardPerKgUzs;
    const laundrySubtotal = weightKg * ratePerKg;

    let dryCleaningSubtotal = 0;
    let dryCleaningCount = 0;
    t.calculator.dryCleaningItems.forEach((item) => {
      const qty = dryCounts[item.id] || 0;
      if (qty > 0) {
        dryCleaningCount += qty;
        dryCleaningSubtotal += qty * item.priceUzs;
      }
    });

    const deliveryFee = hotelDelivery ? PRICING.hotelDeliveryFeeUzs : 0;
    const totalUzs = laundrySubtotal + dryCleaningSubtotal + deliveryFee;
    const totalUsd = totalUzs / PRICING.uzsPerUsd;
    const totalEur = totalUzs / PRICING.uzsPerEur;

    let serviceType: BookingServiceOption = isExpress ? 'express' : 'standard';
    if (dryCleaningCount > 0 && weightKg === 0) {
      serviceType = 'dry_cleaning';
    } else if (dryCleaningCount > 0 && weightKg > 0) {
      serviceType = 'combined';
    }

    return {
      ratePerKg,
      laundrySubtotal,
      dryCleaningSubtotal,
      dryCleaningCount,
      deliveryFee,
      totalUzs,
      totalUsd,
      totalEur,
      serviceType,
    };
  }, [weightKg, isExpress, hotelDelivery, dryCounts, t.calculator.dryCleaningItems]);

  const handleBookClick = () => {
    const parts: string[] = [];
    if (weightKg > 0) {
      parts.push(
        `${weightKg} ${t.calculator.weightUnit} (${
          isExpress ? t.calculator.expressOption : t.calculator.standardOption
        })`
      );
    }
    if (calculation.dryCleaningCount > 0) {
      parts.push(`${calculation.dryCleaningCount}x ${t.calculator.dryCleaningHeader}`);
    }
    if (hotelDelivery) {
      parts.push(t.calculator.deliveryFeeShort);
    }
    parts.push(`≈ ${formatUzs(calculation.totalUzs)} ${t.calculator.uzsUnit}`);

    onBookEstimate({
      weightKg,
      isExpress,
      hotelDelivery,
      dryCleaningCount: calculation.dryCleaningCount,
      estimatedUzs: calculation.totalUzs,
      serviceType: calculation.serviceType,
      summaryText: parts.join(' · '),
    });
  };

  const sliderProgress = (weightKg / 20) * 100;

  return (
    <section
      id="pricing"
      className="py-16 sm:py-22 bg-[#F4F7FC] border-y border-[#DCE5F2]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.04em] text-[#D4AF37] mb-2">
            {t.calculator.sectionKicker}
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0D2461] tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            {t.calculator.sectionTitle}
          </h2>
          <p className="text-base text-[#4A5568] leading-relaxed">
            {t.calculator.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Price Calculator */}
          <div className="lg:col-span-7 bg-white border border-[#DCE5F2] rounded-2xl p-6 sm:p-8 shadow-[0_8px_28px_rgba(13,36,97,0.06)]">
            <div className="flex items-center justify-between gap-3 pb-5 mb-6 border-b border-[#DCE5F2]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0D2461] text-white flex items-center justify-center shrink-0">
                  <Calculator className="w-4 h-4 text-[#E5B94C]" aria-hidden="true" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0D2461]">
                  {t.calculator.widgetTitle}
                </h3>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#132E7A] tabular-nums">
                {formatUzs(calculation.ratePerKg)} {t.calculator.uzsUnit}/{t.calculator.weightUnit}
              </span>
            </div>

            {/* Weight Slider + Stepper */}
            <div className="mb-7">
              <div className="flex items-center justify-between gap-4 mb-3">
                <label
                  htmlFor="weight-range"
                  className="text-sm font-semibold text-[#1A202C]"
                >
                  {t.calculator.weightLabel}
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setWeightKg((w) => Math.max(0, Number((w - 0.5).toFixed(1))))}
                    aria-label="Decrease weight"
                    className="w-9 h-9 rounded-lg border border-[#CBD5E1] bg-[#F4F7FC] hover:bg-[#E2E8F0] text-[#0D2461] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="min-w-[82px] text-center text-lg font-bold text-[#0D2461] tabular-nums font-mono">
                    {weightKg.toFixed(1)} {t.calculator.weightUnit}
                  </span>
                  <button
                    type="button"
                    onClick={() => setWeightKg((w) => Math.min(20, Number((w + 0.5).toFixed(1))))}
                    aria-label="Increase weight"
                    className="w-9 h-9 rounded-lg border border-[#CBD5E1] bg-[#F4F7FC] hover:bg-[#E2E8F0] text-[#0D2461] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <input
                id="weight-range"
                type="range"
                min={0}
                max={20}
                step={0.5}
                value={weightKg}
                onChange={(e) => setWeightKg(parseFloat(e.target.value))}
                className="taskin-slider w-full cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #0D2461 ${sliderProgress}%, #DCE5F2 ${sliderProgress}%)`,
                }}
              />
              <div className="flex justify-between text-xs text-[#4A5568] mt-1.5 tabular-nums font-mono">
                <span>0 {t.calculator.weightUnit}</span>
                <span>5 {t.calculator.weightUnit}</span>
                <span>10 {t.calculator.weightUnit}</span>
                <span>15 {t.calculator.weightUnit}</span>
                <span>20 {t.calculator.weightUnit}</span>
              </div>
            </div>

            {/* Turnaround Speed Segmented Selector */}
            <div className="mb-6">
              <div className="text-sm font-semibold text-[#1A202C] mb-2.5">
                {t.calculator.speedLabel}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setIsExpress(false)}
                  aria-pressed={!isExpress}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    !isExpress
                      ? 'bg-[#0D2461] border-[#0D2461] text-white'
                      : 'bg-[#F4F7FC] border-[#DCE5F2] text-[#1A202C] hover:border-[#0D2461]/40'
                  }`}
                >
                  <div className="text-sm font-bold">{t.calculator.standardOption}</div>
                  <div
                    className={`text-xs mt-0.5 tabular-nums ${
                      !isExpress ? 'text-[#E5B94C]' : 'text-[#4A5568]'
                    }`}
                  >
                    {t.calculator.standardRate}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setIsExpress(true)}
                  aria-pressed={isExpress}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    isExpress
                      ? 'bg-[#0D2461] border-[#0D2461] text-white'
                      : 'bg-[#F4F7FC] border-[#DCE5F2] text-[#1A202C] hover:border-[#0D2461]/40'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-sm font-bold">
                    <Zap
                      className={`w-3.5 h-3.5 ${
                        isExpress ? 'text-[#E5B94C]' : 'text-[#D4AF37]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{t.calculator.expressOption}</span>
                  </div>
                  <div
                    className={`text-xs mt-0.5 tabular-nums ${
                      isExpress ? 'text-[#E5B94C]' : 'text-[#4A5568]'
                    }`}
                  >
                    {t.calculator.expressRate}
                  </div>
                </button>
              </div>
            </div>

            {/* Hotel Pickup & Delivery Toggle */}
            <div className="mb-6">
              <button
                type="button"
                role="switch"
                aria-checked={hotelDelivery}
                onClick={() => setHotelDelivery((prev) => !prev)}
                className={`w-full p-4 rounded-xl border flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                  hotelDelivery
                    ? 'bg-[#F4F7FC] border-[#0D2461]'
                    : 'bg-white border-[#DCE5F2] hover:bg-[#F4F7FC]/60'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Truck
                    className="w-5 h-5 text-[#0D2461] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-sm font-semibold text-[#1A202C]">
                      {t.calculator.deliveryLabel}
                    </div>
                    <div className="text-xs text-[#4A5568] mt-0.5">
                      {t.calculator.deliveryNote}
                    </div>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
                    hotelDelivery ? 'bg-[#0D2461] justify-end' : 'bg-[#CBD5E1] justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-xs block" />
                </span>
              </button>
            </div>

            {/* Optional Dry Cleaning Items Adder */}
            <div className="mb-7 pt-5 border-t border-[#DCE5F2]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <span className="text-sm font-semibold text-[#1A202C]">
                  {t.calculator.dryCleanAddLabel}
                </span>
                <span className="text-xs text-[#4A5568]">
                  {t.calculator.dryCleanAddHint}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {t.calculator.dryCleaningItems.map((item) => {
                  const qty = dryCounts[item.id] || 0;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[#F4F7FC] border border-[#DCE5F2]"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#1A202C] truncate">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-[#4A5568] tabular-nums font-mono">
                          {formatUzs(item.priceUzs)} {t.calculator.uzsUnit}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateDryCount(item.id, -1)}
                          aria-label={`Remove ${item.name}`}
                          className="w-7 h-7 rounded-lg bg-white border border-[#CBD5E1] text-[#0D2461] flex items-center justify-center hover:bg-[#E2E8F0] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold text-[#0D2461] tabular-nums font-mono">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateDryCount(item.id, 1)}
                          aria-label={`Add ${item.name}`}
                          className="w-7 h-7 rounded-lg bg-white border border-[#CBD5E1] text-[#0D2461] flex items-center justify-center hover:bg-[#E2E8F0] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Instant Total Readout & Book CTA */}
            <div className="bg-[#0D2461] text-white rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <div className="text-xs font-medium text-[#E5B94C] mb-1">
                  {t.calculator.totalLabel}
                </div>
                <div
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums font-mono"
                >
                  {formatUzs(calculation.totalUzs)} {t.calculator.uzsUnit}
                </div>
                <div className="mt-1.5 flex items-center gap-3 text-sm font-semibold text-white/90 tabular-nums font-mono">
                  <span>≈ ${calculation.totalUsd.toFixed(2)} USD</span>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span>≈ €{calculation.totalEur.toFixed(2)} EUR</span>
                </div>
                <p className="mt-2 text-[11px] text-white/70">
                  {t.calculator.approxTouristNote}
                </p>
              </div>

              <button
                type="button"
                onClick={handleBookClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-bold text-[#0D2461] bg-[#E5B94C] hover:bg-[#D4AF37] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t.calculator.bookEstimateCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Transparent Pricing Rate Card */}
          <div className="lg:col-span-5 bg-white border border-[#DCE5F2] rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(13,36,97,0.04)]">
            <h3 className="text-lg sm:text-xl font-bold text-[#0D2461] mb-1">
              {t.calculator.rateTableTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5568] mb-6">
              {t.calculator.rateTableSubtitle}
            </p>

            {/* Wash & Fold Rows */}
            <div className="divide-y divide-[#DCE5F2] border-y border-[#DCE5F2] mb-6">
              {t.calculator.washFoldRows.map((row) => (
                <div
                  key={row.name}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#1A202C]">
                      {row.name}
                    </div>
                    <div className="text-xs text-[#4A5568] mt-0.5">
                      {row.turnaround}
                    </div>
                  </div>
                  <div className="text-sm font-bold text-[#0D2461] tabular-nums font-mono whitespace-nowrap">
                    {row.price}
                  </div>
                </div>
              ))}
            </div>

            {/* Dry Cleaning Table */}
            <h4 className="text-sm font-bold text-[#0D2461] mb-3">
              {t.calculator.dryCleaningHeader}
            </h4>
            <div className="divide-y divide-[#DCE5F2] border-t border-[#DCE5F2]">
              {t.calculator.dryCleaningItems.map((item) => (
                <div
                  key={item.id}
                  className="py-3 flex items-center justify-between gap-4 text-sm"
                >
                  <span className="text-[#1A202C] font-medium">{item.name}</span>
                  <span className="font-semibold text-[#0D2461] tabular-nums font-mono whitespace-nowrap">
                    {formatUzs(item.priceUzs)} {t.calculator.uzsUnit}
                  </span>
                </div>
              ))}
              <div className="py-3 flex items-center justify-between gap-4 text-sm">
                <div>
                  <span className="text-[#1A202C] font-medium block">
                    {t.calculator.repairRow.name}
                  </span>
                  <span className="text-xs text-[#4A5568]">
                    {t.calculator.repairRow.note}
                  </span>
                </div>
                <span className="font-semibold text-[#0D2461] tabular-nums font-mono whitespace-nowrap">
                  {t.calculator.repairRow.price}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
