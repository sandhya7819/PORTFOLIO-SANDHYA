import { motion } from "framer-motion";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

const points = [
  "Developed and maintained responsive web applications using React.js, Node.js, Express.js and MongoDB.",
  "Built reusable React.js components and integrated RESTful APIs for seamless frontend-backend communication.",
  "Implemented CRUD operations and optimized application performance for a better user experience.",
  "Collaborated with cross-functional teams to deliver high-quality features within project timelines.",
  "Managed source code using Git/GitHub and followed clean coding best practices.",
  "Participated in testing, deployment, debugging and maintenance of web applications.",
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading eyebrow="Experience" title="Professional " accent="experience." text="Hands-on experience delivering responsive web applications, reusable components and full-stack features in a professional development environment." />
        <div className="timeline">
          <div className="timeline-dot"><span /></div>
          <motion.article className="panel experience-card" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
            <div className="experience-top">
              <div className="role">
                <span className="icon-box"><Icon name="briefcase" /></span>
                <div><h3>Full Stack Developer</h3><strong>XzectLabs Private Limited</strong><small className="role-location">Noida, India</small></div>
              </div>
              <div className="date"><Icon name="calendar" size={15} /> August 2025 – Present</div>
            </div>
            <p className="experience-summary">Motivated Full Stack Developer contributing to modern web applications across frontend development, API integration, backend functionality, debugging, deployment and maintenance.</p>
            <small className="label">KEY CONTRIBUTIONS</small>
            <div className="contribution-grid">{points.map(point => <div className="contribution" key={point}><Icon name="check" size={17} /><span>{point}</span></div>)}</div>
            <div className="divider" />
            <small className="label">TECHNOLOGIES</small>
            <div className="tags">{["JavaScript (ES6+)","React.js","Next.js","Node.js","Express.js","MongoDB","HTML5","CSS3","Tailwind CSS","REST APIs","Git","GitHub"].map(t => <span key={t}>{t}</span>)}</div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
