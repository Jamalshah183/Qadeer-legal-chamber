/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { FounderSection } from './components/FounderSection.tsx';
import { TeamSection } from './components/TeamSection.tsx';
import { PracticeAreasSection } from './components/PracticeAreasSection.tsx';
import { CommitmentSection } from './components/CommitmentSection.tsx';
import { WhyChooseUsSection } from './components/WhyChooseUsSection.tsx';
import { PhilosophyMissionSection } from './components/PhilosophyMissionSection.tsx';
import { FacingLegalProblemSection } from './components/FacingLegalProblemSection.tsx';
import { WhyTrustUsSection } from './components/WhyTrustUsSection.tsx';
import { ServingCitiesSection } from './components/ServingCitiesSection.tsx';
import { OverseasPakistanisSection } from './components/OverseasPakistanisSection.tsx';
import { FAQSection } from './components/FAQSection.tsx';
import { ContactAppointmentSection } from './components/ContactAppointmentSection.tsx';
import { Footer } from './components/Footer.tsx';
import { AppointmentModal } from './components/AppointmentModal.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalLawyer, setModalLawyer] = useState<string | undefined>(undefined);
  const [modalService, setModalService] = useState<string | undefined>(undefined);

  const handleOpenAppointment = () => {
    setModalLawyer(undefined);
    setModalService(undefined);
    setModalOpen(true);
  };

  const handleBookLawyer = (lawyerName: string) => {
    setModalLawyer(lawyerName);
    setModalService(undefined);
    setModalOpen(true);
  };

  const handleSelectPracticeArea = (areaTitle: string) => {
    setModalService(areaTitle);
    setModalLawyer(undefined);
    setModalOpen(true);
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      handleOpenAppointment();
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-800 flex flex-col font-sans selection:bg-[#c27835] selection:text-white">
      {/* Top Bar & Main Navigation */}
      <Header onOpenAppointment={handleOpenAppointment} />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero onContactClick={scrollToContact} />

        {/* About Section: Professional Legal Representation You Can Trust */}
        <AboutSection onBookNow={handleOpenAppointment} />

        {/* Founder Section: Saeed Ahmad Bhalli */}
        <FounderSection onContactClick={scrollToContact} />

        {/* Our Professional Team */}
        <TeamSection onBookLawyer={handleBookLawyer} />

        {/* Practice Areas (Deep Navy) */}
        <PracticeAreasSection onSelectPracticeArea={handleSelectPracticeArea} />

        {/* Our Commitment as a Team */}
        <CommitmentSection />

        {/* Why Choose Us / What Makes Us Different (Black background) */}
        <WhyChooseUsSection
          onConsultationClick={handleOpenAppointment}
          onQuoteClick={scrollToContact}
        />

        {/* Our Professional Philosophy & Mission */}
        <PhilosophyMissionSection />

        {/* Facing a Legal Problem? */}
        <FacingLegalProblemSection
          onConsultationClick={handleOpenAppointment}
          onContactTeamClick={scrollToContact}
        />

        {/* Why Clients Trust Us (Dark background) */}
        <WhyTrustUsSection />

        {/* Serving Cities Across Pakistan */}
        <ServingCitiesSection />

        {/* Serving Overseas Pakistanis Worldwide (Dark background) */}
        <OverseasPakistanisSection />

        {/* Frequently Asked Questions */}
        <FAQSection />

        {/* Location Map & Make Appointment Form */}
        <ContactAppointmentSection
          initialService={modalService}
          initialLawyer={modalLawyer}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Consultation Modal */}
      <AppointmentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        presetLawyer={modalLawyer}
        presetService={modalService}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
