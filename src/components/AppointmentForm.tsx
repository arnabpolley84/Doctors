import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2, AlertCircle, Send, ArrowRight } from 'lucide-react';
import { TRANSLATIONS } from '../config/translations';
import { CLINIC_DATA } from '../config/clinicData';
import { Language, AppointmentFormData } from '../types';

interface AppointmentFormProps {
  language: Language;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({ language }) => {
  const t = TRANSLATIONS[language].appointment;

  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phoneNumber: '',
    email: '',
    preferredDate: '',
    preferredTime: 'evening',
    reasonForVisit: 'fever',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Minimum date set to today
  const todayString = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Basic validation
    if (!formData.fullName.trim()) {
      setErrorMessage(language === 'bn' ? 'অনুগ্রহ করে আপনার পুরো নাম লিখুন।' : 'Please enter your full name.');
      return;
    }
    if (!formData.phoneNumber.trim() || formData.phoneNumber.trim().length < 8) {
      setErrorMessage(language === 'bn' ? 'অনুগ্রহ করে একটি সঠিক ফোন নম্বর লিখুন।' : 'Please enter a valid phone number.');
      return;
    }
    if (!formData.preferredDate) {
      setErrorMessage(language === 'bn' ? 'অনুগ্রহ করে পছন্দের তারিখ নির্বাচন করুন।' : 'Please select a preferred date.');
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable frontend request processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      phoneNumber: '',
      email: '',
      preferredDate: '',
      preferredTime: 'evening',
      reasonForVisit: 'fever',
      message: '',
    });
    setIsSubmitted(false);
  };

  return (
    <section id="appointment" className="py-16 lg:py-24 relative scroll-mt-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 backdrop-blur-xs border border-blue-200/60 text-blue-700 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Calendar className="w-3.5 h-3.5 text-blue-600" />
            <span>{language === 'bn' ? 'পরামর্শ বুকিং' : 'APPOINTMENT REQUEST'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.heading}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            {t.subheading}
          </p>
        </div>

        {/* Form Container Card */}
        <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 sm:p-10 border border-white/80 shadow-xl shadow-slate-200/50 relative">
          
          {isSubmitted ? (
            /* Submission Confirmation Notice */
            <div className="py-8 px-4 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-3xl bg-blue-100/80 text-blue-700 mx-auto flex items-center justify-center backdrop-blur-xs shadow-2xs">
                <CheckCircle2 className="w-10 h-10 stroke-[2]" />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="text-2xl font-bold text-slate-900">
                  {t.successTitle}
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  {t.successMessage}
                </p>
              </div>

              {/* Request Summary */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 border border-white/80 text-left max-w-md mx-auto space-y-2 text-xs sm:text-sm text-slate-700 shadow-2xs">
                <div className="font-semibold text-slate-900 border-b border-slate-100 pb-2">
                  {language === 'bn' ? 'অনুরোধের সংক্ষিপ্ত বিবরণ:' : 'Submitted Details Summary:'}
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{language === 'bn' ? 'রোগীর নাম:' : 'Patient Name:'}</span>
                  <span className="font-semibold text-slate-900">{formData.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{language === 'bn' ? 'ফোন নম্বর:' : 'Phone:'}</span>
                  <span className="font-semibold text-slate-900">{formData.phoneNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{language === 'bn' ? 'পছন্দের তারিখ:' : 'Requested Date:'}</span>
                  <span className="font-semibold text-slate-900">{formData.preferredDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{language === 'bn' ? 'স্থান:' : 'Clinic:'}</span>
                  <span className="font-semibold text-slate-900">Florence Clinic, Garia</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-slate-700 bg-white/80 hover:bg-white border border-white/80 backdrop-blur-md shadow-2xs transition-all cursor-pointer"
                >
                  <span>{language === 'bn' ? 'আরেকটি আবেদন করুন' : 'Submit Another Request'}</span>
                </button>
              </div>
            </div>
          ) : (
            /* Interactive Consultation Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {errorMessage && (
                <div className="p-4 rounded-2xl bg-rose-50/80 backdrop-blur-xs border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-center gap-2.5">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="fullName" className="block text-xs sm:text-sm font-bold text-slate-800">
                    {t.fullName}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      id="fullName"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder={t.placeholderName}
                      className="w-full pl-10 pr-4 py-2.5 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/80 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 text-sm text-slate-900 transition-all shadow-2xs"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label htmlFor="phoneNumber" className="block text-xs sm:text-sm font-bold text-slate-800">
                    {t.phoneNumber}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      id="phoneNumber"
                      required
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      placeholder={t.placeholderPhone}
                      className="w-full pl-10 pr-4 py-2.5 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/80 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 text-sm text-slate-900 transition-all shadow-2xs"
                    />
                  </div>
                </div>

                {/* Optional Email Address */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs sm:text-sm font-bold text-slate-800">
                    {t.email}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t.placeholderEmail}
                      className="w-full pl-10 pr-4 py-2.5 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/80 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 text-sm text-slate-900 transition-all shadow-2xs"
                    />
                  </div>
                </div>

                {/* Preferred Date */}
                <div className="space-y-1.5">
                  <label htmlFor="preferredDate" className="block text-xs sm:text-sm font-bold text-slate-800">
                    {t.date}
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      id="preferredDate"
                      required
                      min={todayString}
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/80 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 text-sm text-slate-900 transition-all shadow-2xs"
                    />
                  </div>
                </div>

                {/* Preferred Time Slot */}
                <div className="space-y-1.5">
                  <label htmlFor="preferredTime" className="block text-xs sm:text-sm font-bold text-slate-800">
                    {t.time}
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="preferredTime"
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/80 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 text-sm text-slate-900 transition-all shadow-2xs"
                    >
                      <option value="evening">{t.timeSlotEvening}</option>
                      <option value="morning">{t.timeSlotMorning}</option>
                      <option value="anytime">{t.timeSlotAnytime}</option>
                    </select>
                  </div>
                </div>

                {/* Reason for Visit */}
                <div className="space-y-1.5">
                  <label htmlFor="reasonForVisit" className="block text-xs sm:text-sm font-bold text-slate-800">
                    {t.reason}
                  </label>
                  <div className="relative">
                    <FileText className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="reasonForVisit"
                      value={formData.reasonForVisit}
                      onChange={(e) => setFormData({ ...formData, reasonForVisit: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/80 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 text-sm text-slate-900 transition-all shadow-2xs"
                    >
                      <option value="fever">{t.reasons.fever}</option>
                      <option value="diabetes">{t.reasons.diabetes}</option>
                      <option value="bp">{t.reasons.bp}</option>
                      <option value="general">{t.reasons.general}</option>
                      <option value="routine">{t.reasons.routine}</option>
                      <option value="other">{t.reasons.other}</option>
                    </select>
                  </div>
                </div>

              </div>

              {/* Message / Symptoms description */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-xs sm:text-sm font-bold text-slate-800">
                  {t.message}
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t.placeholderMessage}
                  className="w-full px-4 py-2.5 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/80 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 text-sm text-slate-900 transition-all shadow-2xs resize-y"
                />
              </div>

              {/* Disclaimer Note */}
              <div className="text-xs text-slate-500 leading-relaxed bg-white/60 backdrop-blur-xs p-4 rounded-2xl border border-white/80">
                {t.disclaimer}
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full font-bold text-sm sm:text-base text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-75 shadow-lg shadow-blue-200/80 hover:shadow-blue-300 transition-all cursor-pointer active:scale-98"
                  id="submit-appointment-btn"
                >
                  {isSubmitting ? (
                    <span>{t.submitting}</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-blue-100" />
                      <span>{t.submitBtn}</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
