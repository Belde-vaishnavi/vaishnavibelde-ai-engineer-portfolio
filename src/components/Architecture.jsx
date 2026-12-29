/**
 * Renders a project's pipeline as a labelled flow.
 * A single row on desktop (scrolls sideways in its own container if it runs long),
 * a vertical stack on narrow screens. Stages come from `project.architecture`.
 */
export default function Architecture({ stages = [], label = 'Workflow' }) {
  if (!stages.length) return null;

  const summary = `${label}: ${stages.map((s) => s.name).join(' → ')}`;

  return (
    <figure className="arch" role="img" aria-label={summary}>
      <ol className="arch-rail">
        {stages.map((stage) => (
          <li className="arch-stage" key={stage.name}>
            <span className="arch-layer">{stage.layer}</span>
            <span className="arch-node">{stage.name}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
