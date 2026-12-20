import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, Keyboard, Mic, Snail, Volume2, X } from 'lucide-react'
import { cn } from '@/utils/format'
import { audioAvailable, compareSpeech, recognitionSupported, speak, startRecognition } from '@/utils/speech'
import type { Exercise } from '@/types'
import type { Answer } from './generate'

interface Props<T extends Exercise> { ex: T; answer: Answer; setAnswer: (a: Answer) => void; locked: boolean }

export function AudioButtons({ text, auto }: { text: string; auto?: boolean }) {
  useEffect(() => { if (auto) speak(text) }, [text, auto])
  if (!audioAvailable()) return <p className="text-xs font-bold text-coral">پخش صدا روی این دستگاه ممکن نیست.</p>
  return (
    <div className="flex items-center gap-2.5">
      <button aria-label="پخش صدا" onClick={() => speak(text)}
        className="press grid size-16 place-items-center rounded-[1.4rem] bg-gradient-to-b from-[#4A90FF] to-[#2468F0] text-white shadow-[0_5px_0_#1748B8] active:shadow-none">
        <Volume2 size={26} />
      </button>
      <button aria-label="پخش آهسته" onClick={() => speak(text, true)}
        className="press grid size-12 place-items-center rounded-2xl border-2 border-line bg-surface text-electric shadow-[0_4px_0_rgb(var(--line))] active:shadow-none">
        <Snail size={20} />
      </button>
    </div>
  )
}

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div>
      <span className="text-[11px] font-extrabold tracking-wide text-brand">{kicker}</span>
      <h2 className="mt-0.5 text-xl font-black leading-8">{title}</h2>
    </div>
  )
}

type OptionState = 'idle' | 'selected' | 'right' | 'wrong'

function optionClass(state: OptionState) {
  switch (state) {
    case 'right': return 'border-win bg-win-soft text-win-dark dark:text-[#8CF0BC] shadow-[0_4px_0_#0D8349]'
    case 'wrong': return 'border-coral bg-coral-soft text-coral-dark dark:text-[#FF9BAE] shadow-[0_4px_0_#B82545]'
    case 'selected': return 'border-brand bg-brand-soft shadow-[0_4px_0_rgba(109,74,255,0.45)]'
    default: return 'border-line bg-surface shadow-[0_4px_0_rgb(var(--line))]'
  }
}

function stateOf(selected: boolean, locked: boolean, isAnswer: boolean): OptionState {
  if (locked && isAnswer) return 'right'
  if (locked && selected) return 'wrong'
  return selected ? 'selected' : 'idle'
}

