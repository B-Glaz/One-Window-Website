/**
 * Radius for an element nested inside a rounded parent, so both corners share one centre.
 * outer: parent radius · border + padding: gap between edges · own: the element's own radius.
 * Rules: small gap → outer − gap; medium gap → never below outer / 2; gap ≥ outer → own radius.
 */
export function innerRadius(outer: number, border = 0, padding = 0, own = outer / 2): number {
  const gap = border + padding;
  if (gap >= outer) return own;
  return Math.max(outer - gap, outer / 2);
}
