/** Splits by visible character, so scripts such as Bangla never break mid-letter. */
export function toCharacters(text: string) {
  return Array.from(new Intl.Segmenter().segment(text), ({ segment }) => segment)
}
