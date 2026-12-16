import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { Button, Card, ProgressBar } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { Mixed } from '@/components/Mixed'
import { cn, faNum } from '@/utils/format'
import type { QuizQ } from '@/types'

export function QuizRunner({ questions, label, onScore }: { questions: QuizQ[]; label: string; onScore?: (pct: number) => void }) {
  const [i, setI] = useState(0)
  const [sel, setSel] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const q = questions[i]

  const next = () => {
    if (i + 1 >= questions.length) { onScore?.(Math.round((score / questions.length) * 100)); setDone(true); return }
    setI(i + 1); setSel(null); setChecked(false)
  }
  const restart = () => { setI(0); setSel(null); setChecked(false); setScore(0); setDone(false) }

  if (done) {
    const pct = Math.round((score / questions.length) * 100)
    return (
      <Card className="flex flex-col items-center gap-3 py-8 text-center">
        <Mascot size={110} mood={pct >= 75 ? 'cheer' : 'think'} />
        <p className="text-xl font-black">{faNum(score)} از {faNum(questions.length)} درست</p>
        <p className="text-sm text-muted">{pct >= 75 ? 'عالی بود! 🌟' : 'یک بار دیگر مرور کن و دوباره امتحان کن.'}</p>
        <Button onClick={restart}>تلاش دوباره</Button>
      </Card>
    )
  }
  return (
    <div className="space-y-4">
      <div>
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold text-muted">
          <span>{label}</span>
          <span className="num">سؤال {faNum(i + 1)} از {faNum(questions.length)}</span>
        </div>
        <ProgressBar value={i} max={questions.length} className="h-2" showGlow={false} />
      </div>
      <Card className="space-y-1 border-line/70">
        <p className="ltr text-xl font-black leading-8">{q.q}</p>
        {q.qFa && <p className="text-sm text-muted">{q.qFa}</p>}
      </Card>
      <div className="space-y-2.5">
        {q.options.map((o, idx) => {
          const right = checked && idx === q.answer
          const wrong = checked && sel === idx && idx !== q.answer
          return (
            <button key={o} disabled={checked} aria-pressed={sel === idx} onClick={() => setSel(idx)}
              className={cn('press flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left font-bold transition active:shadow-none',
                right ? 'border-win bg-win-soft text-win-dark shadow-[0_4px_0_#0D8349] dark:text-[#8CF0BC]'
                  : wrong ? 'border-coral bg-coral-soft text-coral-dark shadow-[0_4px_0_#B82545] dark:text-[#FF9BAE]'
                    : sel === idx ? 'border-brand bg-brand-soft shadow-[0_4px_0_rgba(109,74,255,0.45)]'
                      : 'border-line bg-surface shadow-[0_4px_0_rgb(var(--line))]')}>
              <span className="ltr">{o}</span>
              {right && <Check size={18} className="shrink-0" />}
              {wrong && <X size={18} className="shrink-0" />}
            </button>
          )
        })}
      </div>
      {checked && <p className="fa-prose rounded-2xl bg-surface2 p-3 text-sm leading-7"><Mixed text={q.explain} /></p>}
      {!checked
        ? <Button full size="lg" disabled={sel === null} onClick={() => { setChecked(true); if (sel === q.answer) setScore((s) => s + 1) }}>بررسی</Button>
        : <Button full size="lg" variant={sel === q.answer ? 'success' : 'danger'} onClick={next}>{i + 1 >= questions.length ? 'پایان' : 'ادامه'}</Button>}
    </div>
  )
}
