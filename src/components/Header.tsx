import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Navigation, Globe, Phone, MapPin } from 'lucide-react';
import { CLINIC_DATA } from '../config/clinicData';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onBookClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ language, onLanguageChange, onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.medicalCare, href: '#medical-care' },
    { label: t.nav.reviews, href: '#reviews' },
    { label: t.nav.clinic, href: '#clinic' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      id="main-header"
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-lg shadow-xs border-b border-white/60 py-3'
          : 'bg-white/60 backdrop-blur-md border-b border-white/40 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Doctor Title */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 group focus:outline-none"
            id="header-brand-logo"
          >
            <div className="w-10 h-10 rounded-2xl bg-blue-600/10 text-blue-700 flex items-center justify-center font-bold text-base shadow-xs border border-blue-200/60 backdrop-blur-xs group-hover:bg-blue-600 group-hover:text-white transition-all">
              <span>MR</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className="font-bold text-slate-900 text-lg leading-none tracking-tight">
                  {language === 'bn' ? CLINIC_DATA.doctorNameBn : CLINIC_DATA.doctorNameEn}
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-blue-600 font-semibold mt-1">
                {language === 'bn' ? 'ফ্লোরেন্স ক্লিনিক · গড়িয়া' : 'Florence Clinic'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-medium text-slate-600">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3.5 py-1.5 rounded-full text-slate-600 hover:text-blue-600 hover:bg-white/60 backdrop-blur-xs transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTAs & Language Switcher */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Language Toggle Button */}
            <div className="flex items-center bg-white/60 backdrop-blur-sm p-1 rounded-full border border-white/80 shadow-2xs">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                  language === 'en'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Switch to English"
                id="btn-lang-en"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('bn')}
                className={`px-3 py-1 text-xs font-semibold rounded-full transition-all font-bengali ${
                  language === 'bn'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="বাংলা ভাষায় দেখুন"
                id="btn-lang-bn"
              >
                বাংলা
              </button>
            </div>

            {/* Secondary CTA: Get Directions */}
            <a
              href={CLINIC_DATA.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-white/60 hover:bg-white/95 border border-white/80 backdrop-blur-sm rounded-full transition-all shadow-2xs"
              id="header-directions-btn"
            >
              <Navigation className="w-3.5 h-3.5 text-blue-600" />
              <span>{t.nav.getDirections}</span>
            </a>

            {/* Primary CTA: Book an Appointment */}
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg shadow-blue-200/80 hover:shadow-blue-300 transition-all active:scale-95 cursor-pointer"
              id="header-book-btn"
            >
              <Calendar className="w-3.5 h-3.5 text-blue-100" />
              <span>{t.nav.bookAppointment}</span>
            </button>
          </div>

          {/* Mobile Menu & Language Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => onLanguageChange(language === 'en' ? 'bn' : 'en')}
              className="px-3 py-1.5 text-xs font-bold bg-white/70 backdrop-blur-sm text-slate-800 rounded-full border border-white/80 flex items-center gap-1 shadow-2xs"
              id="mobile-lang-quick-toggle"
            >
              <Globe className="w-3 h-3 text-blue-600" />
              <span>{language === 'en' ? 'বাংলা' : 'EN'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-white/60 rounded-xl"
              aria-label="Toggle menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/60 bg-white/90 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200 shadow-lg">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-3.5 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:bg-white/80 hover:text-blue-600"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-full shadow-md shadow-blue-200"
            >
              <Calendar className="w-4 h-4 text-blue-100" />
              <span>{t.nav.bookAppointment}</span>
            </button>

            <a
              href={CLINIC_DATA.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-slate-700 bg-white/70 border border-white/80 rounded-full"
            >
              <Navigation className="w-4 h-4 text-blue-600" />
              <span>{t.nav.getDirections}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
