import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ASSETS } from '../src/assets';

const CreateTogetherCTA: React.FC = () => {
  const scrollToContact = () => {
    const elem = document.getElementById('contact');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#000000] text-white py-24 md:py-36 overflow-hidden relative select-none">
      
      {/* Ambient warm orange glow directly behind the card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[radial-gradient(circle_at_center,rgba(255,77,18,0.35),transparent_70%)] pointer-events-none blur-3xl" />

      <div className="max-w-[1500px] mx-auto px-6 md:px-12 text-center space-y-12 relative z-10">
        
        {/* Label and Big Condensed Headline */}
        <div className="space-y-3">
          <span className="font-heading font-black text-xs md:text-sm tracking-[0.25em] uppercase text-white/50 block">
            CONTACT US
          </span>
          <h2 className="font-heading font-black text-6xl sm:text-7xl md:text-8xl lg:text-[7.5vw] tracking-tighter uppercase leading-[0.88]">
            LET'S CREATE <br/>TOGETHER
          </h2>
        </div>

        {/* Ticker / Marquee Ribbon running behind the card */}
        <div className="relative w-full overflow-hidden py-3 border-t border-b border-white/10 opacity-60">
          <div className="flex gap-8 whitespace-nowrap animate-[marquee_25s_linear_infinite] text-xs font-mono font-bold uppercase tracking-[0.3em] text-white">
            <span>✦ DESIGN WITH PURPOSE</span>
            <span>✦ BRAND STRATEGY</span>
            <span>✦ EXPERIENCES</span>
            <span>✦ VISUAL STORYTELLING</span>
            <span>✦ DESIGN WITH PURPOSE</span>
            <span>✦ BRAND STRATEGY</span>
            <span>✦ EXPERIENCES</span>
            <span>✦ VISUAL STORYTELLING</span>
            <span>✦ DESIGN WITH PURPOSE</span>
            <span>✦ BRAND STRATEGY</span>
            <span>✦ EXPERIENCES</span>
            <span>✦ VISUAL STORYTELLING</span>
          </div>
        </div>

        {/* Centerpiece Portrait Card and Button */}
        <div className="flex flex-col items-center justify-center pt-2">
          <div className="relative w-64 sm:w-80 md:w-96 aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-2 border-white/10">
            <img 
              src={ASSETS.images.ctaPortrait} 
              alt="Creative Visionary" 
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
            />
          </div>

          <div className="mt-8">
            <button
              onClick={scrollToContact}
              className="group inline-flex items-center gap-3 bg-white text-[#111418] hover:bg-[#FF4D12] hover:text-white rounded-full py-2 pl-6 pr-2 text-xs font-heading font-black uppercase tracking-wider transition-all duration-300 shadow-2xl"
            >
              <span>Start a project</span>
              <span className="w-7 h-7 rounded-full bg-[#FF4D12] text-white flex items-center justify-center transition-transform group-hover:rotate-45 group-hover:bg-white group-hover:text-[#FF4D12]">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CreateTogetherCTA;
