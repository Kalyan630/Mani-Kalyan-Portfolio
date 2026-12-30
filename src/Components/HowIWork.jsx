import React from 'react';
import { content } from '../data/content';
import SectionLabel from './SectionLabel';
import Reveal from './Reveal';
import './HowIWork.css';

const HowIWork = () => {
  return (
    <section className="section-pad">
      <div className="container">
        <SectionLabel
          left="05 / HOW I WORK"
          right="EDUCATION • PROCESS • PHILOSOPHY"
        />

        <Reveal>
          <div className="hiw-top-grid">
            <div>
              <h3 className="hiw-subhead">EDUCATION</h3>
              <div className="edu-timeline">
                {content.education.map((edu, i) => (
                  <div key={i} className="edu-item">
                    <span className="edu-dot" aria-hidden="true" />
                    <span className="edu-years">{edu.years}</span>
                    <h4>{edu.degree}</h4>
                    <p className="edu-inst">{edu.institution}</p>
                    <p className="edu-detail">{edu.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="hiw-subhead">TOOLKIT</h3>
              <div className="skill-cloud">
                {content.skillCloud.map((s) => (
                  <span key={s} className="cloud-chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h3 className="hiw-subhead process-heading">WORK PROCESS</h3>
          <div className="process-row">
            {content.process.map((step) => (
              <div key={step.num} className="process-step">
                <span className="process-num">{step.num}</span>
                <h4>{step.name}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={160}>
          <blockquote className="hiw-quote">
            <span className="quote-mark" aria-hidden="true">“</span>
            <p>{content.quote.text}</p>
            <footer>— {content.quote.signature}</footer>
          </blockquote>
        </Reveal>

        <Reveal delay={200}>
          <div className="hiw-cta">
            <h2>
              LET&apos;S CREATE
              <br />
              <span>SOMETHING GREAT TOGETHER.</span>
            </h2>
            <a href="#contact" className="btn-primary">
              Start a conversation <span>→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default HowIWork;
