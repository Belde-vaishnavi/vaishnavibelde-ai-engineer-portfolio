/** A small pill used for technologies and skills. */
export default function Tag({ children }) {
  return <span className="tag">{children}</span>;
}

/** A wrapping row of tags. */
export function TagRow({ items = [], className = '' }) {
  if (!items.length) return null;
  return (
    <ul className={`chiprow ${className}`.trim()}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
