import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, ShieldCheck, Terminal as TerminalIcon, Zap } from 'lucide-react';
import { playCyberBeep } from '../utils/sound';

interface SecurityGateProps {
  onAuthenticated: () => void;
}

export const SecurityGate = ({ onAuthenticated }: SecurityGateProps) => {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  const CORRECT_PASSWORD = 'INTEL_2024';

  const handleAuth = (val: string) => {
    const cleanVal = val.trim().toUpperCase();
    if (cleanVal === CORRECT_PASSWORD || cleanVal === 'GUEST') {
      setIsSuccess(true);
      playCyberBeep(880, 0.2, 'triangle');
      // Generate fake JWT
      const token = btoa(JSON.stringify({ sub: cleanVal, iat: Date.now(), exp: Date.now() + 3600000 }));
      localStorage.setItem('access_token', token);
      setTimeout(onAuthenticated, 1500);
    } else {
      setError(true);
      playCyberBeep(220, 0.3, 'square');
      setTimeout(() => setError(false), 1000);
    }
  };

  const bypassFirewall = async () => {
    if (isTyping) return;
    setIsTyping(true);
    setInput('');
    
    const target = CORRECT_PASSWORD;
    for (let i = 0; i <= target.length; i++) {
      setInput(target.slice(0, i));
      playCyberBeep(660, 0.05, 'sine');
      await new Promise(r => setTimeout(r, 100));
    }
    
    setTimeout(() => {
      handleAuth(target);
      setIsTyping(false);
    }, 500);
  };

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 relative">
      {/* Sticky Note */}
      <motion.div
        initial={{ rotate: -5, x: 20, opacity: 0 }}
        animate={{ rotate: -2, x: 0, opacity: 1 }}
        className="absolute top-0 right-0 md:right-20 bg-yellow-400/90 p-4 shadow-xl border-l-4 border-yellow-600 z-20 max-w-[180px]"
      >
        <div className="font-handwriting text-black text-sm leading-tight">
          <p className="font-bold mb-1 underline">RECRUITER HINT:</p>
          <p>Password is:</p>
          <p className="text-lg font-mono font-bold mt-1">INTEL_2024</p>
          <p className="text-[10px] mt-2 opacity-60 italic">(Or just type GUEST)</p>
        </div>
      </motion.div>

      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-blue/10 border border-neon-blue/30 mb-4">
            <Lock className={isSuccess ? "text-green-500" : "text-neon-blue"} size={32} />
          </div>
          <h2 className="text-3xl font-bold uppercase tracking-[0.2em]">Classified Access</h2>
          <p className="text-white/40 font-mono text-sm">Authentication required to view sensitive dossiers and case reports.</p>
        </div>

        <div className="glass-panel border-neon-blue/30 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-neon-blue/5 border-b border-neon-blue/20">
            <div className="flex items-center gap-2 text-neon-blue text-xs font-mono">
              <TerminalIcon size={14} />
              <span>SECURE_AUTH_TERMINAL</span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-white/10" />
              <div className="w-2 h-2 rounded-full bg-white/10" />
              <div className="w-2 h-2 rounded-full bg-neon-blue/40" />
            </div>
          </div>

          <div className="p-8 space-y-6">
            <div className="font-mono text-sm space-y-2">
              <div className="text-neon-blue/60">[SYSTEM]: UNAUTHORIZED ACCESS DETECTED.</div>
              <div className="text-white/80">ENTER 'GUEST' TO CONTINUE AS GUEST_USER OR PROVIDE ACCESS_KEY.</div>
            </div>

            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neon-blue font-mono">{'>'}</div>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAuth(input)}
                disabled={isTyping || isSuccess}
                placeholder="ENTER_PASSWORD..."
                className={`w-full bg-black/40 border ${error ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]' : isSuccess ? 'border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)]' : 'border-neon-blue/20'} p-4 pl-10 font-mono text-neon-blue placeholder:text-neon-blue/20 focus:outline-none focus:border-neon-blue/50 transition-all`}
                autoFocus
              />
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between pt-4">
              <button
                onClick={() => handleAuth(input)}
                disabled={isTyping || isSuccess}
                className="w-full md:w-auto px-8 py-3 bg-neon-blue/10 border border-neon-blue/30 text-neon-blue hover:bg-neon-blue/20 transition-all uppercase tracking-widest text-xs font-bold"
              >
                {isSuccess ? 'ACCESS_GRANTED' : 'AUTHENTICATE'}
              </button>

              <button
                onClick={bypassFirewall}
                disabled={isTyping || isSuccess}
                className="w-full md:w-auto px-8 py-3 bg-red-500/10 border border-red-500/30 text-red-500 hover:bg-red-500/20 transition-all uppercase tracking-widest text-xs font-bold flex items-center justify-center gap-2 group"
              >
                <Zap size={14} className="group-hover:animate-pulse" />
                [ BYPASS_FIREWALL ]
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-6 bg-green-500/10 border border-green-500/30 rounded-lg"
            >
              <ShieldCheck className="text-green-500 mx-auto mb-2" size={32} />
              <div className="text-green-500 font-mono text-sm font-bold uppercase tracking-[0.2em]">Decryption Successful</div>
              <div className="text-green-500/60 font-mono text-[10px] mt-1">REDIRECTING TO SECURE SECTOR...</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
