import React, { useState, useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SKILLS, EXPERIENCES } from '../constants';

type FilterTab = 'all' | 'engineering' | 'design-social';

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Core Focus' },
  { id: 'engineering', label: 'Next.js, PostgreSQL & SQL' },
  { id: 'design-social', label: 'UI/UX, Social & Growth' },
];

const CATEGORY_LABELS: Record<string, string> = {
  frontend: 'Web Engineering',
  backend: 'PostgreSQL & SQL',
  design: 'Design',
  tools: 'Social & Growth',
};

const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [activeMilestone, setActiveMilestone] = useState<number>(0);
  const journeyRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: journeyScroll } = useScroll({
    target: journeyRef,
    offset: ['start 78%', 'end 65%'],
  });

  const journeyProgress = useSpring(journeyScroll, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const filteredSkills = SKILLS.filter((skill) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'engineering') return skill.category === 'frontend' || skill.category === 'backend';
    return skill.category === 'design' || skill.category === 'tools';
  });

  return (
    <div className="bg-[#0D0F12] text-white py-20 md:py-28 px-6 md:px-12 lg:px-16 overflow-hidden select-none">
      <div className="max-w-[1440px] mx-auto space-y-16 md:space-y-20">
        {/* Part 1: Focused Skills & Capabilities */}
        <div className="space-y-9">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-7"
          >
            <div className="space-y-2">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF4D12] block font-semibold">
                03 · Core Niche &amp; Experience
              </span>
              <h2
                className="font-heading font-black tracking-tighter uppercase leading-[0.9]"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4.75rem)',
                  textWrap: 'balance',
                }}
              >
                Focused <span className="text-white/45">Stack</span>
              </h2>
            </div>

            <p className="text-sm text-white/70 max-w-md leading-relaxed">
              Specializing in Next.js web systems, PostgreSQL &amp; SQL data architecture, UI/UX, and hands-on social media management for growing companies.
            </p>
          </motion.div>

          {/* Interactive Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter technical skills"
            className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-5"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D12] ${
                    isActive ? 'text-white font-semibold' : 'text-white/55 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillCategory"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#FF4D12] rounded-full -z-0"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tight Architectural Skill Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="group bg-[#15181E] border border-white/10 hover:border-[#FF4D12]/50 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-colors duration-200"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white/50 uppercase tracking-wider">
                      {CATEGORY_LABELS[skill.category] || skill.category}
                    </span>
                    <span className="text-[#FF4D12] font-bold tabular-nums">
                      {skill.level}%
                    </span>
                  </div>

                  <h3 className="font-heading font-black text-2xl uppercase tracking-tight text-white group-hover:text-[#FF4D12] transition-colors">
                    {skill.name}
                  </h3>

                  {skill.detail && (
                    <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                      {skill.detail}
                    </p>
                  )}
                </div>

                {/* Clean Animated Proficiency Bar */}
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.8, delay: 0.1 + (idx % 3) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full bg-[#FF4D12] rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 2: Job Experience Journey Timeline */}
        <div className="pt-10 border-t border-white/10 space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#FF4D12] block font-semibold">
                Career Journey
              </span>
              <h3
                className="font-heading font-black tracking-tighter uppercase leading-[0.92] text-white"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
              >
                Job Experience
              </h3>
            </div>

            <a
              href="https://www.linkedin.com/in/daniel-samuel-631285333"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/80 hover:text-[#FF4D12] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View LinkedIn Profile</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          {/* Scroll-Driven Journey Track */}
          <div ref={journeyRef} className="relative pl-12 sm:pl-16 space-y-5">
            {/* Background Vertical Track & Animated Progress Line */}
            <div
              aria-hidden="true"
              className="absolute left-[15px] sm:left-[19px] top-8 bottom-8 w-[2px] bg-white/10 rounded-full overflow-hidden"
            >
              <motion.div
                style={{ scaleY: journeyProgress }}
                className="w-full h-full bg-gradient-to-b from-[#FF4D12] via-[#FF4D12] to-[#FF4D12]/40 origin-top will-change-transform"
              />
            </div>

            {EXPERIENCES.map((exp, idx) => {
              const isActive = activeMilestone === idx;
              return (
                <motion.div
                  key={`${exp.company}-${exp.period}`}
                  initial={{ opacity: 0, x: -16, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  onViewportEnter={() => setActiveMilestone(idx)}
                  className="relative"
                >
                  {/* Journey Waypoint Node */}
                  <motion.button
                    type="button"
                    aria-label={`Select milestone ${exp.company}`}
                    onClick={() => setActiveMilestone(idx)}
                    animate={{
                      scale: isActive ? 1.08 : 1,
                    }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute -left-12 sm:-left-16 top-6 w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center font-mono text-[11px] sm:text-xs font-bold tabular-nums transition-colors duration-300 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D12] ${
                      isActive
                        ? 'bg-[#FF4D12] border-[#FF4D12] text-white shadow-[0_0_24px_rgba(255,77,18,0.45)]'
                        : 'bg-[#15181E] border-white/20 text-white/65 hover:border-[#FF4D12]/60 hover:text-white'
                    }`}
                  >
                    0{idx + 1}
                  </motion.button>

                  {/* Milestone Card with Subtle Directional Glide */}
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    onMouseEnter={() => setActiveMilestone(idx)}
                    onClick={() => setActiveMilestone(idx)}
                    className={`cursor-pointer rounded-2xl border p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start transition-colors duration-300 ${
                      isActive
                        ? 'bg-[#171B22] border-[#FF4D12]/45'
                        : 'bg-[#12151B] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="lg:col-span-5 space-y-1.5">
                      <p className="font-mono text-xs uppercase tracking-wider text-[#FF4D12] tabular-nums font-semibold">
                        {exp.period}
                      </p>
                      <h4
                        className={`font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight leading-none transition-colors duration-200 ${
                          isActive ? 'text-white' : 'text-white/90'
                        }`}
                      >
                        {exp.company}
                      </h4>
                      <p className="text-xs font-mono uppercase tracking-wider text-white/65 pt-0.5">
                        {exp.role}
                      </p>
                    </div>

                    <div className="lg:col-span-7">
                      <p className="text-sm text-white/75 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
