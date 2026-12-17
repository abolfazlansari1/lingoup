// Visual QA harness: drives headless Chrome over the DevTools Protocol (no extra dependencies)
// and saves screenshots of every screen to .shots/.
//
// Usage:  node scripts/qa-screenshots.mjs <scenario>
// Scenarios: welcome | onboarding | full | explore | grammar | lesson | assistant | fixes | desktop | phone | pwa
// Options:  QA_URL=http://localhost:5173/  CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe"
// Needs:    the dev server (npm run dev) or a preview server (QA_URL=http://localhost:4173/) running.
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'

const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9333
const BASE = process.env.QA_URL || 'http://127.0.0.1:5173/'
import { fileURLToPath } from 'node:url'
const OUT = fileURLToPath(new URL('../.shots/', import.meta.url))
mkdirSync(OUT, { recursive: true })
const profile = fileURLToPath(new URL('../.scratch/chrome-qa-profile', import.meta.url))
const chrome = spawn(CHROME, [
  '--headless=new',
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-gpu',
  '--hide-scrollbars',
  '--mute-audio',
  '--window-size=390,844',
  'about:blank',
], { stdio: 'ignore' })

async function getTarget() {
  for (let i = 0; i < 50; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`)
      const list = await res.json()
      const page = list.find((t) => t.type === 'page')
      if (page) return page
    } catch { /* not up yet */ }
    await sleep(150)
  }
  throw new Error('Chrome did not start')
}

const target = await getTarget()
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j })
let seq = 0
const pending = new Map()
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data)
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id)
    pending.delete(msg.id)
    msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result)
  }
}
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++seq
    pending.set(id, { resolve, reject })
    ws.send(JSON.stringify({ id, method, params }))
  })

await send('Page.enable')
await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true })
await send('Emulation.setTouchEmulationEnabled', { enabled: true })

async function js(expression) {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
  if (r.exceptionDetails) throw new Error('JS error: ' + JSON.stringify(r.exceptionDetails.exception?.description || r.exceptionDetails))
  return r.result.value
}
async function goto(url = BASE) {
  await send('Page.navigate', { url })
  await sleep(900)
  // wait until React rendered something
  for (let i = 0; i < 30; i++) {
    const n = await js('document.querySelector("#root")?.children.length || 0')
    if (n > 0) break
    await sleep(150)
  }
  await sleep(350)
}
async function viewport(w, h, mobile = true) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile })
  await send('Emulation.setTouchEmulationEnabled', { enabled: mobile })
  await sleep(300)
}
async function shot(name, full = false) {
  const params = { format: 'png' }
  if (full) {
    const m = await send('Page.getLayoutMetrics')
    const s = m.cssContentSize || m.contentSize
    params.clip = { x: 0, y: 0, width: s.width, height: s.height, scale: 1 }
    params.captureBeyondViewport = true
  }
  const { data } = await send('Page.captureScreenshot', params)
  writeFileSync(`${OUT}${name}.png`, Buffer.from(data, 'base64'))
  console.log('  saved', name)
}
// Click the first visible element whose trimmed innerText equals (or contains) `text`.
async function click(text, { exact = false, nth = 0 } = {}) {
  const ok = await js(`(() => {
    const all = [...document.querySelectorAll('button,a,[role="button"],[role="tab"],label')];
    const norm = (s) => (s || '').replace(/\\s+/g, ' ').trim();
    const hits = all.filter((el) => {
      const t = norm(el.innerText || el.getAttribute('aria-label') || '');
      const aria = norm(el.getAttribute('aria-label') || '');
      const hit = ${exact} ? (t === ${JSON.stringify(text)} || aria === ${JSON.stringify(text)}) : (t.includes(${JSON.stringify(text)}) || aria.includes(${JSON.stringify(text)}));
      if (!hit) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
    const el = hits[${nth}];
    if (!el) return false;
    el.scrollIntoView({ block: 'center' });
    el.click();
    return true;
  })()`)
  if (!ok) throw new Error(`click("${text}") found nothing. Text: ` + (await js('document.body.innerText.slice(0,600)')))
  await sleep(650)
}
async function clickAria(label, nth = 0) {
  const ok = await js(`(() => {
    const hits = [...document.querySelectorAll('[aria-label]')].filter((el) => {
      const r = el.getBoundingClientRect();
      return el.getAttribute('aria-label').includes(${JSON.stringify(label)}) && r.width > 0 && r.height > 0;
    });
    const el = hits[${nth}];
    if (!el) return false;
    el.scrollIntoView({ block: 'center' });
    el.click();
    return true;
  })()`)
  if (!ok) throw new Error(`clickAria("${label}") found nothing. Labels: ` + (await js(`[...document.querySelectorAll('[aria-label]')].map(e=>e.getAttribute('aria-label')).join(' | ').slice(0,800)`)))
  await sleep(650)
}
async function fill(selector, value) {
  await js(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return false;
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, ${JSON.stringify(value)});
    el.dispatchEvent(new Event('input', { bubbles: true }));
    return true;
  })()`)
  await sleep(250)
}
// Click the in-page BackLink pill (first button inside <main> with a known back label).
async function back() {
  const ok = await js(`(() => {
    const labels = ['کاوش','پادکست‌ها','مکالمه‌ها','آکادمی گرامر','شنیداری','کتاب‌ها','کتاب داستان','پادکست'];
    const norm = (s) => (s || '').replace(/\\s+/g, ' ').trim();
    const aria = [...document.querySelectorAll('[aria-label]')].find((x) => x.getAttribute('aria-label').includes('بازگشت') && x.offsetParent);
    if (aria) { aria.click(); return true; }
    const b = [...document.querySelectorAll('main button')].find((x) => labels.includes(norm(x.innerText)) && x.querySelector('svg'));
    if (!b) return false;
    b.click();
    return true;
  })()`)
  if (!ok) throw new Error('back() found no BackLink. Text: ' + (await js('document.body.innerText.slice(0,300)')))
  await sleep(600)
}
// Click BackLink until the Explore hub is visible again.
async function backToHub() {
  for (let i = 0; i < 4; i++) {
    const onHub = await js(`document.body.innerText.includes('رقابت و افتخارات') && document.body.innerText.includes('کتابخانه صوتی')`)
    if (onHub) return
    await back()
  }
  throw new Error('backToHub: hub not reached. Text: ' + (await js('document.body.innerText.slice(0,300)')))
}
async function text() { return js('document.body.innerText') }
async function clearStorage() {
  await js(`(async () => {
    localStorage.clear();
    for (const db of (await indexedDB.databases())) if (db.name) indexedDB.deleteDatabase(db.name);
    return true;
  })()`)
  await sleep(300)
}
async function done(code = 0) {
  ws.close()
  chrome.kill()
  process.exit(code)
}

const scenarios = {
  async welcome() {
    await goto()
    await clearStorage()
    await goto()
    await shot('01-welcome')
    console.log((await text()).slice(0, 400))
  },

  async full() {
    await goto()
    await clearStorage()
    await goto()
    await click('شروع کنیم')
    await click('مکالمه روزمره')
    await click('ادامه')
    await click('A1')
    await click('ادامه')
    await shot('07-daily')
    await click('ادامه')
    await shot('08-interests')
    await click('رد کردن')
    await shot('09-avatar')
    await fill('input[type="text"], input:not([type])', 'آرش')
    await click('ساخت مسیر')
    await sleep(2900)
    await shot('10-home-top')
    console.log('HOME:', (await text()).replace(/\n+/g, ' | ').slice(0, 500))

    const scroll = async (sel, y) => { await js(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (el) el.scrollTop = ${y}; else window.scrollTo(0, ${y}); })()`); await sleep(450) }
    const scrollBottom = async () => { await js(`(() => { const el = document.querySelector('main.scroll-y') || document.querySelector('main'); if (el) el.scrollTop = el.scrollHeight; })()`); await sleep(500) }
    const scrollTop = async () => { await js(`(() => { const el = document.querySelector('main.scroll-y') || document.querySelector('main'); if (el) el.scrollTop = 0; })()`); await sleep(300) }

    await scrollBottom()
    await shot('11-home-bottom')

    await click('مسیر', { exact: true })
    await sleep(500)
    await shot('12-path-top')
    await scrollBottom()
    await shot('13-path-bottom')

    await backToHub()
    await shot('14-explore-top')
    await scrollBottom()
    await shot('15-explore-bottom')

    await click('واژگان', { exact: true })
    await sleep(500)
    await shot('16-vocab-top')
    await click('همه واژه‌ها')
    await sleep(500)
    await shot('17-vocab-all')
    await scrollBottom()
    await shot('18-vocab-all-bottom')

    await click('پروفایل', { exact: true })
    await sleep(500)
    await shot('19-profile-top')
    await scrollBottom()
    await shot('20-profile-bottom')
  },

  async explore() {
    await goto()
    await click('کاوش', { exact: true })
    await sleep(500)
    const scrollBottom = async () => { await js(`(() => { const el = document.querySelector('main.scroll-y') || document.querySelector('main'); if (el) el.scrollTop = el.scrollHeight; })()`); await sleep(500) }
    const scrollTop = async () => { await js(`(() => { const el = document.querySelector('main.scroll-y') || document.querySelector('main'); if (el) el.scrollTop = 0; })()`); await sleep(350) }

    // Podcasts
    await click('پادکست‌ها')
    await sleep(500)
    await shot('21-podcasts-list')
    await click('A1')
    await sleep(700)
    await shot('22-podcast-player-top')
    await scrollBottom()
    await shot('23-podcast-player-bottom')
    await scrollTop()
    await backToHub()

    // Books
    await click('کتاب داستان')
    await sleep(500)
    await shot('24-books-list')
    await click('The Lost Cat')
    await sleep(800)
    await shot('25-book-reader')
    await scrollBottom()
    await shot('26-book-reader-bottom')
    await backToHub()

    // Grammar
    await click('آکادمی گرامر')
    await sleep(500)
    await shot('27-grammar-list')
    await scrollBottom()
    await shot('28-grammar-list-bottom')
    await scrollTop()
    await js(`(() => { const b = [...document.querySelectorAll('main button')].find(x => x.className.includes('rounded') && x.innerText.length > 8 && !/کاوش/.test(x.innerText)); if (b) b.click(); })()`)
    await sleep(800)
    await shot('29-grammar-topic')
    await scrollBottom()
    await shot('30-grammar-topic-bottom')
    await backToHub()

    // Listening
    await click('شنیداری')
    await sleep(500)
    await shot('31-listening-list')
    await js(`(() => { const b = [...document.querySelectorAll('main button')].find(x => x.className.includes('w-full') && x.innerText.length > 10); if (b) b.click(); })()`)
    await sleep(800)
    await shot('32-listening-item')
    await scrollBottom()
    await shot('33-listening-item-bottom')
    await backToHub()

    // Speaking
    await click('گفتار و تلفظ')
    await sleep(600)
    await shot('34-speaking')
    await backToHub()

    // Conversations
    await click('مکالمه واقعی')
    await sleep(500)
    await shot('35-conversations-list')
    await js(`(() => { const b = [...document.querySelectorAll('main button')].find(x => x.className.includes('w-full') && x.innerText.length > 10); if (b) b.click(); })()`)
    await sleep(800)
    await shot('36-conversation-player')
    await scrollBottom()
    await shot('37-conversation-player-bottom')
    await backToHub()

    // Reading & writing
    await click('خواندن و نوشتن')
    await sleep(600)
    await shot('38-reading-list')
    await js(`(() => { const b = [...document.querySelectorAll('main button')].find(x => x.className.includes('w-full') && x.innerText.length > 10); if (b) b.click(); })()`)
    await sleep(800)
    await shot('39-reading-passage')
    await scrollBottom()
    await shot('40-reading-passage-bottom')
    await backToHub()

    // Achievements + League
    await scrollBottom()
    await click('دستاوردها')
    await sleep(700)
    await shot('41-achievements')
    await scrollBottom()
    await shot('42-achievements-bottom')
    await backToHub()
    await scrollBottom()
    await click('لیگ هفتگی')
    await sleep(800)
    await shot('43-league')
    await scrollBottom()
    await shot('44-league-bottom')
  },

  async grammar() {
    await goto()
    await click('کاوش', { exact: true })
    await sleep(400)
    await click('آکادمی گرامر')
    await sleep(500)
    await click('زمان حال ساده')
    await sleep(700)
    await shot('45-grammar-topic-top')
    const scrollBottom = async () => { await js(`(() => { const el = document.querySelector('main.scroll-y') || document.querySelector('main'); if (el) el.scrollTop = el.scrollHeight; })()`); await sleep(500) }
    const scrollTop = async () => { await js(`(() => { const el = document.querySelector('main.scroll-y') || document.querySelector('main'); if (el) el.scrollTop = 0; })()`); await sleep(350) }
    await scrollBottom()
    await shot('46-grammar-topic-bottom')
    await scrollTop()
    await click('تمرین', { exact: true })
    await sleep(600)
    await shot('47-grammar-practice')
    await click('آزمونک', { exact: true })
    await sleep(600)
    await shot('48-grammar-quiz')
  },

  async lesson() {
    await goto()
    await click('مسیر', { exact: true })
    await sleep(700)
    await clickAria('غذا و نوشیدنی')
    await sleep(700)
    await shot('49-lesson-modal')
    await click('شروع درس')
    await sleep(900)
    await shot('50-lesson-q1')
    const scrollBottom = async () => { await js(`(() => { const el = document.querySelector('main.scroll-y') || document.querySelector('main'); if (el) el.scrollTop = el.scrollHeight; })()`); await sleep(500) }
    for (let q = 1; q <= 5; q++) {
      // pick an option / pair if present
      await js(`(() => {
        const btns = [...document.querySelectorAll('button')].filter(b => b.offsetParent && !b.disabled && /min-h-14/.test(String(b.className)) && !/بررسی|ادامه/.test(b.innerText));
        if (btns[0]) { btns[0].click(); return true }
        return false;
      })()`)
      await sleep(500)
      const checked = await js(`(() => {
        const b = [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'بررسی' && !b.disabled);
        if (b) { b.click(); return true }
        return false;
      })()`)
      if (!checked) { console.log('  q', q, 'could not press بررسی'); await shot('51-lesson-stuck-q' + q); break }
      await sleep(700)
      await shot('51-lesson-feedback-q' + q)
      await scrollBottom()
      await shot('52-lesson-feedback-bottom-q' + q)
      const next = await js(`(() => {
        const b = [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'ادامه' && !b.disabled);
        if (b) { b.click(); return true }
        return false;
      })()`)
      if (!next) break
      await sleep(800)
      await shot('53-lesson-next-q' + (q + 1))
    }
  },

  async assistant() {
    await goto()
    await click('کاوش', { exact: true })
    await sleep(400)
    await click('شروع گفت‌وگو با لینو')
    await sleep(900)
    await shot('54-assistant-initial')
    const ask = async (msg, name) => {
      await fill('textarea[aria-label="پیام به لینو"]', msg)
      await js(`(() => { const b = document.querySelector('button[aria-label="ارسال پیام"]'); if (b) b.click(); })()`)
      await sleep(2600)
      await shot(name)
    }
    await ask('سلام', '55-assistant-hello')
    await ask('کلمهٔ neighbor یعنی چی؟', '56-assistant-word')
    await ask('یک پادکست پیشنهاد بده', '57-assistant-podcast')
    await ask('شروع آزمون', '58-assistant-quiz')
    console.log('ASSISTANT:', (await text()).replace(/\n+/g, ' | ').slice(-500))
  },

  async lessonDebug() {
    await goto()
    await click('مسیر', { exact: true })
    await sleep(700)
    await clickAria('غذا و نوشیدنی')
    await sleep(900)
    await click('شروع درس')
    await sleep(1200)
    console.log(await js(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent && /border-2/.test(String(b.className)) && !/rounded-full border-2 px-3/.test(String(b.className))).map(b=>({t:(b.innerText||'').slice(0,24), cls:String(b.className).slice(0,140)})))`))
  },

  async fixes() {
    await goto()
    await click('کاوش', { exact: true })
    await sleep(400)
    await click('پادکست‌ها')
    await sleep(500)
    await click('A1')
    await sleep(800)
    await shot('60-podcast-player-fixed')
    await backToHub()
    await click('مکالمه واقعی')
    await sleep(500)
    await js(`(() => { const b = [...document.querySelectorAll('main button')].find(x => x.className.includes('w-full') && x.innerText.length > 10); if (b) b.click(); })()`)
    await sleep(800)
    await shot('61-conversation-fixed')
    await backToHub()
    await click('آکادمی گرامر')
    await sleep(500)
    await click('زمان حال ساده')
    await sleep(800)
    await shot('62-grammar-topic-fixed')
    // daily step of onboarding
    await clearStorage()
    await goto()
    await click('شروع کنیم')
    await click('مکالمه روزمره')
    await click('ادامه')
    await click('A1')
    await click('ادامه')
    await shot('63-onboarding-daily-fixed')
  },

  async desktop() {
    await viewport(1280, 820, false)
    await goto()
    await clearStorage()
    await goto()
    await click('شروع کنیم')
    await click('مکالمه روزمره')
    await click('ادامه')
    await click('A1')
    await click('ادامه')
    await click('ادامه')
    await click('رد کردن')
    await fill('input[type="text"], input:not([type])', 'آرش')
    await click('ساخت مسیر')
    await sleep(2900)
    await shot('70-desktop-home')
    await click('مسیر یادگیری', { exact: true })
    await sleep(700)
    await shot('71-desktop-path')
    await click('کاوش و تمرین', { exact: true })
    await sleep(700)
    await shot('72-desktop-explore')
    await click('واژگان', { exact: true })
    await sleep(700)
    await shot('73-desktop-vocab')
    await click('پروفایل', { exact: true })
    await sleep(700)
    await shot('74-desktop-profile')
    // phone-frame preview toggle
    await click('قاب گوشی')
    await sleep(700)
    await shot('75-desktop-phoneframe')
    await click('قاب گوشی')
    await sleep(600)
    // light theme
    await click('روشن', { exact: true })
    await sleep(500)
    await click('خانه', { exact: true })
    await sleep(700)
    await shot('76-desktop-light-home')
    await click('کاوش و تمرین', { exact: true })
    await sleep(700)
    await shot('77-desktop-light-explore')
  },

  async phone() {
    await viewport(1280, 820, false)
    await goto()
    await click('پروفایل', { exact: true })
    await sleep(600)
    await click('قاب گوشی')
    await sleep(800)
    await shot('75-desktop-phoneframe')
  },

  async pwa() {
    await goto(BASE)
    const reg = await js(`(async () => { const r = await Promise.race([navigator.serviceWorker.ready, new Promise((res) => setTimeout(() => res(null), 8000))]); return r ? !!r.active : false })()`)
    console.log('service worker active:', reg)
    let total = 0
    for (let i = 0; i < 40; i++) {
      const info = await js(`(async () => {
        const keys = await caches.keys();
        let n = 0;
        for (const k of keys) n += (await (await caches.open(k)).keys()).length;
        return { keys, n };
      })()`)
      total = info.n
      if (total > 2000) { console.log('caches:', JSON.stringify(info)); break }
      await sleep(1500)
    }
    console.log('precached entries:', total)
    const check = await js(`(async () => {
      const m = await (await fetch('audio/manifest.json')).json();
      const sample = [m.files[0], m.files[Math.floor(m.files.length / 2)], m.files[m.files.length - 1]];
      const out = [];
      for (const k of sample) out.push([k, !!(await caches.match(new URL('audio/' + k + '.mp3', location.href).href, { ignoreSearch: true }))]);
      const shell = !!(await caches.match(new URL('index.html', location.href).href, { ignoreSearch: true }));
      const fonts = !!(await caches.match(new URL('manifest.webmanifest', location.href).href, { ignoreSearch: true }));
      const ctrl = !!navigator.serviceWorker.controller;
      return { out, shell, fonts, ctrl, manifestFiles: m.files.length };
    })()`)
    console.log('cache check:', JSON.stringify(check))
    await shot('80-pwa-preview')
  },

  async debug() {
    await goto()
    await clearStorage()
    await goto()
    await click('شروع کنیم')
    await click('فهمیدن بدون زیرنویس')
    await click('ادامه')
    await click('آزمون تعیین سطح')
    await sleep(600)
    console.log(await js(`JSON.stringify({
      dialogs: document.querySelectorAll('[role="dialog"]').length,
      buttons: [...document.querySelectorAll('[role="dialog"] button')].map(b => ({t: (b.innerText||'').slice(0,30), cls: String(b.className).slice(0,60), vis: !!b.offsetParent, dis: b.disabled})).slice(0,12)
    }, null, 1)`))
  },

  async onboarding() {
    await goto()
    await clearStorage()
    await goto()
    await click('شروع کنیم')
    await shot('02-goal')
    console.log('GOAL:', (await text()).replace(/\n+/g, ' | ').slice(0, 300))
    // choose a goal card then continue
    await click('فهمیدن بدون زیرنویس')
    await click('ادامه')
    await shot('03-level')
    console.log('LEVEL:', (await text()).replace(/\n+/g, ' | ').slice(0, 300))
    // open placement test
    await click('آزمون تعیین سطح')
    await sleep(500)
    await shot('04-placement-q1')
    for (let i = 0; i < 14; i++) {
      // answer: click the first option button inside the modal
      const answered = await js(`(() => {
        const modal = document.querySelector('[role="dialog"]') || document.body;
        const opts = [...modal.querySelectorAll('button')].filter(b => b.offsetParent && String(b.className).includes('min-h-12') && !b.disabled);
        if (opts[0]) { opts[0].click(); return true }
        return false
      })()`)
      if (!answered) { console.log('  no options to answer at round', i); break }
      await sleep(500)
      if (i === 0) await shot('05-placement-feedback')
      const nextBtn = await js(`(() => {
        const modal = document.querySelector('[role="dialog"]') || document.body;
        const b = [...modal.querySelectorAll('button')].find(b => /سؤال بعدی|دیدن نتیجه/.test(b.innerText) && b.offsetParent && !b.disabled);
        if (b) { b.click(); return b.innerText }
        return null
      })()`)
      if (!nextBtn) { console.log('  no next button at round', i); break }
      await sleep(650)
      if (/نتیجه/.test(nextBtn)) break
    }
    await shot('06-placement-result')
    console.log('PLACEMENT RESULT:', (await text()).replace(/\n+/g, ' | ').slice(0, 400))
  },
}

const name = process.argv[2] || 'welcome'
try {
  await scenarios[name]()
  await done(0)
} catch (e) {
  console.error('QA ERROR:', e.message)
  try { await shot('error-' + name) } catch { /* ignore */ }
  await done(1)
}
