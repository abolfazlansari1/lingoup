import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { BottomNav } from '@/components/BottomNav'
import { Sidebar } from '@/components/Sidebar'
import { PhoneFrame } from '@/components/PhoneFrame'
import { Toasts } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { BirdMark } from '@/components/BirdMark'
import { useLessonStates } from '@/features/learning-path/states'
import { Dashboard } from '@/features/dashboard/Dashboard'
import { useVocab } from '@/store/useVocab'
import { Onboarding } from '@/features/onboarding/Onboarding'
import { useApp } from '@/store/useApp'
import { useUi } from '@/store/useUi'
import type { Lesson } from '@/types'
import { useMedia } from '@/utils/useMedia'
import { dailyXpTarget, goals } from '@/data/options'
import { todayKey } from '@/utils/format'
import { maybeRemind, maybeStreakRemind, scheduleReminder } from '@/utils/notifications'
import { stopAmbient, resumeAmbientIfEnabled } from '@/utils/ambient'
import { App as CapacitorApp } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'

const LearningPath = lazy(() => import('@/features/learning-path/LearningPath').then((m) => ({ default: m.LearningPath })))
const LessonPlayer = lazy(() => import('@/features/lessons/LessonPlayer').then((m) => ({ default: m.LessonPlayer })))
const Practice = lazy(() => import('@/features/practice/Practice').then((m) => ({ default: m.Practice })))
const Vocabulary = lazy(() => import('@/features/vocabulary/Vocabulary').then((m) => ({ default: m.Vocabulary })))
const ProfileScreen = lazy(() => import('@/features/profile/Profile').then((m) => ({ default: m.ProfileScreen })))
const VoiceAssistant = lazy(() => import('@/features/assistant/VoiceAssistant').then((m) => ({ default: m.VoiceAssistant })))

const scale = { sm: 0.92, md: 1, lg: 1.12 }

function Loading() {
  return (
    <div className="app-bg grid h-full min-h-[100dvh] place-items-center">
      <div className="flex flex-col items-center gap-4">
        <div className="grid size-24 place-items-center rounded-[1.8rem] bg-gradient-to-br from-[#9B5CFF] to-[#5B21B6] shadow-glow"><BirdMark size={72} /></div>
        <p className="text-lg font-black">لینگو<span className="text-gradient">آپ</span></p>
        <div className="h-2 w-40 overflow-hidden rounded-full bg-surface2">
          <div className="h-full w-1/2 animate-shimmer rounded-full bg-gradient-to-l from-brand via-electric to-brand bg-[length:200%_100%]" />
        </div>
        <p className="text-xs text-muted">در حال آماده‌سازی دنیای تو…</p>
      </div>
    </div>
  )
}

