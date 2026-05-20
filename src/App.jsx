import { useEffect, useState } from 'react';
import Lenis from '@studio-freight/lenis';

import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import SceneLoader from './components/SceneLoader';
import SceneArchive from './components/SceneArchive';
import SceneMarquee from './components/SceneMarquee';
import SceneMiddle from './components/SceneMiddle';
import SceneGallery from './components/SceneGallery';
import SceneBento from './components/SceneBento';
import SceneDirector from './components/SceneDirector';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if(loading) return;

    // Use lerp instead of duration to remove any input delay
    const lenis = new Lenis({
      lerp: 0.1, 
      wheelMultiplier: 1,
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [loading]);

  return (
    <>
      <Navbar />
      
      {loading && <SceneLoader onComplete={() => setLoading(false)} />}

      <main className={`w-full relative selection:bg-[var(--color-accent-alt)] selection:text-white bg-white ${loading ? 'h-screen overflow-hidden' : ''}`}>
        <SceneArchive />
        <SceneMarquee />
        <SceneDirector />
        <SceneMiddle />
        <SceneGallery />
        <SceneBento />
        <Footer />
      </main>
    </>
  );
}

export default App;
