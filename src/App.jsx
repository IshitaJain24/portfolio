import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutExperience from './components/AboutExperience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  // Static Purple accent configurations
  const currentTheme = {
    text: 'text-accent-purple',
    border: 'border-accent-purple/20',
    bg: 'bg-accent-purpleGlow',
    glow: 'glass-card-glow-purple',
    gradient: 'text-gradient-purple',
    badge: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    dot: 'bg-accent-purple',
  };

  return (
    <div className="bg-darkBg min-h-screen text-white font-sans selection:bg-white/10 selection:text-white selection:bg-opacity-30">
      {/* Floating Header */}
      <Navbar themeStyles={currentTheme} />

      {/* Main Single Page Sections */}
      <main>
        <Hero themeStyles={currentTheme} />
        <AboutExperience themeStyles={currentTheme} />
        <Skills themeStyles={currentTheme} />
        <Projects themeStyles={currentTheme} />
        <Contact themeStyles={currentTheme} />
      </main>
    </div>
  );
}

export default App;
