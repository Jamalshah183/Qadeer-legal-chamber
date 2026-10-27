import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Gavel, Scale, FileText, ShieldAlert, Users, Building2, Landmark, Briefcase } from 'lucide-react';

interface PracticeAreasSectionProps {
  onSelectPracticeArea?: (areaTitle: string) => void;
}

export const PracticeAreasSection: React.FC<PracticeAreasSectionProps> = () => {
  const allAreas = [
    {
      title: 'Succession, Probate & Inheritance Cases',
      description: 'Administration of estates, legal heirship certificates, succession certificates, and probate disputes.',
      icon: Scale,
    },
    {
      title: 'Service & Employment Litigation',
      description: 'Representation in civil service tribunals, labor courts, service appeals, and wrongful termination matters.',
      icon: Gavel,
    },
    {
      title: 'Arbitration & Alternative Dispute Resolution',
      description: 'Mediation, out-of-court settlements, and commercial arbitration ensuring swift dispute resolution.',
      icon: Briefcase,
    },
    {
      title: 'Civil & Criminal Litigation',
      description: 'Comprehensive trial and appellate advocacy across all trial courts, sessions courts, and High Court.',
      icon: Landmark,
    },
    {
      title: 'Property & Revenue Law',
      description: 'Land title verification, demarcation disputes, revenue appeals, partition suits, and registry matters.',
      icon: Building2,
    },
    {
      title: 'Family & Matrimonial Disputes',
      description: 'Khula, divorce settlements, child custody, guardianship, maintenance petitions, and dower recovery.',
      icon: Users,
    },
    {
      title: 'Corporate & Commercial Advisory',
      description: 'Company incorporation, contract drafting, joint venture agreements, regulatory compliance, and M&A.',
      icon: FileText,
    },
    {
      title: 'Taxation & Financial Disputes',
      description: 'Income tax, sales tax tribunals, banking recovery suits, and financial fraud defense.',
      icon: ShieldAlert,
    },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const itemsPerPage = 3;

  const handlePrev = () => {
    setDirection(-1);
    setStartIndex((prev) => (prev === 0 ? allAreas.length - itemsPerPage : Math.max(0, prev - 1)));
  };

  const handleNext = useCallback(() => {
    setDirection(1);
    setStartIndex((prev) => (prev + itemsPerPage >= allAreas.length ? 0 : prev + 1));
  }, [allAreas.length, itemsPerPage]);

  // Periodic auto-move animation for the cards
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  const visibleAreas = allAreas.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section className="py-20 lg:py-24 bg-[#0a1128] text-white overflow-hidden" id="practice-areas">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Header with Scroll Revealing Animation */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-center space-y-2 mb-14"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#c27835]">
            Practice Areas
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Our Practice Areas
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl mx-auto font-normal">
            Qadeer Legal Chambers provides comprehensive legal services in the following areas:
          </p>
        </motion.div>

        {/* Practice Areas Slider/Grid with Arrows */}
        <div className="relative max-w-6xl mx-auto px-12 sm:px-16 md:px-20">
          {/* Left Arrow */}
          <motion.button
            whileHover={{ scale: 1.12, backgroundColor: '#af6625' }}
            whileTap={{ scale: 0.92 }}
            onClick={handlePrev}
            className="absolute left-1 sm:left-2 md:left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-[#c27835] text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            aria-label="Previous practice areas"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>

          {/* Right Arrow */}
          <motion.button
            whileHover={{ scale: 1.12, backgroundColor: '#af6625' }}
            whileTap={{ scale: 0.92 }}
            onClick={handleNext}
            className="absolute right-1 sm:right-2 md:right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-[#c27835] text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            aria-label="Next practice areas"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>

          {/* Cards Grid with Staggered Scroll Entrance & Spring Hover */}
          <div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence mode="wait" custom={direction}>
              {visibleAreas.map((area, idx) => {
                const Icon = area.icon;
                return (
                  <motion.div
                    key={`${startIndex}-${idx}`}
                    custom={direction}
                    initial={{ opacity: 0, x: direction > 0 ? 55 : -55, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: direction > 0 ? -55 : 55, scale: 0.98 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -8, transition: { duration: 0.25 } }}
                    className="bg-white text-neutral-900 rounded-xs p-8 shadow-xl flex flex-col items-center text-center justify-between min-h-[300px] border border-neutral-100 group transition-shadow duration-300 hover:shadow-2xl"
                  >
                    {/* Outline Icon with Hover Rotate */}
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 6 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                      className="text-[#c27835] mb-5 group-hover:text-[#a86124] transition-colors"
                    >
                      <Icon className="w-12 h-12 stroke-[1.25]" />
                    </motion.div>

                    {/* Title */}
                    <h3 className="font-serif font-bold text-base sm:text-lg text-neutral-900 mb-6 leading-snug group-hover:text-[#c27835] transition-colors">
                      {area.title}
                    </h3>

                    {/* Direct WhatsApp Consultation Button */}
                    <motion.a
                      whileHover={{ scale: 1.05, backgroundColor: '#af6625' }}
                      whileTap={{ scale: 0.95 }}
                      href={`https://wa.me/923006140042?text=${encodeURIComponent(
                        `Hello Qadeer Legal Chambers, I need legal assistance regarding ${area.title}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-auto bg-[#c27835] text-white text-xs font-semibold px-5 py-2.5 rounded-xs tracking-wider uppercase transition-colors shadow-xs cursor-pointer inline-flex items-center gap-2"
                    >
                      <span>CONTACT US</span>
                    </motion.a>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
