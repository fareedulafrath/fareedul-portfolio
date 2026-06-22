import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../ui/SectionHeader';
import { FAQ_DATA, SUGGESTED_CHIPS, getResponse } from '../../data/chatFAQ';
import { FaPaperPlane, FaRobot } from 'react-icons/fa';

const WELCOME_MSG = {
  id: 'welcome',
  role: 'ai',
  text: "👋 Hi! I'm Fareedul's AI assistant. Ask me anything about his projects, skills, internships, or availability. I'm here to help!",
  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

const TypingIndicator = () => (
  <div className="flex items-end gap-2">
    <div
      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
      style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)' }}
    >
      <FaRobot size={13} className="text-accent-indigo" />
    </div>
    <div className="chat-bubble-ai px-4 py-3">
      <div className="flex gap-1.5 items-center h-4">
        <div className="typing-dot" />
        <div className="typing-dot" />
        <div className="typing-dot" />
      </div>
    </div>
  </div>
);

const AIChat = () => {
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chipsUsed, setChipsUsed] = useState([]);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      text: trimmed,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking delay
    const delay = 800 + Math.random() * 700;
    setTimeout(() => {
      const answer = getResponse(trimmed);
      const aiMsg = {
        id: Date.now() + 1,
        role: 'ai',
        text: answer,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, delay);
  };

  const handleChip = (chip) => {
    setChipsUsed((prev) => [...prev, chip]);
    sendMessage(chip);
    inputRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const availableChips = SUGGESTED_CHIPS.filter((c) => !chipsUsed.includes(c));

  return (
    <section
      id="chat"
      className="section-padding relative z-10"
      style={{ background: 'linear-gradient(to bottom, transparent, rgba(8,8,16,0.6), transparent)' }}
    >
      <div className="container-custom">
        <SectionHeader
          label="Ask Fareedul AI"
          title={<>Chat with <span className="gradient-text">My AI</span></>}
          subtitle="Ask anything about my work, skills, and availability. Powered by a smart static FAQ — zero API cost."
        />

        <div className="max-w-3xl mx-auto">
          {/* Chat window */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card overflow-hidden"
            style={{ border: '1px solid rgba(99,102,241,0.2)' }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 px-5 py-4"
              style={{
                background: 'rgba(99,102,241,0.08)',
                borderBottom: '1px solid rgba(99,102,241,0.15)',
              }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg,#6366F1,#8B5CF6)' }}
              >
                <FaRobot size={15} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-text-primary">Fareedul AI</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-green" />
                  <p className="text-xs text-text-muted">Always online · Instant answers</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div
              className="p-4 space-y-4 overflow-y-auto"
              style={{ height: '380px', scrollbarWidth: 'thin' }}
            >
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-end gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    {msg.role === 'ai' && (
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)' }}
                      >
                        <FaRobot size={13} className="text-accent-indigo" />
                      </div>
                    )}
                    <div className={`max-w-[78%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                      <div className={`px-4 py-3 text-sm leading-relaxed ${msg.role === 'user' ? 'chat-bubble-user text-white' : 'chat-bubble-ai text-text-secondary'}`}>
                        {msg.text}
                      </div>
                      <span className="text-xs text-text-muted px-1">{msg.time}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <TypingIndicator />
                </motion.div>
              )}

              <div ref={endRef} />
            </div>

            {/* Suggested chips */}
            {availableChips.length > 0 && (
              <div
                className="px-4 py-3 flex flex-wrap gap-2"
                style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
              >
                {availableChips.slice(0, 4).map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleChip(chip)}
                    className="text-xs px-3 py-1.5 rounded-full transition-all duration-200"
                    style={{
                      background: 'rgba(99,102,241,0.08)',
                      border: '1px solid rgba(99,102,241,0.2)',
                      color: '#94A3B8',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(99,102,241,0.18)';
                      e.currentTarget.style.color = '#F8FAFC';
                      e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(99,102,241,0.08)';
                      e.currentTarget.style.color = '#94A3B8';
                      e.currentTarget.style.borderColor = 'rgba(99,102,241,0.2)';
                    }}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3 px-4 py-4"
              style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything about Fareedul..."
                className="flex-1 text-sm rounded-xl px-4 py-2.5 text-text-primary placeholder-text-muted outline-none transition-all"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; }}
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all flex-shrink-0"
                style={{
                  background: input.trim() ? 'linear-gradient(135deg,#6366F1,#8B5CF6)' : 'rgba(255,255,255,0.05)',
                  cursor: input.trim() ? 'pointer' : 'not-allowed',
                }}
              >
                <FaPaperPlane size={13} className={input.trim() ? 'text-white' : 'text-text-muted'} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AIChat;
