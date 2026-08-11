import Icon from "./Icon";
import SectionHeading from "./SectionHeading";
const achievements=[
  "Successfully developed and delivered multiple live client web applications using React.js and modern web technologies.",
  "Built and deployed responsive business websites for clients across architecture, finance and corporate domains.",
  "Contributed to end-to-end web application development, from UI implementation to deployment and maintenance.",
  "Continuously improved MERN Stack skills through hands-on projects and real-world development experience."
];
export default function Achievements(){return <section id="achievements" className="section"><div className="container"><SectionHeading eyebrow="Achievements" title="What I've " accent="delivered." text="Highlights from my professional development journey and hands-on project experience."/><div className="achievement-grid">{achievements.map((item,index)=><article className="panel achievement-card" key={item}><span className="achievement-number">0{index+1}</span><span className="icon-box cyan"><Icon name="check"/></span><p>{item}</p></article>)}</div></div></section>}
