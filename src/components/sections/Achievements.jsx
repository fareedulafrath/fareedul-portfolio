import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { ACHIEVEMENTS } from '../../data/achievements';

const AchievementCard = ({ card, index }) => {
  const colorMap = {
    '#6366F1': { bg: 'rgba(99,102,241,0.08)', border: 'rgba(99,102,241,0.2)', glow: 'rgba(99,102,241,0.15)' },
    '#F59E0B': { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)', glow: 'rgba(245,158,11,0.15)' },
    '#10B981': { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)', glow: 'rgba(16,185,129,0.15)' },
    '#06B6D4': { bg: 'rgba(6,182,212,0.08)', border: 'rgba(6,182,212,0.2)', glow: 'rgba(6,182,212,0.15)' },
  };
  const colors = colorMap[card.color] || colorMap['#6366F1'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="glass-card p-6 h-full flex flex-col transition-all duration-300"
      style={{ cursor: 'default' }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = colors.border;
        e.currentTarget.style.boxShadow = `0 16px 48px ${colors.glow}`;
        e.currentTarget.style.background = colors.bg;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = '';
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.background = '';
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
        >
          {card.icon}
        </div>
        <h3 className="text-lg font-bold text-text-primary">{card.title}</h3>
      </div>

      {/* Items */}
      <div className="space-y-3 flex-1">
        {card.items.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-2.5 pb-3"
            style={{
              borderBottom: i < card.items.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
            }}
          >
            <span className="mt-1 flex-shrink-0" style={{ color: card.color }}>
              ✦
            </span>
            <div>
              <p className="text-text-primary text-sm font-medium leading-snug">{item.title}</p>
              {item.detail && (
                <p className="text-text-muted text-xs mt-0.5">{item.detail}</p>
              )}
              {item.sub && (
                <p className="text-text-muted text-xs">{item.sub}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="section-padding relative z-10"
      style={{ background: 'linear-gradient(to bottom, transparent, rgba(8,8,16,0.8), transparent)' }}
    >
      <div className="container-custom">
        <SectionHeader
          label="Proof of Work"
          title={<>Real <span className="gradient-text">Credentials</span></>}
          subtitle="Not just coursework — actual industry exposure, competition wins, and verified learning."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((card, i) => (
            <AchievementCard key={card.id} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
