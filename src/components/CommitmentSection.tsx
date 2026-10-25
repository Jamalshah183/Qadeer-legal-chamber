import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const CommitmentSection: React.FC = () => {
  const commitments = [
    'Professional and ethical legal representation',
    'Strategic and practical legal solutions',
    'Dedicated case management and client support',
    'Thorough legal research and preparation',
    'Responsive communication and confidentiality',
    'Strong courtroom advocacy and legal guidance',
    'United by Professionalism. Driven by Excellence.',
  ];

  return (
    <section className="py-20 lg:py-24 bg-white" id="commitment">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Text & Checklist */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-serif font-bold text-neutral-900 leading-tight">
              Our Commitment as a Team
            </h2>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600">
              The legal team at Qadeer Legal Chambers works collaboratively to ensure that every client receives:
            </p>

            {/* Checklist */}
            <ul className="space-y-2.5 pt-1">
              {commitments.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-0.5 text-[#c27835] shrink-0">
                    <ShieldCheck className="w-4 h-4 fill-[#c27835]/15" />
                  </div>
                  <span className="text-xs sm:text-[13.5px] font-medium text-neutral-800">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 pt-2 text-justify">
              Our team remains committed to upholding the highest standards of legal practice while delivering trusted advocacy and result-oriented legal services with integrity, competence, and dedication.
            </p>
          </div>

          {/* Right Column: Collaborative Legal Team Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative max-w-[440px] w-full rounded-xs overflow-hidden shadow-lg border border-neutral-100">
              <img
                src="/images/commitment_team_full.jpg"
                alt="Saeed & Associates Legal Team reviewing case files on laptop"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
