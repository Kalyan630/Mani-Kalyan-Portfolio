import React, { useEffect, useRef, useState } from 'react';
import { content } from '../../data/content';
import SectionLabel from '../SectionLabel';
import Reveal from '../Reveal';
import './About.css';

const About = () => {
  const sentenceRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const tokens = content.about.sentence.split(' ');

  useEffect(() => {
    const onScroll = () => {
      const el = sentenceRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.85 - rect.top) / (vh * 0.65);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="about" className="section-pad">
      <div className="container">
        <SectionLabel left="01 / ABOUT ME" right="THE PERSON BEHIND THE WORK" />

        <p ref={sentenceRef} className="about-big-sentence">
          {tokens.map((rawWord, idx) => {
            const isHighlight = rawWord.startsWith('*') && rawWord.endsWith('*');
            const cleanWord = isHighlight ? rawWord.slice(1, -1) : rawWord;
            const threshold = idx / tokens.length;
            const lit = progress >= threshold;

            return (
              <span
                key={idx}
                className={`about-word ${isHighlight ? 'about-highlight' : ''} ${lit ? 'lit' : ''}`}
              >
                {cleanWord}{' '}
              </span>
            );
          })}
        </p>

        <Reveal delay={120}>
          <div className="about-bottom-grid">
            <div className="about-bio-col">
              <p className="about-bio">{content.about.bio}</p>
              <div className="about-actions">
                <a href="#contact" className="btn-primary">
                  Let&apos;s talk <span>→</span>
                </a>
                <a
                  href={content.profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <div className="about-info-card">
              {content.about.info.map((item) => (
                <div key={item.label} className="about-info-cell">
                  <span className="about-info-label">{item.label}</span>
                  <span className="about-info-val">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
