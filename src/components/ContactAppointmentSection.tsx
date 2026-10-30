import React from 'react';
import { motion } from 'motion/react';
import { MapPin, ExternalLink, Clock, Phone, ArrowRight } from 'lucide-react';

interface ContactAppointmentSectionProps {
  initialService?: string;
  initialLawyer?: string;
}

export const ContactAppointmentSection: React.FC<ContactAppointmentSectionProps> = () => {
  const phoneNumber = '+92 300 6140042';
  const redirectUrl =
    'https://wa.me/923006140042?text=Hello%20Qadeer%20Legal%20Chambers%2C%20I%20would%20like%20to%20consult%20with%20an%20advocate%20regarding%20a%20legal%20matter.';

  const quickTopics = [
    { label: 'High Court & Civil Litigation', text: 'Hello Qadeer Legal Chambers, I need legal representation in High Court / Civil Litigation.' },
    { label: 'Criminal & Bail Matters', text: 'Hello Qadeer Legal Chambers, I need urgent legal assistance regarding a Criminal / Bail matter.' },
    { label: 'Immigration & International Law', text: 'Hello Qadeer Legal Chambers, I would like to consult with Arfan Shahzad Advocate regarding Immigration and Visas.' },
    { label: 'Succession & Property Dispute', text: 'Hello Qadeer Legal Chambers, I need legal assistance regarding a Property / Succession matter.' },
  ];

  return (
    <section className="py-20 lg:py-24 bg-white overflow-hidden border-t border-neutral-100" id="contact">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Location Map with Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ duration: 0.25 }}
              className="relative rounded-xs overflow-hidden shadow-xl border border-neutral-200 group bg-neutral-100 min-h-[420px]"
            >
              <iframe
                title="Qadeer Legal Chambers Location Map - District Courts Sialkot"
                src="https://maps.google.com/maps?q=Qadeer%20Law%20Firm,%20District%20Courts,%20Sialkot,%20Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-[420px] sm:h-[480px] lg:h-[500px] border-0 block"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Chamber Address & Interactive Map Badge */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs px-3.5 py-2.5 rounded-xs shadow-md border border-neutral-200 text-xs max-w-[280px] z-10 space-y-2">
                <div>
                  <div className="font-bold text-neutral-900 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#c27835] shrink-0" />
                    <span>Sialkot Office</span>
                  </div>
                  <div className="text-[11px] text-neutral-600 mt-0.5 leading-snug">
                    Office No 163.A, District Courts, Sialkot, 51310, Pakistan
                  </div>
                </div>
                <div className="border-t border-neutral-200 pt-1.5">
                  <div className="font-bold text-neutral-900 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#c27835] shrink-0" />
                    <span>Lahore Office</span>
                  </div>
                  <div className="text-[11px] text-neutral-600 mt-0.5 leading-snug">
                    Suite No 13, Third Floor, Sadiq Plaza, The Mall, Lahore
                  </div>
                </div>
              </div>

              {/* Direct Link to Original Google Maps */}
              <div className="absolute bottom-4 right-4 z-10">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://maps.app.goo.gl/5tTbdJ3DX2rig2DU7"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white hover:bg-[#faf7f4] text-neutral-800 text-[11px] font-semibold px-3 py-1.5 rounded-xs shadow-md border border-neutral-200 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3 text-[#c27835]" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Direct Contact Hub */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="bg-[#faf9f8] border border-neutral-200 rounded-xs p-6 sm:p-9 shadow-lg space-y-6">
              {/* Header */}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#c27835]/15 text-[#c27835] text-xs font-bold uppercase tracking-wider mb-2">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Immediate Consultation</span>
                </div>
                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-neutral-900 leading-tight">
                  Reach Out to Qadeer Legal Chambers
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                  No lengthy forms to fill. Click the button below to connect with our legal team directly for immediate counsel and confidential legal assistance.
                </p>
              </div>

              {/* Highlighted Primary Direct Action */}
              <div>
                <motion.a
                  whileHover={{ scale: 1.02, backgroundColor: '#af6625' }}
                  whileTap={{ scale: 0.98 }}
                  href={redirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-[#c27835] text-white font-bold text-sm sm:text-base py-4 px-6 rounded-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-3 transition-colors cursor-pointer"
                >
                  <Phone className="w-5 h-5" />
                  <span>Contact Us: {phoneNumber}</span>
                </motion.a>
                <p className="text-[11.5px] text-center text-neutral-500 mt-2">
                  * Official chamber inquiries &amp; client consultations receive priority legal attention.
                </p>
              </div>

              {/* Quick Topic Prompts that redirect to chat directly */}
              <div className="pt-2 border-t border-neutral-200">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-700 block mb-2.5">
                  Select a Legal Topic to Start Consultation:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {quickTopics.map((topic, idx) => (
                    <motion.a
                      key={idx}
                      whileHover={{ scale: 1.02, x: 2 }}
                      whileTap={{ scale: 0.98 }}
                      href={`https://wa.me/923006140042?text=${encodeURIComponent(topic.text)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-white hover:bg-[#faf7f4] border border-neutral-200/90 p-2.5 rounded-xs text-xs font-medium text-neutral-800 flex items-center justify-between transition-colors shadow-2xs group"
                    >
                      <span className="group-hover:text-[#c27835] transition-colors">{topic.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#c27835] shrink-0" />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Chamber Details & Offices */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-neutral-600 border-t border-neutral-200">
                <div className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#c27835] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-neutral-800 block">Chamber Hours:</span>
                    <span>Mon – Sat: 9:00 AM – 7:00 PM</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#c27835] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-neutral-800 block">Our Offices:</span>
                    <span className="block text-[11px]">Sialkot: District Courts</span>
                    <span className="block text-[11px]">Lahore: Sadiq Plaza, The Mall</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
