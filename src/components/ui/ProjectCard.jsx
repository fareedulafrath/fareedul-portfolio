import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';

const ProjectCard = ({ project, delay = 0, featured = false }) => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const isComingSoon = project.github === 'COMING_SOON';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={`glass-card p-6 flex flex-col h-full group cursor-default ${
        featured ? 'md:col-span-2' : ''
      }`}
      style={{
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${project.tagColor}40`;
        e.currentTarget.style.boxShadow = `0 16px 48px ${project.tagColor}20, 0 0 0 1px ${project.tagColor}30`;
        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '';
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.background = '';
      }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{project.icon}</span>
        </div>
        {/* Category tag */}
        <span
          className="text-xs font-mono px-3 py-1 rounded-full"
          style={{
            background: `${project.tagColor}18`,
            border: `1px solid ${project.tagColor}40`,
            color: project.tagColor,
          }}
        >
          {project.tag}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-text-primary mb-1">{project.name}</h3>
      <p className="text-text-secondary text-sm font-medium mb-3">{project.subtitle}</p>

      {/* Description */}
      <p className="text-text-muted text-sm leading-relaxed flex-1 mb-5">{project.description}</p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.stack.map((tech) => (
          <span key={tech} className="tech-badge">
            {tech}
          </span>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-auto">
        {isComingSoon ? (
          <span
            className="inline-flex items-center gap-2 text-xs font-mono px-3 py-2 rounded-lg"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: '#475569',
            }}
          >
            🔄 Coming Soon · GitHub push in progress
          </span>
        ) : (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200"
            style={{
              background: 'rgba(99,102,241,0.12)',
              border: '1px solid rgba(99,102,241,0.3)',
              color: '#6366F1',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(99,102,241,0.22)';
              e.currentTarget.style.borderColor = '#6366F1';
              e.currentTarget.style.transform = 'translateX(2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(99,102,241,0.12)';
              e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)';
              e.currentTarget.style.transform = '';
            }}
          >
            <FaGithub size={14} />
            View Code
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
