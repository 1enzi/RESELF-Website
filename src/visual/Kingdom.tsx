import { memo, useId } from "react";
import { Overlook } from "./Wanderer";

// The skyline is deterministic. A ridge costs one path regardless of its detail.
function noise(n: number) {
  const x = Math.sin(n * 78.233 + 4.22) * 43758.5453;
  return x - Math.floor(x);
}
function ridge(seed: number, base: number, amplitude: number) {
  const points = [];
  for (let x = -2000; x <= 2000; x += 5) {
    const u = x + seed * 283;
    const height =
      (0.65 * Math.sin(u / 74) +
        0.33 * Math.sin(u / 27) +
        0.14 * Math.sin(u / 11) +
        noise(u) * 0.18) *
      amplitude;
    points.push(
      x +
        "," +
        Math.round(
          base -
            Math.min(1, Math.abs(x) / 700) * (height + amplitude * 1.6) -
            noise(x) * 4,
        ),
    );
  }
  return "M-2000 1000L" + points.join(" ") + "V1000Z";
}

const peaks = [
  ridge(4, 700, 95),
  ridge(3, 730, 70),
  ridge(8, 785, 64),
  ridge(7, 854, 76),
  ridge(5, 968, 91),
];
const stars = Array.from({ length: 3 }, (_, k) =>
  Array.from(
    { length: 220 },
    (_, i) =>
      "M" +
      Math.round(noise(i + k * 220) * 3200 - 1600) +
      " " +
      Math.round(noise(i + 1234 + k * 152) * 595) +
      "h.1",
  ).join(""),
);

function Citadel({ tower }: { tower: string }) {
  return (
    <g>
      <path d="M-193 75l49-33 42-9 24-19 9-48 18-12 17 4 22-38 46-9 11 31 39 36 42 13 13 27 66 64-48-15 26 75-49-32 31 146-77 21-168 38-42-125 30-113Z" />
      {[
        -141, -111, -94, -80, -67, -38, -18, 0, 20, 36, 52, 71, 91, 111, 125,
        149,
      ].map((x, i) => (
        <use
          key={x}
          href={tower}
          transform={`translate(${x} ${Math.abs(x) * 0.56 - 18}) scale(${0.35 + noise(x) * 0.8} ${i === 7 ? 1.52 : 1.28 - Math.abs(x) / 164 + noise(i) * 0.36})`}
        />
      ))}
      <path
        fill="#231336"
        opacity=".34"
        d="M-113 34-88 74-90 124-103 91-107 69ZM-88 15-61 47-22 52-55 71-52 119-79 62ZM5 8 73 35 89 92 69 67 31 136 29 59ZM87-9 122 22 107 49Z"
      />
      <path d="M-69 45v-93l14-18 17 17v18h11l34-24 47 29v15l19-20 21 24v54Z" />
      <path
        opacity=".5"
        stroke="#fdd7ff"
        strokeWidth="1.15"
        d="M-92-31v7m9-14v6m4-16v6m20-29v10m23-12v7m6-22v16m13-28v12m2-18v4m13-48v11m5-12v11m0 9v8m10-4v7m11 21v8m17-28v11m4-11v11m19 34v8m23-12v8m11 2v5m4-6v8M-70 5v8m6-8v8m52-4v9m34 0v6m11 0v6m77 2v9m11-3v6"
      />
      <path
        d="M-54-44v16m14-13v13m34-4v18m6-20v17m6-19v18m30 7v11m6-11v11m28-12v11"
        stroke="#fdd7ff"
        strokeWidth="2"
        opacity=".8"
      />
    </g>
  );
}

