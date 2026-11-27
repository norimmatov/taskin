import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, TranslationContent } from '../data/translations';
import { TaskinLogo } from './TaskinLogo';

interface HeaderProps {
  t: TranslationContent;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOrderClick: () => void;
}

const LANGUAGES: Array<{ code: Language; label: string; flag: string }> = [
  { code: 'en', label: 'EN', flag: '🇬🇧' },
  { code: 'uz', label: 'UZ', flag: '🇺🇿' },
  { code: 'ru', label: 'RU', flag: '🇷🇺' },
];

export const Header: React.FC<HeaderProps> = ({
  t,
  language,
  onLanguageChange,
  onOrderClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#services', label: t.nav.services },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#how-it-works', label: t.nav.howItWorks },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#location', label: t.nav.location },
  ];

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#DCE5F2]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Mark */}
          <a
            href="#top"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2461] rounded-lg"
            aria-label="Taskin Cleaning Service"
          >
            <TaskinLogo
              name={t.brand.name}
              subtitle={t.brand.subtitle}
              compact
            />
          </a>

          {/* Zone 2: Primary Nav Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#4A5568]"
          >
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 py-1 hover:text-[#0D2461] border-b-2 border-transparent hover:border-[#D4AF37] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2461] rounded-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher + Primary CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language selector"
              className="flex items-center p-1 bg-[#F4F7FC] border border-[#DCE5F2] rounded-lg shrink-0"
            >
              {LANGUAGES.map((lang) => {
                const active = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    aria-pressed={active}
                    className={`px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2461] ${
                      active
                        ? 'bg-[#0D2461] text-white shadow-xs'
                        : 'text-[#4A5568] hover:text-[#0D2461]'
                    }`}
                  >
                    <span aria-hidden="true">{lang.flag}</span>
                    <span>{lang.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOrderClick}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0D2461] hover:bg-[#132E7A] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D2461]"
            >
              {t.nav.cta}
            </button>

            {/* Mobile/Tablet Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#DCE5F2] bg-white text-[#0D2461] hover:bg-[#F4F7FC] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2461]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#DCE5F2] bg-white">
          <nav className="max-w-[1280px] mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNavClick}
                className="px-3 py-3 text-base font-medium text-[#1A202C] hover:bg-[#F4F7FC] hover:text-[#0D2461] rounded-xl transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOrderClick();
              }}
              className="mt-2 w-full py-3.5 px-4 text-sm font-semibold text-white bg-[#0D2461] hover:bg-[#132E7A] rounded-xl transition-colors cursor-pointer"
            >
              {t.nav.cta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
