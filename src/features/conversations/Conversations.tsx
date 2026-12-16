import { useEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, MessageCircle, RotateCcw, Volume2, X } from 'lucide-react'
import { BackLink } from '@/components/BackLink'
import { Mascot } from '@/components/Mascot'
import { Badge, Button, Card, RingProgress } from '@/components/ui'
import { scenarios } from '@/data/conversations/scenarios'
import { levelColor, levelLabel } from '@/data/options'
import { useApp } from '@/store/useApp'
import { cn, faNum } from '@/utils/format'
import { cancelSpeech, speak } from '@/utils/speech'
import type { Scenario } from '@/types'

const SCENARIO_EMOJI: Record<string, string> = {
  meet: '👋', restaurant: '🍽️', airport: '✈️', doctor: '🩺', shopping: '🛍️', hotel: '🏨', interview: '💼', phone: '📞',
}

export function Conversations({ onBack }: { onBack: () => void }) {
  const [sc, setSc] = useState<Scenario | null>(null)
  const activity = useApp((s) => s.progress.activity)
  if (sc) return <Player key={sc.id} sc={sc} onBack={() => { cancelSpeech(); setSc(null) }} />
  return (
    <div className="space-y-4 px-5 pb-8 pt-4">
      <BackLink onClick={onBack} label="کاوش" />
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-black">مکالمه واقعی</h1>
          <p className="mt-1 text-xs leading-6 text-muted">سناریوهای نوشته‌شده با پاسخ‌های شاخه‌ای. هر انتخاب بازخورد فارسی دارد و همه‌چیز آفلاین کار می‌کند.</p>
        </div>
        <Mascot size={72} mood="wave" />
      </div>
      <div className="d-grid-2 grid grid-cols-1 gap-3">
        {scenarios.map((s) => {
          const best = activity[`conv:${s.id}`]
          const lc = levelColor(s.level)
          return (
            <button key={s.id} className="block w-full text-start" onClick={() => setSc(s)}>
              <Card className="flex items-center gap-3 p-3.5 transition hover:-translate-y-0.5 hover:shadow-lift">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-soft text-2xl">{SCENARIO_EMOJI[s.id] ?? '💬'}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate font-extrabold">{s.title}</span>
                    <span className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-black text-white" style={{ background: lc }}>{levelLabel(s.level)}</span>
                  </span>
                  <span className="mt-0.5 line-clamp-2 block text-xs leading-6 text-muted">{s.description}</span>
                  <span className="num mt-1 block text-[11px] font-bold text-muted">{faNum(s.vocab.length)} واژه کلیدی · {faNum(s.maxScore)} امتیاز کامل</span>
                </span>
                {best !== undefined && <Badge tone={best >= 60 ? 'win' : 'brand'}>{faNum(best)}٪</Badge>}
                <ChevronLeft size={17} className="shrink-0 text-muted" />
              </Card>
            </button>
          )
        })}
      </div>
    </div>
  )
}

interface Turn { who: 'npc' | 'me'; en: string; fa: string; feedback?: string; score?: 0 | 1 | 2 }

