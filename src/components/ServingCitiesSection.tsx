import React from 'react';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

export const ServingCitiesSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-white overflow-hidden border-t border-neutral-100" id="cities">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Courthouse Photo with Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, x: -35, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-[440px] w-full rounded-xs overflow-hidden shadow-xl border border-neutral-100"
            >
              <img
                src="/images/serving_cities_court_new.jpg"
                alt="Lahore High Court and Judicial Representation across Punjab, Pakistan"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-103"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Narrative & City Bullets */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            <div>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 40 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="h-[2.5px] bg-[#c27835] mb-3"
              />
              <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-serif font-bold text-neutral-900 leading-tight">
                Our Offices &amp; Serving Cities Across Pakistan
              </h2>
            </div>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
              Qadeer Legal Chambers maintains dedicated offices in both Sialkot and Lahore, providing comprehensive legal services, High Court representation, and professional consultancy across Punjab and Pakistan.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <motion.div
                whileHover={{ y: -2, scale: 1.02 }}
                className="bg-neutral-100 hover:bg-[#faf7f4] p-4 rounded-xs border border-neutral-200/80 transition-colors shadow-2xs space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#c27835] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-neutral-900">Sialkot Office (Principal)</span>
                </div>
                <p className="text-[11.5px] text-neutral-600 pl-6 leading-snug">
                  Office No 163.A, District Courts, Sialkot, 51310, Pakistan
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -2, scale: 1.02 }}
                className="bg-neutral-100 hover:bg-[#faf7f4] p-4 rounded-xs border border-neutral-200/80 transition-colors shadow-2xs space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#c27835] shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-neutral-900">Lahore Office</span>
                </div>
                <p className="text-[11.5px] text-neutral-600 pl-6 leading-snug">
                  Suite No 13, Third Floor, Sadiq Plaza, The Mall, Lahore
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
