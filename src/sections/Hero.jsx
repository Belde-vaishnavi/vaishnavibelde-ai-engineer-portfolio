import { profile } from '../data/profile.js';
import { TagRow } from '../components/Tag.jsx';

export default function Hero() {
  return (
    <section className="hero band">
      <div className="wrap hero-grid">
        <div className="hero-main">
          <div className="hero-id">
            <div className="hero-id-text">
              <p className="hero-name">{profile.name}</p>
              <p className="hero-role">{profile.roleLine}</p>
            </div>
          </div>

          <h1>
            {profile.headline.before}
            <em>{profile.headline.highlight}</em>
            {profile.headline.after}
          </h1>

          <p className="intro">{profile.intro}</p>

          <div className="hero-cta">
            <a className="btn btn-primary" href="#projects">
              View Projects
            </a>
            <a className="btn btn-ghost" href="#contact">
              Contact Me
            </a>
          </div>

          <TagRow items={profile.heroTags} className="hero-tags" />
        </div>

        {profile.photo && (
          <aside className="hero-portrait" aria-label={`Portrait of ${profile.name}`}>
            <img
              className="avatar"
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width="440"
              height="550"
              loading="eager"
              decoding="async"
            />
          </aside>
        )}
      </div>
    </section>
  );
}
