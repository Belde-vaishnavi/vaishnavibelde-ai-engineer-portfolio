import Section from '../components/Section.jsx';
import { about } from '../data/profile.js';

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title={about.heading} lede={about.lede}>
      <div className="about-grid">
        {about.cards.map((card) => (
          <article className="card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
