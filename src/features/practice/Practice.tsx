import { useEffect } from 'react'
import { BookOpen, BookText, Headphones, Library, Medal, MessagesSquare, Mic, PenLine, Play, Sparkles, Trophy, Volume2, Waves } from 'lucide-react'
import { CoverArt } from '@/components/Cover'
import { Mascot } from '@/components/Mascot'
import { Badge, Card } from '@/components/ui'
import { GrammarAcademy } from '@/features/grammar/Grammar'
import { Listening } from '@/features/listening/Listening'
import { Speaking } from '@/features/speaking/Speaking'
import { Conversations } from '@/features/conversations/Conversations'
import { ReadingWriting } from '@/features/reading/ReadingWriting'
import { Podcasts } from '@/features/podcasts/Podcasts'
import { Books } from '@/features/books/Books'
import { Discover } from '@/features/discover/Discover'
import { discoverArticles } from '@/data/discover/articles'
import { Achievements } from '@/features/gamification/Achievements'
import { grammarTopics } from '@/data/grammar/topics'
import { listeningItems } from '@/data/listening/items'
import { scenarios } from '@/data/conversations/scenarios'
import { passages } from '@/data/reading/passages'
import { podcastEpisodes } from '@/data/podcasts/episodes'
import { books } from '@/data/books/library'
import { useApp } from '@/store/useApp'
import { useUi, type ExploreView } from '@/store/useUi'
import { faNum } from '@/utils/format'

