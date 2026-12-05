'use client'

import { useEffect, useState } from 'react'
import { Clock } from 'lucide-react'
import type { TimetableDay } from '@/lib/timetable'
import { RAMADAN_DAYS } from '@/lib/ramadan-schedule'
import { fromDateKey } from '@/lib/utils'
import { useLanguage } from '@/lib/i18n'
import { useRamadanSchedule } from './RamadanScheduleProvider'

// 12-hour clock without AM/PM - the column headers say morning / evening
const clock = ([hours, minutes]: readonly [number, number]) =>
  `${hours > 12 ? hours - 12 : hours}:${String(minutes).padStart(2, '0')}`

export function RamadanTimetableSection() {
  const { t, formatDayMonth, formatWeekday } = useLanguage()
  const schedule = useRamadanSchedule()
  const [days, setDays] = useState<TimetableDay[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  const startDate = schedule.config?.startDate
  const timetableLoading = schedule.config ? loading : schedule.loading
  const timetableError = schedule.config ? error : schedule.error

  useEffect(() => {
    if (!startDate) return

    const controller = new AbortController()

    async function loadTimetable() {
      setLoading(true)
      setError(false)
      try {
        const response = await fetch('/api/prayer-times/ramadan', { cache: 'no-store', signal: controller.signal })
        const result = await response.json() as { success?: boolean; data?: TimetableDay[] }
        if (!response.ok || !result.success || !result.data) {
          throw new Error('The Ramadan timetable could not be loaded')
        }
        setDays(result.data)
      } catch {
        if (!controller.signal.aborted) setError(true)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadTimetable()
    return () => controller.abort()
  }, [reloadKey, startDate])

  const headers = [
    { label: t.timetable.roza },
    { label: t.timetable.date },
    { label: t.timetable.day },
    { label: t.timetable.sehri, hint: t.timetable.morning },
    { label: t.timetable.azan, hint: t.timetable.morning },
    { label: t.timetable.iftar, hint: t.timetable.evening },
  ]

  return (
    <section id="timetable" className="relative z-10 px-6 py-16 scroll-mt-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 mb-4">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="text-amber-200 text-sm font-medium">
              {t.timetable.badge}
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            {t.timetable.title}
          </h2>
          <p className="text-slate-400 font-body">
            {t.timetable.subtitle}
          </p>
        </div>

        <div className="glass-card rounded-3xl p-3 sm:p-6">
          <table className="w-full text-center text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-amber-500/30">
                {headers.map(({ label, hint }) => (
                  <th key={label} scope="col" className="py-3 px-1 font-semibold text-amber-300 align-bottom">
                    {label}
                    {hint && (
                      <span className="block text-[11px] font-normal text-amber-400/60">{hint}</span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody aria-live="polite">
              {!days && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-sm text-slate-400">
                    {timetableLoading ? (
                      <span role="status">{t.timetable.loading}</span>
                    ) : timetableError ? (
                      <div role="alert" className="flex flex-col items-center gap-3">
                        <span className="text-amber-200">{t.timetable.error}</span>
                        <button
                          type="button"
                          onClick={() => {
                            if (!schedule.config && schedule.error) schedule.retry()
                            else setReloadKey((key) => key + 1)
                          }}
                          className="rounded-lg border border-amber-400/40 px-4 py-2 text-sm text-amber-200 hover:bg-amber-500/10"
                        >
                          {t.timetable.retry}
                        </button>
                      </div>
                    ) : null}
                  </td>
                </tr>
              )}
              {days?.map((row, index) => {
                const date = fromDateKey(row.date) as Date
                const isFriday = date.getDay() === 5
                return (
                  <tr
                    key={row.date}
                    className={`border-b border-amber-500/10 last:border-0 ${
                      isFriday ? 'bg-emerald-500/10' : index % 2 ? 'bg-slate-800/20' : ''
                    }`}
                  >
                    <td className="py-2 px-1 font-semibold text-amber-300">{index + 1}</td>
                    <td className="py-2 px-1 text-slate-200 whitespace-nowrap">{formatDayMonth(date)}</td>
                    <td className={`py-2 px-1 ${isFriday ? 'text-emerald-300' : 'text-slate-400'}`}>
                      {formatWeekday(date)}
                    </td>
                    <td className="py-2 px-1 font-semibold text-sky-300 tabular-nums" dir="ltr">
                      {clock(row.sehri)}
                    </td>
                    <td className="py-2 px-1 text-slate-200 tabular-nums" dir="ltr">
                      {clock(row.azan)}
                    </td>
                    <td className="py-2 px-1 font-semibold text-amber-200 tabular-nums" dir="ltr">
                      {clock(row.iftar)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          <div className="flex items-center justify-center gap-2 mt-4 text-xs text-slate-400">
            <span className="w-3 h-3 rounded bg-emerald-500/30 border border-emerald-500/40" />
            <span>{t.timetable.fridayLegend}</span>
          </div>
        </div>

        <p className="text-center text-slate-500 text-sm mt-6">
          {t.timetable.note(schedule.dates.length || RAMADAN_DAYS)}
        </p>
      </div>
    </section>
  )
}
