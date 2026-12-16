import { useState } from 'react'
import { BookOpen, CheckCircle2, ChevronLeft, Sparkles, Volume2, XCircle } from 'lucide-react'
import { Badge, Button, Card, ProgressBar, Tabs } from '@/components/ui'
import { BackLink } from '@/components/BackLink'
import { Mascot } from '@/components/Mascot'
import { Mixed } from '@/components/Mixed'
import { QuizRunner } from '@/components/QuizRunner'
import { grammarTopics } from '@/data/grammar/topics'
import { levelOrder } from '@/data/curriculum'
import { levelColor, levelLabel } from '@/data/options'
import { useApp } from '@/store/useApp'
import { faNum } from '@/utils/format'
import { speak } from '@/utils/speech'
import type { GrammarTopic } from '@/types'

const TOPIC_EMOJI = ['🧩', '⚡', '🔍', '🧱', '🎯', '📐', '🪄', '🧭']

export function GrammarAcademy({ onBack }: { onBack: () => void }) {
  const [topic, setTopic] = useState<GrammarTopic | null>(null)
  const grammar = useApp((s) => s.progress.grammar)
  if (topic) return <TopicPage topic={topic} onBack={() => setTopic(null)} />

  const passed = grammarTopics.filter((t) => (grammar[t.id] ?? 0) >= 75).length
  const levelsWithTopics = levelOrder.filter((lv) => grammarTopics.some((t) => t.level === lv))
  return (
    <div className="space-y-4 px-5 pb-8 pt-4">
      <BackLink onClick={onBack} label="کاوش" />
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-black">آکادمی گرامر</h1>
          <p className="mt-1 text-xs leading-6 text-muted">توضیح فارسی، مثال انگلیسی با صدا، اشتباهات رایج، تمرین و آزمونک برای هر مبحث.</p>
        </div>
        <Mascot size={72} mood="think" />
      </div>
      <Card className="space-y-2">
        <div className="flex items-center justify-between text-sm font-extrabold">
          <span className="flex items-center gap-2"><Sparkles size={16} className="text-brand" />قبولی در آزمونک‌ها</span>
          <span className="num text-muted">{faNum(passed)} از {faNum(grammarTopics.length)}</span>
        </div>
        <ProgressBar value={passed} max={grammarTopics.length} className="h-2.5" />
      </Card>
      {levelsWithTopics.map((lv) => {
        const topics = grammarTopics.filter((t) => t.level === lv)
        const lc = levelColor(lv)
        return (
          <section key={lv} className="space-y-2.5">
            <div className="flex items-center gap-2 pt-1">
              <span className="size-2.5 rounded-full" style={{ background: lc }} />
              <h2 className="text-sm font-black">{levelLabel(lv)}</h2>
              <span className="num text-[11px] font-bold text-muted">{faNum(topics.length)} مبحث</span>
            </div>
            {topics.map((t) => {
              const best = grammar[t.id]
              const gi = grammarTopics.indexOf(t)
              return (
                <button key={t.id} onClick={() => setTopic(t)} className="block w-full text-start">
                  <Card className="flex items-center gap-3 p-3.5 transition hover:-translate-y-0.5 hover:shadow-lift">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl text-xl" style={{ background: `${lc}1c` }}>{TOPIC_EMOJI[gi % TOPIC_EMOJI.length]}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-extrabold">{t.title}</span>
                      <span className="ltr mt-0.5 block truncate text-xs text-muted">{t.titleEn}</span>
                    </span>
                    {best !== undefined ? <Badge tone={best >= 75 ? 'win' : 'sun'}>{faNum(best)}٪</Badge> : <Badge tone="neutral">جدید</Badge>}
                    <ChevronLeft size={16} className="shrink-0 text-muted" />
                  </Card>
                </button>
              )
            })}
          </section>
        )
      })}
    </div>
  )
}

type View = 'learn' | 'practice' | 'quiz'

