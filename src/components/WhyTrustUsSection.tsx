import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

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
    <section className="py-20 lg:py-24 bg-black text-white overflow-hidden" id="why-trust-us">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Title & Trust Bullets with Staggered Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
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
                Why Clients Trust Us
              </h2>
            </div>

            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08, delayChildren: 0.15 },
                },
              }}
              className="space-y-3 pt-2"
            >
              {trustPoints.map((point, index) => (
                <motion.li
                  key={index}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.45 } },
                  }}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-3 transition-colors cursor-default group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c27835] group-hover:scale-150 transition-transform shrink-0" />
                  <span className="text-xs sm:text-[13.5px] font-medium text-neutral-200 group-hover:text-white transition-colors">
                    {point}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right Column: Law Firm Executive Chamber Photo with Reveal */}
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
                src="/images/why_trust_chamber_new.jpg"
                alt="Qadeer Legal Chambers Executive Consultation Office"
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
