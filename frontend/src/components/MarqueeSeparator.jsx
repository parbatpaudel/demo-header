import React from 'react';

const MarqueeSeparator = () => {
  const marqueeText = "STAY STRONG • NEVER QUIT • TRAIN HARD • STAY STRONG • NEVER QUIT • TRAIN HARD • STAY STRONG • NEVER QUIT • TRAIN HARD • ";

  return (
    <div className="marquee-separator">
      <div className="marquee-track marquee-track-top">
        <div className="marquee-content">{marqueeText}{marqueeText}</div>
      </div>
      <div className="marquee-track marquee-track-bottom">
        <div className="marquee-content">{marqueeText}{marqueeText}</div>
      </div>
    </div>
  );
};

export default MarqueeSeparator;
