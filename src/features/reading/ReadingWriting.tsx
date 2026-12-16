import { useEffect, useState } from 'react'
import { ArrowRight, BookOpen, Check, ChevronLeft, PenLine, Volume2, X } from 'lucide-react'
import { BackLink } from '@/components/BackLink'
import { Mascot } from '@/components/Mascot'
import { QuizRunner } from '@/components/QuizRunner'
import { Badge, Button, Card, Tabs } from '@/components/ui'
import { passages } from '@/data/reading/passages'
import { guidedWriting, writingItems } from '@/data/writing/prompts'
import { levelColor, levelLabel } from '@/data/options'
import { useApp } from '@/store/useApp'
import { cn, faNum } from '@/utils/format'
import { cancelSpeech, speak } from '@/utils/speech'
import type { GuidedWriting, Passage, WritingItem } from '@/types'
import { judgeParagraph, judgeSentence, type Verdict } from './evaluate'

type Tab = 'reading' | 'writing'

export function ReadingWriting({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<Tab>('reading')
  useEffect(() => () => cancelSpeech(), [])
  return (
    <div className="space-y-4 px-5 pb-8 pt-4">
      <BackLink onClick={onBack} label="کاوش" />
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-black">خواندن و نوشتن</h1>
          <p className="mt-1 text-xs leading-6 text-muted">متن‌های کوتاه را بخوان و گوش بده، و با تمرین‌های نوشتاری جمله‌سازی را قوی کن.</p>
        </div>
        <Mascot size={72} mood="happy" />
      </div>
      <Tabs<Tab> value={tab} onChange={setTab} items={[{ id: 'reading', label: 'خواندن', icon: <BookOpen size={15} /> }, { id: 'writing', label: 'نوشتن', icon: <PenLine size={15} /> }]} />
      {tab === 'reading' ? <Reading /> : <Writing />}
    </div>
  )
}

function Reading() {
  const [p, setP] = useState<Passage | null>(null)
  const activity = useApp((s) => s.progress.activity)
  const { recordActivity, toast } = useApp()
  const [showFa, setShowFa] = useState(() => useApp.getState().settings.autoTranslation)
  if (p) {
    return (
      <div className="space-y-4">
        <button className="press inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-xs font-extrabold text-muted shadow-soft" onClick={() => { cancelSpeech(); setP(null); setShowFa(false) }}>
          <ArrowRight size={16} />همه متن‌ها
        </button>
        <Card className="space-y-3 p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="ltr text-xl font-black">{p.title}</h2>
            <div className="flex shrink-0 gap-1.5">
              <Badge tone="brand">{p.kind}</Badge>
              <Badge tone="sun"><span className="ltr">{levelLabel(p.level)}</span></Badge>
            </div>
          </div>
          <p className="ltr reader-text leading-9" style={{ fontSize: 17 }}>{p.text}</p>
          <div className="flex flex-wrap gap-2 border-t border-dashed border-line pt-3">
            <Button variant="electric" icon={<Volume2 size={18} />} onClick={() => speak(p.text)}>گوش بده</Button>
            <Button variant="ghost" onClick={() => setShowFa(!showFa)}>{showFa ? 'مخفی کردن ترجمه' : 'نمایش ترجمه'}</Button>
          </div>
          {showFa && <p className="reader-fa rounded-2xl bg-surface2 p-3.5 leading-8">{p.fa}</p>}
        </Card>
        <QuizRunner key={p.id} questions={p.questions} label="سؤال" onScore={(pct) => { if (recordActivity(`reading:${p.id}`, pct, 75, 10)) toast('۱۰ امتیاز برای خواندن!', 'success') }} />
      </div>
    )
  }
  return (
    <div className="d-grid-2 grid grid-cols-1 gap-3">
      {passages.map((x, idx) => {
        const best = activity[`reading:${x.id}`]
        return (
          <button key={x.id} className="block w-full text-start" onClick={() => setP(x)}>
            <Card className="flex items-center gap-3 p-3.5 transition hover:-translate-y-0.5 hover:shadow-lift">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-win-soft text-xl">{['📖', '🏛️', '🌿', '🚀', '🎭', '🧠'][idx % 6]}</span>
              <span className="min-w-0 flex-1">
                <span className="ltr block truncate font-extrabold">{x.title}</span>
                <span className="mt-0.5 flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-muted">{x.kind}</span>
                  <span className="rounded-full px-2 py-0.5 text-[10px] font-black text-white" style={{ background: levelColor(x.level) }}>{levelLabel(x.level)}</span>
                </span>
                <span className="num mt-1 block text-[11px] font-bold text-muted">{faNum(x.text.split(/\s+/).length)} واژه · {faNum(x.questions.length)} سؤال</span>
              </span>
              {best !== undefined && <Badge tone={best >= 75 ? 'win' : 'brand'}>{faNum(best)}٪</Badge>}
              <ChevronLeft size={17} className="shrink-0 text-muted" />
            </Card>
          </button>
        )
      })}
    </div>
  )
}

type WTab = 'translate' | 'correct' | 'guided'

function Writing() {
  const [t, setT] = useState<WTab>('translate')
  return (
    <div className="space-y-4">
      <Tabs<WTab> value={t} onChange={setT} items={[{ id: 'translate', label: 'ترجمه' }, { id: 'correct', label: 'تصحیح' }, { id: 'guided', label: 'پاراگراف' }]} />
      {t !== 'guided' && <SentenceDrill key={t} items={writingItems.filter((w) => w.kind === t)} />}
      {t === 'guided' && guidedWriting.map((g) => <Guided key={g.id} g={g} />)}
    </div>
  )
}

const inputCls = 'ltr w-full rounded-2xl border-2 border-line bg-surface p-3.5 font-semibold leading-7 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10'

function SentenceDrill({ items }: { items: WritingItem[] }) {
  const { recordActivity, toast } = useApp()
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const it = items[i]

  const check = () => {
    const v = judgeSentence(text, it.accepted)
    setVerdict(v)
    if (recordActivity(`writing:${it.id}`, v === 'correct' ? 100 : 0, 100, 3)) toast('۳ امتیاز!', 'success')
  }
  const next = () => { setI((i + 1) % items.length); setText(''); setVerdict(null) }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[11px] font-bold text-muted">
        <span>جمله {faNum(i + 1)} از {faNum(items.length)}</span>
        <span>{it.kind === 'translate' ? 'ترجمه کن' : 'اشتباه را پیدا کن'}</span>
      </div>
      <Card className="space-y-1.5">
        <p className="text-sm font-bold leading-7 text-muted">{it.fa}</p>
        {it.given && <p className="ltr text-xl font-black leading-8 text-coral-dark dark:text-[#FF9BAE]">{it.given}</p>}
        {!it.given && <p className="text-sm font-black">به انگلیسی بنویس:</p>}
      </Card>
      <textarea dir="ltr" rows={2} value={text} disabled={verdict !== null} onChange={(e) => setText(e.target.value)} className={inputCls} aria-label="پاسخ" placeholder="Type your answer…" />
      {verdict && (
        <Card className={cn('space-y-1.5', verdict === 'correct' ? 'border-win bg-win-soft' : verdict === 'close' ? 'border-sun bg-sun-soft' : 'border-coral bg-coral-soft')}>
          <p className="flex items-center gap-2 font-black">
            {verdict === 'correct' ? <Check size={18} className="text-win" /> : <X size={18} className={verdict === 'close' ? 'text-sun-dark' : 'text-coral'} />}
            {verdict === 'correct' ? 'درست است!' : verdict === 'close' ? 'تقریباً درست است' : 'درست نیست'}
          </p>
          {verdict !== 'correct' && <p className="text-sm">پاسخ نمونه: <span className="ltr font-bold">{it.accepted[0]}</span></p>}
          {verdict === 'close' && <p className="text-xs leading-6 text-muted">کلمه‌ها شبیه پاسخ نمونه‌اند ولی دقیقاً یکی نیستند. این بررسی آفلاین فقط با پاسخ‌های از پیش‌نوشته مقایسه می‌کند؛ جمله درست دیگری هم ممکن است «تقریباً» شناخته شود.</p>}
        </Card>
      )}
      {verdict === null ? <Button full size="lg" disabled={text.trim().length < 2} onClick={check}>بررسی</Button> : <Button full size="lg" onClick={next}>بعدی</Button>}
    </div>
  )
}

