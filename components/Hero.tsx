import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { ASSETS } from '../src/assets';

const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const lockupY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const lockupOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  const scrollTo = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openContact = () => {
    window.dispatchEvent(new CustomEvent('open-contact-modal'));
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full h-screen min-h-[680px] bg-[#0D0F12] text-white flex flex-col justify-between pt-28 pb-10 md:pb-14 px-6 md:px-12 lg:px-16 overflow-hidden select-none"
    >
      {/* Subtle Ambient Accent Glow */}
      <motion.div
        animate={{ opacity: [0.65, 1, 0.65], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[radial-gradient(circle_at_center,rgba(255,77,18,0.12),transparent_70%)] pointer-events-none blur-3xl z-0"
      />

      {/* Fullscreen Studio Portrait Stage with Seamless Edge Blending */}
      <motion.div
        style={{ y: portraitY, scale: portraitScale }}
        className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#0D0F12] will-change-transform flex justify-center"
      >
        {!imgError ? (
          <div className="relative w-full md:max-w-[820px] lg:max-w-[900px] h-full">
            <motion.img
              initial={{ scale: 1.03, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              src={ASSETS.images.heroPortrait}
              alt="yourtchguy — Daniel Samuel"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-[center_18%] md:object-[center_16%]"
            />
            {/* Seamless horizontal studio blend into #0D0F12 */}
            <div className="hidden md:block absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-[#0D0F12] to-transparent pointer-events-none" />
            <div className="hidden md:block absolute inset-y-0 right-0 w-36 bg-gradient-to-l from-[#0D0F12] to-transparent pointer-events-none" />
          </div>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#171B21] via-[#0D0F12] to-[#1E130F]" />
        )}

        {/* Measured bottom-only scrim keeping face & studio lighting bright while keeping lower text crisp */}
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#0D0F12] via-[#0D0F12]/70 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0D0F12]/55 to-transparent pointer-events-none" />
      </motion.div>

      {/* Top Spacer for Fixed Header */}
      <div className="relative z-10" />

      {/* Lower Editorial Lockup */}
      <motion.div
        style={{ y: lockupY, opacity: lockupOpacity }}
        className="relative z-20 max-w-[1440px] w-full mx-auto mt-auto will-change-transform"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-t border-white/15 pt-6">
          <div className="max-w-xl space-y-4">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-white/75"
            >
              Daniel Samuel <span aria-hidden="true">·</span> Lagos, Nigeria
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading font-black uppercase text-white tracking-tight leading-[0.95]"
              style={{
                fontSize: 'clamp(2.25rem, 4.4vw, 4rem)',
                textWrap: 'balance',
              }}
            >
              Impactful web architecture &amp; visual craft for brands that refuse to blend in.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={openContact}
                className="group inline-flex items-center gap-3 bg-white text-[#111418] hover:bg-[#FF4D12] hover:text-white rounded-full py-2 pl-6 pr-2 text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-xl whitespace-nowrap shrink-0"
              >
                <span>Start a Project</span>
                <span className="w-7 h-7 rounded-full bg-[#FF4D12] text-white flex items-center justify-center transition-transform duration-200 group-hover:bg-white group-hover:text-[#FF4D12] group-hover:rotate-45">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo('works')}
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/80 hover:text-white py-2.5 px-4 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Selected Works</span>
                <motion.span
                  animate={{ y: [0, 2, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex"
                >
                  <ArrowDownRight className="w-4 h-4 text-[#FF4D12]" />
                </motion.span>
              </motion.button>
            </motion.div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
