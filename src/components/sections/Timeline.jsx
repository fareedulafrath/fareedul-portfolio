import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { TIMELINE } from '../../data/timeline';

const TimelineItem = ({ item, index }) => {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative flex items-start justify-center gap-0 md:gap-4">
      {/* Left content (even items) */}
      <div className={`flex-1 ${isLeft ? 'md:text-right md:pr-8' : 'invisible md:visible opacity-0'}`}>
        {isLeft && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card p-4 inline-block text-left md:text-right"
            style={item.highlight ? {
              borderColor: 'rgba(99,102,241,0.4)',
              background: 'rgba(99,102,241,0.06)',
            } : {}}
          >
            <div className="flex items-center gap-2 mb-1 md:justify-end">
              <span
                className="text-xs font-mono px-2 py-0.5 rounded-full"
                style={{
                  background: `${item.color}18`,
                  border: `1px solid ${item.color}35`,
                  color: item.color,
                }}
              >
                {item.year}
              </span>
              {item.highlight && (
                <span className="text-xs font-mono text-accent-green">● Active</span>
              )}
            </div>
            <h4 className="text-sm font-bold text-text-primary">{item.title}</h4>
            <p className="text-xs text-accent-indigo font-medium mt-0.5">{item.subtitle}</p>
            <p className="text-xs text-text-muted mt-0.5">{item.description}</p>
          </motion.div>
        )}
      </div>

      {/* Center dot */}
      <div className="relative z-10 flex-shrink-0">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="timeline-dot"
          style={{
            borderColor: item.highlight ? '#6366F1' : `${item.color}60`,
            background: item.highlight ? 'rgba(99,102,241,0.2)' : `${item.color}10`,
            boxShadow: item.highlight ? `0 0 20px rgba(99,102,241,0.3)` : 'none',
          }}
        >
          <span className="text-lg">{item.icon}</span>
        </motion.div>
      </div>

      {/* Right content (odd items) */}
      <div className={`flex-1 ${!isLeft ? 'md:pl-8' : 'invisible md:visible opacity-0'}`}>
        {!isLeft && (
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card p-4 inline-block"
            style={item.highlight ? {
              borderColor: 'rgba(99,102,241,0.4)',
              background: 'rgba(99,102,241,0.06)',
            } : {}}
          >
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-xs font-mono px-2 py-0.5 rounded-full"
                style={{
                  background: `${item.color}18`,
                  border: `1px solid ${item.color}35`,
                  color: item.color,
                }}
              >
                {item.year}
              </span>
              {item.highlight && (
                <span className="text-xs font-mono text-accent-green">● Active</span>
              )}
            </div>
            <h4 className="text-sm font-bold text-text-primary">{item.title}</h4>
            <p className="text-xs text-accent-indigo font-medium mt-0.5">{item.subtitle}</p>
            <p className="text-xs text-text-muted mt-0.5">{item.description}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

/* Mobile-only stacked timeline */
const MobileTimelineItem = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.05 }}
    className="flex gap-4"
  >
    {/* Left: dot + line */}
    <div className="flex flex-col items-center flex-shrink-0">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-base flex-shrink-0 z-10"
        style={{
          background: item.highlight ? 'rgba(99,102,241,0.2)' : `${item.color}12`,
          border: `2px solid ${item.highlight ? '#6366F1' : item.color + '50'}`,
          boxShadow: item.highlight ? '0 0 15px rgba(99,102,241,0.3)' : 'none',
        }}
      >
        {item.icon}
      </div>
      {index < TIMELINE.length - 1 && (
        <div className="flex-1 w-px mt-1" style={{ background: 'rgba(99,102,241,0.2)' }} />
      )}
    </div>

    {/* Right: card */}
    <div className="pb-6 flex-1">
      <div
        className="glass-card p-4"
        style={item.highlight ? {
          borderColor: 'rgba(99,102,241,0.4)',
          background: 'rgba(99,102,241,0.06)',
        } : {}}
      >
        <div className="flex items-center gap-2 mb-1">
          <span
            className="text-xs font-mono px-2 py-0.5 rounded-full"
            style={{
              background: `${item.color}18`,
              border: `1px solid ${item.color}35`,
              color: item.color,
            }}
          >
            {item.year}
          </span>
          {item.highlight && (
            <span className="text-xs font-mono text-accent-green">● Active</span>
          )}
        </div>
        <h4 className="text-sm font-bold text-text-primary">{item.title}</h4>
        <p className="text-xs text-accent-indigo font-medium mt-0.5">{item.subtitle}</p>
        <p className="text-xs text-text-muted mt-0.5">{item.description}</p>
      </div>
    </div>
  </motion.div>
);

const Timeline = () => {
  return (
    <section
      id="timeline"
      className="section-padding relative z-10"
      style={{ background: 'linear-gradient(to bottom, transparent, rgba(8,8,16,0.7), transparent)' }}
    >
      <div className="container-custom">
        <SectionHeader
          label="Career Journey"
          title={<>My <span className="gradient-text">Timeline</span></>}
          subtitle="From first year student to production-grade AI builder — every milestone that shaped my journey."
        />

        {/* Desktop alternating timeline */}
        <div className="hidden md:block relative max-w-4xl mx-auto">
          <div className="timeline-line" />
          <div className="space-y-8 py-4">
            {TIMELINE.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* Mobile stacked timeline */}
        <div className="md:hidden max-w-lg mx-auto">
          {TIMELINE.map((item, i) => (
            <MobileTimelineItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
