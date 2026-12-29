import Section from '../components/Section.jsx';
import {
  additionalCertifications,
  certifications,
  education,
  publication,
} from '../data/profile.js';

export default function Certifications() {
  return (
    <Section id="certifications" index="05" eyebrow="Certifications" title="Verified credentials">
      <div className="certs">
        {certifications.map((cert) => (
          <a
            className="card cert"
            key={cert.title}
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="badge" aria-hidden="true">
              {cert.badge}
            </span>
            <span className="cert-text">
              <span className="cert-title">{cert.title}</span>
              <span className="issuer">{cert.issuer}</span>
            </span>
            <span className="go" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>

      {additionalCertifications.length > 0 && (
        <div className="certs-more">
          <h3 className="minor-label standalone">Additional certifications</h3>
          <ul className="cert-list">
            {additionalCertifications.map((cert) => (
              <li key={cert.title}>
                <a href={cert.url} target="_blank" rel="noopener noreferrer">
                  <span className="cert-title">{cert.title}</span>
                  <span className="issuer">{cert.issuer}</span>
                  <span className="go" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="two">
        <article className="card">
          <h3>Research publication</h3>
          <p>
            “{publication.title}”, published in the {publication.venue}.
          </p>
          <p className="meta">{publication.meta}</p>
        </article>

        <article className="card">
          <h3>Education</h3>
          <p>{education.degree}</p>
          <p className="meta">
            {education.institution}
            <br />
            {education.university} · Class of {education.year} · GPA {education.gpa}
          </p>
        </article>
      </div>
    </Section>
  );
}
