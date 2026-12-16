import { ArrowRight } from 'lucide-react'
export function BackLink({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} className="press inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-xs font-extrabold text-muted shadow-soft transition hover:text-ink">
      <ArrowRight size={16} />{label}
    </button>
  )
}
