import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ChevronDown, ChevronUp, ExternalLink, Eye, X } from 'lucide-react';
import { CASE_FILES, decryptData } from '../utils/data';
import { motionVariants } from '../animations/motionVariants';
import { playCyberBeep } from '../utils/sound';

export const CaseFiles = () => {
  const [expandedCase, setExpandedCase] = useState<string | null>(null);
  const [viewingReport, setViewingReport] = useState<any | null>(null);

  useEffect(() => {
    if (viewingReport) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [viewingReport]);

  const toggleCase = (id: string) => {
    const isExpanding = expandedCase !== id;
    setExpandedCase(isExpanding ? id : null);
    playCyberBeep(isExpanding ? 770 : 550, 0.1, 'sine');
  };

  const openReport = (caseFile: any) => {
    setViewingReport(caseFile);
    playCyberBeep(880, 0.15, 'triangle');
  };

  const handleDownload = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <section id="cases" className="py-24 px-4 relative z-10 bg-black/30">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold uppercase tracking-widest mb-4">Case Files</h2>
          <div className="w-24 h-1 bg-neon-purple mx-auto" />
        </div>

        <motion.div 
          variants={motionVariants.staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {CASE_FILES.map((caseFile) => (
            <motion.div
              key={caseFile.id}
              variants={motionVariants.slideUp}
              whileHover={{ 
                scale: 1.01, 
                borderColor: 'rgba(155, 92, 255, 0.5)',
                boxShadow: '0 0 25px rgba(155, 92, 255, 0.15)'
              }}
              className={`border border-white/10 rounded-lg overflow-hidden transition-colors duration-300 group ${
                expandedCase === caseFile.id ? 'bg-white/5 border-neon-purple/30' : 'bg-black/40'
              }`}
            >
              <button
                onClick={() => toggleCase(caseFile.id)}
                className="w-full p-6 flex items-center justify-between text-left group"
              >
                <div className="flex items-center gap-6">
                  <span className="text-neon-purple font-mono text-xl font-bold group-hover:glow-purple transition-all duration-300">{caseFile.id}</span>
                  <div>
                    <h3 className="text-lg font-bold uppercase tracking-tight group-hover:text-neon-purple transition-colors duration-300">{caseFile.title}</h3>
                    <span className="text-[10px] px-2 py-0.5 bg-white/5 border border-white/10 rounded text-white/40 font-mono group-hover:border-neon-purple/30 transition-colors duration-300">
                      {caseFile.category}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="hidden md:block text-[10px] font-mono text-neon-accent">STATUS: {caseFile.status}</span>
                  {expandedCase === caseFile.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </button>

              <AnimatePresence>
                {expandedCase === caseFile.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-white/5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3 flex items-center gap-2">
                            <FileText size={12} /> Description
                          </h4>
                          <p className="text-sm text-white/70 font-mono leading-relaxed">
                            {caseFile.description}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3 flex items-center gap-2">
                            <ExternalLink size={12} /> Key Findings
                          </h4>
                          <div className="p-4 bg-black/40 border border-neon-purple/20 rounded font-mono text-xs text-neon-purple leading-relaxed">
                            {caseFile.findings}
                          </div>
                        </div>
                      </div>
                      <div className="mt-8 flex justify-end gap-6">
                        <button 
                          onClick={() => openReport(caseFile)}
                          className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-neon-purple hover:text-white transition-colors uppercase group/btn"
                        >
                          <Eye size={14} className="group-hover/btn:scale-110 transition-transform" /> View Full Report
                        </button>
                        <button 
                          onClick={() => handleDownload(caseFile.reportUrl)}
                          className="text-[10px] font-bold tracking-widest text-white/40 hover:text-neon-purple transition-colors uppercase"
                        >
                          Download .PDF
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Report Modal */}
      <AnimatePresence>
        {viewingReport && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewingReport(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-[10px]"
            />
            <motion.div
              variants={motionVariants.terminal}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full max-w-4xl max-h-[90vh] glass-panel overflow-hidden flex flex-col"
            >
              <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  <span className="ml-4 font-mono text-xs text-white/40 uppercase tracking-widest">
                    REPORT_VIEWER // CASE_{viewingReport.id}
                  </span>
                </div>
                <button 
                  onClick={() => setViewingReport(null)}
                  className="p-1 hover:bg-white/10 rounded transition-colors text-white/40 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8 font-mono custom-scrollbar">
                <div className="max-w-2xl mx-auto space-y-12">
                  <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-neon-purple tracking-tighter uppercase">{viewingReport.title}</h1>
                    <div className="flex justify-center gap-6 text-[10px] text-white/40 uppercase tracking-[0.3em]">
                      <span>ID: {viewingReport.id}</span>
                      <span>CAT: {viewingReport.category}</span>
                      <span>STATUS: {viewingReport.status}</span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <section>
                      <h2 className="text-neon-purple text-sm font-bold mb-4 flex items-center gap-2">
                        <span className="w-4 h-[1px] bg-neon-purple" /> 01_EXECUTIVE_SUMMARY
                      </h2>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {viewingReport.description}
                      </p>
                    </section>

                    <section>
                      <h2 className="text-neon-purple text-sm font-bold mb-4 flex items-center gap-2">
                        <span className="w-4 h-[1px] bg-neon-purple" /> 02_INVESTIGATION_FINDINGS
                      </h2>
                      <div className="p-6 bg-white/5 border border-white/10 rounded-lg space-y-4">
                        <p className="text-sm text-white/80 italic">
                          "Analysis conducted using standard forensic methodologies. Evidence preservation protocols maintained throughout the process."
                        </p>
                        <p className="text-sm text-neon-purple/80">
                          {viewingReport.findings}
                        </p>
                      </div>
                    </section>

                    <section>
                      <h2 className="text-neon-purple text-sm font-bold mb-4 flex items-center gap-2">
                        <span className="w-4 h-[1px] bg-neon-purple" /> 03_CONCLUSION
                      </h2>
                      <p className="text-sm text-white/60">
                        The investigation of {viewingReport.title} has yielded significant insights into {viewingReport.category.toLowerCase()} patterns. 
                        Further monitoring is recommended to ensure system integrity and prevent future incidents.
                      </p>
                    </section>
                  </div>

                  <div className="pt-12 border-t border-white/5 text-center">
                    <button 
                      onClick={() => setViewingReport(null)}
                      className="px-8 py-3 bg-neon-purple/10 border border-neon-purple/30 text-neon-purple hover:bg-neon-purple/20 transition-all uppercase tracking-widest text-xs font-bold"
                    >
                      Close Terminal
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
