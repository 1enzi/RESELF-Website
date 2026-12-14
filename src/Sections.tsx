import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Diamond,
  Smartphone,
  RotateCcw,
  Sparkles,
  Download,
} from "lucide-react";
import { ExperienceBar, PlayerMockup } from "./visual/PlayerMockup";
import { site } from "./content/site";
import { release, secureLink, statuses } from "./content/release";
import { Reveal } from "./ui";
import { entrance } from "./motion/presets";

export function ProductHero() {
  return (
    <>
      <section
        id="about"
        tabIndex={-1}
        aria-labelledby="heading"
        className="hero"
      >
        <div className="wrap split">
          <Reveal className="copy">
            <div className="eyebrow" lang="en">
              <i /> System initializing
            </div>
            <h1 id="heading">
              Твоя жизнь. <em>Твоя следующая глава.</em>
            </h1>
            <p>{site.description}</p>
            <div className="actions">
              <a className="btn primary" href="#features">
                Изучить систему <ArrowUpRight size={18} />
              </a>
              <a className="btn" href="#download">
                О релизе
              </a>
            </div>
            <div className="note">
              Бесплатно · Без регистрации · Offline-first
            </div>
          </Reveal>
          <PlayerMockup />
        </div>
      </section>
      <div className="strip">
        <div className="wrap">
          {["Твои цели", "Твой прогресс", "Твои правила"].map((name, i) => (
            <span key={name}>
              <b>0{i + 1} /</b> {name}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

function Decoration({ index }: { index: number }) {
  return (
    <svg
      className="deco"
      aria-hidden="true"
      viewBox="0 0 160 160"
      fill="none"
      stroke="currentColor"
    >
      {index === 0 ? (
        <g transform="rotate(-24 80 80)">
          {Array.from({ length: 15 }, (_, i) => (
            <path
              key={i}
              d={`M${10 + i * 10} ${115 - i * 5}v${12 + i * 4}`}
              strokeWidth="5"
            />
          ))}
        </g>
      ) : (
        <g>
          <circle
            cx="80"
            cy="80"
            r="67"
            strokeDasharray="1 5"
            strokeWidth="3"
          />
          <path d="M80 9 136 80 80 151 24 80Z M80 9V151M24 80H136M80 33 115 80 80 127 45 80Z" />
          <path
            d="M80 33 115 80 80 80 45 80 80 127Z"
            fill="currentColor"
            opacity=".6"
          />
        </g>
      )}
    </svg>
  );
}

export function Features() {
  return (
    <section className="wrap block" id="features">
      <Reveal>
        <div className="label" lang="en">
          01 / The system
        </div>
        <h2>
          Реальный прогресс. <em>Игровая форма.</em>
        </h2>
        <p>
          Что мы создаём: спортивный дневник, трекер целей и RPG в одном
          приложении — без необходимости выбирать что-то одно.
        </p>
      </Reveal>
      <div className="features">
        {site.features.map(({ Icon, name, text }, i) => (
          <Reveal key={name} delay={(i % 3) * 0.07}>
            <article>
              {i < 2 && <Decoration index={i} />}
              <Icon aria-hidden="true" size={30} strokeWidth={1.4} />
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ProgressShowcase() {
  const [done, setDone] = useState(false);
  const reduced = useReducedMotion();
  const xp = done ? 40 : 940;
  return (
    <section id="demo" className="wrap showcase">
      <Reveal className="demo">
        <div>
          <div className="label" lang="en">
            02 / Demo quest
          </div>
          <h2>
            Каждое действие <em>имеет значение</em>
          </h2>
          <p className="note">Интерактивная демонстрация, не игровой профиль</p>
        </div>
        <div className="quest">
          {done && !reduced && (
            <div className="burst" aria-hidden="true">
              {Array.from({ length: 16 }, (_, i) => (
                <motion.i
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{
                    x: Math.cos(i * 0.393) * (52 + (i % 3) * 21),
                    y: Math.sin(i * 0.393) * 55 - 26,
                    opacity: [0, 1, 0],
                    rotate: 135,
                  }}
                  transition={entrance((i % 4) * 0.04, 0.82)}
                />
              ))}
            </div>
          )}
          <div className="line">
            <span>{done ? <Check /> : <Diamond />}Завершить тренировку</span>
            <b>+100 XP</b>
          </div>
          <div aria-live="polite" aria-atomic="true" className="line result">
            <strong>Level {done ? 18 : 17}</strong>
            {done && (
              <motion.b
                initial={reduced ? false : { scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={entrance()}
              >
                LEVEL UP
              </motion.b>
            )}
            <small>{xp} / 1 000 XP</small>
          </div>
          <ExperienceBar xp={xp} demo />
          <motion.button
            className={"btn " + (done ? "" : "primary")}
            whileTap={reduced ? undefined : { scale: 0.98 }}
            onClick={() => setDone(!done)}
          >
            {done ? (
              <>
                <RotateCcw size={17} />
                Повторить демо
              </>
            ) : (
              <>
                <Sparkles size={17} />
                Завершить демо-квест
              </>
            )}
          </motion.button>
        </div>
      </Reveal>
    </section>
  );
}

export function Philosophy() {
  return (
    <section id="principles" className="philosophy">
      <img
        src={site.assets.rest}
        width="1774"
        height="887"
        loading="lazy"
        alt=""
      />
      <div className="wrap block">
        <Reveal>
          <div className="label" lang="en">
            03 / Progress is not a subscription.
          </div>
          <h2>
            Развитие — <em>не подписка.</em>
          </h2>
          <p>
            Мы создаём RE:SELF, потому что хороший инструмент для личного
            развития не должен начинаться с платёжной формы. И потому что жизнь
            гораздо интереснее, чем список галочек.
          </p>
        </Reveal>
        <ul>
          {site.principles.map(([title, text]) => (
            <li key={title}>
              <Check aria-hidden="true" size={18} />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
export function Release() {
  const links = release.links.filter((link) => secureLink(link.url));
  const dev = release.status === "development";
  return (
    <section className="wrap block" id="download">
      <Reveal className="release">
        <div>
          <div className="label" lang="en">
            04 / Release status
          </div>
          <h2>{dev ? "Новая глава уже пишется." : "Скачать RE:SELF"}</h2>
          {dev && (
            <p>
              RE:SELF находится в разработке. Первая версия ориентирована на
              Android.{" "}
              {!links.length &&
                "Здесь появятся ссылки на скачивание, когда приложение будет готово."}
            </p>
          )}
        </div>
        <div className="platform">
          <div className="eyebrow">
            <i />
            {statuses[release.status]} {release.version}
          </div>
          {links.length ? (
            links.map((link) => (
              <a key={link.url} href={link.url} className="btn primary">
                <Download size={18} />
                {link.label}
              </a>
            ))
          ) : (
            <>
              <strong>
                <Smartphone />
                Android
              </strong>
              <span>Скачивание пока недоступно</span>
            </>
          )}
        </div>
      </Reveal>
    </section>
  );
}
