import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, ExternalLink, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactAppointmentSectionProps {
  initialService?: string;
  initialLawyer?: string;
}

export const ContactAppointmentSection: React.FC<ContactAppointmentSectionProps> = ({
  initialService,
  initialLawyer,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    details: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const buildWhatsAppUrl = () => {
    const text = `Hello Qadeer Legal Chambers,\n\nName: ${formData.name || 'Client'}\nPhone: ${formData.phone || ''}${formData.email ? `\nEmail: ${formData.email}` : ''}${initialService ? `\nService: ${initialService}` : ''}${initialLawyer ? `\nAdvocate: ${initialLawyer}` : ''}${formData.details ? `\nLegal Inquiry: ${formData.details}` : ''}\n\nI would like to consult with an advocate.`;
    return `https://wa.me/923006140042?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setLoading(true);
    const waUrl = buildWhatsAppUrl();
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }, 400);
  };

  return (
    <section className="py-20 lg:py-24 bg-white overflow-hidden" id="contact">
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
              className="relative rounded-xs overflow-hidden shadow-xl border border-neutral-200 group"
            >
              <img
                src="/images/map_sialkot.jpg"
                alt="Qadeer Legal Chambers Location Map - Office No 163.A, District Courts, Sialkot, 51310, Pakistan"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-102"
              />

              {/* Interactive Map Overlay Controls */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs px-3.5 py-2.5 rounded-xs shadow-md border border-neutral-200 text-xs max-w-[280px]">
                <div className="font-bold text-neutral-900 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#c27835] shrink-0" />
                  <span>Qadeer Legal Chambers</span>
                </div>
                <div className="text-[11px] text-neutral-600 mt-0.5 leading-snug">
                  Office No 163.A, District Courts, Sialkot, 51310, Pakistan
                </div>
              </div>

              <div className="absolute bottom-4 right-4">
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

          {/* Right Column: Make Appointment Form with Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="bg-white border border-neutral-200 rounded-xs p-6 sm:p-8 shadow-md">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center space-y-4"
                >
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-neutral-900">
                    Appointment Details Prepared
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-neutral-900">{formData.name}</span>. Click the button below to connect with Qadeer Legal Chambers directly on WhatsApp.
                  </p>

                  <div className="pt-2">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold px-7 py-3.5 rounded-xs uppercase tracking-wider transition-colors shadow-md"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Chat on WhatsApp (+92 300 6140042)</span>
                    </a>
                  </div>

                  <div>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', phone: '', email: '', details: '' });
                      }}
                      className="text-xs uppercase tracking-wider font-semibold text-[#c27835] hover:underline pt-2 cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {(initialService || initialLawyer) && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-amber-50/80 border border-amber-200/60 p-3 rounded-xs text-xs text-amber-900"
                    >
                      {initialService && <div>Selected Matter: <strong>{initialService}</strong></div>}
                      {initialLawyer && <div>Requested Advocate: <strong>{initialLawyer}</strong></div>}
                    </motion.div>
                  )}

                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-[#25D366]/10 text-[#128C7E] text-[11px] font-bold uppercase tracking-wider mb-1.5">
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>WhatsApp Outreach Only</span>
                    </div>
                    <h3 className="font-serif font-bold text-xl text-neutral-900 mb-1">
                      Schedule a Consultation
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Reach out directly to Qadeer Legal Chambers via WhatsApp at <strong className="text-neutral-800">+92 300 6140042</strong>.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tariq Mehmood"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +92 300 1234567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. client@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      Brief Legal Issue / Inquiry
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Summarize your legal inquiry or case requirements..."
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366] transition-all"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02, backgroundColor: '#1ebe5d' }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#25D366] text-white text-xs font-bold py-3.5 rounded-xs uppercase tracking-widest transition-all shadow-md active:scale-98 cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{loading ? 'Opening WhatsApp...' : 'SEND INQUIRY VIA WHATSAPP (+92 300 6140042)'}</span>
                  </motion.button>
                  <p className="text-[11px] text-center text-neutral-500 pt-0.5">
                    * Qadeer Legal Chambers client communication is handled exclusively via WhatsApp.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
