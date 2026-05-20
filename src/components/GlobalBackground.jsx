import { motion } from 'framer-motion';

export default function GlobalBackground() {
  return (
    <>
      <div className="fixed inset-0 z-[-2] pointer-events-none bg-white" />
      {/* Editorial Grid Base */}
      <div className="fixed inset-0 z-[-1] pointer-events-none opacity-30 flex justify-between px-12">
        <div className="w-[1px] h-full bg-[var(--color-muted)] opacity-20" />
        <div className="w-[1px] h-full bg-[var(--color-muted)] opacity-20 hidden md:block" />
        <div className="w-[1px] h-full bg-[var(--color-muted)] opacity-20 hidden lg:block" />
        <div className="w-[1px] h-full bg-[var(--color-muted)] opacity-20" />
      </div>

      <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden blur-[120px] opacity-40 mix-blend-multiply">
        <motion.div 
          animate={{ x: ["0%", "15%", "-10%", "0%"], y: ["0%", "-10%", "10%", "0%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 -left-1/4 w-[80vw] h-[80vw] rounded-full bg-[var(--color-muted)] mix-blend-multiply"
        />
        <motion.div 
          animate={{ x: ["0%", "-10%", "15%", "0%"], y: ["0%", "15%", "-15%", "0%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -right-1/4 w-[60vw] h-[60vw] rounded-full bg-[#cbd5e1] mix-blend-multiply"
        />
      </div>
    </>
  );
}
