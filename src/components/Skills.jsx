import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

const groups = [
  ["code", "Languages", "Programming languages and modern JavaScript fundamentals.", ["JavaScript (ES6+)","C Programming","Python"]],
  ["layers", "Frontend", "Modern interfaces, responsive design and component-based development.", ["HTML5","CSS3","React.js","Next.js","Tailwind CSS"]],
  ["briefcase", "Backend", "Server-side development, APIs and authentication.", ["Node.js","Express.js","REST APIs","JWT Authentication"]],
  ["layers", "Database", "Databases, ORM workflows and application data.", ["MongoDB","PostgreSQL","Prisma ORM"]],
  ["code", "Tools", "Development and collaboration tools used in daily work.", ["Git","GitHub","VS Code","Postman","Cloudinary","MongoDB Compass"]],
  ["send", "Deployment", "Deploying and maintaining modern web applications.", ["Vercel","Netlify","Render"]],
];

export default function Skills() {
  return <section id="skills" className="section"><div className="container">
    <SectionHeading eyebrow="Skills & Technologies" title="My technical " accent="toolkit." text="A practical full-stack toolkit covering frontend development, backend APIs, databases, collaboration and deployment." />
    <div className="skill-grid six">{groups.map(([icon,title,desc,skills]) => <article className="panel skill-card" key={title}><div className="skill-head"><span className="icon-box"><Icon name={icon}/></span><div><h3>{title}</h3><p>{desc}</p></div></div><div className="tags">{skills.map(s=><span key={s}>{s}</span>)}</div></article>)}</div>
    <div className="panel capability"><div><small>ADDITIONAL CAPABILITIES</small><h3>Responsive UI • RESTful APIs • CRUD • Authentication • Git workflows • Performance • Debugging</h3></div></div>
  </div></section>;
}
