import React, { useEffect, useState } from 'react';
import { content } from '../../data/content';
import PortraitDots from './PortraitDots';
import './Hero.css';

const Hero = () => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: content.profile.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
        setTimeStr(`${formatted} IST`);
      } catch {
        setTimeStr('IST');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="top" className="hero-section">
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-giant-word" aria-hidden="true">
        <span className="hero-sweep-text">{content.profile.heroWord}</span>
      </div>

      <div className="container hero-inner">
        <div className="hero-corners">
          <div className="corner-group">
            <span>{content.profile.cornerLeftTop}</span>
            <span>{content.profile.cornerLeftBottom}</span>
          </div>
          <div className="corner-group corner-right">
            <span>PORTFOLIO 2026</span>
            <span>
              {content.profile.shortLocation} • {timeStr}
            </span>
          </div>
        </div>

        <div className="hero-grid">
          <div className="hero-left">
            <p className="hero-script">Hello, I&apos;m</p>
            <h1 className="hero-name">
              <span>{content.profile.firstName}</span>
              <span>{content.profile.lastName}</span>
            </h1>
            <p className="hero-role">{content.profile.role}</p>
            <p className="hero-tagline">{content.profile.tagline}</p>

            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">
                View projects <span>→</span>
              </a>
              <a
                href={content.profile.resume}
                download="Mani_Kalyan_Balusupati_Resume.pdf"
                className="btn-ghost"
              >
                Resume ↓
              </a>
            </div>
          </div>

          <div id="portrait-slot" className="hero-portrait-slot">
            <PortraitDots
              src={content.profile.photo}
              alt={content.profile.fullName}
            />
          </div>

          <div className="hero-right">
            <div className="hero-right-intro">
              <span className="hero-arrow-circle" aria-hidden="true">↘</span>
              <p>{content.profile.rightQuote}</p>
            </div>

            <div className="hero-stats-list">
              {content.heroStats.map((stat, idx) => (
                <div key={idx} className="hero-stat-item">
                  <span className="hero-stat-val">{stat.value}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="hero-spacer" />
          <a href="#about" className="hero-scroll-cue">
            <span>SCROLL</span>
            <span className="scroll-arrow">↓</span>
          </a>
          <div className="hero-socials">
            <a href={content.profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              GH
            </a>
            <a href={content.profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              IN
            </a>
            <a href={`mailto:${content.profile.email}`} aria-label="Email">
              @
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
