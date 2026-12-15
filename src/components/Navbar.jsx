import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { useActiveSection } from "../hooks";
import ResumeLink from "./ResumeLink";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
// Experience has no nav item of its own; it counts as part of About.
const ids = [...links.map((l) => l.id), "experience"];

export default function Navbar() {
  const section = useActiveSection(ids);
  const active = section === "experience" ? "about" : section;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <motion.div className="nav-progress" style={{ scaleX: progress }} />
      <nav className="nav-inner container" aria-label="Main">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">V</span>
          <span className="logo-text">
            vinay<span className="gradient-text">.dev</span>
          </span>
        </a>

        <ul className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={active === l.id ? "active" : ""}
                aria-current={active === l.id ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="nav-resume-mobile">
            <ResumeLink className="btn btn-primary" onClick={() => setOpen(false)} />
          </li>
        </ul>

        <ResumeLink className="btn btn-small btn-outline nav-resume" />

        <button
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
    </header>
  );
}
