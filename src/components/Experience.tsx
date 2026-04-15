import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, Shield, Target, Cpu, ExternalLink, X, Loader2 } from 'lucide-react';
import { EXPERIENCES_DATA, decryptData } from '../utils/data';
import { motionVariants } from '../animations/motionVariants';
import { playCyberBeep } from '../utils/sound';

export const Experience = () => {
  const [selectedExp, setSelectedExp] = useState<any | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [glitchKey, setGlitchKey] = useState(0);

  useEffect(() => {
    if (selectedExp) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedExp]);

  const handleExpClick = (exp: any) => {
    setGlitchKey(prev => prev + 1);
    setIsScanning(true);
    setSelectedExp(exp);
    playCyberBeep(440, 0.1, 'square');
    
    // Simulate scanning
    setTimeout(() => {
      setIsScanning(false);
      playCyberBeep(880, 0.2, 'triangle');
    }, 1500);
  };

  return (
    <section id="experience" className="py-24 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold uppercase tracking-widest mb-2 flex items-center gap-4">
            <span className="w-12 h-0.5 bg-neon-blue" />
            Encrypted Dossiers
          </h2>
          <p className="text-white/40 font-mono text-sm">Accessing professional history records...</p>
        </div>

        <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-linear-to-b before:from-neon-blue before:via-neon-purple before:to-transparent">
          {EXPERIENCES_DATA.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              {/* Interactive Timeline Node */}
              <button
                onClick={() => handleExpClick(exp)}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-neon-blue bg-background text-neon-blue shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 hover:scale-125 hover:bg-neon-blue/20 transition-all duration-300 group/node"
              >
                <Briefcase size={16} className="group-hover/node:rotate-12 transition-transform" />
                <div className="absolute inset-0 rounded-full bg-neon-blue/20 animate-ping opacity-0 group-hover/node:opacity-100" />
              </button>

              {/* Content Card */}
              <motion.div
                key={`${exp.id}-${glitchKey}`}
                variants={{
                  initial: motionVariants.slideUp.initial,
                  animate: motionVariants.slideUp.animate,
                  glitch: motionVariants.glitch.animate
                }}
                initial="initial"
                animate={selectedExp?.id === exp.id ? "glitch" : "animate"}
                onClick={() => handleExpClick(exp)}
                className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel p-6 rounded-lg border-white/10 hover:border-neon-blue/50 transition-all duration-500 cursor-pointer group/card relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-neon-blue/30 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity" />
                
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg text-white group-hover/card:text-neon-blue transition-colors">{exp.role}</h3>
                </div>
                <div className="text-neon-accent text-sm font-mono mb-4">{exp.company}</div>
                <div className="flex items-center gap-2 text-[10px] text-white/40 font-mono mb-4">
                  <Calendar size={12} /> {exp.period}
                </div>
                <p className="text-sm text-white/60 font-mono leading-relaxed line-clamp-2">
                  {exp.description}
                </p>
                
                <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-neon-blue opacity-0 group-hover/card:opacity-100 transition-opacity uppercase tracking-widest">
                  Decrypt File <ExternalLink size={10} />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dossier Modal */}
      <AnimatePresence>
        {selectedExp && (
          <div className="fixed inset-0 z-2000 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedExp(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-[10px]"
            />
            <motion.div
              variants={motionVariants.terminal}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full max-w-6xl max-h-[90vh] glass-panel overflow-hidden border-neon-blue/30 flex flex-col relative"
            >
              <div className="absolute inset-0 pointer-events-none scanline opacity-10" />
              
              {/* Modal Header */}
              <div className="p-4 border-b border-neon-blue/20 flex justify-between items-center bg-neon-blue/5">
                <div className="flex items-center gap-4">
                  <Shield className="text-neon-blue animate-pulse" size={20} />
                  <div className="font-mono">
                    <div className="text-[10px] text-neon-blue/60 uppercase tracking-widest">Security Clearance: Level 4</div>
                    <div className="text-xs font-bold text-white uppercase tracking-tight">
                      {isScanning ? 'SCANNING_DATABASE...' : `DOSSIER: ${selectedExp.company.toUpperCase()}`}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedExp(null)}
                  className="p-2 hover:bg-neon-blue/20 rounded-full transition-colors text-neon-blue"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                {isScanning ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6 bg-black/40">
                    <Loader2 className="text-neon-blue animate-spin" size={48} />
                    <div className="font-mono text-neon-blue text-sm animate-pulse tracking-[0.5em] uppercase">
                      Decrypting Encrypted Sectors...
                    </div>
                    <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 1.5 }}
                        className="h-full bg-neon-blue"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Mission Debrief */}
                    <div className="lg:col-span-2 space-y-8">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-neon-blue">
                          <Target size={20} />
                          <h3 className="text-xl font-bold uppercase tracking-tight">Mission Debrief</h3>
                        </div>
                        <div className="glass-panel p-6 bg-white/5 border-white/10 rounded-xl space-y-4 max-h-400px overflow-y-auto custom-scrollbar">
                          {selectedExp.missionDebrief.map((point: string, i: number) => (
                            <div key={i} className="flex gap-4 group/item">
                              <span className="text-neon-blue font-mono mt-1">[{i+1}]</span>
                              <p className="text-white/70 font-mono text-sm leading-relaxed group-hover/item:text-white transition-colors">
                                {point}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Row: Tech Stack */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-neon-blue">
                          <Cpu size={20} />
                          <h3 className="text-xl font-bold uppercase tracking-tight">Tech Stack</h3>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          {selectedExp.techStack.map((tech: string) => (
                            <span 
                              key={tech}
                              className="px-4 py-2 bg-neon-blue/10 border border-neon-blue/30 text-neon-blue rounded-none font-mono text-xs uppercase tracking-widest hover:bg-neon-blue/20 hover:scale-105 transition-all cursor-default"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Digital Evidence */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 text-neon-blue">
                        <Briefcase size={20} />
                        <h3 className="text-xl font-bold uppercase tracking-tight">Digital Evidence</h3>
                      </div>
                      <div className="space-y-4">
                        {selectedExp.evidence.map((item: any, i: number) => (
                          <motion.div
                            key={i}
                            whileHover={{ scale: 1.02 }}
                            className="group/evidence relative rounded-lg overflow-hidden border border-white/10 aspect-video bg-black/40"
                          >
                            <img 
                              src={item.url} 
                              alt={item.title}
                              className="w-full h-full object-cover opacity-50 group-hover/evidence:opacity-80 transition-opacity"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${item.title}/800/600?blur=2`;
                              }}
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent" />
                            <div className="absolute bottom-0 left-0 p-4 w-full">
                              <div className="text-[10px] text-neon-blue font-mono uppercase tracking-widest mb-1">{item.type}</div>
                              <div className="text-xs font-bold text-white uppercase truncate">{item.title}</div>
                            </div>
                            <a 
                              href={item.url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="absolute top-4 right-4 p-2 bg-black/60 rounded-full opacity-0 group-hover/evidence:opacity-100 transition-opacity text-white hover:text-neon-blue"
                            >
                              <ExternalLink size={14} />
                            </a>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-neon-blue/20 bg-neon-blue/5 flex justify-center">
                <button 
                  onClick={() => setSelectedExp(null)}
                  className="px-12 py-3 bg-neon-blue/10 border border-neon-blue/30 text-neon-blue hover:bg-neon-blue/20 hover:scale-105 transition-all uppercase tracking-[0.3em] text-xs font-bold relative group"
                >
                  <span className="relative z-10">Terminate Session</span>
                  <div className="absolute inset-0 bg-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
