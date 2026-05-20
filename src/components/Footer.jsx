export default function Footer() {
  return (
    <footer className="w-full bg-[#f1f5f9] pt-32 pb-12 px-6 lg:px-12 border-t border-[var(--color-accent-alt)] text-black">
      <div className="max-w-[90rem] mx-auto flex flex-col gap-32">
        
        {/* Massive Call to Action */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 border-b border-[var(--color-accent-alt)] pb-12">
          <div>
            <h2 className="text-[15vw] md:text-[8rem] leading-[0.8] font-medium tracking-tighter uppercase">
              LET'S <br/> COLLABORATE.
            </h2>
          </div>
          <div className="text-left md:text-right flex flex-col gap-2">
            <span className="text-xs tracking-widest uppercase text-[var(--color-muted)]">Reach Out</span>
            <a href="mailto:hello@karandirects.com" className="text-xl md:text-3xl font-light hover:text-[var(--color-muted)] transition-colors">
              HELLO@KARANDIRECTS.COM
            </a>
          </div>
        </div>

        {/* Grid Bottom Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-sm uppercase tracking-widest font-medium">
          
          <div className="flex flex-col gap-4">
            <span className="text-[var(--color-muted)] text-[10px]">Socials</span>
            <a href="#" className="hover:text-[var(--color-muted)] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[var(--color-muted)] transition-colors">Vimeo</a>
            <a href="#" className="hover:text-[var(--color-muted)] transition-colors">LinkedIn</a>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[var(--color-muted)] text-[10px]">Navigation</span>
            <a href="#" className="hover:text-[var(--color-muted)] transition-colors">Selected Works</a>
            <a href="#" className="hover:text-[var(--color-muted)] transition-colors">The Director</a>
            <a href="#" className="hover:text-[var(--color-muted)] transition-colors">Scale</a>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[var(--color-muted)] text-[10px]">Location</span>
            <span>Los Angeles</span>
            <span>Available Worldwide</span>
          </div>

          <div className="flex flex-col gap-4 md:text-right md:justify-self-end">
            <span className="text-[var(--color-muted)] text-[10px]">System</span>
            <span>All Rights Reserved</span>
            <span>KARAN DIRECTS // 2026 ©</span>
          </div>

        </div>
      </div>
    </footer>
  );
}
