import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, GraduationCap, ChevronRight, X, FileText, Award, Image as ImageIcon, Loader2, ExternalLink } from 'lucide-react';
import { EDUCATION_LOGS, decryptData } from '../utils/data';
import { playCyberBeep } from '../utils/sound';
import { motionVariants } from '../animations/motionVariants';

export const Education = () => {
  const [activeLog, setActiveLog] = useState<string | null>(null);
  const [selectedReport, setSelectedReport] = useState<any | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    if (selectedReport) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedReport]);

  const handleViewReport = (log: any) => {
    setIsScanning(true);
    setSelectedReport(log);
    playCyberBeep(660, 0.1, 'square');
    
    setTimeout(() => {
      setIsScanning(false);
      playCyberBeep(990, 0.2, 'triangle');
    }, 1200);
  };

  return (
    <section id="education" className="py-24 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold uppercase tracking-[0.3em] mb-2 flex items-center gap-4">
            <span className="w-12 h-1px bg-neon-purple" />
            [SKILLS_ACQUISITION_LOG]
          </h2>
          <p className="text-white/40 font-mono text-sm uppercase tracking-widest">System Upgrade History // Academic Records</p>
        </div>

        <div className="space-y-6 font-mono">
          {EDUCATION_LOGS.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onClick={() => setActiveLog(activeLog === log.id ? null : log.id)}
              className={`group cursor-pointer relative overflow-hidden transition-all duration-500 ${
                log.highlight 
                  ? 'border-l-4 border-neon-blue bg-neon-blue/5 shadow-[0_0_20px_rgba(0,243,255,0.05)]' 
                  : 'border-l-4 border-white/10 bg-white/5'
              } p-6 hover:bg-white/10`}
            >
              {log.highlight && (
                <div className="absolute top-0 right-0 p-2">
                  <Cpu className="text-neon-blue animate-pulse" size={16} />
                </div>
              )}

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className={`text-[10px] uppercase tracking-[0.2em] font-bold ${log.highlight ? 'text-neon-blue' : 'text-white/40'}`}>
                    {log.type}
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-neon-blue transition-colors">{log.title}</h3>
                  <div className="text-sm text-white/60">{log.institution}</div>
                </div>

                <div className="text-right">
                  {log.progress ? (
                    <div className="space-y-2">
                      <div className="text-[10px] text-neon-purple animate-pulse font-bold tracking-widest">
                        [ENCRYPTING_SKILLS... {log.progress}%]
                      </div>
                      <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden ml-auto">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${log.progress}%` }}
                          className="h-full bg-neon-purple"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-white/40 font-bold tracking-widest">
                      {log.period} // {log.status}
                    </div>
                  )}
                </div>
              </div>

              <AnimatePresence>
                {activeLog === log.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 mt-6 border-t border-white/10">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        {log.modules.map((module, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-white/50 hover:text-neon-blue transition-colors">
                            <ChevronRight size={12} className="text-neon-blue" />
                            <span>{module}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-end gap-4 flex-wrap">
                        {log.evidence && Array.isArray(log.evidence) ? (
                          log.evidence.map((item, idx) => (
                            <a 
                              key={idx}
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-2 px-4 py-2 bg-neon-blue/10 border border-neon-blue/30 text-neon-blue text-[10px] font-bold uppercase tracking-widest hover:bg-neon-blue hover:text-black transition-all"
                            >
                              {item.type === 'Certificate' ? <GraduationCap size={14} /> : <ImageIcon size={14} />}
                              {item.title}
                            </a>
                          ))
                        ) : log.evidence ? (
                          <a 
                            href={(log.evidence as any).url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-2 px-4 py-2 bg-neon-blue/10 border border-neon-blue/30 text-neon-blue text-[10px] font-bold uppercase tracking-widest hover:bg-neon-blue hover:text-black transition-all"
                          >
                            <GraduationCap size={14} />
                            Certificate
                          </a>
                        ) : null}
                        {log.report && (
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewReport(log);
                            }}
                            className="flex items-center gap-2 px-4 py-2 bg-neon-purple/10 border border-neon-purple/30 text-neon-purple text-[10px] font-bold uppercase tracking-widest hover:bg-neon-purple hover:text-black transition-all"
                          >
                            <FileText size={14} />
                            View Full Report
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education Report Modal */}
      <AnimatePresence>
        {selectedReport && (
          <div className="fixed inset-0 z-2000 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedReport(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-[15px]"
            />
            <motion.div
              variants={motionVariants.terminal}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full max-w-5xl max-h-[85vh] glass-panel overflow-hidden border-neon-purple/30 flex flex-col relative"
            >
              <div className="absolute inset-0 pointer-events-none scanline opacity-10" />
              
              {/* Modal Header */}
              <div className="p-4 border-b border-neon-purple/20 flex justify-between items-center bg-neon-purple/5">
                <div className="flex items-center gap-4">
                  <GraduationCap className="text-neon-purple animate-pulse" size={20} />
                  <div className="font-mono">
                    <div className="text-[10px] text-neon-purple/60 uppercase tracking-widest">Academic Database Access</div>
                    <div className="text-xs font-bold text-white uppercase tracking-tight">
                      {isScanning ? 'RETRIEVING_RECORDS...' : `ACADEMIC_REPORT: ${selectedReport.institution.toUpperCase()}`}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedReport(null)}
                  className="p-2 hover:bg-neon-purple/20 rounded-full transition-colors text-neon-purple"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
                {isScanning ? (
                  <div className="flex flex-col items-center justify-center h-64 space-y-6">
                    <Loader2 className="text-neon-purple animate-spin" size={48} />
                    <div className="font-mono text-neon-purple text-sm animate-pulse tracking-[0.5em] uppercase">
                      Accessing Encrypted Academic Sectors...
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left: Academic Details */}
                    <div className="space-y-8">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-neon-purple">
                          <FileText size={20} />
                          <h3 className="text-xl font-bold uppercase tracking-tight">Academic Details</h3>
                        </div>
                        <div className="glass-panel p-6 bg-white/5 border-white/10 rounded-xl space-y-4">
                          {selectedReport.report.academicDetails.map((detail: string, i: number) => (
                            <div key={i} className="flex gap-4 group/item">
                              <span className="text-neon-purple font-mono mt-1">[{i+1}]</span>
                              <p className="text-white/70 font-mono text-sm leading-relaxed group-hover/item:text-white transition-colors">
                                {detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-neon-purple">
                          <Award size={20} />
                          <h3 className="text-xl font-bold uppercase tracking-tight">Certificates</h3>
                        </div>
                        <div className="space-y-3">
                          {selectedReport.report.certificates.map((cert: any, i: number) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg group/cert hover:border-neon-purple/50 transition-all relative overflow-hidden">
                              <div>
                                <div className="text-sm font-bold text-white group-hover/cert:text-neon-purple transition-colors">{cert.title}</div>
                                <div className="text-[10px] text-white/40 font-mono uppercase">{cert.issuer} // {cert.date}</div>
                              </div>
                              <div className="flex items-center gap-3">
                                {selectedReport.evidence?.url && (
                                  <a 
                                    href={selectedReport.evidence.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 bg-white/5 rounded-full opacity-0 group-hover/cert:opacity-100 transition-opacity text-white hover:text-neon-purple"
                                  >
                                    <ExternalLink size={14} />
                                  </a>
                                )}
                                <Award size={16} className="text-white/20 group-hover/cert:text-neon-purple transition-colors" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right: Photos */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 text-neon-purple">
                        <ImageIcon size={20} />
                        <h3 className="text-xl font-bold uppercase tracking-tight">Visual Records</h3>
                      </div>
                      <div className="grid grid-cols-1 gap-4">
                        {/* Show items from evidence array if they are images/gallery */}
                        {selectedReport.evidence && Array.isArray(selectedReport.evidence) && 
                          selectedReport.evidence.map((item: any, i: number) => (
                            <div key={`ev-${i}`} className="relative rounded-lg overflow-hidden border border-white/10 aspect-video bg-black/40 group/photo">
                              <img 
                                src={item.url} 
                                alt={item.title}
                                className="w-full h-full object-cover opacity-60 group-hover/photo:opacity-100 transition-opacity duration-500"
                                referrerPolicy="no-referrer"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${item.title}/800/600?blur=1`;
                                }}
                              />
                              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/photo:opacity-100 transition-opacity" />
                              <div className="absolute bottom-4 left-4 font-mono text-[10px] text-neon-purple opacity-0 group-hover/photo:opacity-100 transition-opacity">
                                {item.type.toUpperCase()}_{i+1}.DAT
                              </div>
                              <a 
                                href={item.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="absolute top-4 right-4 p-2 bg-black/60 rounded-full opacity-0 group-hover/photo:opacity-100 transition-opacity text-white hover:text-neon-purple"
                              >
                                <ExternalLink size={14} />
                              </a>
                            </div>
                          ))
                        }
                        {/* Fallback to report.photos if evidence array is not used for photos */}
                        {(!selectedReport.evidence || !Array.isArray(selectedReport.evidence)) && selectedReport.report.photos.map((photo: string, i: number) => (
                          <div key={i} className="relative rounded-lg overflow-hidden border border-white/10 aspect-video bg-black/40 group/photo">
                            <img 
                              src={photo} 
                              alt="Academic Record"
                              className="w-full h-full object-cover opacity-60 group-hover/photo:opacity-100 transition-opacity duration-500"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${photo}/800/600?blur=1`;
                              }}
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/photo:opacity-100 transition-opacity" />
                            <div className="absolute bottom-4 left-4 font-mono text-[10px] text-neon-purple opacity-0 group-hover/photo:opacity-100 transition-opacity">
                              IMG_REF_{i+1}.DAT
                            </div>
                            <a 
                              href={photo} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="absolute top-4 right-4 p-2 bg-black/60 rounded-full opacity-0 group-hover/photo:opacity-100 transition-opacity text-white hover:text-neon-purple"
                            >
                              <ExternalLink size={14} />
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-neon-purple/20 bg-linear-to-t from-neon-purple/5 to-transparent flex justify-center">
                <button 
                  onClick={() => setSelectedReport(null)}
                  className="px-12 py-3 bg-neon-purple/10 border border-neon-purple/30 text-neon-purple hover:bg-neon-purple/20 hover:scale-105 transition-all uppercase tracking-[0.3em] text-xs font-bold"
                >
                  Close Academic File
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
