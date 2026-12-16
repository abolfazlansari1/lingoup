import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Crown, Flame, Gift, Heart, Medal, Shield, Snowflake, Target, Trophy, Zap } from 'lucide-react'
import { BackLink } from '@/components/BackLink'
import { Mascot } from '@/components/Mascot'
import { Badge, Button, Card, ProgressBar, RingProgress, Tabs } from '@/components/ui'
import { achievementStats, leagueFor, leagueTiers, shopItems, weeklyChallenge, weeklyXp } from '@/data/gamification'
import { useApp, weekKey } from '@/store/useApp'
import { useVocab } from '@/store/useVocab'
import { cn, faNum } from '@/utils/format'

type Tab = 'achievements' | 'league' | 'challenges'

export function Achievements({ onBack, initialTab = 'achievements' }: { onBack: () => void; initialTab?: Tab }) {
  const [tab, setTab] = useState<Tab>(initialTab)
  return (
    <div className="space-y-5 p-5 pb-8">
      <BackLink onClick={onBack} label="کاوش" />
      <div>
        <h1 className="text-2xl font-black">افتخارات و لیگ</h1>
        <p className="mt-1 text-sm leading-7 text-muted">دستاوردها، چالش هفتگی و لیگ محلی؛ همه بر اساس فعالیت واقعی تو.</p>
      </div>
      <Tabs<Tab> value={tab} onChange={setTab} items={[
        { id: 'achievements', label: 'دستاوردها', icon: <Medal size={15} /> },
        { id: 'challenges', label: 'چالش هفتگی', icon: <Target size={15} /> },
        { id: 'league', label: 'لیگ', icon: <Trophy size={15} /> },
      ]} />
      {tab === 'achievements' && <AchievementsTab />}
      {tab === 'challenges' && <ChallengeTab />}
      {tab === 'league' && <LeagueTab />}
    </div>
  )
}

