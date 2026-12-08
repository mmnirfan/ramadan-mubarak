'use client'

import { useId, useRef, useState } from 'react'
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { fromDateKey, getDaysInMonth, getFirstDayOfMonth, toDateKey } from '@/lib/utils'
import { DEFAULT_RAMADAN_START_DATE } from '@/lib/ramadan-schedule'
import { useLanguage } from '@/lib/i18n'

interface DatePickerProps {
  values: Date[]
  onChange: (dates: Date[]) => void
  label: string
  startDate?: string
  endDate?: string
  showSelectAll?: boolean
}

export function DatePicker({ values, onChange, label, startDate, endDate, showSelectAll = false }: DatePickerProps) {
  const { t, formatDate, formatMonth } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const labelId = useId()
  const calendarId = useId()
  const selectedDescriptionId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [viewedMonth, setViewedMonth] = useState<Date | null>(null)
  const [startYear, startMonth] = (startDate ?? DEFAULT_RAMADAN_START_DATE).split('-').map(Number)
  const currentMonth = viewedMonth ?? new Date(startYear, startMonth - 1, 1)

  const daysInMonth = getDaysInMonth(currentMonth.getFullYear(), currentMonth.getMonth())
  const firstDayOfMonth = getFirstDayOfMonth(currentMonth.getFullYear(), currentMonth.getMonth())
  const firstRamadanDate = startDate ? fromDateKey(startDate) : null
  const lastRamadanDate = endDate ? fromDateKey(endDate) : null
  const ramadanDates: Date[] = []

  if (firstRamadanDate && lastRamadanDate && firstRamadanDate <= lastRamadanDate) {
    const date = new Date(firstRamadanDate)
    while (date <= lastRamadanDate) {
      ramadanDates.push(new Date(date))
      date.setDate(date.getDate() + 1)
    }
  }

  const allDatesSelected = ramadanDates.length > 0 &&
    ramadanDates.every(date => values.some(value => toDateKey(value) === toDateKey(date)))

  const isRamadanDay = (day: number): boolean => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    const dateKey = toDateKey(date)
    return Boolean(startDate && endDate && dateKey >= startDate && dateKey <= endDate)
  }

  const isDateSelected = (day: number): boolean => {
    return values.some(d =>
      d.getDate() === day &&
      d.getMonth() === currentMonth.getMonth() &&
      d.getFullYear() === currentMonth.getFullYear()
    )
  }

  const toggleDate = (day: number) => {
    const selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)

    if (isDateSelected(day)) {
      // Remove date
      onChange(values.filter(d =>
        !(d.getDate() === day &&
          d.getMonth() === currentMonth.getMonth() &&
          d.getFullYear() === currentMonth.getFullYear())
      ))
    } else {
      // Add date
      onChange([...values, selectedDate].sort((a, b) => a.getTime() - b.getTime()))
    }
  }

  const removeDate = (dateToRemove: Date) => {
    onChange(values.filter(d => d.getTime() !== dateToRemove.getTime()))
  }

  const toggleAllDates = () => {
    if (allDatesSelected) {
      const ramadanDateKeys = new Set(ramadanDates.map(toDateKey))
      onChange(values.filter(date => !ramadanDateKeys.has(toDateKey(date))))
      return
    }

    onChange(ramadanDates)
  }

  const prevMonth = () => {
    setViewedMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setViewedMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  const closeCalendar = () => {
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  const handleCalendarKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      closeCalendar()
    }
  }

  return (
    <div className="relative">
      <span id={labelId} className="mb-2 block text-sm font-medium text-amber-200/80">
        {label}
      </span>

      {/* Selected Dates Display */}
      <button
        ref={triggerRef}
        type="button"
        aria-labelledby={labelId}
        aria-describedby={selectedDescriptionId}
        aria-expanded={isOpen}
        aria-controls={calendarId}
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleCalendarKeyDown}
        className="min-h-[48px] w-full rounded-xl border border-amber-500/30 bg-slate-800/50 px-4 py-3 text-start text-white transition-all duration-300 hover:border-amber-400/50"
      >
        {values.length === 0 ? (
          <div className="flex items-center gap-3 text-slate-400">
            <Calendar className="w-5 h-5 text-amber-400" />
            <span id={selectedDescriptionId}>{t.datePicker.placeholder}</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 flex-wrap">
            <Calendar className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <span id={selectedDescriptionId} className="text-amber-300 text-sm font-medium">
              {t.datePicker.selected(values.length)}
            </span>
          </div>
        )}
      </button>

      {/* Selected Dates Tags */}
      {values.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {values.map((date) => (
            <div
              key={date.getTime()}
              className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 rounded-lg px-3 py-1.5 text-sm"
            >
              <span className="text-amber-200">{formatDate(date)}</span>
              <button
                type="button"
                aria-label={t.datePicker.removeDate}
                onClick={(e) => {
                  e.stopPropagation()
                  removeDate(date)
                }}
                className="text-amber-400 hover:text-amber-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Calendar - inline (not a floating dropdown), so it pushes the content below
          down instead of being covered by the next section or overflowing its card */}
      {isOpen && (
        <div
          id={calendarId}
          role="region"
          aria-label={label}
          onKeyDown={handleCalendarKeyDown}
          className="mt-3 w-full rounded-2xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 shadow-2xl shadow-amber-500/10 animate-fade-in"
        >
          {showSelectAll && ramadanDates.length > 0 && (
            <label className="mb-4 flex cursor-pointer items-center gap-3 text-sm text-amber-100">
              <input
                type="checkbox"
                checked={allDatesSelected}
                onChange={toggleAllDates}
                className="h-4 w-4 accent-amber-400"
              />
              {t.datePicker.selectAll}
            </label>
          )}

          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={prevMonth}
              aria-label={t.datePicker.previousMonth}
              className="p-2 hover:bg-amber-500/20 rounded-lg transition-colors text-amber-300"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <span className="text-amber-100 font-semibold">
              {formatMonth(currentMonth)}
            </span>
            <button
              type="button"
              onClick={nextMonth}
              aria-label={t.datePicker.nextMonth}
              className="p-2 hover:bg-amber-500/20 rounded-lg transition-colors text-amber-300"
            >
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {t.datePicker.weekdays.map((day) => (
              <div
                key={day}
                className="text-center text-xs text-amber-400/60 font-medium py-1"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1
              const isRamadan = isRamadanDay(day)
              const isSelected = isDateSelected(day)

              return (
                <button
                  key={day}
                  type="button"
                  aria-label={formatDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day))}
                  aria-pressed={isSelected}
                  onClick={() => toggleDate(day)}
                  disabled={!isRamadan && !isSelected}
                  className={`
                    p-2 rounded-lg text-sm font-medium transition-all duration-200 relative
                    ${
                      isSelected
                        ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-slate-900 shadow-lg shadow-amber-500/30'
                        : isRamadan
                        ? 'bg-amber-500/20 text-amber-200 hover:bg-amber-500/30 border border-amber-500/30'
                        : 'text-slate-600 cursor-not-allowed'
                    }
                  `}
                >
                  {day}
                  {isSelected && (
                    <span className="absolute -top-1 -end-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-900"></span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="mt-3 pt-3 border-t border-amber-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-amber-300/60">
              <div className="w-3 h-3 rounded bg-amber-500/20 border border-amber-500/30"></div>
              <span>{t.datePicker.legend}</span>
            </div>
            <button
              type="button"
              onClick={closeCalendar}
              className="text-xs text-amber-400 hover:text-amber-300 font-medium"
            >
              {t.datePicker.done}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
