import React, { useState } from 'react';
import { MapPin, ExternalLink, CheckCircle2 } from 'lucide-react';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <section className="py-20 lg:py-24 bg-white" id="contact">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Location Map */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-xs overflow-hidden shadow-md border border-neutral-200">
              <img
                src="/images/map_sialkot.jpg"
                alt="Saeed & Associates Chamber 219 Executive Block District Courts Sialkot Location Map"
                className="w-full h-auto object-cover"
              />

              {/* Interactive Map Overlay Controls */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs px-3 py-2 rounded-xs shadow-md border border-neutral-200 text-xs">
                <div className="font-bold text-neutral-900 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#c27835]" />
                  <span>Qadeer Legal Chambers</span>
                </div>
                <div className="text-[11px] text-neutral-500">
                  Chamber No 219, Executive Block, Sialkot
                </div>
              </div>

              <div className="absolute bottom-4 right-4">
                <a
                  href="https://maps.google.com/?q=District+Courts+Sialkot+Chamber+Executive+Block"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white hover:bg-neutral-50 text-neutral-800 text-[11px] font-semibold px-3 py-1.5 rounded-xs shadow-md border border-neutral-200 flex items-center gap-1.5 transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3 text-[#c27835]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Make Appointment Form */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-neutral-200 rounded-xs p-6 sm:p-8 shadow-xs">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-neutral-900">
                    Appointment Request Received
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-neutral-900">{formData.name}</span>. Our legal
                    secretariat will contact you at <span className="font-semibold text-neutral-900">{formData.phone}</span> shortly
                    to confirm your consultation schedule.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', phone: '', email: '', details: '' });
                    }}
                    className="text-xs uppercase tracking-wider font-semibold text-[#c27835] hover:underline pt-2"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {(initialService || initialLawyer) && (
                    <div className="p-3 bg-[#c27835]/10 border border-[#c27835]/30 rounded-xs text-xs text-[#a36125] font-medium">
                      Consultation focus:{' '}
                      <span className="font-bold text-neutral-900">
                        {initialService || initialLawyer}
                      </span>
                    </div>
                  )}

                  {/* Name */}
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#c27835] focus:ring-1 focus:ring-[#c27835] placeholder:text-neutral-400 bg-neutral-50/30"
                    />
                  </div>

                  {/* Phone & Email side by side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="tel"
                        required
                        placeholder="Your Phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#c27835] focus:ring-1 focus:ring-[#c27835] placeholder:text-neutral-400 bg-neutral-50/30"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#c27835] focus:ring-1 focus:ring-[#c27835] placeholder:text-neutral-400 bg-neutral-50/30"
                      />
                    </div>
                  </div>

                  {/* Additional Details */}
                  <div>
                    <textarea
                      rows={5}
                      placeholder="Additional Details"
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full px-4 py-3 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#c27835] focus:ring-1 focus:ring-[#c27835] placeholder:text-neutral-400 bg-neutral-50/30 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#b56e2f] hover:bg-[#a36125] text-white text-xs sm:text-sm font-bold tracking-wider py-3.5 px-6 rounded-xs uppercase transition-all shadow-md active:scale-99 disabled:opacity-75"
                    >
                      {loading ? 'PROCESSING...' : 'MAKE APPOINTMENT'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
