/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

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
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-800 flex flex-col font-sans selection:bg-[#c27835] selection:text-white">
      {/* Top Bar & Main Navigation with Direct WhatsApp Hire Action */}
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* About Section: Professional Legal Representation You Can Trust */}
        <AboutSection />

        {/* Founder Section: Mian Qadeer Hussain */}
        <FounderSection />

        {/* Our Professional Team */}
        <TeamSection />

        {/* Practice Areas */}
        <PracticeAreasSection />

        {/* Our Commitment as a Team */}
        <CommitmentSection />

        {/* Why Choose Us / What Makes Us Different */}
        <WhyChooseUsSection />

        {/* Our Professional Philosophy & Mission */}
        <PhilosophyMissionSection />

        {/* Facing a Legal Problem? */}
        <FacingLegalProblemSection />

        {/* Why Clients Trust Us */}
        <WhyTrustUsSection />

        {/* Serving Cities Across Pakistan */}
        <ServingCitiesSection />

        {/* Serving Overseas Pakistanis Worldwide */}
        <OverseasPakistanisSection />

        {/* Frequently Asked Questions */}
        <FAQSection />

        {/* Sialkot Location Map & Direct WhatsApp Hub (Zero Forms) */}
        <ContactAppointmentSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Original WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
