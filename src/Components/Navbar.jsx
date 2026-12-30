import React, { useEffect, useState } from 'react';
import { content } from '../data/content';
import './Navbar.css';

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [active, setActive] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <>
      <header className="pill-nav-outer">
        <div className="pill-nav">
          <a href="#top" className="pill-logo" onClick={handleNavClick}>
            {content.profile.initials}
          </a>

          <nav className="pill-links" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`pill-link ${active === link.id ? 'active' : ''}`}
              >
                {link.label}
                <span className="pill-dot" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="pill-right">
            <a href="#contact" className="btn-primary pill-hire">
              Hire me <span>↗</span>
            </a>
            <button
              type="button"
              className="pill-menu-btn"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? '✕' : 'MENU'}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-overlay ${mobileOpen ? 'open' : ''}`} aria-hidden={!mobileOpen}>
        <nav className="mobile-overlay-links">
          {navLinks.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={handleNavClick}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <span className="mobile-num">0{i + 1}</span>
              {link.label}
            </a>
          ))}
          <a
            href={content.profile.resume}
            download="Mani_Kalyan_Balusupati_Resume.pdf"
            className="btn-primary mobile-resume-btn"
            onClick={handleNavClick}
          >
            Download Resume ↓
          </a>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
