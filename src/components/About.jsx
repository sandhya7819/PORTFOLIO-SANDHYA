import { motion } from "framer-motion";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

const stats = [
  ["briefcase", "1", "Year Experience"],
  ["code", "5+", "Major Projects"],
  ["layers", "MERN", "Primary Stack"],
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Turning ideas into "
          accent="real experiences."
          text="I'm a Full Stack (MERN) Developer focused on building responsive, intuitive and scalable web applications."
        />
        <div className="about-grid">
          <motion.article className="panel about-main" whileHover={{ y: -4 }}>
            <div className="panel-top"><div><small>WHO I AM</small><h3>Developer who cares about both code & design.</h3></div><span className="icon-box"><Icon name="code" /></span></div>
            <p>My primary focus is frontend development with React and JavaScript, while my backend experience includes Node.js, Express and MongoDB.</p>
            <p>I believe a good application should not only work correctly, but should also be easy to use, responsive across devices and visually consistent.</p>
            <p>I'm continuously improving my development skills by working on practical projects, learning modern tools and exploring better ways to build web applications.</p>
            <a className="text-link" href="#contact">Let's work together <Icon name="arrow" size={17}/></a>
          </motion.article>
          <div className="stats">
            {stats.map(([icon, value, label]) => (
              <motion.div className="stat-card panel" key={label} whileHover={{ y: -4 }}>
                <span className="icon-box cyan"><Icon name={icon} /></span>
                <div><strong>{value}</strong><small>{label}</small></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}