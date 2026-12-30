/** Deterministic pseudo-random numbers in [0, 1), so decorations stay put between renders. */
export function seeded(index: number, salt = 0) {
  const x = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453
  return x - Math.floor(x)
}
