import { motion } from 'framer-motion';

export default function SceneBento() {
  return (
    <section className="relative w-full bg-[var(--color-dark)] py-32 px-4 sm:px-12 overflow-hidden z-20 mt-12 border-t border-[var(--color-accent-alt)]/50">
      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium tracking-widest text-[var(--color-muted)] uppercase">Index</span>
          <h2 className="text-4xl md:text-6xl font-light uppercase tracking-tighter text-black">
            The Scale
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
          
          <motion.div 
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="md:col-span-2 bg-white rounded-2xl p-12 flex flex-col justify-between border border-[var(--color-accent-alt)] hover:shadow-xl transition-shadow"
          >
            <p className="text-sm font-bold uppercase tracking-widest text-[var(--color-muted)]">Global Reach</p>
            <div>
              <h3 className="text-black text-7xl md:text-8xl font-medium tracking-tighter">
                100M+
              </h3>
              <p className="text-[var(--color-muted)] text-xl font-light mt-2">Views across all platforms.</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="bg-black rounded-2xl p-10 flex flex-col justify-between overflow-hidden relative group border border-transparent"
          >
            <img src="https://images.unsplash.com/photo-1542382156909-9ae37b3f56fd?q=80&w=600&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
            <p className="text-sm font-bold uppercase tracking-widest text-white/70 z-10">Methodology</p>
            <h3 className="text-white text-4xl font-medium tracking-tighter z-10">
              VIRAL<br/>ENGINE
            </h3>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="col-span-1 md:col-span-3 bg-white rounded-2xl p-8 border border-[var(--color-accent-alt)] flex flex-col md:flex-row justify-between items-center gap-8 hover:shadow-xl transition-shadow"
          >
            <div className="text-3xl md:text-5xl font-light text-black tracking-tight">
              Executing bold ideas with surgical precision.
            </div>
            <a href="#" className="bg-black text-white rounded-full px-10 py-4 text-sm font-medium uppercase tracking-widest hover:bg-[var(--color-muted)] transition-colors whitespace-nowrap">
              Book A Shoot
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
