export const ease = [0.22, 1, 0.36, 1] as const;
export const viewport = { once: true, amount: 0.14 };
export const entrance = (delay = 0, duration = 0.58) => ({
  delay,
  duration,
  ease,
});
