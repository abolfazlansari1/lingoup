import { BookOpen, Compass, Home, Library, UserRound } from 'lucide-react'
import { cn, haptic } from '@/utils/format'
import { useApp } from '@/store/useApp'
import type { MainTab } from '@/store/useUi'

export type TabId = MainTab
const items: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'خانه', icon: Home },
  { id: 'path', label: 'مسیر', icon: BookOpen },
  { id: 'explore', label: 'کاوش', icon: Compass },
  { id: 'vocab', label: 'واژگان', icon: Library },
  { id: 'profile', label: 'پروفایل', icon: UserRound },
]

export function BottomNav({ tab, onChange }: { tab: TabId; onChange: (t: TabId) => void }) {
  const haptics = useApp((s) => s.settings.haptics)
  return (
    <nav aria-label="ناوبری اصلی" className="safe-bottom relative z-30 px-3 pb-2">
      <div className="glass-strong flex items-end justify-between rounded-[1.8rem] border border-line/70 px-1.5 pb-1.5 pt-2 shadow-[0_-8px_30px_-18px_rgba(40,20,100,0.35)]">
        {items.map(({ id, label, icon: Icon }) => {
          const active = tab === id
          const center = id === 'explore'
          return (
            <button key={id} aria-current={active ? 'page' : undefined} onClick={() => { if (haptics) haptic(); onChange(id) }}
              className="group relative flex min-h-[54px] flex-1 flex-col items-center justify-end gap-0.5">
              <span className={cn('grid place-items-center transition-all duration-200',
                center ? 'mb-0.5 size-12 -translate-y-2 rounded-[1.1rem] bg-gradient-to-br from-brand to-electric text-white shadow-[0_8px_18px_-6px_rgba(109,74,255,0.75)] ring-4 ring-surface' : 'size-9 rounded-2xl',
                !center && active && 'bg-gradient-to-br from-brand to-[#8B6CFF] text-white shadow-[0_6px_14px_-6px_rgba(109,74,255,0.8)] ring-4 ring-brand/10',
                !center && !active && 'text-muted group-hover:text-ink')}>
                <Icon size={center ? 22 : 20} strokeWidth={active || center ? 2.5 : 2} />
              </span>
              <span className={cn('text-[10px] font-extrabold transition-colors', active ? 'text-brand' : center ? 'text-brand/80' : 'text-muted')}>{label}</span>
              {active && !center && <span className="absolute -bottom-0.5 h-1 w-5 rounded-full bg-gradient-to-l from-brand to-electric" />}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
