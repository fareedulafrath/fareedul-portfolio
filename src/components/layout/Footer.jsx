import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { LINKS } from '../../data/projects';

const Footer = () => {
  const scrollTo = (href) => {
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="relative z-10 border-t"
      style={{ borderColor: 'rgba(255,255,255,0.06)', background: '#000000' }}
    >
      <div className="container-custom px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left */}
          <div className="text-center md:text-left">
            <div className="text-2xl font-black gradient-text mb-1">MFA</div>
            <p className="text-text-muted text-sm">Building AI that solves real problems</p>
          </div>

          {/* Center Nav */}
          <div className="flex items-center gap-6 flex-wrap justify-center">
            {['projects', 'skills', 'timeline', 'contact'].map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(`#${id}`)}
                className="text-text-secondary hover:text-text-primary text-sm capitalize transition-colors"
              >
                {id === 'timeline' ? 'Journey' : id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary transition-all"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
            >
              <FaGithub size={16} />
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary transition-all"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href={`mailto:${LINKS.email}`}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-text-secondary hover:text-text-primary transition-all"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
            >
              <FaEnvelope size={16} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-8 pt-6 text-center text-text-muted text-xs"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          Built by{' '}
          <span className="gradient-text font-semibold">Mohamed Fareedul Afrath</span> · 2026 ·
          React + Vite + TailwindCSS + Framer Motion
        </div>
      </div>
    </footer>
  );
};

export default Footer;
