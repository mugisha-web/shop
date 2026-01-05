
import React, { useRef, useEffect } from 'react';

const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Optimization: Pause video when tab is hidden to save resources
    const handleVisibilityChange = () => {
      if (document.hidden) {
        videoRef.current?.pause();
      } else {
        videoRef.current?.play().catch(() => {
          // Autoplay might be blocked by browser if not handled gracefully
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const scrollToCatalog = () => {
    const catalogSection = document.getElementById('catalog');
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full h-[70vh] min-h-[500px] max-h-[800px] overflow-hidden bg-black flex items-center justify-center">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=80"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source 
          src="https://player.vimeo.com/external/494252666.sd.mp4?s=346573c091986591242371490906f363c46e0939&profile_id=165&oauth2_token_id=57447761" 
          type="video/mp4" 
        />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay (40-60%) for Readability */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Content Overlay */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 w-full text-center sm:text-left">
        <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center gap-2 bg-[#ff6a00] text-white text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] px-4 py-2 rounded mb-6 shadow-2xl">
            Official International Supplier
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tight">
            IGIHOZO – <br/>
            <span className="text-[#ff6a00]">Quality Fashion</span> <br/>
            for Everyone
          </h1>
          
          <p className="text-gray-200 text-lg sm:text-2xl font-medium mb-10 tracking-wide uppercase">
            Men • Women • Kids • Sportswear • Shoes
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
            <button 
              onClick={scrollToCatalog}
              className="bg-[#ff6a00] hover:bg-[#e65f00] text-white px-10 py-4 rounded-lg font-black text-lg transition-all transform hover:scale-105 shadow-[0_10px_30px_rgba(255,106,0,0.4)]"
            >
              Browse Collection
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-lg font-black text-lg transition-all">
              Trade Assurance
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Gradient for smooth transition to content */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#f4f7f6] to-transparent z-20" />
    </section>
  );
};

export default Hero;
