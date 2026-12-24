import { useEffect, useRef, useState } from "react";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { navigation } from "../data/personal";

export default function Navigation({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false), [active, setActive] = useState("home"), [scrolled, setScrolled] = useState(false);
  const closeRef = useRef(null);
  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 20); const sections = navigation.map(([,id]) => document.getElementById(id)).filter(Boolean); setActive(sections.reduce((acc,s) => window.scrollY >= s.offsetTop-160 ? s.id : acc, "home")); };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeRef.current?.focus();
    const escape = e => e.key === "Escape" && setOpen(false); document.addEventListener("keydown", escape);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", escape); };
  }, [open]);
  return <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
    <div className="nav-inner">
      <a className="brand-name" href="#home" aria-label="Suad Nesimi, home">Suad Nesimi<span>®</span></a>
      <nav className="desktop-links" aria-label="Primary navigation">{navigation.map(([label,id]) => <a key={id} className={active===id?"active":""} href={`#${id}`}>{label}</a>)}</nav>
      <div className="nav-actions">
        <button className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <FiSun/> : <FiMoon/>}</button>
        <a className="nav-contact" href="#contact">Let’s talk <span>↗</span></a>
        <button className="icon-button menu-button" aria-label="Open navigation" aria-expanded={open} onClick={() => setOpen(true)}><FiMenu/></button>
      </div>
    </div>
    {open && <div className="mobile-overlay" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div className="mobile-panel"><div className="mobile-head"><span className="brand-name">Suad Nesimi<span>®</span></span><button ref={closeRef} className="icon-button" aria-label="Close navigation" onClick={() => setOpen(false)}><FiX/></button></div>
      <nav>{navigation.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}<span>0{navigation.findIndex(x=>x[1]===id)+1}</span></a>)}</nav></div>
    </div>}
  </header>;
}
