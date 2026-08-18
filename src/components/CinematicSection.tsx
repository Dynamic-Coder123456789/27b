import React, { RefObject } from 'react';

interface CinematicSectionProps {
  cinematicInnerRef: RefObject<HTMLDivElement | null>;
}

export const CinematicSection: React.FC<CinematicSectionProps> = ({
  cinematicInnerRef,
}) => {
  return (
    <div id="cinematic-section">
      <div
        id="cinematic-inner"
        ref={cinematicInnerRef}
        style={{
          transform: 'rotateX(24deg) translateY(0px) translateZ(15px)',
          opacity: 0,
        }}
      >
        <h2>
          A neural-AI interface built on the architecture of the human nervous system.
          Synaptic translates synaptic activity into computational intelligence. Every signal
          becomes measurable, structured, and visible. It continuously reconstructs internal
          state as a dynamic neural map. Biological noise is filtered into actionable
          cognitive patterns.
        </h2>
      </div>
    </div>
  );
};
