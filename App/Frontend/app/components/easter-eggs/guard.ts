// Easter eggs only play when they can't get in anyone's way.
type GuardElement = { closest(selector: string): unknown; isContentEditable?: boolean } | null;
type GuardDocument = {
  activeElement: GuardElement;
  defaultView: { matchMedia(query: string): { matches: boolean } } | null;
};

/** False while focus is in a form, field or embedded form, or when the visitor prefers reduced motion. */
export function isSafeToPlay(doc: GuardDocument): boolean {
  if (doc.defaultView?.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const active = doc.activeElement;
  if (!active) return true;
  if (active.isContentEditable) return false;
  return !active.closest("form, input, textarea, select, iframe");
}
