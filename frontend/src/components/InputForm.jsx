import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Thermometer, Droplets, CloudRain, FlaskConical, Beaker, Zap, Activity, ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '../utils/cn';
import inputFormBg from '../assets/input_form_bg.jpg';

const InputSlider = ({ label, icon: Icon, name, value, onChange, min, max, unit, step = 1, color }) => {
  // Percentage to fill background track dynamically
  const pct = ((value - min) / (max - min)) * 100;
  
  return (
    <div className="space-y-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn("p-2 rounded-xl bg-white/5", color)}>
            <Icon className="w-5 h-5" />
          </div>
          <span className="text-sm font-semibold tracking-wide text-slate-300">{label}</span>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-white/5">
          <input
            type="number"
            value={value}
            onChange={(e) => onChange(name, e.target.value)}
            className="w-14 bg-transparent text-right text-sm text-white font-bold font-mono focus:outline-none"
          />
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{unit}</span>
        </div>
      </div>
      
      <div className="relative flex items-center">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          style={{
            background: `linear-gradient(to right, #10b981 0%, #10b981 ${pct}%, rgba(255,255,255,0.08) ${pct}%, rgba(255,255,255,0.08) 100%)`
          }}
          className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-emerald-400 focus:outline-none"
        />
      </div>
    </div>
  );
};

const InputForm = ({ onSubmit, isLoading, t }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    N: 50,
    P: 50,
    K: 50,
    temperature: 25,
    humidity: 50,
    ph: 6.5,
    rainfall: 100
  });

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
  };

  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-4xl mx-auto px-6 py-10"
    >
      <div 
        className="rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden border border-white/10 shadow-2xl bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(50, 52, 49, 0.90), rgba(24, 26, 24, 0.94)), url(${inputFormBg})` }}
      >
        
        <div className="text-center mb-10 relative z-10">
          <h2 className="text-3xl font-black mb-3 tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">{t.predict}</h2>
          <p className="text-slate-400 text-sm max-w-md mx-auto">Analyze chemical levels and climate statistics to output the highly matched crop.</p>
          
          {/* Circular wizard steps progress */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button 
              onClick={handleBack}
              disabled={step === 1}
              className={cn("w-10 h-10 rounded-full border flex items-center justify-center text-xs font-bold transition-all duration-300", 
                step === 1 ? "bg-emerald-500/20 border-emerald-500 text-emerald-400" : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20"
              )}
            >
              1
            </button>
            <div className={cn("h-0.5 w-12 transition-colors duration-500", step === 2 ? "bg-emerald-500" : "bg-white/10")} />
            <button 
              onClick={handleNext}
              disabled={step === 2}
              className={cn("w-10 h-10 rounded-full border flex items-center justify-center text-xs font-bold transition-all duration-300", 
                step === 2 ? "bg-emerald-500/20 border-emerald-500 text-emerald-400" : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20"
              )}
            >
              2
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative z-10">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="border-b border-white/5 pb-4 mb-4 flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-base font-bold text-white uppercase tracking-wider font-display">{t.step1Title}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputSlider label={t.nitrogen} icon={Zap} name="N" value={formData.N} onChange={handleChange} min={0} max={140} unit="mg/kg" color="text-emerald-400" />
                  <InputSlider label={t.phosphorus} icon={Beaker} name="P" value={formData.P} onChange={handleChange} min={5} max={145} unit="mg/kg" color="text-blue-400" />
                  <div className="md:col-span-2">
                    <InputSlider label={t.potassium} icon={Activity} name="K" value={formData.K} onChange={handleChange} min={5} max={205} unit="mg/kg" color="text-amber-400" />
                  </div>
                </div>
                
                <div className="flex justify-end pt-6">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-primary py-3.5 px-8"
                  >
                    {t.next}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="border-b border-white/5 pb-4 mb-4 flex items-center gap-2">
                  <CloudRain className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-base font-bold text-white uppercase tracking-wider font-display">{t.step2Title}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputSlider label={t.temperature} icon={Thermometer} name="temperature" value={formData.temperature} onChange={handleChange} min={8} max={45} unit="°C" color="text-red-400" />
                  <InputSlider label={t.humidity} icon={Droplets} name="humidity" value={formData.humidity} onChange={handleChange} min={14} max={100} unit="%" color="text-teal-400" />
                  <InputSlider label={t.phLevel} icon={FlaskConical} name="ph" value={formData.ph} onChange={handleChange} min={3.5} max={10} unit="pH" step={0.1} color="text-pink-400" />
                  <InputSlider label={t.rainfall} icon={CloudRain} name="rainfall" value={formData.rainfall} onChange={handleChange} min={20} max={300} unit="mm" color="text-blue-400" />
                </div>
                
                <div className="flex justify-between pt-6 border-t border-white/10">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="btn-outline py-3.5 px-8 flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    {t.back}
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-primary min-w-[200px]"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        Analyzing...
                      </span>
                    ) : (
                      <>
                        {t.predict}
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </motion.div>
  );
};

export default InputForm;
