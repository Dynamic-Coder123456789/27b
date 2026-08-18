import React, { RefObject } from 'react';

interface HeroSectionProps {
  heroSectionRef: RefObject<HTMLDivElement | null>;
  heroDescRef: RefObject<HTMLDivElement | null>;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroSectionRef,
  heroDescRef,
}) => {
  return (
    <div id="hero-section" ref={heroSectionRef}>
      <div
        style={{
          width: '100%',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '48px',
        }}
      >
        <div className="hero-grid">
          <div style={{ textAlign: 'left' }}>
            <div className="hero-title">
              <span
                className="scramble-line"
                data-scramble-in
                data-text="Brain"
                data-delay="100"
              >
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              </span>
              <span
                className="scramble-line"
                data-scramble-in
                data-text="And Body"
                data-delay="300"
              >
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              </span>
            </div>
          </div>
          <div></div>
        </div>

        <div className="hero-grid-bottom">
          <div
            className="hero-desc"
            id="hero-desc"
            ref={heroDescRef}
            style={{ opacity: 0, transform: 'translateY(25px)' }}
          >
            <p>
              Built at the intersection of neuroscience and artificial intelligence. Synaptic
              continuously maps neural pathways, cognitive load, and physiological states into a single
              adaptive intelligence layer.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              textAlign: 'right',
            }}
          >
            <div className="hero-title right">
              <span
                className="scramble-line"
                data-scramble-in
                data-text="One"
                data-delay="200"
              >
                &nbsp;&nbsp;&nbsp;
              </span>
              <span
                className="scramble-line"
                data-scramble-in
                data-text="Network"
                data-delay="400"
              >
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
