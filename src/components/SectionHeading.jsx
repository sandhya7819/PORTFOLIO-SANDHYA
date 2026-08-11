export default function SectionHeading({ eyebrow, title, accent, text, right }) {
  return (
    <div className={`section-heading ${right ? "with-right" : ""}`}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}<span className="gradient-text">{accent}</span></h2>
        {text && <p className="section-intro">{text}</p>}
      </div>
      {right}
    </div>
  );
}