function Guided({ g }: { g: GuidedWriting }) {
  const { recordActivity, toast } = useApp()
  const [text, setText] = useState('')
  const [res, setRes] = useState<ReturnType<typeof judgeParagraph> | null>(null)
  return (
    <Card className="space-y-3">
      <p className="font-bold leading-7">{g.fa}</p>
      <textarea dir="ltr" rows={5} value={text} onChange={(e) => { setText(e.target.value); setRes(null) }} className={inputCls} aria-label="متن" placeholder="Write here…" />
      <Button full disabled={text.trim().length < 5} onClick={() => { const r = judgeParagraph(text, g); setRes(r); if (r.passed && recordActivity(`writing:${g.id}`, 100, 100, 8)) toast('۸ امتیاز برای نوشتن!', 'success') }}>بررسی ساختار</Button>
      {res && (
        <div className="space-y-1.5">
          {res.checks.map((c) => (
            <p key={c.label} className={cn('flex items-center gap-2 text-sm font-bold', c.ok ? 'text-win-dark dark:text-[#6BE8A8]' : 'text-coral-dark dark:text-[#FF9BAE]')}>
              {c.ok ? <Check size={16} /> : <X size={16} />}{c.label}
            </p>
          ))}
          <p className="pt-1 text-xs leading-6 text-muted">این بررسی فقط ساختار متن و وجود کلمه‌های کلیدی را وارسی می‌کند؛ درستی گرامر را نمی‌سنجد. اگر شک داری، متن را با درس گرامر مقایسه کن.</p>
        </div>
      )}
    </Card>
  )
}
