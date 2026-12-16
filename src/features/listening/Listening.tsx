import { useEffect, useState } from 'react'
import { ChevronLeft, Pause, Play, Repeat, Snail, Volume2 } from 'lucide-react'
import { BackLink } from '@/components/BackLink'
import { Mascot } from '@/components/Mascot'
import { QuizRunner } from '@/components/QuizRunner'
import { Badge, Card, Tabs } from '@/components/ui'
import { listeningItems } from '@/data/listening/items'
import { levelColor, levelLabel } from '@/data/options'
import { useApp } from '@/store/useApp'
import { cn, faNum } from '@/utils/format'
import { audioAvailable, cancelSpeech, speak, speakLines, voiceOf } from '@/utils/speech'
import type { ListeningItem } from '@/types'

const ITEM_EMOJI = ['🎧', '🏙️', '☕', '🚌', '🎓', '🛍️', '💼', '🎬']
const SPEAKER_COLORS = ['from-[#6D4AFF] to-[#2F7BFF]', 'from-[#FF9838] to-[#FF5C7A]', 'from-[#18C8BC] to-[#1FC77A]']

export function Listening({ onBack }: { onBack: () => void }) {
  const [item, setItem] = useState<ListeningItem | null>(null)
  const activity = useApp((s) => s.progress.activity)
  if (item) return <ItemPage item={item} onBack={() => { cancelSpeech(); setItem(null) }} />
  return (
    <div className="space-y-4 px-5 pb-8 pt-4">
      <BackLink onClick={onBack} label="کاوش" />
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-black">شنیداری</h1>
          <p className="mt-1 text-xs leading-6 text-muted">گفت‌وگوهای کوتاه را گوش بده، جای خالی را پر کن و به سؤال‌ها جواب بده. صدای همه گفت‌وگوها همراه برنامه ذخیره شده و بدون اینترنت پخش می‌شود.</p>
        </div>
        <Mascot size={72} mood="happy" />
      </div>
      {!audioAvailable() && <Card className="border-coral text-sm text-coral-dark">پخش صدا روی این دستگاه ممکن نیست. می‌توانی متن را بخوانی و سؤال‌ها را حل کنی، ولی تمرین شنیداری کامل نخواهد بود.</Card>}
      <div className="d-grid-2 grid grid-cols-1 gap-3">
        {listeningItems.map((it, idx) => {
          const best = activity[`listening:${it.id}`]
          const lc = levelColor(it.level)
          return (
            <button key={it.id} className="block w-full text-start" onClick={() => setItem(it)}>
              <Card className="flex items-center gap-3 p-3.5 transition hover:-translate-y-0.5 hover:shadow-lift">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-electric-soft text-xl">{ITEM_EMOJI[idx % ITEM_EMOJI.length]}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate font-extrabold">{it.title}</span>
                    <span className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black text-white" style={{ background: lc }}>{levelLabel(it.level)}</span>
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-muted">{it.fa}</span>
                  <span className="num mt-1 block text-[11px] font-bold text-muted">{faNum(it.lines.length)} جمله · {faNum(it.questions.length)} سؤال</span>
                </span>
                {best !== undefined && <Badge tone={best >= 75 ? 'win' : 'brand'}>{faNum(best)}٪</Badge>}
                <ChevronLeft size={17} className="shrink-0 text-muted" />
              </Card>
            </button>
          )
        })}
      </div>
    </div>
  )
}

type View = 'listen' | 'cloze' | 'quiz'

