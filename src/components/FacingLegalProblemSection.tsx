import React from 'react';

interface FacingLegalProblemSectionProps {
  onConsultationClick: () => void;
  onContactTeamClick: () => void;
}

export const FacingLegalProblemSection: React.FC<FacingLegalProblemSectionProps> = ({
  onConsultationClick,
  onContactTeamClick,
}) => {
  return (
    <section className="py-20 lg:py-24 bg-white border-t border-neutral-100" id="legal-problem">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Office Plaque Entrance Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative max-w-[440px] w-full rounded-xs overflow-hidden shadow-lg border border-neutral-100">
              <img
                src="/images/facing_problem_entrance.jpg"
                alt="Saeed & Associates Law Firm Office Chambers Sialkot"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right Column: Text & 2-Column List */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-serif font-bold text-neutral-900 leading-tight">
              Facing a Legal Problem?
            </h2>

            <div className="space-y-3">
              <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                Whether you are dealing with complex litigation, criminal proceedings, family disputes,
                property conflicts, taxation matters, constitutional issues, or corporate legal concerns, Qadeer
                Legal Chambers is prepared to provide experienced legal guidance and effective
                representation.
              </p>

              <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                Our legal team is committed to assisting clients with professionalism, discretion, and
                strategic advocacy while ensuring that every matter receives the attention and dedication it
                deserves.
              </p>
            </div>

            <div className="pt-2">
              <div className="text-xs sm:text-[13px] font-bold text-neutral-900 mb-3">
                We Assist Clients In:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-[13px] text-neutral-700">
                {/* Column 1 */}
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                    <span>Civil &amp; Criminal Litigation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                    <span>Bail &amp; Trial Matters</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                    <span>Family &amp; Matrimonial Disputes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                    <span>Property &amp; Revenue Issues</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                    <span>Constitutional Petitions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                    <span>Corporate &amp; Commercial Matters</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                    <span>Taxation &amp; Financial Disputes</span>
                  </li>
                </ul>

                {/* Column 2 */}
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                    <span>Succession &amp; Inheritance Cases</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                    <span>Legal Documentation &amp; Agreements</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                    <span>Overseas Pakistani Legal Assistance</span>
                  </li>
                  <li className="flex items-center gap-2 pt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c27835] shrink-0" />
                    <button
                      onClick={onConsultationClick}
                      className="text-[#c27835] hover:text-[#af6625] font-semibold text-left underline decoration-[#c27835]/40 hover:decoration-[#c27835] transition-all"
                    >
                      Book a Consultation
                    </button>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c27835] shrink-0" />
                    <button
                      onClick={onContactTeamClick}
                      className="text-[#c27835] hover:text-[#af6625] font-semibold text-left underline decoration-[#c27835]/40 hover:decoration-[#c27835] transition-all"
                    >
                      Speak With Our Legal Team
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
