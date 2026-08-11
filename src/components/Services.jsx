import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

const services = [
  ["code","01","Frontend Development","Modern, responsive and interactive interfaces using React.js, JavaScript and modern CSS."],
  ["layers","02","Responsive Web Design","Clean, responsive websites that work smoothly across desktop, tablet and mobile."],
  ["spark","03","React Development","Reusable React components, interactive experiences and scalable frontend architecture."],
  ["briefcase","04","Backend Development","REST APIs and server-side functionality using Node.js, Express.js and MongoDB."],
  ["send","05","API Integration","Connecting frontend applications with REST APIs and handling asynchronous data workflows."],
  ["code","06","UI Implementation","Turning Figma and design concepts into polished, functional and responsive interfaces."]
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading eyebrow="What I Do" title="How I can " accent="contribute." text="From frontend interfaces to backend APIs, I enjoy building complete and user-focused web experiences." />
        <div className="service-grid">
          {services.map(([icon,n,title,desc]) => <article className="panel service-card" key={n}><div className="service-top"><span className="icon-box"><Icon name={icon}/></span><small>{n}</small></div><h3>{title}</h3><p>{desc}</p><div className="service-line"/></article>)}
        </div>
      </div>
    </section>
  );
}