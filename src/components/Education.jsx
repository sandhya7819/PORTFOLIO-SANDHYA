import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading eyebrow="Education & Certifications" title="Foundation & " accent="continuous learning." text="A strong academic foundation supported by practical development training and continuous learning." />
        <div className="education-grid">
          <article className="panel education-card">
            <span className="icon-box"><Icon name="graduation"/></span>
            <small className="label">EDUCATION</small>
            <h3>Bachelor of Technology</h3>
            <strong>Computer Science & Engineering</strong>
            <p>S.D. College of Engineering & Technology, Muzaffarnagar</p>
            <div className="education-row"><span className="pill">2021 – 2025</span><span className="pill">CGPA 7.1</span></div>
          </article>
          <article className="panel education-card">
            <span className="icon-box cyan"><Icon name="award"/></span>
            <small className="label">CERTIFICATIONS</small>
            <h3>Professional Learning</h3>
            <div className="certificate-list">
              <div><Icon name="check" size={17}/>MERN Stack Development — QSpiders, Noida · 2025</div>
              <div><Icon name="check" size={17}/>Data Structures & Algorithms (DSA) — IT Skills</div>
              <div><Icon name="check" size={17}/>Java Programming — IT Skills</div>
              <div><Icon name="check" size={17}/>Web Designing — IT Skills</div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
