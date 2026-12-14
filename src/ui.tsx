import { motion, useReducedMotion } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import { Mark } from "./visual/Artwork";
import { site } from "./content/site";
import { release, secureLink, statuses } from "./content/release";
import { entrance, viewport } from "./motion/presets";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0.84, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={reduced ? { duration: 0 } : entrance(delay)}
    >
      {children}
    </motion.div>
  );
}
function Brand() {
  return (
    <a className="brand" href="#intro" aria-label={site.name + ", наверх"}>
      <Mark />
      <span>
        RE<b>:</b>SELF
      </span>
    </a>
  );
}
export function Header() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <motion.header
      initial={false}
      whileInView={{ backgroundColor: "#0b0912ee" }}
      viewport={{ once: true }}
      transition={{ duration: reduced ? 0 : 0.25 }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <button
          type="button"
          className="menu"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-controls="links"
          aria-expanded={open}
          ref={toggle}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="links"
          aria-label="Разделы сайта"
          className={open ? "open" : ""}
        >
          {site.nav.map(([id, text]) => (
            <a key={id} href={"#" + id}>
              {text}
            </a>
          ))}
        </nav>
        <a className="status" href="#download">
          <i />
          {statuses[release.status]} <ArrowUpRight size={15} />
        </a>
      </div>
    </motion.header>
  );
}
export function Footer() {
  const github = secureLink(site.github);
  return (
    <footer>
      <div className="wrap foot">
        <Brand />
        <span lang="en">{site.motto}</span>
        {github && <a href={github}>GitHub</a>}
        <a href="#intro">
          Наверх <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}

