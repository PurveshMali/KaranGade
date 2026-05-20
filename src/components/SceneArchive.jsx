import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function SceneArchive() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const yPhoto = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center px-6 lg:px-12 bg-white overflow-hidden">
      
      {/* Elegant Localized Mesh Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden blur-[80px] opacity-20" style={{ willChange: "transform" }}>
        <motion.div 
          animate={{ x: ["0%", "15%", "-10%", "0%"], y: ["0%", "-10%", "10%", "0%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[80vw] h-[80vw] rounded-full bg-slate-300 mix-blend-multiply"
        />
        <motion.div 
          animate={{ x: ["0%", "-10%", "15%", "0%"], y: ["0%", "15%", "-15%", "0%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -right-1/4 w-[60vw] h-[60vw] rounded-full bg-slate-200 mix-blend-multiply"
        />
      </div>

      {/* Editorial Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-30 flex justify-between px-12 z-0">
        <div className="w-[1px] h-full bg-[var(--color-muted)] opacity-20" />
        <div className="w-[1px] h-full bg-[var(--color-muted)] opacity-20 hidden md:block" />
        <div className="w-[1px] h-full bg-[var(--color-muted)] opacity-20 hidden lg:block" />
        <div className="w-[1px] h-full bg-[var(--color-muted)] opacity-20" />
      </div>

      {/* Premium Minimal Header */}
      <div className="absolute top-12 left-6 md:left-12 flex items-center gap-4 text-xs font-medium text-[var(--color-muted)] tracking-widest uppercase z-20">
        <div className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
        <span>Portfolio / 2026</span>
      </div>

      {/* Main Content Grid */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center h-full pt-16 z-10 relative">
        
        {/* Left Side: Typography */}
        <motion.div 
          style={{ y: y1, opacity }}
          className="col-span-1 lg:col-span-6 flex flex-col justify-center"
        >
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-xs md:text-sm font-medium tracking-[0.2em] uppercase text-[var(--color-muted)] mb-6 md:mb-12"
          >
            Director of Photography
          </motion.p>
          
          <motion.h1 
            className="text-[15vw] lg:text-[7rem] font-medium tracking-tighter leading-[0.8] text-black uppercase"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            KARAN <br/> 
            <span className="font-light italic text-[var(--color-muted)]">
              DIRECTS
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-12 md:mt-24 text-sm font-light leading-relaxed text-black max-w-md border-l border-[var(--color-accent-alt)] pl-6"
          >
            Crafting high-end, immersive automotive visual campaigns. Merging aggressive engineering with cinematic storytelling for global brands.
          </motion.div>
        </motion.div>

        {/* Right Side: Editorial Image */}
        <motion.div 
          style={{ y: yPhoto, opacity }}
          className="hidden lg:flex col-span-6 h-[70vh] items-end justify-end relative"
        >
          <div className="w-full h-full relative overflow-hidden bg-white border border-[var(--color-accent-alt)] rounded-sm p-4">
            <div className="w-full h-full relative overflow-hidden bg-[#e0e0e0]">
              <motion.img 
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                src="https://images.unsplash.com/photo-1629897140416-8fda0c0ed1b8?q=80&w=1500&auto=format&fit=crop" 
                alt="Cinematic Automotive"
                className="w-full h-full object-cover grayscale opacity-90 mix-blend-multiply" 
              />
            </div>
          </div>
          
          <div className="absolute -left-12 bottom-12 bg-white p-6 border border-[var(--color-accent-alt)] shadow-2xl flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-widest text-[var(--color-muted)]">Current Status</span>
            <span className="text-xl font-medium tracking-tighter uppercase whitespace-nowrap">L.A. / Studio A</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
