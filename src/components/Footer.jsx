import { contact, profile } from '../data/profile.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>
          © {new Date().getFullYear()} {profile.name} — AI Engineer, {profile.location}
        </span>
        <span>
          <a href={contact.github.url} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>{' '}
          ·{' '}
          <a href={contact.linkedin.url} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </span>
      </div>
    </footer>
  );
}
