import React, { useState, RefObject } from 'react';
import { ArrowRight } from 'lucide-react';

interface HeaderProps {
  headerRef: RefObject<HTMLElement | null>;
  visible: boolean;
  onGetStarted: () => void;
  onNavigateSection: (sectionId: 'about' | 'metrics') => void;
  onScrollToTop: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  headerRef,
  visible,
  onGetStarted,
  onNavigateSection,
  onScrollToTop,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: 'about' | 'metrics') => {
    onNavigateSection(sectionId);
    setMenuOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      ref={headerRef}
      className={visible ? 'visible' : ''}
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {/* Desktop Header */}
      <div className="desktop-header flex items-center justify-between w-full h-full">
        <div className="header-left">
          {/* Logo Pill */}
          <div
            className="logo-pill"
            id="logo-pill"
            onClick={onScrollToTop}
          >
            <svg viewBox="-50 -50 100 100">
              <g fill="currentColor">
                <path d="M 1.5,23 L 1.5,33 C 1.5,38.5 6,43 11.5,43 L 16.5,43 C 22,43 26.5,38.5 26.5,33 Q 28,28 33,26.5 C 38.5,26.5 43,22 43,16.5 L 43,11.5 C 43,6 38.5,1.5 33,1.5 L 23,1.5 Q 12,12 1.5,23 Z" />
                <path
                  d="M 1.5,23 L 1.5,33 C 1.5,38.5 6,43 11.5,43 L 16.5,43 C 22,43 26.5,38.5 26.5,33 Q 28,28 33,26.5 C 38.5,26.5 43,22 43,16.5 L 43,11.5 C 43,6 38.5,1.5 33,1.5 L 23,1.5 Q 12,12 1.5,23 Z"
                  transform="rotate(90)"
                />
                <path
                  d="M 1.5,23 L 1.5,33 C 1.5,38.5 6,43 11.5,43 L 16.5,43 C 22,43 26.5,38.5 26.5,33 Q 28,28 33,26.5 C 38.5,26.5 43,22 43,16.5 L 43,11.5 C 43,6 38.5,1.5 33,1.5 L 23,1.5 Q 12,12 1.5,23 Z"
                  transform="rotate(180)"
                />
                <path
                  d="M 1.5,23 L 1.5,33 C 1.5,38.5 6,43 11.5,43 L 16.5,43 C 22,43 26.5,38.5 26.5,33 Q 28,28 33,26.5 C 38.5,26.5 43,22 43,16.5 L 43,11.5 C 43,6 38.5,1.5 33,1.5 L 23,1.5 Q 12,12 1.5,23 Z"
                  transform="rotate(270)"
                />
              </g>
            </svg>
            <span>Synaptic</span>
          </div>

          {/* Hamburger Menu Pill */}
          <div className={`menu-pill ${menuOpen ? 'open' : ''}`} id="menu-pill">
            <button
              className="hamburger-btn"
              id="hamburger-btn"
              aria-label="Toggle Menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <div className="hamburger-icon">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </button>
            <div className="menu-links">
              <span onClick={() => handleNavClick('about')}>About</span>
              <span onClick={() => handleNavClick('metrics')}>Metrics</span>
            </div>
          </div>
        </div>

        {/* Get Started Button */}
        <button
          className="download-btn group"
          onClick={onGetStarted}
          aria-label="Get Started with Synaptic"
        >
          <span>Get Started</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Mobile Header */}
      <div className="mobile-header">
        <div className="mobile-left">
          <div
            className={`logo-pill-m ${mobileMenuOpen ? 'collapsed' : ''}`}
            id="logo-pill-m"
            onClick={onScrollToTop}
          >
            <svg viewBox="-50 -50 100 100">
              <g fill="currentColor">
                <path d="M 1.5,23 L 1.5,33 C 1.5,38.5 6,43 11.5,43 L 16.5,43 C 22,43 26.5,38.5 26.5,33 Q 28,28 33,26.5 C 38.5,26.5 43,22 43,16.5 L 43,11.5 C 43,6 38.5,1.5 33,1.5 L 23,1.5 Q 12,12 1.5,23 Z" />
                <path
                  d="M 1.5,23 L 1.5,33 C 1.5,38.5 6,43 11.5,43 L 16.5,43 C 22,43 26.5,38.5 26.5,33 Q 28,28 33,26.5 C 38.5,26.5 43,22 43,16.5 L 43,11.5 C 43,6 38.5,1.5 33,1.5 L 23,1.5 Q 12,12 1.5,23 Z"
                  transform="rotate(90)"
                />
                <path
                  d="M 1.5,23 L 1.5,33 C 1.5,38.5 6,43 11.5,43 L 16.5,43 C 22,43 26.5,38.5 26.5,33 Q 28,28 33,26.5 C 38.5,26.5 43,22 43,16.5 L 43,11.5 C 43,6 38.5,1.5 33,1.5 L 23,1.5 Q 12,12 1.5,23 Z"
                  transform="rotate(180)"
                />
                <path
                  d="M 1.5,23 L 1.5,33 C 1.5,38.5 6,43 11.5,43 L 16.5,43 C 22,43 26.5,38.5 26.5,33 Q 28,28 33,26.5 C 38.5,26.5 43,22 43,16.5 L 43,11.5 C 43,6 38.5,1.5 33,1.5 L 23,1.5 Q 12,12 1.5,23 Z"
                  transform="rotate(270)"
                />
              </g>
            </svg>
            <span>Synaptic</span>
          </div>

          <div className={`menu-pill-m ${mobileMenuOpen ? 'open' : ''}`} id="menu-pill-m">
            <button
              className="hamburger-btn-m"
              id="hamburger-btn-m"
              aria-label="Toggle Menu Mobile"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <div className="hamburger-icon-m">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </button>
            <div className="menu-links-m">
              <span onClick={() => handleNavClick('about')}>About</span>
              <span onClick={() => handleNavClick('metrics')}>Metrics</span>
            </div>
          </div>
        </div>

        <button
          className="download-btn-m"
          onClick={onGetStarted}
          aria-label="Get Started"
        >
          <span>Get Started</span>
        </button>
      </div>
    </header>
  );
};
