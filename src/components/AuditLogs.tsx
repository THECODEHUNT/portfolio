import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Activity, X, ChevronUp } from 'lucide-react';
import { playCyberBeep } from '../utils/sound';

const LOG_MESSAGES = [
  "[SYS] Packet intercepted: 192.168.1.45",
  "[AUTH] Access Token Validated",
  "[SEC] Firewall rules synchronized",
  "[NET] Encrypted tunnel established",
  "[SYS] Memory scrub complete",
  "[SEC] Unauthorized scan detected",
  "[SYS] Kernel integrity check: OK",
  "[AUTH] Session token refreshed",
  "[NET] DNS query: 8.8.8.8 [RESOLVED]",
  "[SEC] SQL injection attempt blocked",
  "[SYS] Garbage collection triggered",
  "[NET] Ping latency: 0.02ms",
  "[SEC] Port sweep detected: IP 45.33.2.11",
  "[AUTH] Guest user logged in",
  "[SYS] Analyzing packet headers..."
];

const TypewriterLog = ({ text, isNew }: { text: string, isNew: boolean }) => {
  const [displayedText, setDisplayedText] = useState(isNew ? '' : text);

  useEffect(() => {
    if (isNew) {
      let i = 0;
      const timer = setInterval(() => {
        setDisplayedText(text.slice(0, i));
        i++;
        if (i > text.length) clearInterval(timer);
      }, 20);
      return () => clearInterval(timer);
    }
  }, [text, isNew]);

  return <span>{displayedText}</span>;
};

export const AuditLogs = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const addLog = () => {
    const randomLog = LOG_MESSAGES[Math.floor(Math.random() * LOG_MESSAGES.length)];
    const timestamp = new Date().toLocaleTimeString();
    const fullLog = `[${timestamp}] ${randomLog}`;
    setLogs(prev => [fullLog, ...prev.slice(0, 14)]);
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Only add log if clicking interactive elements
      if (target.closest('button') || target.closest('a') || target.closest('.glass-panel')) {
        addLog();
      }
    };

    window.addEventListener('click', handleClick);

    // Initial logs
    for (let i = 0; i < 3; i++) {
      setTimeout(addLog, i * 300);
    }

    return () => {
      window.removeEventListener('click', handleClick);
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [logs]);

  const toggleConsole = () => {
    setIsOpen(!isOpen);
    playCyberBeep(isOpen ? 440 : 880, 0.05, 'sine');
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] hidden md:block pointer-events-none">
      <div className="flex flex-col items-end gap-4">
        {/* Log Window */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(10px)' }}
              className="w-80 h-64 glass-panel bg-black/60 backdrop-blur-xl border border-neon-blue/30 p-4 flex flex-col overflow-hidden shadow-[0_0_30px_rgba(0,243,255,0.1)] pointer-events-auto"
            >
              <div className="flex items-center justify-between mb-3 border-b border-neon-blue/20 pb-2">
                <div className="flex items-center gap-2">
                  <Activity className="w-3 h-3 text-green-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-neon-blue tracking-[0.2em] uppercase">System Audit Console</span>
                </div>
                <button 
                  onClick={toggleConsole}
                  className="text-white/40 hover:text-neon-blue transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
              
              <div 
                ref={scrollRef}
                className="flex-1 overflow-y-auto custom-scrollbar font-mono text-[9px] space-y-2"
              >
                <AnimatePresence mode="popLayout">
                  {logs.map((log, i) => (
                    <motion.div
                      key={`${log}-${i}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`${i === 0 ? 'text-neon-blue' : 'text-white/40'} leading-tight border-l border-white/5 pl-2`}
                    >
                      <TypewriterLog text={log} isNew={i === 0} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              
              <div className="mt-2 pt-2 border-t border-white/5 flex justify-between items-center">
                <div className="flex gap-1">
                  <div className="w-1 h-1 rounded-full bg-neon-blue animate-ping" />
                  <div className="w-1 h-1 rounded-full bg-neon-blue/40" />
                  <div className="w-1 h-1 rounded-full bg-neon-blue/20" />
                </div>
                <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Secure_Session_Active</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle Button */}
        <motion.button
          onClick={toggleConsole}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`pointer-events-auto flex items-center gap-3 px-4 py-2 glass-panel border transition-all duration-300 group ${
            isOpen 
              ? 'bg-neon-blue/20 border-neon-blue shadow-[0_0_15px_rgba(0,243,255,0.3)]' 
              : 'bg-black/40 border-white/10 hover:border-neon-blue/50'
          }`}
        >
          <div className="relative">
            <Terminal size={16} className={isOpen ? 'text-neon-blue' : 'text-white/60'} />
            {!isOpen && logs.length > 0 && (
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-neon-blue rounded-full animate-pulse shadow-[0_0_5px_#00f3ff]" />
            )}
          </div>
          <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isOpen ? 'text-neon-blue' : 'text-white/40 group-hover:text-white'}`}>
            {isOpen ? 'Close Console' : 'System Monitor'}
          </span>
          {!isOpen && <ChevronUp size={12} className="text-white/20 group-hover:text-neon-blue transition-colors" />}
        </motion.button>
      </div>
    </div>
  );
};
