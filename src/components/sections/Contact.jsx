import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { LINKS } from '../../data/projects';
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaCopy, FaCheck, FaFileAlt } from 'react-icons/fa';

const INFO_ITEMS = [
  { icon: <FaEnvelope />, label: 'Email', value: 'fareedulafr@gmail.com', href: 'mailto:fareedulafr@gmail.com', copyable: true },
  { icon: <FaLinkedin />, label: 'LinkedIn', value: 'linkedin.com/in/fareedulafrath', href: LINKS.linkedin },
  { icon: <FaGithub />, label: 'GitHub', value: 'github.com/fareedulafrath', href: LINKS.github },
  { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Chennai, Tamil Nadu, India' },
  { icon: <span className="text-sm">⚡</span>, label: 'Availability', value: 'Immediately', highlight: true },
  { icon: <span className="text-sm">🕐</span>, label: 'Response Time', value: 'Within 24 hours' },
];

const ABOUT_OPTIONS = ['Job Opportunity', 'Collaboration', 'Just Saying Hi', 'Other'];

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', about: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('fareedulafr@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate send — wire up EmailJS here when ready
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setFormData({ name: '', email: '', company: '', about: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="section-padding relative z-10">
      <div className="container-custom">
        <SectionHeader
          label="Let's Talk"
          title={<>Get In <span className="gradient-text">Touch</span></>}
          subtitle="I'm actively seeking my first AI/ML opportunity. Whether you have a role, a project, or just want to connect — I'd love to hear from you."
        />

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Left — Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="space-y-3">
              {INFO_ITEMS.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-3.5 rounded-xl transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-accent-indigo flex-shrink-0"
                    style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-text-muted">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-text-primary hover:text-accent-indigo transition-colors truncate block"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className={`text-sm font-medium truncate ${item.highlight ? 'text-accent-green' : 'text-text-primary'}`}>
                        {item.value}
                      </p>
                    )}
                  </div>
                  {item.copyable && (
                    <button
                      onClick={copyEmail}
                      className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all"
                      style={{ background: copied ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.05)' }}
                      title="Copy email"
                    >
                      {copied ? (
                        <FaCheck size={11} className="text-accent-green" />
                      ) : (
                        <FaCopy size={11} className="text-text-muted" />
                      )}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Resume CTA */}
            <a
              href={LINKS.resume}
              download="Mohamed_Fareedul_Afrath_Resume.pdf"
              className="gradient-btn w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold"
            >
              <FaFileAlt size={14} />
              Download Resume
            </a>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card p-6 space-y-4"
              style={{ border: '1px solid rgba(99,102,241,0.15)' }}
            >
              {/* Name */}
              <div>
                <label className="block text-xs text-text-muted mb-1.5">
                  Your Name <span className="text-accent-indigo">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Smith"
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-text-primary placeholder-text-muted outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs text-text-muted mb-1.5">
                  Your Email <span className="text-accent-indigo">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@company.com"
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-text-primary placeholder-text-muted outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                />
              </div>

              {/* Company */}
              <div>
                <label className="block text-xs text-text-muted mb-1.5">
                  Company / Organization <span className="text-text-muted">(optional)</span>
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Acme Corp"
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-text-primary placeholder-text-muted outline-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                />
              </div>

              {/* About */}
              <div>
                <label className="block text-xs text-text-muted mb-1.5">What's this about?</label>
                <div className="flex flex-wrap gap-2">
                  {ABOUT_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, about: opt }))}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                      style={{
                        background: formData.about === opt ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.04)',
                        border: formData.about === opt ? '1px solid rgba(99,102,241,0.6)' : '1px solid rgba(255,255,255,0.08)',
                        color: formData.about === opt ? '#6366F1' : '#94A3B8',
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs text-text-muted mb-1.5">
                  Message <span className="text-accent-indigo">*</span>
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or what you'd like to discuss..."
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-text-primary placeholder-text-muted outline-none transition-all resize-none"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onFocus={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={sending || sent}
                className="gradient-btn w-full py-3 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                {sent ? (
                  <>
                    <FaCheck size={13} />
                    Message Sent! I'll respond within 24 hours
                  </>
                ) : sending ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Sending...
                  </>
                ) : (
                  'Send Message →'
                )}
              </button>

              <p className="text-xs text-center text-text-muted">
                Or email directly at{' '}
                <a href={`mailto:${LINKS.email}`} className="text-accent-indigo hover:underline">
                  {LINKS.email}
                </a>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
