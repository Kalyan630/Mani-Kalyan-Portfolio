import React, { useEffect, useRef, useState } from 'react';
import { content } from '../data/content';
import './StoryScroll.css';

const StoryScroll = () => {
  const outerRef = useRef(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = outerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const p = Math.max(0, Math.min(1, -rect.top / totalScrollable));
      setProgress(p);

      if (p < 0.34) setStepIdx(0);
      else if (p < 0.68) setStepIdx(1);
      else setStepIdx(2);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const step = content.storySteps[stepIdx];

  return (
    <section ref={outerRef} className="story-outer" aria-label="Workflow story">
      <div className="story-sticky">
        <div className="story-ring" aria-hidden="true" />

        <div className="story-floating-layer">
          {step.cards.map((card, i) => (
            <div
              key={`${step.num}-${i}`}
              className={`story-float-card pos-${card.pos}`}
            >
              <span className="story-card-tag">{card.tag}</span>
              <strong>{card.title}</strong>
              <small>{card.metric}</small>
            </div>
          ))}
        </div>

        <div className="story-center">
          <span className="story-label">{step.label}</span>
          <h2 key={step.word} className="story-word">
            {step.word}
          </h2>
          <p className="story-line">{step.line}</p>
        </div>

        <div className="story-rail">
          <div className="story-rail-labels">
            {content.storySteps.map((s, idx) => (
              <span key={s.num} className={idx === stepIdx ? 'active' : ''}>
                {s.num} {s.word.replace('.', '')}
              </span>
            ))}
          </div>
          <div className="story-rail-track">
            <div
              className="story-rail-fill"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoryScroll;
