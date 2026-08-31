import React from 'react';
import { Calendar, Navigation, Star, ShieldCheck, Stethoscope, MapPin, User, ArrowRight, HeartPulse } from 'lucide-react';
import { CLINIC_DATA } from '../config/clinicData';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface HeroProps {
  language: Language;
  onBookClick: () => void;
  onOpenImageHelper?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ language, onBookClick, onOpenImageHelper }) => {
  const t = TRANSLATIONS[language];

  return (
    <section id="home" className="relative pt-8 pb-16 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Doctor Introduction & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Specialty Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-xs border border-blue-200/60 text-blue-700 text-xs sm:text-sm font-bold tracking-wider uppercase shadow-2xs">
              <Stethoscope className="w-4 h-4 text-blue-600" />
              <span>{language === 'bn' ? CLINIC_DATA.specialtyBn : CLINIC_DATA.specialtyEn.toUpperCase()}</span>
            </div>

            {/* Doctor Name Display */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                {language === 'bn' ? CLINIC_DATA.doctorNameBn : CLINIC_DATA.doctorNameEn}
              </h1>
              {language === 'en' ? (
                <p className="text-xl sm:text-2xl font-medium text-slate-600 font-bengali">
                  {CLINIC_DATA.doctorNameBn}
                </p>
              ) : (
                <p className="text-xl sm:text-2xl font-medium text-slate-600">
                  {CLINIC_DATA.doctorNameEn}
                </p>
              )}
            </div>

            {/* Subheading & Location */}
            <div className="flex items-start gap-2 text-slate-700">
              <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <p className="text-base sm:text-lg font-medium text-slate-700">
                {language === 'bn'
                  ? 'ইন্টারনাল মেডিসিন ফিজিশিয়ান — ফ্লোরেন্স ক্লিনিক, গড়িয়া, কলকাতা'
                  : 'Internal Medicine Physician at Florence Clinic, Garia, Kolkata'}
              </p>
            </div>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {language === 'bn' ? CLINIC_DATA.heroCopyBn : CLINIC_DATA.heroCopyEn}
            </p>

            {/* Google Rating Badge */}
            <div className="inline-flex items-center flex-wrap gap-3 p-3.5 rounded-2xl bg-white/70 backdrop-blur-md border border-white/80 shadow-sm">
              <div className="flex items-center text-amber-400 gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                <span className="text-slate-950 font-bold text-base">5.0</span>
                <span className="text-slate-300">|</span>
                <span>{language === 'bn' ? '১৮টি গুগল রিভিউ' : '18 Google Reviews'}</span>
                <span className="text-slate-300">|</span>
                <span className="text-blue-600 font-medium">
                  {language === 'bn' ? 'ফ্লোরেন্স ক্লিনিক' : 'Florence Clinic'}
                </span>
              </div>
            </div>

            {/* Primary & Secondary Action CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200/80 hover:shadow-blue-300 transition-all active:scale-95 cursor-pointer"
                id="hero-book-cta-btn"
              >
                <Calendar className="w-5 h-5 text-blue-100" />
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 text-blue-200 ml-0.5" />
              </button>

              <a
                href={CLINIC_DATA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm sm:text-base text-slate-700 bg-white/70 hover:bg-white/95 border border-white/80 backdrop-blur-md shadow-xs hover:shadow transition-all"
                id="hero-directions-cta-btn"
              >
                <Navigation className="w-4 h-4 text-blue-600" />
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </div>

            {/* Core Principle Tagline */}
            <div className="pt-1 flex items-center gap-2 text-xs sm:text-sm text-slate-600">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="italic font-medium">
                "{language === 'bn' ? CLINIC_DATA.taglineBn : CLINIC_DATA.taglineEn}"
              </span>
            </div>

          </div>

          {/* Right Column: Doctor Portrait Area / Professional Frosted Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md relative">
              
              {/* Outer Frosted Glass Card Ring */}
              <div className="relative rounded-[2.5rem] bg-white/70 backdrop-blur-lg p-3 sm:p-4 border border-white/80 shadow-xl shadow-slate-200/50">
                
                {/* Visual Medical Card */}
                <div className="aspect-4/5 w-full rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 flex flex-col justify-between p-6 sm:p-8 text-white relative overflow-hidden">
                  
                  {/* Subtle Geometric Graphic Element */}
                  <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-blue-500/15 blur-2xl pointer-events-none" />
                  <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-indigo-500/20 blur-2xl pointer-events-none" />
                  
                  {/* Card Header Tag */}
                  <div className="flex items-center justify-between z-10">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-blue-200">
                      <HeartPulse className="w-3.5 h-3.5 text-blue-400" />
                      <span>{language === 'bn' ? 'ফ্লোরেন্স ক্লিনিক' : 'Florence Clinic'}</span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">Garia · Kolkata</span>
                  </div>

                  {/* Center Doctor Photo / Identity Motif */}
                  <div className="flex flex-col items-center justify-center my-auto py-2 text-center z-10">
                    {CLINIC_DATA.doctorImage ? (
                      <div className="flex flex-col items-center space-y-3">
                        <div className="relative">
                          <img
                            src={CLINIC_DATA.doctorImage}
                            alt={language === 'bn' ? CLINIC_DATA.doctorNameBn : CLINIC_DATA.doctorNameEn}
                            referrerPolicy="no-referrer"
                            className="w-48 h-48 sm:w-52 sm:h-52 rounded-3xl object-cover shadow-2xl border-2 border-white/30 backdrop-blur-xs"
                          />
                          <div className="absolute -bottom-2.5 right-2 px-3 py-1 rounded-full bg-blue-600 border border-white/40 text-white font-bold text-[11px] shadow-lg flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-blue-200" />
                            <span>{language === 'bn' ? 'যাচাইকৃত ফিজিশিয়ান' : 'Verified Physician'}</span>
                          </div>
                        </div>

                        <div className="space-y-0.5 pt-1">
                          <div className="text-lg sm:text-xl font-bold tracking-tight text-white">
                            {language === 'bn' ? CLINIC_DATA.doctorNameBn : CLINIC_DATA.doctorNameEn}
                          </div>
                          <div className="text-xs text-blue-200 font-medium">
                            {language === 'bn' ? CLINIC_DATA.titleBn : CLINIC_DATA.titleEn}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4 flex flex-col items-center">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-tr from-slate-800 to-slate-700 border-2 border-blue-400/40 flex items-center justify-center shadow-inner relative group">
                          <Stethoscope className="w-12 h-12 text-blue-300 stroke-[1.5]" />
                          <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-xs shadow-md">
                            ✓
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                            {language === 'bn' ? CLINIC_DATA.doctorNameBn : CLINIC_DATA.doctorNameEn}
                          </div>
                          <div className="text-xs sm:text-sm text-blue-200 font-medium">
                            {language === 'bn' ? CLINIC_DATA.titleBn : CLINIC_DATA.titleEn}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Bottom Strip */}
                  <div className="z-10 bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/15 text-xs text-slate-200 space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-blue-300 font-medium">
                      <span>{language === 'bn' ? 'রোগীকেন্দ্রিক পরামর্শ' : 'Patient-Centered Consultation'}</span>
                      <span>5.0 ★</span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug">
                      {language === 'bn'
                        ? 'গড়িয়া স্টেশন রোড, মৌজা তেঁতুলবেড়িয়া, কলকাতা ৭০০০৮৪'
                        : 'Garia Station Rd, Mauza Tentulberia, Kolkata 700084'}
                    </p>
                  </div>
                </div>

                {/* Optional Image Replacement Quick Link (for clinic administration) */}
                {onOpenImageHelper && (
                  <button
                    type="button"
                    onClick={onOpenImageHelper}
                    className="w-full mt-2.5 text-center text-[11px] font-medium text-slate-500 hover:text-blue-600 transition-colors py-1 cursor-pointer flex items-center justify-center gap-1"
                  >
                    <span>📷 {language === 'bn' ? 'ছবি পরিবর্তন / কনফিগারেশন' : 'Doctor & Clinic Photo Settings'}</span>
                  </button>
                )}

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
