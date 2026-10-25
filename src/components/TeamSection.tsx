import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TeamSectionProps {
  onBookLawyer: (lawyerName: string) => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ onBookLawyer }) => {
  const [carouselIndex, setCarouselIndex] = useState(0);

  const sialkotLawyers = [
    {
      name: 'Abdul Wahab Raza',
      role: 'Advocate',
      image: '/images/lawyer_abdul_wahab_raza.jpg',
    },
    {
      name: 'Shahzaman',
      role: 'Advocate',
      image: '/images/lawyer_shahzaman.jpg',
    },
    {
      name: 'MS Shawwal Afzal',
      role: 'Advocate',
      image: '/images/lawyer_shawwal_afzal.jpg',
    },
  ];

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev === 0 ? sialkotLawyers.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCarouselIndex((prev) => (prev === sialkotLawyers.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 lg:py-24 bg-white" id="team">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900">
            Our Professional Team
          </h2>
          <p className="text-sm sm:text-base font-semibold text-neutral-800">
            Practicing Lawyers in Sialkot
          </p>
        </div>

        {/* Sialkot Lawyers Row with Navigation Arrows */}
        <div className="relative max-w-5xl mx-auto mb-16">
          {/* Left Navigation Chevron Button */}
          <button
            onClick={handlePrev}
            className="absolute -left-3 sm:-left-5 top-1/3 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#c27835] hover:bg-[#af6625] text-white flex items-center justify-center shadow-lg transition-transform active:scale-95"
            aria-label="Previous lawyers"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Navigation Chevron Button */}
          <button
            onClick={handleNext}
            className="absolute -right-3 sm:-right-5 top-1/3 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#c27835] hover:bg-[#af6625] text-white flex items-center justify-center shadow-lg transition-transform active:scale-95"
            aria-label="Next lawyers"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* 3 Lawyer Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 px-4">
            {sialkotLawyers.map((lawyer, index) => (
              <div
                key={index}
                className="bg-white rounded-xs overflow-hidden border border-neutral-100 shadow-sm hover:shadow-md transition-all flex flex-col text-center"
              >
                {/* Photo with purple framed gradient background */}
                <div className="relative aspect-4/3 overflow-hidden bg-gradient-to-b from-purple-900/10 to-purple-950/20">
                  <img
                    src={lawyer.image}
                    alt={lawyer.name}
                    className="w-full h-full object-cover object-top hover:scale-102 transition-transform duration-300"
                  />
                </div>

                {/* Info & Action */}
                <div className="p-5 flex flex-col items-center flex-1">
                  <h3 className="font-serif font-bold text-lg text-neutral-900">
                    {lawyer.name}
                  </h3>
                  <p className="text-xs text-neutral-500 font-medium mt-0.5 mb-4">
                    {lawyer.role}
                  </p>
                  <button
                    onClick={() => onBookLawyer(lawyer.name)}
                    className="mt-auto bg-[#c27835] hover:bg-[#af6625] text-white text-xs font-semibold px-6 py-2.5 rounded-xs tracking-wider uppercase transition-colors shadow-xs active:scale-98"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lahore Lawyer Subhead */}
        <div className="text-center space-y-2 mb-10">
          <p className="text-sm sm:text-base font-semibold text-neutral-800">
            Practicing Lawyer in Lahore
          </p>
        </div>

        {/* Lahore Lawyer Card Centered */}
        <div className="max-w-xs mx-auto">
          <div className="bg-white rounded-xs overflow-hidden border border-neutral-100 shadow-sm hover:shadow-md transition-all flex flex-col text-center">
            <div className="relative aspect-4/3 overflow-hidden bg-gradient-to-b from-purple-900/10 to-purple-950/20">
              <img
                src="/images/lawyer_lahore.jpg"
                alt="Practicing Lawyer in Lahore"
                className="w-full h-full object-cover object-top hover:scale-102 transition-transform duration-300"
              />
            </div>
            <div className="p-5 flex flex-col items-center">
              <h3 className="font-serif font-bold text-lg text-neutral-900">
                Saeed Ahmad Bhalli
              </h3>
              <p className="text-xs text-neutral-500 font-medium mt-0.5 mb-4">
                Advocate High Court
              </p>
              <button
                onClick={() => onBookLawyer('Saeed Ahmad Bhalli (Lahore Office)')}
                className="bg-[#c27835] hover:bg-[#af6625] text-white text-xs font-semibold px-6 py-2.5 rounded-xs tracking-wider uppercase transition-colors shadow-xs active:scale-98"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
