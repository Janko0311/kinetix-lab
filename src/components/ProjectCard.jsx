import { ArrowUpRight } from 'lucide-react';

function ProjectCard({ project }) {
  const ctaClassName =
    project.cta?.variant === 'secondary'
      ? 'button-secondary project-card__cta'
      : 'button-primary project-card__cta';

  return (
    <article className="project-card glass-panel">
      <div className="project-card__header">
        <span className="project-card__kicker">Case Study</span>
        <h3 className="project-card__title">{project.title}</h3>
      </div>

      <p className="project-card__summary">{project.summary}</p>

      <div className="project-card__stack" aria-label="Technology stack">
        {project.stack.map((item) => (
          <span key={item} className="project-card__tag">
            {item}
          </span>
        ))}
      </div>

      <ul className="project-card__highlights">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      {project.cta ? (
        <a
          className={ctaClassName}
          href={project.cta.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.cta.label}
          <ArrowUpRight size={16} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : null}
    </article>
  );
}

export default ProjectCard;
