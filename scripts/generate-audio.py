#!/usr/bin/env python3
"""Pre-render offline audio with natural neural voices (Microsoft Edge TTS via edge-tts).

Usage: npx tsx --tsconfig tsconfig.app.json scripts/collect-audio.ts > audio-list.json && python scripts/generate-audio.py audio-list.json
Requires: pip install edge-tts (internet is needed only while building the audio pack).
Output: public/audio/<key>.mp3 and public/audio/manifest.json
Any old clips in public/audio that are not part of the new pack are MOVED to audio-stale/ (never deleted).
"""
import asyncio, json, os, shutil, sys
from edge_tts import Communicate

items = json.load(open(sys.argv[1], encoding='utf-8'))
SKIP_EXISTING = '--skip-existing' in sys.argv  # incremental: only render clips that are missing
MERGE = '--merge' in sys.argv                  # keep previously listed keys in manifest.json
root = os.path.join(os.path.dirname(__file__), '..')
out = os.path.join(root, 'public', 'audio')
stale = os.path.join(root, 'audio-stale')
os.makedirs(out, exist_ok=True)

VOICES = {
    'a': 'en-US-JennyNeural',   # conversational female voice — much less synthetic than the older Aria
    'b': 'en-US-AndrewNeural',  # warm male voice for dialogues / second host
    'fa': 'fa-IR-DilaraNeural', # natural Persian voice for Lino
}
SLOW_RATE = {'a': '-28%', 'b': '-28%', 'fa': '-8%'}
# A small pitch offset gives each persona a stable character without sounding cartoonish.
PITCH = {'a': '+2Hz', 'b': '-3Hz', 'fa': '+0Hz'}
CONCURRENCY = 8

sem = asyncio.Semaphore(CONCURRENCY)
done = 0
failed = []


async def render(it):
    global done
    path = os.path.join(out, it['key'] + '.mp3')
    if SKIP_EXISTING and os.path.exists(path) and os.path.getsize(path) >= 512:
        done += 1
        return True
    voice = VOICES[it['voice']]
    rate = SLOW_RATE[it['voice']] if it['slow'] else '+0%'
    async with sem:
        last_err = 'unknown error'
        for attempt in range(6):
            try:
                await Communicate(it['text'], voice, rate=rate, pitch=PITCH[it['voice']]).save(path)
                if os.path.getsize(path) < 512:
                    raise RuntimeError('empty clip')
                done += 1
                if done % 100 == 0:
                    print(f'{done}/{len(items)} clips', flush=True)
                return True
            except Exception as exc:  # network hiccup or throttling: retry with backoff
                last_err = f'{type(exc).__name__}: {exc}'
                await asyncio.sleep(1.5 * (attempt + 1) * (attempt + 1))
        failed.append((it['key'], it['text'][:60], last_err))
        return False


async def main():
    results = await asyncio.gather(*(render(it) for it in items))
    keys = sorted(it['key'] for it, ok in zip(items, results) if ok)
    manifest_path = os.path.join(out, 'manifest.json')
    if MERGE and os.path.exists(manifest_path):
        prev = json.load(open(manifest_path, encoding='utf-8')).get('files', [])
        keys = sorted(set(prev) | set(keys))
    keep = set(keys)
    # Move stale clips (old eSpeak files or texts no longer used) out of public/ so they are not shipped.
    moved = 0
    for name in os.listdir(out):
        if name.endswith('.mp3') and name[:-4] not in keep:
            os.makedirs(stale, exist_ok=True)
            shutil.move(os.path.join(out, name), os.path.join(stale, name))
            moved += 1
    json.dump({'files': keys}, open(os.path.join(out, 'manifest.json'), 'w', encoding='utf-8'))
    print(len(keys), 'clips rendered;', len(failed), 'failed;', moved, 'stale clips archived')
    for f in failed[:10]:
        print('FAILED', f, file=sys.stderr)


asyncio.run(main())
