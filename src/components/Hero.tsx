import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface HeroProps {
  onContactClick?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const bulletItems = [
    'Excellence in Advocacy',
    'Integrity in Practice',
    'Commitment to Justice',
  ];

  return (
    <section
      className="relative w-full bg-white overflow-hidden py-8 sm:py-10 lg:py-12"
      style={{ background: 'linear-gradient(to bottom, #1b2438 80%, #ffffff 80%)' }}
      id="hero"
    >
      {/* Centered Image Container: Increased downward size and reduced horizontal width on mobile only */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-[84%] sm:w-[90%] md:w-[96%] lg:w-[95%] xl:w-[94%] 2xl:w-[93%] max-w-[360px] sm:max-w-[1850px] mx-auto relative z-10 overflow-hidden shadow-none bg-black"
      >
        {/* Background Image Container */}
        <motion.div
          initial={{ opacity: 0.9 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-[430px] sm:h-[500px] md:h-[570px] lg:h-[630px] xl:h-[670px] overflow-hidden flex items-center justify-center bg-black"
        >
          {/* Mobile Hero Background Image (Only for mobile version) */}
          <img
            src="/images/qadeer_mobile_hero_bleed.png"
            alt="Qadeer Legal Chambers"
            fetchPriority="high"
            decoding="async"
            className="block sm:hidden w-full h-full object-cover object-center opacity-95 filter contrast-[1.05]"
          />

          {/* Desktop/Tablet Hero Background Image (Kept for sm and up) */}
          <img
            src="/images/hero_chambers_lobby.png"
            alt="Luxurious Qadeer Legal Chambers Lobby"
            fetchPriority="high"
            decoding="async"
            className="hidden sm:block w-full h-full object-cover object-center opacity-85 sm:opacity-90 filter contrast-[1.05]"
          />

          {/* Vignette Gradient Scrim for Enhanced Text Legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 sm:from-black/85 via-black/35 sm:via-black/55 to-black/15 sm:to-black/30 pointer-events-none" />

          {/* Ambient Warm Golden Aura Glow behind content */}
          <motion.div
            animate={{
              opacity: [0.25, 0.45, 0.25],
              scale: [1, 1.06, 1],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute top-1/4 left-10 sm:left-24 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#c57d3c]/20 blur-3xl pointer-events-none"
          />
        </motion.div>

        {/* Content Overlay directly on the hero image */}
        <div className="absolute inset-0 flex items-center z-10 pointer-events-none">
          <div className="w-full px-5 sm:px-12 md:px-16 lg:px-20 xl:px-24">
            <div className="max-w-xl sm:max-w-2xl space-y-4 sm:space-y-6 lg:space-y-7 pointer-events-auto ml-0 sm:ml-6 md:ml-12 lg:ml-20 xl:ml-28">
              {/* Decorative Subtle Accent Tag */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2"
              >
                <div className="w-8 sm:w-12 h-[2px] bg-[#c57d3c]" />
                <span className="text-[10px] sm:text-xs font-sans uppercase tracking-[0.25em] text-[#d9904d] font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span>Advocates High Court</span>
                </span>
              </motion.div>

              {/* Main Headline: Advocates & Legal Consultants */}
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif-display font-bold text-2xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.65rem] tracking-tight text-white leading-[1.14] sm:leading-[1.12] drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]"
              >
                Advocates &amp; Legal Consultants
              </motion.h1>

              {/* 3 Bullets with Cascading Entrance & Hover Interactive Glide */}
              <motion.ul
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      delayChildren: 0.35,
                      staggerChildren: 0.12,
                    },
                  },
                }}
                className="space-y-2 sm:space-y-2.5 lg:space-y-3"
              >
                {bulletItems.map((item, idx) => (
                  <motion.li
                    key={idx}
                    variants={{
                      hidden: { opacity: 0, x: -18 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                      },
                    }}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-base md:text-[18px] lg:text-[19px] font-serif-display font-semibold text-white tracking-wide drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)] cursor-default group"
                  >
                    <motion.span
                      whileHover={{ scale: 1.4 }}
                      className="text-[#c57d3c] group-hover:text-white transition-colors text-sm sm:text-base md:text-lg font-serif select-none shrink-0 leading-none"
                    >
                      &bull;
                    </motion.span>
                    <span className="group-hover:text-neutral-100 transition-colors">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>

              {/* Working CONTACT US Button with Direct WhatsApp Link */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="pt-1 sm:pt-2"
              >
                <motion.a
                  whileHover={{
                    scale: 1.04,
                    y: -2,
                    backgroundColor: '#af6625',
                    boxShadow: '0 8px 30px rgba(197, 125, 60, 0.5)',
                  }}
                  whileTap={{ scale: 0.97 }}
                  href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20consult%20with%20an%20advocate."
                  target="_blank"
                  rel="noreferrer"
                  className="relative overflow-hidden group bg-[#c57d3c] text-white text-[11px] sm:text-xs md:text-[13px] font-sans font-bold tracking-[0.18em] sm:tracking-[0.2em] px-6 sm:px-9 py-3 sm:py-4 rounded-[2px] uppercase transition-all shadow-[0_4px_24px_rgba(197,125,60,0.35)] active:scale-98 cursor-pointer inline-flex items-center justify-center gap-2.5 border border-[#e08e48]/30"
                  aria-label="Contact Qadeer Legal Chambers"
                >
                  {/* Shimmer Light Reflection */}
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                  <span>CONTACT US</span>
                </motion.a>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
