import { useEffect, useMemo, useRef, useState } from 'react';

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

function Story3DStage() {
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
    if (scrollProgress < 0.34) return '01 TAKEOFF: HKG (HSUHK)';
    if (scrollProgress < 0.67) return '02 CRUISING: YUL (Concordia Exchange)';
    return '03 LANDING: Kinetix Lab';
  }, [scrollProgress]);

  return (
    <section ref={containerRef} className="stage-section stage-section--story">
      <div className="stage-sticky stage-sticky--story glass-panel">
        <div className="blueprint-grid" />

        <span className="stage-hud-label" style={{ top: '1rem', left: '1rem' }}>
          FLIGHT_PATH // STORY_ROUTE
        </span>

        <span className="stage-hud-label" style={{ top: '1rem', right: '1rem' }}>
          PROGRESS: {Math.round(scrollProgress * 100)}%
        </span>

        <aside className="story-stage__copy glass-panel">
          <p className="story-stage__eyebrow">Founder Journey</p>
          <h3>{stageState}</h3>
          <p>
            This route HUD reserves the center corridor for a future animated journey from HKG to
            YUL to Kinetix Lab while keeping milestone content docked at the edges.
          </p>
        </aside>

        <div className="story-stage__viewport">
          <div className="story-stage__safe-zone" aria-hidden="true" />
          <div className="story-stage__path" />
          <div className="story-stage__node story-stage__node--one" />
          <div className="story-stage__node story-stage__node--two" />
          <div className="story-stage__node story-stage__node--three" />
          <div className="story-stage__dock story-stage__dock--left">HKG</div>
          <div className="story-stage__dock story-stage__dock--mid">YUL</div>
          <div className="story-stage__dock story-stage__dock--right">Kinetix Lab</div>
        </div>
      </div>
    </section>
  );
}

export default Story3DStage;
