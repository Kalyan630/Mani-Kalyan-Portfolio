import React, { useEffect, useRef, useState } from 'react';
import { content } from '../data/content';
import SectionLabel from './SectionLabel';
import './Journey.css';

const Journey = () => {
  const outerRef = useRef(null);
  const trackRef = useRef(null);
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth <= 900) {
        setTranslateX(0);
        return;
      }
      const outer = outerRef.current;
      const track = trackRef.current;
      if (!outer || !track) return;

      const rect = outer.getBoundingClientRect();
      const scrollable = outer.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const p = Math.max(0, Math.min(1, -rect.top / scrollable));
      const maxShift = Math.max(0, track.scrollWidth - outer.clientWidth + 96);
      setTranslateX(p * maxShift);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="journey" ref={outerRef} className="journey-outer">
      <div className="journey-sticky">
        <div className="journey-paper-panel">
          <div className="container">
            <SectionLabel
              left="07 / JOURNEY"
              right="EDUCATION • DATA SCIENCE • ENGINEERING"
              onPaper
            />
            <h2 className="journey-heading">EDUCATION &amp; EXPERIENCE.</h2>
          </div>

          <div className="journey-viewport">
            <div
              ref={trackRef}
              className="journey-track"
              style={{ transform: `translate3d(-${translateX}px, 0, 0)` }}
            >
              {content.journey.map((item) => (
                <article key={item.num} className="journey-card">
                  <div className="journey-card-top">
                    <span className="journey-cat">{item.category}</span>
                    <span className="journey-years">{item.years}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="journey-place">{item.place}</p>
                  <p className="journey-detail">{item.detail}</p>
                  <span className="journey-bg-num" aria-hidden="true">
                    {item.num}
                  </span>
                </article>
              ))}

              <article className="journey-card cert-card">
                <span className="cert-label">CERTIFICATIONS &amp; HIGHLIGHTS</span>
                <ul>
                  {content.certifications.map((cert, i) => (
                    <li key={i}>
                      <span className="cert-check">✓</span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
