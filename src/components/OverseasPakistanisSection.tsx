import React from 'react';

export const OverseasPakistanisSection: React.FC = () => {
  const countries = [
    'United Kingdom',
    'United States',
    'Canada',
    'Saudi Arabia',
    'United Arab Emirates',
  ];

  return (
    <section className="py-20 lg:py-24 bg-black text-white" id="overseas">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Worldwide Representation */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-serif font-bold text-white leading-tight">
              Serving Overseas
              <br />
              Pakistanis Worldwide
            </h2>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-300 text-justify">
              Qadeer Legal Chambers proudly assists overseas Pakistanis and international clients in
              legal matters relating to property disputes, succession, litigation management, family
              disputes, documentation, taxation, and legal representation in Pakistan.
            </p>

            <div className="pt-1">
              <p className="text-xs sm:text-[13.5px] font-medium text-neutral-300 mb-2.5">
                We regularly facilitate clients residing in:
              </p>

              <ul className="space-y-2 text-xs sm:text-[13.5px] font-medium text-neutral-200">
                {countries.map((country, index) => (
                  <li key={index} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c27835] shrink-0" />
                    <span>{country}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Office Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative max-w-[480px] w-full rounded-xs overflow-hidden shadow-2xl border border-neutral-800">
              <img
                src="/images/overseas_interior.jpg"
                alt="Overseas Client Consultation Chambers Saeed & Associates"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
