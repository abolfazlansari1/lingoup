import { type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { cn } from '@/utils/format'
import { useApp } from '@/store/useApp'

type Variant = 'primary' | 'electric' | 'accent' | 'success' | 'danger' | 'ghost' | 'soft' | 'glass'
const variants: Record<Variant, string> = {
  primary: 'bg-gradient-to-b from-[#7C5CFF] to-[#5B3BE6] text-white shadow-[0_5px_0_#3D22B8,0_14px_28px_-12px_rgba(109,74,255,0.7)]',
  electric: 'bg-gradient-to-b from-[#4A90FF] to-[#2468F0] text-white shadow-[0_5px_0_#1748B8,0_14px_28px_-12px_rgba(47,123,255,0.7)]',
  accent: 'bg-gradient-to-b from-[#FFAD55] to-[#FF8A2A] text-white shadow-[0_5px_0_#C9650C,0_14px_28px_-12px_rgba(255,152,56,0.7)]',
  success: 'bg-gradient-to-b from-[#2BDD8B] to-[#17B56A] text-white shadow-[0_5px_0_#0D8349,0_14px_28px_-12px_rgba(31,199,122,0.7)]',
  danger: 'bg-gradient-to-b from-[#FF738D] to-[#F2486A] text-white shadow-[0_5px_0_#B82545,0_14px_28px_-12px_rgba(255,92,122,0.7)]',
  ghost: 'bg-surface text-ink border-2 border-line shadow-[0_4px_0_rgb(var(--line))]',
  soft: 'bg-brand-soft text-brand-dark dark:text-brand-glow shadow-[0_4px_0_rgb(var(--line))]',
  glass: 'bg-white/15 text-white border border-white/25 backdrop-blur-md shadow-[0_4px_0_rgba(0,0,0,0.12)]',
}

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  full?: boolean
  icon?: ReactNode
  size?: 'sm' | 'md' | 'lg'
}
export function Button({ variant = 'primary', full, icon, className, children, disabled, size = 'md', ...rest }: BtnProps) {
  return (
    <button
      disabled={disabled}
      className={cn(
        'press inline-flex items-center justify-center gap-2 rounded-2xl font-extrabold tracking-tight',
        size === 'sm' ? 'min-h-10 px-4 text-sm' : size === 'lg' ? 'min-h-14 px-6 text-base' : 'min-h-12 px-5 text-sm',
        'active:shadow-none',
        variants[variant], full && 'w-full',
        disabled && 'cursor-not-allowed opacity-45 active:translate-y-0 active:shadow-none',
        className,
      )}
      {...rest}
    >
      {icon}{children}
    </button>
  )
}

export function Card({ className, children, ...rest }: { className?: string; children: ReactNode } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('rounded-[1.7rem] border border-line/80 bg-surface p-4 shadow-soft', className)} {...rest}>
      {children}
    </div>
  )
}

export function ProgressBar({ value, max = 100, tone = 'brand', className, showGlow = true }: { value: number; max?: number; tone?: 'brand' | 'win' | 'sun' | 'coral' | 'electric'; className?: string; showGlow?: boolean }) {
  const pct = Math.min(100, Math.max(0, max ? (value / max) * 100 : 0))
  const color = {
    brand: 'bg-gradient-to-l from-brand via-[#7C5CFF] to-electric',
    win: 'bg-gradient-to-l from-win to-[#6BE8A8]',
    sun: 'bg-gradient-to-l from-sun to-[#FFD36B]',
    coral: 'bg-gradient-to-l from-coral to-[#FF9BAE]',
    electric: 'bg-gradient-to-l from-electric to-[#7DB7FF]',
  }[tone]
  return (
    <div role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} className={cn('h-3 overflow-hidden rounded-full bg-surface2 ring-1 ring-inset ring-black/[0.03] dark:ring-white/[0.04]', className)}>
      <motion.div
        className={cn('relative h-full rounded-full', color, showGlow && 'shadow-[0_0_14px_rgba(109,74,255,0.45)]')}
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      >
        <span className="absolute inset-x-1 top-[2px] h-[3px] rounded-full bg-white/35" />
        {showGlow && <span className="shine absolute inset-0 animate-shimmer rounded-full opacity-70" />}
      </motion.div>
    </div>
  )
}

