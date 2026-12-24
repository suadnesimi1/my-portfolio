import { FiArrowUpRight, FiCode, FiLayers, FiSmartphone } from "react-icons/fi";
import { projects } from "../data/projects";
import { publications } from "../data/publications";
import { skillGroups } from "../data/skills";
import { experience } from "../data/experience";
import { personalInfo } from "../data/personal";

export function Overview() {
  const capabilities = [
    [FiCode, "Software engineering", "Complete web systems spanning APIs, modern interfaces, authentication, databases and deployment."],
    [FiSmartphone, "Connected products", "Web and cross-platform mobile applications built around real operational workflows."],
    [FiLayers, "Computing research", "Secure real-time decision-making across heterogeneous CPU, GPU and FPGA architectures."],
  ];
  const metrics = [[projects.length, "Systems & initiatives"], [publications.length, "Research publications"], ["Web + Mobile", "Connected platforms"]];

  return <section className="overview-section">
    <div className="section-shell overview">
      <div className="overview-intro"><p className="kicker">WHAT I DO</p><h2>From first requirement to a working, dependable system.</h2></div>
      <div className="capability-grid">{capabilities.map(([Icon,title,text], index)=><article key={title}><span className="capability-number">0{index + 1}</span><Icon/><h3>{title}</h3><p>{text}</p></article>)}</div>
      <div className="metrics">{metrics.map(([n,l])=><div key={l}><strong>{n}</strong><span>{l}</span></div>)}</div>
    </div>
  </section>;
}

export function Expertise() {
  return <section id="expertise" className="expertise-section section-pad"><div className="section-shell">
    <div className="section-heading"><p className="kicker">03 / TECHNICAL FOUNDATION</p><h2>Broad enough to ship. <em>Deep enough to scale.</em></h2><p>Technologies organized around the problems they solve, not arbitrary proficiency scores.</p></div>
    <div className="skills-grid">{Object.entries(skillGroups).map(([group,skills],i)=><article key={group}><span>0{i+1}</span><h3>{group}</h3><ul>{skills.map(x=><li key={x}>{x}</li>)}</ul></article>)}</div>
  </div></section>;
}

export function Research() {
  const topics = [
    ["Heterogeneous computing", "Allocate the right work to CPUs, GPUs and FPGAs."],
    ["Secure communication", "Protect authenticated data exchange between components."],
    ["Real-time decisions", "Preserve dependable response under strict latency constraints."],
    ["Parallel processing", "Coordinate concurrent perception and decision workloads."],
    ["Fault tolerance", "Design for resilient behavior when components fail."],
    ["Energy-aware scheduling", "Balance performance, security and power consumption."],
  ];
  return <section id="research" className="research section-pad"><div className="section-shell">
    <div className="section-heading"><p className="kicker">02 / RESEARCH FOCUS</p><h2>The systems behind <em>safe, intelligent autonomy.</em></h2><p>My PhD research examines secure, energy-efficient and real-time decision-making across distributed heterogeneous components, validated through simulation and embedded platforms.</p></div>
    <div className="research-layout"><div className="research-diagram" aria-label="Autonomous vehicle research architecture"><div className="diagram-row"><span>Perception</span><span>Decision-Making</span><span>Control</span></div><div className="diagram-wide security-layer">Security + authenticated communication</div><div className="diagram-wide scheduler">Dynamic scheduler</div><div className="diagram-row resources"><span>CPU</span><span>GPU</span><span>FPGA</span></div><div className="diagram-wide validation">ROS + CARLA validation</div></div><div className="research-topics">{topics.map(([t,d], index)=><article key={t}><span>0{index + 1}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div></div>
  </div></section>;
}

export function Journey() {
  return <section id="about" className="about-section section-pad"><div className="section-shell">
    <div className="section-heading about-heading"><p className="kicker">04 / ABOUT</p><h2>Engineering practice meets <em>academic inquiry.</em></h2></div>
    <div className="about-layout"><div className="about-copy"><p>I am a software engineer and PhD candidate whose work connects practical software development with advanced computing research. I design complete web and mobile platforms using Java, Spring Boot, React, React Native, PHP and MySQL—from multi-tenant SaaS to workforce and queue systems.</p><p>My academic work focuses on secure and reliable computing for autonomous vehicles, particularly distributed architectures involving CPUs, GPUs and FPGAs. That combination lets me approach software from both practical and system-level perspectives.</p></div><div className="journey">{experience.map((e,i)=><article key={e.title}><span>0{i+1}</span><div><p>{e.organization}</p><h3>{e.title}</h3><ul>{e.focus.map(x=><li key={x}>{x}</li>)}</ul>{e.url&&<a href={e.url} target="_blank" rel="noreferrer">Visit CoreBridge <FiArrowUpRight/></a>}</div></article>)}</div></div>
  </div></section>;
}

export function Contact() {
  const links = [["Email",personalInfo.email&&`mailto:${personalInfo.email}`],["LinkedIn",personalInfo.linkedin],["GitHub",personalInfo.github],["Google Scholar",personalInfo.scholar],["CoreBridge",personalInfo.companyUrl]].filter(([,u])=>u);
  return <section id="contact" className="contact-section"><div className="contact section-shell"><p className="kicker">05 / START A CONVERSATION</p><h2>Have a complex idea?<br/><em>Let’s make it clear.</em></h2><p>I am open to selected software projects, engineering opportunities and academic research collaborations.</p><div>{links.map(([l,u])=><a key={l} className={l==="Google Scholar"?"button":"text-link"} href={u} target="_blank" rel="noreferrer">{l}<FiArrowUpRight/></a>)}</div></div></section>;
}
