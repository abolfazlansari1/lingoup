import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Bot, Copy, Mic, RotateCcw, Square, Volume2, VolumeX, X } from 'lucide-react'
import { Mascot } from '@/components/Mascot'
import { Mixed } from '@/components/Mixed'
import { assistantLines as L } from '@/data/assistant/lines'
import { useApp } from '@/store/useApp'
import { useUi } from '@/store/useUi'
import { useVocab } from '@/store/useVocab'
import { useLessonStates } from '@/features/learning-path/states'
import { cn, faNum, haptic, todayKey } from '@/utils/format'
import { useOnline } from '@/utils/useOnline'
import { cancelSpeech, recognitionSupported, speak, speakFa, startRecognition } from '@/utils/speech'
import type { AssistantAction, AssistantReply, AssistantState } from '@/types'
import { initialAssistantState, openingReply, respond, type AssistantContext } from './engine'
import { AI_MODELS, askLino, buildChatHistory, parseAiReply, type AiLearner } from '@/utils/ai'
import { allLessons, levelOrder } from '@/data/curriculum'
import { podcastEpisodes } from '@/data/podcasts/episodes'
import { books } from '@/data/books/library'
import { goals, interests, levelLabel } from '@/data/options'

interface Msg {
  id: number
  role: 'lino' | 'me'
  fa: string
  en?: string
  speak?: string
  speakLang?: 'fa' | 'en'
  actions?: AssistantAction[]
}

const Wave = ({ active }: { active: boolean }) => (
  <div className="flex h-5 items-center gap-[3px]" aria-hidden>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <span key={i} className={cn('w-[3px] rounded-full bg-white/90', active ? 'animate-wave' : 'opacity-30')} style={{ height: active ? 18 : 6, animationDelay: `${i * 90}ms` }} />
    ))}
  </div>
)

/** Topics the learner actually mentioned, so Lino can stay on the same thread. */
const TOPIC_HINTS: [RegExp, string][] = [
  [/سفر|پرواز|هتل|فرودگاه|گردش|travel|airport|flight|hotel|trip/i, 'سفر'],
  [/غذا|رستوران|آشپزی|خوراک|food|restaurant|cook|dinner/i, 'غذا و رستوران'],
  [/کار|شغل|مصاحبه|دفتر|همکار|job|work|interview|office/i, 'کار و مصاحبه'],
  [/دانشگاه|درس|تحصیل|امتحان|university|study|exam/i, 'تحصیل'],
  [/بازی|گیم|game|gaming/i, 'بازی'],
  [/فیلم|سریال|موسیقی|music|movie|film|series/i, 'فیلم و موسیقی'],
  [/ورزش|سلامتی|ورزشگاه|health|sport|gym/i, 'سلامت و ورزش'],
  [/خانواده|دوست|دوستی|family|friend/i, 'خانواده و دوستان'],
  [/گرامر|دستور زبان|جمله|تلفظ|grammar|pronunciation|sentence/i, 'گرامر و تلفظ'],
]

function topicsFromChat(msgs: Msg[]): string[] {
  const found: string[] = []
  for (const m of msgs.slice(-14)) {
    if (m.role !== 'me') continue
    for (const [re, label] of TOPIC_HINTS) {
      if (re.test(m.fa) && !found.includes(label.trim())) found.push(label.trim())
    }
  }
  return found.slice(-5)
}

