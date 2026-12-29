/**
 * Renders **double-asterisk** spans as <strong>. Lets the content file in
 * src/data/profile.js emphasise words without writing JSX.
 */
export default function RichText({ text = '' }) {
  const parts = String(text).split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>
      )}
    </>
  );
}