function TopicPage({ topic, onBack }: { topic: GrammarTopic; onBack: () => void }) {
  const [view, setView] = useState<View>('learn')
  const setGrammarScore = useApp((s) => s.setGrammarScore)
  const toast = useApp((s) => s.toast)
  const best = useApp((s) => s.progress.grammar[topic.id])
  const lc = levelColor(topic.level)
  return (
    <div className="space-y-4 px-5 pb-8 pt-4">
      <BackLink onClick={onBack} label="آکادمی گرامر" />
      <div className="relative overflow-hidden rounded-[1.8rem] p-4 text-white shadow-lift" style={{ background: `linear-gradient(135deg, ${lc} 0%, #1B1440 140%)` }}>
        <div className="dots absolute inset-0 opacity-20" />
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold text-white/75">گرامر · سطح <span className={topic.level === 'pre-a1' ? '' : 'ltr'}>{levelLabel(topic.level)}</span></p>
            <h1 className="mt-0.5 text-xl font-black">{topic.title}</h1>
            <p className="ltr mt-0.5 text-xs text-white/75">{topic.titleEn}</p>
          </div>
          {best !== undefined && <span className="num shrink-0 rounded-full bg-white/20 px-3 py-1 text-xs font-black backdrop-blur">بهترین: {faNum(best)}٪</span>}
        </div>
        <p className="fa-prose relative mt-2 text-xs leading-6 text-white/85"><Mixed text={topic.summary} /></p>
      </div>
      <Tabs<View> value={view} onChange={setView} items={[{ id: 'learn', label: 'درس' }, { id: 'practice', label: 'تمرین' }, { id: 'quiz', label: 'آزمونک' }]} />
      {view === 'learn' && (
        <div className="space-y-4">
          <Card className="space-y-3">{topic.explain.map((p) => <p key={p} className="fa-prose leading-8"><Mixed text={p} /></p>)}</Card>
          <Card className="space-y-2.5">
            <h2 className="flex items-center gap-2 font-extrabold"><Sparkles size={16} className="text-brand" />مثال‌ها</h2>
            {topic.examples.map(([en, fa]) => (
              <div key={en} className="flex items-start gap-2.5 rounded-2xl bg-surface2/70 p-3">
                <button aria-label={`پخش ${en}`} onClick={() => speak(en)} className="press mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-b from-[#4A90FF] to-[#2468F0] text-white shadow-[0_3px_0_#1748B8] active:shadow-none">
                  <Volume2 size={15} />
                </button>
                <div className="min-w-0">
                  <p className="ltr font-bold leading-7">{en}</p>
                  <p className="mt-0.5 text-xs leading-6 text-muted">{fa}</p>
                </div>
              </div>
            ))}
          </Card>
          <Card className="space-y-3">
            <h2 className="font-extrabold">اشتباهات رایج</h2>
            {topic.mistakes.map((m) => (
              <div key={m.wrong} className="space-y-1.5 rounded-2xl border border-line p-3">
                <p className="ltr flex items-center gap-2 font-bold text-coral-dark dark:text-[#FF9BAE]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-coral-soft"><XCircle size={15} /></span>
                  <span className="line-through decoration-coral/60">{m.wrong}</span>
                </p>
                <p className="ltr flex items-center gap-2 font-bold text-win-dark dark:text-[#6BE8A8]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-win-soft"><CheckCircle2 size={15} /></span>{m.right}
                </p>
                <p className="fa-prose text-xs leading-6 text-muted"><Mixed text={m.why} /></p>
              </div>
            ))}
          </Card>
          <Button full size="lg" icon={<BookOpen size={18} />} onClick={() => setView('practice')}>برو سراغ تمرین</Button>
        </div>
      )}
      {view === 'practice' && <QuizRunner key="p" questions={topic.practice} label="تمرین" />}
      {view === 'quiz' && <QuizRunner key="q" questions={topic.quiz} label="آزمونک" onScore={(pct) => { if (setGrammarScore(topic.id, pct)) toast('۱۵ امتیاز برای قبولی در آزمونک!', 'success') }} />}
    </div>
  )
}
