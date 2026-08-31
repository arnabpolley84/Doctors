import React from 'react';
import { Building2, MapPin, Navigation, Compass, Image as ImageIcon, Camera } from 'lucide-react';
import { CLINIC_DATA } from '../config/clinicData';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface ClinicSectionProps {
  language: Language;
  onOpenImageHelper?: () => void;
}

export const ClinicSection: React.FC<ClinicSectionProps> = ({ language, onOpenImageHelper }) => {
  const t = TRANSLATIONS[language].clinic;

  return (
    <section id="clinic" className="py-16 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-xs border border-blue-200/60 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Building2 className="w-3.5 h-3.5 text-blue-600" />
            <span>{language === 'bn' ? 'ক্লিনিক পরিচিতি' : 'CLINIC LOCATION & SPACES'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.heading}
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            {t.subheading}
          </p>
        </div>

        {/* Clinic Info Overview Card */}
        <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 sm:p-8 border border-white/80 shadow-lg shadow-slate-200/50 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50/80 text-blue-700 flex items-center justify-center font-bold border border-blue-200/60 backdrop-blur-xs shadow-2xs">
                  FC
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {language === 'bn' ? CLINIC_DATA.clinicNameBn : CLINIC_DATA.clinicNameEn}
                </h3>
              </div>

              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span className="text-slate-800 font-medium leading-relaxed">
                    {language === 'bn' ? CLINIC_DATA.addressBn : CLINIC_DATA.addressEn}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Compass className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="font-mono text-xs text-slate-600">
                    Plus Code: <strong className="text-slate-800">{CLINIC_DATA.locationCode}</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3 justify-end">
              <a
                href={CLINIC_DATA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200/80 hover:shadow-blue-300 transition-all active:scale-95"
              >
                <Navigation className="w-4 h-4 text-blue-100" />
                <span>{language === 'bn' ? 'দিকনির্দেশ ও মানচিত্র' : 'Get Directions'}</span>
              </a>

              {onOpenImageHelper && (
                <button
                  type="button"
                  onClick={onOpenImageHelper}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold text-slate-700 bg-white/70 hover:bg-white/95 border border-white/80 backdrop-blur-md transition-colors shadow-2xs cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5 text-slate-500" />
                  <span>{language === 'bn' ? 'ছবি যুক্ত / পরিবর্তন করুন' : 'Configure Gallery Photos'}</span>
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Clinic Photo Gallery / Modern Placeholders Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-slate-900">
              {t.galleryHeading}
            </h4>
            <span className="text-xs text-slate-500">
              {t.gallerySub}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLINIC_DATA.clinicImages.map((img) => (
              <div
                key={img.id}
                className="bg-white/65 hover:bg-white/90 backdrop-blur-md rounded-3xl overflow-hidden border border-white/80 shadow-md shadow-slate-200/40 hover:shadow-xl transition-all flex flex-col"
              >
                {/* Image or Elegant Placeholder */}
                <div className="aspect-16/10 bg-gradient-to-tr from-slate-100 via-slate-50 to-blue-50/40 relative flex flex-col items-center justify-center p-6 text-center border-b border-white/60">
                  {img.imageUrl ? (
                    <img
                      src={img.imageUrl}
                      alt={language === 'bn' ? img.titleBn : img.titleEn}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="space-y-2 flex flex-col items-center">
                      <div className="w-12 h-12 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200/80 text-blue-600 flex items-center justify-center shadow-2xs">
                        <ImageIcon className="w-6 h-6 stroke-[1.5]" />
                      </div>
                      <span className="text-xs font-semibold text-slate-700">
                        {img.placeholderLabel}
                      </span>
                      <span className="text-[11px] text-slate-600">
                        Florence Clinic · Garia
                      </span>
                    </div>
                  )}

                  {/* Category Tag */}
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-slate-700 shadow-2xs border border-white/80">
                    {language === 'bn' ? img.categoryBn : img.categoryEn}
                  </span>
                </div>

                {/* Card Title */}
                <div className="p-4 sm:p-5 bg-white/60 backdrop-blur-sm flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">
                    {language === 'bn' ? img.titleBn : img.titleEn}
                  </span>
                  <span className="text-[11px] text-blue-700 font-medium">
                    Florence Clinic
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
