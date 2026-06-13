'use client'

import { createContext, useContext, useReducer, useEffect, useState, useCallback } from 'react'
import type { Schedule, DayOfWeek } from '@/types'
import { mockSchedules } from '@/data/schedules'

type ScheduleAction =
  | { type: 'LOAD'; schedules: Schedule[] }
  | { type: 'ADD'; schedule: Schedule }
  | { type: 'UPDATE'; id: string; updates: Partial<Schedule> }
  | { type: 'REMOVE'; id: string }

function scheduleReducer(state: Schedule[], action: ScheduleAction): Schedule[] {
  switch (action.type) {
    case 'LOAD':   return action.schedules
    case 'ADD':    return [...state, action.schedule]
    case 'UPDATE': return state.map(s => s.id === action.id ? { ...s, ...action.updates } : s)
    case 'REMOVE': return state.filter(s => s.id !== action.id)
    default:       return state
  }
}

interface ScheduleContextValue {
  schedules: Schedule[]
  addSchedule: (data: Omit<Schedule, 'id' | 'createdAt'>) => Schedule
  updateSchedule: (id: string, updates: Partial<Schedule>) => void
  pauseSchedule: (id: string) => void
  resumeSchedule: (id: string) => void
  removeSchedule: (id: string) => void
  getTodaySchedules: () => Schedule[]
  getActiveSchedules: () => Schedule[]
  hydrated: boolean
}

const ScheduleContext = createContext<ScheduleContextValue | null>(null)

const STORAGE_KEY = 'hfj-schedules'
const DAY_MAP: DayOfWeek[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function ScheduleProvider({ children }: { children: React.ReactNode }) {
  const [schedules, dispatch] = useReducer(scheduleReducer, [])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      dispatch({ type: 'LOAD', schedules: raw ? JSON.parse(raw) : mockSchedules })
    } catch {
      dispatch({ type: 'LOAD', schedules: mockSchedules })
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(schedules))
  }, [schedules, hydrated])

  const addSchedule = useCallback((data: Omit<Schedule, 'id' | 'createdAt'>): Schedule => {
    const schedule: Schedule = { ...data, id: `sch-${Date.now()}`, createdAt: new Date().toISOString() }
    dispatch({ type: 'ADD', schedule })
    return schedule
  }, [])

  const updateSchedule = useCallback((id: string, updates: Partial<Schedule>) => {
    dispatch({ type: 'UPDATE', id, updates })
  }, [])

  const pauseSchedule  = useCallback((id: string) => dispatch({ type: 'UPDATE', id, updates: { status: 'paused' } }), [])
  const resumeSchedule = useCallback((id: string) => dispatch({ type: 'UPDATE', id, updates: { status: 'active' } }), [])
  const removeSchedule = useCallback((id: string) => dispatch({ type: 'REMOVE', id }), [])

  const getTodaySchedules = useCallback((): Schedule[] => {
    const today = DAY_MAP[new Date().getDay()]
    return schedules.filter(s => s.status === 'active' && s.days.includes(today))
  }, [schedules])

  const getActiveSchedules = useCallback((): Schedule[] =>
    schedules.filter(s => s.status === 'active'), [schedules])

  return (
    <ScheduleContext.Provider value={{
      schedules, addSchedule, updateSchedule, pauseSchedule, resumeSchedule,
      removeSchedule, getTodaySchedules, getActiveSchedules, hydrated,
    }}>
      {children}
    </ScheduleContext.Provider>
  )
}

export function useSchedule(): ScheduleContextValue {
  const ctx = useContext(ScheduleContext)
  if (!ctx) throw new Error('useSchedule must be used within ScheduleProvider')
  return ctx
}
