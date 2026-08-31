import React from 'react';
import { Calendar, Navigation, Phone } from 'lucide-react';
import { CLINIC_DATA } from '../config/clinicData';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface StickyMobileCTAProps {
  language: Language;
  onBookClick: () => void;
}

export const StickyMobileCTA: React.FC<StickyMobileCTAProps> = ({ language, onBookClick }) => {
  const t = TRANSLATIONS[language].mobileSticky;

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl border-t border-white/60 p-3 pb-safe shadow-2xl shadow-slate-900/10 flex items-center gap-2.5">
      {/* Primary Mobile CTA: Book Appointment */}
      <button
        type="button"
        onClick={onBookClick}
        className="flex-1 min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold text-white bg-blue-600 active:bg-blue-700 shadow-md shadow-blue-200 transition-transform active:scale-98 cursor-pointer"
        id="mobile-sticky-book-btn"
      >
        <Calendar className="w-4 h-4 text-blue-100" />
        <span>{t.book}</span>
      </button>

      {/* Secondary Mobile CTA: Get Directions */}
      <a
        href={CLINIC_DATA.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="min-h-[44px] flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold text-slate-700 bg-white/80 active:bg-white border border-white/80 backdrop-blur-md transition-colors shadow-2xs"
        id="mobile-sticky-directions-btn"
      >
        <Navigation className="w-4 h-4 text-blue-600" />
        <span>{t.directions}</span>
      </a>

      {/* Call button if phone is set */}
      {CLINIC_DATA.phoneNumber && (
        <a
          href={`tel:${CLINIC_DATA.phoneNumber}`}
          className="min-h-[44px] w-[44px] flex items-center justify-center rounded-full text-slate-700 bg-white/80 active:bg-white border border-white/80 backdrop-blur-md shadow-2xs"
          aria-label={t.call}
        >
          <Phone className="w-4 h-4 text-slate-700" />
        </a>
      )}
    </div>
  );
};
