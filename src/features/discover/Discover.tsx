import { useEffect, useState } from 'react'
import { ArrowRight, Check, ExternalLink, Headphones, Play, Square, Volume2 } from 'lucide-react'
import { Badge, Button, Card } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { QuizRunner } from '@/components/QuizRunner'
import { discoverArticles, freeResources, type DiscoverArticle } from '@/data/discover/articles'
import { useApp } from '@/store/useApp'
import { cancelSpeech, speak } from '@/utils/speech'
import { cn, faNum } from '@/utils/format'
import { levelLabel } from '@/data/options'

const toneOf: Record<string, string> = {
  'علم و طبیعت': 'from-electric to-aqua',
  'تاریخ و فرهنگ': 'from-brand to-electric',
  'زندگی روزمره': 'from-sun to-coral',
}

export function Discover({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState<DiscoverArticle | null>(null)
  const [showFa, setShowFa] = useState(true)
  const [playing, setPlaying] = useState(false)
  const { recordActivity, toast } = useApp()
  const done = useApp((s) => s.progress.activity)

  useEffect(() => () => cancelSpeech(), [])

  const choose = (a: DiscoverArticle) => { cancelSpeech(); setPlaying(false); setOpen(a) }
  const play = () => {
    if (!open) return
    if (playing) { cancelSpeech(); setPlaying(false); return }
    setPlaying(true)
    speak(open.text, false, () => setPlaying(false))
  }
  const openResource = (url: string) => window.open(url, '_blank', 'noopener,noreferrer')

  if (open) {
    const passed = (done[`discover:${open.id}`] ?? 0) >= 75
    return (
      <div className="space-y-5 p-5 pb-8">
        <div className="flex items-center gap-3">
          <button aria-label="بازگشت به کاوش" onClick={() => { cancelSpeech(); setOpen(null) }} className="grid size-10 shrink-0 place-items-center rounded-full bg-surface2 text-ink transition hover:bg-brand-soft"><ArrowRight size={19} /></button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-black">{open.titleFa}</h1>
            <p className="truncate text-[11px] text-muted">{open.title} · {levelLabel(open.level)} · {faNum(open.minutes)} دقیقه</p>
          </div>
        </div>

        <Card className="relative overflow-hidden border-line/70 p-5">
          <div className={cn('absolute -left-10 -top-12 size-36 rounded-full bg-gradient-to-br opacity-20 blur-3xl', toneOf[open.category] ?? 'from-brand to-electric')} />
          <div className="relative flex items-start gap-3">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-electric text-2xl text-white shadow-soft">{open.emoji}</span>
            <div className="min-w-0 flex-1">
              <p className="fa-prose text-sm leading-7">{open.summaryFa}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Badge tone="brand">{open.category}</Badge>
                <span className="text-[10px] text-muted">منبع: {open.source}</span>
                {passed && <Badge tone="win">تکمیل شده ✓</Badge>}
              </div>
            </div>
          </div>
          <div className="relative mt-4 flex gap-2">
            <Button size="sm" icon={playing ? <Square size={14} /> : <Headphones size={15} />} onClick={play}>
              {playing ? 'توقف خوانش' : 'گوش بده'}
            </Button>
            <Button size="sm" variant="soft" onClick={() => setShowFa(!showFa)}>{showFa ? 'پنهان کردن ترجمه' : 'نمایش ترجمه'}</Button>
          </div>
        </Card>

        <Card className="space-y-4 p-5">
          <p dir="ltr" className="reader-text text-left text-[16px] font-medium leading-9 text-ink">{open.text}</p>
          {showFa && <p className="reader-fa border-t border-dashed border-line pt-4 text-[13px] leading-8 text-muted">{open.fa}</p>}
        </Card>

        <Card className="space-y-3 p-4">
          <p className="flex items-center gap-2 text-sm font-black"><Volume2 size={16} className="text-brand" />واژههای کلیدی</p>
          <div className="flex flex-wrap gap-2">
            {open.vocab.map((v) => (
              <button key={v.en} onClick={() => speak(v.en)} className="flex items-center gap-2 rounded-full bg-surface2 px-3 py-1.5 text-xs transition hover:bg-brand-soft">
                <span className="ltr font-bold">{v.en}</span><span className="text-muted">{v.fa}</span>
              </button>
            ))}
          </div>
        </Card>

        <section className="space-y-3">
          <h2 className="text-base font-black">خودت را امتحان کن</h2>
          <QuizRunner key={open.id} questions={open.questions} label="درک مطلب" onScore={(pct) => {
            if (recordActivity(`discover:${open.id}`, pct, 75, open.xp)) toast(`آفرین! ${faNum(open.xp)} امتیاز گرفتی.`, 'success')
          }} />
        </section>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-5 pb-8">
      <header className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <button onClick={onBack} className="mb-2 flex items-center gap-1 text-xs font-bold text-muted"><ArrowRight size={14} />بازگشت</button>
          <h1 className="text-2xl font-black">انگلیسی واقعی</h1>
          <p className="mt-1 text-sm leading-6 text-muted">مطالب کوتاه دو زبانه از دانش آزاد اینترنت — داخل برنامه، حتی آفلاین.</p>
        </div>
        <Mascot size={58} mood="wave" />
      </header>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-black">مطالب خواندنی</h2>
          <Badge tone="brand">{faNum(discoverArticles.length)} مطلب</Badge>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {discoverArticles.map((a) => {
            const ok = (done[`discover:${a.id}`] ?? 0) >= 75
            return (
              <button key={a.id} onClick={() => choose(a)} className="block text-start">
                <Card className="relative h-full overflow-hidden p-4 transition hover:-translate-y-0.5 hover:shadow-lift">
                  <div className={cn('absolute -left-8 -top-8 size-24 rounded-full bg-gradient-to-br opacity-15 blur-2xl', toneOf[a.category] ?? 'from-brand to-electric')} />
                  <div className="relative">
                    <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-electric text-xl text-white shadow-soft">{a.emoji}</span>
                    <h3 className="mt-3 text-sm font-black leading-6">{a.titleFa}</h3>
                    <p className="ltr mt-0.5 truncate text-[10px] text-muted">{a.title}</p>
                    <p className="mt-2 text-[10px] font-bold text-muted">{levelLabel(a.level)} · {faNum(a.minutes)} دقیقه</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className={cn('text-[10px] font-extrabold', ok ? 'text-win-dark' : 'text-brand')}>{ok ? <span className="flex items-center gap-1"><Check size={12} />خوانده شد</span> : 'خواندن + آزمون'}</span>
                      <span className="grid size-7 place-items-center rounded-full bg-surface2 text-muted"><Play size={11} className="fill-current" /></span>
                    </div>
                  </div>
                </Card>
              </button>
            )
          })}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-base font-black"><ExternalLink size={18} className="text-electric" />منابع آزاد برای ادامه یادگیری</h2>
        <p className="text-xs leading-6 text-muted">این لینکها رایگان و معتبرند و داخل مرورگر باز میشوند. محتوای خود برنامه بدون اینترنت هم در دسترس است.</p>
        {freeResources.map((r) => (
          <button key={r.url} onClick={() => openResource(r.url)} className="block w-full text-start">
            <Card className="flex items-center gap-3 p-3.5 transition hover:-translate-y-0.5 hover:shadow-lift">
              <span className={cn('grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-lg text-white shadow-soft', r.tone)}>{r.emoji}</span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-black">{r.titleFa}</p>
                <p className="ltr truncate text-[10px] text-muted">{r.title}</p>
                <p className="mt-0.5 text-[11px] leading-5 text-muted">{r.description}</p>
              </div>
              <ExternalLink size={15} className="shrink-0 text-muted" />
            </Card>
          </button>
        ))}
      </section>
    </div>
  )
}
