import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';

const TERMINAL_LINES = [
  { delay: 300,  text: '> Fareedul.profile.load()',           color: '#06B6D4' },
  { delay: 800,  text: '  name: "Mohamed Fareedul Afrath"',  color: '#94A3B8' },
  { delay: 1100, text: '  degree: "B.Tech AI & DS — 2026"',  color: '#94A3B8' },
  { delay: 1400, text: '  location: "Chennai, India"',        color: '#94A3B8' },
  { delay: 1700, text: '  status: "Actively Seeking Role"',   color: '#10B981' },
  { delay: 2000, text: '  projects: 5',                       color: '#F59E0B' },
  { delay: 2300, text: '  passion: "AI that solves real',     color: '#94A3B8' },
  { delay: 2500, text: '            problems"',               color: '#94A3B8' },
  { delay: 2800, text: '  currently: "Open to AI/ML roles"', color: '#6366F1' },
  { delay: 3100, text: '  >_',                                color: '#6366F1', cursor: true },
];

const paragraphs = [
  "I'm a 2026 B.Tech graduate in AI & Data Science from BSA Crescent Institute, Chennai. But I didn't wait to graduate to start building — I've been shipping real AI systems since my second year.",
  "From defending banking LLMs against prompt injection attacks to detecting civic infrastructure issues for smart city monitoring — every project I build solves a real problem.",
  "I'm not looking for a place to learn the basics. I'm looking for my first opportunity to bring production-grade AI thinking into a real team.",
];

const Story = () => {
  const [visibleLines, setVisibleLines] = useState([]);

  useEffect(() => {
    TERMINAL_LINES.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines((prev) => [...prev, i]);
      }, line.delay + 600);
    });
  }, []);

  return (
    <section id="story" className="section-padding relative z-10">
      <div className="container-custom">
        <SectionHeader
          label="My Story"
          title={<><span className="gradient-text">Why I Build</span> AI</>}
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left — paragraphs */}
          <div className="space-y-6">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="text-text-secondary leading-relaxed text-base md:text-lg"
              >
                {p}
              </motion.p>
            ))}

            {/* Highlight strip */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-start gap-3 p-4 rounded-xl mt-4"
              style={{
                background: 'rgba(99,102,241,0.08)',
                border: '1px solid rgba(99,102,241,0.2)',
                borderLeft: '3px solid #6366F1',
              }}
            >
              <span className="text-xl mt-0.5">🎯</span>
              <p className="text-text-primary font-medium text-sm leading-relaxed">
                Seeking first AI/ML role where production-grade thinking meets real business impact.
              </p>
            </motion.div>
          </div>

          {/* Right — Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="terminal-window"
          >
            <div className="terminal-header">
              <div className="terminal-dot" style={{ background: '#EF4444' }} />
              <div className="terminal-dot" style={{ background: '#F59E0B' }} />
              <div className="terminal-dot" style={{ background: '#10B981' }} />
              <span className="ml-3 font-mono text-xs text-text-muted">fareedul@portfolio ~</span>
            </div>
            <div className="p-5 font-mono text-sm space-y-1 min-h-[280px]">
              {TERMINAL_LINES.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={visibleLines.includes(i) ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.3 }}
                  style={{ color: line.color || '#94A3B8' }}
                  className="leading-relaxed"
                >
                  {line.text}
                  {line.cursor && visibleLines.includes(i) && (
                    <span className="typing-cursor" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Story;
