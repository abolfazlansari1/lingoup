import { useMemo, useState } from 'react'
import { Bookmark, BookmarkCheck, CheckCircle2, Clock, Flame, FolderPlus, Library, Play, Search, Sparkles, Trash2, Trophy } from 'lucide-react'
import { Badge, Button, Card, EmptyState, Modal, Select, Tabs, TextField } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { AudioButtons } from '@/features/lessons/Exercises'
import { categoryEmoji, categoryLabels, vocabWords } from '@/data/vocabulary/words'
import { levelColor, levelLabel } from '@/data/options'
import { levelOrder } from '@/data/curriculum'
import { useVocab } from '@/store/useVocab'
import { cn, faNum, todayKey } from '@/utils/format'
import type { CefrLevel, VocabCategory, VocabWord } from '@/types'
import { isDifficult, isDue, isMastered, isNew } from './sm2'
import { ReviewSession } from './ReviewSession'

type Tab = 'words' | 'review'
type StatusFilter = 'all' | 'saved' | 'learned' | 'unsaved'

export function Vocabulary() {
  const [tab, setTab] = useState<Tab>('review')
  const cards = useVocab((s) => s.cards)
  const savedCount = Object.keys(cards).length
  const learnedCount = Object.values(cards).filter((c) => c.learned || (c.interval >= 21 && c.reps >= 3)).length
  return (
    <div className="space-y-4 px-5 pb-8 pt-5">
      <header className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black">واژگان</h1>
          <p className="mt-0.5 text-xs font-bold text-muted">{faNum(savedCount)} واژه ذخیره‌شده · {faNum(learnedCount)} یادگرفته</p>
        </div>
        <Mascot size={68} mood="happy" />
      </header>
      <Tabs<Tab> value={tab} onChange={setTab} items={[{ id: 'review', label: 'مرور امروز', icon: <Sparkles size={15} /> }, { id: 'words', label: 'همه واژه‌ها', icon: <Library size={15} /> }]} />
      {tab === 'review' ? <ReviewDashboard goWords={() => setTab('words')} /> : <WordList />}
    </div>
  )
}

function ReviewDashboard({ goWords }: { goWords: () => void }) {
  const cardMap = useVocab((s) => s.cards)
  const cards = useMemo(() => Object.values(cardMap), [cardMap])
  const stats = useVocab((s) => s.stats)
  const [session, setSession] = useState<null | { ids: string[]; title: string }>(null)
  const now = Date.now()
  const due = cards.filter((c) => isDue(c, now))
  const fresh = cards.filter(isNew)
  const hard = cards.filter(isDifficult)
  const learned = cards.filter(isMastered)
  const today = stats.byDay[todayKey()] ?? 0
  const retention = stats.total ? Math.round((stats.correct / stats.total) * 100) : null
  const queue = [...due, ...fresh.slice(0, 10)].slice(0, 20).map((c) => c.id)

  if (cards.length === 0) {
    return (
      <Card className="overflow-hidden">
        <div className="flex flex-col items-center gap-3 py-6 text-center">
          <Mascot size={120} mood="happy" />
          <h3 className="text-lg font-black">هنوز واژه‌ای ذخیره نکرده‌ای</h3>
          <p className="max-w-xs text-sm leading-7 text-muted">از «همه واژه‌ها» کلمه‌های دلخواهت را ذخیره کن تا برنامه مرور فاصله‌دار برایشان ساخته شود.</p>
          <Button onClick={goWords} icon={<Bookmark size={18} />}>دیدن واژه‌ها</Button>
        </div>
      </Card>
    )
  }

  const stats4 = [
    { label: 'موعد مرور', value: due.length, icon: <Clock size={18} />, cls: 'bg-electric-soft text-electric-dark dark:text-[#8BBCFF]' },
    { label: 'واژه جدید', value: fresh.length, icon: <Sparkles size={18} />, cls: 'bg-brand-soft text-brand' },
    { label: 'واژه‌های سخت', value: hard.length, icon: <Flame size={18} />, cls: 'bg-coral-soft text-coral-dark dark:text-[#FF9BAE]' },
    { label: 'تسلط‌یافته', value: learned.length, icon: <Trophy size={18} />, cls: 'bg-win-soft text-win-dark dark:text-[#6BE8A8]' },
  ]

  return (
    <div className="space-y-4">
      <div className="d-grid-4 grid grid-cols-2 gap-3">
        {stats4.map((s) => (
          <Card key={s.label} className="p-3.5">
            <span className={cn('grid size-9 place-items-center rounded-xl', s.cls)}>{s.icon}</span>
            <p className="num mt-2 text-2xl font-black leading-7">{faNum(s.value)}</p>
            <p className="text-[11px] font-bold text-muted">{s.label}</p>
          </Card>
        ))}
      </div>

      <Card className="space-y-2">
        <div className="flex items-center justify-between text-sm font-bold"><span>مرور امروز</span><span className="num text-muted">{faNum(today)} کارت</span></div>
        <div className="flex items-center justify-between text-sm font-bold"><span>ماندگاری پاسخ‌ها</span><span className="num text-muted">{retention === null ? 'هنوز داده‌ای نیست' : `${faNum(retention)}٪`}</span></div>
        <p className="rounded-2xl bg-surface2/70 p-3 text-[11px] leading-6 text-muted">مرور فاصله‌دار (SM-2) هر واژه را در بهترین لحظه پیش از فراموشی به تو نشان می‌دهد.</p>
      </Card>

      <Button full size="lg" disabled={queue.length === 0} icon={<Play size={18} className="fill-white" />} onClick={() => setSession({ ids: queue, title: 'مرور امروز' })}>
        {queue.length ? `شروع مرور (${faNum(queue.length)} کارت)` : 'امروز چیزی برای مرور نیست'}
      </Button>
      <Button full variant="ghost" disabled={hard.length === 0} icon={<Flame size={18} />} onClick={() => setSession({ ids: hard.map((c) => c.id), title: 'واژه‌های سخت' })}>مرور واژه‌های سخت</Button>
      {session && <ReviewSession ids={session.ids} title={session.title} onClose={() => setSession(null)} />}
    </div>
  )
}

