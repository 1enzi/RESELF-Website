import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Pause, Play } from "lucide-react";
import { site } from "./content/site";
import { entrance } from "./motion/presets";
import { Kingdom, Ruins } from "./visual/Kingdom";
import { Mark } from "./visual/Artwork";

const particles = Array.from(
  { length: 14 },
  (_, i) =>
    ({
      left: ((i * 61.803) % 100) + "%",
      top: ((i * i * 23.75 + i * 7.123) % 100) + "%",
      "--size": (i % 4 === 0 ? 5 : 2 + (i % 3)) + "px",
      "--wind": (i % 2 === 0 ? -1 : 1) * (16 + (i % 7) * 9) + "px",
      animationDuration: 7 + (i % 9) + "s",
      animationDelay: -((i * 3.713) % 15) + "s",
    }) as CSSProperties,
);

function Firmament() {
  return (
    <div className="dust" aria-hidden="true">
      {particles.map((style, i) => (
        <i key={i} style={style} />
      ))}
    </div>
  );
}

function Seal() {
  return (
    <svg
      className="seal"
      viewBox="0 0 400 400"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="188" strokeWidth=".45" />
      <circle
        cx="200"
        cy="200"
        r="180"
        strokeWidth="1.5"
        strokeDasharray=".6 6.4686"
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 1L204 12 200 23 196 12Z"
            strokeWidth=".7"
            fill="#241933"
          />
          <circle cx="200" cy="12" r="1.7" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

export function CinematicIntro() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  useEffect(() => {
    const change = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", change);
    return () => document.removeEventListener("visibilitychange", change);
  }, []);
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(p, [0.15, 0.6], [0, 24]);

  const still = reduced || paused;
  const appear = (delay: number, mark = false) => ({
    initial: reduced
      ? false
      : { opacity: mark ? 0 : 0.16, y: mark ? 0 : 12, scale: mark ? 0.96 : 1 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: reduced ? { duration: 0 } : entrance(delay, 0.72),
  });
  const label = paused ? "Включить анимацию" : "Приостановить анимацию";
  return (
    <section
      ref={ref}
      id="intro"
      className="intro"
      aria-label={site.name}
      data-paused={still || !inView || hidden}
    >
      <div className="sky" aria-hidden="true">
        <Kingdom />
        <Ruins />
        <Firmament />
      </div>
      <div className="ring">
        <Seal />
      </div>
      <div className="title">
        <motion.div className="sigil" style={still ? {} : { y }}>
          <motion.div className="mark" {...appear(0.04, true)}>
            <Mark />
          </motion.div>
        </motion.div>
        <motion.div
          className="word"
          {...appear(0.14)}
          aria-label={site.name}
          role="img"
        >
          RE<span>:</span>SELF
        </motion.div>
        <motion.div className="tag" lang="en" {...appear(0.24)}>
          {site.intro}
        </motion.div>
      </div>
      <motion.a className="enter" href="#about" {...appear(0.34)}>
        Открыть систему
        <svg
          viewBox="0 0 32 32"
          width="32"
          height="32"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path d="M16 1v27M8 20l8 8 8-8M2 14l14 14 14-14" />
        </svg>
      </motion.a>
      {!reduced && (
        <button
          className="pause"
          type="button"
          aria-label={label}
          title={label}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </section>
  );
}
