import { useEffect, useState } from "react";
import { ArrowRight } from "./Icons";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

const Brand = () => (
  <a className="brand" href="#home" aria-label="Mohammed Arshad home">
    <span className="monogram" aria-hidden="true">
      MA
    </span>
    <span>MOHAMMED ARSHAD</span>
  </a>
);

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="site-header" id="site-header">
        <div className="container nav-wrap">
          <Brand />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item, i) => (
              <a key={item.href} className={`nav-link${i === 0 ? " active" : ""}`} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="nav-cta" href="resume.pdf" download>
            Download Resume
          </a>
          <button
            className="menu-toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="mobile-nav"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <nav className={`mobile-nav${open ? " open" : ""}`} id="mobile-nav" aria-label="Mobile navigation">
        <div className="mobile-nav-inner">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="button-primary" href="#contact" onClick={() => setOpen(false)}>
            Let's Work Together
            <ArrowRight />
          </a>
        </div>
      </nav>
    </>
  );
}
