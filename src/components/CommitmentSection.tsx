import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

export const CommitmentSection: React.FC = () => {
  const commitments = [
    'Professional and ethical legal representation',
    'Strategic and practical legal solutions',
    'Dedicated case management and client support',
    'Thorough legal research and preparation',
    'Responsive communication and confidentiality',
    'Strong courtroom advocacy and legal guidance',
    'United by Professionalism. Driven by Excellence.',
  ];

  return (
    <section className="py-20 lg:py-24 bg-white overflow-hidden" id="commitment">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Text & Checklist with Staggered Scroll Entrance */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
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
                Our Commitment as a Team
              </h2>
            </div>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600">
              The legal team at Qadeer Legal Chambers works collaboratively to ensure that every client receives:
            </p>

            {/* Checklist with Sequential Stagger */}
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
              className="space-y-2.5 pt-1"
            >
              {commitments.map((item, index) => (
                <motion.li
                  key={index}
                  variants={{
                    hidden: { opacity: 0, x: -16 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.45 } },
                  }}
                  whileHover={{ x: 6 }}
                  className="flex items-start gap-3 transition-colors group cursor-default"
                >
                  <motion.div
                    whileHover={{ scale: 1.25 }}
                    className="mt-0.5 text-[#c27835] shrink-0"
                  >
                    <ShieldCheck className="w-4 h-4 fill-[#c27835]/15" />
                  </motion.div>
                  <span className="text-xs sm:text-[13.5px] font-medium text-neutral-800 group-hover:text-[#c27835] transition-colors">
                    {item}
                  </span>
                </motion.li>
              ))}
            </motion.ul>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 pt-2 text-justify">
              Our team remains committed to upholding the highest standards of legal practice while delivering trusted advocacy and result-oriented legal services with integrity, competence, and dedication.
            </p>
          </motion.div>

          {/* Right Column: Collaborative Legal Team Photo with Scale Reveal */}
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
              className="relative max-w-[440px] w-full rounded-xs overflow-hidden shadow-xl border border-neutral-100"
            >
              <img
                src="/images/commitment_team_new.jpg"
                alt="Qadeer Legal Chambers Legal Team in conference room discussing case law"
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
