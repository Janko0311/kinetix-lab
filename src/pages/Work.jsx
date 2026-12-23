import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { activeClientBuilds, siteMeta } from '../data/portfolioData';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Work({ onOpenBooking }) {
  const [activeBuild, setActiveBuild] = useState(null);
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);
  const isOpen = Boolean(activeBuild);

  const closeOverview = useCallback(() => setActiveBuild(null), []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const panel = panelRef.current;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeOverview();
        return;
      }

      if (event.key !== 'Tab' || !panel) return;

      const focusable = Array.from(panel.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (node) => node.offsetParent !== null
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.classList.add('modal-open');
    window.addEventListener('keydown', handleKeyDown);
    const focusFrame = window.requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [isOpen, closeOverview]);

  const openOverview = (build, event) => {
    triggerRef.current = event.currentTarget;
    setActiveBuild(build);
  };

  return (
    <main className="work-page">
      <section className="section work-hero">
        <div className="page-shell">
          <div className="section-header work-hero__header">
            <span className="section-kicker">ACTIVE CLIENT BUILDS</span>
            <h1 className="section-title">Ideas currently in motion.</h1>
            <p className="section-copy">
              A live look at client and partner builds taking shape right now — from
              chapter-wide web platforms to experimental 3D experiences. These projects are
              still in development, shared here while they are being built.
            </p>
          </div>

          <div className="work-hero__terminal glass-panel" aria-hidden="true">
            <span>STATUS // 02 ACTIVE BUILDS</span>
            <span>MODE // LOCALHOST PROTOTYPES</span>
          </div>
        </div>
      </section>

      <section className="section work-grid-section">
        <div className="page-shell">
          <div className="work-grid">
            {activeClientBuilds.map((build) => (
              <article key={build.id} className="work-card glass-panel">
                <div className="work-card__media">
                  <img
                    src={build.image}
                    alt={build.imageAlt}
                    width="1600"
                    height="1000"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="work-card__body">
                  <div className="work-card__meta-row">
                    <span className="work-card__meta">{build.meta}</span>
                    <span className="work-status">
                      <span className="work-status__dot" aria-hidden="true" />
                      {build.status}
                    </span>
                  </div>

                  <h2 className="work-card__title">{build.title}</h2>
                  <p className="work-card__description">{build.description}</p>

                  <div className="work-card__tags" aria-label="Project tags">
                    {build.tags.map((tag) => (
                      <span key={tag} className="work-card__tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="work-card__footer">
                    <span className="work-card__note">Launching soon</span>
                    <button
                      type="button"
                      className="work-card__trigger"
                      onClick={(event) => openOverview(build, event)}
                      aria-haspopup="dialog"
                    >
                      Case Overview
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-shell">
          <div className="cta-panel glass-panel">
            <span className="section-kicker">Build Something Together</span>
            <h2 className="section-title">Have a build that needs to move from idea to live link?</h2>
            <p className="section-copy">
              These client builds are shaped through close, direct collaboration. If you have a
              project in mind, the easiest next step is a short 1-on-1 chat.
            </p>
            <div className="hero__actions">
              <button type="button" className="button-primary" onClick={onOpenBooking}>
                Reserve a 1-on-1 Chat
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-shell site-footer__inner">
          <strong>{siteMeta.brand}</strong>
          <div className="site-footer__meta">
            Built by {siteMeta.founder}. Active client builds and interactive web experiences,
            documented as they take shape.
          </div>
          <div className="footer-links">
            <a href={`mailto:${siteMeta.email}`}>{siteMeta.email}</a>
          </div>
        </div>
      </footer>

      {activeBuild ? (
        <div className="work-modal" role="dialog" aria-modal="true" aria-labelledby="work-modal-title">
          <div className="work-modal__backdrop" onClick={closeOverview} />
          <div className="work-modal__panel glass-panel" ref={panelRef}>
            <button
              ref={closeRef}
              type="button"
              className="work-modal__close"
              onClick={closeOverview}
              aria-label="Close case overview"
            >
              <X size={18} />
            </button>

            <div className="work-modal__media">
              <img src={activeBuild.image} alt={activeBuild.imageAlt} />
            </div>

            <div className="work-card__meta-row">
              <span className="work-card__meta">{activeBuild.meta}</span>
              <span className="work-status">
                <span className="work-status__dot" aria-hidden="true" />
                {activeBuild.status}
              </span>
            </div>

            <h2 id="work-modal-title">{activeBuild.title}</h2>
            <p className="work-modal__copy">{activeBuild.description}</p>

            <dl className="work-modal__facts">
              {activeBuild.overview.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="work-card__tags" aria-label="Project tags">
              {activeBuild.tags.map((tag) => (
                <span key={tag} className="work-card__tag">
                  {tag}
                </span>
              ))}
            </div>

            <p className="work-modal__note">{activeBuild.footnote}</p>

            <div className="work-modal__actions">
              <button type="button" className="button-secondary" onClick={closeOverview}>
                Close overview
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export default Work;
