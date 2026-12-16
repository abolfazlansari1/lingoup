import { openDB, type DBSchema, type IDBPDatabase } from 'idb'

export const DB_NAME = 'lingoup'
export const DB_VERSION = 1

interface LingoDB extends DBSchema {
  kv: { key: string; value: unknown }
  vocab: { key: string; value: { id: string } & Record<string, unknown> }
  lessons: { key: string; value: { id: string } & Record<string, unknown> }
}

let dbPromise: Promise<IDBPDatabase<LingoDB>> | null = null

export function getDb() {
  if (!dbPromise) {
    dbPromise = openDB<LingoDB>(DB_NAME, DB_VERSION, {
      upgrade(db, oldVersion) {
        if (oldVersion < 1) {
          db.createObjectStore('kv')
          db.createObjectStore('vocab', { keyPath: 'id' })
          db.createObjectStore('lessons', { keyPath: 'id' })
        }
        // future migrations: if (oldVersion < 2) { ... }
      },
    })
  }
  return dbPromise
}

export async function kvGet<T>(key: string): Promise<T | undefined> {
  try {
    return (await (await getDb()).get('kv', key)) as T | undefined
  } catch (e) {
    console.warn('kvGet failed', key, e)
    return undefined
  }
}

export async function kvSet(key: string, value: unknown): Promise<void> {
  try {
    await (await getDb()).put('kv', value, key)
  } catch (e) {
    console.warn('kvSet failed', key, e)
  }
}

export async function kvClear(): Promise<void> {
  const db = await getDb()
  const tx = db.transaction(['kv', 'vocab', 'lessons'], 'readwrite')
  await Promise.all([tx.objectStore('kv').clear(), tx.objectStore('vocab').clear(), tx.objectStore('lessons').clear(), tx.done])
}
