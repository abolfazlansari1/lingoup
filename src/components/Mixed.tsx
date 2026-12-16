import { Fragment } from 'react'

// Latin runs (optionally containing internal spaces and trailing punctuation), e.g. "It is not cold."
const LATIN_RUN = /([A-Za-z][A-Za-z0-9'’\-]*(?:[ ,;:]+[A-Za-z0-9'’\-]+)*[.!?]?)/g

/**
 * Renders a Persian sentence that embeds English words or sentences.
 * Latin runs are isolated with <bdi dir="ltr"> so the bidi algorithm keeps
 * their punctuation (and the sentence order) correct inside RTL paragraphs.
 */
export function Mixed({ text }: { text: string }) {
  const parts = text.split(LATIN_RUN)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <bdi key={i} dir="ltr" className="ltr">{part}</bdi>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}
