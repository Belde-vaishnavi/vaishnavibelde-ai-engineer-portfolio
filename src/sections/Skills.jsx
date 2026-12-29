import Section from '../components/Section.jsx';
import { TagRow } from '../components/Tag.jsx';
import { skillGroups } from '../data/profile.js';

export default function Skills() {
  return (
    <Section id="skills" index="04" eyebrow="Technical skills" title="The toolkit">
      <div className="skills">
        {skillGroups.map((group, i) => (
          <article className="card skill-card" key={group.title}>
            <h3>
              <span className="ix" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              {group.title}
            </h3>
            <TagRow items={group.items} className="flush" />
          </article>
        ))}
      </div>
    </Section>
  );
}
