import React, { useState } from 'react';
import { content } from '../data/content';
import SectionLabel from './SectionLabel';
import Reveal from './Reveal';
import './Skills.css';

const Skills = () => {
  const [openIndex, setOpenIndex] = useState(0); // Data Science & ML open by default

  const ribbonWords = [
    'PYTHON',
    'DATA SCIENCE',
    'MACHINE LEARNING',
    'SCIKIT-LEARN',
    'PANDAS',
    'SQL & MYSQL',
    'REACT.JS',
    'EXPRESS.JS',
    'STREAMLIT',
    'EDA',
  ];
  const doubled = [...ribbonWords, ...ribbonWords];

  return (
    <section id="skills" className="section-pad skills-section">
      <div className="container">
        <SectionLabel
          left="06 / SKILLS"
          right="LANGUAGES • ML • DATA • WEB • TOOLS"
        />

        <Reveal>
          <div className="skills-head">
            <h2 className="skills-heading">
              WHAT I
              <br />
              <span>CAN DO.</span>
            </h2>
            <p className="skills-intro">
              Six areas, one practical toolkit. Open any row to inspect the tools
              and frameworks I work with.
            </p>
          </div>
        </Reveal>

        <div className="accordion-list">
          {content.skillGroups.map((group, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={group.index}
                className={`acc-row ${isOpen ? 'open' : ''}`}
              >
                <button
                  type="button"
                  className="acc-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span className="acc-left">
                    <span className="acc-num">{group.index}</span>
                    <span className="acc-title">{group.name}</span>
                  </span>
                  <span className="acc-chevron" aria-hidden="true">
                    ↓
                  </span>
                </button>

                <div className="acc-body">
                  <div className="acc-content">
                    <p className="acc-desc">{group.description}</p>
                    <div className="acc-chips">
                      {group.tools.map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="crossing-ribbons" aria-hidden="true">
        <div className="ribbon ribbon-accent">
          <div className="ribbon-track left">
            {doubled.map((w, i) => (
              <span key={i}>
                {w} <em>✦</em>
              </span>
            ))}
          </div>
        </div>
        <div className="ribbon ribbon-dark">
          <div className="ribbon-track right">
            {doubled.map((w, i) => (
              <span key={i}>
                {w} <em>✦</em>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
