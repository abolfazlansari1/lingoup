import type { ReactNode } from 'react'
import { Mascot } from '@/components/Mascot'

// Desktop preview only: a realistic 390x844 phone viewport. Real mobile devices never get this wrapper.
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="app-bg relative flex min-h-screen items-center justify-center gap-10 overflow-hidden p-5">
      <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand/25 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute -left-24 bottom-0 size-96 rounded-full bg-electric/20 blur-3xl animate-blob" style={{ animationDelay: '3s' }} />
      <div className="pointer-events-none absolute inset-0 dots opacity-[0.25] dark:opacity-10" />
      <div className="relative hidden flex-col items-end gap-3 pl-10 xl:flex">
        <span className="rounded-full border border-line bg-surface/70 px-4 py-2 text-xs font-extrabold text-muted backdrop-blur">حالت پیش‌نمایش موبایل</span>
        <h2 className="max-w-[260px] text-right text-3xl font-black leading-[1.5]">لینگوآپ را مثل یک اپ موبایل واقعی تجربه کن</h2>
        <p className="max-w-[250px] text-right text-sm leading-7 text-muted">این قاب فقط برای بازبینی روی دسکتاپ است. روی گوشی واقعی، برنامه تمام صفحه نمایش داده می‌شود.</p>
        <Mascot size={96} mood="wink" />
      </div>
      <div className="relative shrink-0">
        <div className="absolute -left-[3px] top-28 h-16 w-[3px] rounded-l-md bg-ink/70" />
        <div className="absolute -left-[3px] top-48 h-10 w-[3px] rounded-l-md bg-ink/70" />
        <div className="absolute -right-[3px] top-36 h-20 w-[3px] rounded-r-md bg-ink/70" />
        <div className="relative h-[844px] max-h-[calc(100vh-32px)] min-h-[520px] w-[390px] max-w-[calc(100vw-24px)] overflow-hidden rounded-[3.1rem] border-[11px] border-[#0D0A1C] bg-bg shadow-[0_50px_100px_-30px_rgba(20,10,60,0.7),0_0_0_2px_rgba(255,255,255,0.08)_inset]">
          <div className="absolute left-1/2 top-2 z-[70] h-7 w-28 -translate-x-1/2 rounded-full bg-[#0D0A1C]" />
          <div className="absolute left-1/2 top-[15px] z-[71] size-2 -translate-x-1/2 rounded-full bg-[#2B2550]" />
          {children}
        </div>
      </div>
    </div>
  )
}
