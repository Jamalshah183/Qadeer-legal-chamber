import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const contactUrl =
    'https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20consult%20with%20an%20advocate.';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Tooltip speech bubble */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="mb-2 bg-white text-neutral-800 text-xs px-3.5 py-2.5 rounded-xs shadow-2xl border border-neutral-200 flex items-center gap-2 max-w-[260px]"
          >
            <div className="flex-1 leading-snug">
              <span className="font-bold text-neutral-900 block flex items-center gap-1.5">
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp Consultation</span>
              </span>
              <span className="text-[11px] text-neutral-500">Direct consultation line: +92 300 6140042</span>
            </div>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-neutral-400 hover:text-neutral-600 p-0.5 cursor-pointer"
              aria-label="Dismiss message"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <motion.a
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        href={contactUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-3 sm:px-5 sm:py-3.5 rounded-full shadow-[0_8px_25px_rgba(37,211,102,0.45)] transition-all cursor-pointer font-sans text-xs sm:text-sm font-bold tracking-wider uppercase border border-white/30 group"
        aria-label="Contact Us on WhatsApp: +92 300 6140042"
        title="Contact Us on WhatsApp: +92 300 6140042"
      >
        <div className="w-7 h-7 rounded-full bg-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
          <WhatsAppIcon className="w-4 h-4" />
        </div>
        <span>WhatsApp Us</span>
      </motion.a>
    </div>
  );
};
