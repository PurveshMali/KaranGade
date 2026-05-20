import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SceneLoader({ onComplete }) {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 2;
      if (current >= 100) {
        setCounter(100);
        clearInterval(interval);
        setTimeout(() => onComplete(), 800); // Elegant pause at 100%
      } else {
        setCounter(current);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: "-100%" }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[200] bg-white flex flex-col items-center justify-center overflow-hidden"
      >
        <motion.div 
          className="text-8xl md:text-[12rem] font-light text-black tracking-tighter"
        >
          {counter}%
        </motion.div>
        
        <div className="absolute bottom-12 font-medium text-sm text-[var(--color-muted)] tracking-widest uppercase">
          INITIALIZING PORTFOLIO
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
