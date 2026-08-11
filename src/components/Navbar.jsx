import { useState } from "react";
import Icon from "./Icon";

const links = [
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["services", "Services"],
  ["contact", "Contact"],
];

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar-wrap">
      <nav className="navbar glass">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand-mark">S</span>
          <span className="brand-copy">
            <strong>Sandhya</strong>
            <small>Developer</small>
          </span>
        </a>

        <div className="desktop-nav">
          {links.map(([id, label]) => (
            <a key={id} className={active === id ? "active" : ""} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>

        <a className="nav-cta" href="#contact">Let's Talk <Icon name="arrow" size={16} /></a>

        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <Icon name={open ? "close" : "menu"} size={21} />
        </button>
      </nav>

      {open && (
        <div className="mobile-nav glass">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="mobile-cta" href="#contact" onClick={() => setOpen(false)}>Let's Talk <Icon name="arrow" size={16} /></a>
        </div>
      )}
    </header>
  );
}