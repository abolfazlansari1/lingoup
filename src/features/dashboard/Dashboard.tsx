import { motion } from 'framer-motion'
import {
  BookText, Check, ChevronLeft, Coins, Flame, Headphones, Heart, Library, Play, Sparkles, Target, Trophy, Zap,
} from 'lucide-react'
import { Badge, Button, Card, IconBubble, ProgressBar, RingProgress, SectionHeader } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { CoverArt, coverBg } from '@/components/Cover'
import { avatarColors, avatarEmojis, dailyXpTarget, levelLabel } from '@/data/options'
import { leagueFor, missionProgress, todaysMissions, todayStats, weeklyChallenge, weeklyXp, type MissionDef } from '@/data/gamification'
import { podcastEpisodes } from '@/data/podcasts/episodes'
import { books } from '@/data/books/library'
import { useApp, weekKey } from '@/store/useApp'
import { useUi } from '@/store/useUi'
import { useVocab } from '@/store/useVocab'
import { isDue, isNew } from '@/features/vocabulary/sm2'
import { cn, faNum, todayKey } from '@/utils/format'
import type { Lesson } from '@/types'

const weekdays = ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش'] // Sunday-first labels

function lastSevenDays() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i))
    return { key: todayKey(d), label: weekdays[d.getDay()] }
  })
}

const pillTone = {
  sun: 'bg-sun-soft text-sun-dark dark:text-[#FFC078]',
  coral: 'bg-coral-soft text-coral-dark dark:text-[#FF9BAE]',
  electric: 'bg-electric-soft text-electric-dark dark:text-[#8BBCFF]',
} as const

function Pill({ icon, value, label, tone }: { icon: React.ReactNode; value: number; label: string; tone: keyof typeof pillTone }) {
  return (
    <span aria-label={`${label}: ${faNum(value)}`} className={cn('inline-flex h-10 items-center gap-1 rounded-full px-2.5 text-sm font-black', pillTone[tone])}>
      {icon}<span className="num">{faNum(value)}</span>
    </span>
  )
}

