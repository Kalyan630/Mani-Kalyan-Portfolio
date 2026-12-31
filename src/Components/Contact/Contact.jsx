import { useState } from 'react';
import { content } from '../../data/content';
import SectionLabel from '../SectionLabel';
import Reveal from '../Reveal';
import './Contact.css';

const FORMSPREE_URL = 'https://formspree.io/f/mgayqznw';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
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

  const clearFeedback = () => {
    if (error) setError('');
    if (status === 'sent' || status === 'error') setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (!cleanName || !cleanEmail || !cleanMsg) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setStatus('sending');

    try {
      const formData = new FormData();
      formData.append('name', cleanName);
      formData.append('email', cleanEmail);
      formData.append('message', cleanMsg);
      formData.append('_subject', `Portfolio enquiry from ${cleanName}`);

      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });

      if (res.ok) {
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        const data = await res.json().catch(() => null);
        setStatus('error');
        setError(
          data?.errors?.[0]?.message ||
            'Could not send right now. Please email me directly.'
        );
      }
    } catch {
      setStatus('error');
      setError(
        'Network error. Please check your connection or email me directly.'
      );
    }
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
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearFeedback();
                  }}
                  required
                />
              </div>

              <div className="u-field">
                <label htmlFor="c-email">YOUR EMAIL</label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFeedback();
                  }}
                  required
                />
              </div>

              <div className="u-field">
                <label htmlFor="c-msg">MESSAGE</label>
                <textarea
                  id="c-msg"
                  name="message"
                  rows="4"
                  placeholder="Tell me about the role or project..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    clearFeedback();
                  }}
                  required
                />
              </div>

              {error && <p className="form-error">{error}</p>}
              {status === 'sent' && (
                <p className="form-success">
                  Message sent! Thanks for reaching out — I&apos;ll reply soon.
                </p>
              )}
              {status !== 'sent' && (
                <p className="form-note">
                  Messages go straight to my inbox — no email app needed.
                </p>
              )}

              <button
                type="submit"
                className="btn-primary"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  'Sending...'
                ) : (
                  <>
                    Send message <span>→</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
