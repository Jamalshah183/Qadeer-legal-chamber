import React from 'react';
import { motion } from 'motion/react';
import { Globe } from 'lucide-react';

export const OverseasPakistanisSection: React.FC = () => {
  const countries = [
    { name: 'United Kingdom', flag: '🇬🇧' },
    { name: 'United States', flag: '🇺🇸' },
    { name: 'Canada', flag: '🇨🇦' },
    { name: 'Saudi Arabia', flag: '🇸🇦' },
    { name: 'United Arab Emirates', flag: '🇦🇪' },
  ];

  return (
    <section className="py-20 lg:py-24 bg-black text-white overflow-hidden" id="overseas">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Worldwide Representation */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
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
              <h2 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-serif font-bold text-white leading-tight">
                Serving Overseas
                <br />
                Pakistanis Worldwide
              </h2>
            </div>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-300 text-justify">
              Qadeer Legal Chambers proudly assists overseas Pakistanis and international clients in
              legal matters relating to property disputes, succession, litigation management, family
              disputes, documentation, taxation, and legal representation in Pakistan.
            </p>

            <div className="pt-1">
              <p className="text-xs sm:text-[13.5px] font-medium text-neutral-300 mb-3 flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#c27835]" />
                <span>We regularly facilitate clients residing in:</span>
              </p>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
                  },
                }}
                className="flex flex-wrap gap-2.5"
              >
                {countries.map((c, index) => (
                  <motion.div
                    key={index}
                    variants={{
                      hidden: { opacity: 0, y: 15 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                    }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 hover:border-[#c27835]/50 px-3.5 py-2 rounded-xs text-xs sm:text-[13px] font-medium text-neutral-200 transition-colors cursor-default"
                  >
                    <span>{c.flag}</span>
                    <span>{c.name}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Office Photo with Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, x: 35, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-[480px] w-full rounded-xs overflow-hidden shadow-2xl border border-neutral-800"
            >
              <img
                src="/images/overseas_consult_new.jpg"
                alt="Overseas Client Consultation Suite with Live Video Conference and International Power of Attorney"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-103"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
