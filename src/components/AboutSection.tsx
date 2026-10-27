import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

interface CountingNumberProps {
  value: number;
  duration?: number;
  delay?: number;
}

const CountingNumber: React.FC<CountingNumberProps> = ({
  value,
  duration = 1.8,
  delay = 0.45,
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, value, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, value, duration, delay]);

  return <span ref={ref}>{displayValue.toLocaleString()}</span>;
};

interface AboutSectionProps {
  onBookNow?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = () => {
  return (
    <section className="py-20 lg:py-24 bg-white overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Photo Collage with Revealing Animation & Floating Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="grid grid-cols-2 gap-3.5 items-start">
              {/* Tall left image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-xs overflow-hidden shadow-md group"
              >
                <img
                  src="/images/about_lawyer_consult_new.jpg"
                  alt="Advocate reviewing legal contract in executive chambers"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[360px] sm:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>

              {/* Stacked two right images */}
              <div className="space-y-3.5">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-xs overflow-hidden shadow-md group"
                >
                  <img
                    src="/images/about_signing_new.jpg"
                    alt="Senior attorney signing official legal agreement with fountain pen"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-[175px] sm:h-[203px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-xs overflow-hidden shadow-md group"
                >
                  <img
                    src="/images/about_advocates_corridor_new.jpg"
                    alt="Pakistani advocates in legal robes walking along High Court corridor"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-[175px] sm:h-[203px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
              </div>
            </div>

            {/* Floating Badge: 2,560 + Cases Completed with Spring Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="absolute -bottom-6 left-4 sm:left-6 bg-white px-6 py-4 shadow-2xl border border-neutral-100 flex items-center gap-3.5 rounded-xs"
            >
              <div className="w-1.5 h-10 bg-[#c27835] rounded-full" />
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-neutral-900 leading-none">
                  <CountingNumber value={2560} /> <span className="text-[#c27835] font-normal">+</span>
                </div>
                <div className="text-xs text-neutral-500 font-medium tracking-wide mt-1">
                  Cases Completed
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Narrative Prose with Staggered Revealing Animation */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-5 lg:pl-6"
          >
            <div>
              {/* Gold Accent Rule */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 44 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="h-[2.5px] bg-[#c27835] mb-3"
              />
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl sm:text-3xl lg:text-[2.15rem] font-serif font-bold text-neutral-900 leading-tight"
              >
                Professional Legal Representation You Can Trust
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify"
            >
              Qadeer Legal Chambers is a distinguished full-service law firm committed to delivering
              sophisticated legal representation, strategic counsel, and comprehensive dispute resolution
              services to individuals, corporations, institutions, and overseas clients across Pakistan.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify"
            >
              Founded upon the principles of professionalism, integrity, confidentiality, and legal
              excellence, the firm has established itself as a trusted and respected name within the legal
              fraternity of Sialkot and beyond.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify"
            >
              Combining extensive courtroom experience with a modern and solution-oriented legal approach,
              the firm provides clients with practical legal strategies tailored to their unique legal and
              commercial needs. Our commitment is not merely to represent clients, but to protect their
              rights, preserve their interests, and achieve effective legal outcomes with diligence and
              distinction.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify"
            >
              At Qadeer Legal Chambers, we recognize that every legal matter carries significant
              personal, professional, and financial implications. Therefore, we approach every case with
              meticulous preparation, strategic analysis, and unwavering dedication while maintaining the
              highest standards of professional ethics and confidentiality.
            </motion.p>

            {/* Book Now Button with Direct WhatsApp Link */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="pt-2"
            >
              <motion.a
                whileHover={{ scale: 1.04, backgroundColor: '#af6625' }}
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20book%20a%20legal%20consultation."
                target="_blank"
                rel="noreferrer"
                className="bg-[#c27835] text-white text-xs font-semibold tracking-widest px-8 py-3.5 rounded-xs uppercase transition-all shadow-md active:scale-98 cursor-pointer inline-flex items-center gap-2.5"
              >
                <span>CONTACT US</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
