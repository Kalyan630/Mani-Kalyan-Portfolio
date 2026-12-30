import React, { useEffect, useRef, useState } from 'react';
import { content } from '../data/content';
import SectionLabel from './SectionLabel';
import './Numbers.css';

const CountValue = ({ item, start }) => {
  const [display, setDisplay] = useState(
    item.textValue ? item.textValue : (0).toFixed(item.decimals || 0)
  );

  useEffect(() => {
    if (!start || item.textValue) return;
    const duration = 1200;
    const t0 = performance.now();
    let raf;

    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = item.value * eased;
      setDisplay(val.toFixed(item.decimals || 0));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, item]);

  if (item.textValue) return <>{item.textValue}</>;
  return (
    <>
      {display}
      {item.suffix}
    </>
  );
};

const Numbers = () => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="section-pad numbers-section">
      <div className="container">
        <SectionLabel left="02 / THE NUMBERS" right="SNAPSHOT & RESULTS" />

        <div className="numbers-grid">
          {content.numbers.map((item, idx) => (
            <div
              key={item.index}
              className={`number-col ${inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              <span className="number-idx">{item.index}</span>
              <div className="number-val">
                <CountValue item={item} start={inView} />
              </div>
              <p className="number-desc">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Numbers;