export function Dashboard({ current, onStart }: { current: Lesson | null; onStart: (l: Lesson) => void }) {
  const profile = useApp((s) => s.profile)
  const progress = useApp((s) => s.progress)
  const claimMission = useApp((s) => s.claimMission)
  const toast = useApp((s) => s.toast)
  const cards = useVocab((v) => v.cards)
  const { setTab, goExplore, openAssistant } = useUi()
  if (!profile) return null

  const today = progress.dailyXp[todayKey()] ?? 0
  const target = dailyXpTarget[profile.dailyMinutes]
  const stats = todayStats(progress)
  const missions = todaysMissions(profile.dailyMinutes)
  const claimed = progress.claimedMissions.date === todayKey() ? progress.claimedMissions.ids : []
  const missionDone = missions.filter((m) => missionProgress(m, stats) >= m.target).length
  const dueCount = Object.values(cards).filter((c) => isDue(c)).length
  const newCount = Object.values(cards).filter(isNew).length
  const wxp = weeklyXp(progress)
  const week = lastSevenDays().map((d) => ({ ...d, xp: progress.dailyXp[d.key] ?? 0 }))
  const max = Math.max(target, ...week.map((w) => w.xp))
  const league = leagueFor(progress, weekKey())
  const ep = podcastEpisodes.find((e) => e.level === profile.level) ?? podcastEpisodes[0]
  const bk = books.find((b) => b.level === profile.level) ?? books[0]
  const hour = new Date().getHours()
  const greeting = hour < 5 ? 'شب بخیر' : hour < 12 ? 'صبح بخیر' : hour < 18 ? 'ظهر بخیر' : 'عصر بخیر'
  const goalLeft = Math.max(0, target - today)
  const goalPct = Math.min(100, Math.round((today / Math.max(1, target)) * 100))

  const claim = (m: MissionDef) => {
    if (!claimMission(m.id, m.reward)) return
    const reward = m.reward.gems ? `${faNum(m.reward.gems)} جواهر` : `${faNum(m.reward.xp ?? 0)} امتیاز`
    toast(`جایزه‌ات آماده است: ${reward}`, 'success')
  }

  return (
    <div className="space-y-4 px-5 pb-8 pt-5">
      <header className="flex items-center justify-between gap-2">
        <button onClick={() => setTab('profile')} className="flex min-w-0 items-center gap-3 text-start">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl text-2xl shadow-soft" style={{ background: avatarColors[profile.avatar] ?? avatarColors[0] }}>
            {avatarEmojis[profile.avatar] ?? '🦊'}
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-muted">{greeting} 👋</p>
            <h1 className="truncate text-xl font-black leading-7">{profile.name}</h1>
          </div>
        </button>
        <div className="flex shrink-0 items-center gap-1.5">
          <Pill icon={<Flame size={17} className="text-sun" />} value={progress.streak} label="روز پیاپی" tone="sun" />
          <Pill icon={<Heart size={17} className="fill-coral text-coral" />} value={progress.hearts} label="جان" tone="coral" />
          <Pill icon={<Coins size={17} className="text-electric" />} value={progress.gems} label="جواهر" tone="electric" />
        </div>
      </header>

      <div className="d-two-col">
        {/* ---------------- main column ---------------- */}
        <div className="space-y-4">
          <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
            className="mesh-hero relative overflow-hidden rounded-[2rem] p-5 text-white shadow-lift">
            <div className="dots absolute inset-0 opacity-20" />
            <div className="pointer-events-none absolute -left-12 -top-16 size-52 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-10 size-44 rounded-full bg-[#FF9838]/25 blur-2xl" />

            <div className="relative flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold backdrop-blur">
                  <Sparkles size={13} className="text-[#FFE27A]" />
                  سطح <span className="ltr">{levelLabel(profile.level)}</span>
                  <span className="text-white/50">·</span>
                  <span>هدف روزانه {faNum(profile.dailyMinutes)} دقیقه</span>
                </span>
                <p className="mt-3 text-xs font-bold text-white/70">{current ? 'درس بعدی تو' : 'آفرین!'}</p>
                <h2 className="mt-0.5 text-2xl font-black leading-9">{current ? current.title : 'همه درس‌های مسیر را کامل کردی'}</h2>
              </div>
              <RingProgress value={today} max={target} size={92} stroke={9} tone="#FFE27A" track="rgba(255,255,255,0.22)">
                <div className="text-center leading-none text-white">
                  <p className="num text-xl font-black">{faNum(goalPct)}٪</p>
                  <p className="mt-1 text-[9px] font-bold text-white/75">{faNum(Math.min(today, target))} از {faNum(target)}</p>
                </div>
              </RingProgress>
            </div>

            <div className="relative mt-3 flex items-end gap-3">
              <div className="shrink-0"><Mascot size={92} mood={goalLeft === 0 ? 'cheer' : 'wave'} /></div>
              <div className="min-w-0 flex-1 pb-1">
                <p className="fa-prose text-[13px] leading-7 text-white/90">
                  {goalLeft === 0
                    ? 'هدف امروزت را زدی! اگر دوست داشتی چند دقیقه بیشتر تمرین کن.'
                    : `فقط ${faNum(goalLeft)} امتیاز تا زدن هدف امروز مانده؛ با یک درس کوتاه تمامش کن.`}
                </p>
                {current ? (
                  <Button className="mt-3" variant="accent" icon={<Play size={17} className="fill-white" />}
                    onClick={() => (progress.hearts > 0 ? onStart(current) : setTab('path'))}>
                    {progress.hearts > 0 ? 'ادامه یادگیری' : 'جان‌ها تمام شد'}
                  </Button>
                ) : (
                  <Button className="mt-3" variant="glass" onClick={() => setTab('path')}>دیدن مسیر</Button>
                )}
              </div>
            </div>
          </motion.section>

          <Card className="space-y-3">
            <SectionHeader title="مأموریت‌های امروز" subtitle="با انجام هر کدام جایزه بگیر" icon={<Target size={18} className="text-brand" />}
              action={<Badge tone={missionDone === missions.length ? 'win' : 'brand'}>{faNum(missionDone)} از {faNum(missions.length)}</Badge>} />
            <div className="space-y-2.5">
              {missions.map((m) => {
                const value = missionProgress(m, stats)
                const complete = value >= m.target
                const isClaimed = claimed.includes(m.id)
                const reward = m.reward.gems ? `${faNum(m.reward.gems)} 💎` : `+${faNum(m.reward.xp ?? 0)}`
                return (
                  <div key={m.id} className={cn('flex items-center gap-3 rounded-2xl border p-2.5 transition', isClaimed ? 'border-win/30 bg-win-soft/60' : 'border-line/70 bg-surface2/50')}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface text-xl shadow-sm">{m.emoji}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-extrabold">{m.title}</p>
                        <span className="num shrink-0 text-[11px] font-bold text-muted">{faNum(Math.min(value, m.target))}/{faNum(m.target)}</span>
                      </div>
                      <ProgressBar value={value} max={m.target} tone={complete ? 'win' : 'brand'} className="mt-1.5 h-2" showGlow={false} />
                    </div>
                    {isClaimed ? (
                      <span aria-label="جایزه دریافت شد" className="grid size-9 shrink-0 place-items-center rounded-full bg-win text-white"><Check size={16} /></span>
                    ) : complete ? (
                      <Button size="sm" variant="success" className="shrink-0 px-3" aria-label={`دریافت جایزه ${m.title}`} onClick={() => claim(m)}>{reward}</Button>
                    ) : (
                      <span className="num grid h-9 shrink-0 place-items-center rounded-full bg-surface px-2.5 text-[11px] font-black text-muted ring-1 ring-line">{reward}</span>
                    )}
                  </div>
                )
              })}
            </div>
          </Card>

          <Card>
            <SectionHeader title="امتیاز هفته" subtitle={`مجموع این هفته: ${faNum(wxp)} امتیاز`} icon={<Zap size={18} className="text-electric" />}
              action={<Badge tone={wxp >= weeklyChallenge.target ? 'win' : 'sun'}>{faNum(wxp)}/{faNum(weeklyChallenge.target)}</Badge>} />
            <div className="mt-4 flex h-28 items-end gap-2" role="img" aria-label="نمودار امتیاز ۷ روز اخیر">
              {week.map((w, i) => {
                const isToday = i === week.length - 1
                return (
                  <div key={w.key} className="flex h-full flex-1 flex-col items-center gap-1">
                    <span className={cn('num text-[10px] font-extrabold', w.xp ? 'text-ink' : 'text-transparent')}>{faNum(w.xp)}</span>
                    <div className="flex w-full flex-1 items-end">
                      <motion.div initial={{ height: 0 }} animate={{ height: `${Math.max(5, (w.xp / max) * 100)}%` }} transition={{ delay: 0.05 * i, type: 'spring', stiffness: 140, damping: 18 }}
                        className={cn('w-full rounded-lg', w.xp ? 'bg-gradient-to-t from-brand to-electric shadow-[0_4px_12px_-4px_rgba(109,74,255,0.6)]' : 'bg-surface2', isToday && 'ring-2 ring-sun/70 ring-offset-1 ring-offset-surface')} />
                    </div>
                    <span className={cn('text-[11px] font-bold', isToday ? 'text-brand' : 'text-muted')}>{w.label}</span>
                  </div>
                )
              })}
            </div>
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-surface2/60 px-3 py-2 text-xs">
              <span className="font-bold text-muted">چالش هفتگی: {faNum(weeklyChallenge.target)} امتیاز</span>
              <span className="font-extrabold text-win-dark dark:text-[#6BE8A8]">جایزه {faNum(weeklyChallenge.reward.gems)} جواهر + {faNum(weeklyChallenge.reward.xp)} امتیاز</span>
            </div>
          </Card>
        </div>

        {/* ---------------- side column ---------------- */}
        <div className="space-y-4">
          <Card>
            <div className="flex items-center gap-3">
              <IconBubble tone="brand"><Library size={20} /></IconBubble>
              <div className="min-w-0 flex-1">
                <p className="font-extrabold">مرور واژگان</p>
                <p className="text-xs text-muted">{dueCount + newCount > 0 ? `${faNum(dueCount)} موعد مرور · ${faNum(newCount)} واژه جدید` : 'چیزی برای مرور نیست'}</p>
              </div>
              <Button size="sm" variant="soft" onClick={() => setTab('vocab')}>{dueCount + newCount > 0 ? 'شروع' : 'واژه‌ها'}</Button>
            </div>
          </Card>

          <button onClick={() => openAssistant()} className="mesh-night relative block w-full overflow-hidden rounded-[1.7rem] p-4 text-start text-white shadow-lift">
            <div className="dots absolute inset-0 opacity-20" />
            <div className="pointer-events-none absolute -left-8 -top-10 size-32 rounded-full bg-[#7C5CFF]/40 blur-2xl" />
            <div className="relative flex items-center gap-3">
              <Mascot size={72} mood="wave" />
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-extrabold"><Sparkles size={11} className="text-[#FFE27A]" /> دستیار صوتی</span>
                <p className="mt-1.5 text-base font-black">با لینو حرف بزن</p>
                <p className="mt-0.5 text-xs leading-5 text-white/70">مکالمه، کوییز، تلفظ و رفع اشکال با صدای طبیعی</p>
              </div>
              <ChevronLeft size={20} className="shrink-0 text-white/70" />
            </div>
          </button>

          <SectionHeader title="پیشنهاد برای تو" subtitle="بر اساس سطح و علاقه‌هایت" />
          <button onClick={() => goExplore('podcasts')} className="group flex w-full items-center gap-3 rounded-[1.7rem] border border-line/80 bg-surface p-3 text-start shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
            <CoverArt tone={ep.cover} emoji={ep.emoji} size="md" className="size-[72px] rounded-2xl" />
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-berry"><Headphones size={12} /> پادکست · <span className="ltr">{levelLabel(ep.level)}</span></span>
              <p className="mt-0.5 truncate text-sm font-black">{ep.titleFa}</p>
              <p className="ltr truncate text-[11px] text-muted">{ep.title}</p>
              <p className="mt-1 text-[11px] font-bold text-muted">{faNum(ep.lines.length)} بخش · {faNum(ep.xp)} امتیاز</p>
            </div>
            <ChevronLeft size={18} className="shrink-0 text-muted transition group-hover:-translate-x-0.5" />
          </button>

          <button onClick={() => goExplore('books')} className="group flex w-full items-center gap-3 rounded-[1.7rem] border border-line/80 bg-surface p-3 text-start shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
            <div className={cn('relative flex h-[84px] w-[64px] shrink-0 flex-col items-center justify-center overflow-hidden rounded-l-md rounded-r-2xl border-r-4 border-black/20 bg-gradient-to-br text-white shadow-lift', coverBg(bk.cover))}>
              <div className="dots absolute inset-0 opacity-25" />
              <span className="relative text-2xl drop-shadow">{bk.emoji}</span>
            </div>
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-sun-dark dark:text-[#FFC078]"><BookText size={12} /> کتاب داستان · <span className="ltr">{levelLabel(bk.level)}</span></span>
              <p className="mt-0.5 truncate text-sm font-black">{bk.titleFa}</p>
              <p className="ltr truncate text-[11px] text-muted">{bk.title}</p>
              <p className="mt-1 text-[11px] font-bold text-muted">{faNum(bk.chapters.length)} فصل · {faNum(bk.minutes)} دقیقه</p>
            </div>
            <ChevronLeft size={18} className="shrink-0 text-muted transition group-hover:-translate-x-0.5" />
          </button>

          <button onClick={() => goExplore('league')} className="flex w-full items-center gap-3 rounded-[1.7rem] border border-line/80 bg-surface p-3 text-start shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
            style={{ background: `linear-gradient(135deg, ${league.tier.color}22 0%, rgb(var(--surface)) 65%)` }}>
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-surface text-2xl shadow-sm">{league.tier.emoji}</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-black">لیگ {league.tier.name}</p>
              <p className="text-xs text-muted">رتبه {faNum(league.rank)} از {faNum(league.board.length)} · {faNum(league.xp)} امتیاز این هفته</p>
            </div>
            <Trophy size={18} className="shrink-0 text-sun" />
          </button>
        </div>
      </div>
    </div>
  )
}
