/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { AboutDoctor } from './components/AboutDoctor';
import { WhyChooseDoctor } from './components/WhyChooseDoctor';
import { MedicalCare } from './components/MedicalCare';
import { PatientJourney } from './components/PatientJourney';
import { Reviews } from './components/Reviews';
import { ClinicSection } from './components/ClinicSection';
import { MapSection } from './components/MapSection';
import { AppointmentForm } from './components/AppointmentForm';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { StickyMobileCTA } from './components/StickyMobileCTA';
import { ImageHelperModal } from './components/ImageHelperModal';
import { CLINIC_DATA } from './config/clinicData';
import { Language } from './types';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [, setDoctorPhotoOverride] = useState<string | null>(null);

  const scrollToAppointment = () => {
    const appointmentSection = document.getElementById('appointment');
    if (appointmentSection) {
      const offsetTop = appointmentSection.getBoundingClientRect().top + window.pageYOffset - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
      // Optionally focus on the first input
      setTimeout(() => {
        const input = document.getElementById('fullName');
        input?.focus();
      }, 500);
    }
  };

  const handleUpdateDoctorImage = (url: string | null) => {
    CLINIC_DATA.doctorImage = url;
    setDoctorPhotoOverride(url);
  };

  return (
    <div className={`min-h-screen flex flex-col bg-slate-50 text-slate-900 relative ${language === 'bn' ? 'font-bengali' : 'font-sans'}`}>
      
      {/* Frosted Glass Ambient Mesh Background */}
      <div
        className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(at_top_right,rgba(186,230,253,0.45),transparent_50%),radial-gradient(at_bottom_left,rgba(199,210,254,0.4),transparent_50%),radial-gradient(at_top_left,rgba(224,242,254,0.45),transparent_50%)]"
        aria-hidden="true"
      />

      {/* 1. Sticky Frosted Header */}
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onBookClick={scrollToAppointment}
      />

      {/* Main Content Area in exact recommended sequence */}
      <main className="flex-1 relative z-10">
        {/* 2. Hero */}
        <Hero
          language={language}
          onBookClick={scrollToAppointment}
          onOpenImageHelper={() => setImageModalOpen(true)}
        />

        {/* 3. Trust Indicators */}
        <TrustBar language={language} />

        {/* 4. About Dr. Mayukh Roy */}
        <AboutDoctor
          language={language}
          onBookClick={scrollToAppointment}
        />

        {/* 5. Why Patients Choose Dr. Mayukh Roy */}
        <WhyChooseDoctor language={language} />

        {/* 6. Medical Care */}
        <MedicalCare
          language={language}
          onBookClick={scrollToAppointment}
        />

        {/* 7. Patient Journey */}
        <PatientJourney
          language={language}
          onBookClick={scrollToAppointment}
        />

        {/* 8. Patient Reviews & Rating Visualization */}
        <Reviews language={language} />

        {/* 9. Florence Clinic */}
        <ClinicSection
          language={language}
          onOpenImageHelper={() => setImageModalOpen(true)}
        />

        {/* 10. Map / Directions */}
        <MapSection language={language} />

        {/* 11. Appointment CTA */}
        <AppointmentForm language={language} />

        {/* 12. Contact */}
        <ContactSection
          language={language}
          onBookClick={scrollToAppointment}
        />
      </main>

      {/* 13. Footer */}
      <Footer
        language={language}
        onBookClick={scrollToAppointment}
      />

      {/* 14. Mobile Sticky Bottom CTA */}
      <StickyMobileCTA
        language={language}
        onBookClick={scrollToAppointment}
      />

      {/* 15. Photo Settings / Helper Modal */}
      <ImageHelperModal
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        language={language}
        onUpdateDoctorImage={handleUpdateDoctorImage}
      />

    </div>
  );
}
