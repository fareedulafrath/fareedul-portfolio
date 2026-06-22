import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { CASE_STUDIES } from '../../data/achievements';
import { FaChevronDown } from 'react-icons/fa';

const CaseStudyItem = ({ cs, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="accordion-item"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between p-5 text-left group"
        style={{ background: open ? 'rgba(99,102,241,0.06)' : 'rgba(255,255,255,0.02)' }}
      >
        <div className="flex items-center gap-4">
          <span
            className="text-xs font-mono px-3 py-1 rounded-full flex-shrink-0"
            style={{
              background: `${cs.tagColor}18`,
              border: `1px solid ${cs.tagColor}40`,
              color: cs.tagColor,
            }}
          >
            {cs.tag}
          </span>
          <h3 className="text-base font-bold text-text-primary group-hover:gradient-text transition-colors">
            {cs.title}
          </h3>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-text-muted flex-shrink-0 ml-4"
        >
          <FaChevronDown size={14} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div className="px-5 pb-6 grid md:grid-cols-2 gap-6">
              {/* Left column */}
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-mono text-text-muted uppercase tracking-widest mb-1">🔴 Problem</p>
                  <p className="text-text-secondary text-sm leading-relaxed">{cs.problem}</p>
                </div>
                <div>
                  <p className="text-xs font-mono text-text-muted uppercase tracking-widest mb-1">🟡 Approach</p>
                  <p className="text-text-secondary text-sm leading-relaxed">{cs.approach}</p>
                </div>
                <div>
                  <p className="text-xs font-mono text-text-muted uppercase tracking-widest mb-1">🟢 Results</p>
                  <p className="text-text-secondary text-sm leading-relaxed">{cs.results}</p>
                </div>
              </div>

              {/* Right column */}
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-mono text-text-muted uppercase tracking-widest mb-2">🔧 What I Built</p>
                  <p className="font-mono text-sm text-accent-cyan leading-relaxed">{cs.built}</p>
                </div>
                {cs.architecture && (
                  <div>
                    <p className="text-xs font-mono text-text-muted uppercase tracking-widest mb-2">🏗️ Architecture</p>
                    <div className="space-y-1.5">
                      {cs.architecture.map((step, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-accent-indigo font-mono text-xs mt-0.5 flex-shrink-0">
                            {i < cs.architecture.length - 1 ? '↓' : '●'}
                          </span>
                          <p className="font-mono text-xs text-text-secondary">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div
                  className="p-3 rounded-xl"
                  style={{
                    background: 'rgba(99,102,241,0.06)',
                    border: '1px solid rgba(99,102,241,0.15)',
                  }}
                >
                  <p className="text-xs font-mono text-text-muted uppercase tracking-widest mb-1">💡 Learned</p>
                  <p className="text-text-secondary text-xs italic leading-relaxed">{cs.learned}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const CaseStudies = () => {
  return (
    <section
      id="case-studies"
      className="section-padding relative z-10"
      style={{ background: 'linear-gradient(to bottom, transparent, rgba(8,8,16,0.6), transparent)' }}
    >
      <div className="container-custom">
        <SectionHeader
          label="Engineering Deep-Dives"
          title={<>Case <span className="gradient-text">Studies</span></>}
          subtitle="The thinking behind every build — problems, approaches, results, and lessons."
        />

        <div className="space-y-3 max-w-4xl mx-auto">
          {CASE_STUDIES.map((cs, i) => (
            <CaseStudyItem key={cs.id} cs={cs} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
