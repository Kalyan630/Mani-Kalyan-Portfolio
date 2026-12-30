import React, { useEffect, useState } from 'react';
import { content } from '../../data/content';
import SectionLabel from '../SectionLabel';
import Reveal from '../Reveal';
import './Projects.css';

const Project = () => {
  const [modalIdx, setModalIdx] = useState(null);
  const [showEmbed, setShowEmbed] = useState(false);

  const openCaseStudy = (index) => {
    setShowEmbed(false);
    setModalIdx(index);
  };

  const closeModal = () => {
    setShowEmbed(false);
    setModalIdx(null);
  };

  const openNextProject = () => {
    setShowEmbed(false);
    setModalIdx((prev) => (prev + 1) % content.projects.length);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setShowEmbed(false);
        setModalIdx(null);
      }
    };

    if (modalIdx !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [modalIdx]);

  const activeProject = modalIdx !== null ? content.projects[modalIdx] : null;

  return (
    <section id="projects" className="section-pad">
      <div className="container">
        <SectionLabel
          left="04 / SELECTED WORK"
          right="SCROLL THROUGH • OPEN A CASE STUDY"
        />

        <Reveal>
          <div className="projects-header">
            <div>
              <h2 className="projects-display-heading">
                SELECTED
                <br />
                <span>WORK.</span>
              </h2>
              <p className="projects-sub">
                Data Science pipelines and full-stack web products engineered from
                first principles.
              </p>
            </div>
            <div className="projects-counter">
              {content.projects.length} PROJECTS • ML + WEB
            </div>
          </div>
        </Reveal>

        <div className="projects-stack">
          {content.projects.map((proj, index) => (
            <article
              key={proj.id}
              className="stack-card"
              style={{ '--stack-top': `${96 + index * 24}px` }}
            >
              <div className="stack-left">
                <div className="stack-meta">
                  <span className="stack-badge">{proj.badge}</span>
                  <span className="stack-num">
                    {proj.num} / 0{content.projects.length}
                  </span>
                </div>

                <h3 className="stack-title">{proj.name}</h3>
                <p className="stack-subtitle">{proj.subtitle}</p>
                <p className="stack-desc">{proj.description}</p>

                <div className="stack-tech">
                  {proj.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="stack-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => openCaseStudy(index)}
                  >
                    Case study <span>↗</span>
                  </button>

                  {proj.liveDemo && (
                    <a
                      href={proj.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ghost"
                    >
                      Live Demo ↗
                    </a>
                  )}

                  {proj.github === 'private' ? (
                    <button type="button" className="btn-ghost" disabled>
                      Code private
                    </button>
                  ) : (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ghost"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>

              <div className="stack-right">
                <div className={`mock-browser theme-${proj.accentTheme}`}>
                  <div className="mock-bar">
                    <div className="mock-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    {proj.liveDemo ? (
                      <a
                        href={proj.liveDemo}
                        target="_blank"
                        rel="noreferrer"
                        className="mock-url"
                      >
                        {proj.demoLabel} ↗
                      </a>
                    ) : (
                      <span className="mock-url">{proj.demoLabel}</span>
                    )}
                  </div>
                  <div className="mock-screen">
                    <span className="mock-screen-num">{proj.num}</span>
                    <h4>{proj.name}</h4>
                    <div className="mock-pills">
                      {proj.highlights.map((h) => (
                        <span key={h}>✓ {h}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="case-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={closeModal}
        >
          <div className="case-modal" onClick={(e) => e.stopPropagation()}>
            <div className="case-top">
              <span className="case-path">
                {activeProject.num} / {activeProject.badge}
              </span>
              <button
                type="button"
                className="case-close"
                aria-label="Close case study"
                onClick={closeModal}
              >
                ✕
              </button>
            </div>

            <h2 id="case-modal-title" className="case-title">
              {activeProject.name}
            </h2>
            <p className="case-subtitle">{activeProject.subtitle}</p>

            {activeProject.liveDemo && (
              <div className="case-live-wrap">
                <div className="case-live-bar">
                  <button
                    type="button"
                    className="btn-ghost case-embed-btn"
                    onClick={() => setShowEmbed((prev) => !prev)}
                  >
                    {showEmbed ? 'Hide Live App' : 'Preview Live App Inside'}
                  </button>
                  <a
                    href={activeProject.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="case-open-ext"
                  >
                    Open in new tab ↗
                  </a>
                </div>

                {showEmbed && (
                  <div className="case-iframe-box">
                    <iframe
                      src={activeProject.liveDemo}
                      title={`${activeProject.name} live app`}
                      loading="lazy"
                      className="case-iframe"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="case-grid">
              <div className="case-block">
                <h4>THE PROBLEM</h4>
                <p>{activeProject.caseStudy.problem}</p>
              </div>
              <div className="case-block">
                <h4>WHAT I BUILT</h4>
                <p>{activeProject.caseStudy.built}</p>
              </div>
              <div className="case-block">
                <h4>MY ROLE</h4>
                <p>{activeProject.caseStudy.role}</p>
              </div>
              <div className="case-block">
                <h4>RESULTS</h4>
                <p>{activeProject.caseStudy.results}</p>
              </div>
            </div>

            <div className="case-tech-row">
              {activeProject.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            <div className="case-footer">
              {activeProject.liveDemo && (
                <a
                  href={activeProject.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  Live Demo ↗
                </a>
              )}
              {activeProject.github !== 'private' && (
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                >
                  Open GitHub ↗
                </a>
              )}
              <button
                type="button"
                className="btn-primary"
                onClick={openNextProject}
              >
                Next project <span>→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Project;