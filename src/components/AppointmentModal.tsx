import React, { useState } from 'react';
import { X, CheckCircle2, Shield } from 'lucide-react';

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
    lawyer: presetLawyer || 'Saeed Ahmad Bhalli',
    details: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 500);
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
            className="text-neutral-400 hover:text-white transition-colors"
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
                Consultation Request Received
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-sm mx-auto">
                Thank you, <strong className="text-neutral-900">{formData.name}</strong>. Our legal coordinator
                will contact you shortly at <strong className="text-neutral-900">{formData.phone}</strong> to confirm your slot with {formData.lawyer || 'our advocates'}.
              </p>
              <button
                onClick={handleClose}
                className="bg-[#c27835] hover:bg-[#af6625] text-white text-xs font-semibold px-6 py-2.5 rounded-xs uppercase tracking-wider"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="text-xs text-neutral-500">
                Chamber No 219, Executive Block, Sialkot &bull; Lahore High Court Chamber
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
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#c27835] focus:ring-1 focus:ring-[#c27835]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+92 300 0000000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#c27835] focus:ring-1 focus:ring-[#c27835]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#c27835] focus:ring-1 focus:ring-[#c27835]"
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
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded-xs focus:outline-none focus:border-[#c27835]"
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
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded-xs focus:outline-none focus:border-[#c27835]"
                  >
                    <option value="Saeed Ahmad Bhalli">Saeed Ahmad Bhalli (Advocate High Court)</option>
                    <option value="Abdul Wahab Raza">Abdul Wahab Raza (Advocate)</option>
                    <option value="Shahzaman">Shahzaman (Advocate)</option>
                    <option value="MS Shawwal Afzal">MS Shawwal Afzal (Advocate)</option>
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
                  className="w-full px-3.5 py-2 text-xs sm:text-sm border border-neutral-300 rounded-xs focus:outline-none focus:border-[#c27835] resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#b56e2f] hover:bg-[#a36125] text-white text-xs sm:text-sm font-bold tracking-wider py-3 rounded-xs uppercase transition-all shadow-md disabled:opacity-75"
                >
                  {loading ? 'CONFIRMING...' : 'CONFIRM APPOINTMENT'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
