import React from 'react';
import { motion } from 'motion/react';
import { Phone, ArrowRight } from 'lucide-react';

interface WhyChooseUsSectionProps {
  onConsultationClick?: () => void;
  onQuoteClick?: () => void;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = () => {
  const cards = [
    {
      title: 'Distinguished Leadership',
      text: 'The firm is led by Mian Qadeer Hussain, Advocate High Court, whose strategic advocacy reflects professional credibility, institutional trust, and extensive courtroom litigation experience.',
      fullWidth: false,
    },
    {
      title: 'Professional Integrity & Confidentiality',
      text: 'Integrity remains the foundation of our practice. We maintain the highest standards of professional ethics, confidentiality, transparency, and accountability in every legal matter we undertake.',
      fullWidth: false,
    },
    {
      title: 'Client-Centered Representation',
      text: 'Every client receives personalized attention, responsive communication, and tailored legal solutions designed to meet their individual objectives and legal needs.',
      fullWidth: false,
    },
    {
      title: 'Strong Courtroom Presence',
      text: 'Our firm is recognized for disciplined advocacy, effective legal argumentation, and confident courtroom representation before various courts and legal forums.',
      fullWidth: false,
    },
    {
      title: 'Commitment Beyond Litigation',
      text: 'We believe effective legal service extends beyond court proceedings. Our firm remains committed to long-term client relationships, preventive legal guidance, and strategic legal solutions.',
      fullWidth: true,
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-black text-white overflow-hidden" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Image with Attached Phone Strip and Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-xs overflow-hidden shadow-2xl group">
              <img
                src="/images/why_choose_lawyers_new.jpg"
                alt="Qadeer Legal Chambers Advocates analyzing case legal arguments in law library"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-103"
              />

              {/* WhatsApp Inquiry Strip */}
              <a
                href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20have%20a%20legal%20inquiry."
                target="_blank"
                rel="noreferrer"
                className="block group/wa"
              >
                <motion.div
                  whileHover={{ backgroundColor: '#050505' }}
                  className="bg-black/95 border border-neutral-800 p-4 sm:p-5 flex items-center gap-3.5 shadow-2xl transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-[#c27835]/20 flex items-center justify-center text-[#c27835] shrink-0 group-hover/wa:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
                      Direct Chamber Line
                    </div>
                    <div className="text-base sm:text-lg font-bold text-white group-hover/wa:text-[#c27835] transition-colors">
                      +92 300 6140042
                    </div>
                  </div>
                </motion.div>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Cards Grid with Staggered Scroll Animation */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#c27835]">
                Why Choose Us
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-serif font-bold text-white mt-1">
                What Makes Us Different
              </h2>
            </div>

            {/* Bronze Cards Grid with Interactive Stagger */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08, delayChildren: 0.1 },
                },
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              {cards.map((card, idx) => (
                <motion.div
                  key={idx}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                  }}
                  whileHover={{ y: -4, scale: 1.015 }}
                  className={`${
                    card.fullWidth ? 'sm:col-span-2' : ''
                  } bg-[#b56e2f] hover:bg-[#a36125] transition-colors p-5 rounded-xs shadow-md cursor-default`}
                >
                  <h3 className="font-serif font-bold text-sm sm:text-[15px] text-white mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-white/90 leading-relaxed">
                    {card.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Direct WhatsApp CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.a
                whileHover={{ scale: 1.04, backgroundColor: '#af6625' }}
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20request%20a%20free%20legal%20consultation."
                target="_blank"
                rel="noreferrer"
                className="bg-[#c27835] text-white text-xs font-semibold tracking-widest px-7 py-3.5 rounded-xs uppercase transition-all shadow-md active:scale-98 cursor-pointer inline-flex items-center gap-2.5"
              >
                <span>CONTACT US</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.04, borderColor: '#c27835', color: '#c27835' }}
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20get%20a%20fee%20quote%20for%20a%20legal%20matter."
                target="_blank"
                rel="noreferrer"
                className="bg-transparent border border-neutral-700 hover:border-[#c27835] text-white text-xs font-semibold tracking-widest px-7 py-3.5 rounded-xs uppercase transition-all inline-flex items-center gap-2 active:scale-98 cursor-pointer"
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
