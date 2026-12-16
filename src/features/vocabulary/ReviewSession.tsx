import { useMemo, useState } from 'react'
import { Sparkles, X } from 'lucide-react'
import { Badge, Button, ProgressBar } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { AudioButtons } from '@/features/lessons/Exercises'
import { categoryEmoji, categoryLabels, wordById } from '@/data/vocabulary/words'
import { levelLabel } from '@/data/options'
import { useApp } from '@/store/useApp'
import { useVocab } from '@/store/useVocab'
import { faNum } from '@/utils/format'
import { previewLabel, type Rating } from './sm2'

const ratings: { id: Rating; label: string; style: string }[] = [
  { id: 'again', label: 'دوباره', style: 'bg-gradient-to-b from-[#FF738D] to-[#F2486A] shadow-[0_4px_0_#B82545]' },
  { id: 'hard', label: 'سخت', style: 'bg-gradient-to-b from-[#FFAD55] to-[#FF8A2A] shadow-[0_4px_0_#C9650C]' },
  { id: 'good', label: 'خوب', style: 'bg-gradient-to-b from-[#2BDD8B] to-[#17B56A] shadow-[0_4px_0_#0D8349]' },
  { id: 'easy', label: 'آسان', style: 'bg-gradient-to-b from-[#4A90FF] to-[#2468F0] shadow-[0_4px_0_#1748B8]' },
]

export function ReviewSession({ ids, title, onClose }: { ids: string[]; title: string; onClose: () => void }) {
  const review = useVocab((s) => s.review)
  const cards = useVocab((s) => s.cards)
  const addXp = useApp((s) => s.addXp)
  const [queue, setQueue] = useState(ids)
  const [revealed, setRevealed] = useState(false)
  const [done, setDone] = useState(0)
  const [finished, setFinished] = useState(false)
  const total = useMemo(() => ids.length, [ids])

  const id = queue[0]
  const word = id ? wordById(id) : undefined
  const card = id ? cards[id] : undefined

  const rate = (r: Rating) => {
    if (!id) return
    review(id, r)
    const rest = queue.slice(1)
    if (r === 'again') rest.push(id)
    else setDone((d) => d + 1)
    setRevealed(false)
    if (rest.length === 0) {
      addXp(Math.min(20, total))
      setFinished(true)
    }
    setQueue(rest)
  }

  if (finished) {
    return (
      <div className="app-bg safe-top absolute inset-0 z-40 flex flex-col items-center justify-center gap-4 p-6 text-center">
        <div className="relative">
          <span className="absolute inset-0 -z-10 scale-125 rounded-full bg-gradient-to-br from-sun/40 to-berry/25 blur-2xl" />
          <Mascot size={140} mood="cheer" />
        </div>
        <h2 className="text-2xl font-black">مرور تمام شد!</h2>
        <p className="max-w-xs leading-8 text-muted">{faNum(total)} کارت مرور شد و {faNum(Math.min(20, total))} امتیاز گرفتی.</p>
        <Button size="lg" onClick={onClose}>بازگشت</Button>
      </div>
    )
  }
  if (!word || !card) return null

  return (
    <div className="app-bg absolute inset-0 z-40 flex flex-col">
      <div className="safe-top flex items-center gap-3 px-4 pt-4">
        <button aria-label="خروج از مرور" onClick={onClose} className="press grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface shadow-soft"><X size={20} /></button>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-muted">
            <span>{title}</span><span className="num">{faNum(done)} از {faNum(total)}</span>
          </div>
          <ProgressBar value={done} max={total} tone="win" className="h-3" />
        </div>
      </div>

      <div className="scroll-y flex flex-1 flex-col items-center justify-center gap-5 px-6 py-6 text-center">
        <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-line/80 bg-surface p-6 shadow-lift">
          <div className="pointer-events-none absolute -right-10 -top-12 size-36 rounded-full bg-brand/10 blur-2xl" />
          <div className="relative flex justify-center gap-1.5">
            <Badge tone="brand">{categoryEmoji[word.category]} {categoryLabels[word.category]}</Badge>
            <Badge tone="sun"><span className="ltr">{levelLabel(word.level)}</span></Badge>
          </div>
          <p className="ltr mt-5 text-4xl font-black leading-tight">{word.en}</p>
          <p className="ltr mt-1.5 text-muted">{word.ipa}</p>
          <div className="mt-4 flex justify-center"><AudioButtons text={word.en} auto /></div>
          {revealed && (
            <div className="mt-5 space-y-2 border-t border-dashed border-line pt-4">
              <p className="text-2xl font-black text-brand-dark dark:text-brand-glow">{word.fa}</p>
              <p className="ltr text-sm font-bold leading-6">{word.example}</p>
              <p className="text-sm leading-6 text-muted">{word.exampleFa}</p>
            </div>
          )}
        </div>
        {!revealed && <p className="text-xs font-bold text-muted">اول خودت معنی را به یاد بیاور، بعد پاسخ را ببین.</p>}
      </div>

      <div className="safe-bottom relative border-t border-line bg-surface px-4 pb-4 pt-4">
        <div className="mx-auto w-full max-w-md">
          {!revealed ? (
            <Button full size="lg" icon={<Sparkles size={18} />} onClick={() => setRevealed(true)}>نمایش پاسخ</Button>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {ratings.map((r) => (
                <button key={r.id} onClick={() => rate(r.id)}
                  className={`press flex min-h-16 flex-col items-center justify-center rounded-2xl text-sm font-extrabold text-white active:shadow-none ${r.style}`}>
                  {r.label}<span className="text-[11px] font-semibold opacity-90">{previewLabel(card, r.id)}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
