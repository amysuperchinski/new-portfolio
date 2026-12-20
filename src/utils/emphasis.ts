/** Splits text into plain and emphasised parts, for any of the given phrases. */
export function splitEmphasis(text: string, phrases: string[]): { text: string; em: boolean }[] {
  const found = phrases.filter((p) => text.includes(p));
  if (!found.length) return [{ text, em: false }];
  const esc = found.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return text.split(new RegExp(`(${esc.join('|')})`)).filter(Boolean).map((t) => ({ text: t, em: found.includes(t) }));
}
