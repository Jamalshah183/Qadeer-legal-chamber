import React from 'react';
import { motion } from 'motion/react';
import { Award, Scale, BookOpen } from 'lucide-react';

interface FounderSectionProps {
  onContactClick: () => void;
}

export const FounderSection: React.FC<FounderSectionProps> = ({ onContactClick }) => {
  return (
    <section className="py-20 lg:py-24 bg-white border-t border-neutral-100" id="founder">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Text & Credentials */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c27835] block mb-1.5">
                FOUNDER &amp; PRINCIPAL
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-serif font-bold text-neutral-900 leading-tight">
                Mian Qadeer Hussain
              </h2>
              <div className="text-sm sm:text-base font-semibold text-neutral-800 mt-1 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c27835]" />
                <span>Advocate High Court</span>
              </div>
            </div>

            {/* Core Competencies badges */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs bg-neutral-100 text-neutral-800 px-3 py-1.5 rounded-xs font-medium">
                <Scale className="w-3.5 h-3.5 text-[#c27835]" />
                <span>Litigation &amp; Courtroom Advocacy</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs bg-neutral-100 text-neutral-800 px-3 py-1.5 rounded-xs font-medium">
                <BookOpen className="w-3.5 h-3.5 text-[#c27835]" />
                <span>Legal Drafting &amp; Advisory</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs bg-neutral-100 text-neutral-800 px-3 py-1.5 rounded-xs font-medium">
                <Award className="w-3.5 h-3.5 text-[#c27835]" />
                <span>Dispute Resolution</span>
              </span>
            </div>

            <div className="space-y-4 pt-1">
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                Founder and Principal of Qadeer Legal Chambers, Mian Qadeer Hussain is an Advocate High Court practising in Pakistan, with extensive experience in litigation, legal drafting, dispute resolution and advisory work.
              </p>

              <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                The Chambers is built upon a commitment to professional integrity, meticulous preparation and strong advocacy.
              </p>

              <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                His practice combines traditional courtroom advocacy with a modern approach to legal research, client communication and cross-border legal cooperation.
              </p>
            </div>

            <div className="pt-3">
              <button
                onClick={onContactClick}
                className="bg-[#c27835] hover:bg-[#af6625] text-white text-xs font-bold tracking-widest px-8 py-3.5 rounded-xs uppercase transition-all shadow-md active:scale-98 cursor-pointer"
              >
                CONTACT US
              </button>
            </div>
          </div>

          {/* Right Column: Founder Framed Portrait Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-[420px] w-full rounded-xs overflow-hidden shadow-2xl bg-black border border-neutral-200"
            >
              <img
                src="/images/founder_mian_qadeer_hussain.jpg"
                alt="Mian Qadeer Hussain - Founder & Principal, Advocate High Court"
                className="w-full h-auto object-cover object-top"
              />
              {/* Subtle elegant caption banner */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-5 text-white">
                <div className="font-serif font-bold text-lg leading-tight">
                  Mian Qadeer Hussain
                </div>
                <div className="text-xs text-[#d9904d] font-sans font-medium tracking-wider uppercase mt-0.5">
                  Advocate High Court &bull; Founder &amp; Principal
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
