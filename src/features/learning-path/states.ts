import { allLessons, levelOrder } from '@/data/curriculum'
import { useApp } from '@/store/useApp'

type State = 'locked' | 'available' | 'current' | 'done' | 'perfect'

export function useLessonStates() {
  const profile = useApp((s) => s.profile)
  const completed = useApp((s) => s.progress.completed)
  const startLevelIdx = Math.max(0, levelOrder.indexOf(profile?.level ?? 'pre-a1'))
  const firstOfStart = allLessons.findIndex((l) => levelOrder.indexOf(l.level) >= startLevelIdx)
  const states = new Map<string, State>()
  let currentSet = false
  allLessons.forEach((l, i) => {
    const done = completed[l.id]
    const prevDone = i > 0 && !!completed[allLessons[i - 1].id]
    const open = !!done || prevDone || i === Math.max(0, firstOfStart) || levelOrder.indexOf(l.level) < startLevelIdx
    let st: State = !open ? 'locked' : done ? (done.perfect ? 'perfect' : 'done') : 'available'
    if (open && !done && !currentSet && i >= Math.max(0, firstOfStart)) { st = 'current'; currentSet = true }
    states.set(l.id, st)
  })
  const current = allLessons.find((l) => states.get(l.id) === 'current') ?? null
  return { states, current }
}

