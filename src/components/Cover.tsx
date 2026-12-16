import { cn } from '@/utils/format'

export type CoverTone = 'violet' | 'sunset' | 'mint' | 'night' | 'berry' | 'ocean'

export const coverClasses: Record<CoverTone, string> = {
  violet: 'from-[#7C5CFF] via-[#6D4AFF] to-[#3D22B8]',
  sunset: 'from-[#FFB25C] via-[#FF7A59] to-[#E8467C]',
  mint: 'from-[#3EE0C8] via-[#1FC77A] to-[#128A52]',
  night: 'from-[#2A2360] via-[#1B1440] to-[#0E1B45]',
  berry: 'from-[#FF7AD9] via-[#C24DFF] to-[#5B2BD6]',
  ocean: 'from-[#38BDF8] via-[#2F7BFF] to-[#1E3A8A]',
}

/** Original generative cover artwork built from gradients, rings and the emoji motif. */
export function CoverArt({ tone, emoji, className, label, size = 'md' }: { tone: CoverTone; emoji: string; className?: string; label?: string; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <div role="img" aria-label={label} className={cn('relative isolate flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br text-white shadow-lift', coverClasses[tone], className)}>
      <div className="absolute inset-0 dots opacity-25" />
      <div className="absolute -right-6 -top-8 size-24 rounded-full border-[10px] border-white/15" />
      <div className="absolute -bottom-10 -left-8 size-28 rounded-full bg-white/10 blur-sm" />
      <div className="absolute left-3 top-3 size-2 rounded-full bg-white/60" />
      <div className="absolute bottom-4 right-4 size-1.5 rounded-full bg-white/50" />
      <span className={cn('relative drop-shadow-[0_6px_10px_rgba(0,0,0,0.25)]', size === 'sm' ? 'text-3xl' : size === 'lg' ? 'text-7xl' : 'text-5xl')}>{emoji}</span>
    </div>
  )
}

export const coverBg = (tone: CoverTone) => coverClasses[tone]
