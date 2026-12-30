import React from 'react';

const SectionLabel = ({ left, right, onPaper = false }) => {
  return (
    <div className={`section-label-wrap ${onPaper ? 'on-paper' : ''}`}>
      <div className="section-label-row">
        <span className="section-label-left">
          <span className="section-label-dot" aria-hidden="true" />
          {left}
        </span>
        {right && <span className="section-label-right">{right}</span>}
      </div>
    </div>
  );
};

export default SectionLabel;
