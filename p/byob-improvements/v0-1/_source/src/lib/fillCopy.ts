/** Puts numbers into a copy line's `{name}` gaps, so a line stays one plain string in copy.ts. */
export function fillCopy(line: string, values: Record<string, number>): string {
  return line.replace(/\{(\w+)\}/g, (gap, name: string) => (name in values ? String(values[name]) : gap));
}