export function RingProgress({ value, max = 100, size = 84, stroke = 9, tone = '#6D4AFF', track = 'rgb(var(--surface-2))', children }: { value: number; max?: number; size?: number; stroke?: number; tone?: string; track?: string; children?: ReactNode }) {
  const pct = Math.min(100, Math.max(0, max ? (value / max) * 100 : 0))
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="ring-progress">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <motion.circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={tone} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c}
          initial={false} animate={{ strokeDashoffset: c - (pct / 100) * c }} transition={{ type: 'spring', stiffness: 100, damping: 20 }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  )
}

type Tone = 'brand' | 'win' | 'sun' | 'coral' | 'electric' | 'aqua' | 'berry' | 'neutral'
const badgeTones: Record<Tone, string> = {
  brand: 'bg-brand-soft text-brand-dark dark:text-brand-glow',
  win: 'bg-win-soft text-win-dark dark:text-[#6BE8A8]',
  sun: 'bg-sun-soft text-sun-dark dark:text-[#FFC078]',
  coral: 'bg-coral-soft text-coral-dark dark:text-[#FF9BAE]',
  electric: 'bg-electric-soft text-electric-dark dark:text-[#8BBCFF]',
  aqua: 'bg-aqua-soft text-[#0B8B83] dark:text-[#6BE8E0]',
  berry: 'bg-berry-soft text-[#B4278A] dark:text-[#FF9BE2]',
  neutral: 'bg-surface2 text-muted',
}
export function Badge({ children, tone = 'brand', className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold leading-none', badgeTones[tone], className)}>{children}</span>
}

export function IconBubble({ children, tone = 'brand', size = 'md', className }: { children: ReactNode; tone?: Tone; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  return (
    <span className={cn('inline-grid shrink-0 place-items-center rounded-2xl', size === 'sm' ? 'size-9' : size === 'lg' ? 'size-14' : 'size-11', badgeTones[tone], className)}>
      {children}
    </span>
  )
}

export function Modal({ open, onClose, title, children, size = 'md' }: { open: boolean; onClose: () => void; title: string; children: ReactNode; size?: 'md' | 'lg' }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="absolute inset-0 z-50 flex items-end justify-center bg-[#0B0818]/60 p-0 backdrop-blur-sm sm:items-center sm:p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-label={title}
            className={cn('safe-bottom max-h-[88%] w-full overflow-hidden rounded-t-[2.2rem] border border-line bg-surface shadow-lift sm:rounded-[2.2rem]', size === 'lg' ? 'sm:max-w-lg' : 'sm:max-w-sm')}
            initial={{ y: 70, opacity: 0.6, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 50, opacity: 0 }} transition={{ type: 'spring', stiffness: 320, damping: 30 }} onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-line sm:hidden" />
            <div className="flex items-center justify-between px-5 pb-2 pt-3">
              <h2 className="text-lg font-black">{title}</h2>
              <button aria-label="بستن" onClick={onClose} className="grid size-10 place-items-center rounded-full bg-surface2 text-muted transition hover:text-ink"><X size={18} /></button>
            </div>
            <div className="scroll-y max-h-[72vh] px-5 pb-6 pt-2">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Tabs<T extends string>({ items, value, onChange, className }: { items: { id: T; label: string; icon?: ReactNode }[]; value: T; onChange: (v: T) => void; className?: string }) {
  return (
    <div role="tablist" className={cn('no-scrollbar flex gap-1 overflow-x-auto rounded-2xl bg-surface2 p-1.5', className)}>
      {items.map((it) => (
        <button key={it.id} role="tab" aria-selected={value === it.id} onClick={() => onChange(it.id)}
          className={cn('flex min-h-10 flex-1 shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-extrabold transition-all',
            value === it.id ? 'bg-surface text-brand shadow-[0_4px_12px_-4px_rgba(56,32,130,0.25)]' : 'text-muted hover:text-ink')}>
          {it.icon}{it.label}
        </button>
      ))}
    </div>
  )
}

export function TextField({ label, className, ...rest }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold text-muted">{label}</span>
      <input className={cn('min-h-12 w-full rounded-2xl border-2 border-line bg-surface px-4 font-semibold outline-none transition placeholder:text-muted/60 focus:border-brand focus:ring-4 focus:ring-brand/10', className)} {...rest} />
    </label>
  )
}

export function Select<T extends string | number>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-muted">{label}</span>
      <select value={value} onChange={(e) => { const o = options.find((x) => String(x.value) === e.target.value); if (o) onChange(o.value) }}
        className="min-h-12 w-full rounded-2xl border-2 border-line bg-surface px-3 font-bold outline-none transition focus:border-brand">
        {options.map((o) => <option key={String(o.value)} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  )
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      className={cn('relative h-8 w-14 shrink-0 rounded-full transition-colors duration-200', checked ? 'bg-gradient-to-l from-brand to-electric shadow-[0_0_14px_rgba(109,74,255,0.35)]' : 'bg-line')}>
      <span className={cn('absolute top-1 size-6 rounded-full bg-white shadow-md transition-all duration-200', checked ? 'right-1' : 'right-7')} />
    </button>
  )
}

export function Tooltip({ text, children }: { text: string; children: ReactNode }) {
  const [show, setShow] = useState(false)
  return (
    <span className="relative inline-flex" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)} onFocus={() => setShow(true)} onBlur={() => setShow(false)}>
      {children}
      {show && <span role="tooltip" className="absolute -top-10 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-xl bg-ink px-3 py-1.5 text-xs font-bold text-bg shadow-lg">{text}</span>}
    </span>
  )
}

