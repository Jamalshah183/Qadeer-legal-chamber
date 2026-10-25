import React from 'react';
import { Eye } from 'lucide-react';

export const PhilosophyMissionSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-white" id="philosophy">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Our Professional Philosophy */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-serif font-bold text-neutral-900 leading-tight">
              Our Professional
              <br />
              Philosophy
            </h2>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600">
              At Qadeer Legal Chambers, our philosophy is founded upon three core principles:
            </p>

            <div className="space-y-4 pt-1">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-neutral-900 font-bold text-xs sm:text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                  <span>Legal Excellence</span>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-600 pl-3.5 text-justify">
                  Delivering legal services of the highest professional standard through rigorous preparation,
                  in-depth legal research, and strategic advocacy.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-neutral-900 font-bold text-xs sm:text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                  <span>Institutional Integrity</span>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-600 pl-3.5 text-justify">
                  Upholding strict professional ethics, confidentiality, accountability, and transparency in
                  every client engagement.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Two Bronze Cards (Vision & Mission) */}
          <div className="lg:col-span-6 space-y-5">
            {/* Top Vision Card */}
            <div className="bg-[#b56e2f] hover:bg-[#a36125] transition-colors p-6 rounded-xs shadow-md text-white">
              <div className="text-white/90 mb-3">
                <Eye className="w-7 h-7 stroke-[1.5]" />
              </div>
              <h3 className="font-serif font-bold text-base sm:text-lg text-white mb-2">
                This is the heading
              </h3>
              <p className="text-xs text-white/90 leading-relaxed font-sans">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper
                mattis, pulvinar dapibus leo.
              </p>
            </div>

            {/* Bottom Mission Card */}
            <div className="bg-[#b56e2f] hover:bg-[#a36125] transition-colors p-6 sm:p-7 rounded-xs shadow-md text-white">
              <h3 className="font-serif font-bold text-base sm:text-lg text-white mb-3">
                Our Mission
              </h3>
              <ul className="space-y-2 text-xs text-white/90 leading-relaxed font-sans">
                <li className="flex items-start gap-2">
                  <span className="text-white mt-0.5">•</span>
                  <span>To provide exceptional and result-oriented legal services.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white mt-0.5">•</span>
                  <span>To uphold the principles of justice, integrity, and professionalism.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white mt-0.5">•</span>
                  <span>To deliver strategic and practical legal solutions.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white mt-0.5">•</span>
                  <span>To protect the rights and interests of our clients.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white mt-0.5">•</span>
                  <span>
                    To maintain long-term relationships built upon trust, reliability, and professional
                    excellence.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
