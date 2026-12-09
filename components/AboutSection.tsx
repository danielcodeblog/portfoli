import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const AnimatedCounter: React.FC<{ target: number; suffix?: string }> = ({ target, suffix = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    const duration = 1100;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const AboutSection: React.FC = () => {
  const openContact = () => {
    window.dispatchEvent(new CustomEvent('open-contact-modal'));
  };

  const scrollToWorks = () => {
    const elem = document.getElementById('works');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="bg-[#FF4D12] text-white py-20 md:py-28 px-6 md:px-12 lg:px-16 overflow-hidden relative"
    >
      <div className="max-w-[1440px] mx-auto space-y-12 lg:space-y-16">
        {/* Top Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 space-y-3"
          >
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-white/85">
              01 · About yourtchguy
            </p>
            <p className="text-sm text-white/90 leading-relaxed max-w-xs">
              Daniel Samuel is a frontend architect and UI/UX designer with 5+ years crafting high-performance digital products for global teams.
            </p>
          </motion.div>

          <div className="lg:col-span-9">
            <h2
              className="font-heading font-black leading-[0.9] tracking-tighter uppercase"
              style={{
                fontSize: 'clamp(2.75rem, 6.2vw, 5.75rem)',
                textWrap: 'balance',
              }}
            >
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="text-white block"
              >
                yourtchguy crafts
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-[#111418]/45 block"
              >
                bold digital experiences
              </motion.span>
            </h2>
          </div>
        </div>

        {/* Equal-Height 3-Column Stat Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
            className="bg-white text-[#111418] p-8 md:p-10 rounded-2xl shadow-lg flex flex-col justify-between min-h-[210px] transition-shadow hover:shadow-2xl"
          >
            <div className="flex items-baseline gap-2">
              <span className="font-heading font-black text-5xl md:text-6xl tracking-tight tabular-nums text-[#111418]">
                <AnimatedCounter target={300} suffix="K+" />
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-slate-500">
                Users
              </span>
            </div>
            <p className="text-sm font-medium text-slate-600 leading-relaxed pt-4">
              yourtchguy continues attracting a growing user base across global creative and enterprise brands.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
            className="bg-[#111418] text-white p-8 md:p-10 rounded-2xl shadow-lg flex flex-col justify-between min-h-[210px] transition-shadow hover:shadow-2xl"
          >
            <div className="flex items-baseline gap-1">
              <span className="font-heading font-black text-5xl md:text-6xl tracking-tight tabular-nums text-white">
                <AnimatedCounter target={94} />
              </span>
              <span className="font-heading font-black text-2xl text-[#FF4D12]">%</span>
            </div>
            <p className="text-sm font-medium text-white/75 leading-relaxed pt-4">
              Clients report measurable increases in user satisfaction, speed scores, and retention.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.23, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
            className="bg-white text-[#111418] p-8 md:p-10 rounded-2xl shadow-lg flex flex-col justify-between min-h-[210px] sm:col-span-2 lg:col-span-1 transition-shadow hover:shadow-2xl"
          >
            <div className="flex items-baseline gap-1">
              <span className="font-heading font-black text-5xl md:text-6xl tracking-tight tabular-nums text-[#111418]">
                <AnimatedCounter target={22} />
              </span>
              <span className="font-heading font-black text-2xl text-[#111418]">K+</span>
            </div>
            <p className="text-sm font-medium text-slate-600 leading-relaxed pt-4">
              Components, builds, and visual deliverables shipped with consistent engineering quality.
            </p>
          </motion.div>
        </div>

        {/* Clean Unified Action Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-6 pt-2 border-t border-white/20"
        >
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={openContact}
              className="group inline-flex items-center gap-3 bg-white text-[#111418] hover:bg-[#111418] hover:text-white rounded-full py-2.5 pl-6 pr-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-lg whitespace-nowrap shrink-0"
            >
              <span>Start a Project</span>
              <span className="w-7 h-7 rounded-full bg-[#FF4D12] text-white flex items-center justify-center transition-transform duration-200 group-hover:rotate-45">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </motion.button>

            <button
              type="button"
              onClick={scrollToWorks}
              className="text-xs font-bold uppercase tracking-[0.16em] text-white/90 hover:text-[#111418] py-2.5 px-4 transition-colors whitespace-nowrap shrink-0"
            >
              View Portfolio
            </button>
          </div>

          <p className="text-xs font-mono uppercase tracking-[0.16em] text-white/80 pt-4">
            Previously with Sleekabyte UK · Available Globally
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
