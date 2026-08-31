import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, ExternalLink, Compass } from 'lucide-react';
import { CLINIC_DATA } from '../config/clinicData';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface MapSectionProps {
  language: Language;
}

export const MapSection: React.FC<MapSectionProps> = ({ language }) => {
  const [copied, setCopied] = useState(false);
  const t = TRANSLATIONS[language].map;

  const handleCopyPlusCode = () => {
    navigator.clipboard.writeText(CLINIC_DATA.locationCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="map-section" className="py-16 lg:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-xs border border-blue-200/60 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <MapPin className="w-3.5 h-3.5 text-blue-600" />
            <span>{language === 'bn' ? 'মানচিত্র ও যাতায়াত' : 'MAP & LOCATION DETAILS'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.heading}
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            {t.subheading}
          </p>
        </div>

        {/* Map Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Map Viewer / Embed Card */}
          <div className="lg:col-span-8 rounded-3xl overflow-hidden border border-white/80 shadow-lg shadow-slate-200/50 relative bg-white/60 backdrop-blur-md flex flex-col min-h-[360px] sm:min-h-[420px]">
            {/* Real Google Maps Search Embed via standard Google Maps public iframe query */}
            <iframe
              title="Florence Clinic Garia Kolkata Location Map"
              src="https://maps.google.com/maps?q=Florence+Clinic,+Garia+Station+Rd,+Mauza+Tentulberia,+Garia,+Kolkata,+Rajpur+Sonarpur,+West+Bengal+700084&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Bottom Map Floating Quick Bar */}
            <div className="p-3.5 bg-white/80 backdrop-blur-md border-t border-white/60 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="font-semibold text-slate-900">
                  Florence Clinic, Garia Station Rd, Kolkata 700084
                </span>
              </div>

              <a
                href={CLINIC_DATA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors shadow-sm"
              >
                <span>{t.openInGoogleMaps}</span>
                <ExternalLink className="w-3.5 h-3.5 text-blue-100" />
              </a>
            </div>
          </div>

          {/* Location & Direction Guide Card */}
          <div className="lg:col-span-4 bg-white/70 backdrop-blur-lg rounded-3xl p-6 sm:p-7 border border-white/80 shadow-lg shadow-slate-200/50 flex flex-col justify-between space-y-6">
            
            <div className="space-y-5">
              <div className="space-y-2">
                <span className="text-xs uppercase font-bold tracking-wider text-slate-500">
                  {language === 'bn' ? 'পূর্ণাঙ্গ ঠিকানা' : 'FULL CLINIC ADDRESS'}
                </span>
                <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                  {language === 'bn' ? CLINIC_DATA.addressBn : CLINIC_DATA.addressEn}
                </p>
              </div>

              {/* Plus Code Quick Copy */}
              <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/80 shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <Compass className="w-3.5 h-3.5 text-blue-600" />
                    <span>Google Plus Code</span>
                  </div>
                  {copied && (
                    <span className="text-[11px] font-semibold text-blue-700">
                      {t.copiedText}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <code className="text-sm font-bold text-slate-900 font-mono">
                    {CLINIC_DATA.locationCode}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyPlusCode}
                    className="p-1.5 rounded-lg bg-blue-50/80 hover:bg-blue-100 text-blue-700 transition-colors cursor-pointer"
                    title={t.copyPlusCode}
                  >
                    {copied ? <Check className="w-4 h-4 text-blue-700" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Landmark Guidance */}
              <div className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                <span className="font-bold text-slate-800">{t.landmarks}</span>
                <p className="leading-relaxed">
                  {t.landmarkText}
                </p>
              </div>
            </div>

            {/* Direction Action CTA */}
            <div className="pt-4 border-t border-slate-100/90">
              <a
                href={CLINIC_DATA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-full font-bold text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200/80 hover:shadow-blue-300 transition-all cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-blue-100" />
                <span>{t.openInGoogleMaps}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
