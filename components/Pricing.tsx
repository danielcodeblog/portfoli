import React from 'react';
import { ArrowUpRight, Check, Share2 } from 'lucide-react';

const Pricing: React.FC = () => {
  const scrollToContact = () => {
    const elem = document.getElementById('contact');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="bg-[#EFECE6] text-[#111418] py-24 md:py-36 px-6 md:px-12 lg:px-16 overflow-hidden select-none">
      <div className="max-w-[1500px] mx-auto space-y-12 md:space-y-16">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-heading font-black text-xs md:text-sm tracking-[0.25em] uppercase text-black/60 block">
            PRICING PLAN
          </span>
          <h2 className="font-heading font-black text-6xl sm:text-7xl md:text-8xl tracking-tighter uppercase leading-[0.9]">
            EXPLORE PRICING
          </h2>
        </div>

        {/* 2 Wide Pricing Cards with High-End Editorial Redesign */}
        <div className="space-y-10 max-w-5xl mx-auto">
          
          {/* Card 1: STANDARD PLAN (White Card) */}
          <div className="w-full rounded-[3rem] p-8 sm:p-12 md:p-16 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.1)] bg-white text-[#111418] border border-black/10 relative overflow-hidden group hover:shadow-[0_40px_90px_-20px_rgba(0,0,0,0.18)] transition-all duration-500">
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-stone-100 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center justify-end">
                  <span className="text-[10px] font-heading font-black tracking-[0.2em] uppercase bg-stone-100 text-stone-700 px-4 py-1.5 rounded-full border border-stone-200">
                    STARTER TIER
                  </span>
                </div>

                <div>
                  <h3 className="font-heading font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#111418]">
                    STANDARD PLAN
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed pt-3">
                    Ideal for lean teams or startups needing clean, fast design delivery for websites or branding assets.
                  </p>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-baseline justify-between pb-6 border-b border-black/10">
                  <div>
                    <span className="font-heading font-black text-5xl sm:text-6xl tracking-tight text-[#111418]">
                      500$
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-slate-500 ml-2">
                      / month
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-emerald-200">
                    Active Availability
                  </span>
                </div>

                {/* Checklist */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-100">
                    <div className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="font-heading font-bold text-xs uppercase tracking-wider text-slate-800">
                      YOU PROVIDE THE WIREFRAME
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-100">
                    <div className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="font-heading font-bold text-xs uppercase tracking-wider text-slate-800">
                      VISUAL DESIGN USING FIGMA & FRAMER
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-100">
                    <div className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="font-heading font-bold text-xs uppercase tracking-wider text-slate-800">
                      FOCUSED ON WEBSITE OR BRANDING ONLY
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-stone-50 p-3 rounded-2xl border border-stone-100">
                    <div className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="font-heading font-bold text-xs uppercase tracking-wider text-slate-800">
                      WEEKDAY TURNAROUND (MON-FRI)
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={scrollToContact}
                    className="group/btn w-full sm:w-auto inline-flex items-center justify-between gap-6 bg-[#111418] text-white hover:bg-[#FF4D12] rounded-full py-3.5 pl-8 pr-3 text-xs font-heading font-black uppercase tracking-wider transition-all duration-300 shadow-xl"
                  >
                    <span>Get Started</span>
                    <span className="w-8 h-8 rounded-full bg-[#FF4D12] text-white flex items-center justify-center transition-transform group-hover/btn:rotate-45 group-hover/btn:bg-white group-hover/btn:text-[#FF4D12]">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Card 2: PREMIUM PLAN (Black Card) */}
          <div className="w-full rounded-[3rem] p-8 sm:p-12 md:p-16 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.6)] bg-[#111418] text-white border border-white/15 relative overflow-hidden group hover:border-white/30 transition-all duration-500">
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center justify-end">
                  <span className="text-[10px] font-heading font-black tracking-[0.2em] uppercase bg-[#FF4D12] text-white px-4 py-1.5 rounded-full shadow-lg">
                    POPULAR CHOICE
                  </span>
                </div>

                <div>
                  <h3 className="font-heading font-black text-3xl sm:text-4xl uppercase tracking-tight text-white">
                    PREMIUM PLAN
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-white/70 leading-relaxed pt-3">
                    A complete design experience - tailored strategy, polished visuals, and flexible collaboration throughout the process.
                  </p>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-baseline justify-between pb-6 border-b border-white/10">
                  <span className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-white uppercase">
                    STARTING AT $1000
                  </span>
                  <span className="text-[10px] font-mono text-[#FF4D12] bg-[#FF4D12]/10 px-3 py-1 rounded-full font-bold uppercase tracking-widest border border-[#FF4D12]/30">
                    Priority Queue
                  </span>
                </div>

                {/* Checklist */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/10">
                    <div className="w-5 h-5 rounded-full bg-[#FF4D12] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="font-heading font-bold text-xs uppercase tracking-wider text-white">
                      HELP SHAPING YOUR WIREFRAME OR BRIEF
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/10">
                    <div className="w-5 h-5 rounded-full bg-[#FF4D12] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="font-heading font-bold text-xs uppercase tracking-wider text-white">
                      CUSTOM DESIGN FOR WEBSITE, BRAND, OR LOGO
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/10">
                    <div className="w-5 h-5 rounded-full bg-[#FF4D12] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="font-heading font-bold text-xs uppercase tracking-wider text-white">
                      HIGH-FIDELITY MOCKUPS USING FIGMA & FRAMER
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/10">
                    <div className="w-5 h-5 rounded-full bg-[#FF4D12] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <span className="font-heading font-bold text-xs uppercase tracking-wider text-white">
                      DEDICATED WEEKDAY FOCUS & DEEPER INVOLVEMENT
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={scrollToContact}
                    className="group/btn w-full sm:w-auto inline-flex items-center justify-between gap-6 bg-white text-[#111418] hover:bg-[#FF4D12] hover:text-white rounded-full py-3.5 pl-8 pr-3 text-xs font-heading font-black uppercase tracking-wider transition-all duration-300 shadow-2xl"
                  >
                    <span>Get Started</span>
                    <span className="w-8 h-8 rounded-full bg-[#FF4D12] text-white flex items-center justify-center transition-transform group-hover/btn:rotate-45 group-hover/btn:bg-white group-hover/btn:text-[#FF4D12]">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Pricing;
