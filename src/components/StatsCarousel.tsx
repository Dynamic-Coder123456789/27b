import React, { useEffect, useRef, RefObject } from 'react';
import Swiper from 'swiper';
import { EffectCoverflow } from 'swiper/modules';
import { StatCardData } from '../types';

const statsData: StatCardData[] = [
  {
    title: 'NEURAL ACTIVITY',
    value: '7.2M',
    footer: 'LIVE SIGNALS INTERPRETED',
    details: [
      'Continuous temporal synapsing',
      '1024 parallel telemetry streams',
      'Dynamic feed classification active',
    ],
  },
  {
    title: 'PREDICTIVE MODEL',
    value: '93%',
    footer: 'FORECAST ACCURACY RATE',
    details: [
      'Reinforced gradient mapping',
      'Low latency neural resolution',
      'Adaptive signal feedback system',
    ],
  },
  {
    title: 'EPOCH LATENCY',
    value: '0.4ms',
    footer: 'CYCLE RESPONSE SPEED',
    details: [
      'Hardware accelerated pipeline',
      'Direct metal shader execution',
      'Temporal synchronization loop',
    ],
  },
  {
    title: 'COGNITIVE STREAMS',
    value: '14.8M',
    footer: 'REAL-TIME MODEL COHERENCE',
    details: [
      'Distributed synapse projection',
      'High-fidelity entropy filtering',
      'Sub-millisecond state coherence',
    ],
  },
  {
    title: 'SYNAPSE DEPTH',
    value: '128L',
    footer: 'MODEL RESOLUTION DEPTH',
    details: [
      'Deep feed-forward mapping',
      'Transformer-based neural routing',
      'Multi-dimensional pattern projection',
    ],
  },
  {
    title: 'SIGNAL INTEGRITY',
    value: '99.9%',
    footer: 'NOISE REDUCTION RATIO',
    details: [
      'Advanced wave-let filtering',
      'Dynamic heuristic balancing',
      'Contextual signal amplification',
    ],
  },
];

interface StatsCarouselProps {
  statsSectionRef: RefObject<HTMLDivElement | null>;
}

export const StatsCarousel: React.FC<StatsCarouselProps> = ({ statsSectionRef }) => {
  const swiperContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!swiperContainerRef.current) return;

    const swiper = new Swiper(swiperContainerRef.current, {
      modules: [EffectCoverflow],
      effect: 'coverflow',
      grabCursor: true,
      slidesPerView: 'auto',
      centeredSlides: true,
      loop: true,
      spaceBetween: 32,
      coverflowEffect: {
        rotate: 30,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: false,
      },
      observer: true,
      observeParents: true,
    });

    return () => {
      swiper.destroy();
    };
  }, []);

  return (
    <div
      id="stats-section"
      ref={statsSectionRef}
    >
      <div ref={swiperContainerRef} className="swiper" id="stats-swiper">
        <div className="swiper-wrapper" id="swiper-wrapper">
          {statsData.map((card, idx) => (
            <div key={idx} className="swiper-slide">
              <div className="stat-card-outer">
                <div className="stat-card-inner">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span className="stat-title">{card.title}</span>
                    </div>
                    <div className="stat-value">{card.value}</div>
                  </div>
                  <div className="stat-details">
                    {card.details.map((detail, dIdx) => (
                      <div key={dIdx} className="stat-detail">
                        <span className="dot"></span>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="stat-footer">{card.footer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
