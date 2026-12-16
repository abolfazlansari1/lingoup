import { Fragment } from 'react'

// Latin runs, including short words and sentences with internal spaces/punctuation.
const LATIN_RUN = /([A-Za-z][A-Za-z0-9'’\-/()]*(?:[ ,;:.!?]+[A-Za-z0-9'’\-/()]+)*[.!?]?)/g
const FA = /[\u0600-\u06FF]/

/**
 * Renders Persian text that embeds English words or sentences.
 *
 * Two problems are handled here, once for the whole app:
 *  1. Bidi isolation — each Latin run gets <bdi dir="ltr"> so its period/question
 *     mark stays at the right end instead of jumping to the other side of the line.
 *  2. Visual spacing — Persian and Latin scripts are separated with a thin space
 *     when they touch, and a Persian comma directly after a Latin word becomes a
 *     normal "," so phrases such as `however، therefore` no longer look glued.
 *
 * Source strings in src/data keep their authored form, so pre-rendered audio
 * keys continue to match. Only the display is normalised.
 */
export function Mixed({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split('\n').map((line, li, arr) => (
        <Fragment key={li}>
          <MixedLine text={line} />
          {li < arr.length - 1 && <br />}
        </Fragment>
      ))}
    </span>
  )
}

function MixedLine({ text }: { text: string }) {
  // A Persian comma used as an English list separator looks like a glued word; use ", " there.
  const clean = text
    .replace(/([A-Za-z0-9])،(?=\s*[A-Za-z0-9])/g, '$1, ')
    .replace(/([A-Za-z0-9])،(?=\s*[\u0600-\u06FF])/g, '$1، ')
  const parts = clean.split(LATIN_RUN)
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>
        const before = parts[i - 1] ?? ''
        const after = parts[i + 1] ?? ''
        const shown = part.replace(/،\s*$/, ',').trimEnd()
        const needBefore = FA.test(before.slice(-1)) && !/[\s،؛:.!?«»()]/.test(before.slice(-1))
        const needAfter = FA.test(after.slice(0, 1)) && !/^[\s،؛:.!?«»()]/.test(after)
        return (
          <Fragment key={i}>
            {needBefore && <span className="fa-latin-gap" aria-hidden="true" />}
            <bdi dir="ltr" className="ltr">{shown}</bdi>
            {needAfter && <span className="fa-latin-gap" aria-hidden="true" />}
          </Fragment>
        )
      })}
    </>
  )
}
