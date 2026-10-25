import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Gavel, Scale, FileText, ShieldAlert, Users, Building2, Landmark, Briefcase } from 'lucide-react';

interface PracticeAreasSectionProps {
  onSelectPracticeArea: (areaTitle: string) => void;
}

export const PracticeAreasSection: React.FC<PracticeAreasSectionProps> = ({ onSelectPracticeArea }) => {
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
  const itemsPerPage = 3;

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? allAreas.length - itemsPerPage : Math.max(0, prev - 1)));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + itemsPerPage >= allAreas.length ? 0 : prev + 1));
  };

  const visibleAreas = allAreas.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section className="py-20 lg:py-24 bg-[#0a1128] text-white" id="practice-areas">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Header */}
        <div className="text-center space-y-2 mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#c27835]">
            Practice Areas
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Our Practice Areas
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl mx-auto font-normal">
            Qadeer Legal Chambers provides comprehensive legal services in the following areas:
          </p>
        </div>

        {/* Practice Areas Slider/Grid with Arrows */}
        <div className="relative max-w-5xl mx-auto">
          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#c27835] hover:bg-[#af6625] text-white flex items-center justify-center shadow-lg transition-transform active:scale-95"
            aria-label="Previous practice areas"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#c27835] hover:bg-[#af6625] text-white flex items-center justify-center shadow-lg transition-transform active:scale-95"
            aria-label="Next practice areas"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Cards Grid (White cards as in the reference) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 px-4">
            {visibleAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <div
                  key={idx}
                  className="bg-white text-neutral-900 rounded-xs p-8 shadow-xl flex flex-col items-center text-center justify-between min-h-[290px] border border-neutral-100 hover:-translate-y-1 transition-transform duration-200"
                >
                  {/* Outline Icon */}
                  <div className="text-[#c27835] mb-5">
                    <Icon className="w-12 h-12 stroke-[1.25]" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif font-bold text-base sm:text-lg text-neutral-900 mb-6 leading-snug">
                    {area.title}
                  </h3>

                  {/* Button */}
                  <button
                    onClick={() => onSelectPracticeArea(area.title)}
                    className="mt-auto bg-[#c27835] hover:bg-[#af6625] text-white text-xs font-semibold px-6 py-2.5 rounded-xs tracking-wider uppercase transition-colors shadow-xs active:scale-98"
                  >
                    Book Now
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
