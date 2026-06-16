import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import faqGreenhouse from '../assets/faq_greenhouse.png';

const faqData = [
  {
    id: '01',
    question: 'How does the AI recommend the best crop?',
    answer: 'Our machine learning algorithm analyzes your soil nutrients (Nitrogen, Phosphorus, Potassium) and local environmental factors (temperature, humidity, pH, and rainfall) to match them with optimal growth requirements for various crops.'
  },
  {
    id: '02',
    question: 'What soil parameters do I need to provide?',
    answer: 'To get an accurate prediction, you need to input the soil macronutrients (N, P, K levels in mg/kg), soil pH level, average temperature, relative humidity, and the typical rainfall of your farming area.'
  },
  {
    id: '03',
    question: 'How accurate are the crop recommendations?',
    answer: 'The system is trained on extensive agricultural datasets and achieves over 94% prediction accuracy. However, we recommend using these insights as a guided baseline alongside local agronomist consultation.'
  },
  {
    id: '04',
    question: 'Can I download the recommendation report?',
    answer: 'Yes! After your analysis is complete, you can generate and download a detailed PDF report containing your soil input metrics, recommended crop details, and environmental suitability graphs directly from the results page.'
  }
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState('04'); // default active to match image mockup (04 is active)

  return (
    <section className="py-24 bg-[#f8faf8] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 items-start">
          <div>
            {/* Pill Badge */}
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#e3eae3] text-[#33533b] text-xs font-semibold tracking-wider uppercase mb-5">
              FAQ
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-[#0e381e] leading-tight">
              Quick Answers<br />For Green Minds
            </h2>
          </div>
          <div className="lg:pt-12">
            <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-lg">
              Starting something new can feel overwhelming but we're here to help. Below you'll find answers to the most frequently asked questions about our smart agricultural and recommendation system.
            </p>
          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Accordions Left */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {faqData.map((item) => {
              const isOpen = activeIndex === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveIndex(isOpen ? null : item.id)}
                  className={`cursor-pointer rounded-[2.5rem] border transition-all duration-500 overflow-hidden ${
                    isOpen
                      ? 'bg-[#d2f34c] border-[#d2f34c] shadow-lg shadow-lime-400/10'
                      : 'bg-white border-slate-200/80 hover:border-slate-300'
                  }`}
                >
                  <div className="p-6 md:p-8 flex items-center justify-between gap-4 select-none">
                    <div className="flex items-center gap-6">
                      {/* Number */}
                      <span className={`text-lg font-bold transition-colors duration-300 ${
                        isOpen ? 'text-[#3f571b]' : 'text-slate-300'
                      }`}>
                        {item.id}
                      </span>
                      {/* Question */}
                      <h3 className={`text-base md:text-lg font-bold transition-colors duration-300 ${
                        isOpen ? 'text-[#09341c]' : 'text-slate-800'
                      }`}>
                        {item.question}
                      </h3>
                    </div>

                    {/* Chevron Circle */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                      isOpen ? 'bg-white text-slate-800 rotate-180' : 'bg-[#eef4ee] text-[#426b4d]'
                    }`}>
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Expandable Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                      >
                        <div className="px-6 md:px-8 pb-8 -mt-2">
                          <p className={`text-sm leading-relaxed ${
                            isOpen ? 'text-[#1e3d29]' : 'text-slate-500'
                          }`}>
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Image Right */}
          <div className="lg:col-span-5 h-[350px] lg:h-auto min-h-[400px] rounded-3xl overflow-hidden shadow-2xl relative">
            <img
              src={faqGreenhouse}
              alt="Two women working in greenhouse nursery"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback in case of asset paths or issues
                e.target.src = 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=1200';
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
