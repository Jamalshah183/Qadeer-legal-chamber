import React from 'react';
import { motion } from 'motion/react';
import { Shield, Globe, Scale, Gavel, CheckCircle } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface TeamSectionProps {
  onBookLawyer?: (lawyerName: string) => void;
}

export const TeamSection: React.FC<TeamSectionProps> = () => {
  const teamMembers = [
    {
      name: 'Mian Qadeer Hussain',
      role: 'Founder & CEO',
      subRole: 'Advocate High Court',
      image: '/images/founder_mian_qadeer_hussain_new.png',
      specializations: ['High Court Litigation', 'Dispute Resolution', 'Strategic Advisory'],
      description:
        'Advocate High Court practicing in Pakistan with extensive experience in civil, criminal, constitutional, and commercial litigation, legal drafting, and corporate advisory work.',
      badgeIcon: Shield,
    },
    {
      name: 'Arfan Shahzad',
      role: 'Advocate',
      subRole: 'Immigration & International Law',
      image: '/images/lawyer_arfan_shahzad.jpg',
      specializations: ['Immigration Law', 'Study & Student Visa', 'International Law'],
      description:
        'A professional and experienced lawyer specializing in Immigration Law, Study and Student Visa and International Law. Dedicated to providing professional legal advice, protecting clients’ interests, and achieving optimal legal outcomes.',
      badgeIcon: Globe,
    },
    {
      name: 'Mian Muhammad Saqlain',
      role: 'Advocate High Court',
      subRole: 'Advocate High Court',
      image: '/images/mian_muhammad_saqlain_new.png',
      specializations: ['Constitutional Petitions', 'Civil Suits', 'Criminal Defense'],
      description:
        'Advocate High Court with profound expertise in constitutional petitions, civil trials, criminal defense, and appellate advocacy in the High Court and subordinate judiciary.',
      badgeIcon: Scale,
    },
    {
      name: 'Malik Inaam Ul Haq Awan',
      role: 'Advocate High Court',
      subRole: 'Advocate High Court',
      image: '/images/malik_inaam.png',
      specializations: ['Commercial Litigation', 'Banking Recovery', 'Property & Land Laws'],
      description:
        'Advocate High Court specializing in commercial litigation, banking disputes, complex property cases, and corporate legal representation with a meticulous approach.',
      badgeIcon: Gavel,
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#faf9f8] border-t border-neutral-100" id="team">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center space-y-2.5 mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c27835]">
            LEGAL LEADERSHIP
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-serif font-bold text-neutral-900">
            Our Professional Team
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl mx-auto font-normal">
            Dedicated legal counsel offering courtroom excellence, immigration solutions, constitutional advocacy, and corporate advisory.
          </p>
        </motion.div>

        {/* Team Cards Grid (2x2) with Full-Height Portrait Visibility */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 max-w-5xl mx-auto">
          {teamMembers.map((member, index) => {
            const BadgeIcon = member.badgeIcon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.75, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xs overflow-hidden border border-neutral-200 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col group"
              >
                {/* Full-Height Portrait Photo Container with Zero Occlusion */}
                <div className="relative aspect-[3/4] sm:aspect-[4/5] overflow-hidden bg-neutral-900 border-b border-neutral-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top filter contrast-[1.03] transition-transform duration-700 group-hover:scale-[1.03]"
                  />

                  {/* Elegant Floating Top Badge */}
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-xs border border-white/15 text-white flex items-center gap-2 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-[#c57d3c]" />
                    <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-neutral-100">
                      {member.subRole}
                    </span>
                  </div>

                  {/* Subtle Corner Icon */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-[#d9904d] border border-white/15 shadow-lg">
                    <BadgeIcon className="w-4 h-4" />
                  </div>
                </div>

                {/* Body Content with Refined Typography */}
                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between space-y-5">
                  <div className="space-y-3.5">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c27835] block mb-1">
                        {member.role}
                      </span>
                      <h3 className="font-serif font-bold text-2xl sm:text-[1.65rem] text-neutral-900 leading-tight group-hover:text-[#c27835] transition-colors">
                        {member.name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 text-justify">
                      {member.description}
                    </p>

                    {/* Specialization Tags */}
                    <div className="pt-1">
                      <div className="text-[11px] font-semibold text-neutral-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-[#c27835]" />
                        <span>Key Practice Areas:</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {member.specializations.map((spec, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[11px] font-medium bg-[#faf7f4] text-neutral-800 border border-neutral-200/80 px-3 py-1 rounded-xs"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Consult on WhatsApp Button with Original WhatsApp Icon */}
                  <div className="pt-3">
                    <motion.a
                      whileHover={{ scale: 1.02, backgroundColor: '#af6625' }}
                      whileTap={{ scale: 0.98 }}
                      href={`https://wa.me/923006140042?text=${encodeURIComponent(
                        `Hello Qadeer Legal Chambers, I would like to consult with ${member.name} (${member.subRole}).`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-[#c27835] text-white text-xs font-bold py-3.5 px-6 rounded-xs tracking-wider uppercase transition-colors shadow-sm cursor-pointer flex items-center justify-center gap-2.5"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>CONSULT ON WHATSAPP</span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
