export const palette = {
  night: "#080715",
  haze: "#29203f",
  twilight: "#55406f",
  horizon: "#af89c5",
  dusk: "#4d3868",
  frost: "#e3cff9",
  rock: "#100d20",
  shadow: "#090815",
  glow: "#c49fef",
};
export const settings = {
  orbit: 125,
  mist: 27,
  wind: 5.8,
  breath: 9,
  drift: 12,
  // Values use percentages of the layer height for scroll, pixels for pointer.
  depth: {
    distant: 5,
    foreground: -22,
    framing: -8,
    crystals: 7,
    ruins: 10,
    traveler: 4,
  },
  profiles: {
    full: { particles: 4, pointer: true },
    compact: { particles: 2, pointer: false },
    wide: { particles: 3, pointer: false },
  },
};
export function quality() {
  if (matchMedia("(max-width: 760px), (pointer:coarse)").matches)
    return "compact";
  if (innerWidth > 2200) return "wide";
  return "full";
}
