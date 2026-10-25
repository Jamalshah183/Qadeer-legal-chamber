import React from 'react';

interface AboutSectionProps {
  onBookNow: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onBookNow }) => {
  return (
    <section className="py-20 lg:py-24 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Photo Collage with Floating Stats Card */}
          <div className="lg:col-span-5 relative">
            <div className="grid grid-cols-2 gap-3.5 items-start">
              {/* Tall left image */}
              <div className="relative rounded-xs overflow-hidden shadow-xs">
                <img
                  src="/images/about_left_tall.jpg"
                  alt="Saeed & Associates Legal Team in discussion"
                  className="w-full h-[360px] sm:h-[420px] object-cover"
                />
              </div>

              {/* Stacked two right images */}
              <div className="space-y-3.5">
                <div className="rounded-xs overflow-hidden shadow-xs">
                  <img
                    src="/images/about_top_right.jpg"
                    alt="Attorneys reviewing case files"
                    className="w-full h-[175px] sm:h-[203px] object-cover"
                  />
                </div>
                <div className="rounded-xs overflow-hidden shadow-xs">
                  <img
                    src="/images/about_bottom_right.jpg"
                    alt="Corporate law agreement signing"
                    className="w-full h-[175px] sm:h-[203px] object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Badge: 2,560 + Cases Completed */}
            <div className="absolute -bottom-6 left-4 sm:left-6 bg-white px-6 py-4 shadow-xl border border-neutral-100 flex items-center gap-3 rounded-xs">
              <div className="w-1.5 h-10 bg-[#c27835] rounded-full" />
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-neutral-900 leading-none">
                  2,560 <span className="text-[#c27835] font-normal">+</span>
                </div>
                <div className="text-xs text-neutral-500 font-medium tracking-wide mt-1">
                  Cases Completed
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Prose */}
          <div className="lg:col-span-7 space-y-5 lg:pl-6">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-serif font-bold text-neutral-900 leading-tight">
              Professional Legal Representation You Can Trust
            </h2>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
              Qadeer Legal Chambers is a distinguished full-service law firm committed to delivering
              sophisticated legal representation, strategic counsel, and comprehensive dispute resolution
              services to individuals, corporations, institutions, and overseas clients across Pakistan.
            </p>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
              Founded upon the principles of professionalism, integrity, confidentiality, and legal
              excellence, the firm has established itself as a trusted and respected name within the legal
              fraternity of Sialkot and beyond.
            </p>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
              Combining extensive courtroom experience with a modern and solution-oriented legal approach,
              the firm provides clients with practical legal strategies tailored to their unique legal and
              commercial needs. Our commitment is not merely to represent clients, but to protect their
              rights, preserve their interests, and achieve effective legal outcomes with diligence and
              distinction.
            </p>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
              At Qadeer Legal Chambers, we recognize that every legal matter carries significant
              personal, professional, and financial implications. Therefore, we approach every case with
              meticulous preparation, strategic analysis, and unwavering dedication while maintaining the
              highest standards of professional ethics and confidentiality.
            </p>

            <div className="pt-2">
              <button
                onClick={onBookNow}
                className="bg-[#c27835] hover:bg-[#af6625] text-white text-xs font-semibold tracking-widest px-7 py-3 rounded-xs uppercase transition-all shadow-sm active:scale-98"
              >
                BOOK NOW
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
