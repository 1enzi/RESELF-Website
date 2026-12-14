import { motion, useReducedMotion } from "motion/react";
import { Check, Award } from "lucide-react";
import { site } from "../content/site";
import { entrance, viewport } from "../motion/presets";
import { AvatarArtwork, Orbit } from "./Artwork";

export function ExperienceBar({
  xp,
  demo = false,
}: {
  xp: number;
  demo?: boolean;
}) {
  const reduced = useReducedMotion();
  const target = { scaleX: xp / 1000 };
  return (
    <div className="xp" aria-hidden="true">
      <motion.div
        initial={reduced || demo ? false : { scaleX: 0 }}
        animate={demo || reduced ? target : undefined}
        whileInView={demo || reduced ? undefined : target}
        viewport={viewport}
        transition={reduced ? { duration: 0 } : entrance(demo ? 0 : 0.28, 0.72)}
      />
    </div>
  );
}
function Stats() {
  return (
    <dl className="stats">
      {Object.entries({
        STR: 24,
        END: 31,
        AGI: 18,
        FLX: 12,
        INT: 22,
        DIS: 28,
      }).map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
function Reward() {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="reward"
      initial={reduced ? false : { opacity: 0, x: 12, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={viewport}
      transition={reduced ? { duration: 0 } : entrance(0.67, 0.46)}
    >
      <Award size={28} />
      <div>
        <small lang="en">Quest complete</small>Новый шаг вперёд.
      </div>
    </motion.div>
  );
}
export function PlayerMockup() {
  const reduced = useReducedMotion();
  const player = site.assets.player;
  return (
    <figure className="player">
      <Orbit />
      {player.kind === "screenshot" ? (
        <img
          className="screen"
          src={player.src}
          alt={player.alt}
          loading="lazy"
        />
      ) : (
        <>
          <motion.div
            className="frame"
            initial={reduced ? false : { opacity: 0, y: 22, rotate: -5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={viewport}
            transition={reduced ? { duration: 0 } : entrance(0.07, 0.76)}
          >
            <div className="mock">
              <div className="line">
                <small>RE:SELF / PLAYER</small>
                <small className="mint">● ONLINE</small>
              </div>
              <div className="avatar">
                {player.avatar ? (
                  <img src={player.avatar} loading="lazy" alt="Персонаж" />
                ) : (
                  <AvatarArtwork />
                )}
                <small>AVATAR / CONCEPT 01</small>
              </div>
              <div className="line">
                <div>
                  <small>PLAYER STATUS</small>
                  <strong>Level 17</strong>
                </div>
                <div className="rank">
                  <small>RANK</small>D
                </div>
              </div>
              <div className="line xpinfo">
                <small>EXPERIENCE</small>
                <small>740 / 1 000 XP</small>
              </div>
              <ExperienceBar xp={740} />
              <Stats />
              <div className="line complete">
                <Check size={16} />
                Тренировка завершена <small>+100 XP</small>
              </div>
            </div>
            <Reward />
          </motion.div>
          <figcaption>Концепт интерфейса · не скриншот приложения</figcaption>
        </>
      )}
    </figure>
  );
}
