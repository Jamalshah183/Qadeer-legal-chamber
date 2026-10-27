import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Phone, ChevronDown, Menu, X, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

interface HeaderProps {
  onOpenAppointment?: () => void;
}

export const Header: React.FC<HeaderProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const practiceServices = [
    'Succession, Probate & Inheritance Cases',
    'Service & Employment Litigation',
    'Arbitration & Alternative Dispute Resolution',
    'Civil & Criminal Litigation',
    'Family & Matrimonial Disputes',
    'Corporate & Commercial Law',
    'Taxation & Banking Disputes',
    'Overseas Pakistani Legal Assistance',
  ];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="w-full sticky top-0 z-50 shadow-sm bg-white"
    >
      {/* Desktop Navigation Layout */}
      <div className="hidden md:flex w-full items-stretch">
        {/* Left Brand Block: Solid Black Container with Qadeer Legal Chambers Logo */}
        <motion.a
          href="#"
          whileHover={{ backgroundColor: '#050505' }}
          className="bg-black shrink-0 flex items-center justify-center px-6 lg:px-8 py-2.5 border-r border-neutral-900 group relative overflow-hidden"
          aria-label="Qadeer Legal Chambers Home"
        >
          <motion.img
            src="/images/qadeer_logo_nobg.png"
            alt="Qadeer Legal Chambers"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            className="h-20 lg:h-24 w-auto object-contain transition-transform"
          />
        </motion.a>

        {/* Right Column: Top Bar + Main Nav Bar */}
        <div className="flex-1 flex flex-col justify-between">
          {/* Top Black Bar */}
          <div className="bg-black text-white text-xs py-2.5 px-6 lg:px-10 flex items-center justify-between border-b border-neutral-850">
            {/* Hours & Phone with Gold/Amber Icons */}
            <div className="flex items-center gap-6 text-neutral-300">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center gap-2"
              >
                <Clock className="w-3.5 h-3.5 text-[#c57d3c]" />
                <span className="font-sans text-[12px] lg:text-[13px] text-neutral-200">
                  Mon – Sat 9:00 AM – 7:00 PM
                </span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#c57d3c]" />
                <a
                  href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20consult%20with%20an%20advocate."
                  target="_blank"
                  rel="noreferrer"
                  className="font-sans text-[12px] lg:text-[13px] text-neutral-200 hover:text-[#c57d3c] transition-colors flex items-center gap-1.5"
                  title="Contact Qadeer Legal Chambers"
                >
                  <span className="text-neutral-400 font-normal">Direct Line:</span>
                  <span className="font-semibold text-white">+92 300 6140042</span>
                </a>
              </motion.div>
            </div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-3.5 text-neutral-300"
            >
              <span className="text-[12px] lg:text-[13px] text-neutral-200 font-sans">
                Follow us on :
              </span>
              <div className="flex items-center gap-3 text-neutral-200">
                <motion.a
                  whileHover={{ scale: 1.2, color: '#c57d3c' }}
                  whileTap={{ scale: 0.9 }}
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5 fill-current" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.2, color: '#c57d3c' }}
                  whileTap={{ scale: 0.9 }}
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-3.5 h-3.5 fill-current" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.2, color: '#c57d3c' }}
                  whileTap={{ scale: 0.9 }}
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5 fill-current" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.2, color: '#c57d3c' }}
                  whileTap={{ scale: 0.9 }}
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Main White Navbar */}
          <div className="bg-white flex-1 flex items-center justify-between px-6 lg:px-10 py-3.5">
            {/* Primary Nav Links */}
            <nav className="flex items-center gap-10 lg:gap-14">
              <a
                href="#"
                className="group relative text-xs uppercase tracking-[0.18em] font-semibold text-[#c57d3c] transition-colors py-1"
              >
                <span>HOME</span>
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#c57d3c]" />
              </a>

              {/* Services Dropdown with Smooth Animation */}
              <div
                className="relative"
                onMouseEnter={() => setServicesDropdownOpen(true)}
                onMouseLeave={() => setServicesDropdownOpen(false)}
              >
                <a
                  href="#practice-areas"
                  className="group relative text-xs uppercase tracking-[0.18em] font-semibold text-neutral-900 hover:text-[#c57d3c] transition-colors flex items-center gap-1.5 py-1"
                >
                  <span>SERVICES</span>
                  <motion.span
                    animate={{ rotate: servicesDropdownOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
                  </motion.span>
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c57d3c] transition-all duration-300 group-hover:w-full" />
                </a>

                <AnimatePresence>
                  {servicesDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-full left-0 mt-1 w-72 bg-white shadow-2xl rounded-xs border border-neutral-100 py-2.5 z-50 overflow-hidden"
                    >
                      {practiceServices.map((service, idx) => (
                        <motion.a
                          key={idx}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.03, duration: 0.2 }}
                          href="#practice-areas"
                          className="block px-4 py-2.5 text-xs text-neutral-700 hover:bg-[#faf7f4] hover:text-[#c57d3c] hover:translate-x-1 transition-all"
                        >
                          {service}
                        </motion.a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="#contact"
                className="group relative text-xs uppercase tracking-[0.18em] font-semibold text-neutral-900 hover:text-[#c57d3c] transition-colors py-1"
              >
                <span>CONTACT</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c57d3c] transition-all duration-300 group-hover:w-full" />
              </a>
            </nav>

            {/* CONTACT US Button with Direct WhatsApp Link */}
            <motion.a
              whileHover={{ scale: 1.04, backgroundColor: '#a86124' }}
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20hire%20your%20legal%20services."
              target="_blank"
              rel="noreferrer"
              className="relative overflow-hidden group bg-[#be7332] text-white text-xs lg:text-[13px] font-bold px-7 lg:px-8 py-3.5 rounded-[2px] flex items-center gap-2.5 uppercase tracking-[0.16em] transition-all shadow-md active:scale-98 cursor-pointer"
            >
              {/* Shimmer light sweep */}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
              <span>CONTACT US</span>
            </motion.a>
          </div>
        </div>
      </div>

      {/* Mobile Header (Under md screens) */}
      <div className="md:hidden bg-black text-white px-4 sm:px-6 py-3.5 sm:py-4 min-h-[96px] flex items-center justify-between border-b border-neutral-900">
        <a href="#" className="flex items-center gap-2">
          <motion.img
            src="/images/qadeer_logo_nobg.png"
            alt="Qadeer Legal Chambers"
            whileHover={{ scale: 1.04 }}
            className="h-20 sm:h-24 max-h-[90px] w-auto object-contain transition-transform"
          />
        </a>

        <div className="flex items-center gap-3">
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20hire%20your%20legal%20services."
            target="_blank"
            rel="noreferrer"
            className="relative overflow-hidden group bg-[#be7332] hover:bg-[#a86124] text-white text-[11.5px] font-bold px-3.5 py-2.5 rounded-[2px] uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-600 pointer-events-none" />
            <span>CONTACT US</span>
          </motion.a>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-200 hover:text-white"
            aria-label="Toggle menu"
          >
            <motion.div animate={{ rotate: mobileMenuOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Navigation Drawer with Smooth Slide/Fade */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-white border-b border-neutral-200 px-6 py-5 space-y-4 shadow-2xl"
          >
            <div className="text-xs text-neutral-500 flex items-center justify-between pb-2 border-b border-neutral-100">
              <span>Mon – Sat 9:00 AM – 7:00 PM</span>
              <a
                href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20consult%20with%20an%20advocate."
                target="_blank"
                rel="noreferrer"
                className="text-[#c57d3c] font-bold flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+92 300 6140042</span>
              </a>
            </div>

            <motion.a
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 }}
              href="#"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xs uppercase tracking-[0.18em] font-bold text-[#c57d3c]"
            >
              HOME
            </motion.a>
            <motion.a
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              href="#practice-areas"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xs uppercase tracking-[0.18em] font-bold text-neutral-900 hover:text-[#c57d3c]"
            >
              SERVICES
            </motion.a>
            <motion.a
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xs uppercase tracking-[0.18em] font-bold text-neutral-900 hover:text-[#c57d3c]"
            >
              CONTACT
            </motion.a>
            <motion.a
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              href="#team"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xs uppercase tracking-[0.18em] font-bold text-neutral-900 hover:text-[#c57d3c]"
            >
              OUR TEAM
            </motion.a>
            <motion.a
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xs uppercase tracking-[0.18em] font-bold text-neutral-900 hover:text-[#c57d3c]"
            >
              ABOUT US
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="pt-2"
            >
              <a
                href="https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20hire%20your%20legal%20services."
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full bg-[#be7332] hover:bg-[#a86124] text-white text-xs font-bold py-3.5 rounded-[2px] uppercase tracking-[0.16em] flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>CONTACT US (+92 300 6140042)</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
