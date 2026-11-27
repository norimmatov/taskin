import { useEffect, useState } from 'react';
import { BookingAndFaq } from './components/BookingAndFaq';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorksAndReviews } from './components/HowItWorksAndReviews';
import { LocationFooter } from './components/LocationFooter';
import { PricingCalculator } from './components/PricingCalculator';
import { ServicesSection } from './components/ServicesSection';
import {
  BookingServiceOption,
  EstimateSummary,
  Language,
  TRANSLATIONS,
} from './data/translations';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [selectedService, setSelectedService] =
    useState<BookingServiceOption>('standard');
  const [estimateSummary, setEstimateSummary] =
    useState<EstimateSummary | null>(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleServiceSelect = (serviceType: BookingServiceOption) => {
    setSelectedService(serviceType);
    if (serviceType === 'standard' || serviceType === 'express') {
      scrollToSection('pricing');
    } else {
      scrollToSection('booking');
    }
  };

  const handleBookEstimate = (summary: EstimateSummary) => {
    setEstimateSummary(summary);
    setSelectedService(summary.serviceType);
    scrollToSection('booking');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A202C]">
      <Header
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        onOrderClick={() => scrollToSection('booking')}
      />

      <main className="flex-1">
        <Hero t={t} onCalculateClick={() => scrollToSection('pricing')} />

        <ServicesSection t={t} onSelectService={handleServiceSelect} />

        <PricingCalculator
          t={t}
          selectedService={selectedService}
          onBookEstimate={handleBookEstimate}
        />

        <HowItWorksAndReviews t={t} />

        <BookingAndFaq
          t={t}
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          estimateSummary={estimateSummary}
          onClearEstimate={() => setEstimateSummary(null)}
        />
      </main>

      <LocationFooter
        t={t}
        language={language}
        onLanguageChange={setLanguage}
      />
    </div>
  );
}
