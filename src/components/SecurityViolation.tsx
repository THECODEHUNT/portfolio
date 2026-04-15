import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

export interface SecurityViolationRef {
  trigger: () => void;
}

export const SecurityViolation = forwardRef<SecurityViolationRef>((_, ref) => {
  const [isVisible, setIsVisible] = useState(false);

  useImperativeHandle(ref, () => ({
    trigger: () => {
      setIsVisible(true);
      setTimeout(() => setIsVisible(false), 3000);
    }
  }));

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[10000] px-6 py-3 bg-red-500/10 border border-red-500/50 backdrop-blur-md flex items-center gap-4"
        >
          <ShieldAlert className="text-red-500 animate-pulse" size={20} />
          <div className="font-mono">
            <div className="text-xs font-bold text-red-500 uppercase tracking-widest">Security Policy Violation</div>
            <div className="text-[10px] text-white/60 uppercase">Unauthorized access to developer tools detected.</div>
          </div>
          <div className="absolute inset-0 bg-red-500/5 animate-pulse pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
});

SecurityViolation.displayName = 'SecurityViolation';
