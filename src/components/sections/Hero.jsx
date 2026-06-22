import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedin, FaFileAlt } from 'react-icons/fa';
import StatCounter from '../ui/StatCounter';
import NeuralBackground from '../ui/NeuralBackground';
import { LINKS } from '../../data/projects';

const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.12) 0%, #000000 70%)' }}
    >
      <NeuralBackground />

      <div className="container-custom px-6 relative z-10 flex flex-col items-center text-center pt-24 pb-16">
        {/* Available Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8"
          style={{
            background: 'rgba(16,185,129,0.1)',
            border: '1px solid rgba(16,185,129,0.3)',
          }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green" />
          </span>
          <span className="text-sm font-medium" style={{ color: '#10B981' }}>
            Building AI That Solves Real Problems
          </span>
        </motion.div>

        {/* Pre-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-text-secondary text-lg mb-2 font-medium"
        >
          Hi, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-5xl md:text-7xl font-black mb-4 leading-tight"
        >
          <span className="gradient-text">Mohamed Fareedul</span>
          <br />
          <span className="text-text-primary">Afrath</span>
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-xl md:text-2xl font-mono mb-6 h-8 flex items-center gap-2"
        >
          <span className="text-text-secondary">I build →</span>
          <span className="text-accent-cyan font-semibold">
            <TypeAnimation
              sequence={[
                'AI Security Systems',       2500,
                'Computer Vision Models',    2500,
                'LLM Applications',          2500,
                'Real-Time AI Pipelines',    2500,
                'Smart Civic AI Systems',    2500,
                'Healthcare AI Systems',     2500,
              ]}
              speed={50}
              deletionSpeed={60}
              repeat={Infinity}
            />
          </span>
        </motion.div>

        {/* Power statement */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-text-secondary text-base md:text-lg italic mb-3 max-w-xl"
          style={{ fontStyle: 'italic' }}
        >
          "I don't just study AI — I build and deploy it."
        </motion.p>

        {/* Position */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-text-muted text-sm mb-10 font-mono"
        >
          B.Tech AI &amp; Data Science Graduate · BSA Crescent Institute · Chennai · 2026
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <a
            href={LINKS.resume}
            download="Mohamed_Fareedul_Afrath_Resume.pdf"
            className="gradient-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm"
          >
            <FaFileAlt size={14} />
            Download Resume
          </a>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="ghost-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
          >
            <FaGithub size={14} />
            GitHub
          </a>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="ghost-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm"
            style={{ borderColor: 'rgba(6,182,212,0.5)', color: '#06B6D4' }}
          >
            <FaLinkedin size={14} />
            LinkedIn
          </a>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="w-full max-w-2xl"
        >
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-px"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px',
              overflow: 'hidden',
            }}
          >
            {[
              { value: 5, suffix: '+', label: 'AI Projects' },
              { value: 2, suffix: '', label: 'Industry Internships' },
              { value: 6, suffix: '', label: 'Awards Won' },
              { value: 90, suffix: '%+', label: 'Model Accuracy' },
            ].map((stat, i) => (
              <div
                key={i}
                className="py-5 px-4 flex flex-col items-center"
                style={{ background: 'rgba(255,255,255,0.02)' }}
              >
                <StatCounter value={stat.value} suffix={stat.suffix} label={stat.label} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={() => scrollTo('story')}
          className="mt-12 flex flex-col items-center gap-1 text-text-muted text-xs hover:text-text-secondary transition-colors"
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
            style={{ border: '1px solid rgba(255,255,255,0.15)' }}
          >
            <div className="w-1 h-2 rounded-full bg-accent-indigo" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
