import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { ASSETS } from '../src/assets';

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    title: 'Brand Identity',
    description:
      'Distinctive brand foundations, typography systems, color guidelines, and creative strategy engineered to command attention in competitive markets.',
    deliverables: 'Visual Systems · Typography · Brand Guidelines',
  },
  {
    number: '02',
    title: 'Web & UX Design',
    description:
      'High-performance React architectures and bespoke user interfaces built for clarity, speed, and conversion — balancing restraint with impact.',
    deliverables: 'React & Next.js · Design Systems · Responsive UI',
  },
  {
    number: '03',
    title: 'Motion & Visual Art',
    description:
      'Purposeful interaction physics, crisp micro-transitions, and editorial art direction that turn static pages into memorable digital experiences.',
    deliverables: 'Interaction Design · Prototyping · Art Direction',
  },
  {
    number: '04',
    title: 'SEO & Growth Engineering',
    description:
      'Technical SEO architecture, Core Web Vitals optimization, structured metadata, and strategic AdSense monetization built directly into the layout.',
    deliverables: 'Technical SEO · Core Web Vitals · Monetization',
  },
];

const Services: React.FC = () => {
  const [activeNumber, setActiveNumber] = useState<string>('02');
  const [imgError, setImgError] = useState(false);

  const openContact = () => {
    window.dispatchEvent(new CustomEvent('open-contact-modal'));
  };

  return (
    <section
      id="services"
      className="bg-[#EFECE6] text-[#111418] py-20 md:py-28 px-6 md:px-12 lg:px-16 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto space-y-12 md:space-y-14">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF4D12] block font-semibold">
              02 · Services
            </span>
            <h2
              className="font-heading font-black tracking-tighter uppercase leading-[0.9]"
              style={{
                fontSize: 'clamp(2.75rem, 5.5vw, 5.25rem)',
                textWrap: 'balance',
              }}
            >
              What We Do
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
            End-to-end creative direction and frontend architecture tailored for founders, brands, and modern studios.
          </p>
        </motion.div>

        {/* 2-Column Balanced Grid: Accordion + Editorial Media */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Interactive Accordion */}
          <div className="lg:col-span-7 divide-y divide-black/10 border-t border-b border-black/10 flex flex-col justify-center">
            {SERVICES_DATA.map((service, idx) => {
              const isOpen = activeNumber === service.number;
              return (
                <motion.div
                  key={service.number}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="py-6 sm:py-7"
                >
                  <button
                    type="button"
                    onClick={() => setActiveNumber(isOpen ? '' : service.number)}
                    className="w-full flex items-center justify-between text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D12] rounded-lg py-1"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-5 sm:gap-7">
                      <span
                        className={`font-mono text-xs sm:text-sm font-semibold tabular-nums transition-colors ${
                          isOpen ? 'text-[#FF4D12]' : 'text-black/45'
                        }`}
                      >
                        {service.number}.
                      </span>
                      <h3
                        className={`font-heading font-black text-3xl sm:text-4xl tracking-tight uppercase transition-colors ${
                          isOpen ? 'text-[#111418]' : 'text-[#111418]/80 group-hover:text-[#FF4D12]'
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="p-2 shrink-0"
                    >
                      <ChevronDown
                        className={`w-5 h-5 transition-colors ${
                          isOpen ? 'text-[#FF4D12]' : 'text-black/40 group-hover:text-[#FF4D12]'
                        }`}
                      />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pb-1 pl-10 sm:pl-12 max-w-xl space-y-4">
                          <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                            {service.description}
                          </p>
                          <p className="text-xs font-mono text-slate-500">
                            {service.deliverables}
                          </p>
                          <div>
                            <button
                              type="button"
                              onClick={openContact}
                              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111418] hover:text-[#FF4D12] underline underline-offset-4 transition-colors"
                            >
                              <span>Inquire about {service.title}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Editorial Image Card matching grid height */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex"
          >
            <div className="relative w-full min-h-[380px] lg:h-full rounded-3xl overflow-hidden shadow-xl bg-[#111418]">
              {!imgError ? (
                <img
                  src={ASSETS.images.serviceShowcase}
                  alt="Daniel Samuel — yourtchguy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-[center_25%] transform hover:scale-[1.03] transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#171B21] to-[#0D0F12] p-8 text-center">
                  <span className="font-heading font-black text-2xl uppercase text-white/60">
                    yourtchguy Design Craft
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

export default Services;