import { useId } from "react";
export function Mark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 1 31 16 16 31 1 16Z" fill="#211631" stroke="#a88bd9" />
      <path
        d="M9 23V9h8l4 4-4 4H9m5 0 7 6"
        fill="none"
        stroke="#f4efff"
        strokeWidth="2"
      />
      <path d="M25 12v2m0 4v2" stroke="#c3a6ff" strokeWidth="2.5" />
    </svg>
  );
}
export function Orbit() {
  const id = useId();
  return (
    <svg className="orbit" viewBox="0 0 520 520" aria-hidden="true">
      <defs>
        <radialGradient id={id + "glow"}>
          <stop stopColor="#b782ff" stopOpacity=".22" />
          <stop offset="1" stopColor="#b782ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="260" cy="260" r="250" fill={`url(#${id}glow)`} />
      <g fill="none" stroke="#b99aff">
        <circle
          cx="260"
          cy="260"
          r="225"
          strokeDasharray="2 10"
          opacity=".45"
        />
        <circle cx="260" cy="260" r="203" opacity=".28" />
        <circle cx="260" cy="260" r="176" opacity=".2" />
        <path d="M260 15 505 260 260 505 15 260Z" opacity=".25" />
        <path d="M260 0v55m0 410v55M0 260h55m410 0h55" opacity=".4" />
        <path
          d="M84 84l35 35m282 282 35 35M84 436l35-35M401 119l35-35"
          opacity=".5"
        />
      </g>
      <g fill="#d5bdff">
        <circle cx="260" cy="35" r="3" />
        <circle cx="35" cy="260" r="3" />
        <circle cx="485" cy="260" r="3" />
        <circle cx="260" cy="485" r="3" />
      </g>
    </svg>
  );
}
export function AvatarArtwork() {
  const id = useId();
  return (
    <svg viewBox="0 0 300 168" aria-hidden="true">
      <defs>
        <linearGradient id={id + "cloak"} x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#a789d4" />
          <stop offset=".55" stopColor="#51406f" />
          <stop offset="1" stopColor="#21182f" />
        </linearGradient>
        <radialGradient id={id + "aura"}>
          <stop stopColor="#c09bff" stopOpacity=".34" />
          <stop offset="1" stopColor="#c09bff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="83" r="80" fill={`url(#${id}aura)`} />
      <g fill="none" stroke="#ac8de3" opacity=".35">
        <circle cx="150" cy="83" r="64" />
        <circle cx="150" cy="83" r="72" strokeDasharray="2 5" />
        <path d="M150 6 228 83 150 161 72 83Z" />
      </g>
      <path
        d="M89 164 101 128 115 106 124 98 118 75 119 48 134 26 150 20 170 29 183 49 181 76 174 99 185 108 200 129 211 164Z"
        fill={`url(#${id}cloak)`}
        stroke="#c7a8f3"
        strokeWidth="1.2"
      />
      <path
        d="M120 59 133 42 150 34 167 43 181 59 174 87 150 103 126 86Z"
        fill="#1b142b"
        stroke="#9874ce"
      />
      <path
        d="M120 60 136 49 150 52 165 49 180 60 171 72 150 66 129 72Z"
        fill="#342347"
      />
      <path
        d="m133 71 11 2m12 0 11-2"
        stroke="#e9d8ff"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M124 98 150 121 175 98 183 113 165 164H135L116 113Z"
        fill="#21172e"
        stroke="#b79bdc"
      />
      <path d="m150 119 12 13-12 13-12-13Z" fill="#b99aff" />
      <path
        d="M103 128 122 137m75-9-19 9M92 159l24-12m92 12-24-12"
        stroke="#bd9bf2"
        opacity=".65"
      />
      <g fill="#d8c0ff">
        <path d="M71 30h2v12h-2zM66 35h12v2H66zM225 99h2v10h-2zM221 103h10v2h-10z" />
        <circle cx="92" cy="86" r="1.6" />
        <circle cx="210" cy="38" r="1.8" />
      </g>
    </svg>
  );
}
