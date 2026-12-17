import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, ChevronLeft, GraduationCap, X } from 'lucide-react'
import { Badge, Button, Modal, ProgressBar, TextField } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { BirdMark } from '@/components/BirdMark'
import { avatarColors, avatarEmojis, dailyOptions, dailyXpTarget, goals, interests, levels, levelLabel } from '@/data/options'
import { placementQuestions, recommendLevel } from '@/data/placement'
import { allLessons } from '@/data/curriculum'
import { grammarTopics } from '@/data/grammar/topics'
import { podcastEpisodes } from '@/data/podcasts/episodes'
import { books } from '@/data/books/library'
import { useApp } from '@/store/useApp'
import { cn, faNum } from '@/utils/format'
import type { CefrLevel, GoalId, InterestId, Profile } from '@/types'

const STEPS = 7
const DAILY_EMOJI: Record<number, string> = { 5: '☕', 10: '🌱', 15: '🔥', 20: '🚀', 30: '🏆' }

export function Onboarding() {
  const complete = useApp((s) => s.completeOnboarding)
  const [step, setStep] = useState(0)
  const [goal, setGoal] = useState<GoalId | null>(null)
  const [level, setLevel] = useState<CefrLevel | null>(null)
  const [daily, setDaily] = useState<Profile['dailyMinutes']>(10)
  const [picked, setPicked] = useState<InterestId[]>([])
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState(0)
  const [placementOpen, setPlacementOpen] = useState(false)

  const next = () => setStep((s) => s + 1)
  const back = () => setStep((s) => Math.max(0, s - 1))
  const toggle = (id: InterestId) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const finish = async () => {
    await complete({ name: name.trim(), avatar, goal: goal ?? 'fluency', level: level ?? 'pre-a1', dailyMinutes: daily, interests: picked, createdAt: new Date().toISOString() })
  }

  // step 6 is the "building your path" screen; it finishes on its own.
  useEffect(() => {
    if (step !== 6) return
    const t = setTimeout(() => { void finish() }, 2000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step])

  const canContinue = [true, !!goal, !!level, true, true, name.trim().length >= 2][step] ?? false

  return (
    <div className="app-bg safe-top relative flex h-full flex-col overflow-hidden">
      <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-brand/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 size-72 rounded-full bg-electric/15 blur-3xl" />

      {step > 0 && step < 6 && (
        <div className="relative z-10 flex items-center gap-3 px-5 pt-4">
          <button aria-label="مرحله قبل" onClick={back} className="press grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface shadow-soft">
            <ArrowRight size={20} />
          </button>
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold text-muted">
              <span>مرحله {faNum(step)} از {faNum(STEPS - 2)}</span>
              <span className="num">{faNum(Math.round((step / (STEPS - 2)) * 100))}٪</span>
            </div>
            <ProgressBar value={step} max={STEPS - 2} className="h-2.5" showGlow={false} />
          </div>
        </div>
      )}

      <div className="scroll-y relative z-10 flex-1 px-5 py-6">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} transition={{ duration: 0.22 }}>
            {step === 0 && (
              <div className="flex min-h-[68vh] flex-col items-center justify-center gap-5 text-center">
                <div className="relative">
                  <div className="absolute inset-0 -z-10 scale-125 rounded-full bg-gradient-to-br from-brand/30 to-electric/20 blur-2xl" />
                  <Mascot size={172} mood="cheer" />
                  <span className="absolute -left-9 top-3 -rotate-[8deg] rounded-2xl border border-line bg-surface px-2.5 py-1.5 text-[11px] font-black shadow-lift">🎧 پادکست</span>
                  <span className="absolute -right-8 top-16 rotate-[7deg] rounded-2xl border border-line bg-surface px-2.5 py-1.5 text-[11px] font-black shadow-lift">📚 کتاب داستان</span>
                  <span className="absolute -bottom-2 -left-7 rotate-[5deg] rounded-2xl border border-line bg-surface px-2.5 py-1.5 text-[11px] font-black shadow-lift">🎙️ دستیار صوتی</span>
                </div>
                <div className="flex items-center gap-2"><BirdMark size={44} /><h1 className="text-4xl font-black leading-tight">لینگو<span className="text-gradient">آپ</span></h1></div>
                <p className="max-w-[19rem] leading-8 text-muted">انگلیسی را قدم‌به‌قدم و با تمرین روزانه یاد بگیر؛ از اولین کلمه تا گفت‌وگوی روان. همه‌چیز روی گوشی خودت ذخیره می‌شود و آفلاین کار می‌کند.</p>
                <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-bold text-muted">
                  <span className="rounded-full bg-surface px-2.5 py-1 shadow-sm">{faNum(allLessons.length)} درس</span>
                  <span className="rounded-full bg-surface px-2.5 py-1 shadow-sm">{faNum(grammarTopics.length)} مبحث گرامر</span>
                  <span className="rounded-full bg-surface px-2.5 py-1 shadow-sm">{faNum(podcastEpisodes.length)} پادکست</span>
                  <span className="rounded-full bg-surface px-2.5 py-1 shadow-sm">{faNum(books.length)} کتاب داستان</span>
                </div>
              </div>
            )}

            {step === 1 && (
              <Pick title="برای چه انگلیسی می‌خوانی؟" sub="هدفت مسیر درس‌ها را شکل می‌دهد.">
                <div className="grid grid-cols-2 gap-2.5">
                  {goals.map((g) => {
                    const active = goal === g.id
                    return (
                      <button key={g.id} aria-pressed={active} onClick={() => setGoal(g.id)}
                        className={cn('relative flex flex-col items-start gap-2 rounded-[1.4rem] border-2 p-3.5 text-start transition active:scale-[0.98]',
                          active ? 'border-brand bg-brand-soft shadow-[0_0_0_4px_rgba(109,74,255,0.12)]' : 'border-line bg-surface hover:border-brand/40')}>
                        <span className={cn('grid size-11 place-items-center rounded-2xl bg-gradient-to-br text-xl text-white shadow-soft', g.tint)}>{g.emoji}</span>
                        <span className="block text-sm font-black">{g.label}</span>
                        <span className="block text-[11px] leading-5 text-muted">{g.hint}</span>
                        {active && <span className="absolute left-3 top-3 grid size-5 place-items-center rounded-full bg-brand text-white"><Check size={12} /></span>}
                      </button>
                    )
                  })}
                </div>
              </Pick>
            )}

            {step === 2 && (
              <Pick title="سطح انگلیسی‌ات چقدر است؟" sub="اگر مطمئن نیستی، پایین‌تر شروع کن یا آزمون تعیین سطح بده؛ هر زمان می‌توانی جلو بروی.">
                {levels.map((l) => {
                  const active = level === l.id
                  return (
                    <button key={l.id} aria-pressed={active} onClick={() => setLevel(l.id)}
                      className={cn('flex min-h-16 w-full items-center gap-3 rounded-2xl border-2 p-3 text-start transition',
                        active ? 'border-brand bg-brand-soft' : 'border-line bg-surface hover:border-brand/40')}>
                      <span className="grid h-11 w-14 shrink-0 place-items-center rounded-xl text-sm font-black text-white shadow-soft" style={{ background: l.color }}>{l.id === 'pre-a1' ? 'A0' : l.id.toUpperCase()}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="block font-extrabold">{l.label}</span>
                          <span className="rounded-full bg-surface2 px-2 py-0.5 text-[10px] font-bold text-muted">{l.badge}</span>
                        </span>
                        <span className="mt-0.5 block text-xs leading-5 text-muted">{l.hint}</span>
                      </span>
                      <span className={cn('grid size-6 shrink-0 place-items-center rounded-full border-2', active ? 'border-brand bg-brand text-white' : 'border-line')}>{active && <Check size={13} />}</span>
                    </button>
                  )
                })}
                <button onClick={() => setPlacementOpen(true)} className="mesh-hero relative flex w-full items-center gap-3 overflow-hidden rounded-[1.4rem] p-3.5 text-start text-white shadow-lift">
                  <div className="dots absolute inset-0 opacity-20" />
                  <span className="relative grid size-11 shrink-0 place-items-center rounded-2xl bg-white/15"><GraduationCap size={22} /></span>
                  <span className="relative min-w-0 flex-1">
                    <span className="block text-sm font-black">مطمئن نیستی؟ آزمون تعیین سطح بده</span>
                    <span className="mt-0.5 block text-[11px] leading-5 text-white/75">{faNum(placementQuestions.length)} سؤال کوتاه، حدود ۲ دقیقه؛ سطح مناسب را به تو پیشنهاد می‌دهیم.</span>
                  </span>
                  <ChevronLeft size={18} className="relative shrink-0 text-white/70" />
                </button>
              </Pick>
            )}

            {step === 3 && (
              <Pick title="روزی چقدر وقت داری؟" sub="کم ولی هر روز، بهتر از زیاد و گاهی است.">
                {dailyOptions.map((m) => {
                  const active = daily === m
                  return (
                    <button key={m} aria-pressed={active} onClick={() => setDaily(m)}
                      className={cn('flex min-h-16 w-full items-center gap-3 rounded-2xl border-2 p-3 text-start transition',
                        active ? 'border-brand bg-brand-soft' : 'border-line bg-surface hover:border-brand/40')}>
                      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-surface2 text-xl">{DAILY_EMOJI[m]}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-extrabold">{faNum(m)} دقیقه</span>
                        <span className="block text-xs text-muted">{m <= 10 ? 'آرام و پیوسته' : m <= 20 ? 'جدی و منظم' : 'فشرده و سریع'} · هدف روزانه {faNum(dailyXpTarget[m])} امتیاز</span>
                      </span>
                      <span className={cn('grid size-6 shrink-0 place-items-center rounded-full border-2', active ? 'border-brand bg-brand text-white' : 'border-line')}>{active && <Check size={13} />}</span>
                    </button>
                  )
                })}
              </Pick>
            )}

            {step === 4 && (
              <div>
                <h2 className="text-2xl font-black">به چه چیزهایی علاقه داری؟</h2>
                <p className="mb-4 mt-1 text-sm text-muted">اختیاری است؛ می‌توانی رد شوی.</p>
                <div className="flex flex-wrap gap-2">
                  {interests.map((i) => {
                    const active = picked.includes(i.id)
                    return (
                      <button key={i.id} aria-pressed={active} onClick={() => toggle(i.id)}
                        className={cn('inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 px-3.5 text-sm font-bold transition active:scale-95',
                          active ? 'border-brand bg-brand text-white shadow-glow' : 'border-line bg-surface hover:border-brand/40')}>
                        <span>{i.emoji}</span>{i.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-black">پروفایل تو</h2>
                  <p className="mt-1 text-sm text-muted">فقط روی همین دستگاه ذخیره می‌شود.</p>
                </div>
                <div className="flex flex-wrap justify-center gap-2.5">
                  {avatarColors.map((c, i) => {
                    const active = avatar === i
                    return (
                      <button key={c} aria-label={`آواتار ${faNum(i + 1)}`} aria-pressed={active} onClick={() => setAvatar(i)}
                        className={cn('relative grid size-14 place-items-center rounded-full text-2xl transition active:scale-95', active && 'ring-4 ring-brand/35 ring-offset-2 ring-offset-bg')}
                        style={{ background: `linear-gradient(135deg, ${c} 0%, ${c}bb 100%)` }}>
                        {avatarEmojis[i] ?? '🙂'}
                        {active && <span className="absolute -bottom-1 -left-1 grid size-5 place-items-center rounded-full bg-brand text-white ring-2 ring-bg"><Check size={11} /></span>}
                      </button>
                    )
                  })}
                </div>
                <TextField label="نام یا نام مستعار" value={name} maxLength={24} onChange={(e) => setName(e.target.value)} placeholder="مثلاً ابوالفضل" />
              </div>
            )}

            {step === 6 && (
              <div className="flex min-h-[68vh] flex-col items-center justify-center gap-5 text-center">
                <Mascot size={150} mood="think" />
                <h2 className="text-2xl font-black">در حال ساخت مسیر یادگیری تو…</h2>
                <ProgressBar value={100} className="w-56" />
                <div className="w-full max-w-xs space-y-2 text-start">
                  {([['انتخاب درس‌های مناسب سطح تو', '🗺️'], ['چیدن واژه‌های مرور', '🧠'], ['آماده‌سازی صدای لینو', '🎙️']] as const).map(([t, e], i) => (
                    <motion.div key={t} initial={{ opacity: 0.25, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.42 }}
                      className="flex items-center gap-2.5 rounded-2xl border border-line/70 bg-surface px-3 py-2.5 text-sm font-bold shadow-soft">
                      <span className="grid size-8 place-items-center rounded-xl bg-brand-soft text-base">{e}</span>{t}
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {step < 6 && (
        <div className="safe-bottom relative z-10 flex gap-3 border-t border-line/70 bg-surface/85 px-5 pb-4 pt-3 backdrop-blur-xl">
          {(step === 3 || step === 4) && <Button variant="ghost" className="shrink-0 whitespace-nowrap" onClick={next}>رد کردن</Button>}
          <Button full size="lg" disabled={!canContinue} onClick={next}>{step === 0 ? 'شروع کنیم' : step === 5 ? 'ساخت مسیر' : 'ادامه'}</Button>
        </div>
      )}

      <PlacementModal open={placementOpen} onClose={() => setPlacementOpen(false)} onPick={(l) => { setLevel(l); setPlacementOpen(false) }} />
    </div>
  )
}

function Pick({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl font-black leading-9">{title}</h2>
      <p className="mb-4 mt-1 text-sm leading-7 text-muted">{sub}</p>
      <div className="space-y-2.5">{children}</div>
    </div>
  )
}

function PlacementModal({ open, onClose, onPick }: { open: boolean; onClose: () => void; onPick: (l: CefrLevel) => void }) {
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [correct, setCorrect] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (open) { setIdx(0); setPicked(null); setCorrect(0); setDone(false) }
  }, [open])

  const q = placementQuestions[idx]
  const choose = (i: number) => {
    if (picked !== null) return
    setPicked(i)
    if (i === q.answer) setCorrect((c) => c + 1)
  }
  const nextQ = () => {
    if (idx + 1 >= placementQuestions.length) { setDone(true); return }
    setIdx((i) => i + 1)
    setPicked(null)
  }
  const result = recommendLevel(correct)

  return (
    <Modal open={open} onClose={onClose} title={done ? 'نتیجه آزمون تعیین سطح' : 'آزمون تعیین سطح'} size="md">
      {done ? (
        <div className="space-y-4 text-center">
          <Mascot size={110} mood="cheer" />
          <div>
            <p className="text-sm text-muted">از {faNum(placementQuestions.length)} سؤال، {faNum(correct)} پاسخ درست داشتی.</p>
            <p className="mt-1 text-xl font-black">سطح پیشنهادی: <span className="text-brand">{levelLabel(result)}</span></p>
          </div>
          <p className="rounded-2xl bg-surface2 p-3 text-sm leading-7 text-muted">همیشه می‌توانی از درس‌های سطح‌های پایین‌تر هم تمرین کنی؛ مسیر از سطح انتخابی تو شروع می‌شود.</p>
          <Button full onClick={() => onPick(result)}>این سطح را انتخاب کن</Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-muted">
            <span>سؤال {faNum(idx + 1)} از {faNum(placementQuestions.length)}</span>
            <Badge tone="brand"><span className="ltr">{levelLabel(q.level)}</span></Badge>
          </div>
          <ProgressBar value={idx} max={placementQuestions.length} className="h-2" showGlow={false} />
          <p className="text-center text-lg font-black leading-9" dir="auto">{q.q}</p>
          <div className="space-y-2">
            {q.options.map((o, i) => {
              const isPicked = picked === i
              const isRight = picked !== null && i === q.answer
              const isWrong = isPicked && i !== q.answer
              return (
                <button key={o} disabled={picked !== null} onClick={() => choose(i)}
                  className={cn('flex min-h-12 w-full items-center justify-between gap-2 rounded-2xl border-2 px-4 text-start font-bold transition',
                    isRight ? 'border-win bg-win-soft text-win-dark' : isWrong ? 'border-coral bg-coral-soft text-coral-dark' : 'border-line bg-surface hover:border-brand/40 disabled:opacity-70')}>
                  <span className="ltr">{o}</span>
                  {isRight && <Check size={18} />}{isWrong && <X size={18} />}
                </button>
              )
            })}
          </div>
          {picked !== null && (
            <div className="space-y-3">
              <p className="rounded-2xl bg-surface2 p-3 text-sm leading-7">{q.note}</p>
              <Button full onClick={nextQ}>{idx + 1 >= placementQuestions.length ? 'دیدن نتیجه' : 'سؤال بعدی'}</Button>
            </div>
          )}
        </div>
      )}
    </Modal>
  )
}
