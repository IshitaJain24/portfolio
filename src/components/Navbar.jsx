import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Moon } from 'lucide-react';

const Navbar = ({ themeStyles }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About & Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navLinks[i].href.substring(1));
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl glass-card px-6 py-4 flex items-center justify-between border-white/5 shadow-2xl">
      {/* Logo */}
      <a href="#home" className="flex items-center space-x-2 text-white font-bold text-xl tracking-tight group">
        <div className={`w-3 h-3 rounded-full ${themeStyles.dot} transition-colors duration-500`} />
        <span>Ishita</span>
      </a>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-8">
        {navLinks.map((link) => {
          const isActive = activeSection === link.href.substring(1);
          return (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-all duration-300 relative py-1 ${
                isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {link.name}
              {isActive && (
                <span className={`absolute bottom-0 left-0 w-full h-[2px] ${themeStyles.dot} rounded-full transition-all duration-500`} />
              )}
            </a>
          );
        })}
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-400 hover:text-white cursor-pointer"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full mt-4 glass-card border-white/5 py-4 px-6 md:hidden flex flex-col space-y-4 shadow-2xl animate-fade-in">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-sm font-medium py-2 border-b border-white/5 ${
                activeSection === link.href.substring(1) ? themeStyles.text : 'text-gray-400'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
