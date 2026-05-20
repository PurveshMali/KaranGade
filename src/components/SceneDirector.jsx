import { motion } from 'framer-motion';

export default function SceneDirector() {
  return (
    <section className="relative w-full bg-white py-32 px-6 sm:px-12 flex items-center justify-center z-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        
        {/* Abstract Portrait Placeholder */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 aspect-[4/5] bg-[var(--color-dark)] relative overflow-hidden group rounded-sm"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1621528657685-6bb0fdfa0139?q=80&w=1500&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-[1.5s]" />
          <div className="absolute bottom-6 left-6 z-20 font-medium text-xs tracking-widest text-black bg-white/90 backdrop-blur-sm px-4 py-2 uppercase rounded-sm">
            THE DIRECTOR
          </div>
        </motion.div>

        {/* Narrative Block */}
        <div className="lg:col-span-7 flex flex-col gap-10 z-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-medium uppercase tracking-tighter text-black leading-tight"
          >
            I don't fix cars. <br/>
            <span className="text-[var(--color-muted)] font-light">
              I break the internet.
            </span>
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl font-light text-[var(--color-muted)] leading-relaxed flex flex-col gap-6"
          >
            <p>
              The automotive world is loud. Standing out requires more than just pointing a camera at a fast car. It requires an understanding of digital pacing, human attention, and cinematic lighting.
            </p>
            <p className="pl-6 border-l pl-6 border-[var(--color-accent-alt)] text-black">
              My job is to take the metal and violently inject it into culture through highly curated, scroll-stopping content.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-4"
          >
            <a href="#" className="inline-flex items-center justify-center bg-black text-white px-8 py-4 text-sm font-medium tracking-widest uppercase hover:bg-[var(--color-muted)] transition-colors rounded-full">
              Initiate Collaboration
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
