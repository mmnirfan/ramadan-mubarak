'use client'

import { useEffect, useState } from 'react'
import { Clock } from 'lucide-react'
import { CrescentMoon } from './ui'
import { PRAYER_NAMES, type DailyPrayerTimes } from '@/lib/timetable'
import { useLanguage } from '@/lib/i18n'

export function HeroSection() {
  const { t, formatTime, formatDateKey } = useLanguage()
  const [prayerTimes, setPrayerTimes] = useState<DailyPrayerTimes | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadPrayerTimes() {
      setLoading(true)
      setError(false)
      try {
        const response = await fetch('/api/prayer-times', { cache: 'no-store', signal: controller.signal })
        const result = await response.json() as { success?: boolean; data?: DailyPrayerTimes }
        if (!response.ok || !result.success || !result.data) {
          throw new Error('Prayer times could not be loaded')
        }
        setPrayerTimes(result.data)
      } catch {
        if (!controller.signal.aborted) setError(true)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadPrayerTimes()
    return () => controller.abort()
  }, [reloadKey])

  return (
    <section className="relative z-10 px-6 pt-16 pb-12">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <CrescentMoon />
        </div>

        <p className="font-arabic text-3xl text-amber-300/80 mb-4">رمضان مبارك</p>

        <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="shimmer-text">{t.hero.titleLine1}</span>
          <br />
          <span className="text-white/90">{t.hero.titleLine2}</span>
        </h1>

        <p className="font-body text-lg md:text-xl text-slate-300/80 max-w-2xl mx-auto leading-relaxed">
          {t.hero.intro}
        </p>

        {/* Prayer Times Banner */}
        <div className="mt-10 glass-card rounded-2xl p-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-amber-400" />
            <span className="font-body text-amber-200 font-medium">
              {t.hero.prayerTimesTitle}
            </span>
          </div>
          {prayerTimes && (
            <p className="mb-4 text-center text-xs text-slate-400">
              {formatDateKey(prayerTimes.date)}
            </p>
          )}
          <div aria-live="polite">
            {loading && (
              <p role="status" className="py-4 text-center text-sm text-slate-400">
                {t.hero.prayerTimesLoading}
              </p>
            )}
            {error && (
              <div role="alert" className="flex flex-col items-center gap-3 py-3 text-center">
                <p className="text-sm text-amber-200">{t.hero.prayerTimesError}</p>
                <button
                  type="button"
                  onClick={() => setReloadKey((key) => key + 1)}
                  className="rounded-lg border border-amber-400/40 px-4 py-2 text-sm text-amber-200 hover:bg-amber-500/10"
                >
                  {t.hero.retry}
                </button>
              </div>
            )}
            {prayerTimes && !loading && (
              <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
                {PRAYER_NAMES.map((name) => {
                  const [hours, minutes] = prayerTimes.times[name]
                  return (
                    <div key={name} className="text-center">
                      <p className="text-xs text-slate-400 ltr:uppercase ltr:tracking-wider mb-1">
                        {t.prayers[name]}
                      </p>
                      <p className="font-body text-amber-100 font-semibold" dir="ltr">
                        {formatTime(hours, minutes)}
                      </p>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-4">{t.hero.prayerTimesNote}</p>
        </div>
      </div>
    </section>
  )
}
