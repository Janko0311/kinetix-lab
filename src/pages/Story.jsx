import { ArrowUpRight } from 'lucide-react';
import Story3DStage from '../components/placeholders/Story3DStage';
import { siteMeta, storyMilestones } from '../data/portfolioData';

function Story({ onOpenBooking }) {
  return (
    <main>
      <section className="section">
        <div className="page-shell">
          <div className="section-header">
            <span className="section-kicker">Founder Story</span>
            <h1 className="section-title">A personal journey shaped by systems, motion, and initiative.</h1>
            <p className="section-copy">
              From Applied Computing at HSUHK to exchange in Montreal, Kinetix Lab represents a
              first entrepreneurial step — one grounded in both technical curiosity and the desire
              to build work with real intent.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-shell">
          <Story3DStage />
        </div>
      </section>

      <section className="section">
        <div className="page-shell">
          <div className="timeline">
            {storyMilestones.map((milestone) => (
              <article key={milestone.id} className="timeline__item glass-panel">
                <p className="timeline__label">{milestone.label}</p>
                <h2>{milestone.title}</h2>
                <p>{milestone.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-shell">
          <div className="cta-panel glass-panel">
            <span className="section-kicker">Next Step</span>
            <h2 className="section-title">If my direction fits what you’re building, let’s talk.</h2>
            <p className="section-copy">
              Kinetix Lab is still early, but it is serious. The goal is to keep growing through
              thoughtful collaboration, strong execution, and work worth showing.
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
            Built by {siteMeta.founder}. Focused on digital products that feel considered, modern,
            and technically sound.
          </div>
          <div className="footer-links">
            <a href={`mailto:${siteMeta.email}`}>{siteMeta.email}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Story;
