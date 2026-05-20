import { motion } from 'framer-motion';

export default function SceneMarquee() {
  return (
    <div className="w-full bg-[var(--color-dark)] py-8 overflow-hidden border-y border-[var(--color-accent-alt)] relative z-30 flex items-center">
      <div className="flex animate-marquee whitespace-nowrap opacity-50 hover:opacity-100 transition-opacity">
        {[...Array(8)].map((_, i) => (
          <h2 key={i} className="text-3xl font-light text-black uppercase px-12 tracking-widest">
            DIRECTING CHAOS <span className="text-[var(--color-accent-alt)] mx-6">/</span> SHOOTING FILM <span className="text-[var(--color-accent-alt)] mx-6">/</span> NO COMPROMISE
          </h2>
        ))}
      </div>
    </div>
  );
}
