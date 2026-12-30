import React, { useState } from 'react';
import { content } from '../../data/content';
import SectionLabel from '../SectionLabel';
import Reveal from '../Reveal';
import './Contact.css';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please fill in both your name and message.');
      return;
    }
    setError('');
    const subject = encodeURIComponent(`Portfolio enquiry from ${name.trim()}`);
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${content.profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-pad">
      <div className="container">
        <SectionLabel left="08 / CONTACT" right="LET'S MAKE IT HAPPEN" />

        <Reveal>
          <div className="contact-status-pill">
            <span className="status-green-dot" aria-hidden="true" />
            DATA SCIENCE • ML PROJECTS • FULL-STACK ROLES
          </div>

          <h2 className="contact-big-heading">
            LET&apos;S BUILD
            <br />
            <span>something.</span>
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <div className="contact-two-col">
            <div className="contact-details">
              <div className="contact-block">
                <span className="contact-mono-label">EMAIL</span>
                <div className="email-copy-row">
                  <a href={`mailto:${content.profile.email}`} className="contact-val">
                    {content.profile.email}
                  </a>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={handleCopy}
                  >
                    {copied ? 'COPIED ✓' : 'COPY'}
                  </button>
                </div>
              </div>

              <div className="contact-block">
                <span className="contact-mono-label">LOCATION</span>
                <p className="contact-val">{content.profile.city}</p>
              </div>

              <div className="contact-block">
                <span className="contact-mono-label">CONNECT</span>
                <div className="contact-socials">
                  <a href={content.profile.socials.github} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                  <a href={content.profile.socials.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn ↗
                  </a>
                  <a
                    href={content.profile.resume}
                    download="Mani_Kalyan_Balusupati_Resume.pdf"
                  >
                    Resume ↓
                  </a>
                </div>
              </div>
            </div>

            <form className="underline-form" onSubmit={handleSubmit} noValidate>
              <div className="u-field">
                <label htmlFor="c-name">YOUR NAME</label>
                <input
                  id="c-name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="u-field">
                <label htmlFor="c-msg">MESSAGE</label>
                <textarea
                  id="c-msg"
                  rows="4"
                  placeholder="Tell me about the role or project..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              {error && <p className="form-error">{error}</p>}
              <p className="form-note">
                Opens your email app with the message ready to send.
              </p>

              <button type="submit" className="btn-primary">
                Send message <span>→</span>
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