export function EmptyState({ icon, title, text, action }: { icon: ReactNode; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
      <div className="relative grid size-20 place-items-center rounded-[1.6rem] bg-gradient-to-br from-brand-soft to-electric-soft text-brand">
        <span className="absolute -right-1 -top-1 size-4 rounded-full bg-sun/70" />
        <span className="absolute -bottom-1 -left-1 size-3 rounded-full bg-berry/50" />
        {icon}
      </div>
      <h3 className="text-lg font-black">{title}</h3>
      <p className="max-w-xs text-sm leading-7 text-muted">{text}</p>
      {action}
    </div>
  )
}

export function SectionHeader({ title, subtitle, icon, action }: { title: string; subtitle?: string; icon?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div className="min-w-0">
        <h2 className="flex items-center gap-2 text-base font-black">{icon}{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function StatPill({ icon, value, tone = 'brand', label }: { icon: ReactNode; value: string | number; tone?: Tone; label?: string }) {
  return (
    <span aria-label={label} className={cn('inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-sm font-black', badgeTones[tone])}>
      {icon}<span className="num">{value}</span>
    </span>
  )
}

export function Toasts() {
  const toasts = useApp((s) => s.toasts)
  const dismiss = useApp((s) => s.dismissToast)
  const tone = { success: 'bg-gradient-to-l from-win to-[#18B56C]', error: 'bg-gradient-to-l from-coral to-[#E63E60]', info: 'bg-gradient-to-l from-brand to-electric' }
  const icons = { success: <CheckCircle2 size={18} />, error: <XCircle size={18} />, info: <Info size={18} /> }
  return (
    <div className="pointer-events-none absolute inset-x-0 top-3 z-[80] flex flex-col items-center gap-2 px-4" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.button key={t.id} initial={{ y: -24, opacity: 0, scale: 0.95 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.95 }} onClick={() => dismiss(t.id)}
            className={cn('pointer-events-auto flex max-w-full items-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold text-white shadow-lift', tone[t.tone])}>
            {icons[t.tone]}<span>{t.text}</span>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  )
}
