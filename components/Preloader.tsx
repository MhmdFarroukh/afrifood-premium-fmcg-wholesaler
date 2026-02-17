import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2; // Adjust speed
      });
    }, 20);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(onComplete, 800);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-afri-bg flex flex-col items-center justify-center"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="w-64">
        <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-bold tracking-widest text-afri-black">AFRIFOOD.</span>
            <span className="text-xs text-stone-400">{progress}%</span>
        </div>
        <div className="w-full h-[1px] bg-stone-200 relative overflow-hidden">
            <motion.div 
                className="absolute top-0 left-0 h-full bg-afri-green"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
            />
        </div>
        <div className="mt-4 overflow-hidden h-6">
            <motion.p 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                className="text-center text-stone-400 text-xs uppercase tracking-wider"
            >
                Global FMCG Commerce
            </motion.p>
        </div>
      </div>
    </motion.div>
  );
};

export default Preloader;