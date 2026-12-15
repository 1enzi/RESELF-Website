import { memo, useId } from "react";
import { palette as c } from "./scene";

function series(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

const constellations = Array.from({ length: 3 }, (_, k) => {
  const sample = series(284 + k);
  const points = [];
  for (let i = 0; i < 500 - k * 160; i++) {
    const x = Math.round(sample() * 3200 - 1600);
    const y = Math.round(sample() * 572);
    if (Math.abs(x) < 344 && y > 170 && sample() < 0.92) continue;
    if (y > 445 && sample() > 0.35) continue;
    points.push("M" + x + " " + y + "h.1");
  }
  return points.join("");
});

function StarsLayer() {
  return (
    <g stroke={c.frost} strokeLinecap="round">
      {constellations.map((d, i) => (
        <path
          key={i}
          d={d}
          strokeWidth={0.85 + i * 0.6}
          opacity={0.35 + i * 0.13}
        />
      ))}
      <path
        d="M-543 205h.5m45-27h.5m-29 41h.2m16-2h1m-15-9h.5M686 246h1m-24 47h.3m51-5h1M-920 119h.1M388 115h.6M464 339h.7M-1344 431h.1M951 301h.2"
        strokeWidth="2.7"
        opacity=".8"
      />
      <g fill={c.frost} stroke="none">
        {[
          [433, 165, 0.65],
          [-651, 317, 0.56],
          [-322, 131, 0.42],
          [1127, 307, 0.48],
          [-873, 228, 0.55],
          [797, 72, 0.43],
          [-435, 393, 0.33],
          [179, 231, 0.3],
          [-1108, 306, 0.41],
        ].map(([x, y, s]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${s})`}
            d="M0-12Q.8-.5 8 0Q.5.5 0 12Q-.8.5-8 0Q-.8-.8 0-12Z"
          />
        ))}
      </g>
    </g>
  );
}

function EclipseLayer() {
  const id = useId();
  return (
    <g>
      <defs>
        <radialGradient id={id + "rim"} cx=".39" cy=".35" r=".66">
          <stop stopColor={c.night} />
          <stop offset=".84" stopColor="#0d0a1e" />
          <stop offset=".975" stopColor="#241933" />
          <stop offset="1" stopColor="#674d80" />
        </radialGradient>
        <radialGradient id={id + "bloom"}>
          <stop offset=".57" stopColor="#a58cca" stopOpacity=".46" />
          <stop offset=".68" stopColor="#af88dd" stopOpacity=".19" />
          <stop offset=".86" stopColor="#8666c7" stopOpacity=".055" />
          <stop offset="1" stopColor={c.haze} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "arc"}>
          <stop stopColor="#896eab" stopOpacity=".24" />
          <stop offset=".38" stopColor="#eee0ff" />
          <stop offset=".65" stopColor="#fff6ff" />
          <stop offset="1" stopColor="#ad8dc7" stopOpacity=".7" />
        </linearGradient>
      </defs>
      <circle r="318" cy="-44" fill={`url(#${id}bloom)`} />
      <circle
        r="202"
        cy="-44"
        fill={`url(#${id}rim)`}
        stroke="#967ebb"
        strokeOpacity=".56"
        strokeWidth=".8"
      />
      <path
        d="M-186 34.9A202 202 0 0 0 192 18.8C132 184-116 200-186 34.9Z"
        fill={`url(#${id}arc)`}
      />
      <path
        d="M-96 134A202 202 0 0 0 129 111"
        fill="none"
        stroke="#f8eaff"
        strokeWidth="1.25"
        opacity=".8"
      />
      <path
        d="M0 129Q1 155 4 156L42 158 4 159Q1 160 0 190Q-1 160-4 159L-42 158-4 156Q-1 155 0 129Z"
        fill="#fff6ff"
      />
    </g>
  );
}

export const SkyLayer = memo(function SkyLayer() {
  const id = useId();
  return (
    <>
      <svg
        className="kingdom firmament"
        viewBox="-2000 0 4000 1000"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={id} x2="0" y2="1">
            <stop stopColor={c.night} />
            <stop offset=".28" stopColor="#191329" />
            <stop offset=".48" stopColor="#392952" />
            <stop offset=".62" stopColor={c.twilight} />
            <stop offset=".73" stopColor={c.horizon} />
            <stop offset="1" stopColor={c.dusk} />
          </linearGradient>
          <radialGradient id={id + "light"}>
            <stop stopColor="#f4dff4" />
            <stop offset=".23" stopColor="#d8b6ee" stopOpacity=".89" />
            <stop offset=".56" stopColor="#b586d7" stopOpacity=".5" />
            <stop offset="1" stopColor="#9361ba" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d="M-2000 0H2000V1000H-2000Z" fill={`url(#${id})`} />
        <ellipse rx="735" ry="223" cy="689" fill={`url(#${id}light)`} />
        <path d="M0 170V672" stroke={c.frost} opacity=".18" />
        <StarsLayer />
        <EclipseLayer />
      </svg>
      <div className="corona" />
      <i className="meteor" />
      <i className="spark" />
    </>
  );
});

export function FloatingCrystals() {
  return (
    <div className="relics">
      <svg className="relic west" viewBox="0 0 90 170">
        <path
          fill="#241733"
          d="M6 80 37 21 55 3 62 48 59 72 46 95 18 153 13 117Z"
        />
        <path fill="#654b89" d="M6 80 37 21 55 3 25 79 18 153 13 117Z" />
        <path fill="#9475b4" d="M55 3 26 85 17 111 25 79Z" />
        <path fill="#453058" d="M25 79 59 72 32 91 18 153Z" />
        <path fill="#b097cf" d="M55 3 62 48 60 41ZM38 105 27 122 19 151Z" />
        <path
          fill="#251836"
          d="M65 120 79 88 82 96 77 113ZM7 46 18 25 16 38ZM29 164 33 151 35 154Z"
        />
      </svg>
      <svg className="relic east" viewBox="0 0 70 170">
        <path fill="#261b39" d="M12 52 16 4 45 39 61 96 44 156 36 102Z" />
        <path fill="#74548e" d="M12 52 16 4 28 57 42 110Z" />
        <path fill="#a481ba" d="M16 4 45 39 54 75 37 36Z" />
        <path fill="#473458" d="M16 4 31 25 45 88 28 57ZM44 156 46 94 61 96Z" />
        <path
          fill="#372647"
          d="M0 114 4 79 11 109 10 119ZM53 11 69 44 60 39Z"
        />
      </svg>
    </div>
  );
}
