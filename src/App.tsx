import React, { useEffect, useState, useRef } from 'react';
import { Hero } from './components/Hero';
import { Modules } from './components/Modules';
import { CaseFiles } from './components/CaseFiles';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { CursorGlow } from './components/CursorGlow';
import { Background3D } from './components/Background3D';
import { ScrollToTop } from './components/ScrollToTop';
import { playCyberBeep } from './utils/sound';
import { AuditLogs } from './components/AuditLogs';
import { SecurityViolation, SecurityViolationRef } from './components/SecurityViolation';
import { SecurityGate } from './components/SecurityGate';
import { Education } from './components/Education';
import { WriteUps } from './components/WriteUps';
import { SkillsMatrix } from './components/SkillsMatrix';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const violationRef = useRef<SecurityViolationRef>(null);

  useEffect(() => {
    const handleGlobalClick = () => playCyberBeep(880, 0.1);
    window.addEventListener('click', handleGlobalClick);

    // Intersection Observer for active section
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('section[id]').forEach(section => observer.observe(section));

    // Check for existing session
    const token = localStorage.getItem('access_token');
    if (token) {
      setIsAuthenticated(true);
    }

    // Active Defense Layer
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      violationRef.current?.trigger();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const isDevTools = 
        e.key === 'F12' || 
        (e.ctrlKey && e.shiftKey && e.key === 'I') || 
        (e.ctrlKey && e.key === 'u') ||
        (e.metaKey && e.altKey && e.key === 'i');

      if (isDevTools) {
        e.preventDefault();
        violationRef.current?.trigger();
      }
    };

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);

    // Smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => { // Changed to arrow function
    e.preventDefault();
    const href = anchor.getAttribute('href'); // Access anchor directly
    if (href) {
      document.querySelector(href)?.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
    return () => {
      window.removeEventListener('click', handleGlobalClick);
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-white selection:bg-neon-blue/30 selection:text-neon-blue overflow-x-hidden">
      {/* Global Effects */}
      <Background3D />
      <div className="fixed inset-0 z-1 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      <CursorGlow />
      <ScrollToTop />
      <div className="scanline" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full h-15 z-1000 bg-black/60 backdrop-blur-[10px] border-b border-neon-blue/20 flex items-center justify-between px-8">
        <div className="flex items-center gap-4">
          <div className="text-neon-blue font-bold tracking-tighter text-xl cursor-pointer">
            PAWANPREET_KAUR<span className="animate-pulse">_</span>
          </div>
          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
            <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">[STATUS: ONLINE]</span>
          </div>
        </div>
        <div className="hidden md:flex gap-8 items-center h-full">
          {['modules', 'skills', 'cases', 'experience', 'education', 'writeups', 'contact'].map((item) => (
            <a 
              key={item}
              href={`#${item}`} 
              className={`text-[14px] md:text-[16px] font-bold tracking-[0.15em] uppercase transition-all duration-300 relative h-full flex items-center group ${
                activeSection === item 
                  ? 'text-neon-blue drop-shadow-[0_0_8px_#00f3ff]' 
                  : 'text-white/40 hover:text-neon-blue hover:drop-shadow-[0_0_5px_#00f3ff]'
              }`}
            >
              {item}
              {activeSection === item && (
                <motion.div 
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-neon-blue shadow-[0_0_15px_#00f3ff]"
                />
              )}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-blue group-hover:w-full transition-all duration-300 opacity-50" />
            </a>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <Modules />
        <SkillsMatrix />
        
        {/* Classified Sections */}
        <section className="relative">
          <AnimatePresence mode="wait">
            {!isAuthenticated ? (
              <motion.div
                key="security-gate"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-24"
              >
                <SecurityGate onAuthenticated={() => setIsAuthenticated(true)} />
              </motion.div>
            ) : (
              <motion.div
                key="classified-content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <CaseFiles />
                <Experience />
                <Education />
                <WriteUps />
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <Contact />
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-4 border-t border-white/5 bg-black/80">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-white/20 font-mono text-[10px] tracking-widest">
            © 2026 PAWANPREET KAUR // CYBER_LAB_PORTFOLIO
          </div>
          <div className="flex gap-6 text-white/20 font-mono text-[10px] tracking-widest">
            <span>IIT MANDI (MINOR CS)</span>
            <span>BHARATI COLLEGE, DU</span>
          </div>
          <div className="text-white/20 font-mono text-[10px] tracking-widest uppercase">
            Encrypted with AES-256
          </div>
        </div>
      </footer>

      <AuditLogs />
      <SecurityViolation ref={violationRef} />
    </div>
  );
}
