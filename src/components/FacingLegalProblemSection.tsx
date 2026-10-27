import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

interface FacingLegalProblemSectionProps {
  onConsultationClick?: () => void;
  onContactTeamClick?: () => void;
}

export const FacingLegalProblemSection: React.FC<FacingLegalProblemSectionProps> = () => {
  const col1 = [
    'Civil & Criminal Litigation',
    'Bail & Trial Matters',
    'Family & Matrimonial Disputes',
    'Property & Revenue Issues',
    'Constitutional Petitions',
    'Corporate & Commercial Matters',
    'Taxation & Financial Disputes',
  ];

  const col2 = [
    'Succession & Inheritance Cases',
    'Legal Documentation & Agreements',
    'Overseas Pakistani Legal Assistance',
  ];

  return (
    <section className="py-20 lg:py-24 bg-white border-t border-neutral-100 overflow-hidden" id="legal-problem">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Office Plaque Entrance Photo */}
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
                src="/images/legal_problem_desk_new.jpg"
                alt="Qadeer Legal Chambers Legal Consultation Desk with Scales of Justice and Case Briefs"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-103"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Text & 2-Column List */}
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
                Facing a Legal Problem?
              </h2>
            </div>

            <div className="space-y-3">
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                Whether you are dealing with complex litigation, criminal proceedings, family disputes,
                property conflicts, taxation matters, constitutional issues, or corporate legal concerns, Qadeer
                Legal Chambers is prepared to provide experienced legal guidance and effective
                representation.
              </p>

              <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                Our legal team is committed to assisting clients with professionalism, discretion, and
                strategic advocacy while ensuring that every matter receives the attention and dedication it
                deserves.
              </p>
            </div>

            <div className="pt-2">
              <div className="text-xs sm:text-[13px] font-bold text-neutral-900 mb-3 uppercase tracking-wider">
                We Assist Clients In:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-[13px] text-neutral-700">
                {/* Column 1 */}
                <ul className="space-y-2">
                  {col1.map((item, idx) => (
                    <motion.li
                      key={idx}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-2 cursor-default transition-transform"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c27835] shrink-0" />
                      <span className="hover:text-neutral-900 transition-colors">{item}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Column 2 */}
                <ul className="space-y-2">
                  {col2.map((item, idx) => (
                    <motion.li
                      key={idx}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-2 cursor-default transition-transform"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c27835] shrink-0" />
                      <span className="hover:text-neutral-900 transition-colors">{item}</span>
                    </motion.li>
                  ))}

                  <li className="pt-3 flex flex-col gap-2.5">
                    <motion.a
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20book%20a%20consultation%20for%20my%20legal%20problem."
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#c27835] hover:text-[#af6625] font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <span>Book a Consultation</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20speak%20with%20your%20legal%20advocacy%20team."
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#c27835] hover:text-[#af6625] font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <span>Speak With Our Legal Team</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </motion.a>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
