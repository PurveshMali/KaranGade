import { motion, useScroll, useTransform } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const { scrollY } = useScroll();
  
  // Dynamic transform values to contract the navbar on scroll
  const paddingY = useTransform(scrollY, [0, 150], ["1.25rem", "0.75rem"]); // py-5 to py-3
  const paddingX = useTransform(scrollY, [0, 150], ["2.5rem", "1.5rem"]);    // px-10 to px-6
  const width = useTransform(scrollY, [0, 150], ["600px", "400px"]);
  
  // Injecting a subtle tint of the slate mesh gradients
  const bgOpacity = useTransform(scrollY, [0, 150], ["rgba(248, 250, 252, 0.2)", "rgba(226, 232, 240, 0.85)"]);
  const borderOpacity = useTransform(scrollY, [0, 150], ["rgba(148, 163, 184, 0.1)", "rgba(148, 163, 184, 0.6)"]);
  
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-[90%] md:max-w-none flex justify-center pointer-events-none">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        style={{ 
          paddingTop: paddingY, 
          paddingBottom: paddingY, 
          paddingLeft: paddingX, 
          paddingRight: paddingX,
          backgroundColor: bgOpacity,
          borderColor: borderOpacity,
          width: isMobile ? "auto" : width
        }}
        className="pointer-events-auto flex justify-between items-center backdrop-blur-xl border-b border text-black shadow-2xl rounded-full"
      >
        <div className="font-bold text-xs tracking-widest uppercase whitespace-nowrap">
          <a href="#">KARAN_D</a>
        </div>
        
        <div className="flex items-center gap-6 md:gap-8 text-[10px] md:text-xs font-medium tracking-widest uppercase">
          <a href="#" className="hover:text-[var(--color-muted)] transition-colors">Works</a>
          <a href="#" className="hover:text-[var(--color-muted)] transition-colors hidden md:block">Studio</a>
          <a href="#" className="hover:text-[var(--color-muted)] transition-colors">Talk</a>
        </div>
      </motion.nav>
    </div>
  );
}
