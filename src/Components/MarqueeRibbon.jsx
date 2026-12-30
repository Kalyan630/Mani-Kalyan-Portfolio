import React from 'react';
import { content } from '../data/content';
import './MarqueeRibbon.css';

const MarqueeRibbon = () => {
  const items = [...content.marqueeItems, ...content.marqueeItems];
  return (
    <div className="marquee-strip" aria-label="Highlights">
      <div className="marquee-track">
        {items.map((item, idx) => (
          <span key={idx} className="marquee-item">
            {item}
            <span className="marquee-sep" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeRibbon;
