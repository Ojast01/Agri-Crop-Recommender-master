import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Target, Check, ArrowUpRight } from 'lucide-react';
import cropHero from '../assets/crop_hero.png';

/* ─── About feature list ─── */
const aboutFeatures = [
  {
    icon: Leaf,
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-700',
    title: 'Data-Driven Insights',
    desc: 'Analyze soil chemistry and environment factors to select the ideal crop for your unique land conditions.',
  },
  {
    icon: Target,
    iconBg: 'bg-lime-100',
    iconColor: 'text-lime-700',
    title: 'Maximize Crop Yields',
    desc: 'Empower your farm with machine learning models that minimize risk and maximize harvest potential.',
  },
];

const FeaturesSection = () => {
  return (
    <>
      {/* ════════════════════════════════════════
          About Our Agriculture
      ════════════════════════════════════════ */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

            {/* LEFT — Stacked images with decorative curve */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative h-[480px] hidden lg:block"
            >
              {/* Back image */}
              <div className="absolute top-0 left-0 w-[58%] h-[55%] rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <img src={cropHero} alt="Farm 1" className="w-full h-full object-cover" />
              </div>

              {/* Front image */}
              <div className="absolute bottom-0 right-0 w-[68%] h-[62%] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img src={cropHero} alt="Farm 2" className="w-full h-full object-cover object-bottom" />
              </div>

              {/* Decorative lime curve */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 400 480"
                fill="none"
              >
                <path
                  d="M180 420 C 120 320, 280 240, 200 120"
                  stroke="#a8e063"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M200 440 C 140 340, 300 260, 220 140"
                  stroke="#a8e063"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </svg>
            </motion.div>

            {/* RIGHT — Text content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col gap-6"
            >
              {/* Badge */}
              <span className="inline-flex w-fit items-center px-4 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-600 text-xs font-semibold">
                About Our AI Engine
              </span>

              {/* Heading */}
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
                Predicting Precisely,<br />
                <span className="text-slate-800">Farming Smarter with AI</span>
              </h2>

              {/* Stats box */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl px-8 py-5 w-fit shadow-sm">
                <span className="text-5xl font-black text-emerald-600">94%+</span>
                <p className="text-slate-500 text-sm font-medium mt-1">Prediction Accuracy</p>
              </div>

              {/* Feature list */}
              <div className="flex flex-col gap-4">
                {aboutFeatures.map(({ icon: Icon, iconBg, iconColor, title, desc }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Icon className={`w-5 h-5 ${iconColor}`} />
                    </div>
                    <div>
                      <p className="text-slate-900 font-bold text-sm">{title}</p>
                      <p className="text-slate-500 text-xs leading-relaxed mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Paragraph */}
              <p className="text-slate-500 text-sm leading-relaxed max-w-md">
                At AgriSmart, we believe that precision agriculture starts with the soil. Our mission is to combine advanced machine learning with agricultural science to provide instant, field-specific recommendations that help you cultivate with confidence.
              </p>

              {/* Checklist */}
              <ul className="flex flex-col gap-2">
                {['Soil-specific macronutrient alignment.', 'Real-time climate optimization.'].map(item => (
                  <li key={item} className="flex items-center gap-2.5 text-slate-700 text-sm font-medium">
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div>
                <button className="inline-flex items-center gap-2.5 bg-lime-400 hover:bg-lime-300 text-slate-900 font-bold text-sm px-7 py-3.5 rounded-full shadow-md shadow-lime-300/30 transition-all duration-300 hover:scale-105 active:scale-95">
                  Get Recommendation
                  <span className="w-7 h-7 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <ArrowUpRight className="w-4 h-4 text-lime-400" />
                  </span>
                </button>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
};

export default FeaturesSection;