export default function App() {
  const { ready, profile, settings, hydrate } = useApp()
  const tab = useUi((s) => s.tab)
  const setTab = useUi((s) => s.setTab)
  const assistantOpen = useUi((s) => s.assistantOpen)
  const [lesson, setLesson] = useState<Lesson | null>(null)
  const { current } = useLessonStates()
  const streak = useApp((s) => s.progress.streak)
  const todayXp = useApp((s) => s.progress.dailyXp[todayKey()] ?? 0)
  const desktop = useMedia('(min-width: 1024px) and (pointer: fine)')
  const prefersDark = useMedia('(prefers-color-scheme: dark)')

  // Hardware / browser back: stay inside the app and walk the in-app screen stack.
  const lessonRef = useRef(lesson)
  lessonRef.current = lesson
  useEffect(() => {
    const handleBack = () => {
      if (lessonRef.current) { setLesson(null); return true }
      return useUi.getState().back()
    }
    let remove: (() => void) | undefined
    void CapacitorApp.addListener('backButton', () => { handleBack() }).then((h) => { remove = () => h.remove() }).catch(() => undefined)
    if (Capacitor.isNativePlatform()) return () => remove?.()
    window.history.pushState({ lingoup: true }, '')
    const onPop = () => {
      if (!handleBack()) window.history.pushState({ lingoup: true }, '')
    }
    window.addEventListener('popstate', onPop)
    return () => { window.removeEventListener('popstate', onPop); remove?.() }
  }, [])

  useEffect(() => { void hydrate(); void useVocab.getState().load() }, [hydrate])

  // Daily reminder + a streak-save nudge four hours before midnight.
  useEffect(() => {
    if (!profile || !settings.notifications) return
    const st = useApp.getState()
    const target = dailyXpTarget[profile.dailyMinutes] ?? 40
    const goalDone = () => (useApp.getState().progress.dailyXp[todayKey()] ?? 0) >= target
    const info = {
      name: profile.name, streak, dailyXp: todayXp, targetXp: target,
      dueWords: Object.values(useVocab.getState().cards).filter((c) => c.due <= Date.now()).length,
      goalLabel: goals.find((g) => g.id === profile.goal)?.label,
    }
    const toast = (text: string) => st.toast(text, 'info')
    maybeRemind(settings.reminderHour, goalDone, info, toast)
    maybeStreakRemind(streak, goalDone, info, toast)
    return scheduleReminder(settings.reminderHour, info, { goalDone, studiedToday: goalDone, streak, onInApp: toast })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.name, settings.notifications, settings.reminderHour, streak, todayXp])

  // Background pad resumes on the first interaction after a reload (autoplay is blocked otherwise).
  useEffect(() => {
    if (!settings.music) { stopAmbient(); return }
    const start = () => resumeAmbientIfEnabled(true)
    window.addEventListener('pointerdown', start, { once: true })
    return () => window.removeEventListener('pointerdown', start)
  }, [settings.music])
  useEffect(() => {
    const dark = settings.theme === 'dark' || (settings.theme === 'system' && prefersDark)
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.style.setProperty('--font-scale', String(scale[settings.fontSize]))
    document.documentElement.lang = 'fa'
    document.documentElement.dir = 'rtl'
  }, [settings.theme, settings.fontSize, prefersDark])

  if (!ready) return <Loading />

  if (!profile) {
    return (
      <div className="app-bg relative grid min-h-[100dvh] place-items-center overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand/25 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 size-96 rounded-full bg-electric/20 blur-3xl" />
        <div className="relative h-[100dvh] w-full overflow-hidden bg-bg lg:h-[min(880px,calc(100vh-40px))] lg:max-w-[440px] lg:rounded-[2.7rem] lg:border lg:border-line lg:shadow-[0_50px_100px_-30px_rgba(20,10,60,0.55)]">
          <Onboarding />
          <Toasts />
        </div>
      </div>
    )
  }

  const screen = (
    <Suspense fallback={<div className="grid h-64 place-items-center"><Mascot size={80} mood="think" /></div>}>
      {tab === 'home' && <Dashboard current={current} onStart={setLesson} />}
      {tab === 'profile' && <ProfileScreen />}
      {tab === 'path' && <LearningPath onStart={setLesson} />}
      {tab === 'explore' && <Practice />}
      {tab === 'vocab' && <Vocabulary />}
    </Suspense>
  )

  const overlays = (
    <>
      <Suspense fallback={null}>
        {lesson && <LessonPlayer key={lesson.id} lesson={lesson} onExit={() => setLesson(null)} />}
        <AnimatePresence>{assistantOpen && <VoiceAssistant />}</AnimatePresence>
      </Suspense>
      <Toasts />
    </>
  )

  if (desktop && !settings.phonePreview) {
    return (
      <div className="desktop-shell app-bg relative flex h-[100dvh] overflow-hidden text-ink">
        <Sidebar tab={tab} onChange={setTab} />
        <main className="scroll-y relative flex-1">
          <div className="mx-auto min-h-full w-full max-w-[1060px] px-8 py-7">{screen}</div>
        </main>
        {overlays}
      </div>
    )
  }

  const mobileShell = (
    <div className="app-bg safe-top relative flex h-full flex-col overflow-hidden text-ink">
      <main className="scroll-y relative flex-1">{screen}</main>
      <BottomNav tab={tab} onChange={setTab} />
      {overlays}
    </div>
  )

  if (desktop && settings.phonePreview) return <PhoneFrame>{mobileShell}</PhoneFrame>
  return <div className="h-[100dvh]">{mobileShell}</div>
}
