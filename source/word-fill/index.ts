/**
 * Puts values into a text's places, written `{name}`; a place without a value stays as it is.
 *
 * @example
 * fillWords("Week {week} of {total}", { week: 3, total: 12 }); // "Week 3 of 12"
 */
export function fillWords(text: string, values: Readonly<Record<string, string | number>>): string {
  return text.replace(/\{(\w+)\}/g, (place, name: string) => (name in values ? String(values[name]) : place));
}
