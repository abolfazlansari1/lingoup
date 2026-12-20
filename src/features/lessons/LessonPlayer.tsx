import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Coins, Heart, X, Zap } from 'lucide-react'
import { Button, Modal, ProgressBar } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { useApp } from '@/store/useApp'
import { cn, faNum, haptic } from '@/utils/format'
import { playSfx } from '@/utils/sfx'
import type { Exercise, Lesson } from '@/types'
import { correctText, evaluate, generateExercises, type Answer } from './generate'
import { BuildSentence, FillBlank, MatchPairs, MultipleChoice, SpeakPractice, TrueFalse, TypePractice } from './Exercises'

type Phase = 'answering' | 'correct' | 'wrong'

const CONFETTI_COLORS = ['#6D4AFF', '#2F7BFF', '#FF9838', '#1FC77A', '#FF5C7A', '#F25BC4', '#18C8BC']
const CONFETTI = Array.from({ length: 28 }, (_, i) => ({ x: (i * 37) % 100, y: (i * 53) % 70, d: (i % 7) * 0.18, r: (i * 47) % 180, color: CONFETTI_COLORS[i % CONFETTI_COLORS.length] }))

export function LessonPlayer({ lesson, onExit }: { lesson: Lesson; onExit: () => void }) {
  const { progress, loseHeart, completeLesson, buyHeart, toast, settings } = useApp()
  const initial = useMemo(() => generateExercises(lesson), [lesson])
  const [queue, setQueue] = useState<Exercise[]>(initial)
  const [idx, setIdx] = useState(0)
  const [answer, setAnswer] = useState<Answer>(null)
  const [phase, setPhase] = useState<Phase>('answering')
  const [mistakes, setMistakes] = useState(0)
  const [firstTryRight, setFirstTryRight] = useState(0)
  const [retried, setRetried] = useState<string[]>([])
  const [confirmExit, setConfirmExit] = useState(false)
  const [failed, setFailed] = useState(false)
  const [result, setResult] = useState<null | { xp: number; gems: number; perfect: boolean; accuracy: number }>(null)
  const startedAt = useRef(Date.now())

  const ex = queue[idx]
  const total = initial.length
  const canCheck = !!ex && phase === 'answering' && (
    ex.type === 'build' ? Array.isArray(answer) && answer.length > 0
    : ex.type === 'match' ? typeof answer === 'object' && answer !== null && !Array.isArray(answer) && 'done' in answer && answer.done
    : ex.type === 'speak' ? typeof answer === 'object' && answer !== null && 'pct' in answer
    : ex.type === 'type' ? typeof answer === 'string' && answer.trim().length > 0
    : answer !== null
  )

  useEffect(() => {
    if (result && settings.sound) playSfx('complete')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result])

  const check = () => {
    if (!ex) return
    const ok = evaluate(ex, answer)
    if (ok) {
      setPhase('correct')
      if (settings.sound) playSfx('correct')
      if (!retried.includes(ex.id)) setFirstTryRight((n) => n + 1)
    } else {
      setPhase('wrong'); setMistakes((m) => m + 1); loseHeart()
      if (settings.sound) playSfx('wrong')
      if (settings.haptics) haptic(40)
      if (!retried.includes(ex.id)) { setRetried((r) => [...r, ex.id]); setQueue((q) => [...q, ex]) }
    }
  }

  const next = () => {
    if (phase === 'wrong' && useApp.getState().progress.hearts <= 0) { setFailed(true); return }
    if (idx + 1 >= queue.length) {
      const perfect = mistakes === 0
      const xp = 10 + firstTryRight + (perfect ? 5 : 0)
      const gems = 5 + (perfect ? 5 : 0)
      const seconds = Math.round((Date.now() - startedAt.current) / 1000)
      completeLesson({ id: lesson.id, xp, gems, perfect, seconds, correct: firstTryRight, total })
      setResult({ xp, gems, perfect, accuracy: Math.round((firstTryRight / total) * 100) })
      return
    }
    setIdx(idx + 1); setAnswer(null); setPhase('answering')
  }

  const restart = () => {
    setQueue(initial); setIdx(0); setAnswer(null); setPhase('answering'); setMistakes(0); setFirstTryRight(0); setRetried([]); setFailed(false)
    startedAt.current = Date.now()
  }

  if (result) return <Complete lesson={lesson} result={result} onDone={onExit} />
  if (failed) {
    return (
      <OutOfHearts gems={progress.gems} onExit={onExit} onBuy={() => {
        if (buyHeart(40)) { toast('یک جان اضافه شد؛ از اول ادامه بده', 'success'); restart() } else toast('جواهر کافی نداری', 'error')
      }} />
    )
  }

  const locked = phase !== 'answering'
  const progressValue = Math.min(firstTryRight + (phase === 'correct' && ex && retried.includes(ex.id) ? 1 : 0), total)
  return (
    <div className="absolute inset-0 z-40 flex flex-col bg-bg">
      <div className="safe-top relative flex items-center gap-3 px-4 pt-4">
        <button aria-label="خروج از درس" onClick={() => setConfirmExit(true)} className="press grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface shadow-soft">
          <X size={20} />
        </button>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center justify-between gap-2 text-[11px] font-bold text-muted">
            <span className="truncate">{lesson.title}</span>
            <span className="num shrink-0">{faNum(Math.min(idx + 1, queue.length))} از {faNum(queue.length)}</span>
          </div>
          <ProgressBar value={progressValue} max={total} tone="win" className="h-3" />
        </div>
        <span className="flex h-10 shrink-0 items-center gap-1 rounded-full bg-coral-soft px-2.5 text-sm font-black text-coral-dark dark:text-[#FF9BAE]">
          <Heart size={18} className="fill-coral text-coral" />{faNum(progress.hearts)}
        </span>
      </div>

      <div className="scroll-y relative flex-1 px-5 py-6">
        <AnimatePresence mode="wait">
          <motion.div key={`${ex.id}-${idx}`} data-ex-id={ex.id} className="mx-auto w-full max-w-lg"
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30, pointerEvents: 'none' }} transition={{ duration: 0.2 }}>
            {ex.type === 'mc' && <MultipleChoice ex={ex} answer={answer} setAnswer={setAnswer} locked={locked} />}
            {ex.type === 'tf' && <TrueFalse ex={ex} answer={answer} setAnswer={setAnswer} locked={locked} />}
            {ex.type === 'fill' && <FillBlank ex={ex} answer={answer} setAnswer={setAnswer} locked={locked} />}
            {ex.type === 'build' && <BuildSentence ex={ex} answer={answer} setAnswer={setAnswer} locked={locked} />}
            {ex.type === 'match' && <MatchPairs ex={ex} answer={answer} setAnswer={setAnswer} locked={locked} />}
            {ex.type === 'speak' && <SpeakPractice ex={ex} answer={answer} setAnswer={setAnswer} locked={locked} />}
            {ex.type === 'type' && <TypePractice ex={ex} answer={answer} setAnswer={setAnswer} locked={locked} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className={cn('safe-bottom relative border-t-2 px-5 pb-4 pt-4 transition-colors', phase === 'correct' ? 'border-win/40 bg-win-soft' : phase === 'wrong' ? 'border-coral/40 bg-coral-soft' : 'border-line bg-surface')}>
        <div className="mx-auto w-full max-w-lg">
          <AnimatePresence initial={false}>
            {phase !== 'answering' && ex && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-3 flex items-start gap-3">
                <span className={cn('grid size-10 shrink-0 place-items-center rounded-2xl text-white shadow-soft', phase === 'correct' ? 'bg-win' : 'bg-coral')}>
                  {phase === 'correct' ? <Check size={20} /> : <X size={20} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={cn('text-base font-black', phase === 'correct' ? 'text-win-dark dark:text-[#8CF0BC]' : 'text-coral-dark dark:text-[#FF9BAE]')}>
                    {phase === 'correct' ? 'آفرین! درسته' : 'جواب درست'}
                  </p>
                  {phase === 'wrong' && ex.type !== 'match' && <p className={cn('mt-0.5 font-black', ex.type !== 'tf' && 'ltr')}>{correctText(ex)}</p>}
                  <p className="mt-1 text-sm leading-7 text-muted">{ex.explain}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {phase === 'answering'
            ? <Button full size="lg" disabled={!canCheck} onClick={check}>بررسی</Button>
            : <Button full size="lg" variant={phase === 'correct' ? 'success' : 'danger'} onClick={next}>ادامه</Button>}
        </div>
      </div>

      <Modal open={confirmExit} onClose={() => setConfirmExit(false)} title="از درس خارج می‌شوی؟">
        <p className="mb-4 text-sm leading-7 text-muted">پیشرفت این درس ذخیره نمی‌شود و باید از اول شروع کنی.</p>
        <div className="flex gap-3">
          <Button full variant="ghost" onClick={() => setConfirmExit(false)}>ادامه درس</Button>
          <Button full variant="danger" onClick={onExit}>خروج</Button>
        </div>
      </Modal>
    </div>
  )
}

function Complete({ lesson, result, onDone }: { lesson: Lesson; result: { xp: number; gems: number; perfect: boolean; accuracy: number }; onDone: () => void }) {
  return (
    <div className="app-bg safe-top absolute inset-0 z-40 flex flex-col items-center justify-center gap-4 overflow-hidden p-6 text-center">
      <div className="pointer-events-none absolute inset-0">
        {CONFETTI.map((c, i) => (
          <span key={i} className="absolute size-2.5 animate-float rounded-sm opacity-80"
            style={{ left: `${c.x}%`, top: `${c.y}%`, background: c.color, animationDelay: `${c.d}s`, transform: `rotate(${c.r}deg)` }} />
        ))}
      </div>
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 16 }} className="relative">
        <span className="absolute inset-0 -z-10 scale-125 rounded-full bg-gradient-to-br from-sun/40 to-berry/30 blur-2xl" />
        <Mascot size={150} mood="cheer" />
      </motion.div>
      <h1 className="text-3xl font-black">{result.perfect ? 'درس بی‌نقص!' : 'درس تمام شد!'}</h1>
      <p className="text-muted">{lesson.title}</p>
      <div className="grid w-full max-w-xs grid-cols-3 gap-2.5">
        <Result icon={<Zap size={20} className="text-sun" />} tone="bg-sun-soft" value={`+${faNum(result.xp)}`} label="امتیاز" />
        <Result icon={<Coins size={20} className="text-electric" />} tone="bg-electric-soft" value={`+${faNum(result.gems)}`} label="جواهر" />
        <Result icon={<Check size={20} className="text-win" />} tone="bg-win-soft" value={`${faNum(result.accuracy)}٪`} label="دقت" />
      </div>
      {result.perfect && (
        <p className="rounded-full bg-sun-soft px-4 py-1.5 text-xs font-extrabold text-sun-dark dark:text-[#FFC078]">🎉 جایزه بی‌نقصی: +۵ امتیاز و +۵ جواهر</p>
      )}
      <Button size="lg" className="w-full max-w-xs" onClick={onDone}>ادامه</Button>
    </div>
  )
}

