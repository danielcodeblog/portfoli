import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WORKFLOW_STEPS } from '../constants';

const HowWeWork: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = WORKFLOW_STEPS[activeStepIndex] || WORKFLOW_STEPS[0];
  const progressOffset = 289 - (289 * (activeStepIndex + 1)) / WORKFLOW_STEPS.length;

  return (
    <section
      id="process"
      className="bg-[#0D0F12] text-white py-20 md:py-28 px-6 md:px-12 lg:px-16 overflow-hidden select-none"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading and Clean Editorial Step List */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3"
            >
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF4D12] block font-semibold">
                05 · Process
              </span>
              <h2
                className="font-heading font-black tracking-tighter uppercase leading-[0.9]"
                style={{
                  fontSize: 'clamp(2.75rem, 5.5vw, 5.25rem)',
                  textWrap: 'balance',
                }}
              >
                <span className="text-white">We keep things </span>
                <span className="text-white/45">nice and simple</span>
              </h2>
            </motion.div>

            {/* Interactive Step Selector Rows */}
            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {WORKFLOW_STEPS.map((step, idx) => {
                const isActive = activeStepIndex === idx;
                return (
                  <motion.button
                    key={step.step}
                    type="button"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => setActiveStepIndex(idx)}
                    className="relative w-full py-4 px-3 flex items-center justify-between text-left group transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D12] rounded-md"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeWorkflowPill"
                        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                        className="absolute inset-0 bg-white/[0.04] rounded-md pointer-events-none"
                      />
                    )}
                    <div className="relative z-10 flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums transition-colors ${
                          isActive ? 'text-[#FF4D12]' : 'text-white/40 group-hover:text-white/70'
                        }`}
                      >
                        {step.step}.
                      </span>
                      <span
                        className={`font-heading font-black text-xl sm:text-2xl uppercase tracking-tight transition-colors ${
                          isActive ? 'text-white' : 'text-white/55 group-hover:text-white'
                        }`}
                      >
                        {step.title}
                      </span>
                    </div>
                    <span
                      className={`relative z-10 text-xs font-mono uppercase tracking-wider transition-opacity ${
                        isActive ? 'text-[#FF4D12] opacity-100' : 'opacity-0 group-hover:opacity-60 text-white/60'
                      }`}
                    >
                      Active
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Circular Progress Dial */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] rounded-full flex items-center justify-center p-8 bg-[#15181E] border border-white/10 shadow-2xl">
              <svg
                className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  className="stroke-white/10"
                  strokeWidth="2.5"
                  fill="none"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="46"
                  className="stroke-[#FF4D12]"
                  strokeWidth="3"
                  strokeDasharray="289"
                  initial={{ strokeDashoffset: 289 }}
                  animate={{ strokeDashoffset: progressOffset }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.step}
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="text-center space-y-3 px-6 max-w-xs z-10"
                >
                  <span className="font-heading font-black text-5xl sm:text-6xl text-[#FF4D12] tabular-nums block leading-none">
                    {currentStep.step}
                  </span>

                  <h3 className="font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight text-white leading-tight">
                    {currentStep.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                    {currentStep.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
