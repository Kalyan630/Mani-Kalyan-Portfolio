import { useEffect, useRef, useState } from 'react';
import { content } from '../data/content';
import './StoryScroll.css';

const STEP_DURATION = 3200; // 3.2 seconds per step

const StoryScroll = () => {
  const outerRef = useRef(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  const steps = content.storySteps;

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const step = steps[stepIdx];
  const fillFrom = stepIdx / steps.length;
  const fillTo = (stepIdx + 1) / steps.length;

  const handleRailEnd = (e) => {
    if (e.animationName !== 'storyRailProgress') return;
    setStepIdx((prev) => (prev + 1) % steps.length);
  };

  return (
    <section
      ref={outerRef}
      className="story-outer"
      aria-label="Workflow story"
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setPaused(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setPaused(false);
      }}
    >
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
            {steps.map((s, idx) => (
              <span
                key={s.num}
                role="button"
                tabIndex={0}
                className={idx === stepIdx ? 'active' : ''}
                onClick={() => setStepIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setStepIdx(idx);
                  }
                }}
              >
                {s.num} {s.word.replace('.', '')}
              </span>
            ))}
          </div>
          <div className="story-rail-track">
            <div
              key={stepIdx}
              className={`story-rail-fill ${paused || !inView ? 'is-paused' : ''}`}
              style={{
                '--fill-from': fillFrom,
                '--fill-to': fillTo,
                animationDuration: `${STEP_DURATION}ms`,
              }}
              onAnimationEnd={handleRailEnd}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoryScroll;
