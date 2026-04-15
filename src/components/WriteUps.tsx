import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, BookOpen, Calendar, Tag } from 'lucide-react';
import { WRITE_UPS } from '../utils/data';

export const WriteUps = () => {
  return (
    <section id="writeups" className="py-24 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-bold uppercase tracking-tighter mb-4">Intel Reports</h2>
            <p className="text-white/50 font-mono max-w-xl">
              Technical write-ups and research shared across secure networks. 
              Documenting methodologies and findings from the field.
            </p>
          </div>
          <div className="text-right font-mono text-[10px] text-neon-blue uppercase tracking-[0.3em]">
            Database_Status: Synchronized
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WRITE_UPS.map((report, index) => (
            <motion.a
              key={report.id}
              href={report.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-500" />
              
              <div className="relative bg-black/40 border border-white/10 p-8 rounded-lg hover:border-white/20 transition-all h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-2 text-neon-blue font-mono text-[10px] uppercase tracking-widest">
                    <BookOpen size={12} />
                    <span>{report.platform} Report</span>
                  </div>
                  <ExternalLink size={14} className="text-white/20 group-hover:text-neon-blue transition-colors" />
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-neon-blue transition-colors">
                  {report.title}
                </h3>

                <p className="text-white/50 text-sm font-mono mb-6 flex-grow">
                  {report.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/5">
                  <div className="flex flex-wrap gap-2">
                    {report.tags.map(tag => (
                      <span key={tag} className="flex items-center gap-1 text-[9px] font-mono text-white/30 uppercase tracking-tighter bg-white/5 px-2 py-1 rounded">
                        <Tag size={8} />
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-white/30">
                    <Calendar size={10} />
                    {report.date}
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-12 p-6 border border-dashed border-white/10 rounded-lg text-center"
        >
          <p className="text-white/30 font-mono text-xs uppercase tracking-widest">
            More transmissions pending decryption...
          </p>
        </motion.div>
      </div>
    </section>
  );
};
