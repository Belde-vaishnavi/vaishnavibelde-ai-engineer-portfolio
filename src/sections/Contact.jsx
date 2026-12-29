import { useState } from 'react';
import Section from '../components/Section.jsx';
import { contact } from '../data/profile.js';

function CopyField({ label, value, href }) {
  const [state, setState] = useState('Copy');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState('Copied');
    } catch {
      setState('Press Ctrl+C');
    }
    setTimeout(() => setState('Copy'), 1600);
  };

  return (
    <div className="card cx">
      <span className="k">{label}</span>
      {href ? (
        <a className="v" href={href}>
          {value}
        </a>
      ) : (
        <span className="v">{value}</span>
      )}
      <span className="copyrow">
        <button type="button" className="copybtn" onClick={copy}>
          {state}
        </button>
      </span>
    </div>
  );
}

export default function Contact() {
  return (
    <Section
      id="contact"
      index="07"
      eyebrow="Contact"
      title="Let’s talk"
      lede="Happy to hear about agentic AI roles, LLM engineering work, or interesting problems in applied AI."
    >
      <div className="contact-grid">
        <CopyField label="Email" value={contact.email} href={`mailto:${contact.email}`} />
        <CopyField
          label="Phone"
          value={contact.phone}
          href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
        />

        <a
          className="card cx"
          href={contact.linkedin.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="k">
            LinkedIn
            <span className="go" aria-hidden="true">
              ↗
            </span>
          </span>
          <span className="v">{contact.linkedin.label}</span>
        </a>

        <a className="card cx" href={contact.github.url} target="_blank" rel="noopener noreferrer">
          <span className="k">
            GitHub
            <span className="go" aria-hidden="true">
              ↗
            </span>
          </span>
          <span className="v">{contact.github.label}</span>
        </a>
      </div>
    </Section>
  );
}
