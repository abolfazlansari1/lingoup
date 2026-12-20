import type { CefrLevel, Lesson, Unit, UnitSeed } from '@/types'
import { preA1 } from './preA1'
import { extraUnits } from './extra'
import { a1 } from './a1'
import { a2 } from './a2'
import { b1 } from './b1'
import { b2 } from './b2'
import { c1 } from './c1'
import { c2 } from './c2'

export const levelOrder: CefrLevel[] = ['pre-a1', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2']

const seeds: Record<CefrLevel, UnitSeed[]> = {
  'pre-a1': [...preA1, ...extraUnits['pre-a1']],
  a1: [...a1, ...extraUnits.a1],
  a2: [...a2, ...extraUnits.a2],
  b1: [...b1, ...extraUnits.b1],
  b2: [...b2, ...extraUnits.b2],
  c1: [...c1, ...extraUnits.c1],
  c2: [...c2, ...extraUnits.c2],
}

export const units: Unit[] = levelOrder.flatMap((level) =>
  seeds[level].map((u, ui) => {
    const id = `${level}-u${ui + 1}`
    const lessons: Lesson[] = u.lessons.map((l, li) => ({ ...l, id: `${id}-l${li + 1}`, level, unitIndex: ui, index: li }))
    return { id, level, title: u.title, subtitle: u.subtitle, lessons }
  }),
)

export const allLessons: Lesson[] = units.flatMap((u) => u.lessons)
export const lessonById = (id: string) => allLessons.find((l) => l.id === id)
export const unitById = (id: string) => units.find((u) => u.id === id)
export const unitsByLevel = (level: CefrLevel) => units.filter((u) => u.level === level)
export const levelsWithContent = new Set(allLessons.map((l) => l.level))
export const levelsComingSoon = levelOrder.filter((l) => !levelsWithContent.has(l))
