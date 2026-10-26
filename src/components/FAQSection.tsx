import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  // Initially open FAQ 1 and FAQ 7 as seen in the reference screenshot
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    faq_1: true,
    faq_7: true,
  });

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const leftFAQs = [
    {
      id: 'faq_1',
      question: 'What types of legal services does Qadeer Legal Chambers provide?',
      answer:
        'Our firm provides services in civil, criminal, constitutional, taxation, property, family, corporate, banking, succession, and overseas legal matters.',
    },
    {
      id: 'faq_2',
      question: 'Do you provide legal services for Overseas Pakistanis?',
      answer:
        'Yes, we specialize in providing dedicated representation and advisory services for overseas Pakistanis, including power of attorney execution, property dispute resolution, succession certificates, and comprehensive litigation management across Pakistan.',
    },
    {
      id: 'faq_3',
      question: 'Is my information kept confidential?',
      answer:
        'Strict attorney-client confidentiality and professional ethics are fundamental to our practice. All consultations, case documents, and personal details remain completely confidential and secure.',
    },
    {
      id: 'faq_4',
      question: 'Do you handle urgent legal matters and bail cases?',
      answer:
        'Yes, our litigation department handles urgent bail matters, including pre-arrest, post-arrest, and interim protective bails before the Magistrates, Sessions Courts, and the High Court on an expedited basis.',
    },
  ];

  const rightFAQs = [
    {
      id: 'faq_5',
      question: 'Can your firm represent clients before higher courts?',
      answer:
        'Yes, led by Advocate High Court Mian Qadeer Hussain, our senior advocates regularly represent clients before the Lahore High Court, Special Tribunals, and appellate forums throughout Pakistan.',
    },
    {
      id: 'faq_6',
      question: 'Do you provide legal drafting and documentation services?',
      answer:
        'Yes, our team drafts bespoke corporate agreements, partnership deeds, wills, gift deeds, conveyance deeds, power of attorney, and statutory legal notices with thorough precision.',
    },
    {
      id: 'faq_7',
      question: 'How are legal fees determined?',
      answer:
        'Legal fees depend upon the nature, complexity, urgency, and scope of the legal matter. Our firm maintains transparency regarding consultation and professional charges.',
    },
  ];

  const renderFAQ = (item: { id: string; question: string; answer: string }, idx: number) => {
    const isOpen = !!openIds[item.id];
    return (
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, delay: idx * 0.08 }}
        className="border border-neutral-200/90 rounded-xs overflow-hidden shadow-xs"
      >
        {/* Accordion Header */}
        <button
          onClick={() => toggleFAQ(item.id)}
          className={`w-full p-4 sm:p-5 flex items-center justify-between text-left transition-colors font-medium text-xs sm:text-[13px] leading-snug cursor-pointer ${
            isOpen
              ? 'bg-[#b56e2f] text-white'
              : 'bg-white text-neutral-800 hover:bg-neutral-50'
          }`}
        >
          <span className="font-semibold pr-3">{item.question}</span>
          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.25 }}
            className="shrink-0"
          >
            <ChevronDown className={`w-4 h-4 ${isOpen ? 'text-white' : 'text-neutral-500'}`} />
          </motion.span>
        </button>

        {/* Accordion Body with Smooth Height Animation */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden bg-white"
            >
              <div className="p-5 border-t border-neutral-100 text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                {item.answer}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <section className="py-20 lg:py-24 bg-[#faf9f8] overflow-hidden" id="faq">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Section Header with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-center space-y-2 mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#c27835]">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900">
            Popular Questions
          </h2>
        </motion.div>

        {/* 2-Column FAQs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-6xl mx-auto">
          {/* Left Column */}
          <div className="space-y-4">{leftFAQs.map((faq, idx) => renderFAQ(faq, idx))}</div>

          {/* Right Column */}
          <div className="space-y-4">{rightFAQs.map((faq, idx) => renderFAQ(faq, idx))}</div>
        </div>
      </div>
    </section>
  );
};
