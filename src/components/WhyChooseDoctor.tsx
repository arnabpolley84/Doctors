import React from 'react';
import { Ear, Smile, Search, Star, ThumbsUp } from 'lucide-react';
import { TRUST_POINTS } from '../config/clinicData';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface WhyChooseDoctorProps {
  language: Language;
}

export const WhyChooseDoctor: React.FC<WhyChooseDoctorProps> = ({ language }) => {
  const t = TRANSLATIONS[language].whyChoose;

  const iconMap: Record<string, React.ElementType> = {
    Ear,
    Smile,
    Search,
    Star,
  };

  return (
    <section className="py-16 lg:py-20 relative" id="why-choose">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-xs border border-blue-200/60 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <ThumbsUp className="w-3.5 h-3.5 text-blue-600" />
            <span>{language === 'bn' ? 'রোগীদের আস্থা ও অভিজ্ঞতা' : 'PATIENT FEEDBACK & TRUST'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.heading}
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            {t.subheading}
          </p>
        </div>

        {/* 4 Trust Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_POINTS.map((point) => {
            const IconComponent = iconMap[point.icon] || Star;
            return (
              <div
                key={point.id}
                className="bg-white/65 hover:bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-white/80 shadow-md shadow-slate-200/40 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50/80 border border-blue-100/80 text-blue-600 flex items-center justify-center shadow-2xs backdrop-blur-xs">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {language === 'bn' ? point.titleBn : point.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {language === 'bn' ? point.descriptionBn : point.descriptionEn}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100/80 flex items-center gap-1.5 text-xs text-blue-700 font-medium">
                  <span>{language === 'bn' ? 'যাচাইকৃত গুগল রিভিউ ভিত্তিক' : 'Based on Verified Reviews'}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
