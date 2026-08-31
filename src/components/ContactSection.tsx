import React, { useState } from 'react';
import { Phone, Navigation, Calendar, MapPin, Building2, User, Compass, Info, Check } from 'lucide-react';
import { CLINIC_DATA } from '../config/clinicData';
import { TRANSLATIONS } from '../config/translations';
import { Language } from '../types';

interface ContactSectionProps {
  language: Language;
  onBookClick: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ language, onBookClick }) => {
  const [showPhoneNotice, setShowPhoneNotice] = useState(false);
  const t = TRANSLATIONS[language].contact;

  const handleCallClick = () => {
    if (CLINIC_DATA.phoneNumber) {
      window.location.href = `tel:${CLINIC_DATA.phoneNumber}`;
    } else {
      setShowPhoneNotice(true);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-xs border border-blue-200/60 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Building2 className="w-3.5 h-3.5 text-blue-600" />
            <span>{language === 'bn' ? 'যোগাযোগ ও তথ্য' : 'CONTACT & CLINIC DETAILS'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.heading}
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            {t.subheading}
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Practice & Location Information Card */}
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 sm:p-8 border border-white/80 shadow-lg shadow-slate-200/50 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              
              {/* Doctor Details */}
              <div className="flex items-start gap-3.5 pb-5 border-b border-slate-100/90">
                {CLINIC_DATA.doctorImage ? (
                  <img
                    src={CLINIC_DATA.doctorImage}
                    alt={language === 'bn' ? CLINIC_DATA.doctorNameBn : CLINIC_DATA.doctorNameEn}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-2xl object-cover border border-blue-200/80 shrink-0 shadow-2xs"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-2xl bg-blue-50/80 text-blue-700 border border-blue-100/80 flex items-center justify-center font-bold text-sm shrink-0 backdrop-blur-xs shadow-2xs">
                    <User className="w-5 h-5" />
                  </div>
                )}
                <div className="space-y-0.5">
                  <div className="text-xs uppercase tracking-wider font-semibold text-slate-500">
                    {t.doctorLabel}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {language === 'bn' ? CLINIC_DATA.doctorNameBn : CLINIC_DATA.doctorNameEn}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-blue-800">
                    {language === 'bn' ? CLINIC_DATA.specialtyBn : CLINIC_DATA.specialtyEn}
                  </p>
                </div>
              </div>

              {/* Clinic Location Details */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-bold text-slate-900 block text-base">
                      {language === 'bn' ? CLINIC_DATA.clinicNameBn : CLINIC_DATA.clinicNameEn}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {language === 'bn' ? CLINIC_DATA.addressBn : CLINIC_DATA.addressEn}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pl-8 text-xs text-slate-500">
                  <Compass className="w-4 h-4 text-slate-400" />
                  <span>Plus Code: <strong className="text-slate-800">{CLINIC_DATA.locationCode}</strong></span>
                </div>
              </div>

              {/* Advance Appointment Notice */}
              <div className="p-4 rounded-2xl bg-blue-50/60 backdrop-blur-xs border border-blue-100/80 text-xs text-slate-600 leading-relaxed">
                {t.timingNote}
              </div>

            </div>

            <div className="pt-2 text-xs text-slate-500">
              {language === 'bn' ? 'গড়িয়া, দক্ষিণ কলকাতা' : 'Garia, South Kolkata'}
            </div>
          </div>

          {/* Quick Action Navigation & Contact Card */}
          <div className="bg-slate-900/85 backdrop-blur-xl text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/15 flex flex-col justify-between space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-wider font-semibold text-blue-300">
                  {language === 'bn' ? 'সরাসরি পদক্ষেপ' : 'DIRECT ACTIONS'}
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-white">
                  {language === 'bn' ? 'পরামর্শ ও সেবা গ্রহণ' : 'Consultation & Visit'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  {language === 'bn'
                    ? 'অ্যাপয়েন্টমেন্টের আবেদন করতে বা ক্লিনিকে সরাসরি পৌঁছানোর পথ দেখতে নিচের বোতামগুলো ব্যবহার করুন।'
                    : 'Use the buttons below to request a scheduled visit or navigate directly to Florence Clinic.'}
                </p>
              </div>

              {/* Action Buttons Stack */}
              <div className="space-y-3">
                {/* Book Appointment CTA */}
                <button
                  type="button"
                  onClick={onBookClick}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-full font-bold text-sm text-slate-950 bg-blue-400 hover:bg-blue-300 transition-all shadow-lg shadow-blue-400/20 active:scale-98 cursor-pointer"
                  id="contact-book-btn"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{t.appointmentButton}</span>
                </button>

                {/* Get Directions Link */}
                <a
                  href={CLINIC_DATA.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-full font-semibold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-all active:scale-98"
                  id="contact-directions-btn"
                >
                  <Navigation className="w-4 h-4 text-blue-300" />
                  <span>{t.directionsButton}</span>
                </a>

                {/* Call Clinic Button */}
                <button
                  type="button"
                  onClick={handleCallClick}
                  className="w-full flex items-center justify-center gap-2.5 py-3 px-5 rounded-full font-medium text-xs sm:text-sm text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-xs transition-colors cursor-pointer"
                  id="contact-call-btn"
                >
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span>{CLINIC_DATA.phoneNumber ? `${t.callButton} (${CLINIC_DATA.phoneNumber})` : t.callButton}</span>
                </button>
              </div>
            </div>

            {/* Unconfigured Phone Notice / Feedback */}
            {showPhoneNotice && (
              <div className="z-10 p-3.5 bg-blue-950/80 backdrop-blur-md border border-blue-500/40 rounded-2xl text-xs text-blue-200 flex items-start gap-2 animate-in fade-in">
                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-semibold block">{t.phoneNotConfigured}</span>
                  <span className="text-[11px] text-blue-300">
                    {language === 'bn'
                      ? 'অনলাইনে অ্যাপয়েন্টমেন্টের অনুরোধ পাঠাতে উপরের ফর্মটি ব্যবহার করুন।'
                      : 'Please use the appointment form above to submit your consultation request.'}
                  </span>
                </div>
              </div>
            )}

            <div className="relative z-10 text-[11px] text-slate-400 border-t border-white/10 pt-3">
              Florence Clinic · Garia Station Road, Kolkata
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
