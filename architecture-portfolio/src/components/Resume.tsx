import { experience, practices, projectIndex, software, studies, type Study } from '../data/portfolio';

export function ExperienceList() {
  return <div className="experience-list">
    <span className="experience-track" aria-hidden="true"><span className="experience-progress" /></span>
    {experience.map(entry => <article key={entry.title}>
      <p className="eyebrow entry-meta"><span>{entry.kind}</span><span className="entry-period">{entry.period}</span></p>
      <h3>{entry.title}</h3>
      {entry.org && <strong>{entry.org}</strong>}
      {entry.text && <p>{entry.text}</p>}
      {entry.points && <ul className="entry-points">{entry.points.map(point => <li key={point}>{point}</li>)}</ul>}
    </article>)}
  </div>;
}

export function ProjectIndex({ openStudy }: { openStudy: (study: Study) => void }) {
  return <div className="project-index">
    <div className="project-index-heading">
      <h3>Research &amp; <em>studio projects</em></h3>
      <p>Academic design and research work, with its stage of review.</p>
    </div>
    <ol>{projectIndex.map((project, i) => {
      const study = studies.find(item => item.title === project.study);
      const body = <>
        <span className="index-number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        <span className="index-main"><span className="index-title">{project.title}</span>
          <span className="index-detail">{project.detail}</span></span>
        <span className="index-tags">
          {project.year && <span className="index-year">{project.year}</span>}
          {project.status && <span className="index-status">{project.status}</span>}
          {study && <span className="index-open">View study <span aria-hidden="true">+</span></span>}
        </span>
      </>;
      return <li key={project.title}>{study
        ? <button type="button" className="index-row" onClick={() => openStudy(study)}>{body}</button>
        : <div className="index-row">{body}</div>}</li>;
    })}</ol>
  </div>;
}

export function SkillSet() {
  return <div className="skill-set">
    <p className="eyebrow">Software</p>
    <ul className="skill-list">{software.map(name => <li key={name}>{name}</li>)}</ul>
    <p className="eyebrow">Practice</p>
    <ul className="skill-tags">{practices.map(item => <li key={item}>{item}</li>)}</ul>
  </div>;
}
