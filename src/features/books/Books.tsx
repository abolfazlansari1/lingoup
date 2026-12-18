import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { AArrowDown, AArrowUp, BookOpen, Bookmark, CheckCircle2, ChevronLeft, ChevronRight, Headphones, Languages, Pause, Play, Sparkles, Square, Volume2 } from 'lucide-react'
import { BackLink } from '@/components/BackLink'
import { CoverArt } from '@/components/Cover'
import { Mascot } from '@/components/Mascot'
import { QuizRunner } from '@/components/QuizRunner'
import { Badge, Button, Card, ProgressBar } from '@/components/ui'
import { levelLabel, levelColor } from '@/data/options'
import { books } from '@/data/books/library'
import { useApp } from '@/store/useApp'
import { cn, faNum } from '@/utils/format'
import { audioAvailable, cancelSpeech, speak } from '@/utils/speech'
import type { Book } from '@/types'

export function Books({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState<Book | null>(null)
  const [level, setLevel] = useState<'all' | Book['level']>('all')
  const profile = useApp((s) => s.profile)
  const saved = useApp((s) => s.progress.books)
  useEffect(() => () => cancelSpeech(), [])
  if (open) return <Reader key={open.id} book={open} onBack={() => { cancelSpeech(); setOpen(null) }} />

  const list = books.filter((b) => level === 'all' || b.level === level)
  const featured = books.find((b) => b.level === profile?.level) ?? books[1]
  const levels = [...new Set(books.map((b) => b.level))]
  const finished = books.filter((b) => saved[b.id]?.completed).length

  return (
    <div className="space-y-5 p-5 pb-8">
      <BackLink onClick={onBack} label="کاوش" />
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black">کتابخانه داستان</h1>
          <p className="mt-1 text-sm leading-7 text-muted">رمان‌ها و داستان‌های کوتاهِ سطح‌بندی‌شده؛ بخوان، گوش بده و ترجمه فارسی را کنار متن ببین.</p>
        </div>
        <Badge tone="sun" className="shrink-0"><BookOpen size={12} />{faNum(finished)} از {faNum(books.length)}</Badge>
      </div>

      {/* Featured book */}
      <button onClick={() => setOpen(featured)} className="block w-full text-start">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-surface to-brand-soft p-5 shadow-soft">
          <div className="absolute -left-12 -top-12 size-44 rounded-full bg-brand/15 blur-2xl" />
          <div className="relative flex items-center gap-4">
            <div className="relative">
              <CoverArt tone={featured.cover} emoji={featured.emoji} className="h-36 w-[104px] rounded-r-2xl rounded-l-md border-r-4 border-black/20" size="md" label={featured.titleFa} />
              <span className="absolute -right-1 top-2 h-32 w-1 rounded-full bg-black/15 blur-[1px]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-extrabold text-brand">پیشنهاد کتابخانه برای سطح تو</p>
              <h2 className="mt-1 text-lg font-black leading-8">{featured.titleFa}</h2>
              <p className="ltr text-xs font-bold text-muted">{featured.title}</p>
              <p className="mt-2 line-clamp-3 text-xs leading-6 text-muted">{featured.description}</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <span className="rounded-full px-2 py-0.5 text-[10px] font-black text-white" style={{ background: levelColor(featured.level) }}>{levelLabel(featured.level)}</span>
                <Badge tone="neutral">{featured.genre}</Badge>
                <Badge tone="aqua"><Headphones size={11} />{faNum(featured.minutes)} دقیقه</Badge>
              </div>
            </div>
          </div>
          <div className="relative mt-4 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-brand to-electric py-3 text-sm font-black text-white shadow-glow">
            <BookOpen size={17} /> شروع خواندن
          </div>
        </div>
      </button>

      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        <Chip active={level === 'all'} onClick={() => setLevel('all')}>همه سطح‌ها</Chip>
        {levels.map((l) => <Chip key={l} active={level === l} onClick={() => setLevel(l)}><span className="ltr">{levelLabel(l)}</span></Chip>)}
      </div>

      <div className="grid grid-cols-1 gap-3.5 min-[430px]:grid-cols-2">
        {list.map((b) => {
          const p = saved[b.id]
          return (
            <button key={b.id} onClick={() => setOpen(b)} className="block text-start">
              <Card className="flex h-full gap-3.5 p-3 transition hover:-translate-y-0.5 hover:shadow-lift">
                <CoverArt tone={b.cover} emoji={b.emoji} className="h-[112px] w-[82px] rounded-r-xl rounded-l-md border-r-[3px] border-black/20" size="sm" label={b.titleFa} />
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-full px-2 py-0.5 text-[10px] font-black text-white" style={{ background: levelColor(b.level) }}>{levelLabel(b.level)}</span>
                    <span className="truncate text-[10px] font-bold text-muted">{b.genre}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm font-black leading-6">{b.titleFa}</p>
                  <p className="ltr truncate text-[10px] text-muted">{b.title}</p>
                  <div className="mt-auto pt-2">
                    {p ? (
                      <>
                        <ProgressBar value={p.percent} tone="sun" className="h-1.5" showGlow={false} />
                        <p className="mt-1 text-[10px] font-bold text-muted">{p.completed ? '✓ کامل خوانده‌ای' : `${faNum(p.percent)}٪ خوانده‌ای`}</p>
                      </>
                    ) : (
                      <p className="flex items-center gap-1 text-[10px] font-bold text-muted"><Headphones size={11} />{faNum(b.minutes)} دقیقه · {faNum(b.chapters.length)} فصل</p>
                    )}
                  </div>
                </div>
              </Card>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={active}
      className={cn('min-h-9 shrink-0 rounded-full border px-4 text-xs font-extrabold transition', active ? 'border-transparent bg-gradient-to-l from-sun to-coral text-white shadow-[0_6px_16px_-6px_rgba(255,120,80,0.7)]' : 'border-line bg-surface text-muted')}>
      {children}
    </button>
  )
}

function Reader({ book, onBack }: { book: Book; onBack: () => void }) {
  const { settings, progress, saveBook, recordActivity, track, toast } = useApp()
  const saved = progress.books[book.id]
  const [chapter, setChapter] = useState(Math.min(saved?.chapter ?? 0, book.chapters.length - 1))
  const [mode, setMode] = useState<'read' | 'quiz'>('read')
  const [showFa, setShowFa] = useState(settings.autoTranslation)
  const [fontSize, setFontSize] = useState(17)
  const [playing, setPlaying] = useState(false)
  const [activePara, setActivePara] = useState<number | null>(null)
  const playingRef = useRef(false)
  const paraRefs = useRef<Record<number, HTMLDivElement | null>>({})
  const ch = book.chapters[chapter]
  const done = saved?.chaptersDone ?? []
  const percent = saved?.completed ? 100 : Math.round(((done.length + 0) / book.chapters.length) * 100)

  useEffect(() => () => { cancelSpeech(); playingRef.current = false }, [])
  useEffect(() => {
    if (activePara !== null) paraRefs.current[activePara]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [activePara])

  const markChapterDone = (chIndex: number) => {
    const cur = useApp.getState().progress.books[book.id]
    const doneNow = cur?.chaptersDone ?? []
    if (doneNow.includes(chIndex)) return
    const nextDone = [...doneNow, chIndex]
    const allDone = nextDone.length >= book.chapters.length
    saveBook(book.id, { chapter: Math.min(chIndex + 1, book.chapters.length - 1), chaptersDone: nextDone, percent: Math.round((nextDone.length / book.chapters.length) * 100), completed: allDone || !!cur?.completed })
    track('books', 1); track('reading', 1)
    if (recordActivity(`book-chapter:${book.id}:${chIndex}`, 100, 100, 5)) toast('۵ امتیاز برای خواندن این فصل!', 'success')
    if (allDone && !cur?.completed) {
      saveBook(book.id, { completed: true, percent: 100 })
      if (recordActivity(`book:${book.id}`, 100, 100, book.xp)) toast(`کتاب را کامل خواندی! ${faNum(book.xp)} امتیاز ویژه`, 'success')
    }
  }

  const playParagraph = (chIndex: number, pIndex: number) => {
    const chapterData = book.chapters[chIndex]
    if (!chapterData?.paragraphs[pIndex]) return
    cancelSpeech()
    setMode('read')
    setChapter(chIndex)
    setActivePara(pIndex)
    setPlaying(true)
    playingRef.current = true
    speak(chapterData.paragraphs[pIndex].en, false, () => {
      if (!playingRef.current) return
      if (pIndex + 1 < chapterData.paragraphs.length) {
        window.setTimeout(() => { if (playingRef.current) playParagraph(chIndex, pIndex + 1) }, 380)
      } else {
        playingRef.current = false
        setPlaying(false)
        markChapterDone(chIndex)
      }
    }, 'a', { persona: chIndex % 4 })
  }

  const stop = () => { cancelSpeech(); playingRef.current = false; setPlaying(false); setActivePara(null) }
  const togglePlay = () => {
    if (playing) { stop(); return }
    playParagraph(chapter, activePara ?? 0)
  }
  const goChapter = (n: number) => {
    stop()
    const next = Math.max(0, Math.min(book.chapters.length - 1, n))
    setChapter(next); setMode('read')
    saveBook(book.id, { chapter: next })
  }
  const currentChapterDone = done.includes(chapter)
  const nextChapter = chapter + 1 < book.chapters.length ? chapter + 1 : null

  return (
    <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} className="pb-8">
      {/* header */}
      <div className="glass sticky top-0 z-20 border-b border-line px-4 py-3">
        <div className="flex items-center gap-3">
          <button aria-label="بازگشت به کتابخانه" onClick={onBack} className="grid size-10 shrink-0 place-items-center rounded-full bg-surface2"><ChevronRight size={20} /></button>
          <CoverArt tone={book.cover} emoji={book.emoji} className="size-10 rounded-xl" size="sm" label={book.titleFa} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-black">{book.titleFa}</p>
            <p className="truncate text-[11px] text-muted">فصل {faNum(chapter + 1)} از {faNum(book.chapters.length)} · {ch.titleFa}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1 rounded-full bg-sun-soft px-2.5 py-1 text-[11px] font-black text-sun-dark"><Bookmark size={12} />{faNum(percent)}٪</div>
        </div>
        <ProgressBar value={percent} tone="sun" className="mt-2.5 h-1.5" showGlow={false} />
      </div>

      <div className="space-y-4 px-4 pt-4">
        {!audioAvailable() && <Card className="border-coral text-sm leading-7 text-coral-dark">پخش صدا در این دستگاه ممکن نیست؛ می‌توانی متن را بخوانی و ترجمه را ببینی.</Card>}

        {/* mode switch */}
        <div className="flex gap-2">
          <button onClick={() => setMode('read')} className={cn('min-h-10 flex-1 rounded-2xl text-sm font-extrabold transition', mode === 'read' ? 'bg-gradient-to-l from-brand to-electric text-white shadow-glow' : 'bg-surface2 text-muted')}>متن کتاب</button>
          <button onClick={() => { stop(); setMode('quiz') }} className={cn('min-h-10 flex-1 rounded-2xl text-sm font-extrabold transition', mode === 'quiz' ? 'bg-gradient-to-l from-sun to-coral text-white shadow-[0_8px_20px_-8px_rgba(255,120,80,0.8)]' : 'bg-surface2 text-muted')}>آزمونک و واژه‌ها</button>
        </div>

        {mode === 'read' && (
          <>
            {/* reading toolbar */}
            <Card className="space-y-3 p-3.5">
              <div className="flex items-center gap-2">
                <button aria-label={playing ? 'توقف خواندن' : 'خواندن با صدا'} onClick={togglePlay}
                  className={cn('flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl text-sm font-black text-white transition active:scale-[0.98]', playing ? 'bg-gradient-to-l from-coral to-[#E63E60] shadow-[0_8px_20px_-8px_rgba(255,92,122,0.8)]' : 'bg-gradient-to-l from-brand to-electric shadow-glow')}>
                  {playing ? <><Pause size={18} /> توقف خواندن</> : <><Play size={18} className="fill-white" /> خواندن با صدای لینو</>}
                </button>
                {playing && <button aria-label="توقف کامل" onClick={stop} className="grid size-12 place-items-center rounded-2xl bg-surface2 text-muted"><Square size={16} /></button>}
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 rounded-2xl bg-surface2 p-1">
                  <button aria-label="کوچک‌تر کردن متن" onClick={() => setFontSize((s) => Math.max(14, s - 1))} className="grid size-9 place-items-center rounded-xl bg-surface text-muted shadow-sm"><AArrowDown size={17} /></button>
                  <span className="w-7 text-center text-[11px] font-black text-muted">{faNum(fontSize)}</span>
                  <button aria-label="بزرگ‌تر کردن متن" onClick={() => setFontSize((s) => Math.min(24, s + 1))} className="grid size-9 place-items-center rounded-xl bg-surface text-muted shadow-sm"><AArrowUp size={17} /></button>
                </div>
                <button aria-pressed={showFa} onClick={() => setShowFa(!showFa)}
                  className={cn('flex min-h-10 items-center gap-1.5 rounded-2xl px-3.5 text-xs font-extrabold transition', showFa ? 'bg-sun-soft text-sun-dark' : 'bg-surface2 text-muted')}>
                  <Languages size={16} /> ترجمه فارسی
                </button>
                <Badge tone="neutral" className="hidden min-[380px]:inline-flex"><Headphones size={11} />{faNum(book.minutes)} دقیقه</Badge>
              </div>
            </Card>

            {/* chapter title */}
            <div className="px-1">
              <p className="text-[11px] font-extrabold text-brand">فصل {faNum(chapter + 1)}</p>
              <h1 className="mt-1 text-xl font-black leading-9">{ch.titleFa}</h1>
              <p className="ltr text-left text-sm font-bold text-muted">{ch.title}</p>
            </div>

            {/* paragraphs */}
            <div className="space-y-3">
              {ch.paragraphs.map((p, i) => {
                const active = activePara === i
                return (
                  <div key={i} ref={(el) => { paraRefs.current[i] = el }} onClick={() => playParagraph(chapter, i)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') playParagraph(chapter, i) }}
                    className={cn('cursor-pointer rounded-[1.6rem] border p-4 transition-all', active ? 'border-brand/50 bg-brand-soft shadow-soft' : 'border-line bg-surface hover:border-brand/25')}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className={cn('grid size-7 place-items-center rounded-full text-[10px] font-black', active ? 'bg-brand text-white' : 'bg-surface2 text-muted')}>{faNum(i + 1)}</span>
                      <span className={cn('flex items-center gap-1 text-[10px] font-bold', active && playing ? 'text-brand' : 'text-muted/60')}>
                        {active && playing ? <><Volume2 size={12} />در حال خواندن</> : <><Play size={11} />شنیدن</>}
                      </span>
                    </div>
                    <p dir="ltr" className="reader-text text-left font-medium text-ink" style={{ fontSize, lineHeight: 1.95 }}>{p.en}</p>
                    {showFa && <p className="reader-fa mt-3 border-t border-dashed border-line pt-3 text-[14px] text-muted">{p.fa}</p>}
                  </div>
                )
              })}
            </div>

            {/* chapter footer */}
            <Card className="flex items-center gap-3">
              <Mascot size={54} mood={currentChapterDone ? 'cheer' : 'happy'} float={false} />
              <div className="min-w-0 flex-1">
                {currentChapterDone ? (
                  <><p className="text-sm font-black text-win-dark">این فصل را تمام کردی!</p><p className="text-[11px] leading-6 text-muted">{nextChapter !== null ? 'فصل بعدی منتظر توست.' : 'حالا آزمونک کتاب را بزن و امتیاز کامل بگیر.'}</p></>
                ) : (
                  <><p className="text-sm font-black">تا آخر این فصل بخوان یا گوش بده</p><p className="text-[11px] leading-6 text-muted">با تمام شدن خواندن صوتی، فصل خودکار ثبت می‌شود.</p></>
                )}
              </div>
              {nextChapter !== null ? (
                <Button size="sm" onClick={() => goChapter(nextChapter)}>فصل بعد <ChevronLeft size={16} /></Button>
              ) : (
                <Button size="sm" variant="accent" onClick={() => { stop(); setMode('quiz') }}>آزمونک</Button>
              )}
            </Card>
          </>
        )}

        {mode === 'quiz' && (
          <div className="space-y-5">
            {/* chapter chips */}
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {book.chapters.map((c, i) => (
                <button key={c.title} onClick={() => goChapter(i)}
                  className={cn('flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[11px] font-extrabold transition', i === chapter ? 'border-brand bg-brand text-white' : done.includes(i) ? 'border-win/40 bg-win-soft text-win-dark' : 'border-line bg-surface text-muted')}>
                  {done.includes(i) && <CheckCircle2 size={12} />}فصل {faNum(i + 1)}
                </button>
              ))}
            </div>

            <Card className="space-y-3">
              <h2 className="flex items-center gap-2 font-black"><Sparkles size={17} className="text-sun" />واژه‌های کلیدی کتاب</h2>
              <div className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">
                {book.vocab.map((v) => (
                  <button key={v.en} onClick={() => { cancelSpeech(); speak(v.en) }} className="flex items-center gap-2.5 rounded-2xl bg-surface2 p-2.5 text-start transition hover:bg-brand-soft">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-electric shadow-sm"><Volume2 size={14} /></span>
                    <span className="min-w-0"><span className="ltr block truncate text-sm font-extrabold">{v.en}</span><span className="block truncate text-[11px] text-muted">{v.fa}</span></span>
                  </button>
                ))}
              </div>
            </Card>

            <div>
              <h2 className="mb-2 flex items-center gap-2 font-black"><BookOpen size={17} className="text-brand" />آزمونک درک داستان</h2>
              <p className="mb-3 text-xs leading-6 text-muted">نمره ۷۵٪ یا بالاتر {faNum(book.xp)} امتیاز می‌دهد. اگر همه فصل‌ها را خوانده باشی، کتاب کامل علامت می‌خورد.</p>
              <QuizRunner key={book.id} questions={book.questions} label="آزمونک کتاب" onScore={(p) => {
                const cur = useApp.getState().progress.books[book.id]
                if (p >= 60 && (cur?.chaptersDone?.length ?? 0) >= book.chapters.length && !cur?.completed) {
                  saveBook(book.id, { completed: true, percent: 100 })
                }
                if (recordActivity(`book-quiz:${book.id}`, p, 75, Math.round(book.xp / 2))) toast(`${faNum(Math.round(book.xp / 2))} امتیاز برای آزمونک کتاب!`, 'success')
                else if (p >= 75) toast('آفرین! دوباره هم درست جواب دادی.', 'success')
              }} />
            </div>

            <div className="flex justify-between">
              <Button variant="ghost" size="sm" disabled={chapter === 0} onClick={() => goChapter(chapter - 1)}><ChevronRight size={16} />فصل قبل</Button>
              <Button variant="ghost" size="sm" onClick={() => setMode('read')}><BookOpen size={16} />ادامه خواندن</Button>
              <Button variant="ghost" size="sm" disabled={chapter >= book.chapters.length - 1} onClick={() => goChapter(chapter + 1)}>فصل بعد<ChevronLeft size={16} /></Button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
