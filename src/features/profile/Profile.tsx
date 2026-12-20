import { useEffect, useRef, useState } from 'react'
import {
  Award, Bell, Bot, BookOpen, Clock, Download, Flame, Info, Languages, Library, Medal, Mic, Pencil, RotateCcw,
  ShieldCheck, Smartphone, Sparkles, Target, Upload, Volume2, Zap,
} from 'lucide-react'
import { Badge, Button, Card, IconBubble, Modal, ProgressBar, RingProgress, SectionHeader, Select, Tabs, TextField, Toggle } from '@/components/ui'
import { avatarColors, avatarEmojis, dailyOptions, dailyXpTarget, goals, levelLabel, levels } from '@/data/options'
import { Mixed } from '@/components/Mixed'
import { startAmbient, stopAmbient } from '@/utils/ambient'
import { notificationPermission, requestNotifications, testReminder, testStreakReminder } from '@/utils/notifications'
import { achievementStats, leagueFor } from '@/data/gamification'
import { allLessons } from '@/data/curriculum'
import { grammarTopics } from '@/data/grammar/topics'
import { podcastEpisodes } from '@/data/podcasts/episodes'
import { books } from '@/data/books/library'
import { useApp, weekKey } from '@/store/useApp'
import { useVocab } from '@/store/useVocab'
import { useUi } from '@/store/useUi'
import { cn, faNum, todayKey } from '@/utils/format'
import { speak, speakFa } from '@/utils/speech'
import { AI_MODELS, askLino } from '@/utils/ai'
import type { CefrLevel, FontSize, Profile, ThemeMode } from '@/types'

const weekdays = ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش']

