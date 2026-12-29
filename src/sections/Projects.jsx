import { useState } from 'react';
import Section from '../components/Section.jsx';
import Architecture from '../components/Architecture.jsx';
import { TagRow } from '../components/Tag.jsx';
import { projects } from '../data/profile.js';

function ProjectLinks({ links = [], featured }) {
  if (!links.length) return null;
  return (
    <div className="proj-links">
      {links.map((link) => (
        <a
          key={link.url}
          className={`btn ${link.primary && featured ? 'btn-primary' : 'btn-ghost'}`}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label}
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

function Details({ project, open, id }) {
  return (
    <div className="details" id={id} hidden={!open}>
      {project.problem && (
        <div className="dblock">
          <h4>Business problem</h4>
          <p>{project.problem}</p>
        </div>
      )}

      {project.approach?.length > 0 && (
        <div className="dblock">
          <h4>Technical approach</h4>
          <ul className="dlist">
            {project.approach.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      )}

      {!project.featured && project.architecture?.length > 0 && (
        <div className="dblock">
          <h4>Workflow</h4>
          <Architecture stages={project.architecture} label={project.title} />
        </div>
      )}

      {project.stack?.length > 0 && (
        <div className="dblock">
          <h4>Technology stack</h4>
          <TagRow items={project.stack} className="flush" />
        </div>
      )}
    </div>
  );
}

function FeaturedProject({ project }) {
  const [open, setOpen] = useState(false);
  const panelId = `details-${project.id}`;

  return (
    <article className="card proj proj-feature">
      <div className="proj-body">
        <div className="proj-head">
          <span className="featured-pill">Featured project</span>
          <h3>{project.title}</h3>
          {project.tagline && <p className="proj-tagline">{project.tagline}</p>}
        </div>

        <p className="proj-sum">{project.summary}</p>

        {project.architecture?.length > 0 && (
          <div className="proj-arch">
            <h4 className="minor-label">Architecture</h4>
            <Architecture stages={project.architecture} label={project.title} />
          </div>
        )}

        <TagRow items={project.stack} className="proj-stack" />
        <ProjectLinks links={project.links} featured />
      </div>

      <button
        type="button"
        className="disclose"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span>Technical breakdown</span>
        <span className="chev" aria-hidden="true">
          ⌄
        </span>
      </button>

      <Details project={project} open={open} id={panelId} />
    </article>
  );
}

function SecondaryProject({ project }) {
  const [open, setOpen] = useState(false);
  const panelId = `details-${project.id}`;

  return (
    <article className="card proj proj-secondary">
      <div className="proj-body">
        <div className="proj-head">
          <h3>{project.title}</h3>
          {project.tagline && <p className="proj-tagline">{project.tagline}</p>}
        </div>
        <p className="proj-sum">{project.summary}</p>
        <TagRow items={project.stack} className="proj-stack" />
        <ProjectLinks links={project.links} />
      </div>

      <button
        type="button"
        className="disclose"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span>Technical breakdown</span>
        <span className="chev" aria-hidden="true">
          ⌄
        </span>
      </button>

      <Details project={project} open={open} id={panelId} />
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="Selected work"
      lede="Open a card for the business problem, the technical approach and the full stack."
    >
      <div className="projects">
        {featured.map((project) => (
          <FeaturedProject key={project.id} project={project} />
        ))}
      </div>

      {rest.length > 0 && (
        <div className="projects projects-rest">
          <h3 className="minor-label standalone">Also built</h3>
          {rest.map((project) => (
            <SecondaryProject key={project.id} project={project} />
          ))}
        </div>
      )}
    </Section>
  );
}
