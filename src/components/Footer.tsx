import React from 'react';
import { Calendar, Navigation, MapPin, HeartPulse, ShieldAlert } from 'lucide-react';
import { CLINIC_DATA } from '../config/clinicData';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface FooterProps {
  language: Language;
  onBookClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onBookClick }) => {
  const t = TRANSLATIONS[language];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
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
    <footer className="bg-slate-900/90 backdrop-blur-xl text-slate-300 pt-16 pb-24 sm:pb-16 border-t border-white/10 relative" id="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Column 1: Doctor & Clinic Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {CLINIC_DATA.doctorImage ? (
                <img
                  src={CLINIC_DATA.doctorImage}
                  alt={language === 'bn' ? CLINIC_DATA.doctorNameBn : CLINIC_DATA.doctorNameEn}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-2xl object-cover border border-blue-500/40 shadow-2xs"
                />
              ) : (
                <div className="w-10 h-10 rounded-2xl bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center justify-center font-bold text-lg backdrop-blur-xs shadow-2xs">
                  MR
                </div>
              )}
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {language === 'bn' ? CLINIC_DATA.doctorNameBn : CLINIC_DATA.doctorNameEn}
                </h3>
                <p className="text-xs text-blue-300 font-medium">
                  {language === 'bn' ? CLINIC_DATA.specialtyBn : CLINIC_DATA.specialtyEn}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {language === 'bn' ? CLINIC_DATA.taglineBn : CLINIC_DATA.taglineEn}
            </p>

            <div className="flex items-start gap-2.5 text-xs text-slate-400 pt-2">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>{language === 'bn' ? CLINIC_DATA.addressBn : CLINIC_DATA.addressEn}</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white">
              {t.footer.quickLinks}
            </h4>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleNavClick(e, '#home')}
                  className="hover:text-blue-300 transition-colors"
                >
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleNavClick(e, '#about')}
                  className="hover:text-blue-300 transition-colors"
                >
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a
                  href="#medical-care"
                  onClick={(e) => handleNavClick(e, '#medical-care')}
                  className="hover:text-blue-300 transition-colors"
                >
                  {t.nav.medicalCare}
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  onClick={(e) => handleNavClick(e, '#reviews')}
                  className="hover:text-blue-300 transition-colors"
                >
                  {t.nav.reviews}
                </a>
              </li>
              <li>
                <a
                  href="#clinic"
                  onClick={(e) => handleNavClick(e, '#clinic')}
                  className="hover:text-blue-300 transition-colors"
                >
                  {t.nav.clinic}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="hover:text-blue-300 transition-colors"
                >
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Action CTA */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-wider font-bold text-white">
              {language === 'bn' ? 'অ্যাপয়েন্টমেন্ট ও অবস্থান' : 'Consultation & Location'}
            </h4>
            <div className="space-y-3">
              <button
                type="button"
                onClick={onBookClick}
                className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full text-xs font-bold text-slate-950 bg-blue-400 hover:bg-blue-300 transition-all shadow-lg shadow-blue-400/20 active:scale-98 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>{t.nav.bookAppointment}</span>
              </button>

              <a
                href={CLINIC_DATA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full text-xs font-semibold text-slate-200 bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-md transition-all active:scale-98"
              >
                <Navigation className="w-3.5 h-3.5 text-blue-300" />
                <span>{t.nav.getDirections}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Medical Disclaimer Banner */}
        <div className="p-5 rounded-3xl bg-slate-800/60 backdrop-blur-md border border-white/10 text-xs text-slate-400 space-y-1.5 leading-relaxed">
          <div className="flex items-center gap-2 text-slate-300 font-semibold">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{language === 'bn' ? 'চিকিৎসাগত সতর্কবার্তা' : 'Medical Disclaimer'}</span>
          </div>
          <p>{t.footer.disclaimer}</p>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>{t.footer.copyright}</div>
          <div className="flex items-center gap-2">
            <span>Florence Clinic · Garia, Kolkata 700084</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