function Result({ icon, tone, value, label }: { icon: React.ReactNode; tone: string; value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-3 shadow-soft">
      <span className={cn('mx-auto mb-1.5 grid size-9 place-items-center rounded-xl', tone)}>{icon}</span>
      <p className="num font-black">{value}</p>
      <p className="text-[11px] font-bold text-muted">{label}</p>
    </div>
  )
}

function OutOfHearts({ onExit, onBuy, gems }: { onExit: () => void; onBuy: () => void; gems: number }) {
  return (
    <div className="app-bg safe-top absolute inset-0 z-40 flex flex-col items-center justify-center gap-4 p-6 text-center">
      <Mascot size={130} mood="sad" />
      <h1 className="text-2xl font-black">جان‌هایت تمام شد</h1>
      <p className="max-w-xs leading-8 text-muted">هر ۲۰ دقیقه یک جان برمی‌گردد. می‌توانی صبر کنی یا با جواهر جانت را پر کنی؛ درس از اول شروع می‌شود.</p>
      <div className="flex w-full max-w-xs flex-col gap-2.5">
        <Button variant="accent" icon={<Coins size={18} />} disabled={gems < 40} onClick={onBuy}>پر کردن جان با ۴۰ جواهر</Button>
        <Button variant="ghost" onClick={onExit}>بازگشت به مسیر</Button>
      </div>
    </div>
  )
}
