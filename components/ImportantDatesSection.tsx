'use client'

import { CalendarDays } from 'lucide-react'
import { DateCard } from './ui'
import { useLanguage } from '@/lib/i18n'
import { addDaysToDateKey } from '@/lib/ramadan-schedule'
import { fromDateKey } from '@/lib/utils'
import { useRamadanSchedule } from './RamadanScheduleProvider'

export function ImportantDatesSection() {
  const { t, formatDayMonth } = useLanguage()
  const schedule = useRamadanSchedule()
  const items = t.importantDates.items.map((item, index) => {
    if (!schedule.config) return item
    if (index === 2) {
      const lastFriday = fromDateKey(schedule.config.endDate)
      if (lastFriday) {
        while (lastFriday.getDay() !== 5) lastFriday.setDate(lastFriday.getDate() - 1)
        return { ...item, date: formatDayMonth(lastFriday) }
      }
    }

    const offsets = [0, 19, null, 25, 28, 29, 29]
    const offset = offsets[index]
    if (offset === null || offset === undefined) return item
    const date = fromDateKey(addDaysToDateKey(schedule.config.startDate, offset))
    return date ? { ...item, date: formatDayMonth(date) } : item
  })

  return (
    <section className="relative z-10 px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 mb-4">
            <CalendarDays className="w-4 h-4 text-amber-400" />
            <span className="text-amber-200 text-sm font-medium">
              {t.importantDates.badge}
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            {t.importantDates.title}
          </h2>
          <p className="text-slate-400 font-body">
            {t.importantDates.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, index) => (
            <DateCard key={index} {...item} />
          ))}
        </div>

        <p className="text-center text-slate-500 text-sm mt-6">
          {t.importantDates.note}
        </p>
      </div>
    </section>
  )
}
