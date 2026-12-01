import { useEffect, useMemo, useRef, useState } from 'react';

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

function Home3DStage() {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const traveled = Math.min(Math.max(-rect.top, 0), total);
      const next = total > 0 ? traveled / total : 0;

      setScrollProgress(clamp(next));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stageState = useMemo(() => {
    if (scrollProgress < 0.34) {
      return '01 Wireframe Blueprint';
    }
    if (scrollProgress < 0.67) {
      return '02 Hardware Materialization';
    }
    return '03 Floating UI Breakout';
  }, [scrollProgress]);

  return (
    <section ref={containerRef} className="stage-section stage-section--home">
      <div className="stage-sticky stage-sticky--home glass-panel">
        <div className="blueprint-grid" />

        <span className="stage-hud-label" style={{ top: '1rem', left: '1rem' }}>
          STAGE_01 // BLUEPRINT_MODE
        </span>

        <span className="stage-hud-label" style={{ top: '1rem', right: '1rem' }}>
          SCROLL: {Math.round(scrollProgress * 100)}%
        </span>

        <aside className="home-stage__copy glass-panel">
          <p className="home-stage__eyebrow">Reserved 3D Slot</p>
          <h3>{stageState}</h3>
          <p>
            Phase 1 uses a CSS blueprint viewport to lock in spacing, sticky behavior, and safe
            zones for the future laptop / phone / UI breakout scene.
          </p>
        </aside>

        <div className="home-stage__viewport">
          <div className="home-stage__safe-zone" aria-hidden="true" />
          <div className="home-stage__frame home-stage__frame--large" />
          <div className="home-stage__frame home-stage__frame--small" />
          <div className="home-stage__panel home-stage__panel--a" />
          <div className="home-stage__panel home-stage__panel--b" />
          <div className="home-stage__crosshair home-stage__crosshair--tl" />
          <div className="home-stage__crosshair home-stage__crosshair--br" />
        </div>
      </div>
    </section>
  );
}

export default Home3DStage;
