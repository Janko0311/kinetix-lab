import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Home3DStage from '../components/placeholders/Home3DStage';
import HeroInteractiveBuilder from '../components/HeroInteractiveBuilder';
import ProjectCard from '../components/ProjectCard';
import { capabilities, portfolioProjects, siteMeta } from '../data/portfolioData';

const TYPING_PHRASES = [
  'live website.',
  'custom web app.',
  'AI-powered tool.',
  '3D product showcase.',
];

function TypingText() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const phrase = TYPING_PHRASES[phraseIndex];
    let delay = 70;

    if (!isDeleting && charCount === phrase.length) {
      delay = 2000;
    } else if (isDeleting && charCount === 0) {
      delay = 250;
    } else if (isDeleting) {
      delay = 35;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charCount < phrase.length) {
        setCharCount((count) => count + 1);
      } else if (!isDeleting) {
        setIsDeleting(true);
      } else if (charCount > 0) {
        setCharCount((count) => count - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((index) => (index + 1) % TYPING_PHRASES.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, isDeleting, phraseIndex]);

  const phrase = TYPING_PHRASES[phraseIndex];

  return (
    <>
      <span className="sr-only">{phrase}</span>
      <span className="hero__typed" aria-hidden="true">{phrase.slice(0, charCount)}</span>
      <span className="hero__cursor" aria-hidden="true">|</span>
    </>
  );
}

function Home({ onOpenBooking }) {
  return (
    <main>
      <section className="hero section">
        <div className="page-shell hero__grid">
          <div className="hero__content">
            <p className="section-kicker">KINETIX LAB BY JANKO CHENG</p>
            <h1 className="section-title hero__title">
              <span className="hero__title-line">You bring the idea.</span>
              <span className="hero__title-line hero__title-line--typed">
                <span className="hero__typing-measure" aria-hidden="true">
                  I launch your 3D product showcase.<span className="hero__cursor-measure">|</span>
                </span>
                <span className="hero__typing-live">
                  I launch your <TypingText />
                </span>
              </span>
            </h1>
            <p className="hero__lead">
              All-in-one design, build, and deployment. Tell me your concept, and I’ll hand you a
              working live link—handled end-to-end with zero technical headaches.
            </p>

            <div className="hero__actions">
              <button type="button" className="button-primary" onClick={onOpenBooking}>
                Reserve a 1-on-1 Chat
                <ArrowUpRight size={16} />
              </button>
              <Link to="/story" className="button-secondary">
                Read My Story
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="hero__chips">
              <span>HSUHK Applied Computing</span>
              <span>Concordia Exchange 2026</span>
              <span>Concept → Live Link</span>
            </div>
          </div>

          <HeroInteractiveBuilder onOpenBooking={onOpenBooking} />
        </div>
      </section>

      <section className="section">
        <div className="page-shell">
          <Home3DStage />
        </div>
      </section>

      <section className="section">
        <div className="page-shell">
          <div className="section-header">
            <span className="section-kicker">Flagship Projects</span>
            <h2 className="section-title">A focused set of projects that reflect how I build.</h2>
            <p className="section-copy">
              Technical depth matters, but so does structure, usability, and visual clarity.
            </p>
          </div>

          <div className="project-grid">
            {portfolioProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-shell">
          <div className="section-header">
            <span className="section-kicker">Capabilities</span>
            <h2 className="section-title">What I can help build.</h2>
            <p className="section-copy">
              The goal is not just shipping code, but building something intentional, usable, and
              credible.
            </p>
          </div>

          <div className="capability-grid">
            {capabilities.map((item) => (
              <article key={item.title} className="capability-card glass-panel">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-shell">
          <div className="cta-panel glass-panel">
            <span className="section-kicker">Start Here</span>
            <h2 className="section-title">Have an idea in mind? Let’s talk.</h2>
            <p className="section-copy">
              Whether you’re exploring a client project, a prototype, or simply want to connect,
              the easiest next step is a short 1-on-1 chat.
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
            A solo studio by {siteMeta.founder} for interactive websites, AI automations, and
            full-stack MVPs.
          </div>
          <div className="footer-links">
            <a href={`mailto:${siteMeta.email}`}>{siteMeta.email}</a>
            <Link to="/story">Story</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default Home;