function ItemPage({ item, onBack }: { item: ListeningItem; onBack: () => void }) {
  const [view, setView] = useState<View>('listen')
  const recordActivity = useApp((s) => s.recordActivity)
  const toast = useApp((s) => s.toast)
  useEffect(() => () => cancelSpeech(), [])
  return (
    <div className="space-y-4 px-5 pb-8 pt-4">
      <BackLink onClick={onBack} label="شنیداری" />
      <div>
        <h1 className="text-2xl font-black">{item.title}</h1>
        <p className="mt-0.5 text-xs text-muted">{item.fa}</p>
      </div>
      <Tabs<View> value={view} onChange={(v) => { cancelSpeech(); setView(v) }} items={[{ id: 'listen', label: 'گوش بده' }, { id: 'cloze', label: 'جای خالی' }, { id: 'quiz', label: 'درک مطلب' }]} />
      {view === 'listen' && <ListenTab item={item} />}
      {view === 'cloze' && <ClozeTab item={item} />}
      {view === 'quiz' && <QuizRunner key={item.id} questions={item.questions} label="درک مطلب" onScore={(pct) => { if (recordActivity(`listening:${item.id}`, pct, 75, 10)) toast('۱۰ امتیاز برای تمرین شنیداری!', 'success') }} />}
    </div>
  )
}

