// Web Animations takes milliseconds. Minification can rewrite a CSS token from 450ms to .45s.
export function milliseconds(time: string, fallback = 0): number {
  const value = time.trim()
  const amount = Number.parseFloat(value)
  if (!Number.isFinite(amount) || amount < 0) return fallback
  if (value.endsWith("ms")) return amount
  return value.endsWith("s") ? amount * 1000 : fallback
}
