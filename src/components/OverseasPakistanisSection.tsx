import React from 'react';
import { motion } from 'motion/react';
import { Globe, ShieldCheck, ArrowRight } from 'lucide-react';

export const OverseasPakistanisSection: React.FC = () => {
  const internationalServicesCol1 = [
    'Pakistani-law research and legal opinions',
    'Local litigation and dispute support',
    'Due diligence and title investigations',
    'Contract review and Pakistani-law advice',
    'Property and real-estate investigations',
  ];

  const internationalServicesCol2 = [
    'Corporate and commercial assistance',
    'Arbitration and dispute support',
    'Evidence and document review',
    'Legal drafting and research',
    'Local representation and coordination with Pakistani counsel',
  ];

  const countries = [
    { name: 'United Kingdom', flag: '🇬🇧' },
    { name: 'United States', flag: '🇺🇸' },
    { name: 'Canada', flag: '🇨🇦' },
    { name: 'Saudi Arabia', flag: '🇸🇦' },
    { name: 'United Arab Emirates', flag: '🇦🇪' },
    { name: 'European Union', flag: '🇪🇺' },
  ];

  return (
    <section className="py-16 lg:py-20 bg-black text-white overflow-hidden" id="overseas">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: International Counsel & Services */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <div>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 40 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="h-[2.5px] bg-[#c27835] mb-2.5"
              />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c27835] block mb-1">
                INTERNATIONAL COUNSEL
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
                Your Pakistan Legal Partner
              </h2>
            </div>

            <div className="space-y-2 text-xs sm:text-[13px] text-neutral-300 leading-relaxed text-justify">
              <p>
                International law firms and overseas clients frequently require reliable local knowledge when a matter involves Pakistan.
              </p>
              <p>
                Qadeer Legal Chambers provides Pakistan-law support and local counsel services to foreign law firms, businesses, institutions and individuals.
              </p>
            </div>

            {/* Our International Counsel Services May Include */}
            <div className="bg-neutral-900/90 border border-neutral-800 rounded-xs p-4 sm:p-4.5 space-y-2.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#d9904d] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#c27835]" />
                <span>Our International Counsel Services May Include:</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-neutral-200">
                <ul className="space-y-1.5">
                  {internationalServicesCol1.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c27835] mt-1 shrink-0" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="space-y-1.5">
                  {internationalServicesCol2.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c27835] mt-1 shrink-0" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="pt-2 border-t border-neutral-800/80 text-[11.5px] sm:text-xs text-neutral-300 italic leading-relaxed">
                We work with overseas counsel to provide clear, commercially focused and dependable assistance in matters connected with Pakistan.
              </p>
            </div>

            {/* Client Facilitation Across Jurisdictions */}
            <div className="pt-1">
              <p className="text-[11px] font-medium text-neutral-400 mb-2 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#c27835]" />
                <span>We regularly facilitate clients and co-counsel residing in:</span>
              </p>

              <div className="flex flex-wrap gap-2">
                {countries.map((c, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1.5 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-xs text-[11px] font-medium text-neutral-200 cursor-default"
                  >
                    <span>{c.flag}</span>
                    <span>{c.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Office Photo & Bronze International Desk Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4 flex flex-col justify-start"
          >
            {/* Consultation Suite Image */}
            <div className="relative rounded-xs overflow-hidden shadow-2xl border border-neutral-800 group">
              <div className="relative h-52 sm:h-56 overflow-hidden bg-neutral-900">
                <img
                  src="/images/overseas_consult_new.jpg"
                  alt="Overseas Client Consultation Suite with Live Video Conference and International Power of Attorney"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-3.5 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#d9904d]">
                  Global Client Desk
                </span>
                <span className="text-xs sm:text-[13px] font-serif font-bold text-white leading-tight">
                  Remote Representation &amp; Direct Local Counsel
                </span>
              </div>
            </div>

            {/* Bronze International Desk Card */}
            <motion.div
              whileHover={{ y: -2 }}
              className="bg-[#b56e2f] hover:bg-[#a36125] transition-colors p-4 sm:p-5 rounded-xs shadow-md text-white cursor-default space-y-3"
            >
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-white/90 shrink-0" />
                <h3 className="font-serif font-bold text-sm sm:text-base text-white">
                  Pakistan Local Counsel Desk
                </h3>
              </div>
              <p className="text-xs text-white/95 leading-relaxed font-sans">
                Providing responsive time-zone coordination, legal due diligence, title investigations, and High Court advocacy for international firms and overseas individuals without requiring cross-border travel.
              </p>

              <div className="pt-1">
                <motion.a
                  whileHover={{ scale: 1.02, backgroundColor: '#af6625' }}
                  whileTap={{ scale: 0.98 }}
                  href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20am%20inquiring%20about%20your%20International%20Counsel%20and%20Pakistan-law%20support%20services."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-[#96551b] hover:bg-[#824613] text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-xs transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>CONNECT WITH INTERNATIONAL COUNSEL</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
