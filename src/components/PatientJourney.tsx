import React from 'react';
import { Calendar, MessageSquare, FileText, ArrowRight } from 'lucide-react';
import { PATIENT_JOURNEY_STEPS } from '../config/clinicData';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface PatientJourneyProps {
  language: Language;
  onBookClick: () => void;
}

export const PatientJourney: React.FC<PatientJourneyProps> = ({ language, onBookClick }) => {
  const t = TRANSLATIONS[language].patientJourney;

  const iconMap: Record<string, React.ElementType> = {
    Calendar,
    MessageSquare,
    FileText,
  };

  return (
    <section className="py-16 lg:py-20 relative" id="patient-journey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-xs border border-blue-200/60 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <span>{language === 'bn' ? 'পরামর্শের সহজ প্রক্রিয়া' : 'SIMPLE 3-STEP PROCESS'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.heading}
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            {t.subheading}
          </p>
        </div>

        {/* 3 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {PATIENT_JOURNEY_STEPS.map((step, idx) => {
            const IconComponent = iconMap[step.icon] || Calendar;
            return (
              <div
                key={step.step}
                className="bg-white/65 hover:bg-white/90 backdrop-blur-md rounded-3xl p-7 sm:p-8 border border-white/80 shadow-md shadow-slate-200/40 hover:shadow-xl transition-all relative flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between">
                    <span className="text-4xl font-black font-mono text-blue-600/25">
                      {step.step}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-blue-50/80 border border-blue-100/80 text-blue-600 flex items-center justify-center backdrop-blur-xs shadow-2xs">
                      <IconComponent className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900">
                      {step.step} — {language === 'bn' ? step.titleBn : step.titleEn}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {language === 'bn' ? step.descriptionBn : step.descriptionEn}
                    </p>
                  </div>
                </div>

                {idx === 0 && (
                  <button
                    type="button"
                    onClick={onBookClick}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                  >
                    <span>{language === 'bn' ? 'অনুরোধ ফর্ম পূরণ করুন' : 'Start Booking Request'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
