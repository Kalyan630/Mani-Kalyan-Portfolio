import React, { useEffect, useRef, useState } from 'react';
import { content } from '../data/content';
import './AskBot.css';

const quickReplies = [
  'Data Science',
  'Projects',
  'Skills',
  'Education',
  'How to contact',
];

const getReply = (raw) => {
  const q = raw.toLowerCase();

  if (q.includes('data') || q.includes('ml') || q.includes('machine')) {
    return {
      text: 'Kalyan specialises in Data Science & ML using Python, Pandas, NumPy, Scikit-Learn, Seaborn, and SQL — including his end-to-end Bike Rental Demand Predictor built with Streamlit.',
      link: '#skills',
      linkLabel: 'View Data Science Skills →',
    };
  }
  if (q.includes('project') || q.includes('built') || q.includes('bike') || q.includes('clothsy') || q.includes('entertainment')) {
    const names = content.projects.map((p) => p.name).join(', ');
    return {
      text: `Featured projects on this portfolio: ${names}. Click "Case study" on any project card for the full problem, architecture, and results.`,
      link: '#projects',
      linkLabel: 'Jump to Projects →',
    };
  }
  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('python') || q.includes('react')) {
    return {
      text: 'Core stack: Python, SQL, MySQL, Pandas, NumPy, Scikit-Learn, Seaborn, Streamlit, React.js, JavaScript, and Express.js.',
      link: '#skills',
      linkLabel: 'Explore Skills Accordion →',
    };
  }
  if (q.includes('study') || q.includes('college') || q.includes('cgpa') || q.includes('education') || q.includes('degree')) {
    return {
      text: "B.Tech in Information Technology from Vignan's Foundation for Science, Technology & Research (VFSTR), Guntur (2025) with a 6.80 CGPA, plus dedicated Data Science & ML training.",
      link: '#journey',
      linkLabel: 'See Journey & Education →',
    };
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('reach')) {
    return {
      text: `You can reach ${content.profile.fullName} at ${content.profile.email} or use the Contact section below to send a quick email.`,
      link: '#contact',
      linkLabel: 'Go to Contact →',
    };
  }
  if (q.includes('who') || q.includes('about') || q.includes('hi') || q.includes('hello')) {
    return {
      text: `${content.profile.fullName} is a B.Tech IT graduate from ${content.profile.city} working across Data Science, Machine Learning, and Full-Stack Development.`,
      link: '#about',
      linkLabel: 'Read About Me →',
    };
  }

  return {
    text: "I only know what's on this portfolio. Try asking about Data Science, projects, skills, education, or how to get in touch!",
  };
};

const AskBot = () => {
  const [showBtn, setShowBtn] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: `Hi! I'm ${content.profile.botName}, a quick guide to ${content.profile.firstName}'s portfolio. Ask me about Data Science, projects, skills, or contact details.`,
    },
  ]);

  const endRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setShowBtn(window.scrollY > window.innerHeight * 0.7);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendQuery = (text) => {
    const clean = text.trim();
    if (!clean || typing) return;
    setMessages((prev) => [...prev, { from: 'user', text: clean }]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = getReply(clean);
      setMessages((prev) => [...prev, { from: 'bot', ...reply }]);
      setTyping(false);
    }, 600);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuery(input);
  };

  return (
    <div className="askbot-wrap">
      {open && (
        <div
          className="askbot-panel"
          role="dialog"
          aria-label={`Chat with ${content.profile.botName}`}
        >
          <div className="askbot-header">
            <div className="askbot-title">
              <span className="askbot-badge">AI</span>
              <div>
                <strong>{content.profile.botName}</strong>
                <small>Portfolio Guide</small>
              </div>
            </div>
            <button
              type="button"
              className="askbot-close"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="askbot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`bot-msg ${m.from}`}>
                <p>{m.text}</p>
                {m.link && (
                  <a
                    href={m.link}
                    className="bot-link"
                    onClick={() => setOpen(false)}
                  >
                    {m.linkLabel}
                  </a>
                )}
              </div>
            ))}
            {typing && (
              <div className="bot-msg bot typing-dots">
                <span />
                <span />
                <span />
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="askbot-chips">
            {quickReplies.map((q) => (
              <button key={q} type="button" onClick={() => sendQuery(q)}>
                {q}
              </button>
            ))}
          </div>

          <form className="askbot-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Ask about projects, skills..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">→</button>
          </form>
        </div>
      )}

      <button
        type="button"
        className={`askbot-fab ${showBtn ? 'visible' : ''}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="askbot-badge">AI</span>
        <span>Ask {content.profile.botName}</span>
      </button>
    </div>
  );
};

export default AskBot;
