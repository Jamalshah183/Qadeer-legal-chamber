import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Gavel,
  Scale,
  FileText,
  ShieldAlert,
  Users,
  Building2,
  Landmark,
  Briefcase,
  Globe,
  X,
  CheckCircle,
  Shield,
  ArrowRight,
} from 'lucide-react';

interface PracticeArea {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  leadAdvocate: string;
  jurisdiction: string;
  keyServices: string[];
  chambersCommitment: string;
}

export const PracticeAreasSection: React.FC = () => {
  const allAreas: PracticeArea[] = [
    {
      id: 'succession',
      title: 'Succession, Probate & Inheritance Cases',
      description: 'Administration of estates, legal heirship certificates, succession certificates, and probate disputes.',
      icon: Scale,
      leadAdvocate: 'Mian Qadeer Hussain & Senior Associates',
      jurisdiction: 'High Court & Civil Courts',
      keyServices: [
        'Succession Certificates & Letters of Administration',
        'Partition Suits & Ancestral Property Distribution',
        'Probate Proceedings & Will Validity Verification',
        'Overseas Heirs Special Power of Attorney',
      ],
      chambersCommitment: 'Fast-track inheritance resolution and protected family shares under statutory law.',
    },
    {
      id: 'service',
      title: 'Service & Employment Litigation',
      description: 'Representation in civil service tribunals, labor courts, service appeals, and wrongful termination matters.',
      icon: Gavel,
      leadAdvocate: 'Mian Muhammad Saqlain (Advocate High Court)',
      jurisdiction: 'Service Tribunals (PST/FST) & High Court',
      keyServices: [
        'Wrongful Termination & Departmental Inquiries',
        'Seniority, Promotion & Pay Scale Discrepancies',
        'Constitutional Writs under Article 199',
        'Pension, Gratuity & Benevolent Fund Claims',
      ],
      chambersCommitment: 'Tenacious defense of civil servants and employees against arbitrary executive actions.',
    },
    {
      id: 'arbitration',
      title: 'Arbitration & Alternative Dispute Resolution',
      description: 'Mediation, out-of-court settlements, and commercial arbitration ensuring swift dispute resolution.',
      icon: Briefcase,
      leadAdvocate: 'Mian Qadeer Hussain (Advocate High Court)',
      jurisdiction: 'Arbitration Tribunals & Commercial Benches',
      keyServices: [
        'Commercial Contract Disputes & Mediation',
        'Drafting Arbitration Agreements & Enforceability',
        'Court-Appointed Sole Arbitrator Proceedings',
        'Recognition & Enforcement of Foreign Arbitral Awards',
      ],
      chambersCommitment: 'Cost-effective, confidential out-of-court dispute resolution preserving commercial goodwill.',
    },
    {
      id: 'litigation',
      title: 'Civil & Criminal Litigation',
      description: 'Comprehensive trial and appellate advocacy across all trial courts, sessions courts, and High Court.',
      icon: Landmark,
      leadAdvocate: 'Mian Qadeer Hussain & Trial Advocates',
      jurisdiction: 'Sessions Courts, Anti-Terrorism & High Court',
      keyServices: [
        'Pre-Arrest & Post-Arrest Bail Applications',
        'Complex Civil Injunctions & Specific Performance',
        'High Court Criminal Appeals & Revisions',
        'White-Collar Crime Defense & Special Benches',
      ],
      chambersCommitment: 'Courtroom readiness, exhaustive statutory citations, and relentless litigation strategy.',
    },
    {
      id: 'property',
      title: 'Property & Revenue Law',
      description: 'Land title verification, demarcation disputes, revenue appeals, partition suits, and registry matters.',
      icon: Building2,
      leadAdvocate: 'Malik Inaam Ul Haq Awan (Advocate High Court)',
      jurisdiction: 'Board of Revenue & Civil Courts',
      keyServices: [
        'Land Title Search & Mutation (Inteqal) Verification',
        'Demarcation (Nishandehi) & Possession Suits',
        'Revenue Appeals before Commissioner & BOR',
        'Cancellation of Fraudulent Registry & Deeds',
      ],
      chambersCommitment: 'Ironclad protection of property rights against encroachers and unauthorized mutations.',
    },
    {
      id: 'family',
      title: 'Family & Matrimonial Disputes',
      description: 'Khula, divorce settlements, child custody, guardianship, maintenance petitions, and dower recovery.',
      icon: Users,
      leadAdvocate: 'Mian Muhammad Saqlain (Advocate High Court)',
      jurisdiction: 'Guardian Courts & High Court Family Benches',
      keyServices: [
        'Khula & Dissolution of Marriage Decrees',
        'Child Custody, Visitation & Guardianship',
        'Past & Future Maintenance Allowances',
        'Recovery of Dowry Articles & Dower (Haq Mehr)',
      ],
      chambersCommitment: 'Empathetic yet decisive legal representation safeguarding maternal and child interests.',
    },
    {
      id: 'corporate',
      title: 'Corporate & Commercial Advisory',
      description: 'Company incorporation, contract drafting, joint venture agreements, regulatory compliance, and M&A.',
      icon: FileText,
      leadAdvocate: 'Mian Qadeer Hussain & Corporate Team',
      jurisdiction: 'SECP, Banking Tribunals & Commercial Courts',
      keyServices: [
        'Company Incorporation & SECP Filings',
        'Vendor, Franchise & Joint Venture Contracts',
        'Employment Handbooks & Regulatory Compliance',
        'Commercial Debt Recovery & Contract Enforcement',
      ],
      chambersCommitment: 'Strategic commercial guidance ensuring regulatory compliance and commercial success.',
    },
    {
      id: 'taxation',
      title: 'Taxation & Financial Disputes',
      description: 'Income tax, sales tax tribunals, banking recovery suits, and financial fraud defense.',
      icon: ShieldAlert,
      leadAdvocate: 'Mian Qadeer Hussain & Tax Consultants',
      jurisdiction: 'FBR, Appellate Tribunal (ATIR) & High Court',
      keyServices: [
        'Income Tax & Sales Tax Assessment Appeals',
        'Banking Recovery Suits & Financial Restructuring',
        'Stay Orders against FBR Account Freezes',
        'Corporate Tax Structuring & Advisory',
      ],
      chambersCommitment: 'Decisive fiscal defense against illegal audits and disproportionate tax demands.',
    },
    {
      id: 'overseas',
      title: 'Overseas Pakistani Legal Protection',
      description: 'Specialized legal cell safeguarding overseas Pakistanis’ assets, land rights, inheritance, and business.',
      icon: Globe,
      leadAdvocate: 'Mian Qadeer Hussain (Advocate High Court)',
      jurisdiction: 'High Court Overseas Cell & District Courts',
      keyServices: [
        'Remote Power of Attorney Drafting & Legal Registration',
        'Illegal Dispossession Act (IDA) Fast-Track Eviction',
        'Asset Verification & Title Due Diligence',
        'Video-Link Court Testimony Representation',
      ],
      chambersCommitment: 'End-to-end legal representation in Pakistan without requiring clients to undertake travel.',
    },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedArea, setSelectedArea] = useState<PracticeArea | null>(null);

  // Advance by 3 cards at once
  const handlePrev = () => {
    setDirection(-1);
    setStartIndex((prev) => (prev - 3 + allAreas.length) % allAreas.length);
  };

  const handleNext = useCallback(() => {
    setDirection(1);
    setStartIndex((prev) => (prev + 3) % allAreas.length);
  }, [allAreas.length]);

  // Periodic auto-animation: transitions 3 cards smoothly
  useEffect(() => {
    if (isPaused || selectedArea !== null) return;
    const timer = setInterval(() => {
      handleNext();
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, selectedArea, handleNext]);

  // Compute the 3 currently visible areas circularly
  const visibleAreas = [
    allAreas[startIndex % allAreas.length],
    allAreas[(startIndex + 1) % allAreas.length],
    allAreas[(startIndex + 2) % allAreas.length],
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#0a1128] text-white overflow-hidden relative" id="practice-areas">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-center space-y-2 mb-8 sm:mb-10"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#c27835]">
            Practice Areas
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Our Practice Areas
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl mx-auto font-normal">
            Qadeer Legal Chambers provides comprehensive legal advocacy across specialized disciplines. Click any card below to view the complete scope of practice and legal representation.
          </p>
        </motion.div>

        {/* Practice Areas Slider/Grid with Arrows (navigating 3 at once) */}
        <div className="relative max-w-6xl mx-auto px-10 sm:px-14 md:px-16 mt-6">
          {/* Left Arrow Button */}
          <motion.button
            whileHover={{ scale: 1.12, backgroundColor: '#af6625' }}
            whileTap={{ scale: 0.92 }}
            onClick={handlePrev}
            className="absolute left-0 sm:left-1 md:left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-[#c27835] text-white flex items-center justify-center shadow-xl transition-colors cursor-pointer border border-[#e08e48]/30"
            aria-label="Previous 3 practice areas"
            title="Previous 3 practice areas"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>

          {/* Right Arrow Button */}
          <motion.button
            whileHover={{ scale: 1.12, backgroundColor: '#af6625' }}
            whileTap={{ scale: 0.92 }}
            onClick={handleNext}
            className="absolute right-0 sm:right-1 md:right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-[#c27835] text-white flex items-center justify-center shadow-xl transition-colors cursor-pointer border border-[#e08e48]/30"
            aria-label="Next 3 practice areas"
            title="Next 3 practice areas"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>

          {/* Cards Container: Animates 3 cards exiting and 3 entering */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="overflow-hidden min-h-[350px]"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`group-${startIndex}`}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 45 : -45, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction > 0 ? -45 : 45, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7"
              >
                {visibleAreas.map((area, idx) => {
                  const Icon = area.icon;
                  return (
                    <motion.div
                      key={area.id}
                      onClick={() => setSelectedArea(area)}
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="bg-white text-neutral-900 rounded-xs p-6 sm:p-7 shadow-xl flex flex-col items-center text-center justify-between min-h-[330px] border border-neutral-100 group transition-all duration-300 hover:shadow-2xl hover:border-[#c27835] cursor-pointer relative"
                    >
                      {/* Top Clickable Indicator Hint */}
                      <div className="absolute top-3.5 right-3.5 bg-neutral-100 group-hover:bg-[#c27835] text-neutral-500 group-hover:text-white px-2 py-0.5 rounded-xs text-[10px] font-semibold transition-colors flex items-center gap-1">
                        <span>Details</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </div>

                      {/* Outline Icon with Spring Rotation on Hover */}
                      <motion.div
                        whileHover={{ scale: 1.15, rotate: 6 }}
                        transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                        className="text-[#c27835] mt-2 mb-4 group-hover:text-[#af6625] transition-colors"
                      >
                        <Icon className="w-11 h-11 stroke-[1.3]" />
                      </motion.div>

                      {/* Title */}
                      <h3 className="font-serif font-bold text-base sm:text-lg text-neutral-900 mb-3 leading-snug group-hover:text-[#c27835] transition-colors">
                        {area.title}
                      </h3>

                      {/* Short Description */}
                      <p className="text-xs text-neutral-600 leading-relaxed mb-4 text-center line-clamp-3">
                        {area.description}
                      </p>

                      {/* Action Bar */}
                      <div className="w-full mt-auto pt-3 border-t border-neutral-100 flex flex-col gap-2">
                        <span className="text-[11px] font-semibold text-[#c27835] group-hover:text-[#af6625] flex items-center justify-center gap-1 transition-colors">
                          <span>View Full Scope &amp; Info</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>

                        <motion.a
                          whileHover={{ scale: 1.03, backgroundColor: '#af6625' }}
                          whileTap={{ scale: 0.97 }}
                          onClick={(e) => e.stopPropagation()}
                          href={`https://wa.me/923006140042?text=${encodeURIComponent(
                            `Hello Qadeer Legal Chambers, I need legal assistance regarding ${area.title}.`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full bg-[#c27835] text-white text-[11px] font-bold py-2 rounded-xs tracking-wider uppercase transition-colors shadow-xs cursor-pointer inline-flex items-center justify-center gap-1.5"
                          aria-label={`Contact about ${area.title}`}
                        >
                          <span>CONTACT US</span>
                        </motion.a>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* NEW WINDOW / MODAL FOR PRACTICE AREA */}
      {/* Mobile Design: strictly fits on 1 single mobile screen with NO vertical scrolling */}
      <AnimatePresence>
        {selectedArea && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedArea(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 15 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl sm:max-w-2xl bg-white text-neutral-900 rounded-xs shadow-2xl border border-neutral-200 overflow-hidden flex flex-col justify-between max-h-[92vh] sm:max-h-[88vh] p-4 sm:p-7"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-neutral-100">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xs bg-[#c27835]/15 text-[#c27835] flex items-center justify-center shrink-0">
                    <selectedArea.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#c27835] block">
                      Practice Area Overview
                    </span>
                    <h3 className="font-serif font-bold text-base sm:text-xl text-neutral-900 leading-tight">
                      {selectedArea.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedArea(null)}
                  className="p-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 hover:text-black transition-colors cursor-pointer shrink-0"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Lead Counsel & Forum Banner (Compact) */}
              <div className="my-2.5 bg-[#faf7f4] border border-[#e8dfd5] rounded-xs px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs">
                <div className="flex items-center gap-1.5 text-neutral-800">
                  <Gavel className="w-3.5 h-3.5 text-[#c27835]" />
                  <span>Lead Counsel: <strong>{selectedArea.leadAdvocate}</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-neutral-800">
                  <Landmark className="w-3.5 h-3.5 text-[#c27835]" />
                  <span>Forum: <strong>{selectedArea.jurisdiction}</strong></span>
                </div>
              </div>

              {/* Comprehensive Description */}
              <div className="mb-2.5">
                <p className="text-[11.5px] sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                  {selectedArea.description} {selectedArea.chambersCommitment}
                </p>
              </div>

              {/* Key Services & Scope Grid */}
              <div className="mb-3">
                <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                  <span>Key Representation &amp; Scope:</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                  {selectedArea.keyServices.map((service, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center gap-2 text-[10.5px] sm:text-xs text-neutral-800 bg-neutral-50/90 border border-neutral-200/80 px-2.5 py-1.5 rounded-xs"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-[#c27835] shrink-0" />
                      <span className="leading-tight">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chambers Quality Guarantee Pill (Compact) */}
              <div className="mb-3 bg-neutral-900 text-white rounded-xs px-3 py-1.5 flex items-center gap-2 text-[10px] sm:text-xs shadow-xs">
                <Shield className="w-4 h-4 text-[#c27835] shrink-0" />
                <span className="text-neutral-200 leading-tight">
                  High Court readiness, rigorous statutory citations &amp; strict client confidentiality.
                </span>
              </div>

              {/* Modal Action Buttons */}
              <div className="pt-2.5 border-t border-neutral-100 flex items-center gap-2">
                <motion.a
                  whileHover={{ scale: 1.02, backgroundColor: '#af6625' }}
                  whileTap={{ scale: 0.98 }}
                  href={`https://wa.me/923006140042?text=${encodeURIComponent(
                    `Hello Qadeer Legal Chambers, I would like to consult with an advocate regarding ${selectedArea.title}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-[#c27835] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider py-2.5 rounded-xs transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>CONSULT ADVOCATE ON WHATSAPP</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.a>

                <button
                  type="button"
                  onClick={() => setSelectedArea(null)}
                  className="px-4 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-xs transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
