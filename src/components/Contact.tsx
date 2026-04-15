import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, Github, Linkedin, Terminal } from 'lucide-react';
import { playCyberBeep } from '../utils/sound';
import { decryptData } from '../utils/data';

export const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const EMAIL = "cGF3YW5wcmVldC5rYXVyMjAwMEBnbWFpbC5jb20=";
  const GITHUB = "aHR0cHM6Ly9naXRodWIuY29tL1RIRUNPREVIVU5U";
  const LINKEDIN = "aHR0cHM6Ly93d3cubGlua2VkaW4uY29tL2luL3Bhd2FucHJlZXRrYXVyLWN5YmVyLw==";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    playCyberBeep(1000, 0.5, 'sine'); // Transmission start sound

    try {
      // Using Formspree for real email delivery
      // Note: You can replace this email with a Formspree ID later for better privacy
      const response = await fetch('https://formspree.io/f/pawanpreet.kaur2000@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formState)
      });

      if (response.ok) {
        setIsSent(true);
        playCyberBeep(1500, 0.2, 'sine'); // Success sound
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setIsSent(false), 5000);
      } else {
        throw new Error('Transmission failed');
      }
    } catch (error) {
      console.error("Transmission Error:", error);
      alert("Transmission failed. Please check your connection or use direct email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 relative z-10 bg-black/50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-bold uppercase tracking-tighter mb-6">Establish Connection</h2>
          <p className="text-white/60 font-mono mb-12 leading-relaxed">
            Ready to collaborate on cybersecurity research, digital forensics, or development projects. Reach out via secure channels.
          </p>
          
          <div className="grid grid-cols-1 gap-4">
            <a 
              href={`mailto:${decryptData(EMAIL)}`} 
              className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg group hover:border-neon-blue transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-neon-blue/10 flex items-center justify-center group-hover:bg-neon-blue/20 transition-colors">
                  <Mail className="text-neon-blue" size={18} />
                </div>
                <span className="text-sm font-mono uppercase tracking-widest text-white/70 group-hover:text-white transition-colors">Secure Email</span>
              </div>
              <div className="text-[10px] font-mono text-neon-blue opacity-0 group-hover:opacity-100 transition-opacity uppercase">Open_Client</div>
            </a>

            <a 
              href={decryptData(GITHUB)} 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg group hover:border-neon-purple transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-neon-purple/10 flex items-center justify-center group-hover:bg-neon-purple/20 transition-colors">
                  <Github className="text-neon-purple" size={18} />
                </div>
                <span className="text-sm font-mono uppercase tracking-widest text-white/70 group-hover:text-white transition-colors">GitHub Profile</span>
              </div>
              <div className="text-[10px] font-mono text-neon-purple opacity-0 group-hover:opacity-100 transition-opacity uppercase">Access_Repo</div>
            </a>

            <a 
              href={decryptData(LINKEDIN)} 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg group hover:border-neon-accent transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-neon-accent/10 flex items-center justify-center group-hover:bg-neon-accent/20 transition-colors">
                  <Linkedin className="text-neon-accent" size={18} />
                </div>
                <span className="text-sm font-mono uppercase tracking-widest text-white/70 group-hover:text-white transition-colors">LinkedIn Network</span>
              </div>
              <div className="text-[10px] font-mono text-neon-accent opacity-0 group-hover:opacity-100 transition-opacity uppercase">Connect_Node</div>
            </a>
          </div>
        </div>

        <div className="terminal-window p-8">
          <div className="flex items-center gap-2 mb-8 text-neon-blue text-xs font-mono">
            <Terminal size={14} />
            <span>TRANSMISSION_PROTOCOL_V4.0</span>
          </div>

          <AnimatePresence mode="wait">
            {isSent ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
              >
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-neon-accent/10 border border-neon-accent/30 flex items-center justify-center">
                    <Send className="text-neon-accent animate-pulse" size={32} />
                  </div>
                  <div className="absolute -inset-4 bg-neon-accent/20 rounded-full blur-2xl animate-pulse -z-10" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-neon-accent font-bold text-2xl uppercase tracking-[0.2em]">Transmission Received</h3>
                  <div className="h-0.5 w-24 bg-neon-accent/30 mx-auto" />
                </div>

                <p className="text-white/70 font-mono text-sm leading-relaxed max-w-xs">
                  Your signal has been successfully processed and routed through our secure channels. 
                  I have received your data and will establish a return connection shortly.
                </p>

                <div className="flex flex-col items-center gap-2 pt-4">
                  <div className="flex gap-1">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-neon-accent animate-bounce" style={{ animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>
                  <span className="text-[10px] text-neon-accent/40 uppercase tracking-[0.3em] font-mono">
                    Secure_Link_Established
                  </span>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-2">Subject Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded p-3 text-white font-mono focus:outline-none focus:border-neon-blue transition-colors"
                    placeholder="IDENTIFY YOURSELF"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-2">Return Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded p-3 text-white font-mono focus:outline-none focus:border-neon-blue transition-colors"
                    placeholder="EMAIL@DOMAIN.COM"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-2">Transmission Data</label>
                  <textarea 
                    rows={4} 
                    name="message"
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded p-3 text-white font-mono focus:outline-none focus:border-neon-blue transition-colors resize-none"
                    placeholder="ENTER MESSAGE CONTENT..."
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 transition-all duration-300 bg-neon-blue text-black hover:bg-white"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">TRANSMITTING...</span>
                  ) : (
                    <>
                      <Send size={16} />
                      Initiate Transmission
                    </>
                  )}
                </button>
              </form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
