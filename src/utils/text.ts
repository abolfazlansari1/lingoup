/** Splits text into sentences on newlines and after sentence-ending punctuation followed by whitespace. */
export function splitSentences(text: string): string[] {
  return text
    .replace(/\r/g, '')
    .split(/\n+/)
    .flatMap((line) => line.split(/(?<=[.!?؟…])\s+/))
    .map((s) => s.trim())
    .filter(Boolean)
}
