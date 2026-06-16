import React, { useRef, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw, Download, Sparkles, TrendingUp, Compass, Activity, ArrowRight, ShieldCheck } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const PredictionResult = ({ crop, confidence, onReset, t }) => {
  const resultRef = useRef(null);

  const downloadPDF = async () => {
    const element = resultRef.current;
    if (!element) return;

    try {
      const buttons = element.querySelectorAll('button');
      buttons.forEach(btn => btn.style.opacity = '0');

      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: document.body.classList.contains('light') ? '#f8fafc' : '#030712',
        useCORS: true,
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
      pdf.save(`AgriSmart_${crop}_Report.pdf`);

      buttons.forEach(btn => btn.style.opacity = '1');
    } catch (error) {
      console.error('PDF Generation failed:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-3xl mx-auto px-6 py-12"
    >
      <div 
        ref={resultRef}
        className="glass-card rounded-[2.5rem] p-8 md:p-12 text-center relative overflow-hidden border-dark-border bg-dark-card shadow-2xl"
      >
        {/* Glow backdrop design */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-emerald-500/10 blur-[90px] rounded-full -z-10" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Success Match</span>
          </div>

          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-[0.25em] mb-3">{t.recommendedCrop}</h2>
          <h1 className="text-4xl md:text-6xl font-black mb-8 capitalize tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            {crop}
          </h1>



          {/* Metric cards flex box grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10 text-left">
            <div className="p-5 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-emerald-500/15 text-emerald-400 rounded-xl">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">{t.confidence}</span>
                <span className="text-base font-bold text-white">{confidence}%</span>
              </div>
            </div>

            <div className="p-5 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-blue-500/15 text-blue-400 rounded-xl">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">{t.suitability}</span>
                <span className="text-base font-bold text-white">Optimal</span>
              </div>
            </div>

            <div className="p-5 bg-white/5 border border-white/5 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-amber-500/15 text-amber-400 rounded-xl">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">{t.yieldPotential}</span>
                <span className="text-base font-bold text-white">Premium</span>
              </div>
            </div>
          </div>

          {/* Structured detailed output analysis report */}
          <div className="bg-slate-950/60 border border-white/5 rounded-3xl p-6 md:p-8 mb-10 text-left">
            <h3 className="font-bold mb-3 text-white tracking-wide font-display text-lg flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              {t.whyThisCrop}
            </h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Your soil configuration matches the chemical tolerance profiles required by <span className="font-bold text-emerald-400 capitalize">{crop}</span>. 
              The combination of moderate acidity, correct Nitrogen-Phosphorus ratio, and optimal atmospheric humidity indicators 
              support a projection of superior root health, disease resistance, and high output productivity.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={downloadPDF}
              className="btn-primary py-4 px-8 w-full sm:w-auto"
            >
              <Download className="w-5 h-5" />
              {t.downloadPDF}
            </button>
            <button
              onClick={onReset}
              className="btn-outline py-4 px-8 w-full sm:w-auto hover:border-emerald-500/30"
            >
              <RefreshCcw className="w-4 h-4" />
              {t.tryAgain}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PredictionResult;
