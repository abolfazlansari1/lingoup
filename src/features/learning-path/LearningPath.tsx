import { useEffect, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Crown, Heart, Lock, Play, Star } from 'lucide-react'
import { Badge, Button, Card, Modal, ProgressBar, SectionHeader } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { Mixed } from '@/components/Mixed'
import { allLessons, levelOrder, unitsByLevel } from '@/data/curriculum'
import { levelColor, levelLabel } from '@/data/options'
import { HEART_MS, useApp } from '@/store/useApp'
import { useLessonStates } from './states'
import { cn, faNum } from '@/utils/format'
import type { CefrLevel, Lesson } from '@/types'

type State = 'locked' | 'available' | 'current' | 'done' | 'perfect'

const NODE: Record<State, string> = {
  locked: 'bg-gradient-to-b from-[#D9DAEA] to-[#B9BBD2] text-[#7C7F9B] shadow-[0_6px_0_#8E90AC] dark:from-[#3A3A55] dark:to-[#2A2A42] dark:text-[#8A8AA8] dark:shadow-[0_6px_0_#1A1A2E]',
  available: 'bg-gradient-to-b from-[#5AA0FF] to-[#2468F0] shadow-[0_6px_0_#1748B8]',
  current: 'bg-gradient-to-b from-[#8A6CFF] to-[#5B3BE6] shadow-[0_6px_0_#3D22B8] ring-4 ring-brand/25',
  done: 'bg-gradient-to-b from-[#2BDD8B] to-[#17B56A] shadow-[0_6px_0_#0D8349]',
  perfect: 'bg-gradient-to-b from-[#FFC04D] to-[#FF9838] shadow-[0_6px_0_#C9650C]',
}

const UNIT_EMOJI = ['🌱', '🧭', '💬', '🚀', '🌍', '🧠', '✨', '🏁']
const OFFSETS = [0, 42, 62, 42, 0, -42, -62, -42]

function NodeIcon({ st }: { st: State }) {
  if (st === 'locked') return <Lock size={28} />
  if (st === 'done') return <Check size={32} strokeWidth={3} />
  if (st === 'perfect') return <Crown size={30} />
  if (st === 'current') return <Play size={30} className="fill-white" />
  return <Star size={28} className="fill-white/90" />
}

