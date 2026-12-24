import { useEffect, useState } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Publications from "./components/Publications";
import { Overview, Expertise, Research, Journey, Contact } from "./components/ContentSections";
import { navigation, personalInfo } from "./data/personal";

const Transition = ({ number, title, direction = "forward" }) => (
  <div className={`section-transition ${direction}`} aria-hidden="true">
    <span>{number}</span>
    <p>{title}</p>
    <span>{number}</span>
  </div>
);

export default function Portfolio() {
  const [theme, setTheme] = useState(() => localStorage.getItem("sn-theme") || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("sn-theme", theme);
  }, [theme]);

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation theme={theme} toggleTheme={() => setTheme(t => t === "dark" ? "light" : "dark")} />
    <main id="main">
      <Hero />
      <Overview />
      <Transition number="01" title="Selected systems · Selected systems · Selected systems" />
      <Projects />
      <Transition number="02" title="Engineering meets research · Engineering meets research" direction="reverse" />
      <Research />
      <Publications />
      <Transition number="03" title="The technical foundation · The technical foundation" />
      <Expertise />
      <Journey />
      <Contact />
    </main>
    <footer>
      <div className="section-shell footer-inner">
        <div className="footer-identity">
          <a className="brand-name" href="#home">Suad Nesimi<span>®</span></a>
          <p>{personalInfo.title}</p>
        </div>
        <nav aria-label="Footer navigation">{navigation.slice(1).map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <div className="footer-links"><a href={personalInfo.scholar} target="_blank" rel="noreferrer">Google Scholar</a><a href={personalInfo.companyUrl} target="_blank" rel="noreferrer">CoreBridge</a></div>
        <p className="footer-note">© {new Date().getFullYear()} Suad Nesimi · Software engineering & computing research.</p>
      </div>
    </footer>
  </>;
}