function ListenTab({ item }: { item: ListeningItem }) {
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState<number | null>(null)
  const [slow, setSlow] = useState(false)
  const [showText, setShowText] = useState(false)
  const [showFa, setShowFa] = useState(() => useApp.getState().settings.autoTranslation)
  const speakers = [...new Set(item.lines.map((l) => l.who))]

  const playAll = () => {
    if (playing) { cancelSpeech(); setPlaying(false); setCurrent(null); return }
    setPlaying(true)
    speakLines(item.lines, slow, setCurrent, () => { setPlaying(false); setCurrent(null) })
  }
  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-[1.8rem] bg-gradient-to-br from-[#2F7BFF] via-[#1B1440] to-[#0B0820] p-4 text-white shadow-lift">
        <div className="dots absolute inset-0 opacity-20" />
        <div className="relative flex items-center gap-4">
          <button onClick={playAll} aria-label={playing ? 'توقف' : 'پخش کل گفت‌وگو'}
            className="press grid size-16 shrink-0 place-items-center rounded-full bg-white text-[#1B1440] shadow-[0_6px_0_rgba(0,0,0,0.25)] active:shadow-none">
            {playing ? <Pause size={26} className="fill-current" /> : <Play size={26} className="translate-x-[1px] fill-current" />}
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-black">{playing ? 'در حال پخش…' : 'گفت‌وگو را گوش بده'}</p>
            <div className="mt-2 flex h-6 items-end gap-[3px]" aria-hidden>
              {Array.from({ length: 24 }, (_, i) => (
                <span key={i} className={cn('w-[4px] rounded-full bg-white/80', playing ? 'animate-wave' : 'opacity-30')}
                  style={{ height: `${8 + ((i * 7) % 14)}px`, animationDelay: `${i * 70}ms` }} />
              ))}
            </div>
            <p className="num mt-1 text-[11px] text-white/70">{faNum(item.lines.length)} جمله · {faNum(speakers.length)} گوینده</p>
          </div>
        </div>
        <div className="relative mt-4 flex items-center gap-2">
          <button aria-pressed={slow} onClick={() => setSlow(!slow)}
            className={cn('inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-extrabold transition', slow ? 'bg-white text-[#1B1440]' : 'bg-white/15 text-white')}>
            <Snail size={14} />{slow ? 'پخش آهسته فعال' : 'پخش آهسته'}
          </button>
          <button aria-pressed={showText} onClick={() => setShowText(!showText)}
            className={cn('inline-flex min-h-9 items-center rounded-full px-3 text-xs font-extrabold transition', showText ? 'bg-white text-[#1B1440]' : 'bg-white/15 text-white')}>
            {showText ? 'مخفی کردن متن' : 'نمایش متن'}
          </button>
          <button aria-pressed={showFa} onClick={() => setShowFa(!showFa)}
            className={cn('inline-flex min-h-9 items-center rounded-full px-3 text-xs font-extrabold transition', showFa ? 'bg-white text-[#1B1440]' : 'bg-white/15 text-white')}>
            {showFa ? 'مخفی کردن ترجمه' : 'نمایش ترجمه'}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        {item.lines.map((l, i) => {
          const spIdx = speakers.indexOf(l.who)
          return (
            <Card key={i} className={cn('flex items-center gap-3 p-3 transition', current === i && 'border-brand bg-brand-soft')}>
              <span className={cn('grid size-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-xs font-black text-white shadow-sm', SPEAKER_COLORS[spIdx % SPEAKER_COLORS.length])}>
                {l.who.slice(0, 1)}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-extrabold text-muted">{l.who}</p>
                {showText ? <p className="ltr font-bold leading-7">{l.en}</p> : <p className="text-sm text-muted">جمله {faNum(i + 1)} — برای دیدن متن، «نمایش متن» را بزن</p>}
                {showFa && <p className="mt-0.5 text-xs leading-6 text-muted">{l.fa}</p>}
              </div>
              <button aria-label={`تکرار جمله ${faNum(i + 1)}`} onClick={() => { cancelSpeech(); setPlaying(false); speak(l.en, slow, undefined, voiceOf(speakers, l.who)) }}
                className="press grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-[#4A90FF] to-[#2468F0] text-white shadow-[0_3px_0_#1748B8] active:shadow-none">
                <Repeat size={17} />
              </button>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

function ClozeTab({ item }: { item: ListeningItem }) {
  const [picked, setPicked] = useState<Record<number, string>>({})
  const speakers = [...new Set(item.lines.map((l) => l.who))]
  return (
    <div className="space-y-4">
      <p className="text-sm font-bold text-muted">جمله را گوش بده و کلمه جا افتاده را انتخاب کن.</p>
      {item.cloze.map((c, k) => {
        const line = item.lines[c.line]
        const parts = line.en.split(new RegExp(`\\b${c.word}\\b`, 'i'))
        const chosen = picked[k]
        return (
          <Card key={k} className="space-y-3">
            <div className="flex items-center gap-3">
              <button aria-label="پخش جمله" onClick={() => speak(line.en, false, undefined, voiceOf(speakers, line.who))}
                className="press grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-b from-[#4A90FF] to-[#2468F0] text-white shadow-[0_4px_0_#1748B8] active:shadow-none">
                <Volume2 size={20} />
              </button>
              <p className="ltr text-lg font-black leading-8">{parts[0]}<span className={cn('mx-1 inline-block min-w-16 rounded-lg border-b-4 px-2 text-center', chosen ? (chosen === c.word ? 'border-win bg-win-soft text-win-dark' : 'border-coral bg-coral-soft text-coral-dark') : 'border-line bg-surface2')}>{chosen ?? '\u00A0'}</span>{parts[1]}</p>
            </div>
            <div className="ltr flex flex-wrap gap-2" dir="ltr">
              {c.options.map((o) => {
                const isChosen = chosen === o
                const isRight = chosen === c.word && o === c.word
                return (
                  <button key={o} disabled={chosen === c.word} onClick={() => setPicked({ ...picked, [k]: o })}
                    className={cn('press min-h-11 rounded-xl border-2 px-4 font-bold transition active:shadow-none',
                      isRight ? 'border-win bg-win-soft text-win-dark' : isChosen ? 'border-coral bg-coral-soft text-coral-dark' : 'border-line bg-surface shadow-[0_3px_0_rgb(var(--line))] disabled:opacity-60')}>{o}</button>
                )
              })}
            </div>
            {chosen && chosen !== c.word && <p className="text-sm font-bold text-coral-dark dark:text-[#FF9BAE]">دوباره گوش بده و یک گزینه دیگر امتحان کن.</p>}
            {chosen === c.word && <p className="text-sm font-black text-win-dark dark:text-[#6BE8A8]">درست!</p>}
          </Card>
        )
      })}
    </div>
  )
}
