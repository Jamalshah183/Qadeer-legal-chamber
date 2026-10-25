import React from 'react';

export const WhyTrustUsSection: React.FC = () => {
  const trustPoints = [
    'Extensive Litigation & Courtroom Experience',
    'Professional & Ethical Legal Representation',
    'Strategic and Results-Driven Advocacy',
    'Personalized Legal Solutions',
    'Strong Institutional Reputation',
    'Commitment to Confidentiality & Client Interests',
    'Dedicated Representation Before All Legal Forums',
  ];

  return (
    <section className="py-20 lg:py-24 bg-black text-white" id="why-trust-us">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Title & Trust Bullets */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-serif font-bold text-white leading-tight">
              Why Clients Trust Us
            </h2>

            <ul className="space-y-3 pt-2">
              {trustPoints.map((point, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c27835] shrink-0" />
                  <span className="text-xs sm:text-[13.5px] font-medium text-neutral-200">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Law Firm Conference Room Interior */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative max-w-[480px] w-full rounded-xs overflow-hidden shadow-2xl border border-neutral-800">
              <img
                src="/images/why_trust_interior.jpg"
                alt="Saeed & Associates Executive Law Consultation Chambers"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
