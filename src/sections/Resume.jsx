import Section from '../components/Section.jsx';
import { resume } from '../data/profile.js';

export default function Resume() {
  return (
    <Section id="resume" index="06" eyebrow="Resume" title="The one-page version">
      <div className="card resume-card">
        <div>
          <h3>{resume.title}</h3>
          <p>{resume.blurb}</p>
          <div className="resume-cta">
            {/* The `download` attribute saves the PDF directly from /public. */}
            <a
              className="btn btn-primary"
              href={resume.file}
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              Download resume (PDF)
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in touch
            </a>
          </div>
        </div>

        <div className="sheet" aria-hidden="true">
          <div className="line t" />
          <div className="line s" />
          <div className="gap" />
          <div className="line" />
          <div className="line m" />
          <div className="line" />
          <div className="gap" />
          <div className="line t" />
          <div className="line m" />
          <div className="line s" />
        </div>
      </div>
    </Section>
  );
}