export function MultipleChoice({ ex, answer, setAnswer, locked }: Props<Extract<Exercise, { type: 'mc' }>>) {
  const title = ex.hidePrompt ? ex.prompt : ex.promptLtr ? 'این کلمه چه معنی دارد؟' : 'معادل انگلیسی کدام است؟'
  return (
    <div className="space-y-5">
      <Heading kicker={ex.hidePrompt ? 'تمرین شنیداری' : 'واژه و معنی'} title={title} />
      <div className="flex flex-wrap items-center gap-3">
        {ex.audio && <AudioButtons text={ex.audio} auto />}
        {!ex.hidePrompt && (
          <span className={cn('rounded-2xl border border-line/70 bg-surface px-4 py-3 text-2xl font-black shadow-soft', ex.promptLtr && 'ltr')}>{ex.prompt}</span>
        )}
      </div>
      <div className="space-y-2.5">
        {ex.options.map((o, i) => {
          const st = stateOf(answer === i, locked, i === ex.answer)
          return (
            <button key={o} disabled={locked} aria-pressed={answer === i} onClick={() => setAnswer(i)}
              className={cn('press flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-start font-bold transition active:shadow-none', optionClass(st), ex.optionsLtr && 'ltr')}>
              <span>{o}</span>
              {st === 'right' && <Check size={18} className="shrink-0" />}
              {st === 'wrong' && <X size={18} className="shrink-0" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function TrueFalse({ ex, answer, setAnswer, locked }: Props<Extract<Exercise, { type: 'tf' }>>) {
  return (
    <div className="space-y-5">
      <Heading kicker="درک معنی" title="این ترجمه درست است؟" />
      <div className="space-y-3 rounded-[1.6rem] border border-line/70 bg-surface p-4 shadow-soft">
        <AudioButtons text={ex.en} />
        <p className="ltr text-xl font-black leading-8">{ex.en}</p>
        <p className="border-t border-dashed border-line pt-3 font-bold text-muted">{ex.fa}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {([[true, 'درست'], [false, 'نادرست']] as const).map(([v, l]) => {
          const st = stateOf(answer === v, locked, ex.isTrue === v)
          return (
            <button key={l} disabled={locked} onClick={() => setAnswer(v)}
              className={cn('press flex min-h-16 items-center justify-center gap-2 rounded-2xl border-2 text-base font-extrabold transition active:shadow-none', optionClass(st))}>
              {v ? <Check size={20} /> : <X size={20} />}{l}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function FillBlank({ ex, answer, setAnswer, locked }: Props<Extract<Exercise, { type: 'fill' }>>) {
  const chosen = typeof answer === 'number' ? ex.options[answer] : null
  return (
    <div className="space-y-5">
      <Heading kicker="جای خالی" title="جای خالی را پر کن" />
      <p className="rounded-2xl bg-surface2/70 px-4 py-3 text-sm font-bold text-muted">{ex.fa}</p>
      <p className="ltr flex flex-wrap items-center gap-2 text-xl font-black" dir="ltr">
        <span>{ex.before}</span>
        <span className={cn('inline-block min-w-24 rounded-xl border-b-4 px-3 py-1 text-center transition', chosen ? 'border-brand bg-brand-soft text-brand-dark dark:text-brand-glow' : 'border-line bg-surface2')}>{chosen ?? '\u00A0'}</span>
        <span>{ex.after}</span>
      </p>
      <div className="ltr flex flex-wrap gap-2.5" dir="ltr">
        {ex.options.map((o, i) => {
          const st = stateOf(answer === i, locked, i === ex.answer)
          return (
            <button key={o} disabled={locked} aria-pressed={answer === i} onClick={() => setAnswer(i)}
              className={cn('press min-h-12 rounded-2xl border-2 px-5 font-bold transition active:shadow-none', optionClass(st))}>{o}</button>
          )
        })}
      </div>
    </div>
  )
}

export function BuildSentence({ ex, answer, setAnswer, locked }: Props<Extract<Exercise, { type: 'build' }>>) {
  const chosen = Array.isArray(answer) ? answer : []
  const remaining = ex.words.map((_, i) => i).filter((i) => !chosen.includes(i))
  return (
    <div className="space-y-5">
      <Heading kicker="جمله‌سازی" title="این جمله را به انگلیسی بساز" />
      <p className="rounded-2xl border border-line/70 bg-surface px-4 py-3.5 font-bold leading-8 shadow-soft">{ex.fa}</p>
      <div dir="ltr" className="ltr flex min-h-24 flex-wrap content-start gap-2 rounded-[1.4rem] border-2 border-dashed border-brand/40 bg-brand-soft/40 p-3">
        {chosen.map((i) => (
          <button key={i} disabled={locked} onClick={() => setAnswer(chosen.filter((x) => x !== i))}
            className="press min-h-11 rounded-xl border-2 border-brand/40 bg-surface px-3 font-bold text-brand-dark shadow-[0_3px_0_rgba(109,74,255,0.35)] active:shadow-none dark:text-brand-glow">{ex.words[i]}</button>
        ))}
        {chosen.length === 0 && <span className="self-center text-xs font-bold text-muted">کلمه‌ها را به ترتیب بچین…</span>}
      </div>
      <div dir="ltr" className="ltr flex flex-wrap gap-2">
        {remaining.map((i) => (
          <button key={i} disabled={locked} onClick={() => setAnswer([...chosen, i])}
            className="press min-h-11 rounded-xl border-2 border-line bg-surface px-3 font-bold shadow-[0_3px_0_rgb(var(--line))] active:shadow-none">{ex.words[i]}</button>
        ))}
      </div>
    </div>
  )
}

export function MatchPairs({ ex, answer, setAnswer, locked }: Props<Extract<Exercise, { type: 'match' }>>) {
  const faOrder = useMemo(() => ex.pairs.map((_, i) => i).sort(() => Math.random() - 0.5), [ex])
  const [left, setLeft] = useState<number | null>(null)
  const [done, setDone] = useState<number[]>([])
  const [errors, setErrors] = useState(0)
  const [wrong, setWrong] = useState<number | null>(null)
  void answer

  const pickFa = (fi: number) => {
    if (left === null || locked) return
    if (fi === left) {
      const nd = [...done, fi]
      setDone(nd); setLeft(null)
      setAnswer({ done: nd.length === ex.pairs.length, errors })
    } else {
      const ne = errors + 1
      setErrors(ne); setWrong(fi); setLeft(null)
      setTimeout(() => setWrong(null), 500)
      setAnswer({ done: done.length === ex.pairs.length, errors: ne })
    }
  }
  return (
    <div className="space-y-5">
      <Heading kicker="تطبیق" title="جفت‌ها را پیدا کن" />
      <p className="text-xs font-bold text-muted">روی کلمه انگلیسی بزن، بعد معنی فارسی‌اش را انتخاب کن.</p>
      <div className="grid grid-cols-2 gap-3">
        <div dir="ltr" className="ltr space-y-2.5">
          {ex.pairs.map((p, i) => (
            <button key={p[0]} disabled={done.includes(i) || locked} onClick={() => setLeft(i)}
              className={cn('press min-h-14 w-full rounded-2xl border-2 px-2 font-bold transition active:shadow-none',
                done.includes(i) ? 'border-win bg-win-soft text-win-dark shadow-[0_3px_0_#0D8349] opacity-70' : left === i ? 'border-brand bg-brand-soft shadow-[0_4px_0_rgba(109,74,255,0.45)]' : 'border-line bg-surface shadow-[0_4px_0_rgb(var(--line))]')}>{p[0]}</button>
          ))}
        </div>
        <div className="space-y-2.5">
          {faOrder.map((i) => (
            <button key={ex.pairs[i][1]} disabled={done.includes(i) || locked} onClick={() => pickFa(i)}
              className={cn('press min-h-14 w-full rounded-2xl border-2 px-2 text-sm font-bold transition active:shadow-none',
                done.includes(i) ? 'border-win bg-win-soft text-win-dark shadow-[0_3px_0_#0D8349] opacity-70' : wrong === i ? 'border-coral bg-coral-soft text-coral-dark shadow-[0_3px_0_#B82545]' : 'border-line bg-surface shadow-[0_4px_0_rgb(var(--line))]')}>{ex.pairs[i][1]}</button>
          ))}
        </div>
      </div>
      {errors > 0 && <p className="text-sm font-bold text-coral">اشتباه‌ها: {errors}</p>}
    </div>
  )
}

/** Say the sentence out loud (or type it when no microphone is available). */
export function SpeakPractice({ ex, answer, setAnswer, locked }: Props<Extract<Exercise, { type: 'speak' }>>) {
  const [listening, setListening] = useState(false)
  const [typed, setTyped] = useState('')
  const [heard, setHeard] = useState('')
  const [note, setNote] = useState('')
  const stopRef = useRef<(() => void) | null>(null)
  const scored = (text: string) => {
    if (!text.trim()) return
    setHeard(text)
    setAnswer({ transcript: text, pct: compareSpeech(ex.en, text).pct })
  }
  const listen = () => {
    if (locked) return
    setNote(''); setListening(true)
    const stop = startRecognition(
      (text) => { scored(text); setListening(false) },
      (code) => {
        setListening(false)
        setNote(code === 'not-allowed' ? 'میکروفون اجازه ندارد؛ همان جمله را تایپ کن.' : 'تشخیص صدا کار نکرد؛ جمله را تایپ کن.')
      },
      () => setListening(false),
    )
    if (stop) stopRef.current = stop
    else { setListening(false); setNote('این دستگاه تشخیص صدا ندارد؛ جمله را تایپ کن.') }
  }
  useEffect(() => () => stopRef.current?.(), [])
  const pct = answer && typeof answer === 'object' && 'pct' in answer ? answer.pct : null
  const words = heard ? compareSpeech(ex.en, heard).words : null
  return (
    <div className="space-y-5">
      <Heading kicker="گفتار" title="این جمله را بلند بگو" />
      <p className="rounded-2xl border border-line/70 bg-surface p-4 font-bold leading-8">{ex.fa}</p>
      <div className="rounded-[1.6rem] border-2 border-brand/30 bg-brand-soft/40 p-4">
        <div dir="ltr" className="ltr text-center text-xl font-black leading-9">
          {words ? words.map((w, i) => <span key={i} className={cn('mx-0.5', w.ok ? 'text-win-dark dark:text-[#8CF0BC]' : 'text-coral-dark dark:text-[#FF9BAE]')}>{w.w}</span>) : ex.en}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
          <AudioButtons text={ex.en} />
          <button aria-label="شروع ضبط صدا" disabled={locked || listening || !recognitionSupported()} onClick={listen}
            className={cn('press grid size-16 place-items-center rounded-[1.4rem] text-white shadow-[0_5px_0_#B82545] active:shadow-none disabled:opacity-40',
              listening ? 'animate-pulse bg-coral' : 'bg-gradient-to-b from-[#FF7A93] to-[#E83257]')}>
            <Mic size={26} />
          </button>
        </div>
        {pct !== null && <p className="mt-3 text-center text-sm font-extrabold">تشابه: <span className="num">{pct}٪</span> {pct >= 70 ? '· عالی!' : '· یک بار دیگر امتحان کن'}</p>}
        {note && <p className="mt-2 text-center text-xs font-bold text-coral">{note}</p>}
      </div>
      <div className="space-y-2">
        <p className="flex items-center gap-1.5 text-xs font-bold text-muted"><Keyboard size={14} /> یا خودت تایپ کن:</p>
        <input dir="ltr" value={typed} disabled={locked} onChange={(e) => { setTyped(e.target.value); scored(e.target.value) }}
          placeholder="Type the sentence" autoComplete="off" autoCapitalize="off" spellCheck={false}
          className="ltr w-full rounded-2xl border-2 border-line bg-surface px-4 py-3 text-lg font-bold outline-none transition focus:border-brand" />
      </div>
    </div>
  )
}

/** Produce the English sentence from its Persian meaning by typing it. */
export function TypePractice({ ex, answer, setAnswer, locked }: Props<Extract<Exercise, { type: 'type' }>>) {
  const value = typeof answer === 'string' ? answer : ''
  return (
    <div className="space-y-5">
      <Heading kicker="نوشتن" title="جمله انگلیسی را بنویس" />
      <p className="rounded-2xl border border-line/70 bg-surface p-4 font-bold leading-8">{ex.fa}</p>
      <AudioButtons text={ex.answer} />
      <div className="relative">
        <input dir="ltr" value={value} disabled={locked} onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type your answer" autoComplete="off" autoCapitalize="off" spellCheck={false}
          className="ltr w-full rounded-2xl border-2 border-line bg-surface px-4 py-4 pe-12 text-lg font-bold outline-none transition focus:border-brand" />
        <span className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-xs font-bold text-muted">↵</span>
      </div>
      <p className="text-xs font-bold text-muted">بزرگی و کوچکی حروف و علامت آخر جمله مهم نیست.</p>
    </div>
  )
}
