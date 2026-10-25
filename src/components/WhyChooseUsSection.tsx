import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';

interface WhyChooseUsSectionProps {
  onConsultationClick: () => void;
  onQuoteClick: () => void;
}

export const WhyChooseUsSection: React.FC<WhyChooseUsSectionProps> = ({
  onConsultationClick,
  onQuoteClick,
}) => {
  return (
    <section className="py-20 lg:py-24 bg-black text-white" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Image with Attached Phone Strip */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-xs overflow-hidden shadow-2xl">
              <img
                src="/images/different_lawyers_photo.jpg"
                alt="Advocates analyzing case legal arguments"
                className="w-full h-auto object-cover"
              />

              {/* Call to Ask Question Strip */}
              <div className="bg-black/95 border border-neutral-800 p-4 sm:p-5 flex items-center gap-3.5 shadow-2xl">
                <div className="w-10 h-10 rounded-full bg-[#c27835]/20 flex items-center justify-center text-[#c27835] shrink-0">
                  <Phone className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
                    Call To Ask Question
                  </div>
                  <a
                    href="tel:+923009610497"
                    className="text-base sm:text-lg font-bold text-white hover:text-[#c27835] transition-colors"
                  >
                    +92 300 9610497
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Cards Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#c27835]">
                Why Choose Us
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-serif font-bold text-white mt-1">
                What Makes Us Different
              </h2>
            </div>

            {/* Bronze Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Card 1 */}
              <div className="bg-[#b56e2f] hover:bg-[#a36125] transition-colors p-5 rounded-xs shadow-md">
                <h3 className="font-serif font-bold text-sm sm:text-[15px] text-white mb-2 leading-snug">
                  Distinguished Leadership
                </h3>
                <p className="text-xs text-white/90 leading-relaxed">
                  The firm is led by Saeed Ahmad Bhalli, whose leadership as President of the District Bar
                  Association Sialkot reflects professional credibility, institutional trust, and extensive legal
                  experience.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-[#b56e2f] hover:bg-[#a36125] transition-colors p-5 rounded-xs shadow-md">
                <h3 className="font-serif font-bold text-sm sm:text-[15px] text-white mb-2 leading-snug">
                  Professional Integrity &amp; Confidentiality
                </h3>
                <p className="text-xs text-white/90 leading-relaxed">
                  Integrity remains the foundation of our practice. We maintain the highest standards of
                  professional ethics, confidentiality, transparency, and accountability in every legal matter we
                  undertake.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-[#b56e2f] hover:bg-[#a36125] transition-colors p-5 rounded-xs shadow-md">
                <h3 className="font-serif font-bold text-sm sm:text-[15px] text-white mb-2 leading-snug">
                  Client-Centered Representation
                </h3>
                <p className="text-xs text-white/90 leading-relaxed">
                  Every client receives personalized attention, responsive communication, and tailored legal
                  solutions designed to meet their individual objectives and legal needs.
                </p>
              </div>

              {/* Card 4 */}
              <div className="bg-[#b56e2f] hover:bg-[#a36125] transition-colors p-5 rounded-xs shadow-md">
                <h3 className="font-serif font-bold text-sm sm:text-[15px] text-white mb-2 leading-snug">
                  Strong Courtroom Presence
                </h3>
                <p className="text-xs text-white/90 leading-relaxed">
                  Our firm is recognized for disciplined advocacy, effective legal argumentation, and confident
                  courtroom representation before various courts and legal forums.
                </p>
              </div>

              {/* Card 5 (Full width) */}
              <div className="sm:col-span-2 bg-[#b56e2f] hover:bg-[#a36125] transition-colors p-5 rounded-xs shadow-md">
                <h3 className="font-serif font-bold text-sm sm:text-[15px] text-white mb-2 leading-snug">
                  Commitment Beyond Litigation
                </h3>
                <p className="text-xs text-white/90 leading-relaxed">
                  We believe effective legal service extends beyond court proceedings. Our firm remains committed
                  to long-term client relationships, preventive legal guidance, and strategic legal solutions.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onConsultationClick}
                className="bg-[#c27835] hover:bg-[#af6625] text-white text-xs font-semibold tracking-widest px-7 py-3.5 rounded-xs uppercase transition-all shadow-md active:scale-98"
              >
                FREE CONSULTATION
              </button>

              <button
                onClick={onQuoteClick}
                className="bg-transparent border border-neutral-700 hover:border-neutral-500 text-white text-xs font-semibold tracking-widest px-7 py-3.5 rounded-xs uppercase transition-all flex items-center gap-2 active:scale-98"
              >
                <span>GET A QUOTE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