export function ProfileScreen() {
  const { profile, progress, settings, updateSettings, exportData, importData, resetAll, toast } = useApp()
  const cards = useVocab((v) => v.cards)
  const { setTab, goExplore } = useUi()
  const fileRef = useRef<HTMLInputElement>(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const [info, setInfo] = useState<'about' | 'privacy' | null>(null)
  const [editOpen, setEditOpen] = useState(false)
  if (!profile) return null

  const doExport = () => {
    const blob = new Blob([JSON.stringify(exportData(), null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `lingoup-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
    toast('فایل پشتیبان ذخیره شد', 'success')
  }
  const doImport = async (file: File) => {
    try {
      const ok = await importData(JSON.parse(await file.text()))
      toast(ok ? 'اطلاعات با موفقیت بازیابی شد' : 'این فایل پشتیبان معتبر نیست', ok ? 'success' : 'error')
    } catch { toast('خواندن فایل ناموفق بود', 'error') }
  }

  const hours = Math.floor(progress.studySeconds / 3600)
  const mins = Math.floor((progress.studySeconds % 3600) / 60)
  const studyTime = `${faNum(hours)}:${faNum(mins).padStart(2, '۰')}`
  const savedWords = Object.keys(cards).length
  const learnedWords = Object.values(cards).filter((c) => c.learned || (c.interval >= 21 && c.reps >= 3)).length
  const accuracyPct = progress.accuracy.total ? Math.round((progress.accuracy.correct / progress.accuracy.total) * 100) : 0
  const lessonsDone = Object.keys(progress.completed).length
  const grammarPassed = Object.values(progress.grammar).filter((s) => s >= 75).length
  const podcastsDone = Object.values(progress.podcasts).filter((p) => p.completed).length
  const booksDone = Object.values(progress.books).filter((b) => b.completed).length
  const goalLabel = goals.find((g) => g.id === profile.goal)?.label ?? 'تسلط عمومی'
  const league = leagueFor(progress, weekKey())
  const ach = achievementStats(progress, cards)
  const target = dailyXpTarget[profile.dailyMinutes]
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i))
    return { key: todayKey(d), label: weekdays[d.getDay()], xp: progress.dailyXp[todayKey(d)] ?? 0 }
  })
  const maxXp = Math.max(target, ...week.map((w) => w.xp), 10)

  const skills: { label: string; text: string; pct: number; tone: 'brand' | 'win' | 'sun' | 'electric' | 'coral'; icon: React.ReactNode; iconClass: string; onClick: () => void }[] = [
    { label: 'درس‌های مسیر', text: `${faNum(lessonsDone)} از ${faNum(allLessons.length)}`, pct: (lessonsDone / allLessons.length) * 100, tone: 'brand', icon: <BookOpen size={17} />, iconClass: 'bg-brand-soft text-brand', onClick: () => setTab('path') },
    { label: 'گرامر', text: `${faNum(grammarPassed)} از ${faNum(grammarTopics.length)} مبحث`, pct: (grammarPassed / grammarTopics.length) * 100, tone: 'electric', icon: <Target size={17} />, iconClass: 'bg-electric-soft text-electric-dark dark:text-[#8BBCFF]', onClick: () => goExplore('grammar') },
    { label: 'واژگان', text: `${faNum(learnedWords)} یادگرفته از ${faNum(savedWords)} ذخیره‌شده`, pct: savedWords ? (learnedWords / savedWords) * 100 : 0, tone: 'win', icon: <Library size={17} />, iconClass: 'bg-win-soft text-win-dark dark:text-[#6BE8A8]', onClick: () => setTab('vocab') },
    { label: 'پادکست', text: `${faNum(podcastsDone)} از ${faNum(podcastEpisodes.length)} قسمت`, pct: (podcastsDone / podcastEpisodes.length) * 100, tone: 'coral', icon: <Volume2 size={17} />, iconClass: 'bg-coral-soft text-coral-dark dark:text-[#FF9BAE]', onClick: () => goExplore('podcasts') },
    { label: 'کتاب داستان', text: `${faNum(booksDone)} از ${faNum(books.length)} کتاب`, pct: (booksDone / books.length) * 100, tone: 'sun', icon: <Award size={17} />, iconClass: 'bg-sun-soft text-sun-dark dark:text-[#FFC078]', onClick: () => goExplore('books') },
    { label: 'گفتار و تلفظ', text: `${faNum(progress.speakingAttempts)} تمرین`, pct: Math.min(100, (progress.speakingAttempts / 10) * 100), tone: 'electric', icon: <Mic size={17} />, iconClass: 'bg-aqua-soft text-[#0B8B83] dark:text-[#6BE8E0]', onClick: () => goExplore('speaking') },
  ]

  return (
    <div className="space-y-4 px-5 pb-8 pt-5">
      <div className="d-two-col">
        {/* ---------------- left / main column ---------------- */}
        <div className="space-y-4">
          <section className="mesh-hero relative overflow-hidden rounded-[2rem] p-5 text-white shadow-lift">
            <div className="dots absolute inset-0 opacity-20" />
            <div className="pointer-events-none absolute -left-10 -top-14 size-44 rounded-full bg-white/10 blur-2xl" />
            <div className="relative flex items-center gap-4">
              <span className="grid size-[72px] shrink-0 place-items-center rounded-[1.6rem] text-4xl shadow-lift ring-4 ring-white/25"
                style={{ background: `linear-gradient(135deg, ${avatarColors[profile.avatar] ?? avatarColors[0]} 0%, rgba(255,255,255,0.25) 170%)` }}>
                {avatarEmojis[profile.avatar] ?? '🦊'}
              </span>
              <div className="min-w-0 flex-1">
                <h1 className="truncate text-2xl font-black">{profile.name}</h1>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                  <span className="rounded-full bg-white/15 px-2.5 py-1">سطح <span className="ltr">{levelLabel(profile.level)}</span></span>
                  <span className="rounded-full bg-white/15 px-2.5 py-1">{goalLabel}</span>
                  <span className="rounded-full bg-white/15 px-2.5 py-1">روزی {faNum(profile.dailyMinutes)} دقیقه</span>
                </div>
              </div>
              <button aria-label="ویرایش پروفایل" onClick={() => setEditOpen(true)} className="press grid size-10 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition hover:bg-white/25">
                <Pencil size={17} />
              </button>
            </div>
            <div className="relative mt-4 flex items-center justify-between gap-2 rounded-2xl bg-white/10 px-3.5 py-2.5 backdrop-blur">
              <span className="flex items-center gap-2 text-sm font-extrabold"><Flame size={18} className="text-[#FFD36B]" />{faNum(progress.streak)} روز پیاپی</span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-white/85"><span>{league.tier.emoji}</span> لیگ {league.tier.name} · رتبه {faNum(league.rank)}</span>
            </div>
          </section>

          <div className="d-grid-4 grid grid-cols-2 gap-3">
            <StatCard icon={<Zap size={18} />} tone="brand" value={faNum(progress.xp)} label="امتیاز کل" />
            <StatCard icon={<Clock size={18} />} tone="electric" value={studyTime} label="زمان مطالعه" />
            <StatCard icon={<Library size={18} />} tone="win" value={faNum(savedWords)} label="واژه ذخیره‌شده" />
            <StatCard icon={<Target size={18} />} tone="sun" value={`${faNum(accuracyPct)}٪`} label="دقت پاسخ‌ها" />
          </div>

          <Card>
            <SectionHeader title="فعالیت ۷ روز اخیر" subtitle="امتیاز روزانه‌ات" icon={<Zap size={18} className="text-electric" />}
              action={<Badge tone="brand">{faNum(week.reduce((s, w) => s + w.xp, 0))} امتیاز</Badge>} />
            <div className="mt-4 flex h-28 items-end gap-2" role="img" aria-label="نمودار فعالیت هفتگی">
              {week.map((w, i) => (
                <div key={w.key} className="flex h-full flex-1 flex-col items-center gap-1">
                  <span className={cn('num text-[10px] font-extrabold', w.xp ? 'text-ink' : 'text-transparent')}>{faNum(w.xp)}</span>
                  <div className="flex w-full flex-1 items-end">
                    <div className={cn('w-full rounded-lg transition-all', w.xp ? 'bg-gradient-to-t from-electric to-brand shadow-[0_4px_12px_-4px_rgba(109,74,255,0.6)]' : 'bg-surface2', i === 6 && 'ring-2 ring-sun/70 ring-offset-1 ring-offset-surface')}
                      style={{ height: `${Math.max(5, (w.xp / maxXp) * 100)}%` }} />
                  </div>
                  <span className={cn('text-[11px] font-bold', i === 6 ? 'text-brand' : 'text-muted')}>{w.label}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="space-y-2">
            <SectionHeader title="مهارت‌ها" subtitle="پیشرفت تو در هر بخش" icon={<Sparkles size={18} className="text-brand" />} />
            <div className="space-y-1">
              {skills.map((s) => (
                <button key={s.label} onClick={s.onClick} className="flex w-full items-center gap-3 rounded-2xl p-2 text-start transition hover:bg-surface2">
                  <span className={cn('grid size-10 shrink-0 place-items-center rounded-2xl', s.iconClass)}>{s.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2 text-xs font-extrabold">
                      <span>{s.label}</span><span className="num shrink-0 text-[11px] font-bold text-muted">{s.text}</span>
                    </span>
                    <ProgressBar value={s.pct} max={100} tone={s.tone} className="mt-1.5 h-2" showGlow={false} />
                  </span>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* ---------------- right / side column ---------------- */}
        <div className="space-y-4">
          <Card>
            <div className="flex items-center gap-4">
              <RingProgress value={ach.unlocked} max={ach.total} size={78} stroke={8} tone="#FF9838">
                <div className="text-center leading-none">
                  <p className="num text-lg font-black">{faNum(ach.unlocked)}</p>
                  <p className="mt-0.5 text-[9px] font-bold text-muted">از {faNum(ach.total)}</p>
                </div>
              </RingProgress>
              <div className="min-w-0 flex-1">
                <p className="font-black">دستاوردها</p>
                <p className="mt-0.5 text-xs leading-5 text-muted">{ach.unlocked === ach.total ? 'همه نشان‌ها را گرفتی! 🎉' : `${faNum(ach.total - ach.unlocked)} نشان دیگر تا تکمیل کلکسیون`}</p>
                <Button size="sm" variant="soft" className="mt-2" icon={<Medal size={15} />} onClick={() => goExplore('achievements')}>دیدن دستاوردها</Button>
              </div>
            </div>
          </Card>

          <Card className="space-y-4">
            <SectionHeader title="ظاهر برنامه" icon={<Sparkles size={18} className="text-brand" />} />
            <div>
              <p className="mb-1.5 text-xs font-bold text-muted">پوسته</p>
              <Tabs<ThemeMode> value={settings.theme} onChange={(theme) => updateSettings({ theme })}
                items={[{ id: 'system', label: 'سیستم' }, { id: 'light', label: 'روشن' }, { id: 'dark', label: 'تیره' }]} />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-bold text-muted">اندازه متن</p>
              <Tabs<FontSize> value={settings.fontSize} onChange={(fontSize) => updateSettings({ fontSize })}
                items={[{ id: 'sm', label: 'کوچک' }, { id: 'md', label: 'متوسط' }, { id: 'lg', label: 'بزرگ' }]} />
            </div>
            <SettingRow icon={<Smartphone size={17} />} title="پیش‌نمایش قاب گوشی" desc="روی دسکتاپ برنامه را داخل قاب گوشی ببین">
              <Toggle label="قاب گوشی" checked={settings.phonePreview} onChange={(phonePreview) => updateSettings({ phonePreview })} />
            </SettingRow>
          </Card>

          <Card className="space-y-3.5">
            <SectionHeader title="صدا و دستیار" icon={<Volume2 size={18} className="text-electric" />} />
            <SettingRow icon={<Volume2 size={17} />} title="صدای طبیعی داخلی" desc="کلیپ‌های صوتی از پیش ضبط‌شده؛ کاملاً آفلاین">
              <Toggle label="صدای داخلی برنامه" checked={settings.bundledAudio} onChange={(bundledAudio) => updateSettings({ bundledAudio })} />
            </SettingRow>
            <SettingRow icon={<Mic size={17} />} title="صدای لینو" desc="پاسخ‌های دستیار صوتی با صدای طبیعی خوانده شود">
              <Toggle label="صدای دستیار" checked={settings.assistantVoice} onChange={(assistantVoice) => updateSettings({ assistantVoice })} />
            </SettingRow>
            <SettingRow icon={<Sparkles size={17} />} title="ترجیح صدای طبیعی مرورگر" desc="اگر کلیپ داخلی خاموش باشد، بهترین صدای مرورگر انتخاب می‌شود">
              <Toggle label="صدای طبیعی مرورگر" checked={settings.naturalVoice} onChange={(naturalVoice) => updateSettings({ naturalVoice })} />
            </SettingRow>
            <Select<number> label="سرعت صدای لینو" value={settings.assistantRate}
              options={[{ value: 0.8, label: 'آهسته' }, { value: 1, label: 'طبیعی' }, { value: 1.2, label: 'سریع' }]}
              onChange={(assistantRate) => updateSettings({ assistantRate })} />
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="soft" icon={<Volume2 size={15} />} onClick={() => speak('Hello! This is how I sound in English.', false)}>نمونه انگلیسی</Button>
              <Button size="sm" variant="soft" icon={<Sparkles size={15} />} onClick={() => speakFa('سلام! من لینو هستم؛ خوشحالم که کنارتم.')}>نمونه فارسی</Button>
            </div>
          </Card>

          <Card className="space-y-3.5">
            <SectionHeader title="لینو و هوش مصنوعی" icon={<Bot size={18} className="text-electric" />} />
            <SettingRow icon={<Bot size={17} />} title="لینوی باهوش" desc="گفتگوی آزاد با مدل زبانی؛ اگر وصل نشد، لینو به حالت آفلاین برمیگردد">
              <Toggle label="هوش مصنوعی" checked={settings.aiEnabled} onChange={(aiEnabled) => updateSettings({ aiEnabled })} />
            </SettingRow>
            <Select<string> label="مدل زبانی" value={settings.aiModel}
              options={AI_MODELS.map((m) => ({ value: m, label: m }))}
              onChange={(aiModel) => updateSettings({ aiModel })} />
            <p className="text-[11px] leading-5 text-muted">
              کلید سرویس فقط روی سرور واسط نگهداری میشود و در برنامه یا مخزن گیت وجود ندارد. برای گفتگوی آزاد به اینترنت نیاز است؛ تمرینها و سایر بخشها آفلاین کار میکنند.
            </p>
            <Button size="sm" variant="soft" icon={<Zap size={15} />} onClick={async () => {
              try {
                const answer = await askLino([{ role: 'user', content: 'سلام' }], {
                  name: profile?.name ?? 'دوست من', level: profile?.level ?? 'a1', dailyMinutes: profile?.dailyMinutes ?? 10,
                  dailyXp: progress.dailyXp[todayKey()] ?? 0, targetXp: dailyXpTarget[profile?.dailyMinutes ?? 10] ?? 40,
                  streak: progress.streak, dueWords: 0, newWords: 0,
                }, { endpoint: settings.aiEndpoint, token: settings.aiToken, model: settings.aiModel })
                toast(`اتصال برقرار است: ${answer.slice(0, 40)}`, 'success')
              } catch (e) {
                toast(`اتصال ناموفق: ${(e as Error).message}`, 'error')
              }
            }}>تست اتصال</Button>
          </Card>

          <Card className="space-y-3.5">
            <SectionHeader title="صدا، لرزش و اعلان" icon={<Bell size={18} className="text-sun" />} />
            <SettingRow icon={<Volume2 size={17} />} title="افکت‌های صوتی" desc="صدای پاسخ درست، خطا و جشن پایان درس">
              <Toggle label="افکت‌های صوتی" checked={settings.sound} onChange={(sound) => updateSettings({ sound })} />
            </SettingRow>
            <SettingRow icon={<BookOpen size={17} />} title="موسیقی پس‌زمینه" desc="یک قطعه آرام هنگام مطالعه">
              <Toggle label="موسیقی" checked={settings.music} onChange={(music) => { updateSettings({ music }); music ? startAmbient() : stopAmbient() }} />
            </SettingRow>
            <SettingRow icon={<Smartphone size={17} />} title="لرزش" desc="بازخورد لمسی در دستگاه‌های پشتیبان">
              <Toggle label="لرزش" checked={settings.haptics} onChange={(haptics) => updateSettings({ haptics })} />
            </SettingRow>
            <SettingRow icon={<Bell size={17} />} title="اعلان یادآوری" desc={notificationPermission() === 'denied' ? 'اعلان سیستم مسدود است؛ یادآوری داخل برنامه نمایش داده میشود' : 'یادآوری روزانه + ۴ ساعت قبل از بسته شدن استریک، اگر امروز تمرین نکرده باشی'}>
              <Toggle label="اعلان" checked={settings.notifications} onChange={(notifications) => {
                // The switch is user-controlled: never silently revert it when a browser/WebView denies permission.
                updateSettings({ notifications })
                if (notifications) void requestNotifications().then((p) => {
                  toast(p === 'granted' ? 'اعلان روزانه فعال شد.' : 'اعلان داخل برنامه فعال شد؛ برای اعلان سیستمی اجازهٔ مرورگر را بده.', 'success')
                  void testReminder({ name: profile?.name, goalLabel: goals.find((g) => g.id === profile?.goal)?.label })
                })
              }} />
            </SettingRow>
            {settings.notifications && (
              <>
              <Select<number> label="ساعت یادآوری" value={settings.reminderHour}
                options={[17, 18, 19, 20, 21, 22].map((h) => ({ value: h, label: `ساعت ${faNum(h)}` }))}
                onChange={(reminderHour) => updateSettings({ reminderHour })} />
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="soft" icon={<Bell size={15} />} onClick={async () => {
                  await testReminder({ name: profile?.name, goalLabel: goals.find((g) => g.id === profile?.goal)?.label, streak: progress.streak, dailyXp: progress.dailyXp[todayKey()] ?? 0, targetXp: dailyXpTarget[profile?.dailyMinutes ?? 10] })
                  toast('اعلان تستی ارسال شد.', 'success')
                }}>ارسال اعلان تستی</Button>
                <Button size="sm" variant="ghost" icon={<Bell size={15} />} onClick={async () => {
                  await testStreakReminder({ name: profile?.name, streak: progress.streak, dailyXp: progress.dailyXp[todayKey()] ?? 0, targetXp: dailyXpTarget[profile?.dailyMinutes ?? 10] })
                  toast('اعلان استریک تستی ارسال شد.', 'success')
                }}>تست اعلان استریک</Button>
              </div>
              </>
            )}
            <SettingRow icon={<Languages size={17} />} title="نمایش خودکار ترجمه" desc="ترجمه فارسی کنار جمله‌ها از ابتدا باز باشد">
              <Toggle label="نمایش خودکار ترجمه" checked={settings.autoTranslation} onChange={(autoTranslation) => updateSettings({ autoTranslation })} />
            </SettingRow>
          </Card>

          <Card className="space-y-3">
            <SectionHeader title="داده‌های من" subtitle="همه‌چیز روی همین دستگاه ذخیره می‌شود" icon={<Download size={18} className="text-win" />} />
            <Button full variant="ghost" icon={<Download size={18} />} onClick={doExport}>گرفتن فایل پشتیبان</Button>
            <Button full variant="ghost" icon={<Upload size={18} />} onClick={() => fileRef.current?.click()}>بازیابی از فایل</Button>
            <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void doImport(f); e.target.value = '' }} />
            <Button full variant="danger" icon={<RotateCcw size={18} />} onClick={() => setConfirmReset(true)}>پاک کردن همه پیشرفت</Button>
          </Card>

          <Card className="space-y-2">
            <Button full variant="ghost" icon={<Info size={18} />} onClick={() => setInfo('about')}>درباره برنامه</Button>
            <Button full variant="ghost" icon={<ShieldCheck size={18} />} onClick={() => setInfo('privacy')}>حریم خصوصی</Button>
            <p className="pt-1 text-center text-[10px] text-muted">لینگوآپ · نسخه ۱٫۰ · ساخته‌شده برای فارسی‌زبان‌ها</p>
          </Card>
        </div>
      </div>

      <Modal open={confirmReset} onClose={() => setConfirmReset(false)} title="پاک کردن همه پیشرفت؟">
        <p className="mb-4 text-sm leading-7 text-muted">پروفایل، امتیازها و تنظیمات برای همیشه از این دستگاه حذف می‌شوند. اگر فایل پشتیبان نگرفته باشی، برگشتی وجود ندارد.</p>
        <div className="flex gap-3">
          <Button full variant="ghost" onClick={() => setConfirmReset(false)}>انصراف</Button>
          <Button full variant="danger" onClick={async () => { await resetAll(); setConfirmReset(false) }}>پاک کن</Button>
        </div>
      </Modal>

      <Modal open={info !== null} onClose={() => setInfo(null)} title={info === 'about' ? 'درباره لینگوآپ' : 'حریم خصوصی'}>
        <p className="fa-prose text-sm leading-8 text-muted">
          <Mixed text={info === 'about'
            ? 'لینگوآپ یک برنامه کامل یادگیری انگلیسی برای فارسی‌زبانان است: مسیر درس‌های هفت سطح CEFR، واژگان با مرور فاصله‌دار، گرامر، شنیداری، گفتار، مکالمه، خواندن و نوشتن، پادکست و کتاب داستان برای هر سطح، دستیار صوتی «لینو» با صدای طبیعی، و بازی‌وارسازی با امتیاز، استریک، لیگ و دستاورد. همه‌چیز آفلاین روی دستگاه تو کار می‌کند.'
            : 'همه اطلاعات (نام، پیشرفت، صداهای ذخیره‌شده و تنظیمات) فقط روی همین دستگاه ذخیره می‌شود. هیچ داده‌ای به سروری ارسال نمی‌شود و حسابی ساخته نمی‌شود. تشخیص صدای مرورگر ممکن است به اینترنت نیاز داشته باشد، اما همه بخش‌های دیگر کاملاً آفلاین‌اند.'} />
        </p>
      </Modal>

      <EditProfileModal open={editOpen} onClose={() => setEditOpen(false)} profile={profile} />
    </div>
  )
}

function StatCard({ icon, tone, value, label }: { icon: React.ReactNode; tone: 'brand' | 'electric' | 'win' | 'sun'; value: string; label: string }) {
  return (
    <div className="rounded-[1.5rem] border border-line/80 bg-surface p-3.5 shadow-soft">
      <IconBubble tone={tone} size="sm">{icon}</IconBubble>
      <p className="num mt-2.5 text-xl font-black leading-6">{value}</p>
      <p className="mt-0.5 text-[11px] font-bold text-muted">{label}</p>
    </div>
  )
}

function SettingRow({ icon, title, desc, children }: { icon: React.ReactNode; title: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-surface2 text-ink">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-extrabold">{title}</p>
        {desc && <p className="mt-0.5 text-[11px] leading-5 text-muted">{desc}</p>}
      </div>
      {children}
    </div>
  )
}

function EditProfileModal({ open, onClose, profile }: { open: boolean; onClose: () => void; profile: Profile }) {
  const complete = useApp((s) => s.completeOnboarding)
  const toast = useApp((s) => s.toast)
  const [name, setName] = useState(profile.name)
  const [avatar, setAvatar] = useState(profile.avatar)
  const [level, setLevel] = useState<CefrLevel>(profile.level)
  const [daily, setDaily] = useState<Profile['dailyMinutes']>(profile.dailyMinutes)

  useEffect(() => {
    if (open) { setName(profile.name); setAvatar(profile.avatar); setLevel(profile.level); setDaily(profile.dailyMinutes) }
  }, [open, profile])

  const save = async () => {
    await complete({ ...profile, name: name.trim() || profile.name, avatar, level, dailyMinutes: daily })
    toast('پروفایل به‌روز شد', 'success')
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="ویرایش پروفایل" size="lg">
      <div className="space-y-5">
        <div className="flex flex-wrap justify-center gap-2.5">
          {avatarColors.map((c, i) => {
            const active = avatar === i
            return (
              <button key={c} aria-label={`آواتار ${faNum(i + 1)}`} aria-pressed={active} onClick={() => setAvatar(i)}
                className={cn('relative grid size-12 place-items-center rounded-full text-2xl transition active:scale-95', active && 'ring-4 ring-brand/35 ring-offset-2 ring-offset-surface')}
                style={{ background: `linear-gradient(135deg, ${c} 0%, ${c}bb 100%)` }}>
                {avatarEmojis[i] ?? '🙂'}
                {active && <span className="absolute -bottom-1 -left-1 size-4 rounded-full bg-brand ring-2 ring-surface" />}
              </button>
            )
          })}
        </div>

        <TextField label="نام یا نام مستعار" value={name} maxLength={24} onChange={(e) => setName(e.target.value)} />

        <div>
          <p className="mb-2 text-xs font-bold text-muted">سطح انگلیسی</p>
          <div className="flex flex-wrap gap-2">
            {levels.map((l) => (
              <button key={l.id} aria-pressed={level === l.id} onClick={() => setLevel(l.id)}
                className={cn('min-h-10 rounded-full border-2 px-3.5 text-xs font-extrabold transition', level === l.id ? 'border-transparent text-white shadow-glow' : 'border-line bg-surface text-muted')}
                style={level === l.id ? { background: l.color } : undefined}>
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-bold text-muted">هدف روزانه</p>
          <div className="flex flex-wrap gap-2">
            {dailyOptions.map((m) => (
              <button key={m} aria-pressed={daily === m} onClick={() => setDaily(m)}
                className={cn('min-h-10 rounded-full border-2 px-3.5 text-xs font-extrabold transition', daily === m ? 'border-brand bg-brand-soft text-brand-dark dark:text-brand-glow' : 'border-line bg-surface text-muted')}>
                {faNum(m)} دقیقه
              </button>
            ))}
          </div>
        </div>

        <Button full size="lg" onClick={() => void save()}>ذخیره تغییرات</Button>
      </div>
    </Modal>
  )
}
