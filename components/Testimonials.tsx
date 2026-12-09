import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import { ASSETS } from '../src/assets';

const Testimonials: React.FC = () => {
  const [failedAvatars, setFailedAvatars] = useState<Record<number, boolean>>({});

  const avatars = [
    ASSETS.images.ceoImage,
    ASSETS.images.emilyCarterThumb,
    ASSETS.images.markStevensonThumb,
  ];

  const markAvatarFailed = (idx: number) => {
    setFailedAvatars((prev) => ({ ...prev, [idx]: true }));
  };

  return (
    <section
      id="testimonials"
      className="bg-[#EFECE6] text-[#111418] py-20 md:py-28 px-6 md:px-12 lg:px-16 overflow-hidden relative select-none"
    >
      <div className="max-w-[1440px] mx-auto space-y-12 md:space-y-16">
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
              05 · Client Testimonials
            </span>
            <h2
              className="font-heading font-black tracking-tighter uppercase leading-[0.9]"
              style={{
                fontSize: 'clamp(2.75rem, 5.5vw, 5.25rem)',
                textWrap: 'balance',
              }}
            >
              Stories From Happy Clients
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
            Direct feedback from founders, creative directors, and product leads across global launches.
          </p>
        </motion.div>

        {/* Large, Expansive 3-Column Editorial Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {TESTIMONIALS.map((item, idx) => {
            const isDark = idx === 1;
            const avatarSrc = avatars[idx];
            const initials = item.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)
              .toUpperCase();

            return (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className={`group rounded-3xl p-8 md:p-10 flex flex-col justify-between gap-8 transition-shadow duration-300 ${
                  isDark
                    ? 'bg-[#111418] text-white shadow-xl hover:shadow-2xl'
                    : 'bg-white text-[#111418] border border-black/10 shadow-sm hover:shadow-xl'
                }`}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <Quote
                      className="w-8 h-8 text-[#FF4D12] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                      aria-hidden="true"
                    />
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isDark ? 'text-white/45' : 'text-slate-400'
                      }`}
                    >
                      0{idx + 1} / 0{TESTIMONIALS.length}
                    </span>
                  </div>

                  <blockquote
                    className={`font-heading font-bold text-2xl sm:text-[26px] md:text-[28px] leading-[1.15] tracking-tight ${
                      isDark ? 'text-white' : 'text-[#111418]'
                    }`}
                  >
                    &ldquo;{item.text}&rdquo;
                  </blockquote>
                </div>

                <div
                  className={`flex items-center gap-4 pt-6 border-t ${
                    isDark ? 'border-white/15' : 'border-black/10'
                  }`}
                >
                  <div
                    className={`w-14 h-14 rounded-full overflow-hidden shrink-0 border flex items-center justify-center ${
                      isDark
                        ? 'border-white/20 bg-white/10 text-white'
                        : 'border-black/10 bg-stone-100 text-[#111418]'
                    }`}
                  >
                    {avatarSrc && !failedAvatars[idx] ? (
                      <img
                        src={avatarSrc}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        onError={() => markAvatarFailed(idx)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-heading font-black text-base uppercase">
                        {initials}
                      </span>
                    )}
                  </div>
                  <div>
                    <p
                      className={`font-heading font-black text-lg uppercase tracking-tight leading-none ${
                        isDark ? 'text-white' : 'text-[#111418]'
                      }`}
                    >
                      {item.name}
                    </p>
                    <p
                      className={`text-xs font-mono mt-1.5 ${
                        isDark ? 'text-white/65' : 'text-slate-500'
                      }`}
                    >
                      {item.role}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
