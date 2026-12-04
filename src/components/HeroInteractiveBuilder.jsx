import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUpRight, GripVertical, RotateCcw } from 'lucide-react';

const DESKTOP_QUERY = '(min-width: 900px)';
const DROP_PADDING = 46;
const CLICK_GUARD_MS = 350;
const FLYER_MS = 480;

const MODULES = [
  { id: 'idea', emoji: '💡', label: 'Your Idea' },
  { id: 'features', emoji: '⚙️', label: 'Core Features' },
  { id: 'brand', emoji: '🚀', label: 'Brand & Launch' },
];

const EMPTY_ADDED = { idea: false, features: false, brand: false };
const SPRING = { type: 'spring', stiffness: 280, damping: 26 };

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches
  );

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const handleChange = (event) => setIsDesktop(event.matches);

    media.addEventListener('change', handleChange);

    return () => media.removeEventListener('change', handleChange);
  }, []);

  return isDesktop;
}

function getPointer(event) {
  const touch = event.touches?.[0] ?? event.changedTouches?.[0];

  if (touch) {
    return { x: touch.clientX, y: touch.clientY };
  }

  return { x: event.clientX, y: event.clientY };
}

function HeroInteractiveBuilder({ onOpenBooking }) {
  const isDesktop = useIsDesktop();
  const [added, setAdded] = useState(EMPTY_ADDED);
  const [nearDrop, setNearDrop] = useState(false);
  const [draggingId, setDraggingId] = useState(null);
  const [flyer, setFlyer] = useState(null);

  const dropRef = useRef(null);
  const proximityRef = useRef(false);
  const suppressClickRef = useRef(0);
  const flyerTimerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(flyerTimerRef.current), []);

  if (!isDesktop) {
    return null;
  }

  const addedCount = MODULES.reduce((count, module) => count + (added[module.id] ? 1 : 0), 0);
  const isComplete = addedCount === MODULES.length;
  const flyerModule = flyer ? MODULES.find((module) => module.id === flyer.id) : null;

  const setProximity = (value) => {
    if (proximityRef.current === value) return;
    proximityRef.current = value;
    setNearDrop(value);
  };

  const addModule = (id, originPoint) => {
    setAdded((prev) => (prev[id] ? prev : { ...prev, [id]: true }));

    if (
      !originPoint ||
      !Number.isFinite(originPoint.x) ||
      !Number.isFinite(originPoint.y) ||
      !dropRef.current
    ) {
      return;
    }

    const zone = dropRef.current.getBoundingClientRect();
    setFlyer({
      id,
      from: originPoint,
      to: {
        x: zone.left + zone.width / 2,
        y: zone.top + zone.height * 0.32,
      },
    });

    window.clearTimeout(flyerTimerRef.current);
    flyerTimerRef.current = window.setTimeout(() => setFlyer(null), FLYER_MS);
  };

  const resetBuilder = () => {
    setAdded(EMPTY_ADDED);
    setNearDrop(false);
    setDraggingId(null);
    setFlyer(null);
    proximityRef.current = false;
    window.clearTimeout(flyerTimerRef.current);
  };

  const handleDrag = (event) => {
    if (!dropRef.current) return;

    const rect = dropRef.current.getBoundingClientRect();
    const { x, y } = getPointer(event);

    setProximity(
      x >= rect.left - DROP_PADDING &&
        x <= rect.right + DROP_PADDING &&
        y >= rect.top - DROP_PADDING &&
        y <= rect.bottom + DROP_PADDING
    );
  };

  const handleDragEnd = (id, event) => {
    const shouldAdd = proximityRef.current;

    setProximity(false);
    setDraggingId(null);
    suppressClickRef.current = performance.now();

    if (shouldAdd) {
      addModule(id, getPointer(event));
    }
  };

  const handlePillClick = (id, event) => {
    if (performance.now() - suppressClickRef.current < CLICK_GUARD_MS) return;

    const rect = event.currentTarget.getBoundingClientRect();
    addModule(id, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`hero-builder ${added.brand ? 'is-branded' : ''} ${isComplete ? 'is-live' : ''}`}
      >
        <motion.div
          className={`hero-builder__browser ${nearDrop ? 'is-near' : ''}`}
          animate={{ scale: nearDrop ? 1.02 : 1 }}
          transition={SPRING}
        >
          <div className="hero-builder__chrome">
            <div className="hero-builder__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className={`hero-builder__url ${isComplete ? 'is-live' : ''}`}>
              <span className="hero-builder__url-dot" aria-hidden="true" />
              <span className="hero-builder__url-text">your-idea.vercel.app</span>
              {isComplete ? <span className="hero-builder__live-badge">● LIVE</span> : null}
            </div>

            <div className="hero-builder__chrome-actions">
              {isComplete ? (
                <motion.button
                  type="button"
                  className="hero-builder__reset"
                  onClick={resetBuilder}
                  aria-label="Reset the builder"
                  title="Reset the builder"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                </motion.button>
              ) : (
                <span className="hero-builder__count">{addedCount}/3</span>
              )}
            </div>
          </div>

          <div className="hero-builder__canvas" ref={dropRef}>
            <div className="hero-builder__grid" aria-hidden="true" />

            {addedCount === 0 ? (
              <div className="hero-builder__empty">
                <span className="hero-builder__empty-cross" aria-hidden="true" />
                <p>Drag a module to start building</p>
              </div>
            ) : null}

            <AnimatePresence>
              {added.idea ? (
                <motion.div
                  key="idea"
                  className="hb-idea"
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.32 }}
                >
                  <div className="hb-nav">
                    <span className="hb-nav__logo" aria-hidden="true" />
                    <span className="hb-nav__links" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </span>
                    <span className="hb-nav__cta" aria-hidden="true" />
                  </div>
                  <div className="hb-headline">
                    <span className="hb-headline__line" style={{ width: '86%' }} />
                    <span className="hb-headline__line" style={{ width: '58%' }} />
                    <span className="hb-headline__sub" />
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <AnimatePresence>
              {added.features ? (
                <motion.div
                  key="features"
                  className="hb-features"
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.32, delay: 0.04 }}
                >
                  {[0, 1].map((index) => (
                    <div className="hb-feature" key={index}>
                      <span className="hb-feature__icon" aria-hidden="true" />
                      <span className="hb-feature__line" aria-hidden="true" />
                      <span
                        className="hb-feature__line hb-feature__line--short"
                        aria-hidden="true"
                      />
                      <div className="hb-feature__ui" aria-hidden="true">
                        {index === 0 ? (
                          <span className="hb-toggle">
                            <span />
                          </span>
                        ) : (
                          <span className="hb-progress">
                            <span />
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>

            <AnimatePresence>
              {added.brand ? (
                <motion.div
                  key="brand"
                  className="hb-brand"
                  layout
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={SPRING}
                >
                  <span className="hb-brand__eyebrow">Brand system online</span>
                  <span className="hb-brand__cta">
                    Get Started
                    <ArrowUpRight size={11} aria-hidden="true" />
                  </span>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <AnimatePresence>
              {nearDrop && !isComplete ? (
                <motion.div
                  key="drop-hint"
                  className="hero-builder__drop-hint"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  Drop to build
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="hero-builder__dock">
          <div className="hero-builder__dock-head">
            <span>Source dock</span>
            <span>{isComplete ? 'Deployment complete' : `${addedCount}/3 deployed`}</span>
          </div>

          <div className="hero-builder__pills">
            <AnimatePresence initial={false} mode="popLayout">
              {MODULES.filter((module) => !added[module.id]).map((module) => (
                <motion.button
                  key={module.id}
                  type="button"
                  layout
                  className={`hero-builder__pill ${draggingId === module.id ? 'is-dragging' : ''}`}
                  drag
                  dragSnapToOrigin
                  dragElastic={0.18}
                  whileDrag={{ scale: 1.06 }}
                  whileTap={{ scale: 0.97 }}
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={SPRING}
                  onDragStart={() => setDraggingId(module.id)}
                  onDrag={handleDrag}
                  onDragEnd={(event) => handleDragEnd(module.id, event)}
                  onClick={(event) => handlePillClick(module.id, event)}
                  aria-label={`Add ${module.label} to the live preview`}
                >
                  <span className="hero-builder__pill-emoji" aria-hidden="true">
                    {module.emoji}
                  </span>
                  <span>{module.label}</span>
                  <span className="hero-builder__pill-grip" aria-hidden="true">
                    <GripVertical size={13} />
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>

            <AnimatePresence>
              {isComplete ? (
                <motion.button
                  key="replay"
                  type="button"
                  className="hero-builder__pill hero-builder__pill--replay"
                  onClick={resetBuilder}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  Build again
                </motion.button>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>
          {isComplete ? (
            <motion.div
              key="toast"
              className="hero-builder__toast"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <p>Ready to launch! Want this for real?</p>
              <button type="button" onClick={onOpenBooking}>
                Reserve a 1-on-1 Chat
                <ArrowUpRight size={12} aria-hidden="true" />
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <span className="sr-only" role="status" aria-live="polite">
          {isComplete
            ? 'All three modules deployed. The preview is live.'
            : `${addedCount} of 3 modules added to the preview.`}
        </span>

        <AnimatePresence>
          {flyer && flyerModule ? (
            <motion.div
              key="flyer"
              className="hero-builder__flyer"
              initial={{ x: flyer.from.x, y: flyer.from.y, opacity: 1, scale: 1 }}
              animate={{ x: flyer.to.x, y: flyer.to.y, opacity: 0, scale: 0.55 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.46, ease: [0.22, 0.61, 0.36, 1] }}
              aria-hidden="true"
            >
              <span>{flyerModule.emoji}</span>
              {flyerModule.label}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default HeroInteractiveBuilder;
