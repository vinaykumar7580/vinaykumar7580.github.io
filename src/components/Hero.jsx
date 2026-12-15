import { Component, Suspense, lazy, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";
import { profile } from "../data";
import { useMediaQuery } from "../hooks";
import ResumeLink from "./ResumeLink";

const HeroScene = lazy(() => import("./HeroScene"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

const FallbackOrb = () => <div className="hero-fallback" aria-hidden="true" />;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const reduced = useReducedMotion();
  const compact = useMediaQuery("(max-width: 900px)");
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(true);
  const [webgl] = useState(() => hasWebGL());

  // Stop rendering the 3D scene when the hero is off screen (saves battery/GPU).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="home" className="hero" ref={sectionRef}>
      <div className="hero-scene" aria-hidden="true">
        {webgl ? (
          <SceneBoundary fallback={<FallbackOrb />}>
            <Suspense fallback={<FallbackOrb />}>
              <HeroScene active={visible} reduced={!!reduced} compact={compact} />
            </Suspense>
          </SceneBoundary>
        ) : (
          <FallbackOrb />
        )}
      </div>

      <motion.div className="hero-content container" variants={container} initial="hidden" animate="show">
        <motion.h1 variants={item} className="hero-title">
          Hey, I'm
          <br />
          <span className="gradient-text">{profile.name}</span>
        </motion.h1>

        <motion.p variants={item} className="hero-sub">
          I'm a full stack developer.
        </motion.p>

        <motion.div variants={item} className="hero-cta">
          <ResumeLink className="btn btn-primary" />
        </motion.div>
      </motion.div>

      <a href="#about" className="scroll-hint" aria-label="Scroll to About">
        <FiArrowDown />
      </a>
    </section>
  );
}
