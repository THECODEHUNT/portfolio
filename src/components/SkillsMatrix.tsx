import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Terminal, Activity, Search, Cpu } from 'lucide-react';

const SKILLS = [
  { name: 'Network Security', level: 55, icon: Shield, color: 'neon-blue' },
  { name: 'Digital Forensics', level: 60, icon: Search, color: 'neon-purple' },
  { name: 'Ethical Hacking', level: 65, icon: Terminal, color: 'red-500' },
  { name: 'OSINT', level: 75, icon: Activity, color: 'neon-accent' },
  { name: 'Cryptography', level: 45, icon: Lock, color: 'neon-blue' },
  { name: 'Malware Analysis', level: 30, icon: Cpu, color: 'neon-purple' },
];

export const SkillsMatrix = () => {
  return (
    <section id="skills" className="py-24 px-4 relative z-10 bg-black/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold uppercase tracking-widest mb-2 flex items-center gap-4">
            <span className="w-12 h-[1px] bg-neon-blue" />
            Capabilities Matrix
          </h2>
          <p className="text-white/40 font-mono text-sm">Quantified proficiency across core security domains.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-panel p-6 relative group overflow-hidden"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-lg bg-${skill.color}/10 border border-${skill.color}/20`}>
                  <skill.icon className={`text-${skill.color}`} size={20} />
                </div>
                <div>
                  <h3 className="font-bold uppercase tracking-tighter text-sm">{skill.name}</h3>
                  <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Efficiency: {skill.level}%</div>
                </div>
              </div>

              <div className="relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  viewport={{ once: true }}
                  className={`absolute top-0 left-0 h-full bg-${skill.color} shadow-[0_0_10px_rgba(var(--${skill.color}),0.5)]`}
                />
              </div>

              {/* Decorative elements */}
              <div className="absolute top-2 right-2 flex gap-1">
                {[1, 2, 3].map(i => (
                  <div key={i} className={`w-1 h-1 rounded-full bg-${skill.color}/20`} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Autopsy', 'Wireshark', 'Python', 'Burp Suite', 'React', 'JavaScript', 'Kali Linux', 'Linux'].map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 + (i * 0.05) }}
              viewport={{ once: true }}
              className="py-2 px-4 border border-white/5 bg-white/5 rounded font-mono text-[10px] text-white/40 text-center uppercase tracking-widest hover:border-neon-blue/30 hover:text-neon-blue transition-colors cursor-default"
            >
              {tech}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
