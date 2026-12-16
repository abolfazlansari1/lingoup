import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Info, Mic, Snail, Square, Volume2 } from 'lucide-react'
import { BackLink } from '@/components/BackLink'
import { Mascot } from '@/components/Mascot'
import { Button, Card, ProgressBar, RingProgress } from '@/components/ui'
import { speakingSentences } from '@/data/speaking/sentences'
import { useApp } from '@/store/useApp'
import { cn, faNum } from '@/utils/format'
import { useOnline } from '@/utils/useOnline'
import { cancelSpeech, compareSpeech, recognitionSupported, recordingSupported, speak, startRecognition } from '@/utils/speech'

const errors: Record<string, string> = {
  'not-allowed': 'دسترسی به میکروفون داده نشد. در تنظیمات مرورگر اجازه بده و دوباره امتحان کن.',
  'service-not-allowed': 'دسترسی به سرویس تشخیص گفتار مجاز نیست.',
  'no-speech': 'صدایی شنیده نشد. نزدیک‌تر به میکروفون و واضح‌تر بگو.',
  'audio-capture': 'میکروفون پیدا نشد.',
  network: 'تشخیص گفتار در این مرورگر به اینترنت نیاز دارد و اتصال برقرار نشد.',
}

export function Speaking({ onBack }: { onBack: () => void }) {
  const [i, setI] = useState(0)
  const s = speakingSentences[i]
  const { progress, recordActivity, addSpeakingAttempt, toast } = useApp()
  const [listening, setListening] = useState(false)
  const [result, setResult] = useState<ReturnType<typeof compareSpeech> | null>(null)
  const [heard, setHeard] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [recording, setRecording] = useState(false)
  const [clip, setClip] = useState<string | null>(null)
  const stopRef = useRef<null | (() => void)>(null)
  const recRef = useRef<MediaRecorder | null>(null)
  const online = useOnline()
  const supportsRecognition = recognitionSupported()
  const canRecognize = supportsRecognition && online
  const canRecord = recordingSupported()

  useEffect(() => () => { cancelSpeech(); stopRef.current?.(); recRef.current?.stream.getTracks().forEach((t) => t.stop()) }, [])
  const reset = () => { setResult(null); setHeard(''); setError(null); if (clip) URL.revokeObjectURL(clip); setClip(null) }
  const go = (n: number) => { reset(); setI(n) }

  const listen = () => {
    reset(); setListening(true)
    const stop = startRecognition(
      (t) => {
        setHeard(t)
        const r = compareSpeech(s.en, t)
        setResult(r); addSpeakingAttempt()
        if (recordActivity(`speaking:${s.id}`, r.pct, 60, 5)) toast('۵ امتیاز برای تمرین گفتاری!', 'success')
      },
      (code) => setError(errors[code] ?? 'تشخیص گفتار با خطا مواجه شد.'),
      () => setListening(false),
    )
    if (!stop) setListening(false)
    stopRef.current = stop
  }

  const record = async () => {
    if (recording) { recRef.current?.stop(); return }
    reset()
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mr = new MediaRecorder(stream)
      const chunks: Blob[] = []
      mr.ondataavailable = (e) => chunks.push(e.data)
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        setClip(URL.createObjectURL(new Blob(chunks, { type: mr.mimeType })))
        setRecording(false); addSpeakingAttempt()
      }
      recRef.current = mr; mr.start(); setRecording(true)
    } catch { setError(errors['not-allowed']) }
  }

  const pct = result?.pct ?? 0

  return (
    <div className="space-y-4 px-5 pb-8 pt-4">
      <BackLink onClick={onBack} label="کاوش" />
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-black">گفتار و تلفظ</h1>
          <p className="mt-1 text-xs leading-6 text-muted">جمله را بشنو، با صدای بلند تکرار کن و صدای خودت را ضبط و مقایسه کن.</p>
        </div>
        <Mascot size={72} mood="wave" />
      </div>

      <Card className="flex items-start gap-3 border-sun/50 bg-sun-soft/70">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface text-sun-dark"><Info size={17} /></span>
        <p className="text-xs leading-6 text-ink/80">
          {canRecognize
            ? 'تشخیص گفتار مرورگر فقط متنی را که شنیده با جمله هدف مقایسه می‌کند و ارزیابی دقیق تلفظ نیست. برای مقایسه بهتر، صدایت را ضبط کن و کنار صدای نمونه گوش بده. روی بعضی مرورگرها این قابلیت به اینترنت نیاز دارد.'
            : supportsRecognition && !online
              ? 'تشخیص گفتار مرورگر به اینترنت نیاز دارد و الان آفلاین هستی. هنوز می‌توانی صدای نمونه را گوش بدهی، صدایت را ضبط کنی و خودت مقایسه کنی.'
              : 'این مرورگر تشخیص گفتار ندارد؛ می‌توانی صدای نمونه را گوش بدهی، صدایت را ضبط کنی و خودت مقایسه کنی.'}
        </p>
      </Card>

      <div className="relative overflow-hidden rounded-[2rem] border border-line/80 bg-surface p-5 text-center shadow-lift">
        <div className="pointer-events-none absolute -right-12 -top-14 size-40 rounded-full bg-brand/10 blur-2xl" />
        <div className="relative flex items-center justify-between text-[11px] font-bold text-muted">
          <span>جمله {faNum(i + 1)} از {faNum(speakingSentences.length)}</span>
          <span className="num">{faNum(progress.speakingAttempts)} تمرین تا حالا</span>
        </div>
        <ProgressBar value={i + 1} max={speakingSentences.length} className="relative mt-2 h-2" showGlow={false} />
        <p className="ltr relative mt-5 text-2xl font-black leading-relaxed">{s.en}</p>
        <p className="relative mt-1.5 text-sm text-muted">{s.fa}</p>
        <div className="relative mt-4 flex justify-center gap-2.5">
          <Button variant="electric" icon={<Volume2 size={18} />} onClick={() => speak(s.en)}>صدای نمونه</Button>
          <Button variant="ghost" icon={<Snail size={18} />} onClick={() => speak(s.en, true)}>آهسته</Button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2.5">
        {canRecognize && (
          <button onClick={() => (listening ? stopRef.current?.() : listen())}
            className={cn('press flex min-h-14 w-full max-w-sm items-center justify-center gap-2.5 rounded-[1.4rem] text-base font-black text-white transition active:shadow-none',
              listening ? 'bg-gradient-to-b from-[#FF738D] to-[#F2486A] shadow-[0_5px_0_#B82545]' : 'bg-gradient-to-b from-[#8A6CFF] to-[#5B3BE6] shadow-[0_5px_0_#3D22B8]')}>
            {listening ? <Square size={18} /> : <Mic size={20} />}
            {listening ? 'در حال گوش دادن… (برای توقف بزن)' : 'بگو و بررسی کن'}
          </button>
        )}
        {canRecord && (
          <Button full variant={recording ? 'danger' : 'ghost'} className="max-w-sm" icon={recording ? <Square size={18} /> : <Mic size={18} />} onClick={() => void record()}>
            {recording ? 'توقف ضبط' : 'ضبط صدای من'}
          </Button>
        )}
        {!canRecognize && !canRecord && <p className="text-center text-sm text-muted">این مرورگر امکان ضبط صدا هم ندارد؛ فقط تمرین «گوش بده و تکرار کن» ممکن است.</p>}
      </div>

      {error && <p role="alert" className="rounded-2xl bg-coral-soft p-3 text-sm font-bold text-coral-dark dark:text-[#FF9BAE]">{error}</p>}

      {clip && (
        <Card className="space-y-2">
          <p className="flex items-center gap-2 text-sm font-extrabold"><span className="grid size-8 place-items-center rounded-xl bg-brand-soft text-brand"><Mic size={15} /></span>صدای ضبط‌شده تو</p>
          <audio src={clip} controls className="w-full" />
        </Card>
      )}

      {result && (
        <Card className="space-y-3">
          <div className="flex items-center gap-4">
            <RingProgress value={pct} max={100} size={78} stroke={8} tone={pct >= 60 ? '#1FC77A' : pct >= 35 ? '#FF9838' : '#FF5C7A'}>
              <span className="num text-lg font-black">{faNum(pct)}٪</span>
            </RingProgress>
            <div className="min-w-0 flex-1">
              <p className="font-black">{pct >= 80 ? 'آفرین! عالی بود' : pct >= 60 ? 'خوب بود!' : 'یک بار دیگر امتحان کن'}</p>
              <p className="mt-0.5 text-xs leading-6 text-muted">شنیده شد: <span className="ltr font-bold text-ink">{heard || '—'}</span></p>
              <p className="text-[11px] leading-5 text-muted">{faNum(pct)}٪ کلمه‌ها با جمله هدف یکی بود.</p>
            </div>
          </div>
          <p className="ltr flex flex-wrap gap-1.5 text-lg font-black" dir="ltr">
            {result.words.map((w, k) => (
              <span key={k} className={cn('rounded-lg px-2 py-0.5', w.ok ? 'bg-win-soft text-win-dark' : 'bg-coral-soft text-coral-dark')}>{w.w}</span>
            ))}
          </p>
        </Card>
      )}

      <div className="flex items-center justify-between gap-2">
        <Button variant="ghost" size="sm" disabled={i === 0} icon={<ChevronRight size={16} />} onClick={() => go(i - 1)}>قبلی</Button>
        <div className="flex gap-1.5">
          {speakingSentences.map((_, k) => <span key={k} className={cn('size-2 rounded-full transition', k === i ? 'w-5 bg-brand' : k < i ? 'bg-win' : 'bg-line')} />)}
        </div>
        <Button variant="ghost" size="sm" disabled={i === speakingSentences.length - 1} onClick={() => go(i + 1)}>بعدی<ChevronLeft size={16} /></Button>
      </div>
    </div>
  )
}