export function Practice() {
  const view = useUi((s) => s.exploreView)
  const goExplore = useUi((s) => s.goExplore)
  const openAssistant = useUi((s) => s.openAssistant)
  const { grammar, activity, speakingAttempts, podcasts, books: bookProgress } = useApp((s) => s.progress)

  useEffect(() => {
    if (view === 'assistant') { openAssistant(); goExplore('home') }
  }, [view, openAssistant, goExplore])

  const back = () => goExplore('home')
  if (view === 'grammar') return <GrammarAcademy onBack={back} />
  if (view === 'listening') return <Listening onBack={back} />
  if (view === 'speaking') return <Speaking onBack={back} />
  if (view === 'conversations') return <Conversations onBack={back} />
  if (view === 'reading') return <ReadingWriting onBack={back} />
  if (view === 'podcasts') return <Podcasts onBack={back} />
  if (view === 'books') return <Books onBack={back} />
  if (view === 'discover') return <Discover onBack={back} />
  if (view === 'achievements') return <Achievements onBack={back} initialTab="achievements" />
  if (view === 'league') return <Achievements onBack={back} initialTab="league" />

  const count = (prefix: string, ids: string[], min: number) => ids.filter((id) => (activity[`${prefix}:${id}`] ?? 0) >= min).length
  const grammarDone = grammarTopics.filter((t) => (grammar[t.id] ?? 0) >= 75).length
  const listeningDone = count('listening', listeningItems.map((l) => l.id), 75)
  const convDone = count('conv', scenarios.map((s) => s.id), 60)
  const podcastDone = podcastEpisodes.filter((e) => podcasts[e.id]?.completed).length
  const bookDone = books.filter((b) => bookProgress[b.id]?.completed).length
  const readDone = count('reading', passages.map((p) => p.id), 75)

  const skillRows: { id: ExploreView; icon: typeof BookText; title: string; sub: string; tint: string; emoji: string }[] = [
    { id: 'grammar', icon: BookText, title: 'آکادمی گرامر', sub: `${faNum(grammarDone)} از ${faNum(grammarTopics.length)} مبحث قبول‌شده`, tint: 'from-[#6D4AFF] to-[#9B7BFF]', emoji: '📐' },
    { id: 'listening', icon: Headphones, title: 'شنیداری', sub: `${faNum(listeningDone)} از ${faNum(listeningItems.length)} گفت‌وگو کامل شده`, tint: 'from-[#2F7BFF] to-[#18C8BC]', emoji: '🎧' },
    { id: 'speaking', icon: Mic, title: 'گفتار و تلفظ', sub: `${faNum(speakingAttempts)} بار تمرین`, tint: 'from-[#FF5C7A] to-[#F25BC4]', emoji: '🎙️' },
    { id: 'conversations', icon: MessagesSquare, title: 'مکالمه واقعی', sub: `${faNum(convDone)} از ${faNum(scenarios.length)} سناریو قبول‌شده`, tint: 'from-[#18C8BC] to-[#1FC77A]', emoji: '💬' },
    { id: 'reading', icon: PenLine, title: 'خواندن و نوشتن', sub: `${faNum(readDone)} متن کامل‌شده · نوشتن هدایت‌شده`, tint: 'from-[#FF9838] to-[#FF5C7A]', emoji: '✍️' },
  ]

  return (
    <div className="space-y-6 p-5 pb-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-black">کاوش</h1>
          <p className="mt-1 text-sm text-muted">هر چیزی که برای غرق شدن در انگلیسی لازم داری.</p>
        </div>
        <Mascot size={54} mood="wave" />
      </div>

      {/* Assistant hero */}
      <button onClick={() => openAssistant()} className="block w-full text-start">
        <div className="mesh-night relative overflow-hidden rounded-[2rem] p-5 text-white shadow-lift">
          <div className="dots absolute inset-0 opacity-20" />
          <div className="absolute -left-10 top-0 size-44 rounded-full bg-brand/50 blur-3xl" />
          <div className="relative flex items-center gap-4">
            <div className="relative grid size-20 shrink-0 place-items-center rounded-[1.6rem] border border-white/20 bg-white/10 backdrop-blur">
              <Mascot size={68} mood="cheer" />
              <span className="absolute -bottom-1 -left-1 grid size-7 place-items-center rounded-full bg-gradient-to-br from-aqua to-electric text-white shadow-lg"><Mic size={13} /></span>
            </div>
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-extrabold text-white/90"><Sparkles size={11} />دستیار صوتی هوشمند</span>
              <h2 className="mt-2 text-xl font-black">با لینو حرف بزن</h2>
              <p className="mt-1 text-xs leading-6 text-white/75">مکالمه کن، امتحان بده، تلفظ تمرین کن یا بپرس امروز چی بخونی. صدای طبیعی و آفلاین.</p>
            </div>
          </div>
          <div className="relative mt-4 flex items-center justify-between rounded-2xl bg-white/15 px-4 py-3 text-sm font-black backdrop-blur">
            <span className="flex items-center gap-2"><Waves size={18} />شروع گفت‌وگو با لینو</span>
            <span className="flex gap-[3px]">{Array.from({ length: 9 }).map((_, i) => <span key={i} className="w-[3px] animate-wave rounded-full bg-white/90" style={{ height: 16, animationDelay: `${i * 100}ms` }} />)}</span>
          </div>
        </div>
      </button>

      {/* Library */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-base font-black"><Library size={18} className="text-brand" />کتابخانه صوتی و داستانی</h2>
          <Badge tone="brand">جدید ✨</Badge>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => goExplore('podcasts')} className="block text-start">
            <div className="relative h-full overflow-hidden rounded-[1.7rem] border border-line bg-surface p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
              <div className="absolute -left-8 -top-8 size-28 rounded-full bg-berry/15 blur-2xl" />
              <CoverArt tone="berry" emoji="🎙️" className="size-14 rounded-2xl" size="sm" label="پادکست" />
              <h3 className="mt-3 text-base font-black">پادکست‌ها</h3>
              <p className="mt-1 text-[11px] leading-5 text-muted">گوش دادن طبیعی با متن، ترجمه و آزمونک</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px] font-extrabold text-berry">{faNum(podcastDone)} از {faNum(podcastEpisodes.length)} گوش داده‌ای</span>
                <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-berry to-brand text-white"><Play size={13} className="fill-white" /></span>
              </div>
            </div>
          </button>
          <button onClick={() => goExplore('books')} className="block text-start">
            <div className="relative h-full overflow-hidden rounded-[1.7rem] border border-line bg-surface p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
              <div className="absolute -left-8 -top-8 size-28 rounded-full bg-sun/20 blur-2xl" />
              <CoverArt tone="sunset" emoji="📚" className="size-14 rounded-2xl" size="sm" label="کتاب داستان" />
              <h3 className="mt-3 text-base font-black">کتاب داستان</h3>
              <p className="mt-1 text-[11px] leading-5 text-muted">رمان‌های سطح‌بندی‌شده با خوانش صوتی و ترجمه</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px] font-extrabold text-sun-dark">{faNum(bookDone)} از {faNum(books.length)} تمام کرده‌ای</span>
                <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-sun to-coral text-white"><BookOpen size={14} /></span>
              </div>
            </div>
          </button>
        </div>
        <button onClick={() => goExplore('discover')} className="block w-full text-start">
          <Card className="flex items-center gap-3.5 border-electric/20 bg-gradient-to-l from-electric-soft to-surface p-4 transition hover:-translate-y-0.5 hover:shadow-lift">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-electric to-brand text-xl text-white shadow-soft">🌍</span>
            <div className="min-w-0 flex-1">
              <p className="font-black">انگلیسی واقعی از اینترنت</p>
              <p className="mt-0.5 text-[11px] leading-5 text-muted">{faNum(discoverArticles.length)} مطلب دو زبانه + لینک منابع آزاد، برای خواندن آفلاین</p>
            </div>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface2 text-muted"><Play size={13} /></span>
          </Card>
        </button>
      </section>

      {/* Skills */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-base font-black"><Volume2 size={18} className="text-electric" />مهارت‌ها و تمرین‌ها</h2>
        <div className="space-y-2.5">
          {skillRows.map(({ id, icon: Icon, title, sub, tint, emoji }) => (
            <button key={id} onClick={() => goExplore(id)} className="block w-full text-start">
              <Card className="flex items-center gap-3.5 p-3.5 transition hover:-translate-y-0.5 hover:shadow-lift">
                <div className={`relative grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${tint} text-white shadow-soft`}>
                  <Icon size={21} />
                  <span className="absolute -bottom-1.5 -left-1.5 grid size-6 place-items-center rounded-full bg-surface text-xs shadow-sm">{emoji}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-black">{title}</p>
                  <p className="mt-0.5 truncate text-xs text-muted">{sub}</p>
                </div>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface2 text-muted"><Play size={13} /></span>
              </Card>
            </button>
          ))}
        </div>
      </section>

      {/* Achievements & league */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-base font-black"><Trophy size={18} className="text-sun" />رقابت و افتخارات</h2>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => goExplore('achievements')} className="block text-start">
            <Card className="h-full space-y-2 bg-gradient-to-br from-sun-soft to-surface p-4 transition hover:-translate-y-0.5">
              <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-sun to-coral text-white shadow-soft"><Medal size={21} /></span>
              <p className="font-black">دستاوردها</p>
              <p className="text-[11px] leading-5 text-muted">نشان‌ها، چالش هفتگی و فروشگاه جایزه‌ها</p>
            </Card>
          </button>
          <button onClick={() => goExplore('league')} className="block text-start">
            <Card className="h-full space-y-2 bg-gradient-to-br from-electric-soft to-surface p-4 transition hover:-translate-y-0.5">
              <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-electric to-brand text-white shadow-soft"><Trophy size={21} /></span>
              <p className="font-black">لیگ هفتگی</p>
              <p className="text-[11px] leading-5 text-muted">با رقبا رتبه‌بندی شو و به لیگ بالاتر برو</p>
            </Card>
          </button>
        </div>
      </section>
    </div>
  )
}
