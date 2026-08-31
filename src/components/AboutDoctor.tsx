import React from 'react';
import { Calendar, CheckCircle2, UserCheck, Stethoscope, MapPin } from 'lucide-react';
import { CLINIC_DATA } from '../config/clinicData';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface AboutDoctorProps {
  language: Language;
  onBookClick: () => void;
}

export const AboutDoctor: React.FC<AboutDoctorProps> = ({ language, onBookClick }) => {
  const t = TRANSLATIONS[language].about;

  const corePillars = [
    {
      titleEn: 'Attentive Listening',
      titleBn: 'মনোযোগ দিয়ে শোনা',
      descEn: 'Giving patients dedicated time to voice all symptoms and concerns without feeling rushed.',
      descBn: 'রোগীর সব সমস্যা ও লক্ষণ মনোযোগ সহকারে শোনার জন্য পর্যাপ্ত সময় প্রদান।',
    },
    {
      titleEn: 'Thoughtful Evaluation',
      titleBn: 'সতর্ক ও সঠিক মূল্যায়ন',
      descEn: 'Comprehensive medical assessment tailored to adult health complexities.',
      descBn: 'প্রাপ্তবয়স্কদের শারীরিক জটিলতা ও সার্বিক স্বাস্থ্যের বিস্তারিত পরীক্ষণ।',
    },
    {
      titleEn: 'Clear Communication',
      titleBn: 'সহজ ও স্পষ্ট পরামর্শ',
      descEn: 'Explaining diagnosis, treatment options, and preventive steps in patient-friendly terms.',
      descBn: 'রোগ নির্ণয়, ওষুধ ও স্বাস্থ্যবিধি সম্পর্কে রোগী এবং পরিবারের সাথে সহজ ভাষায় আলোচনা।',
    },
    {
      titleEn: 'Individualized Treatment',
      titleBn: 'স্বতন্ত্র চিকিৎসা পরিকল্পনা',
      descEn: 'Crafting care plans designed around each patient\'s unique medical history and needs.',
      descBn: 'প্রতিটি রোগীর সুনির্দিষ্ট শারীরিক ইতিহাস ও জীবনযাত্রার সাথে সামঞ্জস্যপূর্ণ চিকিৎসা।',
    },
  ];

  return (
    <section id="about" className="py-16 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Highlight Card */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-3xl bg-slate-900/90 backdrop-blur-xl text-white p-6 sm:p-8 shadow-xl shadow-slate-300/40 border border-white/15 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3.5">
                  {CLINIC_DATA.doctorImage ? (
                    <img
                      src={CLINIC_DATA.doctorImage}
                      alt={language === 'bn' ? CLINIC_DATA.doctorNameBn : CLINIC_DATA.doctorNameEn}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-400/40 shadow-md"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-300">
                      <Stethoscope className="w-6 h-6" />
                    </div>
                  )}
                  <div>
                    <h2 className="text-xl font-bold tracking-tight">
                      {language === 'bn' ? CLINIC_DATA.doctorNameBn : CLINIC_DATA.doctorNameEn}
                    </h2>
                    <p className="text-xs text-blue-300 font-medium">
                      {language === 'bn' ? CLINIC_DATA.specialtyBn : CLINIC_DATA.specialtyEn}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
                    <MapPin className="w-4 h-4" />
                    <span>{language === 'bn' ? 'ক্লিনিক অবস্থান' : 'Clinic Location'}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {language === 'bn' ? CLINIC_DATA.addressBn : CLINIC_DATA.addressEn}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    {language === 'bn' ? 'চিকিৎসাদর্শনের মূল দিকসমূহ' : 'Clinical Practice Focus'}
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {corePillars.map((pillar, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-white">
                            {language === 'bn' ? pillar.titleBn : pillar.titleEn}:
                          </span>{' '}
                          <span className="text-slate-300">
                            {language === 'bn' ? pillar.descBn : pillar.descEn}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span>{t.badgeLocation}</span>
                  <span className="text-blue-300 font-medium">Florence Clinic</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Doctor Narrative */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-xs border border-blue-200/60 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
              <UserCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{language === 'bn' ? t.bengaliHeading : 'ABOUT THE DOCTOR'}</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {t.heading}
              </h2>
              <p className="text-base sm:text-lg text-blue-800 font-medium">
                {t.subheading}
              </p>
            </div>

            {/* Narrative Paragraphs */}
            <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </div>

            {/* Action CTA */}
            <div className="pt-3">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200/80 hover:shadow-blue-300 transition-all active:scale-95 cursor-pointer"
                id="about-book-cta-btn"
              >
                <Calendar className="w-4 h-4 text-blue-100" />
                <span>{t.cta}</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
