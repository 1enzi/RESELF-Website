import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Pause, Play } from "lucide-react";
import { site } from "./content/site";
import { entrance } from "./motion/presets";
import { Mark } from "./visual/Artwork";
import { SkyLayer, FloatingCrystals } from "./visual/intro/Heavens";
import { MountainLayers } from "./visual/intro/Valley";
import { ForegroundRuins } from "./visual/intro/Ruins";
import { Bluff, Wanderer } from "./visual/intro/Traveler";
import { quality, settings } from "./visual/intro/scene";
import "./styles/world.css";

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

function IntroTypography({
  still,
  progress,
}: {
  still: boolean;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, [0, 0.06, 0.42, 1], [1, 1, 0, 0]);
  const y = useTransform(progress, [0, 0.48], [0, 28]);
  const appear = (delay: number, mark = false) => ({
    initial: still
      ? false
      : { opacity: mark ? 0 : 0.16, y: mark ? 0 : 12, scale: mark ? 0.96 : 1 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: still ? { duration: 0 } : entrance(delay, 0.72),
  });
  return (
    <>
      <motion.div className="ring" style={still ? {} : { opacity }}>
        <Seal />
      </motion.div>
      <motion.div className="title" style={still ? {} : { opacity, y }}>
        <motion.div className="mark" {...appear(0.04, true)}>
          <Mark />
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
      </motion.div>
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
    </>
  );
}

function MotionControls({
  paused,
  toggle,
}: {
  paused: boolean;
  toggle: () => void;
}) {
  const label = paused ? "Включить анимацию" : "Приостановить анимацию";
  return (
    <button
      className="pause"
      type="button"
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      {paused ? <Play size={18} /> : <Pause size={18} />}
      <span>{paused ? "Продолжить" : "Пауза"}</span>
    </button>
  );
}

const motes = [
  [21, 69, 3, 14],
  [80, 75, 3, 11],
  [33, 84, 5, 17],
  [72, 56, 2, 9],
];
function AtmosphericParticles({ count }: { count: number }) {
  return (
    <div className="dust">
      {motes.slice(0, count).map(([x, y, size, seconds], i) => (
        <i
          key={i}
          style={
            {
              left: x + "%",
              top: y + "%",
              "--size": size + "px",
              "--wind": (i % 2 ? -48 : 33) + "px",
              animationDuration: seconds + "s",
              animationDelay: -i * 2.7 + "s",
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

function ScrollTransition({
  progress,
  still,
  aim,
  profile,
}: {
  progress: MotionValue<number>;
  still: boolean;
  aim: MotionValue<number>;
  profile: ReturnType<typeof quality>;
}) {
  const compact = profile === "compact";
  const { depth } = settings;
  const farY = useTransform(
    progress,
    [0, 1],
    ["0%", (compact ? 2 : depth.distant) + "%"],
  );
  const frontY = useTransform(
    progress,
    [0, 0.9],
    ["0%", (compact ? -12 : depth.foreground) + "%"],
  );
  const frameY = useTransform(progress, [0, 1], ["0%", depth.framing + "%"]);
  const mist = useTransform(progress, [0, 0.24, 0.63, 1], [0, 0.1, 0.76, 0]);
  const vanish = useTransform(progress, [0, 0.2, 0.73, 1], [1, 1, 0, 0]);
  const crystals = useTransform(
    aim,
    [-1, 1],
    [-depth.crystals, depth.crystals],
  );
  const arches = useTransform(aim, [-1, 1], [depth.ruins, -depth.ruins]);
  const actor = useTransform(aim, [-1, 1], [depth.traveler, -depth.traveler]);
  return (
    <div className="sky" aria-hidden="true">
      <SkyLayer />
      <motion.div className="valley" style={still ? {} : { y: farY }}>
        <MountainLayers />
      </motion.div>
      <motion.div className="suspended" style={still ? {} : { x: crystals }}>
        <FloatingCrystals />
      </motion.div>
      <div className="fog" />
      <motion.div
        className="foreground"
        style={still ? {} : { y: frameY, x: arches }}
      >
        <ForegroundRuins />
      </motion.div>
      <motion.div
        className="ledge"
        style={still ? {} : { y: frontY, x: actor, opacity: vanish }}
      >
        <Bluff />
        <Wanderer />
      </motion.div>
      <AtmosphericParticles count={settings.profiles[profile].particles} />
      {!still && <motion.div className="passage" style={{ opacity: mist }} />}
    </div>
  );
}

const timing = {
  "--orbit": settings.orbit + "s",
  "--mist": settings.mist + "s",
  "--wind-cycle": settings.wind + "s",
  "--breath": settings.breath + "s",
  "--drift": settings.drift + "s",
} as CSSProperties;
export function CinematicIntro() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { amount: 0.01 });
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [profile, setProfile] = useState<ReturnType<typeof quality>>(quality);
  const pointer = useMotionValue(0);
  const aim = useSpring(pointer, { stiffness: 38, damping: 15 });
  const still = Boolean(reduced || paused);
  const sleeping = still || !inView || hidden;
  const canTrack = !sleeping && settings.profiles[profile].pointer;
  useEffect(() => {
    const change = () => setHidden(document.hidden);
    const resize = () => setProfile(quality());
    document.addEventListener("visibilitychange", change);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("visibilitychange", change);
      window.removeEventListener("resize", resize);
    };
  }, []);
  useEffect(() => {
    if (!canTrack) {
      pointer.jump(0);
      aim.jump(0);
    }
  }, [canTrack, pointer, aim]);
  const { scrollYProgress: progress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const move = (event: PointerEvent) => {
    if (event.pointerType === "mouse")
      pointer.set((2 * event.clientX) / window.innerWidth - 1);
  };
  return (
    <section
      ref={ref}
      id="intro"
      className="intro"
      aria-label={site.name}
      style={timing}
      data-paused={sleeping}
      data-quality={profile}
      onPointerMove={canTrack ? move : undefined}
      onPointerLeave={() => pointer.set(0)}
    >
      <ScrollTransition
        progress={progress}
        still={still}
        aim={aim}
        profile={profile}
      />
      <IntroTypography still={still} progress={progress} />
      {!reduced && (
        <MotionControls paused={paused} toggle={() => setPaused(!paused)} />
      )}
    </section>
  );
}
