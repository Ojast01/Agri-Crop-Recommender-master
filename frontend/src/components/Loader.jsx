import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Server, Network } from 'lucide-react';

const Loader = ({ t }) => {
  const [stage, setStage] = useState(0);
  const stages = [
    "Reading Nitrogen, Phosphorus, Potassium levels...",
    "Querying soil acidity indexes (pH)...",
    "Running prediction matrix algorithms...",
    "Validating temperature and rainfall factors...",
    "Computing highest yield matching percentage..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStage((prev) => (prev + 1) % stages.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center max-w-lg mx-auto">
      
      {/* 3D-like Futuristic Neural Hub */}
      <div className="relative w-40 h-40 mb-12">
        {/* Pulsing outer ring */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-emerald-500 rounded-full blur-[30px]"
        />

        {/* Orbiting particles */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border border-dashed border-emerald-500/25 rounded-full"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-emerald-400 rounded-full shadow-emerald-500/50 shadow-lg" />
        </motion.div>

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 border border-dashed border-blue-500/20 rounded-full"
        >
          <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-2.5 h-2.5 bg-blue-400 rounded-full shadow-blue-500/50 shadow-lg" />
        </motion.div>

        {/* Core animated neural card */}
        <div className="absolute inset-6 rounded-3xl bg-slate-900 border border-white/10 flex items-center justify-center shadow-inner">
          <motion.div
            animate={{
              scale: [0.9, 1.05, 0.9],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-emerald-400 flex flex-col items-center gap-1.5"
          >
            <Cpu className="w-8 h-8 animate-pulse" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500">Agri Engine</span>
          </motion.div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-2xl font-black font-display tracking-tight text-white">{t.analyzing}</h3>
        
        {/* Animated slide transitions for sub-processing log lines */}
        <div className="h-8 relative overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={stage}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-emerald-400/80 text-sm font-semibold tracking-wide"
            >
              {stages[stage]}
            </motion.p>
          </AnimatePresence>
        </div>
        
        <p className="text-slate-500 text-xs tracking-wider uppercase font-semibold">
          {t.loaderText}
        </p>
      </div>

    </div>
  );
};

export default Loader;
