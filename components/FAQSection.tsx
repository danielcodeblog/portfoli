import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQS } from '../constants';
import { ASSETS } from '../src/assets';

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [imgError, setImgError] = useState(false);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="bg-[#EFECE6] text-[#111418] py-20 md:py-28 px-6 md:px-12 lg:px-16 overflow-hidden select-none"
    >
      <div className="max-w-[1440px] mx-auto space-y-12 md:space-y-14">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2 border-b border-black/10 pb-8"
        >
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF4D12] block font-semibold">
            06 · FAQ
          </span>
          <h2
            className="font-heading font-black tracking-tighter uppercase leading-[0.9]"
            style={{
              fontSize: 'clamp(2.75rem, 5.5vw, 5.25rem)',
              textWrap: 'balance',
            }}
          >
            Everything You Need to Know
          </h2>
        </motion.div>

        {/* 2-Column Balanced Layout: Accordion + Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Clean Rounded-2xl Accordion */}
          <div className="lg:col-span-7 space-y-4 flex flex-col justify-center">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white rounded-2xl border border-black/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full py-5 px-6 sm:px-7 flex items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D12] group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-heading font-black text-lg sm:text-xl uppercase tracking-tight text-[#111418] group-hover:text-[#FF4D12] transition-colors pr-4">
                      {item.question}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'border-[#FF4D12] bg-[#FF4D12] text-white'
                          : 'border-black/15 text-[#111418] group-hover:border-[#FF4D12] group-hover:text-[#FF4D12]'
                      }`}
                    >
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex"
                      >
                        <Plus className="w-4 h-4" />
                      </motion.span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-7 pb-6 pt-0 border-t border-black/5">
                          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed pt-4">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex"
          >
            <div className="w-full min-h-[380px] lg:h-full rounded-3xl overflow-hidden shadow-xl bg-[#111418]">
              {!imgError ? (
                <img
                  src={ASSETS.images.faqPortrait}
                  alt="Daniel Samuel — yourtchguy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-[center_18%] transform hover:scale-[1.03] transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#111418] p-8 text-center">
                  <span className="font-heading font-black text-2xl uppercase text-white/60">
                    yourtchguy Studio
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
