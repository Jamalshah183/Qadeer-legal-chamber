import React from 'react';
import { motion } from 'motion/react';
import { Eye, Target } from 'lucide-react';

export const PhilosophyMissionSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-white overflow-hidden" id="philosophy">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Our Professional Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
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
                Our Professional
                <br />
                Philosophy
              </h2>
            </div>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600">
              At Qadeer Legal Chambers, our philosophy is founded upon three core principles:
            </p>

            <div className="space-y-4 pt-1">
              <motion.div
                whileHover={{ x: 5 }}
                className="space-y-1 transition-transform cursor-default"
              >
                <div className="flex items-center gap-2 text-neutral-900 font-bold text-xs sm:text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c27835] shrink-0" />
                  <span>Legal Excellence</span>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-600 pl-3.5 text-justify">
                  Delivering legal services of the highest professional standard through rigorous preparation,
                  in-depth legal research, and strategic advocacy.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="space-y-1 transition-transform cursor-default"
              >
                <div className="flex items-center gap-2 text-neutral-900 font-bold text-xs sm:text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c27835] shrink-0" />
                  <span>Institutional Integrity</span>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-600 pl-3.5 text-justify">
                  Upholding strict professional ethics, confidentiality, accountability, and transparency in
                  every client engagement.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="space-y-1 transition-transform cursor-default"
              >
                <div className="flex items-center gap-2 text-neutral-900 font-bold text-xs sm:text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c27835] shrink-0" />
                  <span>Client-Centered Justice</span>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-600 pl-3.5 text-justify">
                  Ensuring responsive communication, transparent counsel, and dedicated protection of clients’ constitutional and commercial rights.
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Two Bronze Cards (Vision & Mission) */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5"
          >
            {/* Top Vision Card */}
            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.25 }}
              className="bg-[#b56e2f] hover:bg-[#a36125] transition-colors p-6 rounded-xs shadow-md text-white cursor-default"
            >
              <div className="text-white/90 mb-3 flex items-center gap-2">
                <Eye className="w-6 h-6 stroke-[1.75]" />
                <span className="text-xs uppercase tracking-widest font-bold text-white/80">Our Vision</span>
              </div>
              <h3 className="font-serif font-bold text-base sm:text-lg text-white mb-2">
                A Premier Legal Institution
              </h3>
              <p className="text-xs text-white/95 leading-relaxed font-sans">
                To be recognized as a benchmark legal institution in Pakistan, distinguished for transformative courtroom advocacy, uncompromising institutional integrity, and modern cross-border legal solutions.
              </p>
            </motion.div>

            {/* Bottom Mission Card */}
            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.25 }}
              className="bg-[#b56e2f] hover:bg-[#a36125] transition-colors p-6 sm:p-7 rounded-xs shadow-md text-white cursor-default"
            >
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-5 h-5 text-white/90" />
                <h3 className="font-serif font-bold text-base sm:text-lg text-white">
                  Our Mission
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-white/95 leading-relaxed font-sans">
                <li className="flex items-start gap-2">
                  <span className="text-white mt-0.5">•</span>
                  <span>To provide exceptional and result-oriented legal services.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white mt-0.5">•</span>
                  <span>To uphold the principles of justice, integrity, and professionalism.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white mt-0.5">•</span>
                  <span>To deliver strategic and practical legal solutions.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white mt-0.5">•</span>
                  <span>To protect the rights and interests of our clients.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white mt-0.5">•</span>
                  <span>
                    To maintain long-term relationships built upon trust, reliability, and professional excellence.
                  </span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
