import React from 'react';

export const ServingCitiesSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-white" id="cities">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Office Plaque / Building Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative max-w-[440px] w-full rounded-xs overflow-hidden shadow-lg border border-neutral-100">
              <img
                src="/images/serving_cities_photo.jpg"
                alt="Saeed & Associates Office Location Sialkot"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right Column: Narrative & City Bullets */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-serif font-bold text-neutral-900 leading-tight">
              Serving Cities Across Pakistan
            </h2>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
              Our firm regularly provides legal services, consultancy, and representation in matters relating
              to civil, criminal, constitutional, family, taxation, corporate, and property law in the
              following cities and surrounding regions:
            </p>

            <ul className="space-y-2 pt-1 text-xs sm:text-[13.5px] font-medium text-neutral-800">
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                <span>Sialkot</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                <span>Lahore</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
