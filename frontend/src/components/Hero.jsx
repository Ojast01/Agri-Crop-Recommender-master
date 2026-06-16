import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import cropHero from '../assets/crop_hero.png';

const Hero = ({ onGetStarted, t }) => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden flex flex-col justify-center">

      {/* ── Background image ── */}
      <div
        className="absolute inset-0 -z-30 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${cropHero})` }}
      />

      {/* ── Green-tinted overlay (matches reference) ── */}
      <div className="absolute inset-0 -z-20" style={{ background: 'rgba(30, 80, 30, 0.52)' }} />
      {/* ── Extra left-side darkening for text readability ── */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/30 via-transparent to-black/40" />

      {/* ── Decorative large curved SVG line (right side) ── */}
      <svg
        className="absolute right-0 top-0 h-full w-1/2 -z-5 pointer-events-none opacity-60"
        viewBox="0 0 400 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d="M350 20 C 280 120, 100 200, 180 350 C 260 500, 420 520, 300 680"
          stroke="#a8e063"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M300 60 C 230 160, 80 260, 160 400 C 240 540, 400 560, 280 720"
          stroke="#a8e063"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>

      {/* ── AGRICULTURE watermark text ── */}
      <div
        className="absolute bottom-0 left-0 right-0 -z-5 pointer-events-none select-none overflow-hidden"
        style={{ lineHeight: 1 }}
      >
        <span
          className="block text-white font-black uppercase tracking-widest whitespace-nowrap"
          style={{
            fontSize: 'clamp(60px, 12vw, 140px)',
            opacity: 0.12,
            letterSpacing: '0.05em',
            paddingLeft: '1rem',
          }}
        >
          AGRICULTURE
        </span>
      </div>

      {/* ── Main Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-8 md:px-14 pt-36 pb-28">
        <div className="max-w-2xl flex flex-col items-start">

          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm text-white text-sm font-medium">
              Nature-Friendly Living Starts Here
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.08] tracking-tight mb-5"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            {t.heroTitle}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="text-white/80 text-base md:text-lg max-w-lg mb-10 leading-relaxed font-normal"
          >
            {t.heroSubtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap items-center gap-4"
          >
            {/* Primary — lime filled */}
            <button
              onClick={onGetStarted}
              className="flex items-center gap-2.5 bg-lime-400 hover:bg-lime-300 text-slate-900 font-bold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-lime-400/30 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              {t.getStarted} Now
              <span className="w-7 h-7 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0">
                <ArrowUpRight className="w-4 h-4 text-lime-400" />
              </span>
            </button>

            {/* Secondary — outline */}
            <button
              onClick={onGetStarted}
              className="flex items-center gap-2 border border-white/50 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold text-sm px-7 py-3.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
            >
              {t.contact || 'Contact Us'}
            </button>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
