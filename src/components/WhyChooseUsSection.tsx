import React from 'react';
import { motion } from 'motion/react';
import { Phone, ArrowRight, ShieldCheck, Scale, Award, Users, Landmark } from 'lucide-react';

interface WhyChooseUsSectionProps {
  onConsultationClick?: () => void;
  onQuoteClick?: () => void;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = () => {
  const distinctPillars = [
    {
      title: 'Distinguished Leadership',
      text: 'Led by Mian Qadeer Hussain, Advocate High Court, bringing extensive trial and appellate experience.',
      icon: Landmark,
    },
    {
      title: 'Uncompromising Integrity',
      text: 'Upholding strict confidentiality, professional ethics, and transparent client communication.',
      icon: ShieldCheck,
    },
    {
      title: 'Client-Centered Strategy',
      text: 'Tailored legal solutions designed around each client’s individual objectives and legal needs.',
      icon: Users,
    },
    {
      title: 'Decisive Courtroom Presence',
      text: 'Disciplined statutory research, persuasive argumentation, and confident litigation advocacy.',
      icon: Scale,
    },
  ];

  const quickTrustTags = [
    'High Court Standing',
    'Strict Confidentiality',
    'Strategic Litigation',
    'Transparent Counsel',
  ];

  return (
    <section className="py-14 lg:py-18 bg-black text-white overflow-hidden" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Image, Chamber Phone Line & Trust Tags */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-3.5"
          >
            {/* Library Photo with Attached Direct Chamber Line */}
            <div className="relative rounded-xs overflow-hidden shadow-2xl border border-neutral-800 group">
              <div className="relative h-44 sm:h-48 overflow-hidden bg-neutral-900">
                <img
                  src="/images/why_choose_lawyers_new.jpg"
                  alt="Qadeer Legal Chambers Advocates analyzing case arguments"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />
              </div>

              {/* Direct Chamber Line */}
              <a
                href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20have%20a%20legal%20inquiry."
                target="_blank"
                rel="noreferrer"
                className="block group/wa"
              >
                <div className="bg-black/95 border-t border-neutral-800 p-3 sm:p-3.5 flex items-center gap-3 transition-colors hover:bg-neutral-950">
                  <div className="w-8 h-8 rounded-full bg-[#c27835]/20 flex items-center justify-center text-[#c27835] shrink-0 group-hover/wa:scale-110 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-neutral-400 font-medium">
                      Direct Chamber Line
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white group-hover/wa:text-[#c27835] transition-colors">
                      +92 300 6140042
                    </div>
                  </div>
                </div>
              </a>
            </div>

            {/* Concise Trust Tags */}
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              {quickTrustTags.map((tag, idx) => (
                <div
                  key={idx}
                  className="bg-neutral-900/80 border border-neutral-800/90 rounded-xs px-3 py-2 flex items-center gap-2 text-xs text-neutral-300"
                >
                  <Award className="w-3.5 h-3.5 text-[#c27835] shrink-0" />
                  <span className="font-medium text-[11.5px] leading-tight">{tag}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: 4 Clean Distinct Pillars Grid */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <div>
              <div className="h-[2px] w-10 bg-[#c27835] mb-2" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#c27835]">
                Why Choose Us
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
                What Makes Us Different
              </h2>
            </div>

            {/* 4 Crisp Bronze Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {distinctPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -2 }}
                    className="bg-[#b56e2f] hover:bg-[#a36125] transition-colors p-3.5 sm:p-4 rounded-xs shadow-xs cursor-default"
                  >
                    <div className="flex items-center gap-2 mb-1.5 text-white">
                      <Icon className="w-4 h-4 text-white/90 shrink-0" />
                      <h3 className="font-serif font-bold text-xs sm:text-sm leading-snug">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-[11.5px] text-white/95 leading-relaxed font-sans">
                      {pillar.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Direct WhatsApp CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.a
                whileHover={{ scale: 1.03, backgroundColor: '#af6625' }}
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20request%20a%20free%20legal%20consultation."
                target="_blank"
                rel="noreferrer"
                className="bg-[#c27835] text-white text-[11px] font-semibold tracking-widest px-6 py-2.5 rounded-xs uppercase transition-all shadow-md active:scale-98 cursor-pointer inline-flex items-center gap-2"
              >
                <span>CONTACT US</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03, borderColor: '#c27835', color: '#c27835' }}
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20get%20a%20fee%20quote%20for%20a%20legal%20matter."
                target="_blank"
                rel="noreferrer"
                className="bg-transparent border border-neutral-700 hover:border-[#c27835] text-white text-[11px] font-semibold tracking-widest px-6 py-2.5 rounded-xs uppercase transition-all inline-flex items-center gap-1.5 active:scale-98 cursor-pointer"
              >
                <span>GET A QUOTE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