export function LearningPath({ onStart }: { onStart: (l: Lesson) => void }) {
  const { progress, toast, regenHearts } = useApp()
  const profile = useApp((s) => s.profile)
  const { states, current } = useLessonStates()
  const [sel, setSel] = useState<Lesson | null>(null)
  const [level, setLevel] = useState<CefrLevel>(current?.level ?? profile?.level ?? 'pre-a1')
  useEffect(() => { regenHearts() }, [regenHearts])

  const open = (l: Lesson) => {
    if (states.get(l.id) === 'locked') { toast('اول درس قبلی را تمام کن', 'info'); return }
    setSel(l)
  }
  const start = () => {
    if (!sel) return
    if (progress.hearts <= 0) {
      const mins = progress.heartsAt ? Math.max(1, Math.ceil((progress.heartsAt + HEART_MS - Date.now()) / 60000)) : 20
      toast(`جان نداری؛ حدود ${faNum(mins)} دقیقه دیگر یک جان برمی‌گردد`, 'error'); return
    }
    const l = sel; setSel(null); onStart(l)
  }

  const levelUnits = unitsByLevel(level)
  const levelLessons = levelUnits.flatMap((u) => u.lessons)
  const levelDone = levelLessons.filter((l) => progress.completed[l.id]).length
  const levelIdx = levelOrder.indexOf(level)
  const totalDone = allLessons.filter((l) => progress.completed[l.id]).length
  const color = levelColor(level)
  const goLevel = (delta: number) => setLevel(levelOrder[Math.min(levelOrder.length - 1, Math.max(0, levelIdx + delta))])

  return (
    <div className="pb-8">
      <div className="glass sticky top-0 z-20 border-b border-line/70 px-5 pb-3 pt-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-xl font-black">مسیر یادگیری</h1>
            <p className="text-[11px] font-bold text-muted">{faNum(totalDone)} از {faNum(allLessons.length)} درس کامل شده</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-coral-soft px-2.5 py-1.5 text-sm font-black text-coral-dark dark:text-[#FF9BAE]">
            <Heart size={16} className="fill-coral text-coral" />{faNum(progress.hearts)}
          </span>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-2xl border border-line/70 bg-surface/60 p-1.5">
          <button aria-label="سطح قبل" disabled={levelIdx === 0} onClick={() => goLevel(-1)}
            className="press grid size-10 shrink-0 place-items-center rounded-xl border-2 border-line bg-surface disabled:opacity-35">
            <ChevronRight size={20} />
          </button>
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-sm font-black">{levelLabel(level)}</p>
            <p className="num text-[11px] font-bold text-muted">واحد {faNum(levelIdx + 1)}/{faNum(levelOrder.length)} · {faNum(levelDone)}/{faNum(levelLessons.length)} درس</p>
          </div>
          <button aria-label="سطح بعد" disabled={levelIdx === levelOrder.length - 1} onClick={() => goLevel(1)}
            className="press grid size-10 shrink-0 place-items-center rounded-xl border-2 border-line bg-surface disabled:opacity-35">
            <ChevronLeft size={20} />
          </button>
        </div>
        <div className="no-scrollbar -mx-5 mt-2.5 flex gap-2 overflow-x-auto px-5 pb-0.5">
          {levelOrder.map((lv) => {
            const lessons = unitsByLevel(lv).flatMap((u) => u.lessons)
            const done = lessons.filter((l) => progress.completed[l.id]).length
            const active = lv === level
            return (
              <button key={lv} onClick={() => setLevel(lv)} aria-pressed={active}
                className={cn('flex shrink-0 items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-extrabold transition active:scale-95',
                  active ? 'border-transparent bg-gradient-to-l from-brand to-electric text-white shadow-glow' : 'border-line bg-surface text-muted hover:text-ink')}>
                <span className="size-2 rounded-full ring-1 ring-white/40" style={{ background: active ? '#FFE27A' : levelColor(lv) }} />
                <span className={lv === 'pre-a1' ? '' : 'ltr'}>{levelLabel(lv)}</span>
                <span className={cn('num rounded-full px-1.5 py-0.5 text-[10px]', active ? 'bg-white/20' : 'bg-surface2')}>{faNum(done)}/{faNum(lessons.length)}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="d-two-col px-5 pt-1">
        <div className="min-w-0">
          {levelUnits.map((u, ui) => {
            const doneCount = u.lessons.filter((l) => progress.completed[l.id]).length
            const pct = u.lessons.length ? (doneCount / u.lessons.length) * 100 : 0
            return (
              <section key={u.id} className="pt-4">
                <div className="relative overflow-hidden rounded-[1.8rem] p-4 text-white shadow-lift" style={{ background: `linear-gradient(135deg, ${color} 0%, #1B1440 140%)` }}>
                  <div className="dots absolute inset-0 opacity-20" />
                  <div className="pointer-events-none absolute -left-8 -top-10 size-28 rounded-full bg-white/10 blur-2xl" />
                  <div className="relative flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold text-white/75">سطح <span className={u.level === 'pre-a1' ? '' : 'ltr'}>{levelLabel(u.level)}</span> · واحد {faNum(ui + 1)}</p>
                      <h2 className="mt-0.5 text-lg font-black">{u.title}</h2>
                      <p className="text-xs leading-5 text-white/80">{u.subtitle}</p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/15 text-xl backdrop-blur">{UNIT_EMOJI[ui % UNIT_EMOJI.length]}</span>
                  </div>
                  <div className="relative mt-3 flex items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/20">
                      <div className="h-full rounded-full bg-gradient-to-l from-[#FFE27A] to-[#FFB84D] transition-all duration-500" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="num text-[11px] font-extrabold text-white/85">{faNum(doneCount)}/{faNum(u.lessons.length)}</span>
                  </div>
                </div>

                <div className="relative mx-auto flex max-w-md flex-col items-center gap-5 py-7">
                  <div className="pointer-events-none absolute inset-y-3 left-1/2 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-line via-line/50 to-transparent" />
                  {u.lessons.map((l, i) => {
                    const st: State = states.get(l.id) ?? 'locked'
                    const isCurrent = st === 'current'
                    return (
                      <div key={l.id} className="relative flex flex-col items-center" style={{ transform: `translateX(${OFFSETS[i % OFFSETS.length]}px)` }}>
                        {isCurrent && (
                          <span className="mb-1.5 animate-pop rounded-xl bg-brand px-2.5 py-1 text-[10px] font-black text-white shadow-glow">از اینجا ادامه بده</span>
                        )}
                        <button aria-label={`${l.title} - ${st === 'locked' ? 'قفل' : 'باز'}`} onClick={() => open(l)}
                          className={cn('relative grid size-[78px] place-items-center rounded-full text-white transition active:translate-y-1.5 active:shadow-none', NODE[st], st === 'locked' && 'active:translate-y-0')}>
                          <span className="pointer-events-none absolute inset-x-3 top-1.5 h-3 rounded-full bg-white/25 blur-[1px]" />
                          <NodeIcon st={st} />
                          {isCurrent && <span className="pointer-events-none absolute -inset-1 -z-10 animate-pingSlow rounded-full bg-brand/35" />}
                        </button>
                        <span className={cn('mt-2 max-w-[116px] text-center text-xs font-bold leading-5', st === 'locked' ? 'text-muted' : 'text-ink')}>{l.title}</span>
                      </div>
                    )
                  })}
                </div>
              </section>
            )
          })}

          {levelUnits.length === 0 && (
            <div className="flex flex-col items-center gap-2 py-12 text-center">
              <Mascot size={110} mood="sleep" />
              <p className="font-extrabold">این سطح به‌زودی پر می‌شود</p>
              <p className="text-sm text-muted">فعلاً سطح‌های دیگر را ادامه بده.</p>
            </div>
          )}

          {current === null && (
            <p className="px-2 pt-4 text-center text-sm font-extrabold text-win-dark dark:text-[#6BE8A8]">همه درس‌های موجود را تمام کرده‌ای! 🎉</p>
          )}

          <div className="mx-2 mt-6 rounded-[1.6rem] border border-line/70 bg-surface/60 p-4 text-center">
            <p className="text-xs font-bold text-muted">{levelIdx === levelOrder.length - 1 ? 'بالاترین سطح مسیر' : 'اقدام بعدی'}</p>
            <p className="my-1 text-sm font-black">
              {levelIdx === levelOrder.length - 1 ? 'همه سطحها را دیدی — حالا تمرین و مرور کن' : `سطح بعدی: ${levelLabel(levelOrder[levelIdx + 1])}`}
            </p>
            <div className="flex gap-2">
              <Button full size="sm" variant="ghost" disabled={levelIdx === 0} onClick={() => goLevel(-1)}>سطح قبل</Button>
              <Button full size="sm" disabled={levelIdx === levelOrder.length - 1} onClick={() => goLevel(1)}>سطح بعد</Button>
            </div>
          </div>
        </div>

        <aside className="d-only space-y-4 pt-5">
          <Card className="d-sticky space-y-3">
            <SectionHeader title="نقشه سطح‌ها" subtitle="برای دیدن درس‌های هر سطح بزن" />
            <div className="space-y-1">
              {levelOrder.map((lv) => {
                const lessons = unitsByLevel(lv).flatMap((u) => u.lessons)
                const done = lessons.filter((l) => progress.completed[l.id]).length
                const pct = lessons.length ? (done / lessons.length) * 100 : 0
                return (
                  <button key={lv} onClick={() => setLevel(lv)}
                    className={cn('flex w-full items-center gap-2.5 rounded-2xl px-2.5 py-2 text-start transition', lv === level ? 'bg-brand-soft' : 'hover:bg-surface2')}>
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl text-[11px] font-black text-white shadow-sm" style={{ background: levelColor(lv) }}>{lv === 'pre-a1' ? 'A0' : lv.toUpperCase()}</span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2 text-xs font-extrabold">
                        <span>{levelLabel(lv)}</span>
                        <span className="num text-[10px] text-muted">{faNum(done)}/{faNum(lessons.length)}</span>
                      </span>
                      <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-surface2">
                        <span className="block h-full rounded-full transition-all" style={{ width: `${pct}%`, background: levelColor(lv) }} />
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="rounded-2xl bg-surface2/60 p-3">
              <div className="mb-1.5 flex items-center justify-between text-xs font-bold"><span>پیشرفت کل مسیر</span><span className="num">{faNum(totalDone)}/{faNum(allLessons.length)}</span></div>
              <ProgressBar value={totalDone} max={allLessons.length} className="h-2" />
            </div>
          </Card>

          {current && (
            <Card className="space-y-3">
              <p className="text-xs font-bold text-muted">درس فعلی</p>
              <p className="font-black">{current.title}</p>
              <Button full size="sm" icon={<Play size={15} className="fill-white" />}
                onClick={() => { if (progress.hearts > 0) onStart(current); else toast('جان‌ها تمام شد؛ کمی صبر کن', 'error') }}>
                ادامه یادگیری
              </Button>
            </Card>
          )}
        </aside>
      </div>

      <Modal open={sel !== null} onClose={() => setSel(null)} title={sel?.title ?? ''}>
        {sel && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">{sel.words.map((w) => <Badge key={w[0]} tone="brand"><span className="ltr">{w[0]}</span></Badge>)}</div>
            {sel.tip && <p className="fa-prose rounded-2xl bg-surface2 p-3 text-sm leading-7"><Mixed text={sel.tip} /></p>}
            <div className="flex items-center gap-3 rounded-2xl border border-line/70 bg-surface2/50 p-3">
              <Mascot size={58} mood="happy" />
              <p className="text-xs leading-6 text-muted">تازه‌کار یا تکرار؟ فرقی نمی‌کند؛ لینو همراهت است. با هر درس کامل، امتیاز و جواهر می‌گیری.</p>
            </div>
            <Button full size="lg" icon={<Play size={18} className="fill-white" />} onClick={start}>
              {states.get(sel.id) === 'done' || states.get(sel.id) === 'perfect' ? 'تمرین دوباره' : 'شروع درس'}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  )
}