function Player({ sc, onBack }: { sc: Scenario; onBack: () => void }) {
  const recordActivity = useApp((s) => s.recordActivity)
  const toast = useApp((s) => s.toast)
  const [node, setNode] = useState(sc.start)
  const [turns, setTurns] = useState<Turn[]>([{ who: 'npc', en: sc.nodes[sc.start].npc[0], fa: sc.nodes[sc.start].npc[1] }])
  const [score, setScore] = useState(0)
  const [showFa, setShowFa] = useState(() => useApp.getState().settings.autoTranslation)
  const endRef = useRef<HTMLDivElement>(null)
  const cur = sc.nodes[node]
  const finished = !cur.choices
  const pct = Math.round((score / sc.maxScore) * 100)

  useEffect(() => { speak(turns[turns.length - 1].en); endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [turns])
  useEffect(() => () => cancelSpeech(), [])
  useEffect(() => {
    if (finished && recordActivity(`conv:${sc.id}`, pct, 60, 10)) toast('۱۰ امتیاز برای مکالمه!', 'success')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished])

  const choose = (c: NonNullable<typeof cur.choices>[number]) => {
    const nxt = sc.nodes[c.next]
    setScore((s) => s + c.score)
    setNode(c.next)
    setTurns((t) => [...t, { who: 'me', en: c.en, fa: c.fa, feedback: c.feedback, score: c.score }, { who: 'npc', en: nxt.npc[0], fa: nxt.npc[1] }])
  }
  const restart = () => { setNode(sc.start); setScore(0); setTurns([{ who: 'npc', en: sc.nodes[sc.start].npc[0], fa: sc.nodes[sc.start].npc[1] }]) }

  return (
    <div className="space-y-4 px-5 pb-8 pt-4">
      <BackLink onClick={onBack} label="مکالمه‌ها" />
      <div className="relative overflow-hidden rounded-[1.8rem] p-4 text-white shadow-lift" style={{ background: `linear-gradient(135deg, rgba(15,10,40,0.34) 0%, rgba(15,10,40,0.52) 100%), linear-gradient(135deg, ${levelColor(sc.level)} 0%, #1B1440 140%)` }}>
        <div className="dots absolute inset-0 opacity-20" />
        <div className="relative flex items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15 text-2xl backdrop-blur">{SCENARIO_EMOJI[sc.id] ?? '💬'}</span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-extrabold text-white/75">مکالمه · سطح <span className={sc.level === 'pre-a1' ? '' : 'ltr'}>{levelLabel(sc.level)}</span></p>
            <h1 className="text-lg font-black">{sc.title}</h1>
          </div>
          <button aria-pressed={showFa} onClick={() => setShowFa(!showFa)}
            className={cn('shrink-0 rounded-full px-3 py-1.5 text-[11px] font-extrabold transition', showFa ? 'bg-white text-[#1B1440]' : 'bg-white/15 text-white')}>
            {showFa ? 'ترجمه روشن' : 'ترجمه خاموش'}
          </button>
        </div>
        <p className="relative mt-2.5 text-xs leading-6 text-white/85">{sc.description}</p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {sc.vocab.map(([en, fa]) => (
          <span key={en} className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-bold shadow-sm">
            <span className="ltr font-black">{en}</span><span className="text-muted">· {fa}</span>
          </span>
        ))}
      </div>

      <div className="space-y-3">
        {turns.map((t, i) => (
          <div key={i} className={cn('flex flex-col gap-1.5', t.who === 'me' ? 'items-end' : 'items-start')}>
            <div className="flex items-end gap-2">
              {t.who === 'npc' && <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-electric text-white shadow-sm"><MessageCircle size={14} /></span>}
              <div className={cn('max-w-[82%] rounded-[1.4rem] px-4 py-3 shadow-soft', t.who === 'me' ? 'rounded-tr-md bg-gradient-to-br from-[#7C5CFF] to-[#4B7BFF] text-white' : 'rounded-tl-md border border-line/80 bg-surface')}>
                <p className="ltr font-bold leading-7">{t.en}</p>
                {showFa && <p className={cn('mt-0.5 text-xs leading-6', t.who === 'me' ? 'text-white/80' : 'text-muted')}>{t.fa}</p>}
                {t.who === 'npc' && (
                  <button aria-label="پخش" onClick={() => speak(t.en)} className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-electric-soft px-2 py-1 text-[11px] font-extrabold text-electric-dark dark:text-[#8BBCFF]">
                    <Volume2 size={14} />پخش
                  </button>
                )}
              </div>
            </div>
            {t.feedback && (
              <p className={cn('flex max-w-[88%] items-start gap-1.5 rounded-2xl px-3 py-2 text-xs font-bold leading-6',
                t.score === 2 ? 'bg-win-soft text-win-dark dark:text-[#6BE8A8]' : t.score === 1 ? 'bg-sun-soft text-sun-dark dark:text-[#FFC078]' : 'bg-coral-soft text-coral-dark dark:text-[#FF9BAE]')}>
                {t.score === 2 ? <Check size={15} className="mt-0.5 shrink-0" /> : <X size={15} className="mt-0.5 shrink-0" />}{t.feedback}
              </p>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {!finished ? (
        <div className="space-y-2">
          <p className="text-xs font-extrabold text-muted">جواب خودت را انتخاب کن:</p>
          {cur.choices!.map((c) => (
            <button key={c.en} onClick={() => choose(c)}
              className="press block min-h-14 w-full rounded-2xl border-2 border-line bg-surface p-3.5 text-start shadow-[0_4px_0_rgb(var(--line))] transition hover:border-brand/50 active:shadow-none">
              <span className="ltr block font-bold">{c.en}</span>
              {showFa && <span className="mt-0.5 block text-xs text-muted">{c.fa}</span>}
            </button>
          ))}
        </div>
      ) : (
        <Card className="flex flex-col items-center gap-3 py-6 text-center">
          <Mascot size={120} mood={pct >= 60 ? 'cheer' : 'think'} />
          <RingProgress value={pct} max={100} size={84} stroke={9} tone={pct >= 60 ? '#1FC77A' : '#FF9838'}>
            <span className="num text-xl font-black">{faNum(pct)}٪</span>
          </RingProgress>
          <p className="text-lg font-black">{faNum(score)} از {faNum(sc.maxScore)} امتیاز</p>
          <p className="max-w-xs text-sm leading-7 text-muted">{pct >= 60 ? 'مکالمه خوبی بود! حالا یک بار دیگر بدون ترجمه امتحان کن.' : 'بازخوردها را بخوان و دوباره امتحان کن؛ هر بار روان‌تر می‌شوی.'}</p>
          <Button icon={<RotateCcw size={17} />} onClick={restart}>شروع دوباره</Button>
        </Card>
      )}
    </div>
  )
}
