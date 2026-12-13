import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';
import { ASSETS } from '../src/assets';

const Projects: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [featureImgFailed, setFeatureImgFailed] = useState(false);

  // Curated Obsidian-to-Graphite stack shades complementing #EFECE6 & #FF4D12
  const cardColors = [
    '#111418',
    '#161A20',
    '#1A1F26',
    '#13171D',
    '#181D24',
    '#12151B',
    '#15191F',
  ];

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="bg-[#EFECE6] text-[#111418] py-20 md:py-28 px-6 md:px-12 lg:px-16 overflow-visible select-none">
      <div className="max-w-[1440px] mx-auto space-y-12 lg:space-y-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8"
        >
          <div className="space-y-2">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF4D12] block font-semibold">
              04 · Selected Works
            </span>
            <h2
              className="font-heading font-black tracking-tighter uppercase leading-[0.9]"
              style={{
                fontSize: 'clamp(2.75rem, 5.5vw, 5.25rem)',
                textWrap: 'balance',
              }}
            >
              Our Signature
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
            Production client platforms built across fintech, healthcare, enterprise advisory, sports media, and digital commerce.
          </p>
        </motion.div>

        {/* Iconic Typographic Statement: WO [Image] RK */}
        <div className="flex items-center justify-between gap-4 sm:gap-8 select-none py-2 overflow-hidden">
          <motion.span
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading font-black text-[22vw] leading-none tracking-tighter text-[#111418]"
          >
            WO
          </motion.span>

          {/* Center Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.03 }}
            className="relative flex-1 max-w-[280px] sm:max-w-[400px] h-[17vw] min-h-[110px] max-h-[240px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-[#111418] transition-shadow"
          >
            {!featureImgFailed ? (
              <img
                src={ASSETS.images.workFeature}
                alt="yourtchguy — Daniel Samuel"
                referrerPolicy="no-referrer"
                onError={() => setFeatureImgFailed(true)}
                className="w-full h-full object-cover object-[center_20%]"
              />
            ) : (
              <div className="w-full h-full bg-[#111418] flex items-center justify-center">
                <span className="font-heading font-black text-xl uppercase text-white/70">
                  yourtchguy
                </span>
              </div>
            )}
          </motion.div>

          <motion.span
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading font-black text-[22vw] leading-none tracking-tighter text-[#111418]"
          >
            RK
          </motion.span>
        </div>

        {/* Sticky Layered Portfolio Deck */}
        <div className="relative pt-4 pb-16">
          {PROJECTS.map((project, idx) => {
            const topOffset = 92 + idx * 20;
            const bgColor = cardColors[idx % cardColors.length];
            const indexLabel = `${String(idx + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;

            return (
              <div
                key={project.id}
                id={`work-card-${project.id}`}
                className="sticky w-full rounded-3xl sm:rounded-[2.5rem] overflow-hidden p-6 sm:p-10 md:p-12 shadow-[0_30px_65px_-15px_rgba(0,0,0,0.45)] border border-white/10 mb-16 sm:mb-24 last:mb-0 group/card"
                style={{
                  backgroundColor: bgColor,
                  top: `${topOffset}px`,
                  zIndex: idx + 10,
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Left Column: Clean Unboxed Editorial Metadata & Title */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-5 space-y-5 text-white"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/65 tabular-nums">
                      <span className="text-[#FF4D12] font-semibold">{indexLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>

                    <h3
                      className="font-heading font-black uppercase tracking-tighter leading-[0.9] text-white"
                      style={{
                        fontSize: 'clamp(2.25rem, 4vw, 3.75rem)',
                        textWrap: 'balance',
                      }}
                    >
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-md">
                      {project.description}
                    </p>

                    <p className="text-xs font-mono text-white/55 tracking-wide pt-1">
                      {project.tags.join(' · ')}
                    </p>

                    <div className="pt-3">
                      <motion.a
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-3 bg-white text-[#111418] hover:bg-[#FF4D12] hover:text-white rounded-full py-2.5 pl-6 pr-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-lg whitespace-nowrap shrink-0"
                      >
                        <span>Visit Live Platform</span>
                        <span className="w-7 h-7 rounded-full bg-[#FF4D12] text-white flex items-center justify-center transition-all duration-200 group-hover/btn:bg-white group-hover/btn:text-[#FF4D12] group-hover/btn:rotate-45">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </motion.a>
                    </div>
                  </motion.div>

                  {/* Right Column: Visual Showcase Frame */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-7"
                  >
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-white/10 relative group/img bg-[#0D0F12]"
                    >
                      {!failedImages[project.id] ? (
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} — ${project.category}`}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(project.id)}
                          className="w-full h-full object-cover transform group-hover/img:scale-[1.04] transition-transform duration-700 ease-out"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1B2027] to-[#0D0F12] p-8 text-center">
                          <span className="font-heading font-black text-3xl uppercase text-white">
                            {project.title}
                          </span>
                          <span className="text-xs font-mono text-white/60 mt-2">
                            {project.category}
                          </span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white text-xs font-mono z-10">
                        <span className="font-semibold uppercase tracking-wider">
                          {project.title}
                        </span>
                        <span className="text-white/75 inline-flex items-center gap-1 group-hover/img:text-[#FF4D12] transition-colors">
                          Open Live <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/img:translate-x-0.5 group-hover/img:-translate-y-0.5" />
                        </span>
                      </div>
                    </a>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Projects;
