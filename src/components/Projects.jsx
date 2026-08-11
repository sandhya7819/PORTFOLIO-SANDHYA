import { motion } from "framer-motion";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

const projects = [
  { n: "01", title: "GGA Global", type: "Full Stack Corporate Website", period: "Aug 2025 \u2013 Oct 2025", live: "https://gajaglobal.com/", github: "https://github.com/sandhya7819/GajaGlobal", desc: "A responsive corporate website built with Next.js and Tailwind CSS, focused on reusable UI, dynamic content and a polished cross-browser experience.", tech: ["Next.js", "JavaScript (ES6+)", "Tailwind CSS", "REST APIs", "Git/GitHub"] },
  { n: "02", title: "Nature Architect", type: "Business Website", period: "Oct 2025 \u2013 Dec 2025", live: "https://www.naturearchitect.in/", github: "https://github.com/sandhya7819/NatureArchitect.in", desc: "A responsive business website developed with Next.js, reusable components and API-driven content for a modern and consistent user experience.", tech: ["Next.js", "JavaScript (ES6+)", "Tailwind CSS", "REST APIs", "Git/GitHub"] },
  { n: "03", title: "KTL Markets", type: "Financial Services Platform", period: "Jan 2026 \u2013 Apr 2026", live: "https://ktl-markets.vercel.app/", github: "https://github.com/sandhya7819/KTL-MARKETS", desc: "A responsive financial services platform built with Next.js, reusable UI components and REST API integration with emphasis on performance and usability.", tech: ["Next.js", "JavaScript (ES6+)", "Tailwind CSS", "REST APIs", "Git/GitHub"] },
  { n: "04", title: "Airbnb Clone", type: "Property Booking Platform", period: "May 2026 \u2013 Aug 2026", live: "https://airnb.vercel.app/", github: "https://github.com/sandhya7819/Airnb", desc: "A full-stack property booking platform featuring JWT authentication, CRUD operations, REST APIs, MongoDB integration and a responsive interface.", tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST APIs"] },
  { n: "05", title: "XZECT Labs", type: "Company Website", period: "Jun 2026 \u2013 Aug 2026", live: "https://www.xzect.com/", github: null, desc: "Developed the responsive company website from scratch using React.js, reusable components, responsive layouts, API integration and production-focused frontend practices.", tech: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "REST APIs"] },
];

function ProjectVisual({ title, index }) {
  return <div className={`project-visual visual-${index}`}><div className="visual-glow"/><div className="mock-browser"><div className="mock-bar"><i/><i/><i/></div><div className="mock-content"><div className="mock-title">{title}</div><div className="mock-line w70"/><div className="mock-grid"><span/><span/><span/></div><div className="mock-line w45"/><div className="mock-line w80"/></div></div></div>;
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading eyebrow="Selected Work" title="Projects I've " accent="worked on." text="Real-world websites and full-stack applications demonstrating my experience with modern frontend, backend and API-driven development." right={<span className="project-count"><Icon name="layers" size={16}/> 05 Projects</span>} />
        <div className="projects-grid">
          {projects.map((p, i) => (
            <motion.article className={`project-card panel ${i === 0 ? "featured" : ""}`} key={p.title} whileHover={{ y: -5 }} transition={{ duration: 0.25 }}>
              <ProjectVisual title={p.title} index={i} />
              <div className="project-body">
                <div className="project-meta"><small className="project-type">{p.type}</small><small className="project-period">{p.period}</small></div>
                <div className="project-title-row"><h3>{p.title}</h3><span className="project-number">{p.n}</span></div>
                <p>{p.desc}</p>
                <div className="tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
                <div className="project-links">
                  <a href={p.live} target="_blank" rel="noreferrer">Live Demo <Icon name="external" size={15}/></a>
                  {p.github ? <a href={p.github} target="_blank" rel="noreferrer">GitHub <Icon name="github" size={16}/></a> : <span className="project-no-github">GitHub unavailable</span>}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}