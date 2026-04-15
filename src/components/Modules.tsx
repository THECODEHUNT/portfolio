import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ShieldAlert, Activity, Terminal, ChevronRight } from 'lucide-react';
import { LAB_MODULES } from '../utils/data';
import { Popup } from './Popup';
import { motionVariants } from '../animations/motionVariants';
import { playCyberBeep } from '../utils/sound';

const iconMap: any = {
  Search,
  ShieldAlert,
  Activity,
  Terminal
};

export const Modules = () => {
  const [activeModule, setActiveModule] = useState<string | null>(null);

  const handleModuleClick = (id: string) => {
    setActiveModule(id);
    playCyberBeep(660, 0.15, 'triangle'); // Different tone for module init
  };

  const renderModuleContent = () => {
    switch (activeModule) {
      case 'osint':
        return (
          <div className="space-y-4 font-mono text-sm">
            <p className="text-neon-blue"># OSINT Laboratory v1.0.4</p>
            <p className="text-white/80">Exploring open-source intelligence techniques for information gathering and analysis. Currently learning tools like Maltego CE and practicing OSINT workflows.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="p-4 bg-white/5 border border-white/10 rounded">
                <h4 className="text-neon-accent mb-2">Tools</h4>
                <ul className="list-disc list-inside text-white/60 space-y-1">
                  <li>Maltego CE</li>
                  <li>Shodan</li>
                  <li>SpiderFoot</li>
                  <li>Digital Profiling Tools</li>
                </ul>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded">
                <h4 className="text-neon-accent mb-2">Workflows</h4>
                <ul className="list-disc list-inside text-white/60 space-y-1">
                  <li>Footprinting</li>
                  <li>Metadata Extraction</li>
                  <li>Digital Profiling</li>
                  <li>Information Gathering</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <a 
                href="#cases" 
                onClick={() => setActiveModule(null)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-neon-blue/10 border border-neon-blue/30 text-neon-blue hover:bg-neon-blue/20 transition-all rounded uppercase tracking-widest text-xs font-bold"
              >
                View Related Case Files <ChevronRight size={14} />
              </a>
            </div>
          </div>
        );
      case 'forensics':
        return (
          <div className="space-y-4 font-mono text-sm">
            <p className="text-neon-purple"># Digital Forensics Lab v2.1.0</p>
            <p className="text-white/80">Learning digital forensic investigation techniques including evidence acquisition and analysis. Hands-on practice with industry-standard tools.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="p-4 bg-white/5 border border-white/10 rounded">
                <h4 className="text-neon-purple mb-2">Capabilities</h4>
                <ul className="list-disc list-inside text-white/60 space-y-1">
                  <li>Memory & Disk Analysis (basic)</li>
                  <li>File & Artifact Recovery</li>
                  <li>Registry Analysis</li>
                  <li>Evidence Handling</li>
                </ul>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded">
                <h4 className="text-neon-purple mb-2">Environment</h4>
                <ul className="list-disc list-inside text-white/60 space-y-1">
                  <li>Autopsy</li>
                  <li>FTK Imager</li>
                  <li>Volatility (learning)</li>
                  <li>Cellebrite UFED (basic exposure)</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <a 
                href="#cases" 
                onClick={() => setActiveModule(null)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-neon-purple/10 border border-neon-purple/30 text-neon-purple hover:bg-neon-purple/20 transition-all rounded uppercase tracking-widest text-xs font-bold"
              >
                View Related Case Files <ChevronRight size={14} />
              </a>
            </div>
          </div>
        );
      case 'network':
        return (
          <div className="space-y-4 font-mono text-sm">
            <p className="text-neon-accent"># Network Analysis Module</p>
            <p className="text-white/80">Learning network traffic analysis and monitoring techniques. Practiced packet inspection and protocol analysis.</p>
            <div className="mt-6 p-4 bg-black border border-neon-accent/30 rounded">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs text-neon-accent">PROTOCOL ANALYSIS</span>
                <span className="text-[10px] text-white/40">TOOL: WIRESHARK</span>
              </div>
              <div className="space-y-2 opacity-70">
                <div className="flex gap-4 text-[10px]">
                  <span className="text-neon-accent">HTTP</span>
                  <span className="text-white/40">-{">"}</span>
                  <span className="text-white">Port 80</span>
                  <span className="ml-auto">Cleartext Analysis</span>
                </div>
                <div className="flex gap-4 text-[10px]">
                  <span className="text-neon-accent">DNS</span>
                  <span className="text-white/40">-{">"}</span>
                  <span className="text-white">Port 53</span>
                  <span className="ml-auto">Query Inspection</span>
                </div>
                <div className="flex gap-4 text-[10px]">
                  <span className="text-neon-accent">TCP/IP</span>
                  <span className="text-white/40">-{">"}</span>
                  <span className="text-white">Handshake</span>
                  <span className="ml-auto">Flow Control</span>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <a 
                href="#cases" 
                onClick={() => setActiveModule(null)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-neon-accent/10 border border-neon-accent/30 text-neon-accent hover:bg-neon-accent/20 transition-all rounded uppercase tracking-widest text-xs font-bold"
              >
                View Related Case Files <ChevronRight size={14} />
              </a>
            </div>
          </div>
        );
      case 'exploit':
        return (
          <div className="space-y-4 font-mono text-sm">
            <p className="text-red-500"># Exploits Lab (Safe Environment)</p>
            <p className="text-white/80">Understanding basic web vulnerabilities and practicing in controlled lab environments.</p>
            <div className="mt-6 space-y-4">
              <div className="p-4 border border-red-500/20 bg-red-500/5 rounded">
                <h4 className="text-red-500 mb-2 font-bold uppercase text-xs">Vulnerability: SQL Injection</h4>
                <p className="text-xs text-white/60 mb-2">Learning how unvalidated input can affect database queries.</p>
                <code className="block p-2 bg-black text-white/40 text-xs">
                  ' OR 1=1 --
                </code>
              </div>
              <div className="p-4 border border-red-500/20 bg-red-500/5 rounded">
                <h4 className="text-red-500 mb-2 font-bold uppercase text-xs">Vulnerability: XSS</h4>
                <p className="text-xs text-white/60 mb-2">Analyzing how scripts can be injected into web pages.</p>
                <code className="block p-2 bg-black text-white/40 text-xs">
                  &lt;script&gt;alert('XSS')&lt;/script&gt;
                </code>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <a 
                href="#cases" 
                onClick={() => setActiveModule(null)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-red-500/10 border border-red-500/30 text-red-500 hover:bg-red-500/20 transition-all rounded uppercase tracking-widest text-xs font-bold"
              >
                View Related Case Files <ChevronRight size={14} />
              </a>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="modules" className="py-24 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold uppercase tracking-widest mb-2 flex items-center gap-4">
            <span className="w-12 h-[1px] bg-neon-blue" />
            Cyber Lab Modules
          </h2>
          <p className="text-white/40 font-mono text-sm">Select a module to initialize the interface.</p>
        </div>

        <motion.div 
          variants={motionVariants.staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {LAB_MODULES.map((module) => {
            const Icon = iconMap[module.icon];
            return (
              <motion.div
                key={module.id}
                variants={motionVariants.slideUp}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => handleModuleClick(module.id)}
                className="group relative p-8 glass-panel cursor-pointer overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-1 h-full bg-${module.color} opacity-50`} />
                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-${module.color}/20 transition-colors duration-300`}>
                    <Icon className={`text-${module.color}`} size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-2 uppercase tracking-tight group-hover:text-neon-blue transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-sm text-white/40 font-mono leading-relaxed">
                    {module.description}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-[10px] text-neon-blue font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    INITIALIZE <ChevronRight size={12} />
                  </div>
                </div>
                
                {/* Background Glow */}
                <div className={`absolute -bottom-10 -right-10 w-32 h-32 bg-${module.color}/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <Popup 
        isOpen={!!activeModule} 
        onClose={() => setActiveModule(null)}
        title={`MODULE_INIT: ${activeModule?.toUpperCase()}`}
      >
        {renderModuleContent()}
      </Popup>
    </section>
  );
};