function WordList() {
  const { cards, collections, save, remove, createCollection } = useVocab()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<VocabCategory | 'all'>('all')
  const [lvl, setLvl] = useState<CefrLevel | 'all'>('all')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [col, setCol] = useState('all')
  const [open, setOpen] = useState<VocabWord | null>(null)
  const [newCol, setNewCol] = useState(false)
  const [colName, setColName] = useState('')

  const list = useMemo(() => {
    const ql = q.trim().toLowerCase()
    const colWords = collections.find((c) => c.id === col)?.wordIds
    return vocabWords.filter((w) => {
      if (ql && !w.en.toLowerCase().includes(ql) && !w.fa.includes(ql)) return false
      if (cat !== 'all' && w.category !== cat) return false
      if (lvl !== 'all' && w.level !== lvl) return false
      const c = cards[w.id]
      if (status === 'saved' && !c) return false
      if (status === 'unsaved' && c) return false
      if (status === 'learned' && !c?.learned) return false
      if (colWords && !colWords.includes(w.id)) return false
      return true
    })
  }, [q, cat, lvl, status, col, cards, collections])

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجوی واژه انگلیسی یا فارسی" aria-label="جستجو"
          className="min-h-12 w-full rounded-2xl border-2 border-line bg-surface pl-4 pr-11 font-semibold outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10" />
      </div>

      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1">
        <button aria-pressed={cat === 'all'} onClick={() => setCat('all')}
          className={cn('min-h-10 shrink-0 rounded-full border-2 px-3.5 text-xs font-extrabold transition', cat === 'all' ? 'border-transparent bg-gradient-to-l from-brand to-electric text-white shadow-glow' : 'border-line bg-surface text-muted')}>
          همه
        </button>
        {(Object.keys(categoryLabels) as VocabCategory[]).map((k) => (
          <button key={k} aria-pressed={cat === k} onClick={() => setCat(k)}
            className={cn('inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border-2 px-3 text-xs font-extrabold transition', cat === k ? 'border-transparent bg-gradient-to-l from-brand to-electric text-white shadow-glow' : 'border-line bg-surface text-muted')}>
            <span>{categoryEmoji[k]}</span>{categoryLabels[k]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Select<CefrLevel | 'all'> label="سطح" value={lvl} onChange={setLvl} options={[{ value: 'all', label: 'همه' }, ...levelOrder.map((l) => ({ value: l, label: levelLabel(l) }))]} />
        <Select<StatusFilter> label="وضعیت" value={status} onChange={setStatus} options={[{ value: 'all', label: 'همه' }, { value: 'saved', label: 'ذخیره‌شده' }, { value: 'unsaved', label: 'ذخیره‌نشده' }, { value: 'learned', label: 'یادگرفته' }]} />
        <Select<string> label="مجموعه" value={col} onChange={setCol} options={[{ value: 'all', label: 'همه' }, ...collections.map((c) => ({ value: c.id, label: c.name }))]} />
      </div>

      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-bold text-muted">{faNum(list.length)} واژه</p>
        <Button size="sm" variant="soft" icon={<FolderPlus size={16} />} onClick={() => setNewCol(true)}>مجموعه جدید</Button>
      </div>

      {list.length === 0 && <EmptyState icon={<Search />} title="واژه‌ای پیدا نشد" text="فیلترها یا عبارت جستجو را تغییر بده." />}

      <div className="d-grid-2 grid grid-cols-1 gap-2.5">
        {list.map((w) => {
          const saved = !!cards[w.id]
          const lc = levelColor(w.level)
          return (
            <Card key={w.id} className="flex items-center gap-3 p-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-surface2 text-xl">{categoryEmoji[w.category]}</span>
              <button className="min-w-0 flex-1 text-start" onClick={() => setOpen(w)}>
                <span className="flex items-baseline gap-2">
                  <span className="ltr text-lg font-black leading-6">{w.en}</span>
                  <span className="ltr truncate text-[11px] text-muted">{w.ipa}</span>
                </span>
                <span className="mt-0.5 flex items-center gap-1.5">
                  <span className="truncate text-sm font-bold text-muted">{w.fa}</span>
                  <span className="shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-black" style={{ background: `${lc}1f`, color: lc }}>{levelLabel(w.level)}</span>
                </span>
              </button>
              {cards[w.id]?.learned && <CheckCircle2 size={20} className="shrink-0 text-win" aria-label="یادگرفته" />}
              <button aria-label={saved ? 'حذف از ذخیره‌ها' : 'ذخیره واژه'} onClick={() => (saved ? remove(w.id) : save(w.id))}
                className={cn('press grid size-11 shrink-0 place-items-center rounded-2xl transition', saved ? 'bg-gradient-to-br from-brand to-electric text-white shadow-glow' : 'border-2 border-line bg-surface text-muted hover:text-brand')}>
                {saved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
              </button>
            </Card>
          )
        })}
      </div>

      <WordDetail word={open} onClose={() => setOpen(null)} />
      <Modal open={newCol} onClose={() => setNewCol(false)} title="مجموعه جدید">
        <div className="space-y-4">
          <TextField label="نام مجموعه" value={colName} maxLength={30} onChange={(e) => setColName(e.target.value)} />
          <Button full disabled={colName.trim().length < 2} onClick={() => { createCollection(colName); setColName(''); setNewCol(false) }}>ساخت</Button>
        </div>
      </Modal>
    </div>
  )
}

function WordDetail({ word, onClose }: { word: VocabWord | null; onClose: () => void }) {
  const { cards, collections, save, remove, toggleLearned, toggleInCollection, deleteCollection } = useVocab()
  const card = word ? cards[word.id] : undefined
  return (
    <Modal open={word !== null} onClose={onClose} title={word?.en ?? ''}>
      {word && (
        <div className="scroll-y max-h-[65vh] space-y-3">
          <div className="flex items-center gap-3">
            <AudioButtons text={word.en} />
            <div className="min-w-0">
              <p className="ltr text-sm text-muted">{word.ipa}</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                <Badge>{word.pos}</Badge>
                <Badge tone="win">{categoryEmoji[word.category]} {categoryLabels[word.category]}</Badge>
                <Badge tone="sun"><span className="ltr">{levelLabel(word.level)}</span></Badge>
              </div>
            </div>
          </div>
          <p className="text-xl font-black">{word.fa}</p>
          <div className="rounded-2xl border border-line/70 bg-surface2 p-3">
            <p className="ltr font-bold leading-7">{word.example}</p>
            <p className="mt-1 text-sm text-muted">{word.exampleFa}</p>
          </div>
          {word.synonyms.length > 0 && <p className="text-sm">هم‌معنی: <span className="ltr font-bold">{word.synonyms.join(', ')}</span></p>}
          {word.antonyms.length > 0 && <p className="text-sm">متضاد: <span className="ltr font-bold">{word.antonyms.join(', ')}</span></p>}
          <Button full variant={card ? 'ghost' : 'primary'} icon={card ? <Trash2 size={18} /> : <Bookmark size={18} />} onClick={() => (card ? remove(word.id) : save(word.id))}>{card ? 'حذف از ذخیره‌ها' : 'ذخیره واژه'}</Button>
          {card && (
            <>
              <Button full variant={card.learned ? 'success' : 'ghost'} icon={<CheckCircle2 size={18} />} onClick={() => toggleLearned(word.id)}>{card.learned ? 'یادگرفته‌ام (برای برگرداندن بزن)' : 'این واژه را یاد گرفته‌ام'}</Button>
              {collections.length > 0 && (
                <div>
                  <p className="mb-2 text-sm font-bold text-muted">مجموعه‌ها</p>
                  <div className="flex flex-wrap gap-2">
                    {collections.map((c) => {
                      const inside = c.wordIds.includes(word.id)
                      return (
                        <span key={c.id} className={cn('flex items-center overflow-hidden rounded-full border-2 text-sm font-bold', inside ? 'border-brand bg-brand text-white' : 'border-line bg-surface')}>
                          <button aria-pressed={inside} className="min-h-10 px-3" onClick={() => toggleInCollection(c.id, word.id)}>{c.name}</button>
                          <button aria-label={`حذف مجموعه ${c.name}`} className="min-h-10 px-2 opacity-60" onClick={() => deleteCollection(c.id)}>×</button>
                        </span>
                      )
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </Modal>
  )
}
