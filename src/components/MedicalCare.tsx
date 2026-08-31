import React from 'react';
import {
  Thermometer,
  Activity,
  HeartPulse,
  Sparkles,
  Wind,
  ShieldCheck,
  Stethoscope,
  ClipboardCheck,
  AlertCircle,
  Calendar,
} from 'lucide-react';
import { MEDICAL_CARE_ITEMS } from '../config/clinicData';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface MedicalCareProps {
  language: Language;
  onBookClick: () => void;
}

export const MedicalCare: React.FC<MedicalCareProps> = ({ language, onBookClick }) => {
  const t = TRANSLATIONS[language].medicalCare;

  const iconMap: Record<string, React.ElementType> = {
    Thermometer,
    Activity,
    HeartPulse,
    Sparkles,
    Wind,
    ShieldCheck,
    Stethoscope,
    ClipboardCheck,
  };

  return (
    <section id="medical-care" className="py-16 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-xs border border-blue-200/60 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Stethoscope className="w-3.5 h-3.5 text-blue-600" />
            <span>{language === 'bn' ? 'ক্লিনিক্যাল সেবা ও ক্ষেত্রসমূহ' : 'AREAS OF MEDICAL CARE'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.heading}
          </h2>
          <p className="text-lg sm:text-xl font-medium text-blue-900">
            {t.subtitle}
          </p>
          <p className="text-sm sm:text-base text-slate-600">
            {t.intro}
          </p>
        </div>

        {/* 8 Medical Care Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEDICAL_CARE_ITEMS.map((item) => {
            const IconComponent = iconMap[item.iconName] || Stethoscope;
            return (
              <div
                key={item.id}
                className="bg-white/65 hover:bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-white/80 hover:border-blue-200/80 shadow-md shadow-slate-200/40 hover:shadow-xl transition-all group flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50/80 group-hover:bg-blue-600 group-hover:text-white border border-blue-100/80 text-blue-600 flex items-center justify-center transition-all shadow-2xs backdrop-blur-xs">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-950 transition-colors">
                    {language === 'bn' ? item.titleBn : item.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {language === 'bn' ? item.descriptionBn : item.descriptionEn}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100/90 text-xs text-slate-500 flex items-center justify-between">
                  <span>{language === 'bn' ? 'মূল্যায়ন ও যত্ন' : 'Evaluation & Care'}</span>
                  <span className="text-blue-700 font-semibold">Florence Clinic</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mandatory Medical Disclaimer & Consultation Callout */}
        <div className="mt-12 bg-blue-50/70 backdrop-blur-md border border-blue-200/70 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-start gap-3.5 max-w-3xl">
            <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-900">
                {language === 'bn' ? 'চিকিৎসাগত সতর্কবার্তা ও নির্দেশিকা' : 'Individualized Medical Care Note'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t.disclaimer}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-200/80 hover:shadow-blue-300 transition-all active:scale-95 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-blue-100" />
            <span>{language === 'bn' ? 'পরামর্শের জন্য বুক করুন' : 'Schedule a Consultation'}</span>
          </button>
        </div>

      </div>
    </section>
  );
};
