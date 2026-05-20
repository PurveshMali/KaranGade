import { motion } from 'framer-motion';

export default function SceneSpecs() {
  const specs = [
    { label: 'FORMAT', value: '8K RAW MONSTERCAM' },
    { label: 'ASPECT RATIO', value: '2.39:1 CINEMASCOPE' },
    { label: 'COLOR SCIENCE', value: '16-BIT LINEAR SRGB' },
    { label: 'DYNAMIC RANGE', value: '17.5 STOPS' },
    { label: 'FRAME RATE', value: '120FPS OVERSAMPLED' },
  ];

  return (
    <section className="relative min-h-screen w-full bg-[#0a0a0a] py-32 px-6 sm:px-12 flex flex-col justify-center border-t border-[var(--color-muted)] z-10">
      
      {/* Abstract Background element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[1px] bg-[#222] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-[#222] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mix-blend-difference relative z-10">
        
        <div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-[0.9]">
            PRODUCTION <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-gray-500 to-black">SPECIFICATIONS</span>
          </h2>
          <p className="font-mono text-xs md:text-sm text-[var(--color-muted)] leading-relaxed mb-8 text-justify">
            We don't just point a camera. We architect a visual campaign. Our lenses capture the metallic soul of the machine, utilizing industry-leading digital cinema rigs to output uncompromised color and dynamic range.
          </p>
          <div className="h-px w-full bg-gradient-to-r from-[var(--color-accent)] to-transparent opacity-50" />
        </div>

        <div className="flex flex-col gap-4 font-mono text-xs md:text-sm">
          <div className="border-b border-[#333] pb-2 flex justify-between tracking-widest text-[#555]">
            <span>PARAMETER</span>
            <span>CAPABILITY</span>
          </div>
          {specs.map((spec, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
              className="border-b border-[#222] py-6 flex justify-between items-center group cursor-pointer hover:border-[var(--color-accent)] transition-all duration-300 relative"
            >
              <div className="absolute inset-0 bg-[var(--color-accent)] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300 opacity-5 -z-10" />
              <span className="text-white group-hover:text-[var(--color-accent)] transition-colors">{spec.label}</span>
              <span className="text-[#888]">{spec.value}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