function Bridge() {
  return (
    <g>
      {Array.from({ length: 10 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${i * 57} 0)`}
          d="M0-3h58v370h-6V65Q52 32 29 15Q6 32 6 65v305H0Z"
        />
      ))}
      <path d="M0-7H570v2H0Z" />
    </g>
  );
}

function Shard() {
  return (
    <g>
      <path d="M0 0-23-80 5-153 25-92Z" fill="#28193f" />
      <path d="M0 0 5-153 25-92Z" fill="#614386" />
      <path d="M0 0 12-84 5-153 25-92Z" fill="#b486cf" />
      <path d="M-23-80 5-153-6-88Z" fill="#4a2d68" />
      <path
        d="M-23-34l-6-13 5-17 2 14ZM12 19l2-18 4 8ZM26-60l4-21 4 8Z"
        fill="#442761"
      />
    </g>
  );
}

function Sky({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id + "sky"} x2="0" y2="1">
          <stop stopColor="#090719" />
          <stop offset=".24" stopColor="#201436" />
          <stop offset=".47" stopColor="#493067" />
          <stop offset=".61" stopColor="#9461ad" />
          <stop offset=".71" stopColor="#ffbfba" />
          <stop offset=".88" stopColor="#674782" />
          <stop offset="1" stopColor="#221931" />
        </linearGradient>
        <radialGradient id={id + "sun"}>
          <stop stopColor="#fff8ff" />
          <stop offset=".13" stopColor="#ffd3ab" />
          <stop offset=".49" stopColor="#ea87ae" stopOpacity=".55" />
          <stop offset="1" stopColor="#b379d9" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path fill={`url(#${id}sky)`} d="M-2000 0H2000V1000H-2000Z" />
      <ellipse cy="669" rx="765" ry="206" fill={`url(#${id}sun)`} />
      {stars.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke="#fffaff"
          strokeWidth={i * 0.6 + 0.8}
          strokeLinecap="round"
          opacity={0.88 - i * 0.23}
        />
      ))}
      {Array.from({ length: 34 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${noise(i) * 2720 - 1360} ${noise(i + 305) * 550}) scale(${0.21 + noise(391 + i) * 0.57})`}
          d="M0-11 1-1 8 0 1 1 0 11-1 1-8 0-1-1Z"
          fill="#fff3ff"
        />
      ))}
      <g transform="translate(95 -60)">
        <ellipse cy="570" rx="340" ry="265" fill={`url(#${id}sun)`} />
        <circle cy="570" r="73" fill="#ffe1d1" />
      </g>
    </>
  );
}

function KingdomScene() {
  const id = useId();
  const paint = (name: string) => `url(#${id + name})`;
  return (
    <svg
      className="kingdom sunset"
      viewBox="-2000 0 4000 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <Sky id={id} />
      <defs>
        <path
          id={id + "tower"}
          d="M-15 24V-81l-5-7 3-1 1-26 4 25 5-30 7-61 8 69 5 21 4-24 1 28 3 1-6 7V24Z"
        />
        <g id={id + "castle"}>
          <Citadel tower={"#" + id + "tower"} />
        </g>
        <g id={id + "bridge"}>
          <Bridge />
        </g>
        <g id={id + "shard"}>
          <Shard />
        </g>
        <linearGradient id={id + "mist"} x2="0" y2="1">
          <stop stopColor="#e6bdf8" stopOpacity="0" />
          <stop offset=".72" stopColor="#e9b3ff" stopOpacity=".72" />
          <stop offset="1" stopColor="#b57adb" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="#e1beff" opacity=".4">
        <path d="M-988 305l385-142-378 142-17 6ZM692 141l-229 106 224-106ZM476 153l-69 31 65-31Z" />
      </g>
      <path d={peaks[0]} fill="#80579e" opacity=".54" />
      <path d={peaks[1]} fill="#815395" />
      <g fill="#54366f">
        <use
          href={"#" + id + "bridge"}
          transform="translate(-688 533) rotate(13) scale(.8)"
        />
        <use
          href={"#" + id + "castle"}
          transform="translate(-516 582) scale(.76)"
        />
        <use
          href={"#" + id + "castle"}
          transform="translate(458 625) scale(.94)"
        />
        <use
          href={"#" + id + "bridge"}
          transform="translate(346 624) rotate(-8)"
        />
        <use
          href={"#" + id + "castle"}
          transform="translate(871 544) scale(1.23 1.06)"
        />
        <use
          href={"#" + id + "castle"}
          transform="translate(-948 536) scale(1.4 1.07)"
        />
      </g>
      <path d="M-2000 506H2000V787H-2000Z" fill={paint("mist")} />
      <path d={peaks[2]} fill="#604178" />
      <g fill="#694781">
        <use
          href={"#" + id + "castle"}
          transform="translate(-246 693) scale(.43)"
        />
        <use
          href={"#" + id + "bridge"}
          transform="translate(-441 693) scale(.54)"
        />
        <use
          href={"#" + id + "castle"}
          transform="translate(232 713) scale(.32)"
        />
        <use
          href={"#" + id + "bridge"}
          transform="translate(178 694) scale(.49)"
        />
      </g>
      <path
        fill="#694781"
        d="M-484 671l75 61 48 109h-77ZM-161 702l34-14 3 2 7 125h-72ZM164 692l32-2 17 130h-49zM398 693l60-18 17 156h-51Z"
      />
      <path d="M-2000 629H2000V825H-2000Z" fill={paint("mist")} />
      <path d={peaks[3]} fill="#362549" />
      <ellipse cy="688" rx="615" ry="146" fill={paint("sun")} opacity=".92" />
      <path d="M-2000 741H2000V988H-2000Z" fill={paint("mist")} />
      <g opacity=".21" fill="#eed1fa">
        {Array.from({ length: 28 }, (_, i) => (
          <path
            key={i}
            transform={`translate(${noise(1243 + i) * 2280 - 1140} ${noise(i) * 160 + 620}) scale(${0.3 + noise(24 + i)} ${0.35 + noise(839 + i)})`}
            d="M-247 1Q-168-5-104-4L-140-8Q-29-4-7-10Q-36-8-51-13Q11-11 38-6L121-3 72-1 214 4 25 3-81 9-15 3Z"
          />
        ))}
      </g>
      <path d={peaks[4]} fill="#20152f" />
      {[-1083, -670, -359, -160, 296, 605, 1070].map((x, i) => (
        <use
          key={i}
          href={"#" + id + "shard"}
          transform={`translate(${x} ${[321, 414, 523, 605, 560, 395, 272][i]}) rotate(${i % 2 ? 13 : -12}) scale(${[1, 0.76, 0.35, 0.15, 0.25, 0.85, 1.14][i]})`}
        />
      ))}
      <Overlook />
    </svg>
  );
}

export const Kingdom = memo(KingdomScene);
