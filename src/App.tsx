import { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import { BackgroundVideo } from './components/BackgroundVideo';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CinematicSection } from './components/CinematicSection';
import { StatsCarousel } from './components/StatsCarousel';
import { GetStartedModal } from './components/GetStartedModal';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><';

interface ScrambleState {
  el: HTMLElement;
  text: string;
  delay: number;
  phase: 'idle' | 'scrambling-in' | 'revealed' | 'scrambling-out' | 'hidden';
  progress: number;
  lastTime: number;
  started: boolean;
}

export default function App() {
  const [videoReady, setVideoReady] = useState(false);
  const [getStartedOpen, setGetStartedOpen] = useState(false);

  // References to DOM elements for direct, zero-re-render RAF updates (butter-smooth 120fps)
  const lenisRef = useRef<Lenis | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const mainContentRef = useRef<HTMLElement | null>(null);
  const heroSectionRef = useRef<HTMLDivElement | null>(null);
  const heroDescRef = useRef<HTMLDivElement | null>(null);
  const cinematicInnerRef = useRef<HTMLDivElement | null>(null);
  const statsSectionRef = useRef<HTMLDivElement | null>(null);

  // Scramble states tracking
  const scrambleStatesRef = useRef<ScrambleState[]>([]);

  // State refs for animation loop
  const scrollStateRef = useRef({
    scrollProgress: 0,
    smoothScrollProgress: 0,
    entrancePhase: 'loading' as 'loading' | 'animating' | 'complete',
    entranceStart: 0,
    videoReady: false,
    isSeeking: false,
    nextSeekTime: null as number | null,
    statsRevealed: false,
    heroDescEntered: false,
  });

  // Handle Lenis smooth scrolling and update progress
  const updateScrollProgress = useCallback(() => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (scrollHeight <= 0) return;
    scrollStateRef.current.scrollProgress = scrollTop / scrollHeight;
  }, []);

  // Initialize Lenis with optimized smooth scroll physics
  useEffect(() => {
    const isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) || window.innerWidth < 768;

    let lenis: Lenis | null = null;

    if (!isMobile) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.6,
        infinite: false,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', updateScrollProgress);
    } else {
      window.addEventListener('scroll', updateScrollProgress, { passive: true });
    }

    updateScrollProgress();

    return () => {
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      } else {
        window.removeEventListener('scroll', updateScrollProgress);
      }
    };
  }, [updateScrollProgress]);

  // Main RAF Animation Loop: video seeking, entrance, 3D parallax, and scramble engine
  useEffect(() => {
    let animId: number;

    const video = videoRef.current;
    if (video) {
      video.autoplay = false;
      video.pause();

      const onSeeking = () => {
        scrollStateRef.current.isSeeking = true;
      };
      const onSeeked = () => {
        scrollStateRef.current.isSeeking = false;
        if (scrollStateRef.current.nextSeekTime !== null) {
          const t = scrollStateRef.current.nextSeekTime;
          scrollStateRef.current.nextSeekTime = null;
          if (video.readyState >= 1 && video.duration > 0) {
            scrollStateRef.current.isSeeking = true;
            video.currentTime = t;
          }
        }
      };

      video.addEventListener('seeking', onSeeking);
      video.addEventListener('seeked', onSeeked);
    }

    // Safety timeout for video entrance
    const safetyTimeout = setTimeout(() => {
      if (scrollStateRef.current.entrancePhase === 'loading') {
        scrollStateRef.current.entrancePhase = 'animating';
        scrollStateRef.current.entranceStart = performance.now();
      }
    }, 3000);

    // Collect all scramble elements
    const scrambleEls = document.querySelectorAll<HTMLElement>('[data-scramble-in]');
    const scrambles: ScrambleState[] = [];
    scrambleEls.forEach((el) => {
      const text = el.getAttribute('data-text') || '';
      const delay = parseInt(el.getAttribute('data-delay') || '0', 10);
      scrambles.push({
        el,
        text,
        delay,
        phase: 'idle',
        progress: 0,
        lastTime: 0,
        started: false,
      });
    });
    scrambleStatesRef.current = scrambles;

    // Scramble tick function
    const updateScrambles = (now: number, isVideoReady: boolean, scrollProg: number) => {
      const scrollActive = scrollProg > 0.015;

      scrambleStatesRef.current.forEach((s) => {
        if (!isVideoReady && s.phase === 'idle') return;

        if (isVideoReady && s.phase === 'idle' && !scrollActive && !s.started) {
          s.started = true;
          setTimeout(() => {
            s.phase = 'scrambling-in';
            s.progress = 0;
            s.lastTime = performance.now();
          }, s.delay);
          return;
        }

        if (scrollActive && (s.phase === 'revealed' || s.phase === 'scrambling-in')) {
          s.phase = 'scrambling-out';
          s.progress = 0;
          s.lastTime = now;
        } else if (!scrollActive && (s.phase === 'hidden' || s.phase === 'scrambling-out')) {
          s.phase = 'scrambling-in';
          s.progress = 0;
          s.lastTime = now;
        }

        if (s.phase === 'scrambling-in') {
          const duration = 900;
          s.progress = Math.min(1, s.progress + (now - s.lastTime) / duration);
          s.lastTime = now;
          const t = s.progress;

          let result = '';
          for (let i = 0; i < s.text.length; i++) {
            if (s.text[i] === ' ') {
              result += ' ';
              continue;
            }
            const threshold = i / s.text.length;
            if (t >= threshold + 0.15) result += s.text[i];
            else if (t >= threshold - 0.1)
              result += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            else result += '\u00A0';
          }
          s.el.textContent = result;
          s.el.style.opacity = '1';

          if (t >= 1) {
            s.phase = 'revealed';
            s.el.textContent = s.text;
          }
        } else if (s.phase === 'scrambling-out') {
          const duration = 700;
          s.progress = Math.min(1, s.progress + (now - s.lastTime) / duration);
          s.lastTime = now;
          const t = s.progress;

          let result = '';
          for (let i = 0; i < s.text.length; i++) {
            if (s.text[i] === ' ') {
              result += ' ';
              continue;
            }
            const threshold = i / s.text.length;
            if (t >= threshold + 0.2) result += '\u00A0';
            else if (t >= threshold - 0.05)
              result += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            else result += s.text[i];
          }
          s.el.textContent = result;
          s.el.style.opacity = String(Math.max(0, 1 - t * 1.5));

          if (t >= 1) {
            s.phase = 'hidden';
            s.el.textContent = s.text.replace(/\S/g, '\u00A0');
            s.el.style.opacity = '0';
          }
        }
      });
    };

    // Unified RAF Loop
    const tick = (now: number) => {
      // Step Lenis virtual physics
      if (lenisRef.current) {
        lenisRef.current.raf(now);
      }

      const st = scrollStateRef.current;
      const v = videoRef.current;
      const hero = heroSectionRef.current;
      const desc = heroDescRef.current;
      const cin = cinematicInnerRef.current;
      const stats = statsSectionRef.current;

      // Smooth scroll interpolation
      st.smoothScrollProgress += (st.scrollProgress - st.smoothScrollProgress) * 0.12;
      if (Math.abs(st.scrollProgress - st.smoothScrollProgress) < 0.0001) {
        st.smoothScrollProgress = st.scrollProgress;
      }

      // Video blur and scale calculations
      const subtleBase = Math.max(0, Math.min(1, (st.smoothScrollProgress - 0.1) / 0.45));
      const progressive = Math.max(0, Math.min(1, (st.smoothScrollProgress - 0.55) / 0.4));
      const blurVal = subtleBase * 5 + progressive * 50;
      const scaleVal = 1.03 + Math.max(0, Math.min(1, (st.smoothScrollProgress - 0.1) / 0.9)) * 0.08;

      // Video entrance transitions
      let entranceZoom = 1.0;
      let entranceOpacity = 1.0;

      if (st.entrancePhase === 'loading') {
        entranceZoom = 1.12;
        entranceOpacity = 0;
        if (v && v.readyState >= 3) {
          st.entrancePhase = 'animating';
          st.entranceStart = now;
        }
      }

      if (st.entrancePhase === 'animating') {
        const elapsed = now - st.entranceStart;
        const progress = Math.min(1, elapsed / 1400);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        entranceZoom = 1.12 - 0.12 * easeOut;
        entranceOpacity = Math.min(1.0, elapsed / 500);

        if (progress >= 1) {
          st.entrancePhase = 'complete';
          st.videoReady = true;
          setVideoReady(true);
        }
      }

      if (st.entrancePhase === 'complete' && !st.videoReady) {
        st.videoReady = true;
        setVideoReady(true);
      }

      // Apply video styles
      if (v) {
        v.style.filter = `blur(${blurVal}px)`;
        v.style.transform = `scale(${scaleVal * entranceZoom})`;
        v.style.opacity = String(entranceOpacity);

        // Video seeking
        if (v.readyState >= 1 && v.duration > 0) {
          const targetTime = Math.max(0, Math.min(v.duration, st.smoothScrollProgress * v.duration));
          if (Math.abs(v.currentTime - targetTime) > 0.008) {
            if (!st.isSeeking && !v.seeking) {
              st.isSeeking = true;
              v.currentTime = targetTime;
            } else {
              st.nextSeekTime = targetTime;
            }
          }
        }
      }

      // Normalized scroll Y
      const scrollH = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollYNorm = scrollH > 0 ? window.scrollY / scrollH : 0;

      // Hero Section Parallax
      if (hero) {
        const heroOp = Math.max(0, Math.min(1, 1 - scrollYNorm / 0.26));
        const heroSc = 1 - (1 - 0.96) * Math.min(1, scrollYNorm / 0.26);
        hero.style.opacity = String(heroOp);
        hero.style.transform = `scale(${heroSc})`;
      }

      // Hero Desc Parallax & Entrance
      if (desc) {
        if (st.videoReady && !st.heroDescEntered) {
          st.heroDescEntered = true;
          desc.style.transition =
            'opacity 0.9s cubic-bezier(0.215,0.61,0.355,1) 0.2s, transform 0.9s cubic-bezier(0.215,0.61,0.355,1) 0.2s';
          desc.style.opacity = '1';
          desc.style.transform = 'translateY(0)';
        } else if (st.heroDescEntered) {
          const descOp = Math.max(0, Math.min(1, 1 - scrollYNorm / 0.12));
          const descYval = -30 * Math.min(1, scrollYNorm / 0.12);
          desc.style.opacity = String(descOp);
          desc.style.transform = `translateY(${descYval}px)`;
        }
      }

      // Cinematic Paragraph Parallax & 3D Perspective
      if (cin) {
        const scrollPx = window.scrollY;
        const yVal = -120 * Math.min(1, scrollPx / 1000);

        let cinOp = 0;
        if (scrollYNorm <= 0.08) cinOp = 0;
        else if (scrollYNorm <= 0.22) cinOp = (scrollYNorm - 0.08) / (0.22 - 0.08);
        else if (scrollYNorm <= 0.42) cinOp = 1;
        else if (scrollYNorm <= 0.65) cinOp = 1 - (scrollYNorm - 0.42) / (0.65 - 0.42);
        else cinOp = 0;

        cin.style.transform = `rotateX(24deg) translateY(${yVal}px) translateZ(15px)`;
        cin.style.opacity = String(Math.max(0, Math.min(1, cinOp)));
      }

      // Stats Section Reveal Check
      if (stats && !st.statsRevealed) {
        const rect = stats.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          st.statsRevealed = true;
          stats.classList.add('revealed');
        }
      }

      // Update Text Scrambles
      updateScrambles(now, st.videoReady, st.scrollProgress);

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      clearTimeout(safetyTimeout);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Smooth scroll handler for nav clicks
  const handleNavigateSection = (sectionId: 'about' | 'metrics') => {
    const targetY = sectionId === 'about' ? window.innerHeight : window.innerHeight * 2;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, {
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const handleScrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, {
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* ── LAYER 0: Background Video ── */}
      <BackgroundVideo videoRef={videoRef} />

      {/* ── LAYER 1: Bottom Blur ── */}
      <div id="bottom-blur" />

      {/* ── HEADER ── */}
      <Header
        headerRef={headerRef}
        visible={videoReady}
        onGetStarted={() => setGetStartedOpen(true)}
        onNavigateSection={handleNavigateSection}
        onScrollToTop={handleScrollToTop}
      />

      {/* ── MAIN CONTENT ── */}
      <main
        id="main-content"
        ref={mainContentRef}
        className={videoReady ? 'visible' : ''}
      >
        <div className="dot-grid" />

        {/* SECTION 1: Hero */}
        <HeroSection
          heroSectionRef={heroSectionRef}
          heroDescRef={heroDescRef}
        />

        {/* SECTION 1.5: Cinematic Parallax Paragraph */}
        <CinematicSection cinematicInnerRef={cinematicInnerRef} />

        {/* SECTION 2: Stats Carousel */}
        <StatsCarousel statsSectionRef={statsSectionRef} />
      </main>

      {/* ── Get Started Modal ── */}
      <GetStartedModal
        isOpen={getStartedOpen}
        onClose={() => setGetStartedOpen(false)}
      />
    </>
  );
}
