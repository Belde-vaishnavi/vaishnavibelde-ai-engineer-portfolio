import Section from '../components/Section.jsx';
import RichText from '../components/RichText.jsx';
import { TagRow } from '../components/Tag.jsx';
import { experience } from '../data/profile.js';

export default function Experience() {
  return (
    <Section id="experience" index="02" eyebrow="Experience" title="Where the work happened">
      <div className="timeline">
        {experience.map((job) => (
          <article className="tnode" key={`${job.org}-${job.role}`}>
            <div className="card">
              <div className="thead">
                <div>
                  <h3>{job.role}</h3>
                  <p className="org">{job.org}</p>
                </div>
                <p className="when">
                  {job.period}
                  <span className="when-sep"> · </span>
                  {job.location}
                </p>
              </div>

              {job.summary && <p className="tsummary">{job.summary}</p>}

              <ul className="tbullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet.label}>
                    <span className="blabel">{bullet.label}</span>
                    <span className="btext">
                      <RichText text={bullet.text} />
                    </span>
                  </li>
                ))}
              </ul>

              <TagRow items={job.stack} className="tstack" />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
