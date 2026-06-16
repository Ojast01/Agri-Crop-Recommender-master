import React, { useState } from 'react';
import { Leaf, Languages, Menu, X, BarChart3, Home, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ currentLang, setLang, currentView, setView, t }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'pa', name: 'ਪੰਜਾਬੀ' }
  ];

  const navLinks = [
    { id: 'landing', label: t.home, icon: Home },
    { id: 'dashboard', label: t.dashboard, icon: BarChart3 },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, type: 'spring', stiffness: 80 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* ── Logo ── */}
        <div
          className="flex items-center gap-2.5 cursor-pointer group"
          onClick={() => setView('landing')}
        >
          <div className="bg-gradient-to-tr from-emerald-500 to-lime-400 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-emerald-500/30">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900 drop-shadow-sm">
            AgriSmart
          </span>
        </div>

        {/* ── Center Pill Nav ── */}
        <div className="hidden lg:flex items-center bg-white/70 backdrop-blur-xl border border-slate-200 rounded-full px-2 py-1.5 gap-1 shadow-xl">
          {navLinks.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                currentView === id
                  ? 'bg-lime-400 text-slate-900 shadow-md shadow-lime-400/30'
                  : 'text-slate-800 hover:bg-slate-900/10'
              }`}
            >
              {label}
            </button>
          ))}

          {/* Language Switcher inside pill */}
          <div className="relative group ml-1">
            <button className="px-4 py-2 rounded-full text-sm font-semibold text-slate-800 hover:bg-slate-900/10 transition-all duration-300 flex items-center gap-1.5">
              <Languages className="w-3.5 h-3.5 text-slate-800" />
              <span className="uppercase text-xs font-bold">{currentLang}</span>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-36 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 p-2 border border-white/30">
              {languages.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => setLang(lang.code)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-colors ${
                    currentLang === lang.code
                      ? 'bg-emerald-500 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Contact / CTA Button ── */}
        <div className="hidden lg:flex items-center">
          <button
            onClick={() => setView('landing')}
            className="flex items-center gap-2 bg-[#143d22] text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-xl hover:bg-lime-400 hover:text-slate-900 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            {t.getStarted}
            <span className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-900" />
            </span>
          </button>
        </div>

        {/* ── Mobile Hamburger ── */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2.5 bg-white/70 backdrop-blur-xl border border-slate-200 rounded-xl text-slate-900"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-3 bg-white/90 backdrop-blur-2xl border border-white/30 rounded-3xl p-5 flex flex-col gap-3 shadow-2xl"
          >
            {navLinks.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => { setView(id); setIsMenuOpen(false); }}
                className={`px-4 py-2.5 text-left rounded-2xl transition-colors font-semibold text-sm ${
                  currentView === id
                    ? 'bg-lime-400 text-slate-900'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}

            <div className="h-px bg-slate-200 mx-2" />

            <div className="flex items-center justify-between px-2">
              <span className="text-sm font-semibold text-slate-500">Language</span>
              <div className="flex gap-2">
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => { setLang(lang.code); setIsMenuOpen(false); }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                      currentLang === lang.code
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {lang.code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => { setView('landing'); setIsMenuOpen(false); }}
              className="flex items-center justify-center gap-2 bg-slate-900 text-white font-bold text-sm px-5 py-3 rounded-full mt-2 hover:bg-emerald-600 transition-all duration-300"
            >
              {t.getStarted}
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
