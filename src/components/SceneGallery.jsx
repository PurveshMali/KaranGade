import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const campaigns = [
  {
    id: "01",
    label: "GLOBAL CAMPAIGNS",
    src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1500&auto=format&fit=crop"
  },
  {
    id: "02",
    label: "SOCIAL REELS",
    src: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=1500&auto=format&fit=crop"
  },
  {
    id: "03",
    label: "BRAND VISUALS",
    src: "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1500&auto=format&fit=crop"
  }
];

export default function SceneGallery() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.66%"]);

  return (
    <section ref={containerRef} className="h-[300vh] w-full bg-white relative z-30 border-y border-[var(--color-accent-alt)]">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center bg-white">
        
        {/* Gallery Headers */}
        <div className="absolute top-12 left-6 md:left-12 z-40 text-black">
          <h2 className="text-sm font-medium uppercase tracking-widest text-[var(--color-muted)]">
            Selected Works
          </h2>
        </div>

        <motion.div style={{ x }} className="flex h-screen w-[300vw]">
          {campaigns.map((item, idx) => (
            <div key={item.id} className="w-[100vw] h-screen flex flex-col justify-center p-6 md:p-24 relative overflow-hidden group">
              
              <div className="w-full max-w-5xl mx-auto aspect-[16/9] relative overflow-hidden rounded-2xl shadow-2xl bg-black">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  src={item.src}
                  alt={item.label}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
                <div className="absolute bottom-10 left-10 z-20 pointer-events-none">
                  <span className="text-[var(--color-accent-alt)] font-light text-lg mb-2 block">
                    {item.id} /
                  </span>
                  <h3 className="text-3xl md:text-5xl font-light uppercase tracking-tighter text-white">
                    {item.label}
                  </h3>
                </div>
              </div>

            </div>
          ))}
        </motion.div>

        {/* Minimal Progress Line */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--color-accent-alt)]/30 z-40">
          <motion.div 
            className="h-full bg-black"
            style={{ width: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
          />
        </div>
      </div>
    </section>
  );
}
