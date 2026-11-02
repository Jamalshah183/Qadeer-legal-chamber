import React from 'react';
import { motion } from 'motion/react';
import { Eye, Target, Scale, Shield, Award, ArrowRight } from 'lucide-react';

export const PhilosophyMissionSection: React.FC = () => {
  const philosophyPillars = [
    {
      title: 'Legal Excellence',
      desc: 'Rigorous statutory research, courtroom readiness, and strategic advocacy.',
      icon: Scale,
    },
    {
      title: 'Institutional Integrity',
      desc: 'Uncompromising professional ethics, confidentiality, and transparent counsel.',
      icon: Shield,
    },
    {
      title: 'Client-Centered Justice',
      desc: 'Dedicated protection of constitutional, commercial, and personal rights.',
      icon: Award,
    },
  ];

  return (
    <section className="py-14 lg:py-18 bg-white border-t border-neutral-100 overflow-hidden" id="philosophy">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Focused Legal Advocacy & Core Pillars */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <div>
              <div className="h-[2px] w-10 bg-[#c27835] mb-2" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c27835] block mb-1">
                OUR PHILOSOPHY &amp; APPROACH
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900 leading-tight">
                Facing a Legal Problem?
              </h2>
            </div>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
              Whether navigating complex litigation, property disputes, family matters, constitutional petitions, or corporate advisory, Qadeer Legal Chambers provides decisive courtroom advocacy, thorough statutory research, and confidential legal protection.
            </p>

            {/* 3 Core Philosophical Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {philosophyPillars.map((pillar, pIdx) => {
                const PillarIcon = pillar.icon;
                return (
                  <motion.div
                    key={pIdx}
                    whileHover={{ y: -2 }}
                    className="border border-neutral-200/90 rounded-xs p-3 bg-neutral-50/70 hover:bg-white hover:border-[#c27835]/50 transition-all"
                  >
                    <div className="flex items-center gap-1.5 text-neutral-900 font-bold text-xs mb-1">
                      <PillarIcon className="w-3.5 h-3.5 text-[#c27835] shrink-0" />
                      <span>{pillar.title}</span>
                    </div>
                    <p className="text-[11px] text-neutral-600 leading-snug">
                      {pillar.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Direct Consultation Action */}
            <div className="pt-2">
              <motion.a
                whileHover={{ scale: 1.02, backgroundColor: '#af6625' }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20consult%20with%20an%20advocate%20regarding%20a%20legal%20matter."
                target="_blank"
                rel="noreferrer"
                className="bg-[#c27835] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xs transition-colors shadow-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>BOOK A LEGAL CONSULTATION</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Desk Photo & Streamlined Vision/Mission */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-3.5"
          >
            {/* Consultation Desk Image */}
            <div className="relative w-full h-44 sm:h-48 rounded-xs overflow-hidden shadow-md border border-neutral-200 bg-neutral-900 group">
              <img
                src="/images/legal_problem_desk_new.jpg"
                alt="Qadeer Legal Chambers Consultation Desk with Law Case Files"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-3.5 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#d9904d]">
                  Qadeer Legal Chambers
                </span>
                <span className="text-xs font-serif font-bold text-white leading-tight">
                  Ethical Advocacy &bull; Dedicated Legal Counsel
                </span>
              </div>
            </div>

            {/* Combined Clean Vision & Mission Card */}
            <div className="bg-[#b56e2f] text-white p-4 sm:p-4.5 rounded-xs shadow-sm space-y-2.5">
              <div>
                <div className="flex items-center gap-1.5 text-white/90 text-xs font-bold uppercase tracking-wider mb-1">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Our Vision</span>
                </div>
                <p className="text-xs text-white/95 leading-relaxed font-sans">
                  To be recognized as a benchmark legal institution in Pakistan distinguished for transformative courtroom advocacy and uncompromising integrity.
                </p>
              </div>

              <div className="pt-2 border-t border-white/20">
                <div className="flex items-center gap-1.5 text-white/90 text-xs font-bold uppercase tracking-wider mb-1">
                  <Target className="w-3.5 h-3.5" />
                  <span>Our Mission</span>
                </div>
                <p className="text-xs text-white/95 leading-relaxed font-sans">
                  Delivering strategic and result-oriented legal solutions while safeguarding clients' constitutional, commercial, and personal interests.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