function AchievementsTab() {
  const progress = useApp((s) => s.progress)
  const cards = useVocab((s) => s.cards)
  const { buyHeart, buyStreakFreeze, toast } = useApp()
  const stats = achievementStats(progress, cards)

  const buy = (id: 'heart' | 'freeze') => {
    if (id === 'heart') {
      if (progress.hearts >= 5) { toast('قلب‌هایت پره؛ لازم نیست جان بخری.', 'info'); return }
      if (buyHeart(40)) toast('یک جان به قلب‌هایت اضافه شد ❤️', 'success'); else toast('جواهر کافی نداری. با تمرین جواهر جمع کن.', 'error')
    } else {
      if (buyStreakFreeze(120)) toast('سپر استریک فعال شد 🧊', 'success'); else toast('برای سپر استریک به ۱۲۰ جواهر نیاز داری.', 'error')
    }
  }

  return (
    <div className="space-y-5">
      <Card className="mesh-hero relative flex items-center gap-4 overflow-hidden border-0 text-white">
        <div className="dots absolute inset-0 opacity-20" />
        <RingProgress value={stats.unlocked} max={stats.total} size={86} stroke={9} tone="#FFE27A" track="rgba(255,255,255,0.2)">
          <span className="text-center text-sm font-black leading-5">{faNum(stats.unlocked)}<span className="block text-[9px] font-bold opacity-80">از {faNum(stats.total)}</span></span>
        </RingProgress>
        <div className="relative min-w-0 flex-1">
          <p className="text-[11px] font-extrabold text-white/75">کلکسیون افتخارات تو</p>
          <h2 className="mt-1 text-lg font-black">{stats.unlocked >= stats.total / 2 ? 'داری می‌درخشی!' : 'اولین نشان‌ها منتظرت‌اند'}</h2>
          <p className="mt-1 text-xs leading-6 text-white/80">هر نشان با یک کار واقعی باز می‌شود؛ هیچ‌چیز الکی نیست.</p>
        </div>
        <Mascot size={72} mood="cheer" float={false} />
      </Card>

      <div className="grid grid-cols-2 gap-3">
        {stats.list.map((a, i) => (
          <motion.div key={a.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
            <Card className={cn('relative flex h-full flex-col gap-2 overflow-hidden p-3.5', !a.done && 'opacity-80')}>
              {a.done && <span className="absolute left-3 top-3 grid size-5 place-items-center rounded-full bg-win text-white"><Check size={12} /></span>}
              <div className={cn('grid size-12 place-items-center rounded-2xl bg-gradient-to-br text-2xl shadow-soft', a.tint, !a.done && 'grayscale-[0.75] opacity-70')}>{a.emoji}</div>
              <div>
                <p className="text-sm font-black">{a.title}</p>
                <p className="mt-0.5 text-[11px] leading-5 text-muted">{a.desc}</p>
              </div>
              <div className="mt-auto pt-1">
                <ProgressBar value={a.value} max={a.target} tone={a.done ? 'win' : 'brand'} className="h-1.5" showGlow={false} />
                <p className="mt-1 text-[10px] font-bold text-muted">{faNum(a.value)} از {faNum(a.target)}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Shop */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-base font-black"><Gift size={18} className="text-berry" />فروشگاه جایزه‌ها</h2>
          <Badge tone="electric"><Zap size={12} />{faNum(progress.gems)} جواهر</Badge>
        </div>
        <div className="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
          {shopItems.map((item) => (
            <Card key={item.id} className="flex items-center gap-3 p-3.5">
              <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-soft to-berry-soft text-2xl">{item.emoji}</div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-black">{item.title}</p>
                <p className="text-[11px] leading-5 text-muted">{item.desc}</p>
                <p className="mt-1 text-xs font-black text-brand">{faNum(item.cost)} جواهر</p>
              </div>
              <Button size="sm" variant={item.id === 'heart' ? 'danger' : 'electric'} onClick={() => buy(item.id)} disabled={progress.gems < item.cost}>
                {item.id === 'heart' ? <Heart size={14} /> : <Snowflake size={14} />}خرید
              </Button>
            </Card>
          ))}
        </div>
        <p className="text-[11px] leading-6 text-muted">موجودی فعلی: {faNum(progress.hearts)} جان · {faNum(progress.streakFreezes)} سپر استریک · {faNum(progress.gems)} جواهر. جواهر از درس‌ها، مأموریت‌ها و چالش‌ها به دست می‌آید.</p>
      </div>
    </div>
  )
}

function ChallengeTab() {
  const { progress, claimWeekly, toast } = useApp()
  const key = weekKey()
  const xp = weeklyXp(progress)
  const claimed = progress.claimedWeekly.includes(key)
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i))
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    return { label: ['ی', 'د', 'س', 'چ', 'پ', 'ج', 'ش'][d.getDay()], xp: progress.dailyXp[k] ?? 0 }
  })
  const max = Math.max(weeklyChallenge.target, ...days.map((d) => d.xp), 10)

  const claim = () => {
    if (claimWeekly(key, weeklyChallenge.reward)) toast('جایزه چالش هفتگی گرفتی! 🎉', 'success')
  }

  return (
    <div className="space-y-4">
      <Card className="mesh-sunset relative overflow-hidden border-0 text-white">
        <div className="dots absolute inset-0 opacity-20" />
        <div className="relative flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold text-white/80">چالش این هفته</p>
            <h2 className="mt-1 text-xl font-black leading-8">{weeklyChallenge.title}</h2>
            <p className="mt-1 text-xs leading-6 text-white/85">{weeklyChallenge.desc}</p>
          </div>
          <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/20 text-3xl backdrop-blur">🏆</div>
        </div>
        <div className="relative mt-4">
          <div className="mb-1.5 flex justify-between text-xs font-extrabold"><span>{faNum(xp)} امتیاز</span><span>{faNum(weeklyChallenge.target)} امتیاز</span></div>
          <ProgressBar value={xp} max={weeklyChallenge.target} className="h-3 [&>div]:bg-white" showGlow={false} />
        </div>
        <div className="relative mt-4 flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-2xl bg-black/15 px-3 py-2 text-xs font-extrabold">
            <Gift size={16} />جایزه: {faNum(weeklyChallenge.reward.gems)} جواهر + {faNum(weeklyChallenge.reward.xp)} امتیاز
          </div>
          <Button variant="glass" onClick={claim} disabled={claimed || xp < weeklyChallenge.target}>
            {claimed ? 'گرفته شد ✓' : xp >= weeklyChallenge.target ? 'دریافت جایزه' : 'در حال پیشرفت'}
          </Button>
        </div>
      </Card>

      <Card>
        <h3 className="mb-3 flex items-center gap-2 font-black"><Zap size={17} className="text-sun" />امتیاز ۷ روز اخیر</h3>
        <div className="flex h-36 items-end gap-2.5">
          {days.map((d, i) => (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <span className="text-[10px] font-bold text-muted">{d.xp ? faNum(d.xp) : ''}</span>
              <div className="flex w-full flex-1 items-end">
                <div className={cn('w-full rounded-t-xl rounded-b-md bg-gradient-to-t transition-all', d.xp ? 'from-brand to-electric' : 'from-line to-line opacity-50')} style={{ height: `${Math.max(5, (d.xp / max) * 100)}%` }} />
              </div>
              <span className="text-[11px] font-bold text-muted">{d.label}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-2">
        <h3 className="flex items-center gap-2 font-black"><Flame size={17} className="text-coral" />استریک تو: {faNum(progress.streak)} روز</h3>
        <p className="text-sm leading-7 text-muted">هر روز که حداقل یک فعالیت یادگیری انجام بدهی، استریک ادامه پیدا می‌کند. اگر یک روز جا بزنی، سپر استریک (در فروشگاه جایزه‌ها) می‌تواند نجاتت بدهد.</p>
        <div className="flex gap-1.5">
          {Array.from({ length: 7 }).map((_, i) => <span key={i} className={cn('h-2 flex-1 rounded-full', i < Math.min(7, progress.streak) ? 'bg-gradient-to-l from-sun to-coral' : 'bg-surface2')} />)}
        </div>
      </Card>
    </div>
  )
}

function LeagueTab() {
  const progress = useApp((s) => s.progress)
  const league = leagueFor(progress, weekKey())
  const { tier, nextTier, board, rank, xp } = league
  const toNext = nextTier ? Math.max(0, nextTier.min - xp) : 0
  const tierPct = nextTier ? Math.min(100, Math.round(((xp - tier.min) / Math.max(1, nextTier.min - tier.min)) * 100)) : 100

  return (
    <div className="space-y-4">
      <Card className="relative overflow-hidden border-0 text-white" style={{ background: `linear-gradient(135deg, ${tier.color} 0%, #1B1440 110%)` }}>
        <div className="dots absolute inset-0 opacity-20" />
        <div className="relative flex items-center gap-4">
          <div className="grid size-20 place-items-center rounded-[1.6rem] border border-white/25 bg-white/15 text-5xl backdrop-blur">{tier.emoji}</div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-extrabold text-white/75">لیگ فعلی تو</p>
            <h2 className="mt-1 text-2xl font-black">{tier.name} <span className="ltr text-sm font-bold opacity-70">{tier.nameEn}</span></h2>
            <p className="mt-1 text-xs text-white/80">{faNum(xp)} امتیاز این هفته · رتبه {faNum(rank)}</p>
            {nextTier ? (
              <>
                <div className="mt-2.5 flex justify-between text-[10px] font-bold text-white/80"><span>تا لیگ {nextTier.name}</span><span>{faNum(toNext)} امتیاز مانده</span></div>
                <ProgressBar value={tierPct} className="mt-1 h-2 [&>div]:bg-white" showGlow={false} />
              </>
            ) : <p className="mt-2 text-xs font-bold text-white/85">به بالاترین لیگ رسیده‌ای! 💠</p>}
          </div>
        </div>
        <div className="relative mt-4 flex items-center gap-1.5">
          {leagueTiers.map((t) => (
            <div key={t.id} className={cn('flex flex-1 items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-extrabold', t.id === tier.id ? 'bg-white text-ink' : 'bg-white/10 text-white/60')}>
              <span>{t.emoji}</span>{t.name}
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-1 p-3">
        {board.map((row, i) => {
          const top3 = i < 3
          const bottom = i >= board.length - 2 && league.tierIndex > 0
          return (
            <div key={row.id} className={cn('flex items-center gap-3 rounded-2xl px-2.5 py-2.5 transition', row.me ? 'bg-brand-soft ring-2 ring-brand/25' : top3 ? 'bg-win-soft/50' : bottom ? 'bg-coral-soft/40' : '')}>
              <span className={cn('grid size-7 shrink-0 place-items-center rounded-full text-xs font-black', i === 0 ? 'bg-gradient-to-br from-[#FFD36B] to-sun text-white' : i === 1 ? 'bg-gradient-to-br from-[#D7DEEA] to-[#9AA7BD] text-white' : i === 2 ? 'bg-gradient-to-br from-[#E7A978] to-[#C97B4A] text-white' : 'bg-surface2 text-muted')}>{faNum(i + 1)}</span>
              <span className="grid size-9 place-items-center rounded-full bg-surface text-lg shadow-sm">{row.avatar}</span>
              <span className="min-w-0 flex-1 truncate text-sm font-extrabold">{row.me ? `${row.name} (تو)` : row.name}</span>
              {top3 && <Badge tone="win">صعود</Badge>}
              {bottom && <Badge tone="coral">خطر</Badge>}
              <span className="num flex items-center gap-1 text-sm font-black"><Zap size={13} className="text-sun" />{faNum(row.xp)}</span>
            </div>
          )
        })}
      </Card>
      <div className="flex items-start gap-2 rounded-2xl bg-surface2 p-3 text-[11px] leading-6 text-muted">
        <Shield size={16} className="mt-0.5 shrink-0 text-brand" />
        <p>لیگ‌ها محلی و شبیه‌سازی‌شده‌اند: رقبای این جدول بر اساس امتیاز هفتگی تو و به‌صورت قطعی تولید می‌شوند تا بدون سرور و اینترنت هم حس رقابت داشته باشی. سه نفر اول به لیگ بالاتر می‌روند.</p>
      </div>
      <div className="flex items-center justify-center gap-2 text-[11px] font-bold text-muted"><Crown size={14} className="text-sun" />با ۳۵۰ امتیاز هفتگی به لیگ طلا می‌رسی</div>
    </div>
  )
}
