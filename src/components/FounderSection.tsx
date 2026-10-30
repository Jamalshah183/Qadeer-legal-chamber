import React from 'react';
import { motion } from 'motion/react';
import { Award, Scale, BookOpen, ShieldCheck, Landmark, Globe2 } from 'lucide-react';

interface FounderSectionProps {
  onContactClick?: () => void;
}

export const FounderSection: React.FC<FounderSectionProps> = () => {
  return (
    <section className="py-20 lg:py-24 bg-white border-t border-neutral-100 overflow-hidden" id="founder">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Text & Credentials with Smooth Scroll Reveal (order-2 on mobile, order-1 on desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5 order-2 lg:order-1"
          >
            <div>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-xs font-bold uppercase tracking-[0.2em] text-[#c27835] block mb-1.5"
              >
                FOUNDER &amp; PRINCIPAL
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl sm:text-3xl lg:text-[2.25rem] font-serif font-bold text-neutral-900 leading-tight"
              >
                Mian Qadeer Hussain
              </motion.h2>
              <div className="text-sm sm:text-base font-semibold text-neutral-800 mt-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c27835]" />
                <span>Advocate High Court &bull; Legal Counsel &amp; Strategist</span>
              </div>
            </div>

            {/* Core Competencies badges */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap gap-2 pt-1"
            >
              <span className="inline-flex items-center gap-1.5 text-xs bg-neutral-100 text-neutral-800 px-3 py-1.5 rounded-xs font-medium hover:bg-[#faf7f4] transition-colors">
                <Scale className="w-3.5 h-3.5 text-[#c27835]" />
                <span>Litigation &amp; Appellate Advocacy</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs bg-neutral-100 text-neutral-800 px-3 py-1.5 rounded-xs font-medium hover:bg-[#faf7f4] transition-colors">
                <Landmark className="w-3.5 h-3.5 text-[#c27835]" />
                <span>High Court Constitutional Writs</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs bg-neutral-100 text-neutral-800 px-3 py-1.5 rounded-xs font-medium hover:bg-[#faf7f4] transition-colors">
                <BookOpen className="w-3.5 h-3.5 text-[#c27835]" />
                <span>Corporate &amp; Commercial Advisory</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs bg-neutral-100 text-neutral-800 px-3 py-1.5 rounded-xs font-medium hover:bg-[#faf7f4] transition-colors">
                <Globe2 className="w-3.5 h-3.5 text-[#c27835]" />
                <span>Overseas Pakistanis Legal Protection</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs bg-neutral-100 text-neutral-800 px-3 py-1.5 rounded-xs font-medium hover:bg-[#faf7f4] transition-colors">
                <Award className="w-3.5 h-3.5 text-[#c27835]" />
                <span>Dispute Resolution &amp; Arbitration</span>
              </span>
            </motion.div>

            {/* In-depth Professional Biography */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="space-y-3.5 pt-1"
            >
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                Founder and Principal of Qadeer Legal Chambers, Mian Qadeer Hussain is an Advocate High Court practising in Pakistan with extensive experience across trial courts, appellate benches, specialized judicial tribunals, and the High Court.
              </p>

              <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                His practice covers complex civil litigation, commercial and contractual disputes, corporate governance, property matters, succession and family law, and constitutional writ petitions. He routinely advises corporate entities, commercial houses, and private clients on critical legal strategies and risk management.
              </p>

              <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                A notable cornerstone of his practice is dedicated legal advocacy for Overseas Pakistanis in the UK, North America, Europe, and the Middle East—safeguarding overseas-owned properties, resolving contentious inheritance rights, and providing trusted power-of-attorney representation without requiring clients to undertake frequent travel.
              </p>

              <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                Under his leadership, the Chambers upholds an unwavering standard of thorough statutory research, courtroom readiness, strict confidentiality, and client-centered ethical counsel.
              </p>
            </motion.div>

            {/* Key Professional Pillars / Credentials Grid */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1"
            >
              <div className="border border-neutral-200/90 rounded-xs p-3.5 bg-neutral-50/60">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#c27835] mb-1 flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5" />
                  <span>Standing</span>
                </div>
                <div className="text-xs font-semibold text-neutral-900 leading-snug">
                  Advocate High Court
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5 leading-tight">
                  Licensed across High Courts &amp; Subordinate Courts in Pakistan
                </div>
              </div>

              <div className="border border-neutral-200/90 rounded-xs p-3.5 bg-neutral-50/60">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#c27835] mb-1 flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5" />
                  <span>Global Desk</span>
                </div>
                <div className="text-xs font-semibold text-neutral-900 leading-snug">
                  Overseas Representation
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5 leading-tight">
                  Dedicated counsel for UK, USA, EU &amp; Gulf expatriates
                </div>
              </div>

              <div className="border border-neutral-200/90 rounded-xs p-3.5 bg-neutral-50/60">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#c27835] mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Practice Depth</span>
                </div>
                <div className="text-xs font-semibold text-neutral-900 leading-snug">
                  Trial &amp; Appellate
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5 leading-tight">
                  Civil, Constitutional, Corporate &amp; Family Law
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="pt-2"
            >
              <motion.a
                whileHover={{ scale: 1.04, backgroundColor: '#af6625' }}
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20consult%20with%20Mian%20Qadeer%20Hussain%20Advocate%20High%20Court."
                target="_blank"
                rel="noreferrer"
                className="bg-[#c27835] text-white text-xs font-bold tracking-widest px-8 py-3.5 rounded-xs uppercase transition-all shadow-md active:scale-98 cursor-pointer inline-flex items-center gap-2.5"
              >
                <span>CONTACT US</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column: Founder Framed Portrait Photo (order-1 on mobile so it displays at the top) */}
          <motion.div
            initial={{ opacity: 0, x: 35, scale: 0.97 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-[420px] w-full rounded-xs overflow-hidden shadow-2xl bg-black border border-neutral-200"
            >
              <img
                src="/images/founder_mian_qadeer_hussain.jpg"
                alt="Mian Qadeer Hussain - Founder & Principal, Advocate High Court"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover object-top"
              />
              {/* Subtle elegant caption banner */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 text-white">
                <div className="font-serif font-bold text-lg leading-tight">
                  Mian Qadeer Hussain
                </div>
                <div className="text-xs text-[#d9904d] font-sans font-medium tracking-wider uppercase mt-0.5">
                  Advocate High Court &bull; Founder &amp; Principal
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