export function VoiceAssistant() {
  const close = useUi((s) => s.closeAssistant)
  const seed = useUi((s) => s.assistantSeed)
  const goExplore = useUi((s) => s.goExplore)
  const setTab = useUi((s) => s.setTab)
  const { profile, progress, settings, updateSettings, incrementAssistant, recordActivity, toast } = useApp()
  const cards = useVocab((s) => s.cards)
  const { current } = useLessonStates()
  const online = useOnline()

  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [listening, setListening] = useState(false)
  const [state, setState] = useState<AssistantState>(initialAssistantState)
  const [voiceOn, setVoiceOn] = useState(settings.assistantVoice)
  const idRef = useRef(1)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const stopRef = useRef<null | (() => void)>(null)
  const timers = useRef<number[]>([])
  const startedRef = useRef(false)
  const aiAbort = useRef<AbortController | null>(null)
  const aiFailedOnce = useRef(false)

  const dueWords = useMemo(() => Object.values(cards).filter((c) => c.due <= Date.now()).length, [cards])
  const newWords = useMemo(() => Object.values(cards).filter((c) => c.reviews === 0).length, [cards])

  const buildCtx = (st: AssistantState): AssistantContext => ({
    name: profile?.name ?? 'دوست من',
    level: profile?.level ?? 'a1',
    dailyMinutes: profile?.dailyMinutes ?? 10,
    dailyXp: progress.dailyXp[todayKey()] ?? 0,
    targetXp: { 5: 20, 10: 40, 15: 60, 20: 80, 30: 120 }[profile?.dailyMinutes ?? 10] ?? 40,
    streak: progress.streak,
    dueWords,
    newWords,
    currentLesson: current,
    state: st,
  })

  const buildLearner = (chat: Msg[] = messages): AiLearner => {
    const goal = goals.find((g) => g.id === profile?.goal)
    const acc = progress.accuracy.total ? Math.round((progress.accuracy.correct / progress.accuracy.total) * 100) : undefined
    const weak = Object.entries(progress.grammar)
      .filter(([, v]) => v < 70)
      .sort((a, b) => a[1] - b[1])
      .slice(0, 3)
      .map(([id]) => id)
    const ctx = buildCtx(state)
    const levelIdx = Math.max(0, levelOrder.indexOf(profile?.level ?? 'pre-a1'))
    const nearby = levelOrder.slice(Math.max(0, levelIdx - 1), levelIdx + 1)
    return {
      ...ctx,
      levelLabel: levelLabel(ctx.level),
      goal: profile?.goal,
      goalLabel: goal?.label,
      goalHint: goal?.hint,
      interests: (profile?.interests ?? []).map((id) => interests.find((i) => i.id === id)?.label ?? id),
      totalXp: progress.xp,
      hearts: progress.hearts,
      gems: progress.gems,
      lessonsDone: Object.keys(progress.completed).length,
      lessonsTotal: allLessons.length,
      accuracyPct: acc,
      weakGrammar: weak,
      podcastsDone: Object.values(progress.podcasts).filter((p) => p.completed).length,
      booksRead: Object.values(progress.books).filter((b) => (b.percent ?? 0) >= 100).length,
      recentTopics: topicsFromChat(chat),
      library: {
        podcasts: podcastEpisodes.filter((e) => nearby.includes(e.level)).map((e) => e.titleFa),
        books: books.filter((b) => nearby.includes(b.level)).map((b) => b.titleFa),
      },
    }
  }

  const quickPrompts = useMemo(() => {
    const goal = goals.find((g) => g.id === profile?.goal)?.label ?? 'زندگی روزمره'
    return [`درباره ${goal} حرف بزنیم`, 'جمله انگلیسیمو اصلاح کن', 'یه کلمه یادم بده']
  }, [profile?.goal])

  const speakReply = (r: Pick<Msg, 'fa' | 'speak' | 'speakLang'>) => {
    if (!voiceOn) return
    setSpeaking(true)
    const done = () => setSpeaking(false)
    if (r.speak && r.speakLang === 'en') {
      // Speak the English model sentence first, then the Persian explanation in a warm Persian voice.
      speak(r.speak, false, () => {
        window.setTimeout(() => {
          if (!r.fa) { done(); return }
          speakFa(r.fa, done)
        }, 220)
      }, 'a')
    } else {
      speakFa(r.fa, done)
    }
  }

  const pushLino = (r: AssistantReply) => {
    const msg: Msg = { id: idRef.current++, role: 'lino', fa: r.fa, en: r.en, speak: r.speak, speakLang: r.speakLang, actions: r.actions }
    setMessages((m) => [...m, msg])
    if (r.state) setState(r.state)
    if (r.effect) { updateSettings({ theme: r.effect }); toast(r.effect === 'dark' ? 'حالت شب فعال شد' : 'حالت روشن فعال شد', 'success') }
    if (r.award && recordActivity(r.award.key, r.award.pct, 60, r.award.xp)) toast(`${faNum(r.award.xp)} امتیاز از دستیار صوتی!`, 'success')
    speakReply(msg)
  }

  const send = (raw: string) => {
    const text = raw.trim()
    if (!text || typing) return
    haptic(8)
    setInput('')
    setMessages((m) => [...m, { id: idRef.current++, role: 'me', fa: text }])
    incrementAssistant()
    setTyping(true)

    const ctx = buildCtx(state)
    // Deterministic modes (quiz / conversation / pronunciation) stay on-device so scoring never drifts.
    const useAi = settings.aiEnabled && online && state.mode === 'idle'
    if (!useAi) {
      const delay = 450 + Math.min(1100, text.length * 22)
      const timer = window.setTimeout(() => {
        setTyping(false)
        pushLino(respond(text, ctx))
      }, delay)
      timers.current.push(timer)
      return
    }

    const ctrl = new AbortController()
    aiAbort.current = ctrl
    // `messages` is the render-time snapshot, so the message just typed is NOT in it yet.
    // Add it explicitly or Lino would keep answering the previous turn.
    const history = buildChatHistory(messages, text)
    const learner = buildLearner([...messages, { id: -1, role: 'me', fa: text }])
    askLino(history, learner, { signal: ctrl.signal, model: AI_MODELS.includes(settings.aiModel as typeof AI_MODELS[number]) ? settings.aiModel : undefined })
      .then((answer) => {
        if (ctrl.signal.aborted) return
        setTyping(false)
        const reply = parseAiReply(answer)
        pushLino({ fa: reply.fa || answer, en: reply.en, speak: reply.en, speakLang: reply.en ? 'en' : undefined })
      })
      .catch(() => {
        if (ctrl.signal.aborted) return
        setTyping(false)
        pushLino(respond(text, ctx))
        if (!aiFailedOnce.current) {
          aiFailedOnce.current = true
          toast('نتوانستم به سرویس هوش مصنوعی وصل شوم؛ از حالت آفلاین استفاده میکنم.', 'info')
        }
      })
      .finally(() => { if (aiAbort.current === ctrl) aiAbort.current = null })
  }

  // Initial greeting + optional seeded prompt
  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true
    const ctx = buildCtx(initialAssistantState)
    const opening = openingReply(ctx)
    const msg: Msg = { id: idRef.current++, role: 'lino', fa: opening.fa, actions: opening.actions }
    setMessages([msg])
    const t = window.setTimeout(() => {
      if (seed) send(seed)
      else speakReply(msg)
    }, 500)
    timers.current.push(t)
    return () => { timers.current.forEach((x) => window.clearTimeout(x)); aiAbort.current?.abort(); cancelSpeech(); stopRef.current?.() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  useEffect(() => {
    const el = inputRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(112, el.scrollHeight)}px`
  }, [input])

  const resetChat = () => {
    aiAbort.current?.abort(); setTyping(false)
    cancelSpeech(); setSpeaking(false)
    setState(initialAssistantState)
    const opening = openingReply(buildCtx(initialAssistantState))
    const msg: Msg = { id: idRef.current++, role: 'lino', fa: opening.fa, actions: opening.actions }
    setMessages([msg])
    speakReply(msg)
  }

  const toggleMic = () => {
    if (listening) { stopRef.current?.(); setListening(false); return }
    if (!recognitionSupported()) { toast('این مرورگر تشخیص صدا ندارد؛ می‌توانی پیامت را بنویسی.', 'info'); return }
    if (!online) { toast('تشخیص صدای مرورگر به اینترنت نیاز دارد. الان می‌توانی بنویسی یا از میکروفون بخش گفتار استفاده کنی.', 'info'); return }
    cancelSpeech(); setSpeaking(false)
    setListening(true)
    const lang = state.mode === 'conversation' || state.mode === 'pronounce' || state.mode === 'quiz' ? 'en-US' : 'fa-IR'
    stopRef.current = startRecognition(
      (t) => { setListening(false); send(t) },
      (code) => { setListening(false); if (code !== 'aborted') toast(code === 'not-allowed' ? 'اجازه دسترسی به میکروفون داده نشد.' : 'صدا را متوجه نشدم؛ دوباره امتحان کن.', 'error') },
      () => setListening(false),
      lang,
    )
  }

  const onAction = (a: AssistantAction) => {
    if (a.kind === 'prompt') { send(a.value); return }
    cancelSpeech(); close()
    if (a.value === 'path') setTab('path')
    else goExplore(a.value as Parameters<typeof goExplore>[0])
  }

  const lastActions = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i--) if (messages[i].role === 'lino') return messages[i].actions ?? []
    return []
  }, [messages])

  const aiLive = settings.aiEnabled && online && state.mode === 'idle'
  const status = listening ? 'در حال گوش دادن…' : typing ? 'لینو دارد فکر می‌کند…' : speaking ? 'لینو صحبت می‌کند…' : online ? (aiLive ? 'آماده گفت‌وگو · هوش مصنوعی' : 'آماده گفت‌وگو · آفلاین') : 'آفلاین — همه‌چیز روی دستگاه تو'

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[55] flex flex-col overflow-hidden bg-[#0B0820] text-white">
      {/* ambient backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-20 -top-24 size-72 rounded-full bg-brand/50 blur-3xl animate-blob" />
        <div className="absolute -left-24 top-40 size-72 rounded-full bg-electric/40 blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute -bottom-24 right-1/3 size-72 rounded-full bg-berry/30 blur-3xl animate-blob" style={{ animationDelay: '4s' }} />
        <div className="dots absolute inset-0 opacity-[0.12]" />
      </div>

      {/* header */}
      <div className="safe-top relative z-10 flex items-center gap-3 px-4 pb-2 pt-4">
        <button aria-label="بستن دستیار صوتی" onClick={() => { cancelSpeech(); close() }} className="grid size-10 place-items-center rounded-full bg-white/10 backdrop-blur transition hover:bg-white/20"><X size={20} /></button>
        <div className="min-w-0 flex-1">
          <h1 className="flex items-center gap-2 truncate text-base font-black">
            لینو <span className="font-bold text-white/50">· دستیار صوتی</span>
            {aiLive && <span className="shrink-0 rounded-full bg-electric/25 px-2 py-0.5 text-[9px] font-bold text-[#B9E8FF]">AI</span>}
          </h1>
          <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] text-white/60">
            <span className={cn('inline-block size-1.5 shrink-0 rounded-full', online ? 'bg-win' : 'bg-sun')} />
            <span className="truncate">{status}</span>
          </p>
        </div>
        {speaking || typing ? <button aria-label="توقف لینو" onClick={() => { aiAbort.current?.abort(); setTyping(false); cancelSpeech(); setSpeaking(false) }}
          className="grid size-10 place-items-center rounded-full bg-coral/80 text-white backdrop-blur transition hover:bg-coral"><Square size={15} /></button> : null}
        <button aria-label={voiceOn ? 'خاموش کردن صدای لینو' : 'روشن کردن صدای لینو'} onClick={() => { setVoiceOn(!voiceOn); updateSettings({ assistantVoice: !voiceOn }); if (voiceOn) cancelSpeech() }}
          className={cn('grid size-10 place-items-center rounded-full backdrop-blur transition', voiceOn ? 'bg-white/15 text-white' : 'bg-white/5 text-white/40')}>
          {voiceOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
        <button aria-label="گفت‌وگوی جدید" onClick={resetChat} className="grid size-10 place-items-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20"><RotateCcw size={17} /></button>
      </div>

      {/* stage */}
      <div className="relative z-10 flex items-center gap-4 px-5 pb-3 pt-1">
        <div className="relative grid size-[86px] shrink-0 place-items-center">
          <span className={cn('absolute inset-1 rounded-full bg-brand/40 blur-xl', (speaking || listening || typing) && 'animate-pulse')} />
          <span className={cn('absolute inset-0 rounded-full border border-white/15', listening && 'animate-pingSlow border-coral/50')} />
          <Mascot size={82} mood={listening ? 'think' : speaking ? 'cheer' : typing ? 'think' : 'happy'} float={!speaking} />
        </div>
        <div className="min-w-0 flex-1 rounded-3xl border border-white/10 bg-white/[0.07] p-3.5 backdrop-blur-xl">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-extrabold text-white/90">{speaking ? 'صدای لینو' : listening ? 'میکروفون روشن است' : 'همیشه کنارته'}</span>
            <Wave active={speaking || listening || typing} />
          </div>
          <p className="text-[12px] leading-6 text-white/70">
            {speaking ? 'لینو با صدای طبیعی دارد جوابت را می‌خواند. هر وقت خواستی می‌توانی صحبتش را قطع کنی و بنویسی.' : listening ? 'هرچه می‌خواهی بگو؛ لینو گوش می‌دهد.' : typing ? 'یک لحظه صبر کن…' : aiLive
              ? 'به فارسی یا انگلیسی بنویس یا میکروفون را بزن. گفتگوی آزاد با لینو باهوش، تمرینها آفلاین.'
              : ' به فارسی یا انگلیسی بنویس یا میکروفون را بزن. لینو مکالمه، تمرین و توضیحها را آفلاین و روی دستگاهت انجام می‌دهد.'}
          </p>
        </div>
      </div>

      {/* chat */}
      <div ref={scrollRef} role="log" aria-live="polite" className="scroll-y relative z-10 flex-1 space-y-3 px-4 pb-3">
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div key={m.id} initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.22 }}
              className={cn('flex gap-2', m.role === 'me' ? 'justify-start flex-row-reverse' : 'justify-start')}>
              {m.role === 'lino' && (
                <div className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-electric text-white shadow-glow"><Bot size={16} /></div>
              )}
              <div className={cn('max-w-[82%] space-y-2 rounded-[1.4rem] px-4 py-3 text-[13px] leading-7 shadow-lg',
                m.role === 'me' ? 'rounded-tr-md bg-gradient-to-br from-[#7C5CFF] to-[#4B7BFF] text-white' : 'rounded-tl-md border border-white/10 bg-white/[0.09] text-white/95 backdrop-blur-xl')}>
                <div className="flex items-start gap-2">
                  <p className="fa-prose min-w-0 flex-1 whitespace-pre-line"><Mixed text={m.fa} /></p>
                  {m.role === 'lino' && <button aria-label="کپی پاسخ لینو" title="کپی پاسخ" onClick={() => { void navigator.clipboard?.writeText(m.fa); toast('پاسخ کپی شد.', 'success') }}
                    className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-white/45 transition hover:bg-white/10 hover:text-white"><Copy size={12} /></button>}
                </div>
                {m.en && (
                  <div className="flex items-start gap-2 rounded-2xl bg-black/20 px-3 py-2">
                    <button aria-label="پخش جمله انگلیسی" onClick={() => { setSpeaking(true); speak(m.speak ?? m.en!, false, () => setSpeaking(false), 'a') }} className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-white/15 text-white"><Volume2 size={14} /></button>
                    <p className="ltr text-[13px] font-bold leading-6 text-white">{m.en}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {typing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
            <div className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-brand to-electric"><Bot size={16} /></div>
            <div className="flex gap-1 rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.09] px-4 py-3">
              {[0, 1, 2].map((i) => <span key={i} className="size-1.5 animate-bounce rounded-full bg-white/70" style={{ animationDelay: `${i * 140}ms` }} />)}
            </div>
          </motion.div>
        )}
      </div>

      {/* actions + composer */}
      <div className="safe-bottom relative z-10 border-t border-white/10 bg-[#0B0820]/70 px-4 pb-3 pt-3 backdrop-blur-2xl">
        {messages.length <= 1 && !typing && !input && (
          <div className="no-scrollbar -mx-1 mb-2 flex gap-2 overflow-x-auto px-1 pb-0.5">
            {quickPrompts.map((q) => (
              <button key={q} onClick={() => { setInput(q); inputRef.current?.focus() }}
                className="min-h-8 shrink-0 rounded-full border border-brand/25 bg-brand/15 px-3 text-[11px] font-bold text-[#CFC0FF] transition hover:bg-brand/25">{q}</button>
            ))}
          </div>
        )}
        {lastActions.length > 0 && !typing && messages.length > 1 && (
          <div className="no-scrollbar -mx-1 mb-2.5 flex gap-2 overflow-x-auto px-1 pb-0.5">
            {lastActions.map((a) => (
              <button key={a.label} onClick={() => onAction(a)}
                className="min-h-9 shrink-0 rounded-full border border-white/15 bg-white/10 px-3.5 text-xs font-bold text-white/90 transition hover:bg-white/20 active:scale-95">
                {a.label}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-end gap-2">
          <button aria-label={listening ? 'توقف ضبط صدا' : 'ضبط صدا'} onClick={toggleMic}
            className={cn('relative grid size-12 shrink-0 place-items-center rounded-2xl transition', listening ? 'bg-coral text-white' : 'bg-white/10 text-white/85 hover:bg-white/20')}>
            {listening ? <Square size={18} /> : <Mic size={20} />}
            {listening && <span className="absolute inset-0 animate-pingSlow rounded-2xl border-2 border-coral/60" />}
          </button>
          <form className="flex min-w-0 flex-1 items-end gap-2 rounded-[1.4rem] border border-white/15 bg-white/10 p-1.5 pr-4 focus-within:border-brand/60 focus-within:bg-white/[0.14]" onSubmit={(e) => { e.preventDefault(); send(input) }}>
            <textarea ref={inputRef} rows={1} value={input} onChange={(e) => setInput(e.target.value)}
              onFocus={() => { if (speaking) { cancelSpeech(); setSpeaking(false) } }}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) } }}
              placeholder={state.mode === 'conversation' || state.mode === 'pronounce' ? 'Type or speak in English…' : 'پیامت را بنویس… (Enter ارسال)'}
              aria-label="پیام به لینو"
              className={cn('no-scrollbar max-h-28 min-h-9 min-w-0 flex-1 resize-none bg-transparent py-2 text-sm font-semibold leading-6 text-white outline-none placeholder:text-white/40', (state.mode === 'conversation' || state.mode === 'pronounce') && 'ltr text-start')} />
            <button type="submit" aria-label="ارسال پیام" disabled={!input.trim() || typing}
              className="mb-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-electric text-white shadow-glow transition hover:brightness-110 active:scale-90 disabled:opacity-40">
              <ArrowUp size={18} />
            </button>
          </form>
        </div>
        <p className="mt-2 text-center text-[10px] leading-5 text-white/40">{aiLive
          ? 'لینو حالا به مدل زبانی متصل است و می‌تواند آزادانه حرف بزند. اگر اینترنت نباشد، به موتور آفلاین برمی‌گردد.'
          : 'لینو در حالت آفلاین است؛ مکالمه‌های نوشته‌شده، تمرین‌ها و توضیح‌ها بدون اینترنت کار می‌کنند.'}</p>
      </div>
    </motion.div>
  )
}

export const assistantSampleLines = L
