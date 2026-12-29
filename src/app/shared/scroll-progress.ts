/**
 * How far a tall section with a sticky child has been scrolled through, from 0 to 1.
 * `top` is the section's top edge relative to the viewport.
 */
export function scrollProgress(top: number, height: number, viewport: number): number {
  const distance = height - viewport;
  if (distance <= 0) return 1;
  return Math.min(1, Math.max(0, -top / distance));
}
