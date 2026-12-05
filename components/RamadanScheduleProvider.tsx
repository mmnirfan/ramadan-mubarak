'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { createRamadanConfig, createRamadanDates, type RamadanConfig } from '@/lib/ramadan-schedule'

interface RamadanScheduleValue {
  config: RamadanConfig | null
  dates: string[]
  loading: boolean
  error: boolean
  retry: () => void
}

const RamadanScheduleContext = createContext<RamadanScheduleValue | null>(null)

export function RamadanScheduleProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<RamadanConfig | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadConfig() {
      setLoading(true)
      setError(false)
      try {
        const response = await fetch('/api/ramadan-config', { cache: 'no-store', signal: controller.signal })
        const result = await response.json() as { success?: boolean; config?: RamadanConfig }
        if (!response.ok || !result.success || !result.config) {
          throw new Error('The Ramadan schedule could not be loaded')
        }
        const expected = createRamadanConfig(result.config.startDate)
        if (result.config.endDate !== expected.endDate) {
          throw new Error('The Ramadan schedule returned an invalid date range')
        }
        setConfig(expected)
      } catch {
        if (!controller.signal.aborted) setError(true)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadConfig()
    return () => controller.abort()
  }, [reloadKey])

  const retry = useCallback(() => setReloadKey((key) => key + 1), [])
  const dates = useMemo(() => config ? createRamadanDates(config.startDate) : [], [config])
  const value = useMemo(
    () => ({ config, dates, loading, error, retry }),
    [config, dates, loading, error, retry]
  )

  return <RamadanScheduleContext.Provider value={value}>{children}</RamadanScheduleContext.Provider>
}

export function useRamadanSchedule(): RamadanScheduleValue {
  const value = useContext(RamadanScheduleContext)
  if (!value) throw new Error('useRamadanSchedule must be used within RamadanScheduleProvider')
  return value
}
