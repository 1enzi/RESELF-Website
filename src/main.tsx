import { createRoot } from "react-dom/client";
import { useLayoutEffect } from "react";
import { MotionConfig } from "motion/react";
import { CinematicIntro } from "./Intro";
import { Header, Footer } from "./ui";
import {
  ProductHero,
  Features,
  ProgressShowcase,
  Philosophy,
  Release,
} from "./Sections";
import "./styles/global.css";
import "./styles/intro.css";
import "./styles/player.css";

function App() {
  useLayoutEffect(() => {
    const id = location.hash.slice(1);
    if (id)
      document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="skip">
        К содержанию
      </a>
      <CinematicIntro />
      <Header />
      <main>
        <ProductHero />
        <Features />
        <ProgressShowcase />
        <Philosophy />
        <Release />
      </main>
      <Footer />
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
