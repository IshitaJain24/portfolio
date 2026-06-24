import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Mail } from 'lucide-react';

const Hero = ({ themeStyles }) => {
  const containerRef = useRef(null);
  const titleLine1Ref = useRef(null);
  const titleLine2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const decorRef = useRef(null);

  useEffect(() => {
    // GSAP Text Reveal Animation
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.to('.anim-line span', {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
      })
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.0 },
        '-=0.6'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.0 },
        '-=0.8'
      )
      .fromTo(
        decorRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 0.15, scale: 1, duration: 1.5, ease: 'power2.out' },
        '-=1.2'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden bg-darkBg text-center py-20"
    >
      {/* Dynamic Background Glows */}
      <div
        ref={decorRef}
        className={`absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full blur-[120px] -top-20 -left-20 opacity-15 pointer-events-none transition-all duration-1000 ${themeStyles.bg}`}
      />
      <div
        className={`absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full blur-[100px] -bottom-20 -right-20 opacity-10 pointer-events-none transition-all duration-1000 ${themeStyles.bg}`}
      />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Content wrapper */}
      <div className="z-10 max-w-4xl flex flex-col items-center">
        {/* Status Tag */}
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 hover:border-white/20 transition-colors duration-300">
          <span className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${themeStyles.dot}`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${themeStyles.dot}`}></span>
          </span>
          <span className="text-xs font-mono tracking-wider uppercase text-gray-400">Available for Select Work</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight mb-8 select-none">
          <div ref={titleLine1Ref} className="anim-line overflow-hidden block pb-2">
            <span className="inline-block transform translate-y-full opacity-0">Crafting Robust</span>
          </div>
          <div ref={titleLine2Ref} className="anim-line overflow-hidden block">
            <span className={`inline-block transform translate-y-full opacity-0 ${themeStyles.gradient} transition-all duration-1000`}>
              Backend Architectures
            </span>
          </div>
        </h1>

        {/* Hero Subtitle */}
        <p
          ref={subtitleRef}
          className="text-gray-400 text-lg sm:text-xl md:text-2xl max-w-2xl font-light mb-12 leading-relaxed opacity-0"
        >
          Hi, I'm <span className="text-white font-medium">Ishita Jain</span>. A Computer Science Engineering student and backend developer specializing in Java, OOP principles, and database management.
        </p>

        {/* Call to Actions */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 items-center justify-center opacity-0">
          <a
            href="#projects"
            className={`group px-8 py-3.5 rounded-full font-medium text-white flex items-center gap-2 cursor-pointer shadow-lg transition-all duration-300 border border-white/10 hover:border-white/20 relative overflow-hidden`}
          >
            {/* Hover overlay glow */}
            <div className={`absolute inset-0 opacity-10 transition-opacity duration-300 group-hover:opacity-20 ${themeStyles.bg}`} />
            <span>Explore Work</span>
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-full font-medium text-gray-300 hover:text-white hover:bg-white/5 border border-white/5 hover:border-white/10 transition-all duration-300 cursor-pointer"
          >
            Get In Touch
          </a>
        </div>

        {/* Quick Social Links */}
        <div className="flex space-x-6 mt-16 text-gray-500 items-center justify-center">
          <a href="https://github.com/IshitaJain24" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-300">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a href="https://linkedin.com/in/IshitaJain" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-300">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a href="mailto:jainishita3075@gmail.com" className="hover:text-white transition-colors duration-300">
            <Mail size={20} />
          </a>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 animate-bounce pointer-events-none">
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <div className="w-1 h-3 bg-gray-600 rounded-full" />
      </div>
    </section>
  );
};

export default Hero;
