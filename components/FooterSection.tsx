import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import ContactForm from './ContactForm';

const FooterSection: React.FC = () => {
  const [showDirectForm, setShowDirectForm] = useState(false);

  const scrollToSection = (id: string) => {
    const elem = document.getElementById(id);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="bg-[#FF4D12] text-white pt-20 md:pt-28 pb-8 px-6 md:px-12 lg:px-16 overflow-hidden relative select-none"
    >
      <div className="max-w-[1440px] mx-auto space-y-14 lg:space-y-16 relative z-10">
        {/* Embedded Interactive Contact Form (When toggled) */}
        <AnimatePresence initial={false}>
          {showDirectForm && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -12 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden pb-4"
            >
              <ContactForm />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3-Column Editorial Directory: Navigation · Socials · Office & Direct Inquiry */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-10 pt-2 items-start"
        >
          {/* Left: Site Navigation */}
          <div className="space-y-2.5 font-heading font-black text-base uppercase tracking-wider">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/75 mb-2">
              Navigation
            </p>
            <div>
              <button
                type="button"
                onClick={() => scrollToSection('hero')}
                className="hover:text-[#111418] transition-colors"
              >
                Home
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="hover:text-[#111418] transition-colors"
              >
                About
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="hover:text-[#111418] transition-colors"
              >
                Services
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={() => scrollToSection('works')}
                className="hover:text-[#111418] transition-colors"
              >
                Works
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={() => scrollToSection('blog')}
                className="hover:text-[#111418] transition-colors"
              >
                Insights
              </button>
            </div>
          </div>

          {/* Center: Real Social Media Profiles */}
          <div className="space-y-2.5 font-heading font-black text-base uppercase tracking-wider">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/75 mb-2">
              Connect
            </p>
            <div>
              <a
                href="https://www.instagram.com/__iamclassic/"
                target="_blank"
                rel="noopener noreferrer"
                className="group hover:text-[#111418] transition-colors inline-flex items-center gap-1.5"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
            <div>
              <a
                href="https://www.tiktok.com/@iamclassicway"
                target="_blank"
                rel="noopener noreferrer"
                className="group hover:text-[#111418] transition-colors inline-flex items-center gap-1.5"
              >
                <span>TikTok</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
            <div>
              <a
                href="https://www.linkedin.com/in/daniel-samuel-631285333"
                target="_blank"
                rel="noopener noreferrer"
                className="group hover:text-[#111418] transition-colors inline-flex items-center gap-1.5"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
            <div>
              <a
                href="https://github.com/yourtchguy"
                target="_blank"
                rel="noopener noreferrer"
                className="group hover:text-[#111418] transition-colors inline-flex items-center gap-1.5"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right: Office, Email & Direct Message Toggle */}
          <div className="space-y-4 font-heading sm:text-right">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/75 mb-2">
                Office &amp; Email
              </p>
              <a
                href="mailto:danielsamuel1662@gmail.com"
                className="block text-sm font-sans font-semibold text-white hover:text-[#111418] transition-colors"
              >
                danielsamuel1662@gmail.com
              </a>
              <p className="text-sm font-sans text-white/90">Lagos, Nigeria</p>
            </div>

            <div className="pt-2 flex sm:justify-end">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowDirectForm(!showDirectForm)}
                className="group inline-flex items-center gap-3 bg-[#111418] text-white hover:bg-white hover:text-[#111418] rounded-full py-2.5 pl-6 pr-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-lg whitespace-nowrap shrink-0"
              >
                <span>{showDirectForm ? 'Close Inquiry Form' : 'Start a Project'}</span>
                <span className="w-7 h-7 rounded-full bg-[#FF4D12] text-white flex items-center justify-center transition-transform duration-200 group-hover:rotate-45">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Monumental Wordmark Banner: YOURTCHGUY */}
        <div className="w-full overflow-hidden pt-6 pb-2 select-none pointer-events-none">
          <motion.p
            initial={{ y: 48, opacity: 0 }}
            whileInView={{ y: 0, opacity: 0.95 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading font-black text-[17.5vw] leading-[0.78] tracking-tighter text-white uppercase whitespace-nowrap text-center"
          >
            YOURTCHGUY
          </motion.p>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs font-mono tracking-wider pt-6 border-t border-white/20 text-white/85">
          <p>&copy; 2026 yourtchguy · Daniel Samuel</p>
          <p className="mt-2 sm:mt-0">Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
