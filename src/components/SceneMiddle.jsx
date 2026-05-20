import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function SceneMiddle() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const panelScale = useTransform(scrollYProgress, [0.3, 0.5], [0.98, 1]);
  const blockOpacity = useTransform(scrollYProgress, [0.4, 0.5, 0.6], [0, 1, 0.5]);

  return (
    <section ref={containerRef} className="relative min-h-[200vh] w-full bg-white py-32 px-6 flex flex-col justify-center z-20 border-t border-[var(--color-accent-alt)]/30">
      
      {/* Background typographic subtle anchor */}
      <div className="sticky top-0 h-screen flex flex-col justify-center items-center overflow-hidden pointer-events-none opacity-[0.03]">
        <h2 className="text-[15vw] font-black tracking-tighter whitespace-nowrap text-black">
          CINEMATOGRAPHY
        </h2>
      </div>

      <div className="absolute top-0 left-0 w-full h-full pb-[50vh] flex flex-col justify-center items-center px-4 md:px-12 z-10">
        
        <motion.div 
          style={{ scale: panelScale }}
          className="w-full max-w-6xl aspect-video bg-black relative flex items-center justify-center overflow-hidden rounded-sm"
        >
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-90"
            src="https://assets.mixkit.co/videos/preview/mixkit-driving-a-car-on-a-highway-at-night-42861-large.mp4"
          />
          <div className="absolute bottom-6 left-6 z-30 font-medium text-xs tracking-widest text-white/70 flex items-center gap-4">
            <div className="w-1.5 h-1.5 bg-red-500 animate-pulse rounded-full" />
            <span>PLAYBACK // CAM_A</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 w-full max-w-6xl text-black relative z-20 mt-16 md:mt-0">
          <motion.div style={{ y: textY, opacity: blockOpacity }} className="bg-white/80 backdrop-blur-md p-10 border border-[var(--color-accent-alt)] rounded-lg">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[var(--color-muted)] font-light text-xl">01</span>
              <h4 className="text-sm tracking-widest font-medium uppercase">The Vision</h4>
            </div>
            <p className="text-base font-light text-[var(--color-muted)] leading-loose">
              I don't just shoot cars; I architect visual campaigns. My lens is focused on storytelling, translating the raw aggression and engineering of high-performance vehicles into digital prestige. The content must evoke visceral emotion before you even hear the engine.
            </p>
          </motion.div>

          <motion.div style={{ y: textY, opacity: blockOpacity }} className="md:mt-32 bg-white/80 backdrop-blur-md p-10 border border-[var(--color-accent-alt)] rounded-lg">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[var(--color-muted)] font-light text-xl">02</span>
              <h4 className="text-sm tracking-widest font-medium uppercase">Production Scale</h4>
            </div>
            <p className="text-base font-light text-[var(--color-muted)] leading-loose">
              Whether it’s a nimble social-first reel or a high-end cinematic brand film, the execution remains meticulous. We orchestrate the lighting, the movement, and the editorial rhythm to ensure the brand leaves a permanent mark on the audience's psyche.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
