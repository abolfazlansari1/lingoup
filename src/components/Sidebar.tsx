import { BookOpen, BookText, Compass, Flame, Headphones, Home, Library, Medal, Mic, Sparkles, Trophy, UserRound, Zap } from 'lucide-react'
import { BirdMark } from '@/components/BirdMark'
import { ProgressBar } from '@/components/ui'
import { dailyXpTarget, levelLabel } from '@/data/options'
import { useApp } from '@/store/useApp'
import { useUi, type ExploreView, type MainTab } from '@/store/useUi'
import { cn, faNum, todayKey } from '@/utils/format'

const main: { id: MainTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'خانه', icon: Home },
  { id: 'path', label: 'مسیر یادگیری', icon: BookOpen },
  { id: 'explore', label: 'کاوش و تمرین', icon: Compass },
  { id: 'vocab', label: 'واژگان', icon: Library },
  { id: 'profile', label: 'پروفایل', icon: UserRound },
]

const quick: { view: ExploreView; label: string; icon: typeof Home; emoji: string }[] = [
  { view: 'podcasts', label: 'پادکست‌ها', icon: Headphones, emoji: '🎙️' },
  { view: 'books', label: 'کتاب داستان', icon: BookText, emoji: '📚' },
  { view: 'achievements', label: 'دستاوردها', icon: Medal, emoji: '🏅' },
  { view: 'league', label: 'لیگ هفتگی', icon: Trophy, emoji: '🏆' },
]

export function Sidebar({ tab, onChange }: { tab: MainTab; onChange: (t: MainTab) => void }) {
  const { profile, progress } = useApp()
  const { goExplore, openAssistant } = useUi()
  if (!profile) return null
  const target = dailyXpTarget[profile.dailyMinutes]
  const today = progress.dailyXp[todayKey()] ?? 0

  return (
    <aside className="flex h-full w-[268px] shrink-0 flex-col gap-4 overflow-y-auto border-l border-line/70 bg-surface/70 p-5 backdrop-blur-xl no-scrollbar">
      <div className="flex items-center gap-3 px-1">
        <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#9B5CFF] to-[#5B21B6] shadow-glow"><BirdMark size={34} /></div>
        <div>
          <p className="text-xl font-black leading-6">لینگو<span className="text-gradient">آپ</span></p>
          <p className="text-[10px] font-bold tracking-wide text-muted">LINGOUP · ENGLISH FOR LIFE</p>
        </div>
      </div>

      <nav aria-label="ناوبری دسکتاپ" className="space-y-1">
        {main.map(({ id, label, icon: Icon }) => {
          const active = tab === id
          return (
            <button key={id} onClick={() => onChange(id)}
              className={cn('flex min-h-12 w-full items-center gap-3 rounded-2xl px-3.5 text-sm font-extrabold transition-all',
                active ? 'bg-gradient-to-l from-brand to-electric text-white shadow-glow' : 'text-muted hover:bg-surface2 hover:text-ink')}>
              <Icon size={19} strokeWidth={active ? 2.5 : 2} />{label}
              {active && <span className="mr-auto size-1.5 rounded-full bg-white/80" />}
            </button>
          )
        })}
      </nav>

      <button onClick={() => openAssistant()} className="mesh-night relative overflow-hidden rounded-[1.5rem] p-3.5 text-start text-white shadow-lift">
        <div className="dots absolute inset-0 opacity-20" />
        <div className="relative flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-2xl bg-white/15"><Mic size={18} /></span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-black">دستیار صوتی لینو</p>
            <p className="text-[10px] text-white/70">مکالمه، تمرین و راهنمایی</p>
          </div>
          <Sparkles size={16} className="text-[#FFE27A]" />
        </div>
      </button>

      <div>
        <p className="mb-2 px-1 text-[10px] font-extrabold tracking-wide text-muted">دسترسی سریع</p>
        <div className="grid grid-cols-2 gap-2">
          {quick.map((q) => (
            <button key={q.view} onClick={() => goExplore(q.view)}
              className="flex flex-col items-start gap-1.5 rounded-2xl border border-line/70 bg-surface p-3 text-start transition hover:-translate-y-0.5 hover:shadow-soft">
              <span className="text-lg">{q.emoji}</span>
              <span className="text-[11px] font-extrabold">{q.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto space-y-3">
        <div className="rounded-[1.5rem] border border-line/70 bg-surface p-3.5">
          <div className="mb-2 flex items-center justify-between text-xs font-extrabold">
            <span className="flex items-center gap-1.5"><Flame size={15} className="text-sun" />{faNum(progress.streak)} روز</span>
            <span className="flex items-center gap-1.5 text-muted"><Zap size={14} className="text-brand" />{faNum(today)}/{faNum(target)}</span>
          </div>
          <ProgressBar value={today} max={target} tone="sun" className="h-2" />
          <p className="mt-2 text-[10px] text-muted">هدف امروز · سطح <span className="ltr font-bold">{levelLabel(profile.level)}</span></p>
        </div>
        <button onClick={() => onChange('profile')} className="flex w-full items-center gap-3 rounded-2xl p-2 text-start transition hover:bg-surface2">
          <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-brand to-electric text-sm font-black text-white">{profile.name.slice(0, 1)}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-black">{profile.name}</p>
            <p className="truncate text-[10px] text-muted">مجموع {faNum(progress.xp)} امتیاز</p>
          </div>
        </button>
      </div>
    </aside>
  )
}
