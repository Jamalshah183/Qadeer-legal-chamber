import React, { useState } from 'react';
import { X, CheckCircle2, Shield } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetLawyer?: string;
  presetService?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  presetLawyer,
  presetService,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Sialkot',
    service: presetService || 'Civil & Criminal Litigation',
    lawyer: presetLawyer || 'Mian Qadeer Hussain',
    details: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const buildWhatsAppUrl = () => {
    const text = `Hello Qadeer Legal Chambers,\n\nName: ${formData.name || 'Client'}\nWhatsApp: ${formData.phone}\nCity: ${formData.city}\nService: ${formData.service}\nRequested Advocate: ${formData.lawyer}${formData.email ? `\nEmail: ${formData.email}` : ''}${formData.details ? `\nCase Overview: ${formData.details}` : ''}\n\nI would like to schedule a consultation via WhatsApp.`;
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

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-xs shadow-2xl border border-neutral-200 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-black text-white px-6 py-4 flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#c27835]" />
            <h3 className="font-serif font-bold text-base tracking-wide uppercase">
              Schedule Legal Consultation
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-serif font-bold text-xl text-neutral-900">
                Consultation Request Prepared
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-sm mx-auto">
                Thank you, <strong className="text-neutral-900">{formData.name}</strong>. Connect directly on WhatsApp with Qadeer Legal Chambers to finalize your consultation slot.
              </p>

              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold px-6 py-3 rounded-xs uppercase tracking-wider transition-colors shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Open WhatsApp Chat (+92 300 6140042)</span>
                </a>
              </div>

              <div>
                <button
                  onClick={handleClose}
                  className="bg-neutral-800 hover:bg-black text-white text-xs font-semibold px-6 py-2.5 rounded-xs uppercase tracking-wider cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-600 border-b border-neutral-100 pb-2">
                <span>Office No 163.A, District Courts, Sialkot</span>
                <span className="text-[#25D366] font-bold flex items-center gap-1">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp Only</span>
                </span>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tariq Mehmood"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +92 300 1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. client@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#25D366] focus:ring-1 focus:ring-[#25D366]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    City of Court / Matter
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded-xs focus:outline-none focus:border-[#25D366]"
                  >
                    <option value="Sialkot">Sialkot District Courts</option>
                    <option value="Lahore">Lahore High Court</option>
                    <option value="Overseas">Overseas Client / Online</option>
                    <option value="Other">Other City (Punjab/Pakistan)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Preferred Advocate
                  </label>
                  <select
                    value={formData.lawyer}
                    onChange={(e) => setFormData({ ...formData, lawyer: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded-xs focus:outline-none focus:border-[#25D366]"
                  >
                    <option value="Mian Qadeer Hussain">Mian Qadeer Hussain (Advocate High Court - Founder &amp; CEO)</option>
                    <option value="Arfan Shahzad">Arfan Shahzad (Advocate - Immigration &amp; International Law)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">
                  Brief Overview of Legal Matter
                </label>
                <textarea
                  rows={3}
                  placeholder="Provide brief facts regarding your dispute, appeal, or legal requirement..."
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#25D366] resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold tracking-wider py-3.5 rounded-xs uppercase transition-all shadow-md disabled:opacity-75 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{loading ? 'CONNECTING...' : 'CONTINUE ON WHATSAPP (+92 300 6140042)'}</span>
                </button>
                <p className="text-[11px] text-center text-neutral-500 pt-1">
                  * Clients reach out to Qadeer Legal Chambers exclusively via WhatsApp.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
