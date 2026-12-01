function ProjectCard({ project }) {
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
    </article>
  );
}

export default ProjectCard;
