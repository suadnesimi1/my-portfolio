import { FiArrowDownRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { personalInfo } from "../data/personal";
import profile from "../profile.png";

function Portrait() {
  return <div className="hero-portrait">
    <div className="portrait-frame"><img src={profile} alt="Suad Nesimi" /></div>
    <span className="portrait-orbit orbit-one">Full-stack systems</span>
    <span className="portrait-orbit orbit-two">Applied research</span>
    <span className="portrait-index">SN / 26</span>
  </div>;
}

export default function Hero() {
  const secondary = [["CV",personalInfo.cvUrl],["Google Scholar",personalInfo.scholar],["GitHub",personalInfo.github],["LinkedIn",personalInfo.linkedin]].filter(([,url])=>url);
  return <section id="home" className="hero-section">
    <div className="hero section-shell">
      <div className="hero-copy">
        <p className="eyebrow"><span>Independent engineer</span><span>PhD candidate</span></p>
        <h1>Software with <em>purpose.</em><br/>Research with <em>depth.</em></h1>
        <p className="hero-description">I design dependable web and mobile platforms, then take the same systems thinking into research on secure autonomous technologies.</p>
        <div className="hero-actions"><a className="button" href="#projects">Explore selected work <FiArrowDownRight/></a><a className="text-link" href="#research">View research <FiArrowUpRight/></a></div>
        <div className="secondary-links">{secondary.map(([label,url])=><a key={label} href={url} target="_blank" rel="noreferrer">{label}<FiArrowUpRight/></a>)}</div>
      </div>
      <Portrait/>
      <div className="hero-meta">
        <div className="availability"><span/><p>Open to selected engineering and research collaborations.</p></div>
        <p className="location"><FiMapPin/> Based in {personalInfo.location}</p>
        <p className="hero-scroll">Scroll to explore <FiArrowDownRight/></p>
      </div>
    </div>
  </section>;
}
