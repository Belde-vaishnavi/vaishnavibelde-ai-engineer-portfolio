import Reveal from './Reveal.jsx';

/**
 * A standard page band: anchor id, numbered eyebrow, heading, optional lede.
 * Everything inside fades in on scroll.
 */
export default function Section({ id, index, eyebrow, title, lede, children }) {
  return (
    <section id={id} className="band">
      <div className="wrap">
        <Reveal>
          {(eyebrow || index) && (
            <p className="eyebrow">
              {index && <span className="eyebrow-ix">{index}</span>}
              {eyebrow}
            </p>
          )}
          {title && <h2 className="h2">{title}</h2>}
          {lede && <p className="lede">{lede}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
