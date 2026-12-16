import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Headphones, Pause, Play, RotateCcw, SkipBack, SkipForward, Sparkles, Volume2 } from 'lucide-react'
import { BackLink } from '@/components/BackLink'
import { CoverArt } from '@/components/Cover'
import { QuizRunner } from '@/components/QuizRunner'
import { Badge, Button, Card, ProgressBar, Tabs } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { levelLabel, levelColor } from '@/data/options'
import { podcastEpisodes } from '@/data/podcasts/episodes'
import { useApp } from '@/store/useApp'
import { cn, faNum } from '@/utils/format'
import { audioAvailable, cancelSpeech, speak, speakLineOf } from '@/utils/speech'
import type { PodcastEpisode } from '@/types'

export function episodeMinutes(ep: PodcastEpisode) {
  const words = ep.lines.reduce((n, l) => n + l.en.split(/\s+/).length, 0)
  return Math.max(1, Math.round(words / 125))
}

export function Podcasts({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState<PodcastEpisode | null>(null)
  const [level, setLevel] = useState<'all' | PodcastEpisode['level']>('all')
  const progress = useApp((s) => s.progress.podcasts)
  const profile = useApp((s) => s.profile)
  useEffect(() => () => cancelSpeech(), [])
  if (open) return <EpisodePlayer key={open.id} ep={open} onBack={() => { cancelSpeech(); setOpen(null) }} />

  const list = podcastEpisodes.filter((e) => level === 'all' || e.level === level)
  const featured = podcastEpisodes.find((e) => e.level === profile?.level) ?? podcastEpisodes[1]
  const levels = [...new Set(podcastEpisodes.map((e) => e.level))]
  const doneCount = podcastEpisodes.filter((e) => progress[e.id]?.completed).length

  return (
    <div className="space-y-5 p-5 pb-8">
      <BackLink onClick={onBack} label="کاوش" />
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black">پادکست‌های لینگوآپ</h1>
          <p className="mt-1 text-sm leading-7 text-muted">انگلیسی واقعی را با موضوع‌های جذاب گوش بده؛ همراه متن، ترجمه، واژه‌ها و آزمونک.</p>
        </div>
        <Badge tone="berry" className="shrink-0"><Headphones size={12} />{faNum(doneCount)} از {faNum(podcastEpisodes.length)}</Badge>
      </div>

      {!audioAvailable() && <Card className="border-coral text-sm leading-7 text-coral-dark">پخش صدا در این دستگاه ممکن نیست؛ می‌توانی متن و ترجمه را بخوانی و آزمونک را حل کنی.</Card>}

      {/* Featured */}
      <button onClick={() => setOpen(featured)} className="block w-full text-start">
        <div className="mesh-hero relative overflow-hidden rounded-[2rem] p-5 text-white shadow-lift">
          <div className="dots absolute inset-0 opacity-20" />
          <div className="absolute -left-10 -top-10 size-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex items-center gap-4">
            <CoverArt tone={featured.cover} emoji={featured.emoji} className="size-24 rounded-3xl border-2 border-white/25" size="md" label={featured.titleFa} />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-extrabold text-white/75">پیشنهاد ویژه برای سطح تو · {featured.show}</p>
              <h2 className="mt-1 text-xl font-black leading-8">{featured.titleFa}</h2>
              <p className="mt-1 line-clamp-2 text-xs leading-6 text-white/80">{featured.description}</p>
              <div className="mt-2 flex items-center gap-2 text-[11px] font-bold">
                <span className="rounded-full bg-white/20 px-2 py-0.5">{faNum(episodeMinutes(featured))} دقیقه</span>
                <span className="rounded-full bg-white/20 px-2 py-0.5 ltr">{levelLabel(featured.level)}</span>
              </div>
            </div>
          </div>
          <div className="relative mt-4 flex items-center justify-center gap-2 rounded-2xl bg-white/20 py-3 text-sm font-black backdrop-blur-sm">
            <Play size={18} className="fill-white" /> شروع گوش دادن
          </div>
        </div>
      </button>

      {/* Filters */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        <FilterChip active={level === 'all'} onClick={() => setLevel('all')}>همه سطح‌ها</FilterChip>
        {levels.map((l) => (
          <FilterChip key={l} active={level === l} onClick={() => setLevel(l)}><span className="ltr">{levelLabel(l)}</span></FilterChip>
        ))}
      </div>

      <div className="space-y-3">
        {list.map((ep) => {
          const p = progress[ep.id]
          const pct = p?.completed ? 100 : p?.line ? Math.round((p.line / ep.lines.length) * 100) : 0
          return (
            <button key={ep.id} onClick={() => setOpen(ep)} className="block w-full text-start">
              <Card className="group flex items-center gap-3.5 p-3.5 transition hover:-translate-y-0.5 hover:shadow-lift">
                <CoverArt tone={ep.cover} emoji={ep.emoji} className="size-[74px] rounded-2xl" size="sm" label={ep.titleFa} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-[11px] font-bold text-muted">{ep.show}</span>
                    <span className="rounded-full px-2 py-0.5 text-[10px] font-black text-white" style={{ background: levelColor(ep.level) }}>{levelLabel(ep.level)}</span>
                  </div>
                  <p className="mt-0.5 truncate font-black">{ep.titleFa}</p>
                  <p className="ltr truncate text-[11px] text-muted">{ep.title}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <ProgressBar value={pct} tone="brand" className="h-1.5 flex-1" showGlow={false} />
                    <span className="shrink-0 text-[10px] font-bold text-muted">{p?.completed ? 'گوش داده‌ای' : `${faNum(episodeMinutes(ep))} دقیقه`}</span>
                  </div>
                </div>
                <span className={cn('grid size-10 shrink-0 place-items-center rounded-full text-white shadow-md transition group-hover:scale-105', p?.completed ? 'bg-win' : 'bg-gradient-to-br from-brand to-electric')}>
                  {p?.completed ? <CheckCircle2 size={18} /> : <Play size={16} className="fill-white" />}
                </span>
              </Card>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={active}
      className={cn('min-h-9 shrink-0 rounded-full border px-4 text-xs font-extrabold transition', active ? 'border-transparent bg-gradient-to-l from-brand to-electric text-white shadow-glow' : 'border-line bg-surface text-muted')}>
      {children}
    </button>
  )
}

type PlayerTab = 'transcript' | 'notes' | 'quiz'

function EpisodePlayer({ ep, onBack }: { ep: PodcastEpisode; onBack: () => void }) {
  const { settings, progress, savePodcast, recordActivity, track, toast } = useApp()
  const saved = progress.podcasts[ep.id]
  const [idx, setIdx] = useState(Math.min(saved?.line ?? 0, ep.lines.length - 1))
  const [playing, setPlaying] = useState(false)
  const [slow, setSlow] = useState(false)
  const [tab, setTab] = useState<PlayerTab>('transcript')
  const [showFa, setShowFa] = useState(settings.autoTranslation)
  const [finished, setFinished] = useState(!!saved?.completed)
  const lineRefs = useRef<Record<number, HTMLDivElement | null>>({})
  const playingRef = useRef(false)
  const slowRef = useRef(false)

  const speakers = useMemo(() => [...new Set(ep.lines.map((l) => l.who))], [ep])
  const pct = finished ? 100 : Math.round(((idx + (playing ? 0.4 : 0)) / ep.lines.length) * 100)

  useEffect(() => () => { cancelSpeech(); playingRef.current = false }, [])
  useEffect(() => { lineRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }) }, [idx])

  const markListened = () => {
    const cur = useApp.getState().progress.podcasts[ep.id]
    if (!cur?.completed) {
      savePodcast(ep.id, { completed: true, line: ep.lines.length - 1 })
      track('podcasts', 1)
      const bonus = Math.round(ep.xp / 2)
      if (recordActivity(`podcast-listen:${ep.id}`, 100, 100, bonus)) toast(`آفرین! ${faNum(bonus)} امتیاز برای گوش دادن کامل`, 'success')
    }
    setFinished(true)
  }

  const playFrom = (i: number) => {
    const start = Math.max(0, Math.min(ep.lines.length - 1, i))
    cancelSpeech()
    setIdx(start)
    setPlaying(true)
    playingRef.current = true
    savePodcast(ep.id, { line: start, listenedSeconds: (saved?.listenedSeconds ?? 0) + 8 })
    speakLineOf(ep.lines, start, slowRef.current, () => {
      if (!playingRef.current) return
      if (start + 1 < ep.lines.length) {
        window.setTimeout(() => { if (playingRef.current) playFrom(start + 1) }, 220)
      } else {
        playingRef.current = false
        setPlaying(false)
        markListened()
      }
    })
  }

  const pause = () => { cancelSpeech(); playingRef.current = false; setPlaying(false) }
  const toggle = () => {
    if (playing) pause()
    else playFrom(finished ? 0 : idx)
  }
  const changeSpeed = (s: boolean) => {
    setSlow(s); slowRef.current = s
    if (playing) { cancelSpeech(); window.setTimeout(() => { if (playingRef.current) playFrom(idx) }, 50) }
  }

  return (
    <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} className="space-y-4 p-5 pb-8">
      <div className="flex items-center justify-between">
        <BackLink onClick={onBack} label="پادکست‌ها" />
        <Badge tone="berry"><Headphones size={12} />{faNum(episodeMinutes(ep))} دقیقه</Badge>
      </div>

      {/* Player hero */}
      <div className={cn('relative overflow-hidden rounded-[2rem] p-5 text-white shadow-lift', ep.cover === 'sunset' ? 'mesh-sunset' : ep.cover === 'mint' ? 'mesh-mint' : ep.cover === 'night' ? 'mesh-night' : ep.cover === 'berry' ? 'mesh-berry' : 'mesh-hero')}>
        <div className="dots absolute inset-0 opacity-20" />
        <div className="relative flex items-center gap-4">
          <motion.div animate={playing ? { rotate: [0, 2, -2, 0] } : {}} transition={{ repeat: Infinity, duration: 3 }}>
            <CoverArt tone={ep.cover} emoji={ep.emoji} className="size-24 rounded-[1.6rem] border-2 border-white/25" size="md" label={ep.titleFa} />
          </motion.div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-extrabold text-white/75">{ep.show} · {ep.category}</p>
            <h1 className="mt-1 text-xl font-black leading-8">{ep.titleFa}</h1>
            <p className="ltr text-xs text-white/70">{ep.title}</p>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold ltr">{levelLabel(ep.level)}</span>
              {ep.hosts.map((h, i) => <span key={h} className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold ltr">{i === 0 ? '🎙' : '🎤'} {h}</span>)}
            </div>
          </div>
        </div>

        {/* Waveform */}
        <div className="relative mt-5 flex h-12 items-center justify-center gap-1" aria-hidden>
          {Array.from({ length: 38 }).map((_, i) => {
            const h = 18 + ((i * 37) % 70)
            return <motion.span key={i} className="w-1 rounded-full bg-white/75" animate={playing ? { height: [h * 0.35, h, h * 0.5, h * 0.9, h * 0.35] } : { height: Math.max(6, h * 0.28) }}
              transition={playing ? { repeat: Infinity, duration: 1.4 + (i % 5) * 0.12, ease: 'easeInOut', delay: (i % 7) * 0.07 } : { duration: 0.3 }} />
          })}
        </div>

        <div className="relative mt-4">
          <ProgressBar value={pct} className="h-2 [&>div]:bg-white [&>div]:shadow-none" showGlow={false} />
          <div className="mt-1.5 flex justify-between text-[10px] font-bold text-white/75">
            <span>جمله {faNum(idx + 1)} از {faNum(ep.lines.length)}</span>
            <span>{playing ? 'در حال پخش' : finished ? 'کامل گوش دادی' : 'متوقف'}</span>
          </div>
        </div>

        <div className="relative mt-4 flex items-center justify-between gap-2">
          <button aria-label="جمله قبل" onClick={() => playFrom(idx - 1)} disabled={idx === 0} className="grid size-11 place-items-center rounded-full bg-white/15 text-white transition active:scale-90 disabled:opacity-35"><SkipBack size={18} /></button>
          <button aria-label="جمله بعد" onClick={() => playFrom(idx + 1)} disabled={idx >= ep.lines.length - 1} className="grid size-11 place-items-center rounded-full bg-white/15 text-white transition active:scale-90 disabled:opacity-35"><SkipForward size={18} /></button>
          <button aria-label={playing ? 'توقف پخش' : 'پخش پادکست'} onClick={toggle}
            className="grid size-16 place-items-center rounded-full bg-white text-brand-dark shadow-[0_8px_0_rgba(0,0,0,0.18)] transition active:translate-y-1 active:shadow-none">
            {playing ? <Pause size={26} className="fill-brand-dark" /> : finished ? <RotateCcw size={24} /> : <Play size={26} className="fill-brand-dark translate-x-[-1px]" />}
          </button>
          <div className="flex overflow-hidden rounded-full bg-white/15 p-0.5 text-[11px] font-extrabold">
            <button onClick={() => changeSpeed(false)} className={cn('min-h-8 rounded-full px-3 transition', !slow && 'bg-white text-brand-dark')}>عادی</button>
            <button onClick={() => changeSpeed(true)} className={cn('min-h-8 rounded-full px-3 transition', slow && 'bg-white text-brand-dark')}>آهسته</button>
          </div>
          <button aria-label={showFa ? 'مخفی کردن ترجمه' : 'نمایش ترجمه'} onClick={() => setShowFa(!showFa)} className={cn('grid h-11 min-w-11 place-items-center rounded-full px-3 text-[11px] font-extrabold transition', showFa ? 'bg-white text-brand-dark' : 'bg-white/15 text-white')}>ترجمه</button>
        </div>
      </div>

      {finished && (
        <Card className="flex items-center gap-3 border-win/40 bg-win-soft">
          <Mascot size={54} mood="cheer" float={false} />
          <div className="flex-1">
            <p className="text-sm font-black text-win-dark">این قسمت را کامل گوش دادی!</p>
            <p className="text-xs leading-6 text-win-dark/80">حالا آزمونک را بزن تا امتیاز کامل بگیری و واژه‌های جدید را تثبیت کنی.</p>
          </div>
          <Button size="sm" variant="success" onClick={() => setTab('quiz')}>آزمونک</Button>
        </Card>
      )}

      <Tabs<PlayerTab> value={tab} onChange={setTab} items={[{ id: 'transcript', label: 'متن گفت‌وگو' }, { id: 'notes', label: 'واژه‌ها و خلاصه' }, { id: 'quiz', label: 'آزمونک' }]} />

      {tab === 'transcript' && (
        <div className="space-y-2.5">
          {ep.lines.map((l, i) => {
            const active = i === idx
            const side = speakers.indexOf(l.who) === 0
            return (
              <div key={i} ref={(el) => { lineRefs.current[i] = el }} onClick={() => playFrom(i)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') playFrom(i) }}
                className={cn('cursor-pointer rounded-[1.4rem] border p-3.5 transition', active ? 'border-brand/40 bg-brand-soft shadow-soft' : 'border-line bg-surface hover:border-brand/25')}>
                <div className="flex items-start gap-3">
                  <span className={cn('grid size-9 shrink-0 place-items-center rounded-full text-[11px] font-black text-white shadow-sm', side ? 'bg-gradient-to-br from-brand to-[#9B7BFF]' : 'bg-gradient-to-br from-electric to-aqua')}>{l.who.slice(0, 1)}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="ltr text-[11px] font-extrabold text-muted">{l.who}</span>
                      {active && playing ? <span className="flex items-center gap-1 text-[10px] font-bold text-brand"><Volume2 size={12} />در حال خواندن</span> : <Play size={13} className="text-muted/50" />}
                    </div>
                    <p className={cn('ltr mt-1 text-[15px] font-bold leading-7', active ? 'text-ink' : 'text-ink/85')}>{l.en}</p>
                    {showFa && <p className="mt-1 text-[13px] leading-7 text-muted">{l.fa}</p>}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {tab === 'notes' && (
        <div className="space-y-4">
          <Card className="space-y-2 bg-gradient-to-br from-brand-soft to-electric-soft">
            <h2 className="flex items-center gap-2 font-black"><Sparkles size={17} className="text-brand" />خلاصه قسمت</h2>
            <p className="text-sm leading-8">{ep.summaryFa}</p>
          </Card>
          <Card className="space-y-3">
            <h2 className="font-black">واژه‌ها و عبارت‌های کلیدی</h2>
            {ep.vocab.map((v) => (
              <div key={v.en} className="flex items-start gap-3 rounded-2xl bg-surface2 p-3">
                <button aria-label={`پخش ${v.en}`} onClick={() => { cancelSpeech(); speak(v.en) }} className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-electric text-white shadow-sm"><Volume2 size={15} /></button>
                <div>
                  <p className="ltr font-extrabold">{v.en}</p>
                  <p className="text-sm text-muted">{v.fa}{v.note ? ` — ${v.note}` : ''}</p>
                </div>
              </div>
            ))}
          </Card>
        </div>
      )}

      {tab === 'quiz' && (
        <div>
          <p className="mb-3 text-xs leading-6 text-muted">به سؤال‌ها جواب بده تا ببینی چقدر از این قسمت را فهمیده‌ای. نمره ۷۵٪ یا بالاتر امتیاز کامل می‌دهد.</p>
          <QuizRunner key={ep.id} questions={ep.questions} label="آزمونک پادکست" onScore={(p) => {
            const first = recordActivity(`podcast:${ep.id}`, p, 75, ep.xp)
            if (p >= 60) {
              const cur = useApp.getState().progress.podcasts[ep.id]
              if (!cur?.completed) { savePodcast(ep.id, { completed: true }); track('podcasts', 1); setFinished(true) }
            }
            if (first) toast(`${faNum(ep.xp)} امتیاز برای آزمونک پادکست!`, 'success')
            else if (p >= 75) toast('آفرین! دوباره هم درست جواب دادی.', 'success')
          }} />
        </div>
      )}
    </motion.div>
  )
}
