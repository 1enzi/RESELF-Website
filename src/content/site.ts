import {
  Dumbbell,
  Sparkles,
  ScrollText,
  ChartNoAxesCombined,
  Box,
  ShieldCheck,
} from "lucide-react";
const file = (path: string) => import.meta.env.BASE_URL + path;
type Visual =
  | { kind: "concept"; avatar?: string }
  | { kind: "screenshot"; src: string; alt: string };
export const site = {
  name: "RE:SELF",
  intro: "A new chapter begins",
  motto: "Become who you choose to be.",
  github: "https://github.com/1enzi/RESELF-Website",
  assets: {
    intro: file("dawn.webp"),
    portrait: file("dawn-mobile.webp"),
    rest: file("rest.webp"),
    player: { kind: "concept" } as Visual,
  },
  nav: [
    ["about", "О проекте"],
    ["features", "Возможности"],
    ["demo", "Демо"],
    ["principles", "Принципы"],
    ["download", "О релизе"],
  ],
  description:
    "RE:SELF — RPG-трекер тренировок и целей. Развивай реальные навыки, зарабатывай опыт и создавай персонажа, история которого происходит за пределами экрана.",
  features: [
    {
      Icon: Dumbbell,
      name: "Тренировки",
      text: "Упражнения, программы, подходы, повторения, веса и личные рекорды.",
    },
    {
      Icon: Sparkles,
      name: "Прокачка персонажа",
      text: "Опыт, уровни, характеристики, ранги и награды за реальные действия.",
    },
    {
      Icon: ScrollText,
      name: "Квесты и цели",
      text: "От ежедневных привычек до больших достижений. Спорт, творчество, обучение — решаешь ты.",
    },
    {
      Icon: ChartNoAxesCombined,
      name: "История развития",
      text: "Графики тренировок, статистика, замеры тела и личный дневник прогресса.",
    },
    {
      Icon: Box,
      name: "Расширяемый мир",
      text: "В перспективе — новые коллекции экипировки, деревья навыков и пользовательские контент-паки.",
    },
    {
      Icon: ShieldCheck,
      name: "Твои данные",
      text: "Локальный профиль, работа офлайн, импорт и экспорт без обязательного облака.",
    },
  ],
  principles: [
    [
      "Без пейволлов и рекламы",
      "Основные возможности и официальный контент — бесплатно.",
    ],
    [
      "Без обязательной регистрации",
      "Профиль хранится на твоём устройстве. Только ты решаешь, куда перенести свои данные.",
    ],
    [
      "Без штрафов за отдых",
      "Пропущенный день не отнимает заслуженный прогресс.",
    ],
    [
      "Без единственного правильного пути",
      "Выбирай свои цели, темп и стиль развития.",
    ],
  ],
};
