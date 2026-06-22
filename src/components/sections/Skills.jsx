import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionHeader from '../ui/SectionHeader';
import { SKILLS_CATEGORIES } from '../../data/skills';

const SkillBar = ({ skill, inView, delay }) => {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-text-secondary text-sm font-medium">{skill.name}</span>
        <span className="font-mono text-xs text-text-muted">{skill.level}%</span>
      </div>
      <div className="progress-bar">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.4, delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

const SkillCategory = ({ category, index }) => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
          style={{
            background: `${category.color}18`,
            border: `1px solid ${category.color}35`,
          }}
        >
          {category.icon}
        </div>
        <div>
          <h3 className="text-base font-bold text-text-primary">{category.title}</h3>
          <p className="text-xs text-text-muted">{category.skills.length} technologies</p>
        </div>
      </div>

      <div>
        {category.skills.map((skill, i) => (
          <SkillBar
            key={skill.name}
            skill={skill}
            inView={inView}
            delay={i * 0.1 + 0.2}
          />
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="section-padding relative z-10">
      <div className="container-custom">
        <SectionHeader
          label="Technical Arsenal"
          title={<>My <span className="gradient-text">Skill Stack</span></>}
          subtitle="Built through real projects — not just tutorials."
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {SKILLS_CATEGORIES.map((cat, i) => (
            <SkillCategory key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
